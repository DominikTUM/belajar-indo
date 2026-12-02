import type { GrammarPoint } from '../../types.ts';
import { gap, mc, ord, tr } from '../../helpers.ts';

export const GRAMMAR_B: GrammarPoint[] = [
  {
    id: 'passiv-di',
    lang: 'id',
    level: 'B1',
    title: 'Passiv mit di-',
    summary: 'meN-Verb → di-Verb; der Handelnde folgt mit (oleh).',
    body: `
Das Passiv ist im Indonesischen **viel häufiger** als im Deutschen – besonders in Erzählungen und Nachrichten.

### Bildung
Ersetze **meN-** durch **di-** (die Wurzel bleibt unverändert, keine Nasalregeln!):
| Aktiv | Passiv |
|---|---|
| *menulis* | **ditulis** |
| *membeli* | **dibeli** |
| *menyewa* | **disewa** |
| *mengirimkan* | **dikirimkan** |

> Aktiv: *Ani **membeli** buku itu.*
> Passiv: *Buku itu **dibeli** (**oleh**) Ani.* – Das Buch wurde von Ani gekauft.

### Regeln
- Der Handelnde steht **direkt nach** dem Verb, *oleh* ist dabei optional.
- **di-** Passiv wird für die **3. Person** (dia, mereka, Namen) oder ohne Handelnden verwendet.
- Für *saya, kamu, kami, kita* nimmt man das **Passiv Typ 2** (nächste Lektion).
- Mit **-nya**: *Buku itu **dibelinya**.* – Das Buch wurde von ihm/ihr gekauft.

### Schreibung
Passiv-**di-** wird **zusammen** geschrieben: *dibaca*. Präposition **di** getrennt: *di rumah*.

### Häufige Passivformen
*dijual* (zu verkaufen), *dilarang* (verboten), *disewakan* (zu vermieten), *ditutup* (geschlossen)
`,
    examples: [
      ['Rumah ini dijual.', 'Dieses Haus steht zum Verkauf.'],
      ['Dilarang merokok.', 'Rauchen verboten.'],
      ['Surat itu ditulis oleh kakek saya.', 'Der Brief wurde von meinem Großvater geschrieben.'],
      ['Pencuri itu ditangkap polisi.', 'Der Dieb wurde von der Polizei gefasst.'],
    ],
    exercises: [
      gap('Buku ini ___ oleh Pramoedya. (tulis)', 'ditulis'),
      gap('Mobil itu ___ minggu lalu. (jual)', 'dijual'),
      gap('Kue ini ___ ibu saya. (buat)', 'dibuat'),
      mc('Passiv von *Dia membaca koran itu.*', 'Koran itu dibacanya.', 'Koran itu dimembaca dia.', 'Koran itu dibaca saya.', 'Koran itu membaca dia.'),
      tr('Das Haus wurde verkauft.', 'rumah itu dijual', 'rumah itu sudah dijual', 'rumahnya dijual', 'rumahnya sudah dijual'),
      mc('Welche Schreibung ist korrekt?', 'Pintu itu ditutup di sore hari.', 'Pintu itu di tutup disore hari.', 'Pintu itu ditutup disore hari.', 'Pintu itu di tutup di sore hari.'),
    ],
  },
  {
    id: 'passiv-2',
    lang: 'id',
    level: 'B1',
    title: 'Passiv Typ 2: Objektfokus mit Pronomen',
    summary: 'Objekt + Agens-Pronomen + Wurzelverb: Buku itu saya baca.',
    body: `
Wenn der Handelnde **saya, aku, kamu, kami, kita** (oder auch *Anda*) ist, wird ein anderes Passiv benutzt:

> **Objekt + (Aspekt) + Pronomen + Wurzelverb**

| Aktiv | Passiv Typ 2 |
|---|---|
| *Saya membaca buku itu.* | *Buku itu **saya baca**.* |
| *Kami sudah mengirim surat.* | *Surat sudah **kami kirim**.* |
| *Kamu harus menulis laporan.* | *Laporan harus **kamu tulis**.* |

### Regeln
- Das Verb steht **ohne Präfix** (Wurzel, ggf. mit *-kan/-i*).
- Pronomen und Verb bilden eine **feste Einheit**: Nichts darf dazwischen stehen. Aspektwörter, Verneinung und Modalverben kommen **davor**: *Buku itu **belum** saya baca.*
- *aku* → **ku-**, *kamu* → **kau-** (zusammengeschrieben): *Buku itu **kubaca***.

### Warum so wichtig?
Indonesisch stellt gern das **Thema** an den Anfang. Und in Relativsätzen mit *yang* brauchst du diese Form:
> *Buku **yang saya baca** sangat menarik.* – Das Buch, das ich lese, ist sehr spannend.
`,
    examples: [
      ['Makanan itu sudah saya pesan.', 'Das Essen habe ich schon bestellt.'],
      ['Film yang kami tonton kemarin bagus.', 'Der Film, den wir gestern gesehen haben, war gut.'],
      ['Pesanmu belum kubaca.', 'Deine Nachricht habe ich noch nicht gelesen.'],
    ],
    exercises: [
      ord('Buku itu sudah saya baca', 'Das Buch habe ich schon gelesen.'),
      gap('Surat itu belum ___ kirim. (wir, exkl.)', 'kami'),
      mc('„Das Haus, das wir gekauft haben, ist alt.“', 'Rumah yang kami beli sudah tua.', 'Rumah yang membeli kami sudah tua.', 'Rumah yang dibeli kami sudah tua.', 'Rumah kami yang beli sudah tua.'),
      mc('Wo steht *tidak*? „Das Essen habe ich nicht gegessen.“', 'Makanan itu tidak saya makan.', 'Makanan itu saya tidak makan.', 'Makanan itu saya makan tidak.', 'Tidak makanan itu saya makan.'),
      tr('Die Nachricht habe ich schon gelesen.', 'pesan itu sudah saya baca', 'pesannya sudah saya baca', 'pesan itu sudah kubaca', 'pesannya sudah kubaca'),
    ],
  },
  {
    id: 'kan',
    lang: 'id',
    level: 'B1',
    title: 'Suffix -kan',
    summary: 'Kausativ (machen, dass) und Benefaktiv (für jemanden).',
    body: `
**-kan** macht Verben **transitiv** und hat zwei Hauptfunktionen:

### 1. Kausativ: „bewirken, dass …“
| Wurzel | -kan-Verb |
|---|---|
| *bersih* (sauber) | **membersihkan** (sauber machen) |
| *naik* (steigen) | **menaikkan** (erhöhen) |
| *masuk* (hineingehen) | **memasukkan** (hineintun) |
| *jatuh* (fallen) | **menjatuhkan** (fallen lassen) |
| *hidup* (leben) | **menghidupkan** (einschalten, beleben) |

### 2. Benefaktiv: „für jemanden“
> *Saya **membelikan** adik saya sepatu.* – Ich kaufe meinem Geschwister Schuhe.
> *Ibu **membuatkan** kami kue.* – Mutter backt uns einen Kuchen.

Struktur: *Verb-kan + Empfänger + Objekt*

### 3. Objekt nach vorne holen
Bei Verben mit Präposition wird *-kan* zum Bindeglied:
> *bicara tentang* → **membicarakan** (besprechen)
> *cerita tentang* → **menceritakan** (erzählen)

### Umgangssprache
In Jakarta wird **-kan** oft zu **-in**: *bersihin, beliin, bikinin*.
`,
    examples: [
      ['Tolong matikan lampunya.', 'Mach bitte das Licht aus.'],
      ['Dia menceritakan pengalamannya di Papua.', 'Er/Sie erzählte von seinen/ihren Erfahrungen in Papua.'],
      ['Saya akan mengirimkan dokumennya besok.', 'Ich schicke die Dokumente morgen.'],
    ],
    exercises: [
      gap('Tolong ___ meja ini. (bersih – sauber machen, Imperativ)', 'bersihkan'),
      gap('Pemerintah ___ harga BBM. (naik – erhöhen)', 'menaikkan'),
      gap('Ayah ___ saya sepeda. (beli – für mich kaufen)', 'membelikan'),
      mc('*memasukkan* bedeutet …', 'hineintun', 'hineingehen', 'herausnehmen', 'eintreten lassen werden'),
      tr('Mach bitte das Licht aus.', 'tolong matikan lampunya', 'tolong matikan lampu', 'matikan lampunya'),
    ],
  },
  {
    id: 'i',
    lang: 'id',
    level: 'B1',
    title: 'Suffix -i',
    summary: 'Lokativ (auf/an etwas einwirken), Wiederholung, Präposition einbauen.',
    body: `
**-i** richtet die Handlung auf ein **Ziel oder einen Ort**.

### 1. Lokativ: Handlung auf/an etwas
| Wurzel | -i-Verb |
|---|---|
| *datang ke* (zu etw. kommen) | **mendatangi** (aufsuchen) |
| *duduk di* (auf etw. sitzen) | **menduduki** (besetzen, einnehmen) |
| *tanam* (pflanzen) | **menanami** (bepflanzen) |
| *air* (Wasser) | **mengairi** (bewässern) |

### 2. Präposition einbauen
> *suka **akan*** → **menyukai** (mögen)
> *cinta **pada*** → **mencintai** (lieben)
> *dekat **ke*** → **mendekati** (sich nähern)

### 3. Wiederholung/Intensität
> *pukul* (schlagen) → **memukuli** (verprügeln)

### -kan oder -i?
- **-kan**: Das Objekt **bewegt sich** oder wird **verändert** → *menanamkan padi* (Reis pflanzen)
- **-i**: Das Objekt ist der **Ort/das Ziel** → *menanami sawah* (das Feld bepflanzen)

> *mengirimkan surat* (einen Brief schicken) – *mengirimi teman* (einem Freund schreiben)
`,
    examples: [
      ['Banyak orang menyukai lagu ini.', 'Viele Leute mögen dieses Lied.'],
      ['Petani menanami sawah dengan padi.', 'Die Bauern bepflanzen das Feld mit Reis.'],
      ['Jangan dekati anjing itu!', 'Komm dem Hund nicht zu nah!'],
    ],
    exercises: [
      gap('Aku ___ kamu. (cinta – lieben)', 'mencintai'),
      gap('Hati-hati waktu ___ hewan liar. (dekat – sich nähern)', 'mendekati'),
      mc('„Das Feld mit Reis bepflanzen“', 'menanami sawah dengan padi', 'menanamkan sawah dengan padi', 'menanam sawah dengan padi', 'menanami padi di sawah'),
      mc('„einen Brief schicken“', 'mengirimkan surat', 'mengirimi surat', 'mengirim-i surat', 'dikirimi surat'),
      gap('Dia ___ musik klasik. (suka – mögen, formell)', 'menyukai'),
    ],
  },
  {
    id: 'nominal',
    lang: 'id',
    level: 'B1',
    title: 'Nomen bilden: -an, ke-an, pe-, peN-an, per-an',
    summary: 'Aus Wurzeln werden Dinge, Abstrakta, Personen und Prozesse.',
    body: `
Mit Affixen bildest du aus einer Wurzel ganze **Wortfamilien**. Die App zeigt dir zu vielen Wörtern die **Wortfamilie** an.

| Affix | Bedeutung | Beispiel (Wurzel) |
|---|---|---|
| **-an** | Ergebnis, Gegenstand | *makanan* (Essen), *tulisan* (Schrift), *jawaban* (Antwort) |
| **ke-an** | Abstraktum, Zustand | *kesehatan* (Gesundheit), *kebersihan*, *kemerdekaan* |
| **peN-** | Person, die etwas tut; Werkzeug | *penulis* (Autor), *pembeli* (Käufer), *penghapus* (Radiergummi) |
| **pe-** | Person (zu ber-Verben) | *pelajar* (Schüler), *petani* (Bauer), *pekerja* (Arbeiter) |
| **peN-an** | Prozess (zu meN-Verben) | *pendidikan* (Bildung), *penjualan* (Verkauf), *pengiriman* (Versand) |
| **per-an** | Ergebnis, Ort (zu ber-Verben) | *pertemuan* (Treffen), *perjalanan* (Reise), *perusahaan* (Firma) |

### Nasalregeln
**peN-** folgt denselben Nasalregeln wie **meN-**: *tulis → menulis → **pen**ulis*, *kirim → mengirim → **peng**iriman*

### Beispiel: Wurzel *ajar*
*ajar* → *belajar* (lernen) → *mengajar* (lehren) → *pelajar* (Schüler) → *pengajar* (Lehrender) → *pelajaran* (Lektion) → *pengajaran* (Unterricht) → *ajaran* (Lehre)
`,
    examples: [
      ['Kesehatan lebih penting daripada uang.', 'Gesundheit ist wichtiger als Geld.'],
      ['Pertemuan berikutnya hari Senin.', 'Das nächste Treffen ist am Montag.'],
      ['Penjualan mobil naik tahun ini.', 'Der Autoabsatz ist dieses Jahr gestiegen.'],
    ],
    exercises: [
      gap('Siapa ___ buku ini? (tulis – Autor)', 'penulis'),
      gap('___ itu penting. (sehat – Gesundheit)', 'kesehatan'),
      gap('___ ke Sumatra memakan waktu dua hari. (jalan – Reise)', 'perjalanan'),
      gap('Saya tidak tahu ___ pertanyaan itu. (jawab – Antwort)', 'jawaban', 'jawabannya'),
      mc('Was bedeutet *pembeli*?', 'Käufer', 'Kauf', 'gekauft', 'kaufen'),
      mc('Welches Wort bedeutet „Bildung“ (Wurzel *didik*)?', 'pendidikan', 'kedidikan', 'pedidik', 'didikan'),
    ],
  },
  {
    id: 'ter',
    lang: 'id',
    level: 'B1',
    title: 'Präfix ter-',
    summary: 'Superlativ, Zustand, unabsichtlich, Fähigkeit.',
    body: `
**ter-** hat mehrere Bedeutungen – der Kontext entscheidet:

| Bedeutung | Beispiel |
|---|---|
| **Superlativ** (mit Adjektiven) | *tercepat* (am schnellsten), *terbaik* (beste) |
| **Zustand** (Ergebnis einer Handlung) | *terbuka* (offen), *tertutup* (geschlossen), *tertulis* (schriftlich) |
| **unabsichtlich, plötzlich** | *tertidur* (einschlafen), *terjatuh* (hinfallen), *terbawa* (versehentlich mitgenommen) |
| **Fähigkeit** (oft verneint) | *tidak terbaca* (unleserlich), *tak terlupakan* (unvergesslich) |
| **lexikalisiert** | *terima* (empfangen), *tertarik* (interessiert), *terkenal* (berühmt), *terlambat* (zu spät) |

### di- vs. ter-
- *Pintu itu **dibuka**.* – Die Tür **wurde** geöffnet (jemand tat es).
- *Pintu itu **terbuka**.* – Die Tür **ist** offen (Zustand).
`,
    examples: [
      ['Saya tertidur di depan TV.', 'Ich bin vor dem Fernseher eingeschlafen.'],
      ['Pengalaman itu tak terlupakan.', 'Diese Erfahrung ist unvergesslich.'],
      ['Toko itu terbuka untuk umum.', 'Der Laden ist öffentlich zugänglich.'],
    ],
    exercises: [
      gap('Maaf, saya ___ karena macet. (lambat)', 'terlambat'),
      gap('Dia ___ dari tangga. (jatuh – unabsichtlich)', 'terjatuh', 'jatuh'),
      mc('*Tulisannya tidak terbaca.* bedeutet:', 'Seine Schrift ist unleserlich.', 'Seine Schrift wurde nicht gelesen.', 'Er hat nicht gelesen.', 'Er liest am meisten.'),
      mc('„Die Tür ist offen (Zustand).“', 'Pintunya terbuka.', 'Pintunya dibuka.', 'Pintunya membuka.', 'Pintunya berbuka.'),
      gap('Ini restoran ___ di kota. (baik – beste)', 'terbaik'),
    ],
  },
  {
    id: 'reduplikation',
    lang: 'id',
    level: 'B1',
    title: 'Reduplikation (Verdopplung)',
    summary: 'Vielfalt, Wiederholung, Gegenseitigkeit, Abschwächung.',
    body: `
| Typ | Bedeutung | Beispiel |
|---|---|---|
| **Nomen-Nomen** | Vielfalt, Mehrzahl | *buku-buku*, *anak-anak* |
| **Verb-Verb** | locker, ziellos, wiederholt | *jalan-jalan* (bummeln), *duduk-duduk* (herumsitzen), *lihat-lihat* (sich umschauen) |
| **Adj.-Adj.** | Intensivierung, Plural-Subjekt | *Orangnya baik-baik.* (Die Leute sind alle nett.) |
| **Adverbien** | | *pelan-pelan* (langsam), *cepat-cepat* (schnell), *diam-diam* (heimlich) |
| **mit meN-** (reziprok) | einander | *tolong-menolong* (einander helfen), *pukul-memukul* |
| **mit -an** | Spielzeug, Imitat | *mobil-mobilan* (Spielzeugauto), *rumah-rumahan* |
| **Lautwandel** | | *sayur-mayur* (allerlei Gemüse), *bolak-balik* (hin und her), *warna-warni* (bunt) |
| **lexikalisiert** | keine Grundform ohne Dopplung | *kupu-kupu* (Schmetterling), *laba-laba* (Spinne) |

### Schreibung
Immer mit Bindestrich: *anak-anak* (nicht *anak2*, außer im Chat).
`,
    examples: [
      ['Saya cuma lihat-lihat.', 'Ich schaue mich nur um.'],
      ['Anak-anak main mobil-mobilan.', 'Die Kinder spielen mit Spielzeugautos.'],
      ['Di pasar ada sayur-mayur.', 'Auf dem Markt gibt es allerlei Gemüse.'],
    ],
    exercises: [
      mc('Im Laden: „Ich schaue mich nur um.“', 'Saya cuma lihat-lihat.', 'Saya cuma melihat.', 'Saya lihat lihat cuma.', 'Saya cuma terlihat.'),
      mc('*tolong-menolong* bedeutet:', 'einander helfen', 'oft um Hilfe bitten', 'Hilfe!', 'geholfen werden'),
      gap('Tolong bicara ___. (langsam)', 'pelan-pelan'),
      mc('Was ist *mobil-mobilan*?', 'Spielzeugauto', 'viele Autos', 'Autoverkehr', 'Autowerkstatt'),
      gap('Kami ___ di Malioboro kemarin. (bummeln)', 'jalan-jalan'),
    ],
  },
  {
    id: 'konditional',
    lang: 'id',
    level: 'B1',
    title: 'Bedingung & Einräumung',
    summary: 'kalau/jika/apabila, seandainya, walaupun/meskipun, biarpun.',
    body: `
### Bedingungen
| Wort | Register | |
|---|---|---|
| **kalau** | neutral/umg. | *Kalau hujan, …* |
| **jika / jikalau** | formell | *Jika ada pertanyaan, …* |
| **apabila** | sehr formell | *Apabila terjadi kebakaran, …* |
| **asal(kan)** | vorausgesetzt | *Boleh, **asal** hati-hati.* |

### Irreale Bedingung (Konjunktiv)
Indonesisch hat keinen Konjunktiv. Man benutzt **seandainya / andaikan / kalau saja**:
> ***Seandainya** saya punya uang, saya **akan** ke Bali.* – Wenn ich Geld hätte, würde ich nach Bali fahren.

### Einräumung („obwohl“)
| Wort | Beispiel |
|---|---|
| **walaupun / meskipun** | *Walaupun capek, dia tetap bekerja.* |
| **biarpun** (umg.) | *Biarpun mahal, saya beli.* |
| **…, tetap …** | „trotzdem“: *Dia sakit, tapi tetap masuk.* |

### Kombination
Oft im Hauptsatz verstärkt: *Meskipun …, **namun/tetapi** …* (in der Schriftsprache).
`,
    examples: [
      ['Jika ada masalah, hubungi kami.', 'Bei Problemen kontaktieren Sie uns.'],
      ['Seandainya saya tahu, saya pasti datang.', 'Hätte ich es gewusst, wäre ich bestimmt gekommen.'],
      ['Walaupun hujan, pertandingan tetap dilanjutkan.', 'Obwohl es regnete, wurde das Spiel fortgesetzt.'],
    ],
    exercises: [
      gap('___ saya kaya, saya akan membeli rumah di Bali. (wenn – irreal)', 'seandainya', 'andaikan', 'kalau saja'),
      gap('___ sakit, dia tetap datang. (obwohl)', 'walaupun', 'meskipun', 'biarpun', 'walau'),
      gap('Kamu boleh pinjam mobil saya, ___ hati-hati. (vorausgesetzt)', 'asal', 'asalkan'),
      mc('Formellste Variante von „wenn“:', 'apabila', 'kalau', 'kalo', 'asal'),
      tr('Obwohl es teuer ist, kaufe ich es.', 'walaupun mahal saya beli', 'meskipun mahal saya beli', 'walaupun mahal saya membelinya', 'meskipun mahal saya membelinya', 'biarpun mahal saya beli'),
    ],
  },
  {
    id: 'umgangssprache',
    lang: 'id',
    level: 'B1',
    title: 'Umgangssprache (bahasa gaul / Jakarta)',
    summary: 'nggak, udah, gue/lo, -in, kok, sih, deh, dong.',
    body: `
Was du im Lehrbuch lernst (*bahasa baku*), hörst du auf der Straße selten. Die Jakarta-Umgangssprache prägt Medien und junge Leute.

| Standard | Umgangssprache |
|---|---|
| tidak | **nggak / gak / enggak** |
| sudah | **udah** |
| belum | **belom** |
| saja | **aja** |
| saya / aku | **gue / gua** (Jakarta) |
| kamu | **lo / lu** (Jakarta) |
| bagaimana | **gimana** |
| mengapa | **kenapa / ngapain** (wozu) |
| begitu / begini | **gitu / gini** |
| sedang | **lagi** |
| membuat | **bikin** |
| memberi | **kasih** |
| -kan | **-in** (*bersihin, beliin*) |
| meN-Verb | Nasal allein: *nulis, nyari, ngopi* |

### Diskurspartikeln
- **sih** – weich, erklärend: *Kenapa sih?* (Warum denn?)
- **deh** – überredend/zustimmend: *Coba deh!* (Probier doch mal!) *Oke deh.*
- **dong** – nachdrücklich: *Ayo dong!* (Komm schon!)
- **kok** – Verwunderung: *Kok gitu?* (Wieso so?)
- **kan** – „nicht wahr“: *Kan udah gue bilang.* (Hab ich doch gesagt.)
- **nih / tuh** – „hier / da“: *Nih, buat lo.* (Hier, für dich.)

**Achtung:** *gue/lo* nur mit Gleichaltrigen in Jakarta! In anderen Regionen oder gegenüber Älteren wirkt es unhöflich.
`,
    examples: [
      ['Gue nggak tahu, lo udah makan belom?', 'Ich weiß nicht – hast du schon gegessen?'],
      ['Gimana sih caranya?', 'Wie geht das denn?'],
      ['Coba deh, enak kok!', 'Probier mal, ist echt lecker!'],
    ],
    exercises: [
      mc('Umgangssprachlich für *tidak*:', 'nggak', 'udah', 'gimana', 'bikin'),
      mc('*Gimana?* bedeutet:', 'Wie?', 'Wo?', 'Wann?', 'Warum?'),
      mc('Standardsprache für *Udah selesai belom?*', 'Sudah selesai belum?', 'Sedang selesai tidak?', 'Akan selesai belum?', 'Sudah selesai bukan?'),
      gap('Tolong ___ pintunya, dong. (bukakan – umg. mit -in)', 'bukain'),
      mc('Welche Partikel drückt Verwunderung aus? „___ mahal banget?“', 'Kok', 'Deh', 'Nih', 'Dong'),
    ],
  },
  // ---------------- B2 ----------------
  {
    id: 'memper',
    lang: 'id',
    level: 'B2',
    title: 'memper- / memper-kan / memper-i',
    summary: 'Kausative Verben: „mehr X machen“ oder „zu X machen“.',
    body: `
**memper-** (Passiv: **diper-**) bildet kausative Verben, oft von Adjektiven oder ber-Verben.

| Form | Bedeutung | Beispiel |
|---|---|---|
| **memper-** + Adj. | mehr X machen | *besar* → **memperbesar** (vergrößern), *panjang* → **memperpanjang** (verlängern) |
| **memper-** + Nomen | zu X machen/behandeln | *istri* → **memperistri** (zur Frau nehmen) |
| **memper-kan** | (zu ber-Verben) | *kenal* → **memperkenalkan** (vorstellen), *tunjuk* → **mempertunjukkan** (aufführen), *timbang* → **mempertimbangkan** (erwägen) |
| **memper-i** | | *baik* → **memperbaiki** (reparieren), *hati* → **memperhatikan** (beachten – *mit -kan*), *ajar* → **mempelajari** (erforschen) |

### memper- vs. me-kan
- *membesarkan* – großziehen (Kind), groß machen
- *memperbesar* – (noch) größer machen, vergrößern

### Passiv
*Visa saya sudah **diperpanjang**.* – Mein Visum wurde verlängert.
`,
    examples: [
      ['Saya harus memperpanjang paspor.', 'Ich muss meinen Pass verlängern.'],
      ['Boleh saya memperkenalkan istri saya?', 'Darf ich Ihnen meine Frau vorstellen?'],
      ['Usul Anda akan kami pertimbangkan.', 'Ihren Vorschlag werden wir erwägen.'],
    ],
    exercises: [
      gap('Montir itu sedang ___ motor saya. (baik – reparieren)', 'memperbaiki'),
      gap('Visa saya harus ___. (panjang – verlängert werden)', 'diperpanjang'),
      gap('Boleh saya ___ diri? (kenal – vorstellen)', 'memperkenalkan'),
      mc('*mempelajari* bedeutet:', 'gründlich studieren', 'unterrichten', 'Schüler sein', 'lernen lassen'),
      mc('„die Straße verbreitern“ (*lebar*)', 'memperlebar jalan', 'melebarkan jalanan', 'berlebar jalan', 'dilebarkan jalan'),
    ],
  },
  {
    id: 'ke-an-verb',
    lang: 'id',
    level: 'B2',
    title: 'ke-an als Verb/Adjektiv: Widerfahrnis & Übermaß',
    summary: 'kehujanan, kecopetan, kebesaran, kelihatan.',
    body: `
Neben Abstrakta (*kesehatan*) bildet **ke-an** auch **Verben und Adjektive**:

### 1. Etwas Unangenehmes widerfährt einem (adversativ)
| Wurzel | ke-an | Bedeutung |
|---|---|---|
| *hujan* | **kehujanan** | vom Regen erwischt werden |
| *copet* (Taschendieb) | **kecopetan** | bestohlen werden |
| *malam* | **kemalaman** | von der Nacht überrascht |
| *tinggal* | **ketinggalan** | verpassen, liegenlassen |
| *hilang* | **kehilangan** | verlieren |
| *dingin* | **kedinginan** | frieren |

### 2. Übermaß („zu …“)
*besar* → **kebesaran** (zu groß), *kecil* → **kekecilan** (zu klein), *pedas* → **kepedasan** (zu scharf/unter Schärfe leiden)

### 3. Wahrnehmung
*lihat* → **kelihatan** (sichtbar, aussehen), *dengar* → **kedengaran** (hörbar, klingen)

### 4. Ähnlichkeit (mit -an Verdopplung)
*kebarat-baratan* (verwestlicht), *kekanak-kanakan* (kindisch)
`,
    examples: [
      ['Saya kecopetan di bus.', 'Mir wurde im Bus die Brieftasche gestohlen.'],
      ['Celananya kekecilan.', 'Die Hose ist zu klein.'],
      ['Kamu kelihatan senang hari ini.', 'Du siehst heute glücklich aus.'],
    ],
    exercises: [
      gap('Kami ___ waktu pulang dari pasar. (hujan – vom Regen erwischt)', 'kehujanan'),
      gap('Saya ___ kereta jam tujuh. (tinggal – verpassen)', 'ketinggalan'),
      gap('Sepatu ini ___. (besar – zu groß)', 'kebesaran'),
      mc('*Dia kehilangan dompet.*', 'Er/Sie hat das Portemonnaie verloren.', 'Er/Sie hat ein Portemonnaie gefunden.', 'Das Portemonnaie ist verschwunden worden.', 'Er/Sie verkauft Portemonnaies.'),
      mc('*Sikapnya kekanak-kanakan.*', 'Sein Verhalten ist kindisch.', 'Er hat viele Kinder.', 'Er ist kinderlieb.', 'Er ist noch ein Kind.'),
    ],
  },
  {
    id: 'se-nya',
    lang: 'id',
    level: 'B2',
    title: 'se-nya, semakin … semakin und Gradadverbien',
    summary: 'secepatnya, sebaik-baiknya, sebenarnya, je … desto.',
    body: `
### se- + Adj. + -nya: „so … wie möglich“
- **secepatnya** – so schnell wie möglich
- **sebanyak-banyaknya** – so viel wie möglich
- **sebaik-baiknya** – so gut wie möglich

### Satzadverbien mit se-…-nya
| | |
|---|---|
| **sebenarnya** | eigentlich |
| **sebaiknya** | am besten |
| **seharusnya** | eigentlich sollte |
| **sesungguhnya** | in Wahrheit |
| **setidaknya / sekurang-kurangnya** | zumindest |
| **selambat-lambatnya** | spätestens |

### Je … desto
**semakin/makin … semakin/makin …**
> ***Semakin** lama, **semakin** mahal.* – Je länger, desto teurer.

### Grad
| | |
|---|---|
| *agak* | etwas, ziemlich |
| *cukup* | ziemlich, ausreichend |
| *sangat / amat* | sehr |
| *sekali* (nachgestellt) | sehr |
| *banget* (umg., nachgestellt) | total |
| *terlalu* | zu |
| *luar biasa* | außerordentlich |
`,
    examples: [
      ['Mohon dibalas secepatnya.', 'Um baldige Antwort wird gebeten.'],
      ['Seharusnya kamu bilang dari awal.', 'Du hättest es von Anfang an sagen sollen.'],
      ['Makin dipikir, makin bingung.', 'Je mehr ich nachdenke, desto verwirrter bin ich.'],
    ],
    exercises: [
      gap('Laporan harus diserahkan ___ hari Jumat. (spätestens)', 'selambat-lambatnya'),
      gap('___ saya tidak mau, tapi saya tidak enak menolak. (eigentlich)', 'sebenarnya', 'sebetulnya'),
      gap('___ tinggi gunungnya, ___ dingin udaranya. (je … desto)', 'semakin semakin', 'makin makin'),
      mc('*seharusnya*', 'eigentlich sollte', 'zumindest', 'so schnell wie möglich', 'am Ende'),
      tr('so schnell wie möglich', 'secepatnya', 'secepat mungkin', 'secepat-cepatnya'),
    ],
  },
  {
    id: 'partikel-b2',
    lang: 'id',
    level: 'B2',
    title: 'Partikeln -lah, -kah, pun & Kopulas',
    summary: 'Fokus und Betonung in der Standardsprache; adalah, ialah, merupakan.',
    body: `
### -lah: Betonung, weicher Imperativ
- *Dia**lah** yang bersalah.* – **Er** ist der Schuldige.
- *Duduk**lah**.* – Setz dich doch.

### -kah: Fragefokus (formell)
- *Apa**kah** …?* – Ob …?
- *Benar**kah** itu?* – Ist das wirklich wahr?
- *Siapa**kah** dia?* – Wer ist er/sie eigentlich?

### pun
1. **auch, sogar** (getrennt): *Saya **pun** tidak tahu.* – Auch ich weiß es nicht.
2. **Konnektor** (zusammen): *walau**pun**, meski**pun**, ada**pun**, bagaimana**pun***
3. **Erzählfortschritt**: *Dia **pun** pergi.* – Und so ging er/sie.

### Kopulas
| | |
|---|---|
| **adalah** | ist (vor Nomen, Definitionen) |
| **ialah** | ist (Definition, Aufzählung, formell) |
| **merupakan** | stellt dar, ist (bewertend) |
| **menjadi** | wird; dient als |

> *Batik **merupakan** warisan budaya Indonesia.*
`,
    examples: [
      ['Inilah rumah tempat Sukarno lahir.', 'Hier ist das Haus, in dem Sukarno geboren wurde.'],
      ['Benarkah dia sudah menikah?', 'Ist er/sie wirklich schon verheiratet?'],
      ['Hujan pun turun.', 'Und dann begann es zu regnen.'],
    ],
    exercises: [
      gap('Apa___ Anda sudah menerima surat kami? (Fragepartikel)', 'kah'),
      gap('Saya ___ tidak tahu jawabannya. (auch ich)', 'pun'),
      gap('Bagaimana___, kita harus mencoba. (wie auch immer)', 'pun'),
      mc('Formelle Definition: „Rendang ___ masakan khas Minangkabau.“', 'adalah', 'ada', 'yang', 'punya'),
      mc('*Dialah yang mengambil uangnya.*', 'ER hat das Geld genommen.', 'Hat er das Geld genommen?', 'Er nimmt gern Geld.', 'Er soll das Geld nehmen.'),
    ],
  },
  {
    id: 'konnektoren',
    lang: 'id',
    level: 'B2',
    title: 'Textkonnektoren',
    summary: 'sehingga, sedangkan, padahal, bahkan, namun, oleh karena itu, selain itu.',
    body: `
| Konnektor | Funktion | |
|---|---|---|
| **sehingga** | Folge (sodass) | *Hujan deras **sehingga** jalan banjir.* |
| **akibatnya** | infolgedessen | |
| **oleh karena itu / maka** | deshalb | |
| **sedangkan** | Kontrast (während) | *A suka X, **sedangkan** B suka Y.* |
| **padahal** | unerwarteter Kontrast (dabei) | *Dia tidak lulus, **padahal** rajin.* |
| **namun** | jedoch (satzeinleitend) | |
| **bahkan** | sogar | |
| **selain itu** | außerdem | |
| **lagipula** | außerdem (Argument) | |
| **justru** | gerade, im Gegenteil | *Itu **justru** masalahnya.* |
| **malah** | stattdessen, sogar (unerwartet) | *Disuruh diam, **malah** teriak.* |
| **misalnya / contohnya** | zum Beispiel | |
| **dengan kata lain** | mit anderen Worten | |

### padahal vs. tetapi
**padahal** drückt aus, dass die Tatsache **der Erwartung widerspricht** – oft mit leichtem Vorwurf.
`,
    examples: [
      ['Dia tidak datang, padahal sudah janji.', 'Er/Sie kam nicht, obwohl er/sie es versprochen hatte.'],
      ['Harganya murah, selain itu kualitasnya bagus.', 'Es ist günstig, außerdem ist die Qualität gut.'],
      ['Bukannya membantu, dia malah pergi.', 'Statt zu helfen, ging er/sie einfach.'],
    ],
    exercises: [
      gap('Saya bekerja keras ___ akhirnya berhasil. (sodass)', 'sehingga'),
      gap('Kakak saya tinggi, ___ saya pendek. (während – Kontrast)', 'sedangkan'),
      gap('Dia masih lapar, ___ sudah makan tiga piring. (dabei doch)', 'padahal'),
      gap('Dia tidak hanya bisa bahasa Jawa, ___ bahasa Sunda juga. (sogar)', 'bahkan'),
      mc('*Itu justru masalahnya.*', 'Genau das ist das Problem.', 'Das ist kein Problem.', 'Das Problem ist gerecht.', 'Das war früher ein Problem.'),
    ],
  },
  {
    id: 'topik',
    lang: 'id',
    level: 'B2',
    title: 'Topikalisierung & Fokus',
    summary: 'Thema-Rhema-Struktur, yang-Spaltsätze, -nya als Rückverweis.',
    body: `
Indonesisch ist **themenbetont**: Was bekannt ist, kommt nach vorn.

### Thema + Kommentar
> *Rumah itu, atap**nya** bocor.* – Das Haus – sein Dach ist undicht.
> *Kalau soal makanan, Padang juaranya.* – Was Essen angeht, ist Padang der Champion.

### Spaltsätze mit yang („Es ist X, der …“)
> ***Yang** saya cari **adalah** kunci.* – Was ich suche, ist der Schlüssel.
> *Saya**lah yang** salah.* – Ich bin derjenige, der schuld ist.
> *Bukan dia **yang** datang, tapi adiknya.* – Nicht er kam, sondern sein Bruder.

### Passiv als Fokus-Strategie
Statt *Polisi menangkap pencuri itu* sagt man lieber *Pencuri itu ditangkap polisi*, wenn der Dieb das Thema ist.

### Prädikat vorn (Betonung, gesprochen)
> *Bagus sekali **rumahmu**!* – Wirklich schön, dein Haus!
> *Sudah berangkat **dia**.* – Er ist schon los.
`,
    examples: [
      ['Yang penting kita sehat.', 'Hauptsache, wir sind gesund.'],
      ['Bahasa Indonesia, tata bahasanya tidak sulit.', 'Indonesisch – die Grammatik ist nicht schwer.'],
      ['Mahal sekali harganya!', 'Wahnsinnig teuer, der Preis!'],
    ],
    exercises: [
      ord('Yang saya butuhkan adalah waktu', 'Was ich brauche, ist Zeit.'),
      gap('___ penting kamu selamat. (Hauptsache)', 'yang'),
      mc('„Nicht ich, sondern er hat es kaputt gemacht.“', 'Bukan saya yang merusaknya, tapi dia.', 'Tidak saya yang merusaknya, tapi dia.', 'Bukan saya merusak dia.', 'Saya bukan yang dia rusak.'),
      mc('*Hotel itu, kamarnya kecil-kecil.*', 'In dem Hotel sind die Zimmer klein.', 'Das Hotel hat kein Zimmer.', 'Das Hotel ist kleiner als die Zimmer.', 'Die kleinen Zimmer wurden ins Hotel gebracht.'),
    ],
  },
  {
    id: 'indirekt',
    lang: 'id',
    level: 'B2',
    title: 'Indirekte Rede & Verben des Sagens',
    summary: 'bahwa, katanya, konon, menurut; bilang, mengatakan, menyatakan.',
    body: `
### bahwa = dass
> *Dia **mengatakan bahwa** dia sakit.* – Er/Sie sagte, dass er/sie krank sei.

Keine Zeitverschiebung, kein Konjunktiv! *bahwa* fällt im Gesprochenen oft weg.

### Verben des Sagens (Register)
| | |
|---|---|
| **bilang** | sagen (umg.) |
| **kata** / **katanya** | sagt(e) er / angeblich |
| **mengatakan** | sagen (neutral) |
| **berkata** | sagen (mit direkter Rede) |
| **menyatakan** | erklären (offiziell) |
| **mengungkapkan** | zum Ausdruck bringen |
| **menyebutkan** | erwähnen |
| **menjelaskan** | erklären |
| **menegaskan** | betonen |

### Hörensagen
- **katanya** – angeblich, hab gehört: *Katanya dia mau pindah.*
- **konon** (literarisch) – es heißt
- **menurut** X – laut X

### Indirekte Fragen
> *Dia bertanya **apakah** saya sudah makan.* – … ob ich schon gegessen habe.
> *Saya tidak tahu **di mana** dia tinggal.*
`,
    examples: [
      ['Menteri menyatakan bahwa harga BBM tidak akan naik.', 'Der Minister erklärte, dass der Benzinpreis nicht steigen werde.'],
      ['Katanya restoran itu enak.', 'Angeblich ist das Restaurant gut.'],
      ['Dia bertanya kapan saya pulang.', 'Er/Sie fragte, wann ich nach Hause komme.'],
    ],
    exercises: [
      gap('Dia mengatakan ___ dia tidak bisa datang. (dass)', 'bahwa'),
      gap('___ besok libur. (angeblich)', 'katanya', 'konon'),
      gap('Ibu bertanya ___ saya sudah makan. (ob)', 'apakah'),
      mc('Offizielle Erklärung eines Ministeriums:', 'menyatakan', 'bilang', 'katanya', 'ngomong'),
      tr('Laut den Nachrichten regnet es morgen.', 'menurut berita besok hujan', 'menurut berita besok akan hujan', 'menurut berita, besok hujan'),
    ],
  },
];
