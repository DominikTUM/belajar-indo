// Server-side view of a learner's state – used by the MCP server and the journal API.
import { ObjectId } from 'mongodb';
import { DefaultScheduler } from 'ts-fsrs';
import {
  AKSARA_ITEMS,
  CANDO_ID,
  CANDO_JV,
  CARD_BY_ID,
  CARDS,
  GRAMMAR_BY_ID,
  ID_DICT,
  ID_FAMILIES,
  ID_GRAMMAR,
  ID_VOCAB,
  ID_VOCAB_BY_ID,
  JV_GRAMMAR,
  JV_VOCAB,
  JV_VOCAB_BY_ID,
  READINGS,
  LEVELS,
  type CustomWord,
  type Level,
} from '../src/content/index.ts';
import { analyze } from '../src/lib/morph.ts';
import { col, type IssueDoc, type WritingDoc } from './infra/mongo.ts';

const scheduler = await DefaultScheduler({
  desiredRetention: 0.9,
  enableFuzz: true,
  enableShortTerm: true,
  learningSteps: ['1m', '10m'],
  relearningSteps: ['10m'],
  maximumInterval: 3650,
});

export interface CardState {
  stability: number;
  difficulty: number;
  state: number;
  dueAt: string | Date;
  lastReviewAt: string | Date | null;
  reps: number;
  lapses: number;
  scheduledDays: number;
  [k: string]: unknown;
}

export type Stage = 'new' | 'learning' | 'young' | 'mature';
export const stageOf = (s?: CardState): Stage =>
  !s || s.state === 0 ? 'new' : s.state === 1 || s.state === 3 ? 'learning' : s.scheduledDays >= 21 ? 'mature' : 'young';

const slug = (s: string) => s.toLowerCase().replace(/\s+/g, '_');

export async function loadCards(uid: ObjectId) {
  const docs = await col.cards().find({ userId: uid }).toArray();
  return new Map(docs.map((d) => [d.cardId, { deck: d.deck, due: d.due, state: d.state as unknown as CardState }]));
}

export async function getKv<T>(uid: ObjectId, key: string, fallback: T): Promise<T> {
  const d = await col.kv().findOne({ userId: uid, key });
  return d ? (d.value as T) : fallback;
}
export async function setKv(uid: ObjectId, key: string, value: unknown) {
  await col.kv().updateOne({ userId: uid, key }, { $set: { value } }, { upsert: true });
}

export function describeCard(id: string, customWords: CustomWord[] = []): { lang: 'id' | 'jv'; kind: string; text: string } | null {
  const def = CARD_BY_ID.get(id);
  if (def) {
    switch (def.kind) {
      case 'idv-r':
      case 'idv-p': {
        const v = ID_VOCAB_BY_ID.get(def.ref);
        return v ? { lang: 'id', kind: def.kind === 'idv-r' ? 'Wort erkennen' : 'Wort produzieren', text: `${v.word} = ${v.de}` } : null;
      }
      case 'jv-r':
      case 'jv-k':
      case 'jv-ki': {
        const v = JV_VOCAB_BY_ID.get(def.ref);
        const kind = def.kind === 'jv-r' ? 'Ngoko erkennen' : def.kind === 'jv-k' ? 'Krama-Form' : 'Krama-inggil-Form';
        return v ? { lang: 'jv', kind, text: `${v.ngoko} / ${v.krama}${v.ki ? ` / ${v.ki}` : ''} = ${v.de}` } : null;
      }
      case 'gram': {
        const g = GRAMMAR_BY_ID.get(def.ref);
        return g ? { lang: g.lang, kind: 'Grammatik', text: `${g.title} (${g.level})` } : null;
      }
      case 'ak-r':
      case 'ak-p': {
        const a = AKSARA_ITEMS.get(def.ref)!;
        return { lang: 'jv', kind: 'Aksara Jawa', text: `${a.glyph} = ${a.latin}${a.name ? ` (${a.name})` : ''}` };
      }
      case 'ak-w':
        return { lang: 'jv', kind: 'Aksara lesen', text: def.ref };
    }
  }
  if (id.startsWith('cw:')) {
    const [, lang, w] = id.split(':');
    const cw = customWords.find((x) => x.lang === lang && slug(x.word) === w);
    return { lang: lang as 'id' | 'jv', kind: 'Wörterbuch-Wort', text: cw ? `${cw.word} = ${cw.meaning}` : w };
  }
  return null;
}

async function streak(uid: ObjectId): Promise<number> {
  const rows = await col
    .reviews()
    .aggregate<{ _id: string }>([{ $match: { userId: uid, ts: { $gt: new Date(Date.now() - 400 * 86400_000) } } }, { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$ts' } } } }])
    .toArray();
  const days = new Set(rows.map((r) => r._id));
  const key = (d: Date) => d.toISOString().slice(0, 10);
  const d = new Date();
  if (!days.has(key(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (days.has(key(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

export async function learningStatus(uid: ObjectId) {
  const cards = await loadCards(uid);
  const settings = await getKv(uid, 'settings', { levels: { id: ['A1'], jv: ['A1'] } } as { levels: { id: Level[]; jv: Level[] } });
  const now = Date.now();
  const decks: Record<string, { started: number; due: number; stages: Record<Stage, number>; total: number }> = {};
  for (const d of ['id-vocab', 'id-grammar', 'jv-aksara', 'jv-vocab', 'jv-grammar'])
    decks[d] = { started: 0, due: 0, stages: { new: 0, learning: 0, young: 0, mature: 0 }, total: CARDS.filter((c) => c.deck === d).length };
  for (const [, c] of cards) {
    const d = decks[c.deck];
    if (!d) continue;
    d.started++;
    if (c.due.getTime() <= now) d.due++;
    d.stages[stageOf(c.state)]++;
  }
  const vocabByLevel = [...LEVELS].map((l) => {
    const items = ID_VOCAB.filter((v) => v.level === l);
    const known = items.filter((v) => ['young', 'mature'].includes(stageOf(cards.get(`idv:${v.id}:r`)?.state))).length;
    return { level: l, known, total: items.length };
  });
  const grammarDone = (list: typeof ID_GRAMMAR) =>
    list.filter((g) => cards.has(`gram:${g.id}`)).map((g) => ({ id: g.id, title: g.title, level: g.level, stage: stageOf(cards.get(`gram:${g.id}`)?.state) }));
  const tests = await col
    .results()
    .aggregate<{ _id: string; best: number; attempts: number }>([
      { $match: { userId: uid, kind: 'test' } },
      { $group: { _id: '$ref', best: { $max: { $divide: ['$score', '$total'] } }, attempts: { $sum: 1 } } },
    ])
    .toArray();
  const weekRows = await col.reviews().find({ userId: uid, ts: { $gt: new Date(now - 7 * 86400_000) } }, { projection: { rating: 1 } }).toArray();
  const cando = await getKv<string[]>(uid, 'cando', []);
  const readTexts = await getKv<string[]>(uid, 'readTexts', []);
  const customWords = await getKv<CustomWord[]>(uid, 'customWords', []);
  return {
    activeLevels: settings.levels,
    streakDays: await streak(uid),
    last7Days: {
      reviews: weekRows.length,
      accuracyPercent: weekRows.length ? Math.round((weekRows.filter((r) => r.rating > 1).length / weekRows.length) * 100) : null,
    },
    decks,
    indonesianVocabularyByLevel: vocabByLevel,
    grammarLessonsDone: { id: grammarDone(ID_GRAMMAR), jv: grammarDone(JV_GRAMMAR) },
    levelTests: tests.map((t) => ({ test: t._id, bestPercent: Math.round(t.best * 100), attempts: t.attempts, passed: t.best >= 0.7 })),
    canDo: [...CANDO_ID.map((c) => ({ lang: 'id', ...c })), ...CANDO_JV.map((c) => ({ lang: 'jv', ...c }))].map((c) => ({
      lang: c.lang,
      level: c.level,
      achieved: c.items.filter((_, i) => cando.includes(`${c.lang}:${c.level}:${i}`)),
      total: c.items.length,
    })),
    readingsDone: READINGS.filter((r) => readTexts.includes(r.id)).map((r) => `${r.title} (${r.level})`),
    customDictionaryWords: customWords.length,
    openIssues: await col.issues().countDocuments({ userId: uid, status: 'open' }),
  };
}

export async function weakSpots(uid: ObjectId, limit = 20) {
  const cards = await loadCards(uid);
  const custom = await getKv<CustomWord[]>(uid, 'customWords', []);
  const leeches = [...cards.entries()]
    .filter(([, c]) => c.state.lapses >= 2)
    .sort((a, b) => b[1].state.lapses - a[1].state.lapses)
    .slice(0, limit)
    .map(([id, c]) => ({ ...describeCard(id, custom), lapses: c.state.lapses, stage: stageOf(c.state) }));
  const misses = await col
    .reviews()
    .aggregate<{ _id: string; misses: number; last: Date }>([
      { $match: { userId: uid, rating: 1, ts: { $gt: new Date(Date.now() - 14 * 86400_000) } } },
      { $group: { _id: '$cardId', misses: { $sum: 1 }, last: { $max: '$ts' } } },
      { $sort: { misses: -1, last: -1 } },
      { $limit: limit },
    ])
    .toArray();
  const results = await col.results().find({ userId: uid, kind: { $in: ['test', 'grammar'] } }).sort({ ts: -1 }).limit(15).toArray();
  return {
    leeches,
    recentlyForgotten: misses.map((m) => ({ ...describeCard(m._id, custom), timesForgotten14d: m.misses })),
    weakGrammarLessons: results
      .filter((r) => r.kind === 'grammar' && r.score / r.total < 0.7)
      .map((r) => ({ lesson: GRAMMAR_BY_ID.get(r.ref)?.title ?? r.ref, percent: Math.round((r.score / r.total) * 100) })),
    levelTestWeaknesses: results
      .filter((r) => r.kind === 'test' && r.detail)
      .map((r) => ({ test: r.ref, percent: Math.round((r.score / r.total) * 100), wrongBySection: (r.detail as { wrongBySection?: unknown }).wrongBySection })),
    openIssues: await listIssues(uid, 'open'),
  };
}

export async function vocabulary(uid: ObjectId, lang: 'id' | 'jv', status: 'known' | 'learning' | 'unstarted' | 'all', level?: Level, limit = 100) {
  const cards = await loadCards(uid);
  const st = (id: string) => (cards.has(id) ? stageOf(cards.get(id)!.state) : null);
  const match = (s: Stage | null) =>
    status === 'all' ? true : status === 'unstarted' ? s === null : status === 'known' ? s === 'young' || s === 'mature' : s === 'learning' || s === 'new';
  if (lang === 'id')
    return ID_VOCAB.filter((v) => (!level || v.level === level) && match(st(`idv:${v.id}:r`)))
      .slice(0, limit)
      .map((v) => ({ word: v.word, de: v.de, pos: v.pos, level: v.level, root: v.root, stage: st(`idv:${v.id}:r`) ?? 'nicht begonnen', canProduce: ['young', 'mature'].includes(st(`idv:${v.id}:p`) ?? '') }));
  return JV_VOCAB.filter((v) => (!level || v.level === level) && match(st(`jv:${v.id}:r`)))
    .slice(0, limit)
    .map((v) => ({ ngoko: v.ngoko, krama: v.krama, kramaInggil: v.ki, de: v.de, level: v.level, note: v.note, stage: st(`jv:${v.id}:r`) ?? 'nicht begonnen' }));
}

export async function grammarOverview(uid: ObjectId, lang: 'id' | 'jv', level?: Level) {
  const cards = await loadCards(uid);
  return (lang === 'id' ? ID_GRAMMAR : JV_GRAMMAR)
    .filter((g) => !level || g.level === level)
    .map((g) => ({ id: g.id, level: g.level, title: g.title, summary: g.summary, status: cards.has(`gram:${g.id}`) ? stageOf(cards.get(`gram:${g.id}`)!.state) : 'nicht begonnen' }));
}

export function lookupLocal(word: string, lang: 'id' | 'jv') {
  const w = word.toLowerCase().trim();
  if (lang === 'jv') return { entries: JV_VOCAB.filter((v) => [v.ngoko, v.krama, v.ki].some((x) => x?.toLowerCase() === w)) };
  const a = analyze(w, (x) => ID_DICT.get(x) ?? [], (x) => ID_FAMILIES.has(x));
  const entry = a.entries[0] ?? a.stemEntries[0];
  return {
    entries: a.entries.map((e) => ({ word: e.word, de: e.de, pos: e.pos, level: e.level, example: e.ex, exampleDe: e.exDe })),
    analysis: a.stem ? { stem: a.stem, affixes: a.affixes, stemEntries: a.stemEntries.map((e) => `${e.word} = ${e.de}`) } : null,
    family: entry ? (ID_FAMILIES.get((entry.root ?? entry.word).toLowerCase()) ?? []).map((f) => `${f.word} (${f.de})`) : [],
  };
}

export async function addWords(uid: ObjectId, lang: 'id' | 'jv', words: { word: string; meaning: string; note?: string }[]) {
  const custom = await getKv<CustomWord[]>(uid, 'customWords', []);
  const cards = await loadCards(uid);
  const added: string[] = [];
  const skipped: string[] = [];
  const now = new Date();
  for (const w of words) {
    const word = w.word.trim();
    if (!word) continue;
    const local = lang === 'id' ? ID_DICT.get(word.toLowerCase())?.[0] : JV_VOCAB.find((v) => v.ngoko === word.toLowerCase());
    const cardId = local ? (lang === 'id' ? `idv:${local.id}:r` : `jv:${local.id}:r`) : `cw:${lang}:${slug(word)}`;
    if (cards.has(cardId)) {
      skipped.push(word);
      continue;
    }
    if (!local && !custom.some((c) => c.lang === lang && c.word === word))
      custom.push({ lang, word, meaning: w.note ? `${w.meaning} (${w.note})` : w.meaning, addedAt: Date.now() });
    await col.cards().updateOne(
      { userId: uid, cardId },
      { $setOnInsert: { deck: lang === 'id' ? 'id-vocab' : 'jv-vocab', state: scheduler.newCard({ now }) as never, due: now, introducedAt: now, updatedAt: now } },
      { upsert: true },
    );
    added.push(word);
  }
  await setKv(uid, 'customWords', custom);
  return { added, alreadyInDeck: skipped };
}

export async function gradeWords(uid: ObjectId, lang: 'id' | 'jv', results: { word: string; correct: boolean; productive?: boolean }[]) {
  const cards = await loadCards(uid);
  const out: { word: string; result: string }[] = [];
  const now = new Date();
  for (const r of results) {
    const w = r.word.toLowerCase().trim();
    let candidates: string[] = [];
    if (lang === 'id') {
      const v = ID_DICT.get(w)?.[0];
      if (v) candidates = r.productive === false ? [`idv:${v.id}:r`] : [`idv:${v.id}:p`, `idv:${v.id}:r`];
    } else {
      const v = JV_VOCAB.find((x) => [x.ngoko, x.krama, x.ki].includes(w));
      if (v) candidates = v.krama === w && v.krama !== v.ngoko ? [`jv:${v.id}:k`, `jv:${v.id}:r`] : v.ki === w ? [`jv:${v.id}:ki`, `jv:${v.id}:r`] : [`jv:${v.id}:r`];
    }
    candidates.push(`cw:${lang}:${slug(w)}`);
    const id = candidates.find((c) => cards.has(c));
    if (!id) {
      out.push({ word: r.word, result: 'nicht in den Karten (ggf. mit add_words_to_deck hinzufügen)' });
      continue;
    }
    const c = cards.get(id)!;
    const before = { ...c.state, dueAt: new Date(c.state.dueAt), lastReviewAt: c.state.lastReviewAt ? new Date(c.state.lastReviewAt) : null };
    const grade = r.correct ? 3 : 1;
    const after = scheduler.review({ card: before as never, grade, now }).card as unknown as CardState;
    await col.cards().updateOne({ userId: uid, cardId: id }, { $set: { state: after as never, due: new Date(after.dueAt), updatedAt: now } });
    await col.reviews().insertOne({ userId: uid, cardId: id, deck: c.deck, rating: grade, prevState: before.state, ts: now, durationMs: null, source: 'mcp' });
    out.push({ word: r.word, result: `${r.correct ? 'richtig' : 'falsch'} → nächste Wiederholung ${new Date(after.dueAt).toISOString().slice(0, 10)}` });
  }
  return out;
}

// ---------- Issues ----------
export const issueOut = (d: IssueDoc) => ({
  id: d._id!.toHexString(),
  lang: d.lang,
  category: d.category,
  title: d.title,
  detail: d.detail ?? null,
  examples: d.examples,
  occurrences: d.occurrences,
  status: d.status,
  source: d.source,
  createdAt: d.createdAt.getTime(),
  updatedAt: d.updatedAt.getTime(),
});

export async function listIssues(uid: ObjectId, status?: 'open' | 'resolved') {
  const docs = await col
    .issues()
    .find({ userId: uid, ...(status ? { status } : {}) })
    .sort({ status: 1, updatedAt: -1 })
    .limit(200)
    .toArray();
  return docs.map(issueOut);
}

export async function logIssue(uid: ObjectId, i: { lang: string; category: string; title: string; detail?: string; example?: string }, source: 'app' | 'mcp') {
  const now = new Date();
  const existing = await col.issues().findOne({ userId: uid, lang: i.lang, status: 'open', title: { $regex: `^${i.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, $options: 'i' } });
  if (existing) {
    const examples = i.example && !existing.examples.includes(i.example) ? [...existing.examples, i.example].slice(-10) : existing.examples;
    await col.issues().updateOne({ _id: existing._id }, { $inc: { occurrences: 1 }, $set: { examples, updatedAt: now, ...(i.detail ? { detail: i.detail } : {}) } });
    return { id: existing._id.toHexString(), occurrences: existing.occurrences + 1, merged: true };
  }
  const r = await col.issues().insertOne({
    userId: uid,
    lang: i.lang,
    category: i.category,
    title: i.title,
    detail: i.detail,
    examples: i.example ? [i.example] : [],
    occurrences: 1,
    status: 'open',
    source,
    createdAt: now,
    updatedAt: now,
  });
  return { id: r.insertedId.toHexString(), occurrences: 1, merged: false };
}

export async function updateIssue(uid: ObjectId, id: string, patch: { status?: 'open' | 'resolved'; detail?: string }) {
  if (!ObjectId.isValid(id)) return false;
  const set: Partial<IssueDoc> = { updatedAt: new Date() };
  if (patch.status) set.status = patch.status;
  if (patch.detail) set.detail = patch.detail;
  const r = await col.issues().updateOne({ _id: new ObjectId(id), userId: uid }, { $set: set });
  return r.matchedCount > 0;
}

// ---------- Writing sessions ----------
export const writingOut = (d: WritingDoc) => ({
  id: d._id!.toHexString(),
  lang: d.lang,
  mode: d.mode,
  direction: d.direction ?? null,
  level: d.level ?? null,
  score: d.score ?? null,
  summary: d.summary ?? null,
  strengths: d.strengths,
  mistakes: d.mistakes,
  newWords: d.newWords,
  exchanges: d.exchanges ?? null,
  ts: d.ts.getTime(),
});

export async function listWritingSessions(uid: ObjectId, limit = 30) {
  return (await col.writing().find({ userId: uid }).sort({ ts: -1 }).limit(limit).toArray()).map(writingOut);
}

export async function logWritingSession(uid: ObjectId, s: Omit<WritingDoc, '_id' | 'userId' | 'ts'>) {
  const r = await col.writing().insertOne({ ...s, userId: uid, ts: new Date() });
  return r.insertedId.toHexString();
}

// ---------- Writing tasks ----------
const TOPICS: Record<Level, string[]> = {
  A1: ['Stell dich vor (Name, Herkunft, Wohnort, Beruf).', 'Beschreibe deine Familie.', 'Was isst und trinkst du gern?', 'Beschreibe dein Zimmer oder deine Wohnung.'],
  A2: ['Erzähl von deinem letzten Wochenende.', 'Schreib eine Nachricht an einen Freund und lade ihn ein.', 'Beschreibe deinen Tagesablauf.', 'Erzähl von deiner letzten Reise.'],
  B1: ['Was sind Vor- und Nachteile vom Leben in der Stadt?', 'Erzähl von einem Problem, das du gelöst hast.', 'Beschreibe ein Fest oder eine Tradition aus deinem Land.', 'Schreib eine Beschwerde an ein Hotel.'],
  B2: ['Sollte man in Indonesien mehr Regionalsprachen in der Schule unterrichten? Argumentiere.', 'Wie verändert Social Media unsere Kommunikation?', 'Schreib eine formelle E-Mail an eine Universität.', 'Diskutiere: Tourismus auf Bali – Segen oder Fluch?'],
  C2: [
    'Schreib einen Essay (bahasa baku, ca. 400 Wörter): Ist die Bahasa Indonesia durch Code-Switching mit dem Englischen gefährdet?',
    'Fasse einen juristischen Text in einfacher Sprache zusammen und erkläre die Wirkung des Amtsstils.',
    'Verfasse eine literarische Kurzszene mit einem Pantun als Leitmotiv.',
    'Schreib eine Glosse (satirischer Kommentar) über „jam karet“ im Berufsleben.',
  ],
  C1: ['Analysiere die Rolle von „gotong royong“ in der modernen Gesellschaft.', 'Verfasse einen Kommentar zur Hauptstadtverlegung nach Nusantara (bahasa baku).', 'Schreib eine kurze Rede zur Eröffnung eines Seminars.', 'Erkläre ein Sprichwort (peribahasa) und wende es auf eine aktuelle Situation an.'],
};

export async function writingTask(
  uid: ObjectId,
  lang: 'id' | 'jv',
  mode: 'translation' | 'free-writing' | 'conversation',
  direction: 'de-to-target' | 'target-to-de' | 'both',
  level: Level,
  count = 5,
) {
  if (mode === 'translation') {
    const pool: { target: string; de: string; level: string }[] =
      lang === 'id'
        ? [
            ...ID_VOCAB.filter((v) => v.ex && v.exDe && v.level === level).map((v) => ({ target: v.ex!, de: v.exDe!, level: v.level })),
            ...ID_GRAMMAR.filter((g) => g.level === level).flatMap((g) => g.examples.map(([t, d]) => ({ target: t, de: d, level: g.level }))),
          ]
        : JV_GRAMMAR.flatMap((g) => g.examples.map(([t, d]) => ({ target: t, de: d, level: g.level })));
    const picked = pool.sort(() => Math.random() - 0.5).slice(0, count);
    return {
      instructions:
        direction === 'target-to-de'
          ? 'Gib dem Lernenden nacheinander die Sätze in der Zielsprache und lass sie ins Deutsche übersetzen. Bewerte Bedeutung, nicht Wort-für-Wort.'
          : direction === 'de-to-target'
            ? 'Gib dem Lernenden nacheinander die deutschen Sätze und lass sie in die Zielsprache übersetzen. Akzeptiere sinngleiche Varianten; korrigiere Affixe, Wortstellung und Register.'
            : 'Wechsle die Richtung ab: mal Deutsch → Zielsprache, mal Zielsprache → Deutsch.',
      items: picked.map((p, i) => ({ nr: i + 1, ...p })),
      afterwards: 'Rufe am Ende log_writing_session mit Punktzahl, Fehlern und Stärken auf und für wiederkehrende Fehler log_issue.',
    };
  }
  return {
    instructions:
      mode === 'conversation'
        ? 'Führe ein natürliches Gespräch in der Zielsprache auf dem Niveau des Lernenden. Benutze hauptsächlich bekannten Wortschatz (comprehensible input, ca. 90–95 % bekannte Wörter). Korrigiere Fehler kurz und freundlich nach jeder Antwort (recast), erkläre auf Deutsch nur bei Bedarf.'
        : 'Gib dem Lernenden das Schreibthema. Nach dem Text: markiere Fehler, gib eine korrigierte Fassung, erkläre die 2–3 wichtigsten Punkte auf Deutsch und bewerte (0–100).',
    topicSuggestions: lang === 'id' ? TOPICS[level] : ['Stell dich auf Krama vor.', 'Erzähl einem Freund (Ngoko) von deinem Tag.', 'Frag eine ältere Person höflich nach dem Weg (Krama alus).'],
    knownVocabularySample: (await vocabulary(uid, lang, 'known', undefined, 120)),
    currentlyLearning: (await vocabulary(uid, lang, 'learning', undefined, 40)),
    afterwards: 'Rufe am Ende log_writing_session auf. Neue nützliche Wörter mit add_words_to_deck aufnehmen, richtig/falsch benutzte bekannte Wörter mit grade_words bewerten, wiederkehrende Fehler mit log_issue festhalten.',
  };
}

// ---------- Level assessment (writing part, rated by an AI tutor) ----------
const RUBRIC = [
  { key: 'task', name: 'Aufgabenerfüllung', desc: 'Inhalt vollständig, Textsorte und Adressat getroffen' },
  { key: 'coherence', name: 'Kohärenz & Aufbau', desc: 'Gliederung, Konnektoren, Absatzlogik' },
  { key: 'vocabulary', name: 'Wortschatzspektrum', desc: 'Breite, Präzision, Idiomatik, Affixe' },
  { key: 'grammar', name: 'Grammatische Korrektheit', desc: 'Affixe, Passiv, Satzbau, Rechtschreibung (EYD)' },
  { key: 'register', name: 'Register & Stil', desc: 'angemessene Formalität (baku/umgangssprachlich), Höflichkeit, Stilmittel' },
] as const;

const LEVEL_DESCRIPTORS: Record<Level, string> = {
  A1: 'Einfache Sätze über sich selbst; isolierte Wendungen.',
  A2: 'Kurze, einfache Notizen und Mitteilungen; einfache Konnektoren (dan, tetapi, karena).',
  B1: 'Zusammenhängende Texte zu vertrauten Themen; Erfahrungen und Meinungen begründen.',
  B2: 'Klare, detaillierte Texte; Argumente abwägen; formelle Briefe in bahasa baku.',
  C1: 'Gut strukturierte Texte zu komplexen Themen; flexibles Register; Nominalstil, Kohäsionsmittel.',
  C2: 'Stilistisch souveräne, nuancierte Texte; Register und Textsorten (Essay, Rede, Glosse) gezielt eingesetzt; nahezu fehlerfrei.',
};

export async function assessmentTask(uid: ObjectId, lang: 'id' | 'jv', level: Level) {
  const objective = await col.results().find({ userId: uid, kind: 'test', ref: `${lang}:${level}` }).sort({ ts: -1 }).limit(3).toArray();
  return {
    level,
    targetDescriptor: LEVEL_DESCRIPTORS[level],
    task: {
      instructions:
        'Gib dem Lernenden EINE der folgenden Schreibaufgaben (oder lass ihn wählen). Mindestlänge: A1–A2 ca. 60 Wörter, B1–B2 ca. 150, C1 ca. 250, C2 ca. 400. ' +
        'Keine Hilfe während des Schreibens. Danach jedes Kriterium mit 0–5 bewerten (3 = Niveau erreicht), Fehler mit Korrektur auflisten und record_level_assessment aufrufen.',
      prompts: lang === 'id' ? TOPICS[level] : ['Schreib einen kurzen Brief an deine Großeltern auf Krama alus.', 'Erzähl einem Freund (Ngoko) von deinem Wochenende.'],
    },
    rubric: RUBRIC.map((r) => ({ ...r, scale: '0 = nicht vorhanden · 1–2 = unter Niveau · 3 = Niveau erreicht · 4–5 = über Niveau' })),
    previousObjectiveTests: objective.map((r) => ({ percent: Math.round((r.score / r.total) * 100), date: r.ts.toISOString().slice(0, 10) })),
  };
}

export async function recordAssessment(
  uid: ObjectId,
  a: { lang: 'id' | 'jv'; level: Level; criteria: Record<string, number>; feedback: string; wordCount?: number; mistakes?: { original: string; correction: string; explanation?: string }[] },
) {
  const values = RUBRIC.map((r) => Math.max(0, Math.min(5, a.criteria[r.key] ?? 0)));
  const score = values.reduce((s, v) => s + v, 0);
  const total = RUBRIC.length * 5;
  const passed = values.every((v) => v >= 3);
  const r = await col.results().insertOne({
    userId: uid,
    kind: 'assessment',
    ref: `${a.lang}:${a.level}`,
    score,
    total,
    detail: { criteria: Object.fromEntries(RUBRIC.map((rb, i) => [rb.key, values[i]])), feedback: a.feedback, wordCount: a.wordCount, mistakes: a.mistakes ?? [], passed },
    ts: new Date(),
  });
  return { id: r.insertedId.toHexString(), percent: Math.round((score / total) * 100), passed, note: passed ? 'Alle Kriterien auf Niveau – Schreibteil bestanden.' : 'Mindestens ein Kriterium unter Niveau (< 3).' };
}
