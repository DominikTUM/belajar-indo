import type { GrammarPoint } from '../../types.ts';
import { gap, mc } from '../../helpers.ts';

export const GRAMMAR_C2: GrammarPoint[] = [
  {
    id: 'c2-hukum',
    lang: 'id',
    level: 'C2',
    title: 'Rechts- und Amtssprache',
    summary: 'Aufbau von Gesetzen und Bescheiden, feste Formeln, Lesestrategien.',
    body: `
Indonesische Gesetze (*undang-undang*), Verordnungen (*peraturan*) und Bescheide (*surat keputusan*) folgen einem festen Aufbau.

### Aufbau eines Rechtstexts
| Teil | Formel | Funktion |
|---|---|---|
| Kopf | ***Dengan Rahmat Tuhan Yang Maha Esa*** | Eingangsformel |
| Erwägungen | ***Menimbang:*** a. bahwa …; b. bahwa … | Begründung (soziologisch, philosophisch) |
| Rechtsgrundlagen | ***Mengingat:*** 1. Pasal …; 2. Undang-Undang Nomor … | bezieht sich auf höherrangiges Recht |
| Beschluss | ***Memutuskan: Menetapkan:*** … | eigentlicher Regelungsteil |
| Gliederung | *Bab* (Kapitel) → *Bagian* → *Pasal* (Artikel) → *ayat* (Absatz) → *huruf* (Buchstabe) | |

### Typische Formeln
- ***sebagaimana dimaksud dalam*** Pasal 3 ayat (1) – wie in Art. 3 Abs. 1 bezeichnet
- ***yang selanjutnya disebut*** … – im Folgenden … genannt
- ***dengan ini*** – hiermit; ***tersebut di atas*** – oben genannt
- ***dipidana dengan pidana penjara paling lama*** … – wird mit Freiheitsstrafe bis zu … bestraft
- ***kecuali ditentukan lain*** – sofern nicht anders bestimmt
- ***berlaku sejak tanggal diundangkan*** – tritt mit der Verkündung in Kraft

### Sprachliche Merkmale
- **Passiv und Nominalstil** dominieren: *pengenaan sanksi*, *pelaksanaan ketentuan*
- **„bahwa“-Kaskaden**: In den Erwägungen beginnt jede Teilbegründung mit *bahwa*.
- **Lange Attributketten mit yang**: *setiap orang yang dengan sengaja dan tanpa hak …*
- **Modalität**: *wajib* (Pflicht), *dapat* (kann/darf), *dilarang* (verboten), *berhak* (berechtigt)

**Lesestrategie:** Zuerst den Hauptsatz finden (Subjekt + *dipidana / wajib / dapat*), dann die *yang*-Ketten auflösen.
`,
    examples: [
      ['Setiap orang yang dengan sengaja menyebarkan berita bohong dipidana dengan pidana penjara paling lama enam tahun.', 'Wer vorsätzlich Falschmeldungen verbreitet, wird mit Freiheitsstrafe bis zu sechs Jahren bestraft.'],
      ['Peraturan ini mulai berlaku pada tanggal diundangkan.', 'Diese Verordnung tritt am Tag ihrer Verkündung in Kraft.'],
      ['Ketentuan sebagaimana dimaksud pada ayat (1) diatur lebih lanjut dengan Peraturan Pemerintah.', 'Das Nähere zu Abs. 1 regelt eine Regierungsverordnung.'],
    ],
    exercises: [
      mc('Mit welcher Formel beginnt der Begründungsteil eines Gesetzes?', 'Menimbang', 'Mengingat', 'Memutuskan', 'Menetapkan'),
      mc('*Mengingat* leitet ein …', 'die Rechtsgrundlagen', 'die Strafbestimmungen', 'die Unterschriften', 'die Begriffsdefinitionen'),
      gap('Ketentuan sebagaimana ___ dalam Pasal 2 … (bezeichnet)', 'dimaksud'),
      mc('*dipidana dengan pidana penjara paling lama lima tahun*', 'wird mit Freiheitsstrafe bis zu fünf Jahren bestraft', 'muss mindestens fünf Jahre ins Gefängnis', 'wurde vor fünf Jahren verurteilt', 'darf fünf Jahre nicht verurteilt werden'),
      mc('Welches Modalwort bezeichnet eine Pflicht im Gesetzestext?', 'wajib', 'dapat', 'berhak', 'boleh'),
      gap('Yang ___ disebut „Pemerintah Daerah“ … (im Folgenden)', 'selanjutnya'),
    ],
  },
  {
    id: 'c2-klassisch',
    lang: 'id',
    level: 'C2',
    title: 'Klassisches Malaiisch & Literatursprache',
    summary: 'Erzählformeln, archaische Wörter und Satzbau der Hikayat-Tradition.',
    body: `
Die moderne Bahasa Indonesia stammt vom **Malaiischen** ab. Ältere Literatur (*Hikayat*, *Syair*) und bewusst archaisierender Stil verwenden Formen, die im Alltag kaum vorkommen. Moderne Autoren zitieren sie gern für Ironie oder Pathos.

### Erzählformeln
| Formel | Bedeutung |
|---|---|
| ***Alkisah*** / ***Sebermula*** | Es war einmal / Zu Beginn |
| ***Syahdan*** / ***Hatta*** / ***Arkian*** | Sodann, darauf (Episodenwechsel) |
| ***Maka*** | und so (Satzanfang, sehr häufig) |
| ***Sebermula*** … ***tersebutlah*** | Man erzählt von … |

### Archaische Wörter
- ***nan*** = *yang*: *Ranah Minang nan indah*
- ***jua*** = *juga / pun*: *akhirnya datang jua*
- ***nian*** = *sekali*: *elok nian*
- ***sahaya*** (ich, demütig), ***beta*** (ich, Herrscher), ***patik*** (ich, Untertan zum König)
- ***titah*** (Befehl des Königs), ***sembah*** (ehrerbietige Rede an den König), ***murka*** (Zorn)

### Satzbau
- **Prädikat vorn + -lah**: *Maka **berangkatlah** baginda.* – Und so brach Seine Majestät auf.
- **Passiv mit oleh**: *Maka dititahkan **oleh** baginda …*
- **-nya als „derjenige“**: *Adapun raja itu, **namanya** Sultan Mahmud.*

### -lah-Inversion in moderner Literatur
*Datanglah ia dengan tergesa-gesa.* – Da kam er eilig. Das wirkt erzählerisch und feierlich.
`,
    examples: [
      ['Alkisah, hiduplah seorang raja yang adil di negeri Melaka.', 'Es war einmal ein gerechter König im Land Melaka.'],
      ['Maka murkalah baginda mendengar sembah itu.', 'Da geriet Seine Majestät beim Hören dieser Rede in Zorn.'],
      ['Elok nian negeri nan permai ini.', 'Wahrlich schön ist dieses liebliche Land.'],
    ],
    exercises: [
      mc('Moderne Entsprechung von *nan*:', 'yang', 'dan', 'juga', 'sangat'),
      mc('Moderne Entsprechung von *nian* in *elok nian*:', 'sekali', 'juga', 'yang', 'belum'),
      mc('Wer benutzt *beta* als „ich“ in klassischen Texten?', 'der Herrscher', 'ein Kind', 'ein Bettler', 'ein Fremder'),
      gap('Maka ___ baginda ke istana. (Prädikat vorn: „und so kehrte zurück“ – pulang + -lah)', 'pulanglah'),
      mc('*Alkisah* leitet ein …', 'eine Erzählung („es war einmal“)', 'einen Gesetzestext', 'eine Frage', 'einen Brief'),
      mc('*Syahdan* markiert …', 'einen Episodenwechsel („sodann“)', 'eine Verneinung', 'ein Zitat', 'das Ende der Geschichte'),
    ],
  },
  {
    id: 'c2-pantun',
    lang: 'id',
    level: 'C2',
    title: 'Pantun, Syair & Gurindam',
    summary: 'Gedichtformen: Aufbau, Reimschema und Gebrauch in Reden.',
    body: `
Gedichtformen gehören in Indonesien zum Alltag: Hochzeitsreden, Moderationen, sogar politische Reden beginnen oder enden mit einem **Pantun**.

### Pantun
- **4 Zeilen**, je 8–12 Silben, Reimschema **a-b-a-b**
- Zeile 1–2: ***sampiran***, ein Naturbild ohne direkten Bezug zum Inhalt, das den Klang vorbereitet
- Zeile 3–4: ***isi***, die eigentliche Botschaft

> *Dari mana punai melayang,* (a)
> *dari sawah turun ke kali.* (b)
> *Dari mana datangnya sayang,* (a)
> *dari mata turun ke hati.* (b)

„Woher kommt die Liebe? Von den Augen steigt sie ins Herz hinab.“

**Karmina** (*pantun kilat*): zwei Zeilen, a-a. Beispiel: *Gendang gendut tali kecapi, kenyang perut senanglah hati.*

### Syair
- 4 Zeilen, Reim **a-a-a-a**
- alle Zeilen tragen Inhalt, kein Sampiran; oft erzählend und mehrstrophig

### Gurindam
- 2 Zeilen, Reim **a-a**: Bedingung → Folge, als Lebensweisheit
- klassisch: *Gurindam Dua Belas* (Raja Ali Haji, 1847)

> *Barang siapa tiada memegang agama,*
> *sekali-kali tiada boleh dibilangkan nama.*

### Pantun in Reden (modern)
Eröffnung: *Pergi ke pasar membeli tomat, / jangan lupa membeli roti. / Selamat pagi dan salam hormat, / mari kita mulai acara ini.*
`,
    examples: [
      ['Buah cempedak di luar pagar, / ambil galah tolong jolokkan. / Saya budak baru belajar, / kalau salah tolong tunjukkan.', 'Klassischer Bescheidenheits-Pantun: Ich lerne noch – korrigiert mich, wenn ich mich irre.'],
      ['Gendang gendut tali kecapi, kenyang perut senanglah hati.', 'Karmina: Ist der Bauch voll, ist das Herz froh.'],
    ],
    exercises: [
      mc('Reimschema eines Pantun:', 'a-b-a-b', 'a-a-a-a', 'a-a-b-b', 'a-b-b-a'),
      mc('Die ersten beiden Zeilen eines Pantun heißen …', 'sampiran', 'isi', 'bait', 'rima'),
      mc('Reimschema eines Syair:', 'a-a-a-a', 'a-b-a-b', 'a-a', 'a-b-c-d'),
      mc('Ein zweizeiliger Lehrspruch (Bedingung → Folge) ist ein …', 'gurindam', 'pantun', 'syair', 'hikayat'),
      gap('Dari mana datangnya sayang, dari mata turun ke ___.', 'hati'),
      mc('Wozu dient ein Pantun am Anfang einer Rede typischerweise?', 'zur höflichen, kunstvollen Eröffnung', 'zur Abstimmung', 'zur Begrüßung nur von Kindern', 'als juristische Formel'),
    ],
  },
  {
    id: 'c2-stilistik',
    lang: 'id',
    level: 'C2',
    title: 'Stilistik: Majas & rhetorische Mittel',
    summary: 'Metapher, Personifikation, Hyperbel, Litotes, Ironie und Parallelismus.',
    body: `
Indonesische Rhetorik (Reden, Leitartikel, Lieder) arbeitet viel mit **majas** (Stilfiguren).

| Majas | Bedeutung | Beispiel |
|---|---|---|
| **metafora** | Metapher | *Dia **bunga desa**.* (die Schönste im Dorf) |
| **personifikasi** | Vermenschlichung | *Angin **berbisik** di telingaku.* |
| **hiperbola** | Übertreibung | *Suaranya **membelah langit**.* |
| **litotes** | Untertreibung, Bescheidenheit | *Mampirlah ke **gubuk** kami.* (= unser Haus) |
| **ironi** | Ironie | *Rajin sekali, jam sepuluh baru bangun.* |
| **sarkasme** | beißender Spott | *Otakmu di mana?* |
| **eufemisme** | Beschönigung | *tunawisma* statt *gelandangan*; *meninggal dunia* statt *mati* |
| **repetisi / anafora** | Wiederholung | ***Kita** bangun negeri, **kita** jaga persatuan, **kita** …* |
| **paralelisme** | parallele Struktur | *dari rakyat, oleh rakyat, untuk rakyat* |
| **pleonasme** | Doppelung (oft Fehler!) | *naik ke atas*, *mundur ke belakang* |

### Euphemismen in Behörden- und Mediensprache
*tunanetra* (blind), *tunarungu* (gehörlos), *tunakarya* (arbeitslos), *penyesuaian harga* (Preiserhöhung), *diamankan* (festgenommen), *prasejahtera* (arm)

### Litotes als Höflichkeit
Javanisch geprägte Bescheidenheit: *Ini cuma **ala kadarnya**.* (Es ist nur etwas Einfaches.) So spricht man über eigenes Essen, Haus oder Können.

### Pleonasmus vermeiden (bahasa baku)
❌ *para hadirin sekalian* → ✅ *hadirin* oder *para hadirin*; ❌ *sangat cantik sekali* → ✅ *sangat cantik* / *cantik sekali*
`,
    examples: [
      ['Harga BBM mengalami penyesuaian mulai besok.', 'Ab morgen werden die Treibstoffpreise „angepasst“ (= erhöht).'],
      ['Silakan mampir ke gubuk kami.', 'Kommen Sie doch in unserer „Hütte“ vorbei (bescheiden für: unser Haus).'],
      ['Ombak berkejaran menuju pantai.', 'Die Wellen jagen einander zum Strand (Personifikation).'],
    ],
    exercises: [
      mc('*Silakan mampir ke gubuk kami.* – Welches Stilmittel?', 'litotes', 'hiperbola', 'ironi', 'personifikasi'),
      mc('*penyesuaian harga* ist meist ein Euphemismus für …', 'Preiserhöhung', 'Preissenkung', 'Preisvergleich', 'Preisausschreiben'),
      mc('Welche Formulierung ist ein Pleonasmus?', 'naik ke atas', 'naik kereta', 'naik gaji', 'naik daun'),
      mc('*Suaranya membelah langit.*', 'hiperbola', 'litotes', 'eufemisme', 'paralelisme'),
      gap('*tuna___* bedeutet „blind“ (Euphemismus).', 'netra'),
      mc('Korrekte bahasa baku:', 'Hadirin yang saya hormati', 'Para hadirin sekalian yang saya hormati', 'Para hadirin-hadirin', 'Hadirin-hadirin sekalian'),
    ],
  },
  {
    id: 'c2-pragmatik',
    lang: 'id',
    level: 'C2',
    title: 'Diskurspartikeln fein abgestuft',
    summary: 'kok, sih, deh, dong, kan, lho, toh, kali, nih/tuh – Nuancen und Wirkung.',
    body: `
Auf C2-Niveau geht es um die **Wirkung**: Dieselbe Bitte klingt mit *dong*, *deh* oder *ya* jeweils anders.

| Partikel | Grundfunktion | Beispiel | Wirkung |
|---|---|---|---|
| **kok** | Erstaunen, Widerspruch zur Erwartung | *Kok belum siap?* | „Wieso denn noch nicht?“ – leicht vorwurfsvoll |
| **sih** | weicht Fragen auf; „eigentlich“ | *Kamu kerja di mana, sih?* | neugierig, weich |
| | Kontrast (Aussage) | *Bagus sih, tapi mahal.* | „schön schon, aber …“ |
| **deh** | Überreden, Zustimmung einräumen | *Coba deh!* / *Ya udah deh.* | ermunternd bzw. „na gut“ |
| **dong** | Nachdruck, Selbstverständlichkeit | *Iya dong!* / *Bantuin dong!* | „aber klar!“ / drängend |
| **kan** | geteiltes Wissen | *Kan sudah kubilang.* | „hab ich doch gesagt“ |
| **lho / loh** | Aufmerksamkeit, Hinweis | *Enak lho!* | „echt!“, „übrigens!“ |
| **toh** | Einräumung, „ja doch“ (jav.) | *Toh dia juga salah.* | „er ist ja auch schuld“ |
| **kali** | Vermutung | *Dia lupa kali.* | „wohl, vermutlich“ |
| **nih / tuh** | Zeigen: hier / da | *Nih, buat kamu.* | lebendig, nah/fern |
| **ah** | Abwehr | *Ah, nggak juga.* | „ach was“ |
| **yuk** | Einladung | *Makan yuk!* | „komm, lass uns …“ |

### Kombinationen
*Coba aja **deh**.* (Probier's halt einfach mal.) · *Ya **kan**?* (Oder etwa nicht?) · *Jangan gitu **dong**!* (Jetzt hör aber auf!)

### Register
Diese Partikeln gehören zur **gesprochenen und informellen** Sprache. In *bahasa baku* entfallen sie fast vollständig; *-lah*, *-kah* und *pun* übernehmen Teile ihrer Funktion.
`,
    examples: [
      ['Bagus sih, tapi kemahalan.', 'Schön ist es ja, aber zu teuer.'],
      ['Kok kamu nggak bilang dari awal?', 'Wieso hast du das nicht gleich gesagt?'],
      ['Ya udah deh, aku ikut.', 'Na gut, dann komme ich mit.'],
    ],
    exercises: [
      mc('*Coba ___, enak kok!* – ermunternd überreden:', 'deh', 'kok', 'kali', 'toh'),
      mc('*Dia lupa ___.* – Vermutung („wohl“):', 'kali', 'dong', 'deh', 'yuk'),
      mc('*Bagus ___, tapi mahal.* – „schon …, aber“:', 'sih', 'dong', 'yuk', 'nih'),
      mc('*___ belum selesai? Katanya tadi sudah.* – Erstaunen/Vorwurf:', 'Kok', 'Deh', 'Yuk', 'Kali'),
      mc('*Kan sudah kubilang.* bedeutet:', 'Hab ich doch gesagt.', 'Ich werde es sagen.', 'Sag es mir.', 'Ich habe nichts gesagt.'),
      mc('Einladung „Komm, lass uns essen!“ (umgangssprachlich):', 'Makan yuk!', 'Makan kok!', 'Makan kali!', 'Makan sih!'),
    ],
  },
  {
    id: 'c2-campur-kode',
    lang: 'id',
    level: 'C2',
    title: 'Code-Switching, Akronyme & Sprachpolitik',
    summary: 'Bahasa Jaksel, Abkürzungskultur, Sprachnormierung durch Badan Bahasa.',
    body: `
### Campur kode / alih kode
In Jakarta Süd („**Bahasa Jaksel**“) mischen junge Leute Indonesisch und Englisch:
> *Which is, gue **literally** nggak **expect** dia bakal **come**.*

Typische Marker: *which is*, *literally*, *basically*, *prefer*, *even*, *so far*. Viele empfinden das als Prestigesignal, andere spotten darüber. In formellen Texten gilt es als Fehler.

### Akronyme und Abkürzungen (*akronim*, *singkatan*)
Indonesisch bildet sehr produktiv **Silbenakronyme**:
| Akronym | Langform | Bedeutung |
|---|---|---|
| *pemilu* | pemilihan umum | allgemeine Wahl |
| *puskesmas* | pusat kesehatan masyarakat | Gesundheitszentrum |
| *ormas* | organisasi kemasyarakatan | Massenorganisation |
| *Kemendikbud* | Kementerian Pendidikan dan Kebudayaan | Bildungsministerium |
| *tilang* | bukti pelanggaran | Strafzettel |
| *curhat* | curahan hati | Herz ausschütten |
| *jayus* / *baper* / *mager* | Slang-Akronyme | (siehe Wortschatz C2) |

Schreibung: Akronyme aus Namen werden als **Eigennamen** großgeschrieben (*Kemendikbud*). Gattungsakronyme schreibt man **klein** (*pemilu*). Reine Buchstabenabkürzungen stehen in Großbuchstaben: *DPR*, *KPK*, *TNI*.

### Sprachpolitik
- **Badan Bahasa** (Badan Pengembangan dan Pembinaan Bahasa) normiert die Sprache: **KBBI** (Wörterbuch) und **EYD** (Rechtschreibung, aktuelle Fassung EYD V).
- Für Fremdwörter gibt es empfohlene Ersatzwörter (*padanan*): *daring* (online), *luring* (offline), *unduh* (download), *unggah* (upload), *gawai* (Gadget), *tagar* (Hashtag), *pranala* (Link), *swafoto* (Selfie), *warganet* (Netizen).
- Gesetz Nr. 24/2009 schreibt Indonesisch u. a. für öffentliche Schilder und Verträge vor.
`,
    examples: [
      ['Rapat diadakan secara daring melalui tautan berikut.', 'Die Sitzung findet online über folgenden Link statt.'],
      ['Silakan unggah dokumen dalam format PDF.', 'Bitte laden Sie das Dokument im PDF-Format hoch.'],
      ['Ketua KPK memberikan keterangan kepada wartawan.', 'Der Vorsitzende der Antikorruptionsbehörde gab den Journalisten Auskunft.'],
    ],
    exercises: [
      mc('Indonesisches Ersatzwort für „online“:', 'daring', 'luring', 'gawai', 'unduh'),
      mc('Indonesisches Ersatzwort für „Selfie“:', 'swafoto', 'tagar', 'pranala', 'swadaya'),
      gap('„Download“ heißt laut Badan Bahasa ___.', 'unduh', 'mengunduh'),
      mc('Wofür steht *puskesmas*?', 'pusat kesehatan masyarakat', 'pusat keamanan masyarakat', 'pusat kesenian masyarakat', 'puskesmas ist kein Akronym'),
      mc('Welche Schreibung ist nach EYD korrekt?', 'pemilu', 'Pemilu (immer groß)', 'PEMILU', 'pe-milu'),
      mc('*Which is, gue literally capek banget.* ist ein Beispiel für …', 'campur kode (Code-Mixing)', 'bahasa baku', 'pantun', 'krama inggil'),
    ],
  },
];
