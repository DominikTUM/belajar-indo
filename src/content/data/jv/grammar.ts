import type { CanDo, GrammarPoint } from '../../types.ts';
import { gap, mc, tr } from '../../helpers.ts';

export const GRAMMAR_JV: GrammarPoint[] = [
  {
    id: 'jv-undha-usuk',
    lang: 'jv',
    level: 'A1',
    title: 'Die Sprachebenen (undha-usuk basa)',
    summary: 'Ngoko, Krama und Krama inggil: Wer spricht mit wem?',
    body: `
Javanisch hat **Sprachebenen**: Je nach Beziehung zum Gesprächspartner ändern sich viele Wörter vollständig.

| Ebene | Wann? | „essen“ |
|---|---|---|
| **Ngoko** | mit Freunden, Jüngeren, Familie, zu sich selbst | *mangan* |
| **Krama** (madya/alus) | mit Fremden, Älteren, Höhergestellten | *nedha* |
| **Krama inggil** (KI) | für **Handlungen/Dinge der respektierten Person** | *dhahar* |

### Die goldene Regel
**Krama inggil nie für dich selbst!** KI erhöht den anderen. Für eigene Handlungen gegenüber Respektspersonen gibt es **krama andhap** (demütig): *matur* (sagen), *sowan* (besuchen), *nyuwun* (bitten).

> ✅ *Bapak **sampun dhahar**?* – Haben Sie (Vater) schon gegessen?
> ✅ *Kula **sampun nedha**.* – Ich habe schon gegessen.
> ❌ *Kula sampun dhahar.* – (peinlich: man erhöht sich selbst)

### Ngoko alus & Krama alus
In der Praxis mischt man: **Ngoko alus** = Ngoko-Satz mit KI-Wörtern für den Respektierten (z. B. unter Kollegen über den Chef). **Krama alus** = Krama + KI, der Standard gegenüber Älteren.

### Tipp für Lernende
Sprich anfangs **Krama** mit Fremden und Älteren – Javaner freuen sich sehr darüber und verzeihen Fehler. Viele junge Javaner selbst beherrschen Krama nur unsicher!
`,
    examples: [
      ['Kowe wis mangan durung?', 'Hast du schon gegessen? (ngoko)'],
      ['Sampeyan sampun nedha dereng?', 'Haben Sie schon gegessen? (krama)'],
      ['Panjenengan sampun dhahar dereng?', 'Haben Sie schon gegessen? (krama alus, sehr höflich)'],
    ],
    exercises: [
      mc('Du fragst deine Großmutter, ob sie schon gegessen hat:', 'Simbah sampun dhahar?', 'Mbah wis mangan?', 'Simbah sampun nedha kula?', 'Mbah sampun mangan?'),
      mc('Du sagst einem älteren Herrn: „Ich habe schon gegessen.“', 'Kula sampun nedha.', 'Kula sampun dhahar.', 'Aku wis dhahar.', 'Dalem wis mangan.'),
      mc('Welche Ebene benutzt du mit deinem jüngeren Bruder?', 'Ngoko', 'Krama', 'Krama inggil', 'Krama andhap'),
      mc('Krama inggil von *turu* (schlafen):', 'sare', 'tilem', 'turu', 'lenggah'),
      gap('Ngoko von *nedha* (essen): ___', 'mangan'),
    ],
  },
  {
    id: 'jv-pronomen',
    lang: 'jv',
    level: 'A1',
    title: 'Pronomen & Anrede',
    summary: 'aku/kula, kowe/sampeyan/panjenengan, Mas/Mbak/Pak/Bu.',
    body: `
| | Ngoko | Krama | Krama inggil |
|---|---|---|---|
| ich | **aku** | **kula** | – (*dalem* = demütig) |
| du/Sie | **kowe** | **sampeyan** | **panjenengan** |
| er/sie | **dheweke** | **piyambakipun** | **panjenenganipun** |

### Possessiv
Ngoko: **-ku** (mein), **-mu** (dein), **-(n)e** (sein, der): *omahku, omahmu, omahe*
Krama: Pronomen nachgestellt / **-ipun**: *griya kula, griya panjenengan, griyanipun*

### Anrede
- **Mas** (junger Mann), **Mbak** (junge Frau) – auch in ganz Indonesien üblich
- **Pak / Bu** – ältere Personen
- **Dhik** – Jüngere
- **Le** (Junge), **Nduk** (Mädchen) – liebevoll von Älteren

**sampeyan** ist mittlere Höflichkeit; gegenüber deutlich Älteren oder Respektspersonen besser **panjenengan**.
`,
    examples: [
      ['Jenengmu sapa?', 'Wie heißt du? (ngoko)'],
      ['Asmanipun panjenengan sinten?', 'Wie ist Ihr Name? (krama alus)'],
      ['Nama kula Lukas.', 'Mein Name ist Lukas. (krama)'],
    ],
    exercises: [
      mc('„Wie heißen Sie?“ zu einer älteren Dame (sehr höflich):', 'Asmanipun panjenengan sinten?', 'Jenengmu sapa?', 'Nama kula sinten?', 'Asma kula sapa?'),
      gap('___ Lukas. (Mein Name ist – krama)', 'nama kula'),
      gap('omah + -ku → ___ (mein Haus)', 'omahku'),
      mc('Krama von *kowe*:', 'sampeyan', 'kula', 'dheweke', 'aku'),
      tr('ich (krama)', 'kula'),
    ],
  },
  {
    id: 'jv-negasi',
    lang: 'jv',
    level: 'A1',
    title: 'Ja, nein, nicht & Fragen',
    summary: 'iya/inggih, ora/mboten, dudu/sanes, durung/dereng, Fragewörter.',
    body: `
| | Ngoko | Krama |
|---|---|---|
| ja | *iya* | *inggih* |
| nein, nicht | *ora* | *mboten* (*boten*) |
| nicht (Nomen) | *dudu* | *sanes* |
| noch nicht | *durung* | *dereng* |
| schon | *wis* | *sampun* |
| nicht! | *aja* | *sampun* |

### Fragewörter
| | Ngoko | Krama |
|---|---|---|
| was | *apa* | *menapa* (*napa*) |
| wer | *sapa* | *sinten* |
| wo | *ngendi* | *pundi* |
| wann | *kapan* | *kapan* |
| wie | *piye* | *pripun* |
| wie viel | *pira* | *pinten* |
| warum | *kenapa* | *kenging menapa* |

### Typische Begrüßung
> *Saking pundi, Mas?* – Woher kommen Sie?
> *Badhe tindak pundi?* – Wohin gehen Sie? (oft nur Begrüßung!)
> Antwort: *Mriki kemawon.* – Nur hierher (ausweichend, höflich).
`,
    examples: [
      ['Inggih, leres.', 'Ja, richtig. (krama)'],
      ['Kula mboten ngertos.', 'Ich weiß es nicht. (krama: ngertos)'],
      ['Pinten reginipun?', 'Wie viel kostet es? (krama)'],
    ],
    exercises: [
      gap('Kula ___ saged. (nicht – krama)', 'mboten', 'boten'),
      gap('___ reginipun? (wie viel – krama)', 'pinten'),
      gap('Sampeyan saking ___? (woher – krama)', 'pundi'),
      mc('Krama von *durung*:', 'dereng', 'sampun', 'mboten', 'sanes'),
      mc('Ngoko von *pripun*:', 'piye', 'pira', 'apa', 'ngendi'),
    ],
  },
  {
    id: 'jv-aspek',
    lang: 'jv',
    level: 'A2',
    title: 'Aspekt & Zeit',
    summary: 'wis/sampun, lagi/saweg, arep/badhe, isih/taksih.',
    body: `
Wie im Indonesischen gibt es keine Zeitformen. Aspektwörter:

| Bedeutung | Ngoko | Krama | Indonesisch |
|---|---|---|---|
| schon | **wis** | **sampun** | sudah |
| noch nicht | **durung** | **dereng** | belum |
| gerade | **lagi** | **saweg** / **nembe** | sedang |
| werden/wollen | **arep** | **badhe** | akan/mau |
| noch | **isih** | **taksih** | masih |
| gerade erst | **lagi wae** | **nembe kemawon** | baru saja |
| schon mal | **tau** | **nate** | pernah |

> *Aku **lagi** mangan.* – Ich esse gerade.
> *Kula **badhe kesah** dhateng Solo.* – Ich werde nach Solo fahren. (eigene Handlung: *kesah* = krama, **nicht** KI *tindak*)
`,
    examples: [
      ['Bapak taksih sare.', 'Vater schläft noch. (KI für Vater)'],
      ['Aku arep tuku sega.', 'Ich will Reis kaufen.'],
      ['Panjenengan nate tindak Bali?', 'Waren Sie schon mal auf Bali?'],
    ],
    exercises: [
      gap('Kula ___ kesah dhateng peken. (werde – krama)', 'badhe'),
      gap('Aku ___ mangan. (gerade – ngoko)', 'lagi'),
      mc('Krama von *isih*:', 'taksih', 'sampun', 'saweg', 'dereng'),
      mc('„Vater schläft noch.“ (höflich)', 'Bapak taksih sare.', 'Bapak isih turu.', 'Bapak taksih tilem kula.', 'Bapak sampun sare.'),
      tr('schon (krama)', 'sampun'),
    ],
  },
  {
    id: 'jv-afiks',
    lang: 'jv',
    level: 'A2',
    title: 'Verbaffixe: N-, di-/dipun-, -ake/-aken, -i',
    summary: 'Javanische Verbmorphologie im Vergleich zum Indonesischen.',
    body: `
| Funktion | Ngoko | Krama | Indonesisch |
|---|---|---|---|
| Aktiv (Nasal) | **N-**: *tulis → nulis* | gleich | meN- |
| Passiv 3. Pers. | **di-**: *ditulis* | **dipun-**: *dipunserat* | di- |
| Kausativ/Benefaktiv | **-ake** | **-aken** | -kan |
| Lokativ | **-i** | **-i** | -i |
| Possessiv/Bestimmtheit | **-(n)e** | **-(n)ipun** | -nya |

### Nasalregeln (ähnlich wie meN-)
- *k* → **ng**: *kirim → ngirim*
- *p* → **m**: *pangan → mangan* (essen!)
- *t* → **n**: *tulis → nulis*
- *s* → **ny**: *sapu → nyapu* (fegen)
- *b* → **mb**: *bayar → mbayar*; *d* → **nd**: *delok → ndelok*; *j* → **nj**: *jupuk → njupuk*; *g* → **ngg**: *goreng → nggoreng*
- Vokal → **ng**: *ombe → ngombe* (trinken)

### Beispiele
> *Aku **nukokake** adhiku klambi.* – Ich kaufe meinem Geschwister Kleidung.
> *Layange wis **dikirim**.* / *Seratipun sampun **dipunkintun**.* – Der Brief wurde geschickt.
`,
    examples: [
      ['Ibu nggoreng tempe.', 'Mutter brät Tempe.'],
      ['Omahe gedhe.', 'Das/Sein Haus ist groß.'],
      ['Tulung jupukake buku kuwi.', 'Hol mir bitte das Buch.'],
    ],
    exercises: [
      gap('tulis → Aktiv (N-): ___', 'nulis'),
      gap('kirim → Aktiv (N-): ___', 'ngirim'),
      gap('sapu → Aktiv (N-): ___ (fegen)', 'nyapu'),
      mc('Krama-Passiv von *ditulis*:', 'dipunserat', 'disarat', 'dipuntulis', 'kaserat'),
      mc('Indonesisches Gegenstück zu *-ake*:', '-kan', '-i', '-nya', 'di-'),
    ],
  },
  {
    id: 'jv-partikel',
    lang: 'jv',
    level: 'B1',
    title: 'Diskurspartikeln',
    summary: 'ta, ya, lho, kok, wae/kemawon, mbok, je.',
    body: `
Javanische Partikeln färben auch das Indonesisch vieler Sprecher.

| Partikel | Funktion | Beispiel |
|---|---|---|
| **ta / to** | Bestätigungsfrage | *Kowe wis mangan, ta?* – Du hast doch schon gegessen? |
| **ya** | weich, Zustimmung | *Aku lunga dhisik, ya.* – Ich geh dann mal, ja. |
| **lho** | Hinweis, Überraschung | *Iki enak lho!* – Das ist echt lecker! |
| **kok** | Verwunderung | *Kok wis teka?* – Wieso bist du schon da? |
| **wae / kemawon** | nur, einfach | *Teh wae.* / *Teh kemawon.* – Nur Tee. |
| **mbok** | Aufforderung (doch mal) | *Mbok ya sinau!* – Lern doch mal! |
| **je** | Begründung (Yogya) | *Aku ora iso, sibuk je.* – Ich kann nicht, bin ja beschäftigt. |
| **ki** | dieses hier, Thema | *Iki ki apa?* – Was ist das hier eigentlich? |
| **dhisik / rumiyin** | zuerst, vorher | *Kula pamit rumiyin.* – Ich verabschiede mich (zuerst). |

### Höfliche Abschiedsformel
*Kula **nyuwun pamit** rumiyin.* – Ich bitte, mich verabschieden zu dürfen.
`,
    examples: [
      ['Lho, kok sepi?', 'Na, wieso ist es so ruhig?'],
      ['Mangga, dipun unjuk kemawon.', 'Bitte, trinken Sie ruhig.'],
      ['Kula nyuwun pamit rumiyin, nggih.', 'Ich verabschiede mich dann, ja.'],
    ],
    exercises: [
      mc('*Iki enak lho!*', 'Das ist echt lecker!', 'Ist das lecker?', 'Das ist nicht lecker.', 'Mach das lecker!'),
      gap('Teh ___. (nur – krama)', 'kemawon'),
      gap('Teh ___. (nur – ngoko)', 'wae'),
      mc('Höflich verabschieden:', 'Kula nyuwun pamit rumiyin.', 'Aku lunga ya.', 'Kula badhe tindak.', 'Sugeng rawuh.'),
      mc('*Kok* drückt aus:', 'Verwunderung', 'Zustimmung', 'Verbot', 'Zukunft'),
    ],
  },
  {
    id: 'jv-andhap',
    lang: 'jv',
    level: 'B1',
    title: 'Krama andhap: sich selbst bescheiden machen',
    summary: 'matur, sowan, nyuwun, ngaturi, ndherek – demütige Verben.',
    body: `
**Krama inggil** erhöht den anderen. **Krama andhap** erniedrigt die eigene Handlung, wenn sie sich **an eine Respektsperson richtet**.

| Bedeutung | Ngoko | Krama andhap (eigene Handlung → Höhere) | Krama inggil (Handlung der Höheren) |
|---|---|---|---|
| sagen | *kandha* | **matur** | *ngendika* |
| besuchen | *nekani* | **sowan** | *tindak/rawuh* |
| bitten | *njaluk* | **nyuwun** | *ngersakaken* |
| geben | *menehi* | **ngaturi / nyaosi** | *maringi* |
| begleiten | *melu* | **ndherek** | *nderekaken* |
| fragen | *takon* | **nyuwun pirsa** | *ndangu* |

> *Kula badhe **matur** dhateng Bapak.* – Ich möchte Ihnen (Vater/Herr) etwas sagen.
> *Bapak **ngendika** menawi…* – Der Herr sagte, dass …
> *Kula **sowan** dhateng dalemipun Simbah.* – Ich besuche Großmutter (in ihrem Haus).

Beachte: *dalem* (Haus der Respektsperson) steht für das Haus des Anderen, *griya kula* für das eigene.
`,
    examples: [
      ['Kula nyuwun pirsa, griyanipun Pak Harjo ing pundi?', 'Darf ich fragen, wo das Haus von Herrn Harjo ist?'],
      ['Mbenjing kula badhe sowan.', 'Morgen werde ich (Sie) besuchen.'],
      ['Kula ndherek langkung.', 'Verzeihung, darf ich vorbei.'],
    ],
    exercises: [
      mc('„Ich möchte dem Lehrer etwas sagen.“', 'Kula badhe matur dhateng Bapak Guru.', 'Kula badhe ngendika dhateng Bapak Guru.', 'Aku arep kandha Bapak Guru.', 'Kula badhe dhawuh dhateng Bapak Guru.'),
      mc('„Der Lehrer sagte, …“', 'Bapak Guru ngendika…', 'Bapak Guru matur…', 'Bapak Guru nyuwun…', 'Bapak Guru sowan…'),
      gap('Kula ___ pirsa… (Darf ich fragen…)', 'nyuwun'),
      mc('Höflich an jemandem vorbeigehen:', 'Nuwun sewu, ndherek langkung.', 'Minggir!', 'Sugeng rawuh.', 'Monggo dhahar.'),
      mc('Wessen Haus ist *dalem* (KI)?', 'das Haus einer Respektsperson', 'mein eigenes Haus', 'ein Palast nur', 'ein Gasthaus'),
    ],
  },
];

export const CANDO_JV: CanDo[] = [
  {
    level: 'A1',
    items: [
      'Ich kann alle 20 Grundbuchstaben der Aksara Jawa lesen.',
      'Ich kann mich auf Krama vorstellen.',
      'Ich kenne den Unterschied zwischen Ngoko, Krama und Krama inggil.',
      'Ich kann höflich grüßen, danken und um Erlaubnis bitten (kula nuwun, nuwun sewu).',
    ],
  },
  {
    level: 'A2',
    items: [
      'Ich kann einfache Wörter mit Vokalzeichen und Pasangan lesen und schreiben.',
      'Ich kann einfache Gespräche auf Ngoko mit Freunden führen.',
      'Ich wähle bei Alltagsverben (essen, schlafen, gehen) die richtige Ebene.',
      'Ich kann auf dem Markt auf Krama nach Preisen fragen.',
    ],
  },
  {
    level: 'B1',
    items: [
      'Ich kann kurze Texte in Aksara Jawa (Straßenschilder, Namen) lesen.',
      'Ich setze Krama andhap und Krama inggil korrekt ein.',
      'Ich verstehe einfache javanische Gespräche und Partikeln.',
      'Ich kann mich in Krama alus höflich verabschieden und bedanken.',
    ],
  },
];
