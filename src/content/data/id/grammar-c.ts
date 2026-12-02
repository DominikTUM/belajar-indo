import type { GrammarPoint } from '../../types.ts';
import { gap, mc } from '../../helpers.ts';

export const GRAMMAR_C: GrammarPoint[] = [
  {
    id: 'baku',
    lang: 'id',
    level: 'C1',
    title: 'Bahasa baku: Standardschriftsprache',
    summary: 'Formeller Stil, Nominalstil und typische Fehler (EYD/PUEBI).',
    body: `
Die **bahasa baku** ist Pflicht in Behörden, Wissenschaft und Medien. Merkmale:

### 1. Vollständige Affixe
Keine verkürzten Formen: *membuat* statt *bikin*, *mengatakan* statt *bilang*, *tidak* statt *nggak*.

### 2. Nominalstil
| Verbalstil | Nominalstil (baku) |
|---|---|
| *Pemerintah membangun jalan.* | ***Pembangunan** jalan dilakukan oleh pemerintah.* |
| *Kita harus memperhatikan…* | *Perlu **diperhatikan** bahwa…* / ***Perhatian** perlu diberikan pada…* |

Typische „leere“ Verben: *melakukan* (durchführen), *mengadakan* (abhalten), *memberikan* (geben), *dilakukan*, *diadakan*.

### 3. Häufige Fehler (*kesalahan berbahasa*)
| Falsch | Richtig |
|---|---|
| *Di dalam rapat itu membahas…* (kein Subjekt!) | *Rapat itu membahas…* |
| *Bagi para hadirin dimohon…* | *Para hadirin dimohon…* |
| *dirubah* | ***diubah*** (Wurzel *ubah*) |
| *merubah* | ***mengubah*** |
| *praktek, apotik, nasehat* | ***praktik, apotek, nasihat*** |
| *sekedar, ijin, resiko* | ***sekadar, izin, risiko*** |
| *disini, kemana* | ***di sini, ke mana*** |

### 4. Präpositionen als Satzanfang
Ein Satz, der mit *Di…, Dalam…, Bagi…, Untuk…* beginnt, braucht trotzdem ein **eigenes Subjekt**. Das ist der häufigste Fehler indonesischer Schreiber.
`,
    examples: [
      ['Penelitian ini dilakukan pada tahun 2024.', 'Diese Untersuchung wurde 2024 durchgeführt.'],
      ['Rapat itu membahas anggaran tahun depan.', 'Die Sitzung befasste sich mit dem Haushalt des nächsten Jahres.'],
      ['Perlu ditegaskan bahwa data ini bersifat sementara.', 'Es ist zu betonen, dass diese Daten vorläufig sind.'],
    ],
    exercises: [
      mc('Welche Form ist *baku*?', 'mengubah', 'merubah', 'merobah', 'mengrubah'),
      mc('Welche Schreibung ist korrekt?', 'risiko', 'resiko', 'risico', 'rizico'),
      mc('Welcher Satz ist grammatisch korrekt?', 'Seminar itu membahas perubahan iklim.', 'Di dalam seminar itu membahas perubahan iklim.', 'Dalam seminar itu membahas perubahan iklim.', 'Bagi seminar itu membahas perubahan iklim.'),
      gap('Rencana itu harus ___ (ubah – Passiv).', 'diubah'),
      mc('Nominalstil für *Pemerintah memperbaiki jalan.*', 'Perbaikan jalan dilakukan oleh pemerintah.', 'Jalan pemerintah diperbaiki.', 'Pemerintah adalah perbaikan jalan.', 'Memperbaiki jalan pemerintah.'),
    ],
  },
  {
    id: 'affixkombi',
    lang: 'id',
    level: 'C1',
    title: 'Komplexe Affixkombinationen',
    summary: 'ketidak-, keber-an, pemer-an, mempertanggungjawabkan.',
    body: `
Auf C1-Niveau begegnen dir **gestapelte Affixe**. Zerlege sie Schicht für Schicht:

### Negierte Abstrakta: ke-tidak-…-an
*adil* → *keadilan* (Gerechtigkeit) → **ketidakadilan** (Ungerechtigkeit)
*pasti* → **ketidakpastian** (Unsicherheit), *mampu* → **ketidakmampuan** (Unvermögen)

### ke-ber-…-an
*lanjut* → *berlanjut* → **keberlanjutan** (Nachhaltigkeit)
*hasil* → *berhasil* → **keberhasilan** (Erfolg), *ada* → *berada* → **keberadaan** (Existenz)

### peN-…-an von Komposita
*daya* → *berdaya* → *memberdayakan* → **pemberdayaan** (Empowerment)
*salah guna* → *menyalahgunakan* → **penyalahgunaan** (Missbrauch)

### Komposita mit Affixen (zusammengeschrieben!)
Bei Präfix **und** Suffix wird das Kompositum zusammengeschrieben:
- *tanggung jawab* → *bertanggung jawab* (nur Präfix: getrennt) → **mempertanggungjawabkan** (beides: zusammen)
- *kerja sama* → *bekerja sama* (getrennt) → **dikerjasamakan** (zusammen)

### Nicht-/Anti-/Inter- etc.
Gebundene Formen werden **zusammengeschrieben**: **nonformal, antikorupsi, antarbangsa, pascasarjana, prasejarah, multibahasa, subbagian**.
`,
    examples: [
      ['Ketidakpastian hukum menghambat investasi.', 'Rechtsunsicherheit hemmt Investitionen.'],
      ['Keberhasilan program ini bergantung pada partisipasi warga.', 'Der Erfolg dieses Programms hängt von der Bürgerbeteiligung ab.'],
      ['Ia harus mempertanggungjawabkan perbuatannya.', 'Er/Sie muss sich für seine/ihre Tat verantworten.'],
    ],
    exercises: [
      gap('___ sosial masih menjadi masalah. (adil – Ungerechtigkeit)', 'ketidakadilan'),
      gap('Kami bangga atas ___ tim kami. (hasil – Erfolg)', 'keberhasilan'),
      mc('Richtige Schreibung (Präfix + Suffix an *tanggung jawab*):', 'dipertanggungjawabkan', 'dipertanggung jawabkan', 'di pertanggung jawabkan', 'dipertanggung-jawabkan'),
      mc('Richtige Schreibung:', 'antarbangsa', 'antar bangsa', 'antar-bangsa', 'antara bangsa'),
      mc('*penyalahgunaan narkoba*', 'Drogenmissbrauch', 'Drogenhändler', 'Drogenverbot', 'Drogentest'),
    ],
  },
  {
    id: 'kohaesion',
    lang: 'id',
    level: 'C1',
    title: 'Kohäsion in Sachtexten',
    summary: 'adapun, terkait, sehubungan dengan, dalam hal ini, tersebut.',
    body: `
### Rückverweis
| | |
|---|---|
| **tersebut** | genannt, besagt (sehr häufig in Texten!) |
| **hal ini / hal tersebut** | dies, dieser Umstand |
| **dalam hal ini** | in diesem Fall |
| **yang bersangkutan** | der/die Betreffende |
| **masing-masing** | jeweils |
| **berikut** | folgend |

> *Kebijakan **tersebut** menuai kritik.* – Die genannte Maßnahme erntete Kritik.

### Themenwechsel & Bezug
| | |
|---|---|
| **adapun** | was … betrifft (Themeneinleitung) |
| **sehubungan dengan** | im Zusammenhang mit, bezugnehmend auf |
| **berkenaan dengan** | bezüglich |
| **terkait (dengan)** | im Zusammenhang mit |
| **mengenai** | hinsichtlich |
| **terhadap** | gegenüber, auf (… bezogen) |

### Argumentation
| | |
|---|---|
| **dengan demikian** | somit |
| **oleh sebab itu** | daher |
| **di samping itu** | daneben |
| **sebaliknya** | im Gegenteil |
| **meskipun demikian** | dennoch |
| **pada dasarnya** | grundsätzlich |
| **secara umum** | im Allgemeinen |
| **singkatnya** | kurz gesagt |

### Formeller Brief
*Dengan hormat,* … *Sehubungan dengan* … *Atas perhatian Bapak/Ibu, kami ucapkan terima kasih.* *Hormat kami,*
`,
    examples: [
      ['Sehubungan dengan hal tersebut, rapat ditunda.', 'In diesem Zusammenhang wird die Sitzung verschoben.'],
      ['Adapun biaya perjalanan ditanggung oleh panitia.', 'Was die Reisekosten betrifft, werden sie vom Komitee übernommen.'],
      ['Meskipun demikian, hasilnya cukup memuaskan.', 'Dennoch ist das Ergebnis recht zufriedenstellend.'],
    ],
    exercises: [
      gap('Masalah ___ akan dibahas dalam rapat berikutnya. (besagt, genannt)', 'tersebut'),
      gap('___ dengan surat Bapak tanggal 5 Mei, kami sampaikan… (bezugnehmend)', 'sehubungan'),
      gap('Hasilnya kurang baik. ___ demikian, kami tetap optimis. (dennoch)', 'meskipun', 'walaupun'),
      mc('Welche Grußformel eröffnet einen formellen Brief?', 'Dengan hormat,', 'Halo,', 'Apa kabar,', 'Salam kenal,'),
      mc('*Sikap pemerintah terhadap kritik*', 'Haltung der Regierung gegenüber Kritik', 'Kritik der Regierung an der Haltung', 'Die Regierung kritisiert die Haltung', 'Haltung der Kritik zur Regierung'),
    ],
  },
  {
    id: 'peribahasa',
    lang: 'id',
    level: 'C1',
    title: 'Peribahasa & Idiome',
    summary: 'Sprichwörter und bildliche Ausdrücke (ungkapan).',
    body: `
Sprichwörter (*peribahasa*) sind in Reden, Zeitungen und im Alltag beliebt.

### Peribahasa
| Peribahasa | Wörtlich | Bedeutung |
|---|---|---|
| *Air beriak tanda tak dalam.* | Plätscherndes Wasser ist nicht tief. | Wer viel redet, weiß wenig. |
| *Berakit-rakit ke hulu, berenang-renang ke tepian; bersakit-sakit dahulu, bersenang-senang kemudian.* | | Erst die Arbeit, dann das Vergnügen. |
| *Bagai katak dalam tempurung.* | wie ein Frosch unter der Kokosschale | engstirnig, beschränkter Horizont |
| *Sedikit demi sedikit, lama-lama menjadi bukit.* | Wenig um wenig wird mit der Zeit ein Hügel. | Kleinvieh macht auch Mist. |
| *Di mana bumi dipijak, di situ langit dijunjung.* | Wo man die Erde betritt, ehrt man den Himmel. | Andere Länder, andere Sitten. |
| *Nasi sudah menjadi bubur.* | Der Reis ist schon zu Brei geworden. | Es ist zu spät. Geschehen ist geschehen. |
| *Bersatu kita teguh, bercerai kita runtuh.* | Vereint stehen wir, getrennt fallen wir. | Einigkeit macht stark. |
| *Tong kosong nyaring bunyinya.* | Leere Fässer klingen laut. | Leere Fässer klingen am lautesten. |

### Ungkapan (Idiome)
| | |
|---|---|
| *buah tangan* | Mitbringsel |
| *kambing hitam* | Sündenbock |
| *panjang tangan* | diebisch |
| *besar kepala* | eingebildet |
| *makan hati* | sich grämen |
| *naik darah* | wütend werden |
| *tangan kanan* | rechte Hand (Vertrauter) |
| *jam karet* | „Gummizeit“ – Unpünktlichkeit |
`,
    examples: [
      ['Jangan jadikan dia kambing hitam.', 'Mach ihn/sie nicht zum Sündenbock.'],
      ['Maaf, acaranya molor. Biasa, jam karet.', 'Sorry, die Veranstaltung verzögert sich. Typisch, Gummizeit.'],
      ['Sudahlah, nasi sudah menjadi bubur.', 'Lass gut sein, geschehen ist geschehen.'],
    ],
    exercises: [
      mc('*kambing hitam*', 'Sündenbock', 'Pechvogel', 'schwarzes Schaf', 'Glücksbringer'),
      mc('*Nasi sudah menjadi bubur.*', 'Geschehen ist geschehen.', 'Das Essen ist fertig.', 'Viele Köche verderben den Brei.', 'Hunger ist der beste Koch.'),
      mc('*jam karet*', 'Unpünktlichkeit', 'Überstunden', 'Gummibaumplantage', 'Mittagspause'),
      mc('*besar kepala*', 'eingebildet', 'klug', 'dickköpfig', 'kopflos'),
      mc('Entsprechung für „Andere Länder, andere Sitten“:', 'Di mana bumi dipijak, di situ langit dijunjung.', 'Air beriak tanda tak dalam.', 'Tong kosong nyaring bunyinya.', 'Bagai katak dalam tempurung.'),
      gap('Sedikit demi sedikit, lama-lama menjadi ___.', 'bukit'),
    ],
  },
  {
    id: 'register',
    lang: 'id',
    level: 'C1',
    title: 'Register, Höflichkeit & Pragmatik',
    summary: 'Indirektheit, Anredeformen, Ablehnen ohne „nein“.',
    body: `
### Anredeformen nach Situation
| Situation | Anrede |
|---|---|
| Behörde, Brief | *Bapak/Ibu*, *Saudara/Saudari* (formell-neutral) |
| Vortrag | *Hadirin yang saya hormati*, *Bapak-Ibu sekalian* |
| Kollegen | *Pak/Bu + Vorname*, *Mas/Mbak* |
| Freunde | *kamu*, Name, *lo* (Jakarta) |

Den eigenen Namen statt *saya* zu benutzen (*Rina mau tanya…*) wirkt bescheiden/kindlich-vertraut.

### Indirektheit
Direktes Nein gilt als unhöflich. Typische Strategien:
- ***Belum** bisa.* – „Noch nicht möglich“ (= nein)
- ***Nanti** saya pikirkan dulu.* – „Ich denke darüber nach“ (= eher nein)
- ***Insya Allah**.* – „So Gott will“ (Zusage mit Hintertür)
- ***Agak** sulit, ya.* – „Etwas schwierig“ (= nein)
- *Saya **kurang** tahu.* – „Ich weiß nicht so genau“

### Weichmacher
*sedikit*, *agak*, *mungkin*, *kalau boleh*, *mohon maaf sebelumnya*, *nuwun sewu* (jav.)

### Höfliche Bitten (abgestuft)
1. *Tutup pintunya!* (direkt)
2. *Tolong tutup pintunya.*
3. *Bisa tolong tutup pintunya?*
4. *Kalau tidak keberatan, bisa tolong tutup pintunya?*
5. *Mohon kesediaan Bapak untuk menutup pintu.* (Brief)

### Kritik abfedern
*Mohon maaf sebelumnya, tapi menurut saya…* – Verzeihen Sie im Voraus, aber meiner Meinung nach …
`,
    examples: [
      ['Kalau tidak keberatan, boleh saya minta nomor teleponnya?', 'Wenn es Ihnen nichts ausmacht, dürfte ich Ihre Telefonnummer haben?'],
      ['Wah, kayaknya agak sulit, ya, Pak.', 'Oh, das scheint etwas schwierig zu sein, Herr …'],
      ['Mohon maaf sebelumnya, saya kurang setuju.', 'Verzeihung vorab, ich bin nicht ganz einverstanden.'],
    ],
    exercises: [
      mc('Dein Kollege sagt: *„Agak sulit, ya.“* Was meint er wahrscheinlich?', 'Nein, das geht nicht.', 'Ja, kein Problem.', 'Das ist leicht.', 'Er braucht Hilfe.'),
      mc('Höflichste Bitte:', 'Kalau tidak keberatan, bisa tolong bantu saya?', 'Bantu saya!', 'Tolong bantu.', 'Bantu dong!'),
      mc('Anrede in einer formellen Rede:', 'Hadirin yang saya hormati', 'Halo semua', 'Guys', 'Kalian semua'),
      gap('___ maaf sebelumnya, saya kurang setuju. (formell: bitte)', 'mohon'),
      mc('Neutral-formelle Anrede in Formularen und Briefen:', 'Saudara', 'Lo', 'Kamu', 'Dik'),
    ],
  },
  {
    id: 'lehnwort',
    lang: 'id',
    level: 'C1',
    title: 'Lehnwörter & produktive Wortbildung',
    summary: 'Sanskrit, Arabisch, Niederländisch; -isasi, -wan/-wati, -isme, -is.',
    body: `
### Herkunft des Wortschatzes
| Quelle | Beispiele |
|---|---|
| **Sanskrit** | *bahasa, agama, negara, raja, warna, bumi, suami, istri, guru, dewa* |
| **Arabisch** | *kabar, waktu, hakim, ilmu, kursi, selamat, musyawarah, adil, hak* |
| **Niederländisch** | *kantor (kantoor), handuk (handdoek), polisi, kulkas (koelkast), wortel, bioskop, kamar (kamer)* |
| **Portugiesisch** | *sepatu, meja, jendela, gereja, keju, bendera, Minggu* |
| **Chinesisch (Hokkien)** | *mi, bakso, teh, loteng, cawan* |
| **Englisch** | *komputer, efektif, investasi, globalisasi* |
| **Javanisch** | *ojek, sesepuh, wedang, ngawur, ganteng* |

### Produktive Suffixe (Lehnmorphologie)
| Suffix | Bedeutung | Beispiel |
|---|---|---|
| **-isasi** | -isierung | *modernisasi, globalisasi* |
| **-isme** | -ismus | *nasionalisme, terorisme* |
| **-is** | -istisch / -ist | *praktis, ekonomis, sosialis* |
| **-wan / -wati** | Person (m/w) | *wartawan* (Journalist), *karyawan/karyawati*, *ilmuwan* (Wissenschaftler), *seniman* |
| **-tas** | -tät | *kualitas, universitas* |
| **-if** | -iv | *efektif, kreatif* |
| **-al** | -al | *nasional, formal* |

### Lehnwortanpassung
Englisch *-tion* → **-si**: *informasi*; *-ty* → **-tas**: *kualitas*; *-ic/-ical* → **-ik/-is**: *politik/politis*; *-ive* → **-if**.
`,
    examples: [
      ['Para wartawan menunggu di luar.', 'Die Journalisten warten draußen.'],
      ['Modernisasi pertanian sangat penting.', 'Die Modernisierung der Landwirtschaft ist sehr wichtig.'],
      ['Kata „kantor“ berasal dari bahasa Belanda.', 'Das Wort „kantor“ stammt aus dem Niederländischen.'],
    ],
    exercises: [
      mc('Aus welcher Sprache stammt *sepatu*?', 'Portugiesisch', 'Niederländisch', 'Arabisch', 'Sanskrit'),
      mc('Aus welcher Sprache stammt *handuk*?', 'Niederländisch', 'Portugiesisch', 'Chinesisch', 'Englisch'),
      gap('Organization → ___', 'organisasi'),
      gap('Quality → ___', 'kualitas'),
      mc('*ilmuwan*', 'Wissenschaftler(in)', 'Wissenschaft', 'wissenschaftlich', 'Wissensdurst'),
      mc('Weibliche Form von *karyawan* (Angestellter):', 'karyawati', 'karyawanita', 'perkaryawan', 'karyawin'),
    ],
  },
];
