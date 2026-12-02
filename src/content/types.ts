export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;
export type Level = (typeof LEVELS)[number];

export type Lang = 'id' | 'jv';

/** Decks group cards for scheduling and statistics. */
export type DeckId = 'id-vocab' | 'id-grammar' | 'jv-aksara' | 'jv-vocab' | 'jv-grammar';

export interface VocabEntry {
  id: string;
  word: string;
  de: string;
  pos: string;
  level: Level;
  /** Example sentence (Indonesian) */
  ex?: string;
  /** Example translation (German) */
  exDe?: string;
  /** English meaning and example translation (optional; the UI falls back to German) */
  en?: string;
  exEn?: string;
  /** Root word if derived (for word families) */
  root?: string;
  /** frequency/teaching order (lower = earlier) */
  order: number;
}

export interface JvEntry {
  id: string;
  ngoko: string;
  krama: string;
  /** Krama inggil (honorific, for others) */
  ki?: string;
  de: string;
  pos: string;
  level: Level;
  note?: string;
  /** English meaning and note (optional; the UI falls back to German) */
  en?: string;
  noteEn?: string;
  order: number;
}

export type Exercise =
  | { type: 'gap'; q: string; answers: string[]; hint?: string }
  | { type: 'mc'; q: string; options: string[]; correct: number; explain?: string }
  | { type: 'order'; de: string; answer: string }
  | { type: 'tr'; de: string; answers: string[] };

export interface GrammarPoint {
  id: string;
  lang: Lang;
  level: Level;
  title: string;
  summary: string;
  /** Markdown body (German) */
  body: string;
  examples: [string, string][];
  exercises: Exercise[];
  /** English version of the lesson text (optional; the UI falls back to German) */
  en?: GrammarEn;
}

/** English text of a lesson. `ex` translates exercises in place (see localize.ts). */
export interface GrammarEn {
  title: string;
  summary: string;
  body: string;
  /** translations of examples[i][1] */
  examples?: string[];
  /** full replacement of `exercises` (same order and shape) */
  exercises?: Exercise[];
  /**
   * Per-exercise English text, same order as `exercises`. A string replaces the prompt
   * (`q` for mc/gap, `de` for order/tr). A string[] is [prompt, ...options] and also
   * replaces the options of an mc exercise (correct option first). '' keeps the German.
   */
  ex?: (string | string[])[];
}

export interface ReadingQuestion {
  q: string;
  options: string[];
  correct: number;
}

export interface Reading {
  id: string;
  level: Level;
  title: string;
  titleDe: string;
  /** Paragraphs of Indonesian text */
  text: string[];
  /** Paragraph translations */
  de: string[];
  /** English title and paragraph translations (optional) */
  titleEn?: string;
  en?: string[];
  questions: ReadingQuestion[];
}

export interface CanDo {
  level: Level;
  items: string[];
  /** English version of items (optional) */
  itemsEn?: string[];
}

/** All database-backed learning content, delivered to clients as one versioned bundle. */
export interface ContentBundle {
  version: string;
  idVocab: VocabEntry[];
  jvVocab: JvEntry[];
  grammar: GrammarPoint[];
  readings: Reading[];
  cando: { id: CanDo[]; jv: CanDo[] };
}
