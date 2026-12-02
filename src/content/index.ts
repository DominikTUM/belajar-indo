// Runtime content registry. Vocabulary, grammar and readings come from the database
// (as a versioned ContentBundle) and are applied with applyBundle(). The Aksara Jawa
// script tables are static code and always available.
import type { CanDo, ContentBundle, DeckId, GrammarPoint, JvEntry, Level, Reading, VocabEntry } from './types.ts';
import { AKSARA_LESSONS, NGLEGENA, READING_WORDS, type AksaraItem } from './jv/aksara.ts';
import { localizeBundle } from './localize.ts';
import { getLang, subscribeLang } from '../i18n/lang.ts';

export * from './types.ts';
export { AKSARA_LESSONS, READING_WORDS, NGLEGENA };

const slug = (s: string) => s.toLowerCase().replace(/\s+/g, '_');

// ---------- Mutable registries (filled by applyBundle) ----------
export const ID_VOCAB: VocabEntry[] = [];
export const ID_VOCAB_BY_ID = new Map<string, VocabEntry>();
/** lowercase headword → entries */
export const ID_DICT = new Map<string, VocabEntry[]>();
/** Word families: root → entries */
export const ID_FAMILIES = new Map<string, VocabEntry[]>();
export const JV_VOCAB: JvEntry[] = [];
export const JV_VOCAB_BY_ID = new Map<string, JvEntry>();
export const ID_GRAMMAR: GrammarPoint[] = [];
export const JV_GRAMMAR: GrammarPoint[] = [];
export const GRAMMAR_BY_ID = new Map<string, GrammarPoint>();
export const READINGS: Reading[] = [];
export const CANDO_ID: CanDo[] = [];
export const CANDO_JV: CanDo[] = [];
export const CARDS: CardDef[] = [];
export const CARD_BY_ID = new Map<string, CardDef>();
export let CONTENT_VERSION = '';

export const familyOf = (v: VocabEntry) => ID_FAMILIES.get((v.root ?? v.word).toLowerCase()) ?? [];

// ---------- Aksara (static) ----------
export const AKSARA_ITEMS = new Map<string, AksaraItem & { lesson: string }>();
for (const l of AKSARA_LESSONS) for (const it of l.items) AKSARA_ITEMS.set(it.id, { ...it, lesson: l.id });

// ---------- Cards ----------
export type CardKind =
  | 'idv-r' // Indonesian → German
  | 'idv-p' // German → Indonesian (typed)
  | 'gram' // grammar exercise
  | 'ak-r' // glyph → latin
  | 'ak-p' // latin → glyph
  | 'ak-w' // read a word
  | 'jv-r' // ngoko → German
  | 'jv-k' // → krama
  | 'jv-ki' // → krama inggil
  | 'cw-r'; // custom (dictionary) word → meaning

export interface CardDef {
  id: string;
  deck: DeckId;
  kind: CardKind;
  ref: string;
  level: Level;
  order: number;
  /** Card that must be in review state before this one is introduced */
  requires?: string;
  /** true: only introduced explicitly (grammar lessons, dictionary words) */
  manual?: boolean;
}

function buildCards(): CardDef[] {
  const cards: CardDef[] = [];
  for (const v of ID_VOCAB) {
    cards.push({ id: `idv:${v.id}:r`, deck: 'id-vocab', kind: 'idv-r', ref: v.id, level: v.level, order: v.order * 2 });
    cards.push({ id: `idv:${v.id}:p`, deck: 'id-vocab', kind: 'idv-p', ref: v.id, level: v.level, order: v.order * 2 + 1, requires: `idv:${v.id}:r` });
  }
  ID_GRAMMAR.forEach((g, i) => cards.push({ id: `gram:${g.id}`, deck: 'id-grammar', kind: 'gram', ref: g.id, level: g.level, order: i, manual: true }));
  JV_GRAMMAR.forEach((g, i) => cards.push({ id: `gram:${g.id}`, deck: 'jv-grammar', kind: 'gram', ref: g.id, level: g.level, order: i, manual: true }));
  let o = 0;
  AKSARA_LESSONS.forEach((lesson, li) => {
    const level: Level = li < 6 ? 'A1' : li < 9 ? 'A2' : 'B1';
    for (const it of lesson.items) {
      cards.push({ id: `ak:${it.id}:r`, deck: 'jv-aksara', kind: 'ak-r', ref: it.id, level, order: o++ });
      if (['l1', 'l2', 'l3', 'l4'].includes(lesson.id))
        cards.push({ id: `ak:${it.id}:p`, deck: 'jv-aksara', kind: 'ak-p', ref: it.id, level, order: o++, requires: `ak:${it.id}:r` });
    }
    if (lesson.id === 'l8')
      READING_WORDS.forEach((w) => cards.push({ id: `ak:w:${slug(w.latin)}`, deck: 'jv-aksara', kind: 'ak-w', ref: w.latin, level: 'A2', order: o++ }));
  });
  for (const v of JV_VOCAB) {
    cards.push({ id: `jv:${v.id}:r`, deck: 'jv-vocab', kind: 'jv-r', ref: v.id, level: v.level, order: v.order * 3 });
    if (v.krama !== v.ngoko)
      cards.push({ id: `jv:${v.id}:k`, deck: 'jv-vocab', kind: 'jv-k', ref: v.id, level: v.level, order: v.order * 3 + 1, requires: `jv:${v.id}:r` });
    if (v.ki && v.ki !== v.krama)
      cards.push({
        id: `jv:${v.id}:ki`,
        deck: 'jv-vocab',
        kind: 'jv-ki',
        ref: v.id,
        level: v.level,
        order: v.order * 3 + 2,
        requires: v.krama !== v.ngoko ? `jv:${v.id}:k` : `jv:${v.id}:r`,
      });
  }
  return cards;
}

const replace = <T>(arr: T[], items: T[]) => {
  arr.length = 0;
  arr.push(...items);
};

let RAW: ContentBundle | null = null;

/** Load a content bundle into the registries (idempotent). Content is localized to the UI language. */
export function applyBundle(raw: ContentBundle) {
  RAW = raw;
  const b = localizeBundle(raw, getLang());
  replace(ID_VOCAB, [...b.idVocab].sort((x, y) => x.order - y.order));
  ID_VOCAB_BY_ID.clear();
  ID_DICT.clear();
  ID_FAMILIES.clear();
  for (const v of ID_VOCAB) {
    ID_VOCAB_BY_ID.set(v.id, v);
    const k = v.word.toLowerCase();
    ID_DICT.set(k, [...(ID_DICT.get(k) ?? []), v]);
  }
  const roots = new Set(ID_VOCAB.filter((v) => v.root).map((v) => v.root!.toLowerCase()));
  for (const v of ID_VOCAB) {
    const root = (v.root ?? v.word).toLowerCase();
    if (!v.root && !roots.has(root)) continue;
    ID_FAMILIES.set(root, [...(ID_FAMILIES.get(root) ?? []), v]);
  }
  replace(JV_VOCAB, [...b.jvVocab].sort((x, y) => x.order - y.order));
  JV_VOCAB_BY_ID.clear();
  for (const v of JV_VOCAB) JV_VOCAB_BY_ID.set(v.id, v);
  replace(
    ID_GRAMMAR,
    b.grammar.filter((g) => g.lang === 'id'),
  );
  replace(
    JV_GRAMMAR,
    b.grammar.filter((g) => g.lang === 'jv'),
  );
  GRAMMAR_BY_ID.clear();
  for (const g of b.grammar) GRAMMAR_BY_ID.set(g.id, g);
  replace(READINGS, b.readings);
  replace(CANDO_ID, b.cando.id);
  replace(CANDO_JV, b.cando.jv);
  replace(CARDS, buildCards());
  CARD_BY_ID.clear();
  for (const c of CARDS) CARD_BY_ID.set(c.id, c);
  CONTENT_VERSION = b.version;
}

// Re-localize the registries whenever the UI language changes (runs before React re-renders).
subscribeLang(() => {
  if (RAW) applyBundle(RAW);
});

/** Dictionary words the user added (from Wiktionary or an AI tutor). Stored in kv "customWords". */
export interface CustomWord {
  lang: 'id' | 'jv';
  word: string;
  meaning: string;
  pos?: string;
  example?: string;
  addedAt: number;
}
export const customCardId = (w: { lang: string; word: string }) => `cw:${w.lang}:${slug(w.word)}`;
export function customCardDef(w: CustomWord): CardDef {
  return { id: customCardId(w), deck: w.lang === 'id' ? 'id-vocab' : 'jv-vocab', kind: 'cw-r', ref: `${w.lang}:${w.word}`, level: 'B1', order: -1, manual: true };
}

export const DECKS: { id: DeckId; name: string; lang: 'id' | 'jv' }[] = [
  { id: 'id-vocab', name: 'Indonesisch · Wortschatz', lang: 'id' },
  { id: 'id-grammar', name: 'Indonesisch · Grammatik', lang: 'id' },
  { id: 'jv-aksara', name: 'Aksara Jawa', lang: 'jv' },
  { id: 'jv-vocab', name: 'Javanisch · Wortschatz', lang: 'jv' },
  { id: 'jv-grammar', name: 'Javanisch · Grammatik', lang: 'jv' },
];
