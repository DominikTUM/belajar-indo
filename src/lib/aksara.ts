// Latin → Aksara Jawa transliteration following common modern conventions.
// Spelling conventions (Javanese Latin orthography):
//   dh, th = retroflex (ꦝ, ꦛ); d, t = dental (ꦢ, ꦠ)
//   e = pepet (ê, schwa) by default; é/è = taling; option to treat plain e as taling.
import {
  CAKRA,
  CECAK,
  CECAK_TELU,
  CONSONANT_GLYPH,
  KERET,
  LAYAR,
  PANGKON,
  PENGKAL,
  PEPET,
  SUKU,
  TALING,
  TARUNG,
  WIGNYAN,
  WULU,
} from '../content/jv/aksara';

const DIGITS = '꧐꧑꧒꧓꧔꧕꧖꧗꧘꧙';

// longest first
const CONSONANTS = ['ng', 'ny', 'dh', 'th', 'kh', 'dz', 'gh', 'sy', 'b', 'c', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'm', 'n', 'p', 'q', 'r', 's', 't', 'v', 'w', 'x', 'y', 'z'];

function consonantGlyph(c: string): string {
  switch (c) {
    case 'f':
    case 'v':
      return CONSONANT_GLYPH['p'] + CECAK_TELU;
    case 'z':
      return CONSONANT_GLYPH['j'] + CECAK_TELU;
    case 'kh':
    case 'x':
      return CONSONANT_GLYPH['k'] + CECAK_TELU;
    case 'dz':
      return CONSONANT_GLYPH['d'] + CECAK_TELU;
    case 'gh':
      return CONSONANT_GLYPH['g'] + CECAK_TELU;
    case 'q':
      return CONSONANT_GLYPH['k'];
    case 'sy':
      return CONSONANT_GLYPH['s'] + CECAK_TELU;
    default:
      return CONSONANT_GLYPH[c] ?? '';
  }
}

function vowelSign(v: string, eAsTaling: boolean): string {
  switch (v) {
    case 'a':
      return '';
    case 'i':
      return WULU;
    case 'u':
      return SUKU;
    case 'é':
    case 'è':
      return TALING;
    case 'ê':
      return PEPET;
    case 'e':
      return eAsTaling ? TALING : PEPET;
    case 'o':
      return TALING + TARUNG;
  }
  return '';
}

const isVowel = (ch: string) => 'aiueoéèê'.includes(ch);

interface Token {
  type: 'C' | 'V' | 'sep' | 'digit' | 'punct';
  v: string;
}

function tokenize(input: string): Token[] {
  const s = input.toLowerCase().normalize('NFC');
  const out: Token[] = [];
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (isVowel(ch)) {
      out.push({ type: 'V', v: ch });
      i++;
      continue;
    }
    if (/[0-9]/.test(ch)) {
      out.push({ type: 'digit', v: ch });
      i++;
      continue;
    }
    if (ch === ',' || ch === '.') {
      out.push({ type: 'punct', v: ch });
      i++;
      continue;
    }
    const c = CONSONANTS.find((c) => s.startsWith(c, i));
    if (c) {
      // "ng" followed by "g"? treat "ngg" as ng + g which works naturally
      out.push({ type: 'C', v: c });
      i += c.length;
      continue;
    }
    // whitespace, hyphen, apostrophe, other → separator
    if (out.length && out[out.length - 1].type !== 'sep') out.push({ type: 'sep', v: ' ' });
    i++;
  }
  return out;
}

export interface TranslitOptions {
  /** Treat plain "e" as é (taling) instead of ê (pepet). */
  eAsTaling?: boolean;
  /** Keep spaces between words (modern style) instead of scriptio continua. */
  keepSpaces?: boolean;
}

/**
 * Transliterate Latin text into Aksara Jawa.
 * Words are joined (scriptio continua) so that a final consonant connects to the next word via pasangan.
 */
export function toAksara(input: string, opts: TranslitOptions = {}): string {
  const tokens = tokenize(input);
  let out = '';
  let pending: string[] = []; // consonants waiting for a vowel
  let wordStart = true;
  let wordStartCluster = true;
  let inNumber = false;

  /** Write consonants that are not followed by a vowel (word/sentence end). */
  const flushCoda = () => {
    for (const c of pending) {
      if (c === 'ng') out += CECAK;
      else if (c === 'r') out += LAYAR;
      else if (c === 'h') out += WIGNYAN;
      else out += consonantGlyph(c) + PANGKON;
    }
    pending = [];
  };

  const writeSyllable = (vowel: string) => {
    // pending holds the consonant cluster before this vowel
    let cluster = pending;
    pending = [];
    // syllable-closing ng/r/h of previous syllable become panyigeg when followed by another consonant
    while (cluster.length >= 2 && ['ng', 'r', 'h'].includes(cluster[0]) && !wordStartCluster) {
      out += cluster[0] === 'ng' ? CECAK : cluster[0] === 'r' ? LAYAR : WIGNYAN;
      cluster = cluster.slice(1);
    }
    if (!cluster.length) {
      // vowel without consonant: use HA as carrier at word start, else (after vowel) also HA
      out += CONSONANT_GLYPH['h'] + vowelSign(vowel, !!opts.eAsTaling);
      return;
    }
    // first consonant: base letter, or pasangan if a previous coda consonant was carried over
    out += consonantGlyph(cluster[0]);
    for (let i = 1; i < cluster.length; i++) {
      const c = cluster[i];
      const last = i === cluster.length - 1;
      if (c === 'r' && last && (vowel === 'ê' || (vowel === 'e' && !opts.eAsTaling))) {
        out += KERET;
        return;
      }
      if (c === 'r' && last) out += CAKRA;
      else if (c === 'y' && last) out += PENGKAL;
      else out += PANGKON + consonantGlyph(c);
    }
    out += vowelSign(vowel, !!opts.eAsTaling);
  };

  for (let t = 0; t < tokens.length; t++) {
    const tok = tokens[t];
    if (tok.type === 'digit') {
      if (!inNumber) {
        flushCoda();
        out += '꧇';
        inNumber = true;
      }
      out += DIGITS[Number(tok.v)];
      continue;
    }
    if (inNumber) {
      out += '꧇';
      inNumber = false;
    }
    if (tok.type === 'C') {
      if (!pending.length) wordStartCluster = wordStart;
      pending.push(tok.v);
      wordStart = false;
    } else if (tok.type === 'V') {
      // a pending final consonant of the previous word links to this vowel-initial word:
      // "anak iku" → a-na-ki-ku (Javanese convention)
      writeSyllable(tok.v);
      wordStart = false;
    } else if (tok.type === 'sep') {
      const next = tokens[t + 1];
      if (opts.keepSpaces) {
        flushCoda();
        out += ' ';
      } else if (!next || (next.type !== 'C' && next.type !== 'V')) {
        flushCoda();
      }
      // in scriptio continua a pending coda simply merges with the next word's onset
      wordStart = true;
    } else if (tok.type === 'punct') {
      flushCoda();
      out += tok.v === ',' ? '꧈' : '꧉';
      wordStart = true;
    }
  }
  if (inNumber) out += '꧇';
  flushCoda();
  return out;
}
