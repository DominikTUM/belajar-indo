import { describe, expect, it } from 'vitest';
import { toAksara } from '../src/lib/aksara';
import { analyze } from '../src/lib/morph';
import { checkAnswer, normalize } from '../src/lib/text';
import { applyBundle, CARDS, GRAMMAR_BY_ID, ID_DICT, ID_FAMILIES, ID_GRAMMAR, ID_VOCAB, JV_GRAMMAR, JV_VOCAB, READINGS } from '../src/content';
import { buildBundleFromSource } from '../src/content/source';

// Content normally comes from MongoDB; tests build the same bundle from the seed sources.
const bundle = buildBundleFromSource();
applyBundle(bundle);

describe('content bundle', () => {
  it('is versioned deterministically', () => {
    expect(buildBundleFromSource().version).toBe(bundle.version);
  });
  it('round-trips through JSON (as served by the API)', () => {
    const copy = JSON.parse(JSON.stringify(bundle));
    applyBundle(copy);
    expect(ID_VOCAB.length).toBe(bundle.idVocab.length);
    expect(CARDS.length).toBeGreaterThan(2000);
  });
});

const P = '꧀';

describe('toAksara', () => {
  it('writes base syllables', () => {
    expect(toAksara('hanacaraka')).toBe('ꦲꦤꦕꦫꦏ');
  });
  it('vowel signs', () => {
    expect(toAksara('kopi')).toBe('ꦏꦺꦴꦥꦶ');
    expect(toAksara('buku')).toBe('ꦧꦸꦏꦸ');
    expect(toAksara('méja')).toBe('ꦩꦺꦗ');
  });
  it('panyigeg for ng, r, h', () => {
    expect(toAksara('omah')).toBe('ꦲꦺꦴꦩꦃ');
    expect(toAksara('pasar')).toBe('ꦥꦱꦂ');
    expect(toAksara('wedang')).toBe('ꦮꦼꦢꦁ');
    expect(toAksara('kembang')).toBe('ꦏꦼꦩ꧀ꦧꦁ'.replace('꧀', P));
  });
  it('pasangan for clusters and pangkon at the end', () => {
    expect(toAksara('manta')).toBe(`ꦩꦤ${P}ꦠ`);
    expect(toAksara('batik')).toBe(`ꦧꦠꦶꦏ${P}`);
  });
  it('cakra, pengkal', () => {
    expect(toAksara('kraton')).toBe(`ꦏꦿꦠꦺꦴꦤ${P}`);
    expect(toAksara('kya')).toBe('ꦏꦾ');
  });
  it('dh/th retroflex', () => {
    expect(toAksara('dhuwur')).toBe('ꦝꦸꦮꦸꦂ');
  });
  it('digits between pada pangkat', () => {
    expect(toAksara('1945')).toBe('꧇꧑꧙꧔꧕꧇');
  });
});

const lookup = (w: string) => ID_DICT.get(w) ?? [];
const isRoot = (w: string) => ID_FAMILIES.has(w);

describe('morphological analyzer', () => {
  const stemOf = (w: string) => analyze(w, lookup, isRoot).stem;
  it.each([
    ['menulis', 'tulis'],
    ['membeli', 'beli'],
    ['mengirim', 'kirim'],
    ['menyewa', 'sewa'],
    ['memakai', 'pakai'],
    ['dibaca', 'baca'],
    ['bekerja', 'kerja'],
    ['pembeli', 'beli'],
    ['kesehatan', 'sehat'],
    ['rumahnya', 'rumah'],
    ['anak-anak', 'anak'],
    ['membersihkan', 'bersih'],
  ])('%s → %s', (w, root) => {
    expect(stemOf(w)).toBe(root);
  });
  it('names the confix ke-an', () => {
    expect(analyze('kesehatan', lookup, isRoot).affixes).toContain('ke-an');
  });
});

describe('checkAnswer', () => {
  it('ignores case, punctuation and accents', () => {
    expect(checkAnswer('Saya sudah makan!', ['saya sudah makan'])).toBe('correct');
    expect(checkAnswer('méja', ['meja'])).toBe('correct');
  });
  it('detects typos', () => {
    expect(checkAnswer('membersikan', ['membersihkan'])).toBe('close');
    expect(checkAnswer('rumah', ['mobil'])).toBe('wrong');
  });
  it('normalize collapses whitespace', () => {
    expect(normalize('  a   b ')).toBe('a b');
  });
});

describe('content integrity', () => {
  it('has vocab for every level', () => {
    for (const l of ['A1', 'A2', 'B1', 'B2', 'C1']) expect(ID_VOCAB.filter((v) => v.level === l).length).toBeGreaterThan(80);
  });
  it('card ids are unique', () => {
    const ids = CARDS.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it('grammar ids are unique and exercises valid', () => {
    expect(GRAMMAR_BY_ID.size).toBe(ID_GRAMMAR.length + JV_GRAMMAR.length);
    for (const g of [...ID_GRAMMAR, ...JV_GRAMMAR]) {
      expect(g.exercises.length).toBeGreaterThanOrEqual(4);
      for (const e of g.exercises) {
        if (e.type === 'mc') expect(new Set(e.options).size).toBe(e.options.length);
        if (e.type === 'gap') expect(e.q).toContain('___');
      }
    }
  });
  it('readings have matching translations and questions', () => {
    for (const r of READINGS) {
      expect(r.de.length).toBe(r.text.length);
      expect(r.questions.length).toBeGreaterThanOrEqual(3);
      for (const q of r.questions) expect(new Set(q.options).size).toBe(q.options.length);
    }
  });
  it('javanese entries have krama', () => {
    for (const v of JV_VOCAB) expect(v.krama.length).toBeGreaterThan(0);
  });
});
