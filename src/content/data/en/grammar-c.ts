import type { GrammarEn } from '../../types.ts';

// English text for ../id/grammar-c.ts, keyed by lesson id.
export const GRAMMAR_C_EN: Record<string, GrammarEn> = {
  baku: {
    title: 'Bahasa baku: the standard written language',
    summary: 'Formal style, nominal style and typical mistakes (EYD/PUEBI).',
    body: `
The **bahasa baku** is required in government offices, academia and the media. Features:

### 1. Full affixes
No shortened forms: *membuat* instead of *bikin*, *mengatakan* instead of *bilang*, *tidak* instead of *nggak*.

### 2. Nominal style
| Verbal style | Nominal style (baku) |
|---|---|
| *Pemerintah membangun jalan.* | ***Pembangunan** jalan dilakukan oleh pemerintah.* |
| *Kita harus memperhatikan…* | *Perlu **diperhatikan** bahwa…* / ***Perhatian** perlu diberikan pada…* |

Typical "empty" verbs: *melakukan* (to carry out), *mengadakan* (to hold), *memberikan* (to give), *dilakukan*, *diadakan*.

### 3. Common mistakes (*kesalahan berbahasa*)
| Wrong | Correct |
|---|---|
| *Di dalam rapat itu membahas…* (no subject!) | *Rapat itu membahas…* |
| *Bagi para hadirin dimohon…* | *Para hadirin dimohon…* |
| *dirubah* | ***diubah*** (root *ubah*) |
| *merubah* | ***mengubah*** |
| *praktek, apotik, nasehat* | ***praktik, apotek, nasihat*** |
| *sekedar, ijin, resiko* | ***sekadar, izin, risiko*** |
| *disini, kemana* | ***di sini, ke mana*** |

### 4. Prepositions at the start of a sentence
A sentence beginning with *Di…, Dalam…, Bagi…, Untuk…* still needs its **own subject**. This is the most frequent mistake of Indonesian writers.
`,
    examples: ['This study was carried out in 2024.', 'The meeting discussed next year\'s budget.', 'It must be stressed that this data is provisional.'],
    ex: [
      'Which form is *baku*?',
      'Which spelling is correct?',
      'Which sentence is grammatically correct?',
      'Rencana itu harus ___ (ubah – passive).',
      'Nominal style for *Pemerintah memperbaiki jalan.*',
    ],
  },
  affixkombi: {
    title: 'Complex affix combinations',
    summary: 'ketidak-, keber-an, pemer-an, mempertanggungjawabkan.',
    body: `
At C1 level you meet **stacked affixes**. Take them apart layer by layer:

### Negated abstractions: ke-tidak-…-an
*adil* → *keadilan* (justice) → **ketidakadilan** (injustice)
*pasti* → **ketidakpastian** (uncertainty), *mampu* → **ketidakmampuan** (inability)

### ke-ber-…-an
*lanjut* → *berlanjut* → **keberlanjutan** (sustainability)
*hasil* → *berhasil* → **keberhasilan** (success), *ada* → *berada* → **keberadaan** (existence)

### peN-…-an from compounds
*daya* → *berdaya* → *memberdayakan* → **pemberdayaan** (empowerment)
*salah guna* → *menyalahgunakan* → **penyalahgunaan** (abuse)

### Compounds with affixes (written together!)
With a prefix **and** a suffix the compound is written together:
- *tanggung jawab* → *bertanggung jawab* (prefix only: separate) → **mempertanggungjawabkan** (both: together)
- *kerja sama* → *bekerja sama* (separate) → **dikerjasamakan** (together)

### Non-/anti-/inter- etc.
Bound forms are **written together**: **nonformal, antikorupsi, antarbangsa, pascasarjana, prasejarah, multibahasa, subbagian**.
`,
    examples: ['Legal uncertainty hinders investment.', "The success of this programme depends on citizens' participation.", 'He/She must answer for his/her actions.'],
    ex: [
      '___ sosial masih menjadi masalah. (adil – injustice)',
      'Kami bangga atas ___ tim kami. (hasil – success)',
      'Correct spelling (prefix + suffix on *tanggung jawab*):',
      'Correct spelling:',
      ['*penyalahgunaan narkoba*', 'drug abuse', 'drug dealer', 'drug ban', 'drug test'],
    ],
  },
  kohaesion: {
    title: 'Cohesion in factual texts',
    summary: 'adapun, terkait, sehubungan dengan, dalam hal ini, tersebut.',
    body: `
### Back-reference
| | |
|---|---|
| **tersebut** | the said, aforementioned (very common in texts!) |
| **hal ini / hal tersebut** | this, this circumstance |
| **dalam hal ini** | in this case |
| **yang bersangkutan** | the person concerned |
| **masing-masing** | each, respectively |
| **berikut** | following |

> *Kebijakan **tersebut** menuai kritik.* – The aforementioned policy drew criticism.

### Change of topic & reference
| | |
|---|---|
| **adapun** | as for … (topic introduction) |
| **sehubungan dengan** | in connection with, with reference to |
| **berkenaan dengan** | regarding |
| **terkait (dengan)** | related to |
| **mengenai** | concerning |
| **terhadap** | towards, with regard to |

### Argumentation
| | |
|---|---|
| **dengan demikian** | thus |
| **oleh sebab itu** | therefore |
| **di samping itu** | in addition |
| **sebaliknya** | on the contrary |
| **meskipun demikian** | nevertheless |
| **pada dasarnya** | basically |
| **secara umum** | in general |
| **singkatnya** | in short |

### Formal letter
*Dengan hormat,* … *Sehubungan dengan* … *Atas perhatian Bapak/Ibu, kami ucapkan terima kasih.* *Hormat kami,*
`,
    examples: ['In this connection, the meeting is postponed.', 'As for the travel costs, they are covered by the committee.', 'Nevertheless, the result is quite satisfactory.'],
    ex: [
      'Masalah ___ akan dibahas dalam rapat berikutnya. (the said)',
      '___ dengan surat Bapak tanggal 5 Mei, kami sampaikan… (with reference to)',
      'Hasilnya kurang baik. ___ demikian, kami tetap optimis. (nevertheless)',
      'Which greeting opens a formal letter?',
      ['*Sikap pemerintah terhadap kritik*', "the government's attitude towards criticism", "the government's criticism of the attitude", 'the government criticises the attitude', "the criticism's attitude to the government"],
    ],
  },
  peribahasa: {
    title: 'Proverbs & idioms',
    summary: 'Proverbs and figurative expressions (ungkapan).',
    body: `
Proverbs (*peribahasa*) are popular in speeches, newspapers and everyday speech.

### Peribahasa
| Peribahasa | Literally | Meaning |
|---|---|---|
| *Air beriak tanda tak dalam.* | Rippling water is not deep. | Those who talk a lot know little. |
| *Berakit-rakit ke hulu, berenang-renang ke tepian; bersakit-sakit dahulu, bersenang-senang kemudian.* | | Work first, play later. |
| *Bagai katak dalam tempurung.* | like a frog under a coconut shell | narrow-minded, limited horizon |
| *Sedikit demi sedikit, lama-lama menjadi bukit.* | Little by little, in time it becomes a hill. | Every little bit helps. |
| *Di mana bumi dipijak, di situ langit dijunjung.* | Where you tread the earth, there you uphold the sky. | When in Rome, do as the Romans do. |
| *Nasi sudah menjadi bubur.* | The rice has already become porridge. | It is too late. What's done is done. |
| *Bersatu kita teguh, bercerai kita runtuh.* | United we stand, divided we fall. | Strength in unity. |
| *Tong kosong nyaring bunyinya.* | Empty barrels make the loudest noise. | Empty vessels make the most sound. |

### Ungkapan (idioms)
| | |
|---|---|
| *buah tangan* | souvenir, small gift |
| *kambing hitam* | scapegoat |
| *panjang tangan* | light-fingered |
| *besar kepala* | conceited |
| *makan hati* | to grieve, to be consumed with resentment |
| *naik darah* | to get furious |
| *tangan kanan* | right-hand man (confidant) |
| *jam karet* | "rubber time" – unpunctuality |
`,
    examples: ["Don't make him/her the scapegoat.", 'Sorry, the event is running late. Typical, rubber time.', "Come on, what's done is done."],
    ex: [
      ['*kambing hitam*', 'scapegoat', 'unlucky person', 'black sheep', 'good-luck charm'],
      ['*Nasi sudah menjadi bubur.*', "What's done is done.", 'The food is ready.', 'Too many cooks spoil the broth.', 'Hunger is the best cook.'],
      ['*jam karet*', 'unpunctuality', 'overtime', 'rubber plantation', 'lunch break'],
      ['*besar kepala*', 'conceited', 'clever', 'stubborn', 'headless'],
      ['Equivalent of "When in Rome, do as the Romans do":', 'Di mana bumi dipijak, di situ langit dijunjung.', 'Air beriak tanda tak dalam.', 'Tong kosong nyaring bunyinya.', 'Bagai katak dalam tempurung.'],
      'Sedikit demi sedikit, lama-lama menjadi ___.',
    ],
  },
  register: {
    title: 'Register, politeness & pragmatics',
    summary: 'Indirectness, forms of address, refusing without "no".',
    body: `
### Forms of address by situation
| Situation | Address |
|---|---|
| Government office, letter | *Bapak/Ibu*, *Saudara/Saudari* (formal-neutral) |
| Speech | *Hadirin yang saya hormati*, *Bapak-Ibu sekalian* |
| Colleagues | *Pak/Bu + first name*, *Mas/Mbak* |
| Friends | *kamu*, name, *lo* (Jakarta) |

Using your own name instead of *saya* (*Rina mau tanya…*) comes across as modest/childlike-familiar.

### Indirectness
A direct "no" counts as impolite. Typical strategies:
- ***Belum** bisa.* – "Not possible yet" (= no)
- ***Nanti** saya pikirkan dulu.* – "I'll think about it" (= rather no)
- ***Insya Allah**.* – "God willing" (a promise with a back door)
- ***Agak** sulit, ya.* – "A bit difficult" (= no)
- *Saya **kurang** tahu.* – "I don't know so well"

### Softeners
*sedikit*, *agak*, *mungkin*, *kalau boleh*, *mohon maaf sebelumnya*, *nuwun sewu* (Javanese)

### Polite requests (graded)
1. *Tutup pintunya!* (direct)
2. *Tolong tutup pintunya.*
3. *Bisa tolong tutup pintunya?*
4. *Kalau tidak keberatan, bisa tolong tutup pintunya?*
5. *Mohon kesediaan Bapak untuk menutup pintu.* (letter)

### Softening criticism
*Mohon maaf sebelumnya, tapi menurut saya…* – Forgive me in advance, but in my opinion …
`,
    examples: ['If you don\'t mind, may I have your phone number?', 'Oh, that seems a bit difficult, sir.', "Apologies in advance, I don't quite agree."],
    ex: [
      ['Your colleague says: *"Agak sulit, ya."* What does he probably mean?', 'No, that is not possible.', 'Yes, no problem.', 'That is easy.', 'He needs help.'],
      'Most polite request:',
      'Address in a formal speech:',
      '___ maaf sebelumnya, saya kurang setuju. (formal: please)',
      'Neutral-formal address in forms and letters:',
    ],
  },
  lehnwort: {
    title: 'Loanwords & productive word formation',
    summary: 'Sanskrit, Arabic, Dutch; -isasi, -wan/-wati, -isme, -is.',
    body: `
### Origin of the vocabulary
| Source | Examples |
|---|---|
| **Sanskrit** | *bahasa, agama, negara, raja, warna, bumi, suami, istri, guru, dewa* |
| **Arabic** | *kabar, waktu, hakim, ilmu, kursi, selamat, musyawarah, adil, hak* |
| **Dutch** | *kantor (kantoor), handuk (handdoek), polisi, kulkas (koelkast), wortel, bioskop, kamar (kamer)* |
| **Portuguese** | *sepatu, meja, jendela, gereja, keju, bendera, Minggu* |
| **Chinese (Hokkien)** | *mi, bakso, teh, loteng, cawan* |
| **English** | *komputer, efektif, investasi, globalisasi* |
| **Javanese** | *ojek, sesepuh, wedang, ngawur, ganteng* |

### Productive suffixes (borrowed morphology)
| Suffix | Meaning | Example |
|---|---|---|
| **-isasi** | -isation | *modernisasi, globalisasi* |
| **-isme** | -ism | *nasionalisme, terorisme* |
| **-is** | -istic / -ist | *praktis, ekonomis, sosialis* |
| **-wan / -wati** | person (m/f) | *wartawan* (journalist), *karyawan/karyawati*, *ilmuwan* (scientist), *seniman* |
| **-tas** | -ty | *kualitas, universitas* |
| **-if** | -ive | *efektif, kreatif* |
| **-al** | -al | *nasional, formal* |

### Adapting loanwords
English *-tion* → **-si**: *informasi*; *-ty* → **-tas**: *kualitas*; *-ic/-ical* → **-ik/-is**: *politik/politis*; *-ive* → **-if**.
`,
    examples: ['The journalists are waiting outside.', 'The modernisation of agriculture is very important.', 'The word "kantor" comes from Dutch.'],
    ex: [
      ['Which language does *sepatu* come from?', 'Portuguese', 'Dutch', 'Arabic', 'Sanskrit'],
      ['Which language does *handuk* come from?', 'Dutch', 'Portuguese', 'Chinese', 'English'],
      '',
      '',
      ['*ilmuwan*', 'scientist', 'science', 'scientific', 'thirst for knowledge'],
      'Feminine form of *karyawan* (employee):',
    ],
  },
};
