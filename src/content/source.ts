// Builds the content bundle from the prepared source files in ./data.
// Used by the seed script (→ MongoDB) and by tests. NOT imported by the web client.
import { createHash } from 'node:crypto';
import { lines } from './helpers.ts';
import type { CanDo, ContentBundle, GrammarEn, GrammarPoint, JvEntry, Level, Reading, VocabEntry } from './types.ts';
import { A1, A2 } from './data/id/vocab-a.ts';
import { B1, B2 } from './data/id/vocab-b.ts';
import { C1 } from './data/id/vocab-c.ts';
import { C2 } from './data/id/vocab-c2.ts';
import { GRAMMAR_C2 } from './data/id/grammar-c2.ts';
import { CANDO_C2, READINGS_C2 } from './data/id/readings-c2.ts';
import { GRAMMAR_A } from './data/id/grammar-a.ts';
import { GRAMMAR_B } from './data/id/grammar-b.ts';
import { GRAMMAR_C } from './data/id/grammar-c.ts';
import { CANDO_ID, READINGS } from './data/id/readings.ts';
import { JV_A1, JV_A2, JV_B1 } from './data/jv/vocab.ts';
import { GRAMMAR_A_EN } from './data/en/grammar-a.ts';
import { GRAMMAR_B_EN } from './data/en/grammar-b.ts';
import { GRAMMAR_C_EN } from './data/en/grammar-c.ts';
import { CANDO_ID_EN, READINGS_EN } from './data/en/readings.ts';
import { CANDO_JV_EN, GRAMMAR_JV_EN } from './data/en/grammar-jv.ts';
import { JV_A1_EN, JV_A2_EN, JV_B1_EN } from './data/en/vocab-jv.ts';
import { A1_EN, A2_EN } from './data/en/vocab-a.ts';
import { B1_EN, B2_EN } from './data/en/vocab-b.ts';
import { C1_EN } from './data/en/vocab-c.ts';
import { C2_EN } from './data/en/vocab-c2.ts';
import { GRAMMAR_C2_EN } from './data/en/grammar-c2.ts';
import { CANDO_JV, GRAMMAR_JV } from './data/jv/grammar.ts';

const slug = (s: string) => s.toLowerCase().replace(/\s+/g, '_');

/** English overlays (same rows, same order as the German source). Levels without an overlay show German. */
const EN_VOCAB: Partial<Record<Level, string>> = { A1: A1_EN, A2: A2_EN, B1: B1_EN, B2: B2_EN, C1: C1_EN, C2: C2_EN };

function parseVocab(): VocabEntry[] {
  const out: VocabEntry[] = [];
  const seen = new Map<string, number>();
  let order = 0;
  const src: [Level, string][] = [
    ['A1', A1],
    ['A2', A2],
    ['B1', B1],
    ['B2', B2],
    ['C1', C1],
    ['C2', C2],
  ];
  for (const [level, text] of src) {
    const rows = lines(text);
    const enText = EN_VOCAB[level];
    const enRows = enText ? lines(enText) : null;
    if (enRows && enRows.length !== rows.length) throw new Error(`English vocabulary overlay ${level}: ${enRows.length} rows, expected ${rows.length}`);
    for (const [i, [word, de, pos, ex, exDe, root]] of rows.entries()) {
      const base = slug(word);
      const n = (seen.get(base) ?? 0) + 1;
      seen.set(base, n);
      const e: VocabEntry = { id: n === 1 ? base : `${base}~${n}`, word, de, pos, level, order: order++ };
      if (ex) e.ex = ex;
      if (exDe) e.exDe = exDe;
      if (root) e.root = root;
      const en = enRows?.[i];
      if (en) {
        if (en[0] !== word) throw new Error(`English vocabulary overlay ${level} row ${i + 1}: "${en[0]}" does not match "${word}"`);
        if (en[1]) e.en = en[1];
        if (en[2]) e.exEn = en[2];
      }
      out.push(e);
    }
  }
  return out;
}

function parseJv(): JvEntry[] {
  const out: JvEntry[] = [];
  let order = 0;
  const src: [Level, string, string][] = [
    ['A1', JV_A1, JV_A1_EN],
    ['A2', JV_A2, JV_A2_EN],
    ['B1', JV_B1, JV_B1_EN],
  ];
  const seen = new Set<string>();
  for (const [level, text, textEn] of src) {
    const en = lines(textEn);
    const rows = lines(text);
    if (en.length !== rows.length) throw new Error(`English Javanese overlay ${level}: ${en.length} rows, expected ${rows.length}`);
    for (const [i, [ngoko, krama, ki, de, pos, note]] of rows.entries()) {
      const [enWord, enText, enNote] = en[i];
      if (enWord !== ngoko) throw new Error(`English Javanese overlay ${level} row ${i}: "${enWord}" != "${ngoko}"`);
      let id = slug(ngoko);
      while (seen.has(id)) id += '~';
      seen.add(id);
      const e: JvEntry = { id, ngoko, krama: krama === '=' || !krama ? ngoko : krama, de, pos, level, order: order++ };
      if (ki) e.ki = ki === '=' ? ngoko : ki;
      if (note) e.note = note;
      if (enText) e.en = enText;
      if (enNote) e.noteEn = enNote;
      out.push(e);
    }
  }
  return out;
}

const GRAMMAR_EN: Record<string, GrammarEn> = { ...GRAMMAR_A_EN, ...GRAMMAR_B_EN, ...GRAMMAR_C_EN, ...GRAMMAR_C2_EN, ...GRAMMAR_JV_EN };

function withItemsEn(c: CanDo, en: Record<string, string[]>): CanDo {
  const items = en[c.level];
  if (!items) return c;
  if (items.length !== c.items.length) throw new Error(`English can-do ${c.level}: ${items.length} items, expected ${c.items.length}`);
  return { ...c, itemsEn: items };
}

function withReadingsEn(readings: Reading[]): Reading[] {
  for (const id of Object.keys(READINGS_EN)) {
    if (!readings.some((r) => r.id === id)) throw new Error(`English reading overlay for unknown reading "${id}"`);
  }
  return readings.map((r) => {
    const en = READINGS_EN[r.id];
    if (!en) return r;
    if (en.text.length !== r.de.length) throw new Error(`English reading "${r.id}": ${en.text.length} paragraphs, expected ${r.de.length}`);
    return { ...r, titleEn: en.title, en: en.text };
  });
}

function withGrammarEn(points: GrammarPoint[]): GrammarPoint[] {
  for (const id of Object.keys(GRAMMAR_EN)) {
    if (!points.some((g) => g.id === id)) throw new Error(`English grammar overlay for unknown lesson "${id}"`);
  }
  return points.map((g) => {
    const en = GRAMMAR_EN[g.id];
    if (!en) return g;
    if (en.examples && en.examples.length !== g.examples.length) throw new Error(`English grammar "${g.id}": ${en.examples.length} examples, expected ${g.examples.length}`);
    if (en.ex && en.ex.length !== g.exercises.length) throw new Error(`English grammar "${g.id}": ${en.ex.length} exercises, expected ${g.exercises.length}`);
    return { ...g, en };
  });
}

export function contentVersion(b: Omit<ContentBundle, 'version'>): string {
  return createHash('sha256').update(JSON.stringify(b)).digest('hex').slice(0, 16);
}

export function buildBundleFromSource(): ContentBundle {
  const body = {
    idVocab: parseVocab(),
    jvVocab: parseJv(),
    grammar: withGrammarEn([...GRAMMAR_A, ...GRAMMAR_B, ...GRAMMAR_C, ...GRAMMAR_C2, ...GRAMMAR_JV]),
    readings: withReadingsEn([...READINGS, ...READINGS_C2]),
    cando: { id: [...CANDO_ID, ...(CANDO_C2.items.length ? [CANDO_C2] : [])].map((c) => withItemsEn(c, CANDO_ID_EN)), jv: CANDO_JV.map((c) => withItemsEn(c, CANDO_JV_EN)) },
  };
  return { version: contentVersion(body), ...body };
}
