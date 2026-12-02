// Indonesian morphological analyzer: finds the root of affixed words and explains the affixes.
import type { VocabEntry } from '../content/types';

export const AFFIX_INFO: Record<string, string> = {
  'meN-': 'Aktivverb (transitiv)',
  'di-': 'Passiv',
  'ber-': 'intransitiv: tun, haben, Zustand',
  'ter-': 'Superlativ / Zustand / unabsichtlich',
  'ke-': 'Ordinalzahl / Kollektiv',
  'se-': 'ein; gleich; ganz',
  'peN-': 'Person/Werkzeug, die etwas tut',
  'pe-': 'Person (zu ber-Verben)',
  'per-': 'kausativ (machen zu)',
  'memper-': 'kausativ: mehr X machen',
  'diper-': 'Passiv von memper-',
  '-kan': 'kausativ / benefaktiv',
  '-i': 'lokativ / Ziel / wiederholt',
  '-an': 'Ergebnis, Gegenstand',
  'ke-an': 'Abstraktum / widerfahren / zu sehr',
  'peN-an': 'Prozess, Vorgang',
  'per-an': 'Ergebnis, Ort',
  'ber-an': 'reziprok / verteilt',
  '-nya': 'sein/ihr; der/die/das (bestimmt)',
  '-ku': 'mein',
  '-mu': 'dein',
  '-lah': 'Betonung / weicher Imperativ',
  '-kah': 'Fragepartikel',
  '-pun': 'auch; Konnektor',
  'Redupl.': 'Verdopplung: Vielfalt, Wiederholung',
};

export interface Analysis {
  word: string;
  /** Exact dictionary entries for the full word */
  entries: VocabEntry[];
  /** Root/stem found by stripping affixes */
  stem?: string;
  stemEntries: VocabEntry[];
  affixes: string[];
}

type Lookup = (w: string) => VocabEntry[];

const VOWEL = /^[aeiou]/;

/** Undo meN-/peN- nasal assimilation. Returns candidate stems. */
function stripNasal(rest: string, nasal: string): string[] {
  switch (nasal) {
    case 'm':
      return VOWEL.test(rest) ? ['p' + rest] : [];
    case 'mem':
      return VOWEL.test(rest) ? ['p' + rest, rest] : /^[bfpv]/.test(rest) ? [rest] : [];
    case 'men':
      return VOWEL.test(rest) ? ['t' + rest, rest] : /^[cdjtz]/.test(rest) ? [rest] : [];
    case 'meny':
      return VOWEL.test(rest) ? ['s' + rest] : [];
    case 'meng':
      return VOWEL.test(rest) ? ['k' + rest, rest] : /^[ghk]/.test(rest) ? [rest] : [];
    case 'menge':
      return [rest];
    case 'me':
      return /^(l|m|n|r|w|y|ny|ng)/.test(rest) ? [rest] : [];
  }
  return [];
}

function prefixCandidates(w: string): { stem: string; affix: string }[] {
  const out: { stem: string; affix: string }[] = [];
  const add = (stem: string, affix: string) => stem.length >= 2 && out.push({ stem, affix });
  if (w.startsWith('memper')) add(w.slice(6), 'memper-');
  if (w.startsWith('diper')) add(w.slice(5), 'diper-');
  for (const n of ['menge', 'meny', 'meng', 'mem', 'men', 'me']) {
    if (w.startsWith(n)) for (const s of stripNasal(w.slice(n.length), n)) add(s, 'meN-');
  }
  for (const n of ['penge', 'peny', 'peng', 'pem', 'pen', 'pe']) {
    if (w.startsWith(n)) {
      const mn = 'me' + n.slice(2);
      for (const s of stripNasal(w.slice(n.length), mn)) add(s, 'peN-');
    }
  }
  if (w.startsWith('di')) add(w.slice(2), 'di-');
  if (w.startsWith('ter')) add(w.slice(3), 'ter-');
  if (w.startsWith('ber')) add(w.slice(3), 'ber-');
  if (w.startsWith('be')) add(w.slice(2), 'ber-');
  if (w === 'belajar') add('ajar', 'ber-');
  if (w.startsWith('per')) add(w.slice(3), 'per-');
  if (w.startsWith('pe')) add(w.slice(2), 'pe-');
  if (w.startsWith('ke')) add(w.slice(2), 'ke-');
  if (w.startsWith('se')) add(w.slice(2), 'se-');
  return out;
}

const SUFFIXES = ['kan', 'an', 'i'];
const PARTICLES = ['lah', 'kah', 'pun'];
const POSSESSIVES = ['nya', 'ku', 'mu'];

function combineConfix(prefix: string | undefined, suffix: string | undefined): string[] {
  if (prefix === 'ke-' && suffix === '-an') return ['ke-an'];
  if (prefix === 'peN-' && suffix === '-an') return ['peN-an'];
  if (prefix === 'per-' && suffix === '-an') return ['per-an'];
  if (prefix === 'ber-' && suffix === '-an') return ['ber-an'];
  return [prefix, suffix].filter(Boolean) as string[];
}

export function analyze(raw: string, lookup: Lookup, isRoot: (w: string) => boolean): Analysis {
  const word = raw.toLowerCase().replace(/[^a-zé-]/g, '');
  const entries = lookup(word);
  const res: Analysis = { word, entries, stemEntries: [], affixes: [] };

  type Cand = { stem: string; affixes: string[]; score: number };
  const cands: Cand[] = [];
  const known = (s: string) => lookup(s).length > 0 || isRoot(s);

  const tryStem = (w: string, outer: string[]) => {
    // with suffixes / prefixes
    const suffixOpts: { s: string; suf?: string }[] = [{ s: w }];
    for (const suf of SUFFIXES) if (w.endsWith(suf) && w.length - suf.length >= 3) suffixOpts.push({ s: w.slice(0, -suf.length), suf: '-' + suf });
    for (const { s, suf } of suffixOpts) {
      if (suf && known(s)) cands.push({ stem: s, affixes: [...combineConfix(undefined, suf), ...outer], score: 1 });
      for (const p of prefixCandidates(s)) {
        if (known(p.stem)) cands.push({ stem: p.stem, affixes: [...combineConfix(p.affix, suf), ...outer], score: suf ? 2 : 1 });
        // two prefix layers: e.g. memper-, ber-/per- inside peN-
        for (const p2 of prefixCandidates(p.stem)) {
          if (known(p2.stem) && p2.stem.length >= 3)
            cands.push({ stem: p2.stem, affixes: [p.affix, ...combineConfix(p2.affix, suf), ...outer], score: suf ? 3 : 2 });
        }
      }
    }
  };

  // reduplication
  let base = word;
  const outer: string[] = [];
  if (word.includes('-')) {
    const [a, b] = word.split('-');
    if (a === b || b.endsWith(a) || a.endsWith(b)) {
      outer.push('Redupl.');
      base = a.length <= b.length ? a : b;
      if (known(base)) cands.push({ stem: base, affixes: [...outer], score: 0.5 });
    }
  }
  tryStem(base, outer);
  for (const part of PARTICLES)
    if (base.endsWith(part) && base.length - part.length >= 3) {
      const s = base.slice(0, -part.length);
      if (known(s)) cands.push({ stem: s, affixes: ['-' + part, ...outer], score: 0.5 });
      tryStem(s, ['-' + part, ...outer]);
    }
  for (const pos of POSSESSIVES)
    if (base.endsWith(pos) && base.length - pos.length >= 3) {
      const s = base.slice(0, -pos.length);
      if (known(s)) cands.push({ stem: s, affixes: ['-' + pos, ...outer], score: 0.5 });
      tryStem(s, ['-' + pos, ...outer]);
    }

  // prefer stems with dictionary entries, then fewer layers
  cands.sort((x, y) => {
    const dx = lookup(x.stem).length ? 0 : 1;
    const dy = lookup(y.stem).length ? 0 : 1;
    return dx - dy || x.score - y.score || y.stem.length - x.stem.length;
  });
  const best = cands.find((c) => c.stem !== word);
  if (best) {
    res.stem = best.stem;
    res.stemEntries = lookup(best.stem);
    res.affixes = best.affixes;
  }
  return res;
}
