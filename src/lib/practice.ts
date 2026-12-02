// Generators for free practice modes and level tests (Einstufungstests).
import {
  AKSARA_LESSONS,
  ID_GRAMMAR,
  ID_VOCAB,
  JV_GRAMMAR,
  JV_VOCAB,
  NGLEGENA,
  READINGS,
  READING_WORDS,
  LEVELS,
  type Exercise,
  type Level,
  type VocabEntry,
} from '../content';
import { toAksara } from './aksara';
import { t } from '../i18n';
import { sample, shuffle } from './text';

/** An exercise plus optional presentation extras. */
export type Question = Exercise & {
  section?: string;
  /** Large display (aksara glyph, word) */
  big?: string;
  bigClass?: 'aksara' | 'word';
  /** Play this text via TTS (listening) */
  audio?: { text: string; lang: 'id' | 'jv' };
  /** Reading passage shown above the question */
  readingId?: string;
};

const mcQ = (q: string, correct: string, wrong: string[], extra: Partial<Question> = {}): Question => {
  const options = shuffle([correct, ...wrong]);
  return { type: 'mc', q, options, correct: options.indexOf(correct), ...extra } as Question;
};

function distractors<T>(pool: T[], exclude: T, n: number, key: (t: T) => string): T[] {
  const seen = new Set([key(exclude)]);
  const out: T[] = [];
  for (const x of shuffle(pool)) {
    const k = key(x);
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(x);
    if (out.length >= n) break;
  }
  return out;
}

const vocabOf = (levels: Level[]) => ID_VOCAB.filter((v) => levels.includes(v.level));
const shortDe = (de: string) => de.split(/[;(]/)[0].trim();

export function vocabMeaningMC(levels: Level[], n: number): Question[] {
  const pool = vocabOf(levels);
  return sample(pool, n).map((v) => {
    const wrong = distractors(pool, v, 3, (x) => shortDe(x.de)).map((x) => shortDe(x.de));
    return mcQ(t('Was bedeutet …?'), shortDe(v.de), wrong, { big: v.word, bigClass: 'word', section: t('Wortschatz') });
  });
}

export function vocabReverseMC(levels: Level[], n: number): Question[] {
  const pool = vocabOf(levels);
  return sample(pool, n).map((v) => {
    const wrong = distractors(pool, v, 3, (x) => x.word).map((x) => x.word);
    return mcQ(t('Wie heißt „{w}“ auf Indonesisch?', { w: shortDe(v.de) }), v.word, wrong, { section: t('Wortschatz') });
  });
}

export function vocabTyping(levels: Level[], n: number): Question[] {
  return sample(vocabOf(levels), n).map(
    (v): Question => ({ type: 'tr', de: shortDe(v.de), answers: [v.word], section: t('Wortschatz') }),
  );
}

export function listening(levels: Level[], n: number): Question[] {
  const pool = vocabOf(levels).filter((v) => v.ex);
  return sample(pool, n).map((v, i) => {
    if (i % 2 === 0) {
      const wrong = distractors(pool, v, 3, (x) => shortDe(x.de)).map((x) => shortDe(x.de));
      return mcQ(t('Hör zu: Was bedeutet das Wort?'), shortDe(v.de), wrong, {
        audio: { text: v.word, lang: 'id' },
        section: t('Hören'),
      });
    }
    return {
      type: 'gap',
      q: t('Hör zu und schreib, was du hörst: ___'),
      answers: [v.word],
      audio: { text: v.word, lang: 'id' },
      section: t('Hören'),
    } as Question;
  });
}

export function dictation(levels: Level[], n: number): Question[] {
  const pool = vocabOf(levels).filter((v) => v.ex && v.ex.split(' ').length <= 7);
  return sample(pool, n).map(
    (v): Question => ({
      type: 'gap',
      q: t('Diktat – schreib den Satz: ___'),
      answers: [v.ex!],
      audio: { text: v.ex!, lang: 'id' },
      section: t('Hören'),
    }),
  );
}

export function grammarDrill(levels: Level[], n: number, lang: 'id' | 'jv' = 'id'): Question[] {
  const pts = (lang === 'id' ? ID_GRAMMAR : JV_GRAMMAR).filter((g) => levels.includes(g.level));
  const all = pts.flatMap((g) => g.exercises.map((e) => ({ ...e, section: t('Grammatik · {title}', { title: g.title }) }) as Question));
  return sample(all, n);
}

/** Word formation: root + meaning → derived word. */
export function wordFormation(levels: Level[], n: number): Question[] {
  const pool = vocabOf(levels).filter((v) => v.root && v.root !== v.word && !v.root.includes(' '));
  return sample(pool, n).map(
    (v): Question => ({
      type: 'gap',
      q: t('Wurzel **{root}** → „{w}“: ___', { root: v.root ?? '', w: shortDe(v.de) }),
      answers: [v.word],
      section: t('Wortbildung'),
    }),
  );
}

/** Sentence building from vocab example sentences. */
export function sentenceOrder(levels: Level[], n: number): Question[] {
  const pool = vocabOf(levels).filter((v) => v.ex && v.exDe && v.ex.split(' ').length >= 3 && v.ex.split(' ').length <= 8);
  return sample(pool, n).map(
    (v): Question => ({ type: 'order', answer: v.ex!.replace(/[.!?]$/, ''), de: v.exDe!, section: t('Satzbau') }),
  );
}

export function readingQuestions(level: Level, maxTexts = 1): Question[] {
  const texts = sample(
    READINGS.filter((r) => r.level === level),
    maxTexts,
  );
  return texts.flatMap((r) =>
    r.questions.map((q) => {
      const correct = q.options[q.correct];
      return mcQ(q.q, correct, q.options.filter((_, i) => i !== q.correct), { readingId: r.id, section: t('Lesen') });
    }),
  );
}

// ---------- Javanese ----------
const jvOf = (levels: Level[]) => JV_VOCAB.filter((v) => levels.includes(v.level));

export function jvMeaningMC(levels: Level[], n: number): Question[] {
  const pool = jvOf(levels);
  return sample(pool, n).map((v) => {
    const wrong = distractors(pool, v, 3, (x) => shortDe(x.de)).map((x) => shortDe(x.de));
    return mcQ(t('Was bedeutet das (ngoko)?'), shortDe(v.de), wrong, { big: v.ngoko, bigClass: 'word', section: t('Wortschatz') });
  });
}

type Situation = { text: string; form: 'ngoko' | 'krama' | 'ki' };
const SITUATIONS: Situation[] = [
  { text: 'Du sprichst mit einem guten Freund über **dich selbst**.', form: 'ngoko' },
  { text: 'Du sprichst mit deinem jüngeren Bruder über **ihn**.', form: 'ngoko' },
  { text: 'Du sprichst mit einem älteren Fremden über **dich selbst**.', form: 'krama' },
  { text: 'Du sprichst mit der Verkäuferin auf dem Markt über **dich selbst**.', form: 'krama' },
  { text: 'Du sprichst mit deiner Großmutter über **sie** (Respektsperson).', form: 'ki' },
  { text: 'Du sprichst mit deinem Lehrer über **ihn** (Respektsperson).', form: 'ki' },
];

/** Speech-level trainer: pick the right register for the situation. */
export function speechLevels(levels: Level[], n: number): Question[] {
  const pool = jvOf(levels).filter((v) => v.krama !== v.ngoko && v.ki && v.ki !== v.krama && v.pos === 'v');
  const pool2 = pool.length >= 4 ? pool : jvOf(['A1', 'A2', 'B1']).filter((v) => v.ki && v.ki !== v.krama && v.krama !== v.ngoko);
  return sample(pool2, n).map((v) => {
    const sit = SITUATIONS[Math.floor(Math.random() * SITUATIONS.length)];
    const correct = sit.form === 'ngoko' ? v.ngoko : sit.form === 'krama' ? v.krama : v.ki!;
    const options = [...new Set([v.ngoko, v.krama, v.ki!])];
    const wrong = options.filter((o) => o !== correct);
    return mcQ(`${t(sit.text)}\n${t('Welche Form von „{w}“?', { w: shortDe(v.de) })}`, correct, wrong, { section: t('Sprachebenen') });
  });
}

export function kramaTyping(levels: Level[], n: number): Question[] {
  const pool = jvOf(levels).filter((v) => v.krama !== v.ngoko);
  return sample(pool, n).map(
    (v): Question => ({
      type: 'gap',
      q: t('Krama von **{w}** („{m}“): ___', { w: v.ngoko, m: shortDe(v.de) }),
      answers: [v.krama],
      section: t('Krama'),
    }),
  );
}

// ---------- Aksara ----------
export function aksaraLetters(n: number, lessonIds?: string[]): Question[] {
  const items = AKSARA_LESSONS.filter((l) => !lessonIds || lessonIds.includes(l.id)).flatMap((l) => l.items);
  return sample(items, n).map((it) => {
    const wrong = distractors(items, it, 3, (x) => x.latin).map((x) => x.latin);
    return mcQ(t('Wie liest man das?'), it.latin, wrong, { big: it.glyph, bigClass: 'aksara', section: t('Aksara') });
  });
}

export function aksaraWrite(n: number): Question[] {
  return sample(NGLEGENA, n).map((l) => {
    const wrong = distractors(NGLEGENA, l, 3, (x) => x.glyph).map((x) => x.glyph);
    return mcQ(t('Welches Zeichen ist „{latin}“?', { latin: l.latin }), l.glyph, wrong, { section: t('Aksara'), bigClass: 'aksara' });
  });
}

export function aksaraWords(n: number, eAsTaling = false): Question[] {
  return sample(READING_WORDS, n).map(
    (w): Question => ({
      type: 'gap',
      q: t('Lies das Wort (lateinisch schreiben): ___'),
      answers: [w.latin],
      big: toAksara(w.latin, { eAsTaling }),
      bigClass: 'aksara',
      section: t('Aksara lesen'),
    }),
  );
}

// ---------- Level tests ----------
export interface LevelTest {
  lang: 'id' | 'jv';
  level: Level;
  questions: Question[];
}

export const PASS_MARK = 0.7;

export function buildLevelTest(lang: 'id' | 'jv', level: Level): LevelTest {
  if (lang === 'id') {
    return {
      lang,
      level,
      questions: [
        ...vocabMeaningMC([level], 6),
        ...vocabReverseMC([level], 4),
        ...listening([level], 2),
        ...grammarDrill([level], 10),
        ...(level === 'A1' || level === 'A2' ? wordFormation(['B1'], 0) : wordFormation([level], 3)),
        ...readingQuestions(level, 1),
      ],
    };
  }
  const aksaraLessons = level === 'A1' ? ['l1', 'l2', 'l3', 'l4', 'l5'] : level === 'A2' ? ['l5', 'l6', 'l7', 'l8'] : undefined;
  return {
    lang,
    level,
    questions: [
      ...aksaraLetters(5, aksaraLessons),
      ...(level !== 'A1' ? aksaraWords(3) : aksaraWrite(3)),
      ...jvMeaningMC([level], 6),
      ...kramaTyping([level], 4),
      ...speechLevels([level], 4),
      ...grammarDrill([level], 5, 'jv'),
    ],
  };
}

export const TEST_LEVELS: Record<'id' | 'jv', Level[]> = {
  id: [...LEVELS],
  jv: ['A1', 'A2', 'B1'],
};

export type PracticeMode = {
  id: string;
  lang: 'id' | 'jv';
  title: string;
  desc: string;
  build: (levels: Level[], opts: { eAsTaling: boolean }) => Question[];
};

export const PRACTICE_MODES: PracticeMode[] = [
  { id: 'id-meaning', lang: 'id', title: 'Vokabel-Quiz', desc: 'Indonesisch → Deutsch, Multiple Choice', build: (l) => vocabMeaningMC(l, 15) },
  { id: 'id-reverse', lang: 'id', title: 'Umgekehrt', desc: 'Deutsch → Indonesisch, Multiple Choice', build: (l) => vocabReverseMC(l, 15) },
  { id: 'id-typing', lang: 'id', title: 'Schreiben', desc: 'Deutsch → Indonesisch tippen', build: (l) => vocabTyping(l, 12) },
  { id: 'id-listening', lang: 'id', title: 'Hörverstehen', desc: 'Wörter hören, verstehen und schreiben', build: (l) => listening(l, 12) },
  { id: 'id-dictation', lang: 'id', title: 'Diktat', desc: 'Ganze Sätze hören und aufschreiben', build: (l) => dictation(l, 8) },
  { id: 'id-grammar', lang: 'id', title: 'Grammatik-Drill', desc: 'Gemischte Übungen aus allen Lektionen', build: (l) => grammarDrill(l, 15) },
  { id: 'id-formation', lang: 'id', title: 'Wortbildung', desc: 'Aus Wurzel + Bedeutung das Wort bilden', build: (l) => wordFormation(l.some((x) => x !== 'A1') ? l : ['A2', 'B1'], 12) },
  { id: 'id-order', lang: 'id', title: 'Satzbau', desc: 'Sätze aus Wörtern zusammensetzen', build: (l) => sentenceOrder(l, 10) },
  { id: 'jv-letters', lang: 'jv', title: 'Aksara lesen', desc: 'Zeichen erkennen (alle Lektionen)', build: () => aksaraLetters(15) },
  { id: 'jv-write', lang: 'jv', title: 'Aksara finden', desc: 'Latein → richtiges Zeichen wählen', build: () => aksaraWrite(15) },
  { id: 'jv-words', lang: 'jv', title: 'Wörter lesen', desc: 'Ganze Wörter in Aksara Jawa entziffern', build: (_, o) => aksaraWords(12, o.eAsTaling) },
  { id: 'jv-meaning', lang: 'jv', title: 'Javanisch-Quiz', desc: 'Ngoko-Wörter verstehen', build: (l) => jvMeaningMC(l, 15) },
  { id: 'jv-krama', lang: 'jv', title: 'Krama-Training', desc: 'Ngoko → Krama tippen', build: (l) => kramaTyping(l, 12) },
  { id: 'jv-levels', lang: 'jv', title: 'Sprachebenen', desc: 'Ngoko, Krama oder Krama inggil – je nach Situation', build: (l) => speechLevels(l, 12) },
  { id: 'jv-grammar', lang: 'jv', title: 'Grammatik (Jawa)', desc: 'Übungen aus den Javanisch-Lektionen', build: (l) => grammarDrill(l, 12, 'jv') },
];

export type { VocabEntry };
