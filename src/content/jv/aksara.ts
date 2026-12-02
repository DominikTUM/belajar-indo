// Aksara Jawa (Hanacaraka) – Unicode block U+A980–U+A9DF.
// Pasangan are encoded as PANGKON (U+A9C0) + consonant; the Noto Sans Javanese font renders the stacked form.

export const PANGKON = '꧀';
export const CECAK = 'ꦁ';
export const LAYAR = 'ꦂ';
export const WIGNYAN = 'ꦃ';
export const WULU = 'ꦶ';
export const SUKU = 'ꦸ';
export const TALING = 'ꦺ';
export const TARUNG = 'ꦴ';
export const PEPET = 'ꦼ';
export const CAKRA = 'ꦿ';
export const KERET = 'ꦽ';
export const PENGKAL = 'ꦾ';
export const CECAK_TELU = '꦳';

/** The 20 basic letters (aksara nglegena) in traditional order. */
export const NGLEGENA: { latin: string; glyph: string }[] = [
  { latin: 'ha', glyph: 'ꦲ' },
  { latin: 'na', glyph: 'ꦤ' },
  { latin: 'ca', glyph: 'ꦕ' },
  { latin: 'ra', glyph: 'ꦫ' },
  { latin: 'ka', glyph: 'ꦏ' },
  { latin: 'da', glyph: 'ꦢ' },
  { latin: 'ta', glyph: 'ꦠ' },
  { latin: 'sa', glyph: 'ꦱ' },
  { latin: 'wa', glyph: 'ꦮ' },
  { latin: 'la', glyph: 'ꦭ' },
  { latin: 'pa', glyph: 'ꦥ' },
  { latin: 'dha', glyph: 'ꦝ' },
  { latin: 'ja', glyph: 'ꦗ' },
  { latin: 'ya', glyph: 'ꦪ' },
  { latin: 'nya', glyph: 'ꦚ' },
  { latin: 'ma', glyph: 'ꦩ' },
  { latin: 'ga', glyph: 'ꦒ' },
  { latin: 'ba', glyph: 'ꦧ' },
  { latin: 'tha', glyph: 'ꦛ' },
  { latin: 'nga', glyph: 'ꦔ' },
];

export const CONSONANT_GLYPH: Record<string, string> = Object.fromEntries(
  NGLEGENA.map((l) => [l.latin.slice(0, -1), l.glyph]),
);

export interface AksaraItem {
  id: string;
  glyph: string;
  latin: string;
  name?: string;
  note?: string;
}

export const SANDHANGAN_SWARA: AksaraItem[] = [
  { id: 'wulu', glyph: 'ꦏꦶ', latin: 'ki', name: 'wulu', note: 'Vokal i – Kreis über dem Buchstaben' },
  { id: 'suku', glyph: 'ꦏꦸ', latin: 'ku', name: 'suku', note: 'Vokal u – Haken unter dem Buchstaben' },
  { id: 'taling', glyph: 'ꦏꦺ', latin: 'ké', name: 'taling', note: 'Vokal é – steht vor dem Buchstaben' },
  { id: 'taling-tarung', glyph: 'ꦏꦺꦴ', latin: 'ko', name: 'taling tarung', note: 'Vokal o – umschließt den Buchstaben' },
  { id: 'pepet', glyph: 'ꦏꦼ', latin: 'kê', name: 'pepet', note: 'Schwa (ê) – Bogen über dem Buchstaben' },
];

export const SANDHANGAN_PANYIGEG: AksaraItem[] = [
  { id: 'cecak', glyph: 'ꦏꦁ', latin: 'kang', name: 'cecak', note: 'schließendes -ng' },
  { id: 'layar', glyph: 'ꦏꦂ', latin: 'kar', name: 'layar', note: 'schließendes -r' },
  { id: 'wignyan', glyph: 'ꦏꦃ', latin: 'kah', name: 'wignyan', note: 'schließendes -h' },
  { id: 'pangkon', glyph: `ꦏꦏ${PANGKON}`, latin: 'kak', name: 'pangkon', note: 'tötet den Vokal (Silbenende am Satzende)' },
];

export const SANDHANGAN_WYANJANA: AksaraItem[] = [
  { id: 'cakra', glyph: 'ꦏꦿ', latin: 'kra', name: 'cakra', note: '-r- im Konsonantencluster' },
  { id: 'keret', glyph: 'ꦏꦽ', latin: 'krê', name: 'keret', note: '-rê- im Cluster' },
  { id: 'pengkal', glyph: 'ꦏꦾ', latin: 'kya', name: 'pengkal', note: '-y- im Cluster' },
];

/** Pasangan: shown after "ma" + "n" + pangkon to give context: e.g. ꦩꦤ꧀ꦠ = manta. */
export const PASANGAN: AksaraItem[] = NGLEGENA.map((l) => ({
  id: `pas-${l.latin}`,
  glyph: `ꦩꦤ${PANGKON}${l.glyph}`,
  // pasangan ha links a final consonant to a following vowel: n + (h)a → "mana"
  latin: l.latin === 'ha' ? 'mana' : `man${l.latin}`,
  name: `pasangan ${l.latin}`,
  note:
    l.latin === 'ha'
      ? 'Pasangan ha verbindet einen Endkonsonanten mit einem folgenden Vokal (h stumm).'
      : `Konsonant ohne Vokal + ${l.latin} → gestapelte Form`,
}));

export const MURDA: AksaraItem[] = [
  { id: 'na-murda', glyph: 'ꦟ', latin: 'Na', name: 'na murda' },
  { id: 'ka-murda', glyph: 'ꦑ', latin: 'Ka', name: 'ka murda' },
  { id: 'ta-murda', glyph: 'ꦡ', latin: 'Ta', name: 'ta murda' },
  { id: 'sa-murda', glyph: 'ꦯ', latin: 'Sa', name: 'sa murda' },
  { id: 'pa-murda', glyph: 'ꦦ', latin: 'Pa', name: 'pa murda' },
  { id: 'nya-murda', glyph: 'ꦘ', latin: 'Nya', name: 'nya murda' },
  { id: 'ga-murda', glyph: 'ꦓ', latin: 'Ga', name: 'ga murda' },
  { id: 'ba-murda', glyph: 'ꦨ', latin: 'Ba', name: 'ba murda' },
];

export const SWARA: AksaraItem[] = [
  { id: 'swara-a', glyph: 'ꦄ', latin: 'A', name: 'a swara' },
  { id: 'swara-i', glyph: 'ꦆ', latin: 'I', name: 'i swara' },
  { id: 'swara-u', glyph: 'ꦈ', latin: 'U', name: 'u swara' },
  { id: 'swara-e', glyph: 'ꦌ', latin: 'É', name: 'é swara' },
  { id: 'swara-o', glyph: 'ꦎ', latin: 'O', name: 'o swara' },
];

export const REKAN: AksaraItem[] = [
  { id: 'rekan-kha', glyph: `ꦏ${CECAK_TELU}`, latin: 'kha', name: 'kha rekan' },
  { id: 'rekan-dza', glyph: `ꦢ${CECAK_TELU}`, latin: 'dza', name: 'dza rekan' },
  { id: 'rekan-fa', glyph: `ꦥ${CECAK_TELU}`, latin: 'fa', name: 'fa rekan' },
  { id: 'rekan-za', glyph: `ꦗ${CECAK_TELU}`, latin: 'za', name: 'za rekan' },
  { id: 'rekan-gha', glyph: `ꦒ${CECAK_TELU}`, latin: 'gha', name: 'gha rekan' },
];

export const ANGKA: AksaraItem[] = ['꧐', '꧑', '꧒', '꧓', '꧔', '꧕', '꧖', '꧗', '꧘', '꧙'].map((g, i) => ({
  id: `angka-${i}`,
  glyph: g,
  latin: String(i),
  name: `angka ${i}`,
}));

export const PADA: AksaraItem[] = [
  { id: 'pada-lingsa', glyph: '꧈', latin: ',', name: 'pada lingsa', note: 'Komma' },
  { id: 'pada-lungsi', glyph: '꧉', latin: '.', name: 'pada lungsi', note: 'Punkt' },
  { id: 'pada-pangkat', glyph: '꧇', latin: ':', name: 'pada pangkat', note: 'Doppelpunkt; umschließt Zahlen' },
  { id: 'pada-adeg', glyph: '꧋', latin: '¶', name: 'pada adeg-adeg', note: 'Absatzanfang' },
];

/** Words for reading practice (Javanese & Indonesian, simple spelling). */
export const READING_WORDS: { latin: string; de: string }[] = [
  { latin: 'kali', de: 'Fluss' },
  { latin: 'sapi', de: 'Kuh' },
  { latin: 'buku', de: 'Buch' },
  { latin: 'meja', de: 'Tisch' },
  { latin: 'kopi', de: 'Kaffee' },
  { latin: 'roti', de: 'Brot' },
  { latin: 'gula', de: 'Zucker' },
  { latin: 'dalan', de: 'Straße (ngoko)' },
  { latin: 'omah', de: 'Haus (ngoko)' },
  { latin: 'banyu', de: 'Wasser (ngoko)' },
  { latin: 'sega', de: 'Reis (ngoko)' },
  { latin: 'mangan', de: 'essen (ngoko)' },
  { latin: 'turu', de: 'schlafen (ngoko)' },
  { latin: 'lunga', de: 'gehen (ngoko)' },
  { latin: 'wedang', de: 'heißes Getränk' },
  { latin: 'kembang', de: 'Blume' },
  { latin: 'wayang', de: 'Schattenspiel' },
  { latin: 'gamelan', de: 'Gamelan-Orchester' },
  { latin: 'batik', de: 'Batik' },
  { latin: 'keris', de: 'Kris (Dolch)' },
  { latin: 'jawa', de: 'Java' },
  { latin: 'solo', de: 'Solo (Stadt)' },
  { latin: 'ngayogyakarta', de: 'Yogyakarta' },
  { latin: 'sugeng', de: 'wohl, selig' },
  { latin: 'rawuh', de: 'kommen (krama inggil)' },
  { latin: 'matur nuwun', de: 'danke (krama)' },
  { latin: 'sekar', de: 'Blume (krama)' },
  { latin: 'pitik', de: 'Huhn' },
  { latin: 'gunung', de: 'Berg' },
  { latin: 'segara', de: 'Meer' },
  { latin: 'srengenge', de: 'Sonne' },
  { latin: 'rembulan', de: 'Mond' },
  { latin: 'lintang', de: 'Stern' },
  { latin: 'kraton', de: 'Palast' },
  { latin: 'prau', de: 'Boot' },
  { latin: 'klambi', de: 'Kleidung' },
  { latin: 'tresna', de: 'Liebe' },
  { latin: 'pangan', de: 'Nahrung' },
  { latin: 'manuk', de: 'Vogel' },
  { latin: 'kucing', de: 'Katze' },
  { latin: 'tangan', de: 'Hand' },
  { latin: 'sikil', de: 'Fuß' },
  { latin: 'ndhuwur', de: 'oben' },
  { latin: 'pasar', de: 'Markt' },
  { latin: 'candhi', de: 'Tempel' },
  { latin: 'aksara', de: 'Schrift' },
  { latin: 'basa', de: 'Sprache' },
  { latin: 'krama', de: 'höfliche Sprachebene' },
  { latin: 'ngoko', de: 'vertraute Sprachebene' },
  { latin: 'hanacaraka', de: 'Name des Alphabets' },
];

export interface AksaraLesson {
  id: string;
  title: string;
  intro: string;
  items: AksaraItem[];
}

const nglegenaItem = (latin: string): AksaraItem => {
  const l = NGLEGENA.find((x) => x.latin === latin)!;
  return { id: `ng-${l.latin}`, glyph: l.glyph, latin: l.latin };
};

export const AKSARA_LESSONS: AksaraLesson[] = [
  {
    id: 'l1',
    title: 'Ha Na Ca Ra Ka',
    intro:
      'Die 20 Grundbuchstaben (*aksara nglegena*) tragen alle den Vokal **a** in sich. Die traditionelle Reihenfolge bildet ein Gedicht über zwei Boten:\n\n**Ha na ca ra ka** – Es gab zwei Boten.',
    items: ['ha', 'na', 'ca', 'ra', 'ka'].map(nglegenaItem),
  },
  {
    id: 'l2',
    title: 'Da Ta Sa Wa La',
    intro: '**Da ta sa wa la** – Sie gerieten in Streit.',
    items: ['da', 'ta', 'sa', 'wa', 'la'].map(nglegenaItem),
  },
  {
    id: 'l3',
    title: 'Pa Dha Ja Ya Nya',
    intro:
      '**Pa dha ja ya nya** – Sie waren gleich stark.\n\nAchte auf **da** (ꦢ, dental, Zunge an den Zähnen) vs. **dha** (ꦝ, retroflex, Zunge zurückgebogen).',
    items: ['pa', 'dha', 'ja', 'ya', 'nya'].map(nglegenaItem),
  },
  {
    id: 'l4',
    title: 'Ma Ga Ba Tha Nga',
    intro: '**Ma ga ba tha nga** – Und so lagen beide tot da.\n\nAuch hier: **ta** (ꦠ, dental) vs. **tha** (ꦛ, retroflex).',
    items: ['ma', 'ga', 'ba', 'tha', 'nga'].map(nglegenaItem),
  },
  {
    id: 'l5',
    title: 'Vokalzeichen (sandhangan swara)',
    intro:
      'Um den Vokal **a** zu ändern, fügt man ein Vokalzeichen hinzu. Wichtig: **taling** (é) steht optisch **vor** dem Buchstaben, wird aber danach gelesen. **o** ist taling + tarung, die den Buchstaben umschließen.',
    items: SANDHANGAN_SWARA,
  },
  {
    id: 'l6',
    title: 'Silbenschluss (sandhangan panyigeg)',
    intro:
      'Endet eine Silbe auf **-ng, -r, -h**, gibt es eigene Zeichen. Andere Endkonsonanten werden mit **pangkon** (Vokal-Killer) geschrieben – aber nur am Satzende; im Wortinneren nimmt man Pasangan.',
    items: SANDHANGAN_PANYIGEG,
  },
  {
    id: 'l7',
    title: 'Pasangan (gestapelte Konsonanten)',
    intro:
      'Folgen zwei Konsonanten ohne Vokal dazwischen aufeinander (z. B. *ma**nt**a*), wird der zweite als **pasangan** unter (oder neben) den ersten geschrieben. Jeder der 20 Buchstaben hat eine eigene Pasangan-Form.',
    items: PASANGAN,
  },
  {
    id: 'l8',
    title: 'Cakra, Keret, Pengkal',
    intro: 'Für die häufigen Cluster **-r-** und **-y-** gibt es Sonderzeichen statt Pasangan: *kra*, *krê*, *kya*.',
    items: SANDHANGAN_WYANJANA,
  },
  {
    id: 'l9',
    title: 'Aksara murda (Großbuchstaben)',
    intro:
      'Ehrenbuchstaben für Namen von Respektspersonen, Orten und Institutionen – ähnlich wie Großbuchstaben, aber nur für 8 Laute und nicht verpflichtend.',
    items: MURDA,
  },
  {
    id: 'l10',
    title: 'Aksara swara (Vokalbuchstaben)',
    intro: 'Für Vokale am Wortanfang, vor allem in Fremdwörtern und Namen. In javanischen Wörtern nimmt man meist **ha** als Träger.',
    items: SWARA,
  },
  {
    id: 'l11',
    title: 'Aksara rekan (Fremdlaute)',
    intro: 'Für Laute aus dem Arabischen und anderen Sprachen: ein Grundbuchstabe + drei Punkte (*cecak telu*).',
    items: REKAN,
  },
  {
    id: 'l12',
    title: 'Ziffern & Satzzeichen',
    intro:
      'Javanische Ziffern werden in Texten zwischen zwei **pada pangkat** (꧇) gesetzt, damit man sie nicht mit Buchstaben verwechselt: ꧇꧑꧙꧔꧕꧇ = 1945.',
    items: [...ANGKA, ...PADA],
  },
];
