import type { GrammarPoint } from '../../types.ts';
import { gap, mc, ord, tr } from '../../helpers.ts';

export const GRAMMAR_A: GrammarPoint[] = [
  {
    id: 'aussprache',
    lang: 'id',
    level: 'A1',
    title: 'Aussprache & Schreibung',
    summary: 'Indonesisch schreibt man fast so, wie man es spricht.',
    body: `
Die indonesische Rechtschreibung (EYD) ist sehr regelmäßig. Ein paar Buchstaben klingen anders als im Deutschen:

| Buchstabe | Aussprache | Beispiel |
|---|---|---|
| **c** | wie *tsch* | *cari* „suchen“ |
| **j** | wie *dsch* | *jalan* „Straße“ |
| **y** | wie deutsches *j* | *saya* „ich“ |
| **ng** | wie in *Ding* (auch am Wortanfang!) | *ngantuk* „schläfrig“ |
| **ny** | wie *nj* in *Cognac* | *nyamuk* „Mücke“ |
| **r** | gerolltes Zungen-r | *rumah* „Haus“ |
| **s** | immer stimmlos (wie *ß*) | *saya* |
| **h** | am Wortende hörbar | *rumah* |
| **k** | am Wortende Knacklaut (stimmloser Verschluss) | *tidak* |

### Das e
Das *e* hat **zwei Aussprachen**, die in der Schrift nicht unterschieden werden:
- **Schwa** (ə) wie in deutsch *bitte*: *besar*, *empat*, *sekolah*
- **é** wie in *See*: *enak*, *sore*, *meja*

Tipp: Lerne jedes Wort mit Audio. Wörterbücher markieren é oft mit Akzent.

### Betonung
Meist auf der **vorletzten** Silbe, aber schwach. Indonesisch klingt dadurch „gleichmäßig“.
`,
    examples: [
      ['cari', 'suchen (tsch-a-ri)'],
      ['jalan-jalan', 'spazieren gehen (dsch-a-lan)'],
      ['nyanyi', 'singen'],
      ['ngopi', 'Kaffee trinken (umg.)'],
    ],
    exercises: [
      mc('Wie spricht man das „c“ in *cantik* aus?', 'wie tsch', 'wie k', 'wie ts', 'wie s'),
      mc('Wie spricht man das „j“ in *jam* aus?', 'wie dsch', 'wie deutsches j', 'wie ch', 'wie sch'),
      mc('Welcher Buchstabe klingt wie das deutsche „j“?', 'y', 'j', 'i', 'dj'),
      mc('In welchem Wort ist das e ein Schwa (wie in „bitte“)?', 'besar', 'enak', 'meja', 'sore'),
      mc('Wie wird *k* am Wortende (z. B. *tidak*) meist ausgesprochen?', 'als Knacklaut', 'wie ch', 'wie g', 'gar nicht'),
    ],
  },
  {
    id: 'satzbau',
    lang: 'id',
    level: 'A1',
    title: 'Satzbau: S–P–O und kein „sein“',
    summary: 'Subjekt–Prädikat–Objekt; Nomen und Adjektive brauchen kein Verb „sein“.',
    body: `
Der Grundsatz folgt **Subjekt – Prädikat – Objekt**, wie im Deutschen Hauptsatz:

> *Saya makan nasi.* – Ich esse Reis.

### Kein „sein“ nötig
Bei Nomen- oder Adjektivsätzen **fehlt das Verb „sein“** einfach:

- *Saya guru.* – Ich (bin) Lehrer.
- *Rumahnya besar.* – Sein Haus (ist) groß.
- *Dia di kantor.* – Er/Sie (ist) im Büro.

In formellen Texten erscheint vor Nomen manchmal **adalah** (*Jakarta adalah ibu kota Indonesia*), aber nie vor Adjektiven.

### Keine Konjugation
Verben ändern sich **nicht** nach Person oder Zeit: *saya makan, dia makan, mereka makan*. Die Zeit ergibt sich aus Kontext oder Zeitwörtern (→ Lektion Aspekt).

### Kein Artikel
Es gibt keine Artikel. *buku* = ein Buch / das Buch / Bücher. Bestimmtheit zeigt man bei Bedarf mit *itu/ini* oder *-nya*.
`,
    examples: [
      ['Saya mahasiswa.', 'Ich bin Student(in).'],
      ['Kopinya panas.', 'Der Kaffee ist heiß.'],
      ['Mereka minum teh.', 'Sie trinken Tee.'],
      ['Ibu saya di pasar.', 'Meine Mutter ist auf dem Markt.'],
    ],
    exercises: [
      ord('Saya minum kopi', 'Ich trinke Kaffee.'),
      ord('Dia guru saya', 'Er/Sie ist mein(e) Lehrer(in).'),
      tr('Ich bin Deutscher.', 'saya orang jerman'),
      tr('Das Haus ist groß.', 'rumahnya besar', 'rumah itu besar', 'rumah ini besar'),
      mc('Welcher Satz ist korrekt?', 'Kamar ini bersih.', 'Kamar ini adalah bersih.', 'Kamar ini ada bersih.', 'Ini kamar adalah bersih.'),
      gap('Dia ___ di Berlin. (wohnt)', 'tinggal'),
    ],
  },
  {
    id: 'pronomen',
    lang: 'id',
    level: 'A1',
    title: 'Personalpronomen & Anrede',
    summary: 'saya/aku, kamu/Anda, dia, kami vs. kita, mereka – und Anrede mit Pak/Bu.',
    body: `
| | neutral/höflich | vertraut |
|---|---|---|
| ich | **saya** | **aku** |
| du / Sie | **Anda** (formell), Name/Titel | **kamu** |
| er, sie | **dia** / **ia** (schriftl.) | dia |
| wir (exkl.) | **kami** | |
| wir (inkl.) | **kita** | |
| ihr | **kalian** | |
| sie (Pl.) | **mereka** | |

### kami vs. kita
- **kami** = wir *ohne* den Angesprochenen: *Kami dari Jerman* (wir – nicht du).
- **kita** = wir *mit* dem Angesprochenen: *Ayo kita makan!* (du und ich).

### Anrede in der Praxis
Indonesier vermeiden oft Pronomen und benutzen **Verwandtschaftsbegriffe oder Titel**:
- **Bapak / Pak** (ältere/respektierte Männer), **Ibu / Bu** (Frauen)
- **Mas** (junger Mann, jav.), **Mbak** (junge Frau, jav.), **Kak** (älteres Geschwister, allgemein)

> *Pak, mau ke mana?* – Wohin möchten Sie, (mein Herr)?

**Anda** wirkt in Gesprächen eher steif (Werbung, Formulare).
`,
    examples: [
      ['Kami tinggal di Jerman, kamu di mana?', 'Wir wohnen in Deutschland, wo wohnst du?'],
      ['Kita pergi bersama, ya!', 'Wir gehen zusammen, ja!'],
      ['Bu, berapa harganya?', 'Wie viel kostet das (an eine Frau)?'],
    ],
    exercises: [
      mc('Du sagst zu deinem Freund: „Lass *uns* gehen!“', 'Ayo kita pergi!', 'Ayo kami pergi!', 'Ayo mereka pergi!', 'Ayo kalian pergi!'),
      mc('Du erklärst einem Hotelangestellten: „Wir (meine Frau und ich) kommen aus Deutschland.“', 'Kami dari Jerman.', 'Kita dari Jerman.', 'Mereka dari Jerman.', 'Kalian dari Jerman.'),
      mc('Wie sprichst du höflich einen älteren Mann an?', 'Pak', 'Mas', 'Dik', 'Kamu'),
      gap('___ dari mana? (ihr)', 'kalian'),
      tr('Sie (Plural) sind meine Freunde.', 'mereka teman saya', 'mereka teman-teman saya', 'mereka temanku'),
    ],
  },
  {
    id: 'verneinung',
    lang: 'id',
    level: 'A1',
    title: 'Verneinung: tidak, bukan, belum, jangan',
    summary: 'tidak verneint Verben/Adjektive, bukan verneint Nomen.',
    body: `
| Wort | verneint | Beispiel |
|---|---|---|
| **tidak** (umg. *nggak, gak*) | Verben, Adjektive | *Saya **tidak** makan daging.* |
| **bukan** | Nomen, Pronomen | *Dia **bukan** guru.* |
| **belum** | „noch nicht“ | *Saya **belum** makan.* |
| **jangan** | Verbot | ***Jangan** merokok!* |

### Faustregel
Frag dich: Steht nach der Verneinung ein **Ding/Person** → *bukan*. Eine **Handlung/Eigenschaft** → *tidak*.

### bukan als Frageanhängsel
*…, **bukan**?* (umg. *kan?*) = „…, nicht wahr?“
> *Kamu orang Jerman, bukan?* – Du bist Deutscher, oder?

### belum statt tidak
Auf Fragen mit *sudah* antwortet man höflich mit **belum** (noch nicht), selbst wenn man es gar nicht vorhat – es klingt optimistischer.
`,
    examples: [
      ['Saya tidak suka durian.', 'Ich mag keine Durian.'],
      ['Ini bukan kopi, ini teh.', 'Das ist kein Kaffee, das ist Tee.'],
      ['Sudah menikah? – Belum.', 'Schon verheiratet? – Noch nicht.'],
      ['Jangan khawatir!', 'Mach dir keine Sorgen!'],
    ],
    exercises: [
      gap('Saya ___ lapar. (nicht)', 'tidak', 'nggak', 'gak'),
      gap('Itu ___ mobil saya. (nicht)', 'bukan'),
      gap('Dia ___ datang. (noch nicht)', 'belum'),
      gap('___ lupa, ya! (nicht – Verbot)', 'jangan'),
      mc('Welche Verneinung? „Er ist kein Arzt.“', 'Dia bukan dokter.', 'Dia tidak dokter.', 'Dia belum dokter.', 'Dia jangan dokter.'),
      tr('Ich verstehe nicht.', 'saya tidak mengerti', 'saya tidak paham', 'saya nggak ngerti', 'aku tidak mengerti'),
    ],
  },
  {
    id: 'fragen',
    lang: 'id',
    level: 'A1',
    title: 'Fragen stellen',
    summary: 'Fragewörter, apakah und Intonationsfragen.',
    body: `
### Ja/Nein-Fragen
1. **Intonation** (gesprochen): *Kamu lapar?* ↗
2. **apakah** am Satzanfang (formell/schriftlich): *Apakah Anda lapar?*
3. Umgangssprachlich auch nur **apa**: *Apa kamu lapar?*

### Fragewörter
| | |
|---|---|
| **apa** | was |
| **siapa** | wer |
| **di mana / ke mana / dari mana** | wo / wohin / woher |
| **kapan** | wann |
| **berapa** | wie viel (Zahlen, Preis, Uhrzeit) |
| **bagaimana** | wie (Art und Weise) |
| **mengapa / kenapa** | warum |
| **yang mana** | welche(r) |

### Stellung
Fragewörter können **am Anfang oder am Ende** stehen:
- *Siapa nama Anda?* = *Nama Anda siapa?*
- *Kamu mau ke mana?*

### Nach Namen fragt man mit *siapa*!
> *Siapa nama Anda?* (wörtl. „Wer ist Ihr Name?“) – nicht *apa*.
`,
    examples: [
      ['Apakah toko itu buka?', 'Hat der Laden geöffnet?'],
      ['Berapa umurmu?', 'Wie alt bist du?'],
      ['Jam berapa sekarang?', 'Wie spät ist es?'],
      ['Yang mana punyamu?', 'Welches gehört dir?'],
    ],
    exercises: [
      gap('___ nama Anda? (Wie heißen Sie?)', 'siapa'),
      gap('Kamu tinggal di ___? (wo)', 'mana'),
      gap('___ harganya? (wie viel)', 'berapa'),
      gap('___ kabarnya? (wie)', 'bagaimana'),
      mc('„Woher kommen Sie?“', 'Anda dari mana?', 'Anda ke mana?', 'Anda di mana?', 'Anda dari apa?'),
      tr('Wann kommst du?', 'kapan kamu datang', 'kamu datang kapan'),
    ],
  },
  {
    id: 'attribution',
    lang: 'id',
    level: 'A1',
    title: 'Wortfolge: Bestimmtes nach Bestimmendem',
    summary: 'Das Hauptwort steht vorn: rumah besar, rumah saya, rumah itu.',
    body: `
Im Indonesischen gilt das **DM-Prinzip** (*Diterangkan – Menerangkan*): Zuerst das **Hauptwort**, dann alles, was es näher bestimmt.

| Deutsch | Indonesisch |
|---|---|
| großes Haus | *rumah **besar*** |
| mein Haus | *rumah **saya*** |
| dieses Haus | *rumah **ini*** |
| mein großes Haus | *rumah besar saya* |
| dieses große Haus | *rumah besar ini* |
| Bahasa Indonesia | „Sprache Indonesiens“ |

### Besitz
- Pronomen einfach hinten anhängen: *buku saya*, *mobil dia*
- Kurzformen: **-ku** (mein), **-mu** (dein), **-nya** (sein/ihr): *bukuku, bukumu, bukunya*
- Personen: *rumah Budi* = Budis Haus

### -nya als „der/die/das“
**-nya** markiert oft etwas Bekanntes: *Kopinya enak.* „Der Kaffee ist lecker.“ (der, den wir trinken)

### Reihenfolge: Nomen – Adjektiv – Besitzer – ini/itu
> *mobil merah saya itu* – jenes rote Auto von mir
`,
    examples: [
      ['Ini kamar saya.', 'Das ist mein Zimmer.'],
      ['Kamar ini besar.', 'Dieses Zimmer ist groß. (Satz!)'],
      ['Saya suka baju merahmu.', 'Ich mag dein rotes Hemd.'],
      ['Harganya berapa?', 'Wie viel ist der Preis?'],
    ],
    exercises: [
      ord('Ini rumah baru saya', 'Das ist mein neues Haus.'),
      tr('mein Freund', 'teman saya', 'temanku', 'teman aku'),
      tr('dieses Buch', 'buku ini'),
      mc('„Das ist mein Auto.“ vs. „Dieses Auto ist meins.“ – Welcher Satz bedeutet „Das ist mein Auto“?', 'Ini mobil saya.', 'Mobil ini saya.', 'Mobil saya ini.', 'Saya mobil ini.'),
      gap('Nama___ siapa? (sein/ihr Name)', 'nya'),
      ord('Kopi hitam itu enak', 'Jener schwarze Kaffee ist lecker.'),
    ],
  },
  {
    id: 'aspekt',
    lang: 'id',
    level: 'A1',
    title: 'Zeit ohne Konjugation: sudah, sedang, akan, belum',
    summary: 'Aspektwörter und Zeitangaben statt Zeitformen.',
    body: `
Indonesische Verben haben **keine Zeitformen**. Zeit wird durch **Kontext**, **Zeitangaben** oder **Aspektmarker** ausgedrückt:

| Marker | Bedeutung | Beispiel |
|---|---|---|
| **sudah** (umg. *udah*) | schon, abgeschlossen | *Saya **sudah** makan.* |
| **sedang** | gerade (im Verlauf) | *Dia **sedang** tidur.* |
| **lagi** (umg.) | gerade | *Aku **lagi** masak.* |
| **akan** | wird (Zukunft) | *Kami **akan** pergi.* |
| **mau** | will / gleich | *Saya **mau** pulang.* |
| **belum** | noch nicht | *Dia **belum** datang.* |
| **masih** | immer noch | *Dia **masih** tidur.* |
| **baru** | gerade erst | *Saya **baru** tiba.* |
| **pernah** | schon mal (Erfahrung) | *Saya **pernah** ke Bali.* |

### Zeitangaben genügen oft
> *Kemarin saya ke pasar.* – Gestern bin ich zum Markt gegangen.
> *Besok saya ke pasar.* – Morgen gehe ich zum Markt.

Wenn die Zeit klar ist, braucht man keinen Marker.
`,
    examples: [
      ['Sudah makan? – Sudah.', 'Schon gegessen? – Ja, schon.'],
      ['Saya sedang belajar bahasa Indonesia.', 'Ich lerne gerade Indonesisch.'],
      ['Tahun depan saya akan ke Yogya.', 'Nächstes Jahr fahre ich nach Yogya.'],
      ['Kamu pernah makan durian?', 'Hast du schon mal Durian gegessen?'],
    ],
    exercises: [
      gap('Saya ___ makan. (schon)', 'sudah', 'udah'),
      gap('Dia ___ tidur, jangan berisik. (gerade)', 'sedang', 'lagi'),
      gap('Besok kami ___ pergi ke Bandung. (werden)', 'akan', 'mau'),
      gap('Saya ___ ke Lombok. (noch nie)', 'belum pernah', 'tidak pernah'),
      mc('„Er schläft immer noch.“', 'Dia masih tidur.', 'Dia sudah tidur.', 'Dia akan tidur.', 'Dia belum tidur.'),
      tr('Ich habe schon gegessen.', 'saya sudah makan', 'aku sudah makan', 'saya udah makan'),
    ],
  },
  {
    id: 'praepositionen',
    lang: 'id',
    level: 'A1',
    title: 'Ortspräpositionen: di, ke, dari',
    summary: 'di = wo, ke = wohin, dari = woher.',
    body: `
| | Frage | Bedeutung |
|---|---|---|
| **di** | *di mana?* | Ort (in, an, bei) |
| **ke** | *ke mana?* | Richtung (nach, zu) |
| **dari** | *dari mana?* | Herkunft (aus, von) |

> *Saya **di** Jakarta.* – Ich bin in Jakarta.
> *Saya pergi **ke** Jakarta.* – Ich fahre nach Jakarta.
> *Saya **dari** Jakarta.* – Ich komme aus Jakarta.

### Genaue Ortsangaben
Mit Ortsnomen: *di **atas** meja* (auf dem Tisch), *di **dalam** tas* (in der Tasche), *ke **luar** rumah* (aus dem Haus hinaus), *dari **belakang*** (von hinten).

Weitere: *depan* (vor), *belakang* (hinter), *samping/sebelah* (neben), *bawah* (unter), *antara* (zwischen).

### Achtung: Schreibung
Präposition **di** wird **getrennt** geschrieben (*di rumah*), das Passivpräfix **di-** dagegen **zusammen** (*dimakan*). Häufiger Fehler auch bei Muttersprachlern!

### ke ohne Verb
*ke* reicht oft allein: *Saya ke pasar.* – Ich gehe zum Markt.
`,
    examples: [
      ['Kuncinya di atas meja.', 'Der Schlüssel liegt auf dem Tisch.'],
      ['Kami ke pantai besok.', 'Wir gehen morgen an den Strand.'],
      ['Dia baru pulang dari kantor.', 'Er/Sie ist gerade aus dem Büro gekommen.'],
    ],
    exercises: [
      gap('Saya tinggal ___ Berlin.', 'di'),
      gap('Besok saya pergi ___ Bali.', 'ke'),
      gap('Dia ___ Belanda. (kommt aus)', 'dari'),
      gap('Kucing itu di ___ meja. (unter)', 'bawah'),
      mc('Welche Schreibung ist korrekt? „im Haus“', 'di rumah', 'dirumah', 'di-rumah', 'dirumahnya'),
      tr('Wohin gehst du?', 'kamu mau ke mana', 'kamu ke mana', 'mau ke mana', 'kamu pergi ke mana'),
    ],
  },
  {
    id: 'zahlen',
    lang: 'id',
    level: 'A1',
    title: 'Zahlen & Klassifikatoren',
    summary: 'Zahlen bilden mit belas, puluh, ratus, ribu; Zählwörter orang, buah, ekor.',
    body: `
### Zahlen
1–10: *satu, dua, tiga, empat, lima, enam, tujuh, delapan, sembilan, sepuluh*

- **11–19**: Zahl + **belas** → *dua belas* (12). Achtung: 11 = **sebelas**
- **Zehner**: Zahl + **puluh** → *tiga puluh* (30)
- **100** = **seratus**, 1000 = **seribu**, 1 Mio = **satu juta**
- Das Präfix **se-** = „ein“: *sepuluh, seratus, seribu*

> 2.575 = *dua ribu lima ratus tujuh puluh lima*

### Ordinalzahlen
**ke-** + Zahl: *kedua* (zweite), *ketiga*. Ausnahme: *pertama* (erste). Sie stehen **nach** dem Nomen: *hari pertama* (der erste Tag).

### Klassifikatoren (Zählwörter)
Bei gezählten Dingen steht oft ein Zählwort zwischen Zahl und Nomen:
| Zählwort | für | Beispiel |
|---|---|---|
| **orang** | Menschen | *tiga orang guru* |
| **ekor** | Tiere | *dua ekor kucing* |
| **buah** | Dinge (allgemein) | *sebuah rumah* |
| **biji** | kleine runde Dinge | *dua biji telur* |
| **lembar** | Blätter, Papier | *selembar kertas* |
| **potong** | Stücke | *sepotong kue* |

Im Alltag fällt das Zählwort oft weg: *dua kopi*.
`,
    examples: [
      ['Saya punya dua orang adik.', 'Ich habe zwei jüngere Geschwister.'],
      ['Harganya lima puluh ribu.', 'Der Preis ist fünfzigtausend.'],
      ['Ini kunjungan pertama saya.', 'Das ist mein erster Besuch.'],
    ],
    exercises: [
      tr('zwölf', 'dua belas'),
      tr('elf', 'sebelas'),
      tr('fünfundvierzig', 'empat puluh lima'),
      tr('hundert', 'seratus'),
      gap('Dia punya tiga ___ kucing. (Zählwort für Tiere)', 'ekor'),
      mc('„der zweite Tag“', 'hari kedua', 'kedua hari', 'dua hari', 'hari dua'),
    ],
  },
  {
    id: 'mehrzahl',
    lang: 'id',
    level: 'A1',
    title: 'Mehrzahl & Mengenwörter',
    summary: 'Plural durch Kontext, Reduplikation oder banyak/beberapa/para.',
    body: `
Nomen haben **keine Pluralform**. *buku* = Buch oder Bücher. Mehrzahl drückt man aus durch:

1. **Kontext / Zahlen**: *dua buku* (nicht *buku-buku*!)
2. **Mengenwörter**: *banyak* (viele), *beberapa* (einige), *semua* (alle), *setiap* (jede/r), *para* (die, für Personengruppen)
3. **Reduplikation** (Verdopplung) für Vielfalt/Allgemeinheit: *anak-anak* (Kinder), *buku-buku* (Bücher)

### Wichtig
Nach Zahlen oder Mengenwörtern **keine** Verdopplung:
- ✅ *banyak orang* — ❌ *banyak orang-orang*
- ✅ *tiga anak* — ❌ *tiga anak-anak*

### para
Nur für Personen, oft formell: *para tamu* (die Gäste), *para mahasiswa*.
`,
    examples: [
      ['Anak-anak bermain di luar.', 'Die Kinder spielen draußen.'],
      ['Ada banyak turis di Bali.', 'Es gibt viele Touristen auf Bali.'],
      ['Para tamu sudah datang.', 'Die Gäste sind schon da.'],
    ],
    exercises: [
      mc('„viele Leute“', 'banyak orang', 'banyak orang-orang', 'orang banyak-banyak', 'banyak para orang'),
      mc('„drei Kinder“', 'tiga anak', 'tiga anak-anak', 'anak tiga-tiga', 'tiga para anak'),
      gap('___ tamu dimohon duduk. (die Gäste – formell)', 'para'),
      tr('einige Freunde', 'beberapa teman'),
      tr('alle Leute', 'semua orang'),
    ],
  },
  // ---------------- A2 ----------------
  {
    id: 'ada-punya',
    lang: 'id',
    level: 'A2',
    title: 'ada & punya: es gibt / haben',
    summary: 'ada = existieren/da sein; punya = besitzen.',
    body: `
### ada
- **es gibt**: *Ada banyak warung di sini.*
- **da sein / anwesend**: *Pak Budi ada?* – Ist Herr Budi da?
- **haben** (umg., Verfügbarkeit): *Ada kamar kosong?* – Haben Sie ein freies Zimmer?
- Verneint: **tidak ada** (es gibt nicht / ist nicht da)

### punya / mempunyai / memiliki
- **punya** = haben, besitzen (neutral): *Saya punya mobil.*
- **mempunyai**, **memiliki** = formell
- **punya** auch für Besitz: *Ini punya siapa?* – Wem gehört das?

### Typische Chunks
- *Ada apa?* – Was ist los?
- *Tidak ada apa-apa.* – Nichts.
- *Ada yang bisa saya bantu?* – Kann ich Ihnen helfen?
`,
    examples: [
      ['Di kamar ada dua tempat tidur.', 'Im Zimmer gibt es zwei Betten.'],
      ['Maaf, Pak Andi tidak ada.', 'Tut mir leid, Herr Andi ist nicht da.'],
      ['Kamu punya waktu besok?', 'Hast du morgen Zeit?'],
    ],
    exercises: [
      gap('___ toilet di sini? (Gibt es)', 'ada', 'apakah ada'),
      gap('Saya ___ dua anak. (habe)', 'punya', 'mempunyai', 'memiliki'),
      mc('„Was ist los?“', 'Ada apa?', 'Punya apa?', 'Apa ada?', 'Apa punya?'),
      tr('Es gibt kein Wasser.', 'tidak ada air', 'nggak ada air', 'airnya tidak ada'),
      tr('Wem gehört das?', 'ini punya siapa', 'punya siapa ini', 'itu punya siapa'),
    ],
  },
  {
    id: 'ber',
    lang: 'id',
    level: 'A2',
    title: 'Präfix ber-',
    summary: 'Intransitive Verben: tun, haben, sich in einem Zustand befinden.',
    body: `
**ber-** bildet meist **intransitive** Verben (ohne direktes Objekt).

### Bedeutungen
| Bedeutung | Beispiel |
|---|---|
| eine Tätigkeit ausüben | *main* → **bermain** (spielen), *kerja* → **bekerja** |
| etwas haben/besitzen | *anak* → **beranak** (Kinder haben), *nama* → **bernama** (heißen) |
| etwas tragen/benutzen | *sepeda* → **bersepeda** (Rad fahren), *baju* → **berbaju** |
| Zustand | *beda* → **berbeda**, *bahaya* → **berbahaya** |
| reziprok | *temu* → **bertemu** (sich treffen), *kenal* → **berkenalan** |
| Anzahl/Gruppe | *dua* → **berdua** (zu zweit) |

### Formen
- **ber-** Standard: *berjalan, berbicara*
- **be-** vor *r* und vor Silben mit *-er-*: *bekerja, beternak, berenang* (ber+renang)
- **bel-** nur in *belajar* (← *ajar*)

### Umgangssprache
Im Gesprochenen fällt *ber-* oft weg: *kerja, jalan, main*.
`,
    examples: [
      ['Saya bekerja di rumah sakit.', 'Ich arbeite im Krankenhaus.'],
      ['Kami berbicara bahasa Indonesia.', 'Wir sprechen Indonesisch.'],
      ['Mereka pergi berdua.', 'Sie gingen zu zweit.'],
      ['Hotel itu bernama Melati.', 'Das Hotel heißt Melati.'],
    ],
    exercises: [
      gap('Anak-anak ___ di taman. (main)', 'bermain'),
      gap('Saya ___ di kantor pos. (kerja)', 'bekerja'),
      gap('Saya ___ bahasa Indonesia. (ajar)', 'belajar'),
      gap('Dia suka ___ di laut. (renang)', 'berenang'),
      mc('Was bedeutet *bersepeda*?', 'Rad fahren', 'ein Rad kaufen', 'ein Rad reparieren', 'ein Rad verkaufen'),
      tr('Wir treffen uns morgen.', 'kita bertemu besok', 'besok kita bertemu', 'kami bertemu besok', 'besok kami bertemu'),
    ],
  },
  {
    id: 'men',
    lang: 'id',
    level: 'A2',
    title: 'Präfix meN- und Nasalregeln',
    summary: 'Aktive Verben; der Nasal passt sich dem Anfangslaut an.',
    body: `
**meN-** bildet **aktive**, meist transitive Verben. Das *N* steht für einen Nasal, der sich an den ersten Laut der Wurzel anpasst. **Stimmlose Laute k, p, t, s fallen dabei weg!**

| Wurzel beginnt mit | Präfix | Beispiel |
|---|---|---|
| l, m, n, r, w, y, ny, ng | **me-** | *lihat* → **melihat**, *masak* → **memasak** |
| b, f, v | **mem-** | *beli* → **membeli** |
| **p** (fällt weg) | **mem-** | *pakai* → **memakai** |
| c, d, j, z | **men-** | *cari* → **mencari**, *dengar* → **mendengar** |
| **t** (fällt weg) | **men-** | *tulis* → **menulis** |
| **s** (fällt weg) | **meny-** | *sewa* → **menyewa** |
| Vokal, g, h, kh | **meng-** | *ambil* → **mengambil**, *ganggu* → **mengganggu** |
| **k** (fällt weg) | **meng-** | *kirim* → **mengirim** |
| einsilbig | **menge-** | *cat* → **mengecat**, *bom* → **mengebom** |

### Merkhilfe: „K-P-T-S fallen weg“
### Rückwärts denken
Wenn du *menulis* im Wörterbuch suchst, musst du die Wurzel *tulis* finden. Die App zeigt dir in der **Wortanalyse** automatisch die Wurzel.

### Umgangssprache
Gesprochen oft nur der Nasal: *nulis, nyari, ngirim*, oder ganz ohne Präfix: *tulis, cari*.
`,
    examples: [
      ['Dia menulis surat.', 'Er/Sie schreibt einen Brief.'],
      ['Saya mencari kunci.', 'Ich suche den Schlüssel.'],
      ['Kami menyewa mobil.', 'Wir mieten ein Auto.'],
      ['Ibu memasak di dapur.', 'Mutter kocht in der Küche.'],
    ],
    exercises: [
      gap('Saya ___ buku. (baca)', 'membaca'),
      gap('Dia ___ pesan. (kirim)', 'mengirim'),
      gap('Kami ___ kamar. (sewa)', 'menyewa'),
      gap('Ayah ___ mobil baru. (beli)', 'membeli'),
      gap('Saya ___ teman di bandara. (tunggu)', 'menunggu'),
      gap('Dia ___ baju batik. (pakai)', 'memakai'),
      mc('Was ist die Wurzel von *menolong*?', 'tolong', 'nolong', 'olong', 'dolong'),
    ],
  },
  {
    id: 'imperativ',
    lang: 'id',
    level: 'A2',
    title: 'Imperativ & höfliche Bitten',
    summary: 'tolong, silakan, mohon, coba, ayo, jangan und -lah.',
    body: `
Der nackte Imperativ (*Duduk!*) klingt barsch. Man benutzt **Höflichkeitswörter**:

| Wort | Funktion | Beispiel |
|---|---|---|
| **tolong** | bitte (tu mir den Gefallen) | *Tolong tutup pintunya.* |
| **silakan** | bitte (Angebot, Erlaubnis) | *Silakan duduk.* |
| **mohon** | bitte (sehr formell) | *Mohon tunggu sebentar.* |
| **coba** | versuch mal | *Coba lihat ini.* |
| **ayo / mari** | lass(t) uns | *Ayo makan!* |
| **jangan** | nicht! | *Jangan lupa!* |
| **-lah** | weicht den Befehl auf | *Duduklah.* |
| **dong / deh** (umg.) | Nachdruck / Überredung | *Cepat dong!*, *Coba deh!* |

### meN-Verben im Imperativ
Bei Imperativen fällt **meN-** meist weg: *membaca* → **Baca!**, *menulis* → **Tulis!**

### tolong vs. silakan
- **tolong**: der Angesprochene tut *dir* einen Gefallen.
- **silakan**: du *bietest* ihm etwas an oder erlaubst es.
`,
    examples: [
      ['Tolong bantu saya.', 'Bitte helfen Sie mir.'],
      ['Silakan masuk.', 'Kommen Sie bitte herein.'],
      ['Mohon maaf atas keterlambatan.', 'Wir bitten um Entschuldigung für die Verspätung.'],
      ['Jangan merokok di sini.', 'Bitte hier nicht rauchen.'],
    ],
    exercises: [
      mc('Du bittest den Kellner um die Rechnung:', 'Tolong minta bonnya.', 'Silakan minta bonnya.', 'Jangan minta bonnya.', 'Ayo minta bonnya.'),
      mc('Du bietest einem Gast einen Platz an:', 'Silakan duduk.', 'Tolong duduk.', 'Jangan duduk.', 'Mohon duduk-duduk.'),
      gap('___ lupa bawa paspor! (nicht vergessen!)', 'jangan'),
      gap('___ kita pergi sekarang! (Los, lass uns)', 'ayo', 'mari'),
      tr('Bitte warten Sie einen Moment.', 'tolong tunggu sebentar', 'mohon tunggu sebentar', 'silakan tunggu sebentar'),
    ],
  },
  {
    id: 'vergleich',
    lang: 'id',
    level: 'A2',
    title: 'Vergleiche: lebih, paling, se-, sama',
    summary: 'Komparativ, Superlativ und Gleichheit.',
    body: `
| | Muster | Beispiel |
|---|---|---|
| Komparativ | **lebih** + Adj. + **dari(pada)** | *Bali **lebih** kecil **dari** Jawa.* |
| Weniger | **kurang** + Adj. + **dari** | *Ini **kurang** pedas.* |
| Superlativ | **paling** + Adj. | *Ini yang **paling** enak.* |
| Superlativ (formell) | **ter-** + Adj. | *gunung **ter**tinggi* |
| Gleichheit | **se-** + Adj. | *Dia **se**tinggi saya.* |
| Gleichheit | **sama** + Adj. + **dengan** | *Dia **sama** tinggi **dengan** saya.* |

### Achtung: ter-
*ter-* + Adjektiv = Superlativ (*terbesar*, *termurah*). *ter-* hat aber auch andere Bedeutungen (→ B1).

### Steigerung
- *semakin/makin* + Adj.: *makin mahal* – immer teurer
- *Semakin … semakin …*: je … desto … (→ B2)
`,
    examples: [
      ['Kopi ini lebih enak daripada kopi itu.', 'Dieser Kaffee ist besser als jener.'],
      ['Jakarta kota terbesar di Indonesia.', 'Jakarta ist die größte Stadt Indonesiens.'],
      ['Adik saya setinggi saya.', 'Mein jüngeres Geschwister ist so groß wie ich.'],
    ],
    exercises: [
      gap('Mobil ini ___ mahal dari mobil itu. (mehr)', 'lebih'),
      gap('Ini restoran ___ enak di kota. (am meisten)', 'paling'),
      gap('Gunung Jaya Wijaya adalah gunung ___ di Indonesia. (höchste, mit ter-)', 'tertinggi'),
      tr('Er ist so groß wie ich.', 'dia setinggi saya', 'dia sama tinggi dengan saya', 'dia setinggi aku'),
      ord('Bus lebih murah dari kereta', 'Der Bus ist billiger als der Zug.'),
    ],
  },
  {
    id: 'yang',
    lang: 'id',
    level: 'A2',
    title: 'yang: Relativsätze und Hervorhebung',
    summary: 'yang = „der/die/das“, verbindet Nomen mit Beschreibung.',
    body: `
**yang** verbindet ein Nomen mit einer näheren Beschreibung – wie ein deutsches Relativpronomen.

### 1. Relativsatz
> *Orang **yang** duduk di sana guru saya.* – Die Person, **die** dort sitzt, ist mein Lehrer.

### 2. Adjektiv betonen / unterscheiden
> *Saya mau **yang** merah.* – Ich möchte **das Rote**.
> *rumah **yang** besar* – das Haus, das groß ist (im Gegensatz zu anderen)

### 3. Mit Fragewörtern
> *Yang mana?* – Welches?
> *Siapa **yang** datang?* – Wer ist (derjenige, der) gekommen?

### 4. Bei mehreren Adjektiven
> *rumah besar **yang** bagus* – großes, schönes Haus

### Wichtig
Relativsätze mit *yang* beziehen sich auf das **Subjekt** des Relativsatzes. Für „das Buch, das ich lese“ benutzt man das Passiv Typ 2: *buku **yang** saya baca* (→ B1).
`,
    examples: [
      ['Buku yang kamu berikan bagus sekali.', 'Das Buch, das du mir gegeben hast, ist sehr gut.'],
      ['Siapa yang mau kopi?', 'Wer möchte Kaffee?'],
      ['Saya cari yang lebih murah.', 'Ich suche etwas Günstigeres.'],
    ],
    exercises: [
      gap('Orang ___ tinggal di sebelah ramah sekali.', 'yang'),
      mc('„Ich möchte das Blaue.“', 'Saya mau yang biru.', 'Saya mau biru yang.', 'Saya mau itu biru.', 'Saya yang mau biru.'),
      gap('Siapa ___ memasak hari ini?', 'yang'),
      ord('Anak yang pintar itu adik saya', 'Das kluge Kind ist mein jüngeres Geschwister.'),
      tr('Welches?', 'yang mana'),
    ],
  },
  {
    id: 'konjunktionen',
    lang: 'id',
    level: 'A2',
    title: 'Konjunktionen: Sätze verbinden',
    summary: 'dan, atau, tetapi, karena, jadi, kalau, waktu, supaya, sebelum, sesudah.',
    body: `
| Konjunktion | Bedeutung |
|---|---|
| **dan** | und |
| **atau** | oder |
| **tetapi / tapi** | aber |
| **karena** | weil |
| **jadi** | also, deshalb |
| **kalau / jika** | wenn, falls |
| **waktu / ketika** | als, während |
| **supaya / agar** | damit |
| **sebelum** | bevor |
| **sesudah / setelah** | nachdem |
| **lalu / kemudian** | dann, danach |
| **sambil** | während (gleichzeitig, gleiches Subjekt) |

### Wortstellung bleibt gleich!
Anders als im Deutschen ändert sich die Wortstellung im Nebensatz **nicht**:
> *Saya tidak datang **karena** saya sakit.* – … weil ich krank **war**.

### sambil
Zwei Tätigkeiten gleichzeitig durch dieselbe Person:
> *Dia makan **sambil** menonton TV.* – Er isst, während er fernsieht.
`,
    examples: [
      ['Kalau hujan, kita tidak jadi pergi.', 'Wenn es regnet, gehen wir nicht.'],
      ['Waktu saya kecil, saya tinggal di desa.', 'Als ich klein war, wohnte ich auf dem Land.'],
      ['Belajar yang rajin supaya lulus.', 'Lerne fleißig, damit du bestehst.'],
    ],
    exercises: [
      gap('Saya mau ikut, ___ saya tidak punya uang. (aber)', 'tetapi', 'tapi'),
      gap('Dia tidak masuk kerja ___ sakit. (weil)', 'karena'),
      gap('___ sudah sampai, telepon saya, ya. (wenn)', 'kalau', 'jika'),
      gap('Cuci tangan ___ makan. (bevor)', 'sebelum'),
      gap('Dia menyanyi ___ memasak. (während, gleichzeitig)', 'sambil'),
      tr('Kaffee oder Tee?', 'kopi atau teh'),
    ],
  },
  {
    id: 'uhrzeit',
    lang: 'id',
    level: 'A2',
    title: 'Uhrzeit, Datum & Zeitangaben',
    summary: 'jam berapa?, setengah, lewat, kurang, tanggal, tadi/nanti.',
    body: `
### Uhrzeit
- **Jam berapa?** – Wie spät ist es?
- *jam tiga* – 3 Uhr; *pukul tiga* – 3 Uhr (formell)
- *jam tiga **lewat** sepuluh* – 3:10
- *jam tiga **kurang** sepuluh* – 2:50
- *jam **setengah** empat* – **3:30** (halb vier – wie im Deutschen!)
- *jam tiga **seperempat*** – 3:15

### Tageszeiten
*pagi* (bis ca. 11), *siang* (11–15), *sore* (15–18), *malam* (ab 18):
> *jam tujuh malam* – 19 Uhr

### Dauer
**jam** = Stunde: *dua jam* – zwei Stunden. Unterscheide: *jam dua* (2 Uhr) vs. *dua jam* (2 Stunden)!

### Datum
*tanggal 17 Agustus 1945*. Monate: *Januari, Februari, Maret, April, Mei, Juni, Juli, Agustus, September, Oktober, November, Desember*.

### Relative Zeit
*tadi* (vorhin), *nanti* (später), *kemarin* (gestern), *besok* (morgen), *lusa* (übermorgen), *minggu lalu* (letzte Woche), *bulan depan* (nächsten Monat)
`,
    examples: [
      ['Sekarang jam setengah delapan.', 'Es ist jetzt halb acht.'],
      ['Saya kerja delapan jam sehari.', 'Ich arbeite acht Stunden am Tag.'],
      ['Tadi pagi saya ke pasar.', 'Heute früh war ich auf dem Markt.'],
    ],
    exercises: [
      mc('Was bedeutet *jam setengah lima*?', '4:30', '5:30', '5:15', '4:15'),
      mc('„zwei Stunden“', 'dua jam', 'jam dua', 'dua pukul', 'pukul dua'),
      gap('Jam ___ sekarang? (wie viel)', 'berapa'),
      tr('nächste Woche', 'minggu depan'),
      mc('*jam enam kurang seperempat*', '5:45', '6:15', '6:45', '5:15'),
    ],
  },
  {
    id: 'modal',
    lang: 'id',
    level: 'A2',
    title: 'Modalverben',
    summary: 'bisa, dapat, boleh, harus, perlu, mau, ingin, mungkin.',
    body: `
| Wort | Bedeutung | Beispiel |
|---|---|---|
| **bisa** | können (Fähigkeit, Möglichkeit) | *Saya **bisa** berenang.* |
| **dapat** | können (formell) | *Anda **dapat** membayar di kasir.* |
| **boleh** | dürfen | ***Boleh** saya masuk?* |
| **harus** | müssen | *Saya **harus** pergi.* |
| **perlu** | brauchen, müssen (Notwendigkeit) | *Kamu tidak **perlu** datang.* |
| **mau** | wollen | *Saya **mau** pulang.* |
| **ingin** | wünschen (formeller) | *Saya **ingin** belajar.* |
| **mungkin** | vielleicht, möglich | ***Mungkin** dia lupa.* |
| **sebaiknya** | sollte besser | ***Sebaiknya** kamu istirahat.* |

### Verneinung
- *tidak bisa* – nicht können
- *tidak boleh* – nicht dürfen
- *tidak perlu* / *tidak usah* – nicht müssen, nicht nötig
- *tidak harus* – nicht unbedingt müssen

### Achtung
„Du musst nicht kommen“ = *Kamu **tidak perlu** datang* (nicht *tidak harus*, das klingt nach „nicht unbedingt“).
`,
    examples: [
      ['Boleh saya pinjam pulpen?', 'Darf ich mir einen Stift leihen?'],
      ['Tidak usah repot-repot.', 'Mach dir keine Umstände.'],
      ['Saya ingin tinggal di Indonesia.', 'Ich möchte in Indonesien leben.'],
    ],
    exercises: [
      gap('___ saya merokok di sini? (darf)', 'boleh'),
      gap('Saya ___ bicara bahasa Inggris. (kann)', 'bisa', 'dapat'),
      gap('Kamu tidak ___ bayar. (musst nicht – nicht nötig)', 'perlu', 'usah'),
      gap('Saya ___ pulang sekarang. (muss)', 'harus'),
      tr('Vielleicht morgen.', 'mungkin besok'),
      mc('„Du solltest besser zum Arzt gehen.“', 'Sebaiknya kamu ke dokter.', 'Boleh kamu ke dokter.', 'Mungkin kamu ke dokter.', 'Kamu mau ke dokter.'),
    ],
  },
  {
    id: 'partikel-a2',
    lang: 'id',
    level: 'A2',
    title: 'Kleine Wörter: juga, saja, lagi, masih, sudah … belum',
    summary: 'Häufige Adverbien und Antwortmuster.',
    body: `
| Wort | Bedeutung | Beispiel |
|---|---|---|
| **juga** | auch (steht **nach** dem Bezugswort!) | *Saya **juga** suka.* |
| **saja** (umg. *aja*) | nur; einfach | *Teh **saja**.* – Nur Tee. |
| **lagi** | wieder, noch (mehr) | *Satu **lagi**!* – Noch eins! |
| **masih** | noch (immer) | *Masih ada?* – Gibt es noch? |
| **sudah … belum?** | schon … oder noch nicht? | *Sudah makan **belum**?* |
| **kok** | wieso denn | *Kok sepi?* |
| **ya** | gell? / ok | *Besok, **ya**.* |

### Antworten auf Ja/Nein-Fragen
Indonesisch antwortet oft mit dem **Verb** statt mit *ya*:
> *Sudah makan? – **Sudah**.* / *– **Belum**.*
> *Bisa? – **Bisa**.* / *– **Tidak bisa**.*
> *Ada? – **Ada**.* / *– **Tidak ada**.*

### saja für Gleichgültigkeit
*Apa **saja*** – egal was; *di mana **saja*** – egal wo; *siapa **saja*** – jeder
`,
    examples: [
      ['Saya mau nasi goreng juga.', 'Ich möchte auch Nasi Goreng.'],
      ['Mau makan apa? – Apa saja.', 'Was willst du essen? – Egal was.'],
      ['Sudah selesai belum?', 'Bist du schon fertig?'],
    ],
    exercises: [
      gap('Saya ___ dari Jerman. (auch)', 'juga'),
      gap('Air putih ___. (nur)', 'saja', 'aja'),
      gap('Satu ___, ya! (noch eins)', 'lagi'),
      mc('Antwort auf *Bisa datang besok?* (ja)', 'Bisa.', 'Ya bisa tidak.', 'Ada.', 'Sudah.'),
      tr('Egal wo.', 'di mana saja', 'di mana aja'),
    ],
  },
];
