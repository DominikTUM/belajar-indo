// Elasticsearch: full-text search over vocabulary (app content) and cached dictionary entries.
import { Client } from '@elastic/elasticsearch';
import { config } from '../config.ts';
import type { JvEntry, VocabEntry } from '../../src/content/types.ts';

export const es = new Client({ node: config.esUrl, requestTimeout: 10_000 });
export const VOCAB_INDEX = `${config.esIndexPrefix}-vocabulary`;
export const DICT_INDEX = `${config.esIndexPrefix}-dictionary`;

export interface VocabSearchDoc {
  lang: 'id' | 'jv';
  ref: string; // entry id
  word: string;
  forms: string[]; // all forms (jv: ngoko, krama, ki)
  de: string;
  en?: string;
  pos: string;
  level: string;
  root?: string;
  example?: string;
  exampleDe?: string;
  exampleEn?: string;
}

const vocabMapping = {
  settings: {
    analysis: {
      analyzer: {
        // Indonesian has a built-in light stemmer that strips common affixes
        id_text: { type: 'custom' as const, tokenizer: 'standard', filter: ['lowercase', 'asciifolding', 'indonesian_stem'] },
        folded: { type: 'custom' as const, tokenizer: 'standard', filter: ['lowercase', 'asciifolding'] },
      },
      filter: { indonesian_stem: { type: 'stemmer' as const, language: 'indonesian' } },
    },
  },
  mappings: {
    properties: {
      lang: { type: 'keyword' as const },
      ref: { type: 'keyword' as const },
      word: { type: 'search_as_you_type' as const, analyzer: 'folded', fields: { stem: { type: 'text' as const, analyzer: 'id_text' }, raw: { type: 'keyword' as const } } },
      forms: { type: 'text' as const, analyzer: 'folded' },
      de: { type: 'text' as const, analyzer: 'german' },
      en: { type: 'text' as const, analyzer: 'english' },
      pos: { type: 'keyword' as const },
      level: { type: 'keyword' as const },
      root: { type: 'keyword' as const },
      example: { type: 'text' as const, analyzer: 'id_text' },
      exampleDe: { type: 'text' as const, analyzer: 'german' },
      exampleEn: { type: 'text' as const, analyzer: 'english' },
    },
  },
};

const dictMapping = {
  mappings: {
    properties: {
      lang: { type: 'keyword' as const },
      word: { type: 'search_as_you_type' as const },
      definitions: { type: 'text' as const, analyzer: 'english' },
    },
  },
};

export async function ensureIndices() {
  if (!(await es.indices.exists({ index: VOCAB_INDEX }))) await es.indices.create({ index: VOCAB_INDEX, ...vocabMapping });
  if (!(await es.indices.exists({ index: DICT_INDEX }))) await es.indices.create({ index: DICT_INDEX, ...dictMapping });
}

/** Recreate the vocabulary index from content (called by the seed script). */
export async function reindexVocabulary(idVocab: VocabEntry[], jvVocab: JvEntry[]) {
  if (await es.indices.exists({ index: VOCAB_INDEX })) await es.indices.delete({ index: VOCAB_INDEX });
  await es.indices.create({ index: VOCAB_INDEX, ...vocabMapping });
  const docs: VocabSearchDoc[] = [
    ...idVocab.map((v) => ({ lang: 'id' as const, ref: v.id, word: v.word, forms: [v.word], de: v.de, en: v.en, pos: v.pos, level: v.level, root: v.root, example: v.ex, exampleDe: v.exDe, exampleEn: v.exEn })),
    ...jvVocab.map((v) => ({ lang: 'jv' as const, ref: v.id, word: v.ngoko, forms: [v.ngoko, v.krama, v.ki].filter(Boolean) as string[], de: v.de, en: v.en, pos: v.pos, level: v.level, example: v.note })),
  ];
  const operations = docs.flatMap((d) => [{ index: { _index: VOCAB_INDEX, _id: `${d.lang}:${d.ref}` } }, d]);
  const r = await es.bulk({ refresh: true, operations });
  if (r.errors) throw new Error('Elasticsearch bulk index failed');
  return docs.length;
}

export async function indexDictionaryEntry(lang: string, word: string, definitions: string[]) {
  await es.index({ index: DICT_INDEX, id: `${lang}:${word}`, document: { lang, word, definitions: definitions.join(' | ') } });
}

export interface SearchHit {
  lang: 'id' | 'jv';
  ref: string;
  word: string;
  de: string;
  level: string;
  score: number;
}

export async function searchVocabulary(q: string, lang?: 'id' | 'jv', size = 40): Promise<SearchHit[]> {
  const r = await es.search<VocabSearchDoc>({
    index: VOCAB_INDEX,
    size,
    query: {
      bool: {
        filter: lang ? [{ term: { lang } }] : [],
        should: [
          { term: { 'word.raw': { value: q.toLowerCase(), boost: 10 } } },
          { multi_match: { query: q, type: 'bool_prefix', fields: ['word', 'word._2gram', 'word._3gram'], boost: 4 } },
          { match: { 'word.stem': { query: q, boost: 3 } } },
          { match: { forms: { query: q, fuzziness: 'AUTO', boost: 2 } } },
          { match: { de: { query: q, boost: 2 } } },
          { match: { en: { query: q, boost: 2 } } },
          { match: { root: { query: q.toLowerCase(), boost: 2 } } },
          { match: { example: { query: q } } },
          { match: { exampleDe: { query: q } } },
          { match: { exampleEn: { query: q } } },
        ],
        minimum_should_match: 1,
      },
    },
  });
  return r.hits.hits.map((h) => ({
    lang: h._source!.lang,
    ref: h._source!.ref,
    word: h._source!.word,
    de: h._source!.de,
    level: h._source!.level,
    score: h._score ?? 0,
  }));
}

export async function searchDictionary(q: string, lang?: string, size = 15) {
  const r = await es.search<{ lang: string; word: string; definitions: string }>({
    index: DICT_INDEX,
    size,
    query: {
      bool: {
        filter: lang ? [{ term: { lang } }] : [],
        should: [
          { multi_match: { query: q, type: 'bool_prefix', fields: ['word', 'word._2gram', 'word._3gram'], boost: 3 } },
          { match: { definitions: q } },
        ],
        minimum_should_match: 1,
      },
    },
  });
  return r.hits.hits.map((h) => ({ lang: h._source!.lang, word: h._source!.word, definitions: h._source!.definitions }));
}
