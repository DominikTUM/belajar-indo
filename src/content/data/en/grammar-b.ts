import type { GrammarEn } from '../../types.ts';

// English text for ../id/grammar-b.ts, keyed by lesson id.
export const GRAMMAR_B_EN: Record<string, GrammarEn> = {
  'passiv-di': {
    title: 'Passive with di-',
    summary: 'meN- verb → di- verb; the agent follows (with oleh).',
    body: `
The passive is **much more common** in Indonesian than in English – especially in narratives and news.

### Formation
Replace **meN-** with **di-** (the root stays unchanged, no nasal rules!):
| Active | Passive |
|---|---|
| *menulis* | **ditulis** |
| *membeli* | **dibeli** |
| *menyewa* | **disewa** |
| *mengirimkan* | **dikirimkan** |

> Active: *Ani **membeli** buku itu.*
> Passive: *Buku itu **dibeli** (**oleh**) Ani.* – The book was bought by Ani.

### Rules
- The agent stands **directly after** the verb; *oleh* is optional.
- The **di-** passive is used for the **3rd person** (dia, mereka, names) or without an agent.
- For *saya, kamu, kami, kita* use **passive type 2** (next lesson).
- With **-nya**: *Buku itu **dibelinya**.* – The book was bought by him/her.

### Spelling
The passive **di-** is written **together**: *dibaca*. The preposition **di** is written separately: *di rumah*.

### Common passive forms
*dijual* (for sale), *dilarang* (forbidden), *disewakan* (for rent), *ditutup* (closed)
`,
    examples: ['This house is for sale.', 'No smoking.', 'The letter was written by my grandfather.', 'The thief was caught by the police.'],
    ex: [
      'Buku ini ___ oleh Pramoedya. (write)',
      'Mobil itu ___ minggu lalu. (sell)',
      'Kue ini ___ ibu saya. (make)',
      'Passive of *Dia membaca koran itu.*',
      'The house was sold.',
      'Which spelling is correct?',
    ],
  },
  'passiv-2': {
    title: 'Passive type 2: object focus with pronouns',
    summary: 'Object + agent pronoun + root verb: Buku itu saya baca.',
    body: `
When the agent is **saya, aku, kamu, kami, kita** (or *Anda*), a different passive is used:

> **Object + (aspect) + pronoun + root verb**

| Active | Passive type 2 |
|---|---|
| *Saya membaca buku itu.* | *Buku itu **saya baca**.* |
| *Kami sudah mengirim surat.* | *Surat sudah **kami kirim**.* |
| *Kamu harus menulis laporan.* | *Laporan harus **kamu tulis**.* |

### Rules
- The verb stands **without a prefix** (root, if applicable with *-kan/-i*).
- Pronoun and verb form a **fixed unit**: nothing may come between them. Aspect words, negation and modal verbs come **before**: *Buku itu **belum** saya baca.*
- *aku* → **ku-**, *kamu* → **kau-** (written together): *Buku itu **kubaca***.

### Why is this so important?
Indonesian likes to put the **topic** first. And in relative clauses with *yang* you need this form:
> *Buku **yang saya baca** sangat menarik.* – The book I am reading is very interesting.
`,
    examples: ["I've already ordered that food.", 'The film we watched yesterday was good.', "I haven't read your message yet."],
    ex: [
      'I have already read that book.',
      'Surat itu belum ___ kirim. (we, excl.)',
      '"The house we bought is old."',
      ['Where does *tidak* go? "I did not eat the food."', 'Makanan itu tidak saya makan.', 'Makanan itu saya tidak makan.', 'Makanan itu saya makan tidak.', 'Tidak makanan itu saya makan.'],
      'I have already read the message.',
    ],
  },
  kan: {
    title: 'Suffix -kan',
    summary: 'Causative (make something happen) and benefactive (for someone).',
    body: `
**-kan** makes verbs **transitive** and has two main functions:

### 1. Causative: "to cause … to"
| Root | -kan verb |
|---|---|
| *bersih* (clean) | **membersihkan** (to clean) |
| *naik* (to rise) | **menaikkan** (to raise) |
| *masuk* (to enter) | **memasukkan** (to put in) |
| *jatuh* (to fall) | **menjatuhkan** (to drop) |
| *hidup* (to live) | **menghidupkan** (to switch on, to revive) |

### 2. Benefactive: "for someone"
> *Saya **membelikan** adik saya sepatu.* – I buy my younger sibling shoes.
> *Ibu **membuatkan** kami kue.* – Mother bakes us a cake.

Structure: *verb-kan + recipient + object*

### 3. Bringing the object forward
With verbs that take a preposition, *-kan* acts as a link:
> *bicara tentang* → **membicarakan** (to discuss)
> *cerita tentang* → **menceritakan** (to tell)

### Colloquial speech
In Jakarta **-kan** often becomes **-in**: *bersihin, beliin, bikinin*.
`,
    examples: ['Please turn off the light.', 'He/She told about his/her experiences in Papua.', "I'll send the documents tomorrow."],
    ex: [
      'Tolong ___ meja ini. (bersih – to clean, imperative)',
      'Pemerintah ___ harga BBM. (naik – to raise)',
      'Ayah ___ saya sepeda. (beli – to buy for me)',
      ['*memasukkan* means …', 'to put in', 'to go in', 'to take out', 'to let in'],
      'Please turn off the light.',
    ],
  },
  i: {
    title: 'Suffix -i',
    summary: 'Locative (acting on/at something), repetition, building in a preposition.',
    body: `
**-i** directs the action at a **target or a place**.

### 1. Locative: action on/at something
| Root | -i verb |
|---|---|
| *datang ke* (to come to sth.) | **mendatangi** (to visit) |
| *duduk di* (to sit on sth.) | **menduduki** (to occupy) |
| *tanam* (to plant) | **menanami** (to plant with) |
| *air* (water) | **mengairi** (to irrigate) |

### 2. Building in a preposition
> *suka **akan*** → **menyukai** (to like)
> *cinta **pada*** → **mencintai** (to love)
> *dekat **ke*** → **mendekati** (to approach)

### 3. Repetition/intensity
> *pukul* (to hit) → **memukuli** (to beat up)

### -kan or -i?
- **-kan**: the object **moves** or is **changed** → *menanamkan padi* (to plant rice)
- **-i**: the object is the **place/target** → *menanami sawah* (to plant the field)

> *mengirimkan surat* (to send a letter) – *mengirimi teman* (to send a friend something)
`,
    examples: ['Many people like this song.', 'The farmers plant the field with rice.', "Don't go near that dog!"],
    ex: [
      'Aku ___ kamu. (cinta – to love)',
      'Hati-hati waktu ___ hewan liar. (dekat – to approach)',
      ['"to plant the field with rice"', 'menanami sawah dengan padi', 'menanamkan sawah dengan padi', 'menanam sawah dengan padi', 'menanami padi di sawah'],
      ['"to send a letter"', 'mengirimkan surat', 'mengirimi surat', 'mengirim-i surat', 'dikirimi surat'],
      'Dia ___ musik klasik. (suka – to like, formal)',
    ],
  },
  nominal: {
    title: 'Forming nouns: -an, ke-an, pe-, peN-an, per-an',
    summary: 'Roots become things, abstractions, persons and processes.',
    body: `
With affixes you build whole **word families** from a root. For many words the app shows you the **word family**.

| Affix | Meaning | Example (root) |
|---|---|---|
| **-an** | result, object | *makanan* (food), *tulisan* (writing), *jawaban* (answer) |
| **ke-an** | abstraction, state | *kesehatan* (health), *kebersihan*, *kemerdekaan* |
| **peN-** | person who does something; tool | *penulis* (author), *pembeli* (buyer), *penghapus* (eraser) |
| **pe-** | person (from ber- verbs) | *pelajar* (pupil), *petani* (farmer), *pekerja* (worker) |
| **peN-an** | process (from meN- verbs) | *pendidikan* (education), *penjualan* (sale), *pengiriman* (shipping) |
| **per-an** | result, place (from ber- verbs) | *pertemuan* (meeting), *perjalanan* (journey), *perusahaan* (company) |

### Nasal rules
**peN-** follows the same nasal rules as **meN-**: *tulis → menulis → **pen**ulis*, *kirim → mengirim → **peng**iriman*

### Example: root *ajar*
*ajar* → *belajar* (to learn) → *mengajar* (to teach) → *pelajar* (pupil) → *pengajar* (teacher) → *pelajaran* (lesson) → *pengajaran* (instruction) → *ajaran* (doctrine)
`,
    examples: ['Health is more important than money.', 'The next meeting is on Monday.', 'Car sales rose this year.'],
    ex: [
      'Siapa ___ buku ini? (tulis – author)',
      '___ itu penting. (sehat – health)',
      '___ ke Sumatra memakan waktu dua hari. (jalan – journey)',
      'Saya tidak tahu ___ pertanyaan itu. (jawab – answer)',
      ['What does *pembeli* mean?', 'buyer', 'purchase', 'bought', 'to buy'],
      ['Which word means "education" (root *didik*)?', 'pendidikan', 'kedidikan', 'pedidik', 'didikan'],
    ],
  },
  ter: {
    title: 'The prefix ter-',
    summary: 'Superlative, state, unintentional, ability.',
    body: `
**ter-** has several meanings – context decides:

| Meaning | Example |
|---|---|
| **Superlative** (with adjectives) | *tercepat* (fastest), *terbaik* (best) |
| **State** (result of an action) | *terbuka* (open), *tertutup* (closed), *tertulis* (written) |
| **unintentional, sudden** | *tertidur* (to fall asleep), *terjatuh* (to fall over), *terbawa* (to take along by accident) |
| **ability** (often negated) | *tidak terbaca* (illegible), *tak terlupakan* (unforgettable) |
| **lexicalised** | *terima* (to receive), *tertarik* (interested), *terkenal* (famous), *terlambat* (late) |

### di- vs. ter-
- *Pintu itu **dibuka**.* – The door **was** opened (someone did it).
- *Pintu itu **terbuka**.* – The door **is** open (state).
`,
    examples: ['I fell asleep in front of the TV.', 'That experience is unforgettable.', 'The shop is open to the public.'],
    ex: [
      'Maaf, saya ___ karena macet. (lambat)',
      'Dia ___ dari tangga. (jatuh – unintentionally)',
      ['*Tulisannya tidak terbaca.* means:', 'His/Her handwriting is illegible.', 'His/Her writing was not read.', 'He/She did not read.', 'He/She reads the most.'],
      ['"The door is open (state)."', 'Pintunya terbuka.', 'Pintunya dibuka.', 'Pintunya membuka.', 'Pintunya berbuka.'],
      'Ini restoran ___ di kota. (baik – best)',
    ],
  },
  reduplikation: {
    title: 'Reduplication (doubling)',
    summary: 'Variety, repetition, reciprocity, weakening.',
    body: `
| Type | Meaning | Example |
|---|---|---|
| **noun-noun** | variety, plural | *buku-buku*, *anak-anak* |
| **verb-verb** | casual, aimless, repeated | *jalan-jalan* (to stroll), *duduk-duduk* (to sit around), *lihat-lihat* (to look around) |
| **adj.-adj.** | intensification, plural subject | *Orangnya baik-baik.* (The people are all nice.) |
| **adverbs** | | *pelan-pelan* (slowly), *cepat-cepat* (quickly), *diam-diam* (secretly) |
| **with meN-** (reciprocal) | each other | *tolong-menolong* (to help one another), *pukul-memukul* |
| **with -an** | toy, imitation | *mobil-mobilan* (toy car), *rumah-rumahan* |
| **sound change** | | *sayur-mayur* (all kinds of vegetables), *bolak-balik* (back and forth), *warna-warni* (colourful) |
| **lexicalised** | no base form without doubling | *kupu-kupu* (butterfly), *laba-laba* (spider) |

### Spelling
Always with a hyphen: *anak-anak* (not *anak2*, except in chat).
`,
    examples: ["I'm just looking around.", 'The children are playing with toy cars.', 'There are all kinds of vegetables at the market.'],
    ex: [
      ['In a shop: "I\'m just looking around."', 'Saya cuma lihat-lihat.', 'Saya cuma melihat.', 'Saya lihat lihat cuma.', 'Saya cuma terlihat.'],
      ['*tolong-menolong* means:', 'to help one another', 'to ask for help often', 'Help!', 'to be helped'],
      'Tolong bicara ___. (slowly)',
      ['What is *mobil-mobilan*?', 'toy car', 'many cars', 'car traffic', 'car repair shop'],
      'Kami ___ di Malioboro kemarin. (stroll)',
    ],
  },
  konditional: {
    title: 'Condition & concession',
    summary: 'kalau/jika/apabila, seandainya, walaupun/meskipun, biarpun.',
    body: `
### Conditions
| Word | Register | |
|---|---|---|
| **kalau** | neutral/colloq. | *Kalau hujan, …* |
| **jika / jikalau** | formal | *Jika ada pertanyaan, …* |
| **apabila** | very formal | *Apabila terjadi kebakaran, …* |
| **asal(kan)** | provided that | *Boleh, **asal** hati-hati.* |

### Unreal conditions (subjunctive)
Indonesian has no subjunctive. One uses **seandainya / andaikan / kalau saja**:
> ***Seandainya** saya punya uang, saya **akan** ke Bali.* – If I had money, I would go to Bali.

### Concession ("although")
| Word | Example |
|---|---|
| **walaupun / meskipun** | *Walaupun capek, dia tetap bekerja.* |
| **biarpun** (colloq.) | *Biarpun mahal, saya beli.* |
| **…, tetap …** | "nevertheless": *Dia sakit, tapi tetap masuk.* |

### Combination
Often reinforced in the main clause: *Meskipun …, **namun/tetapi** …* (in written language).
`,
    examples: ['If there are problems, contact us.', "If I had known, I would certainly have come.", 'Although it rained, the match went on.'],
    ex: [
      '___ saya kaya, saya akan membeli rumah di Bali. (if – unreal)',
      '___ sakit, dia tetap datang. (although)',
      'Kamu boleh pinjam mobil saya, ___ hati-hati. (provided that)',
      ['Most formal variant of "if":', 'apabila', 'kalau', 'kalo', 'asal'],
      'Although it is expensive, I will buy it.',
    ],
  },
  umgangssprache: {
    title: 'Colloquial language (bahasa gaul / Jakarta)',
    summary: 'nggak, udah, gue/lo, -in, kok, sih, deh, dong.',
    body: `
What you learn in the textbook (*bahasa baku*) you rarely hear on the street. Jakarta slang shapes the media and young people.

| Standard | Colloquial |
|---|---|
| tidak | **nggak / gak / enggak** |
| sudah | **udah** |
| belum | **belom** |
| saja | **aja** |
| saya / aku | **gue / gua** (Jakarta) |
| kamu | **lo / lu** (Jakarta) |
| bagaimana | **gimana** |
| mengapa | **kenapa / ngapain** (what for) |
| begitu / begini | **gitu / gini** |
| sedang | **lagi** |
| membuat | **bikin** |
| memberi | **kasih** |
| -kan | **-in** (*bersihin, beliin*) |
| meN- verb | nasal alone: *nulis, nyari, ngopi* |

### Discourse particles
- **sih** – soft, explanatory: *Kenapa sih?* (Why, though?)
- **deh** – persuading/agreeing: *Coba deh!* (Just try it!) *Oke deh.*
- **dong** – insistent: *Ayo dong!* (Come on!)
- **kok** – surprise: *Kok gitu?* (How come?)
- **kan** – "right?": *Kan udah gue bilang.* (I told you so.)
- **nih / tuh** – "here / there": *Nih, buat lo.* (Here, for you.)

**Careful:** *gue/lo* only with people your age in Jakarta! In other regions or with older people it sounds impolite.
`,
    examples: ["I don't know – have you eaten yet?", 'How does that work, then?', "Just try it, it's really tasty!"],
    ex: [
      ['Colloquial for *tidak*:', 'nggak', 'udah', 'gimana', 'bikin'],
      ['*Gimana?* means:', 'How?', 'Where?', 'When?', 'Why?'],
      'Standard language for *Udah selesai belom?*',
      'Tolong ___ pintunya, dong. (bukakan – colloq. with -in)',
      'Which particle expresses surprise? "___ mahal banget?"',
    ],
  },
  memper: {
    title: 'memper- / memper-kan / memper-i',
    summary: 'Causative verbs: "make more X" or "make into X".',
    body: `
**memper-** (passive: **diper-**) forms causative verbs, often from adjectives or ber- verbs.

| Form | Meaning | Example |
|---|---|---|
| **memper-** + adj. | make more X | *besar* → **memperbesar** (to enlarge), *panjang* → **memperpanjang** (to extend) |
| **memper-** + noun | make/treat as X | *istri* → **memperistri** (to take as a wife) |
| **memper-kan** | (from ber- verbs) | *kenal* → **memperkenalkan** (to introduce), *tunjuk* → **mempertunjukkan** (to perform), *timbang* → **mempertimbangkan** (to consider) |
| **memper-i** | | *baik* → **memperbaiki** (to repair), *hati* → **memperhatikan** (to pay attention – *with -kan*), *ajar* → **mempelajari** (to study) |

### memper- vs. me-kan
- *membesarkan* – to bring up (a child), to make big
- *memperbesar* – to make (even) bigger, to enlarge

### Passive
*Visa saya sudah **diperpanjang**.* – My visa has been extended.
`,
    examples: ['I have to extend my passport.', 'May I introduce my wife?', 'We will consider your proposal.'],
    ex: [
      'Montir itu sedang ___ motor saya. (baik – to repair)',
      'Visa saya harus ___. (panjang – to be extended)',
      'Boleh saya ___ diri? (kenal – to introduce)',
      ['*mempelajari* means:', 'to study thoroughly', 'to teach', 'to be a pupil', 'to make someone learn'],
      ['"to widen the road" (*lebar*)', 'memperlebar jalan', 'melebarkan jalanan', 'berlebar jalan', 'dilebarkan jalan'],
    ],
  },
  'ke-an-verb': {
    title: 'ke-an as verb/adjective: misfortune & excess',
    summary: 'kehujanan, kecopetan, kebesaran, kelihatan.',
    body: `
Besides abstractions (*kesehatan*), **ke-an** also forms **verbs and adjectives**:

### 1. Something unpleasant happens to you (adversative)
| Root | ke-an | Meaning |
|---|---|---|
| *hujan* | **kehujanan** | to get caught in the rain |
| *copet* (pickpocket) | **kecopetan** | to be pickpocketed |
| *malam* | **kemalaman** | to be overtaken by night |
| *tinggal* | **ketinggalan** | to miss, to leave behind |
| *hilang* | **kehilangan** | to lose |
| *dingin* | **kedinginan** | to be freezing |

### 2. Excess ("too …")
*besar* → **kebesaran** (too big), *kecil* → **kekecilan** (too small), *pedas* → **kepedasan** (too spicy / to suffer from spiciness)

### 3. Perception
*lihat* → **kelihatan** (visible, to look), *dengar* → **kedengaran** (audible, to sound)

### 4. Resemblance (with -an doubling)
*kebarat-baratan* (westernised), *kekanak-kanakan* (childish)
`,
    examples: ['I was pickpocketed on the bus.', 'The trousers are too small.', 'You look happy today.'],
    ex: [
      'Kami ___ waktu pulang dari pasar. (hujan – caught in the rain)',
      'Saya ___ kereta jam tujuh. (tinggal – to miss)',
      'Sepatu ini ___. (besar – too big)',
      ['*Dia kehilangan dompet.*', 'He/She lost his/her wallet.', 'He/She found a wallet.', 'The wallet was made to disappear.', 'He/She sells wallets.'],
      ['*Sikapnya kekanak-kanakan.*', 'His/Her behaviour is childish.', 'He/She has many children.', 'He/She loves children.', 'He/She is still a child.'],
    ],
  },
  'se-nya': {
    title: 'se-nya, semakin … semakin and degree adverbs',
    summary: 'secepatnya, sebaik-baiknya, sebenarnya, the more … the more.',
    body: `
### se- + adj. + -nya: "as … as possible"
- **secepatnya** – as soon as possible
- **sebanyak-banyaknya** – as much as possible
- **sebaik-baiknya** – as well as possible

### Sentence adverbs with se-…-nya
| | |
|---|---|
| **sebenarnya** | actually |
| **sebaiknya** | preferably |
| **seharusnya** | should actually |
| **sesungguhnya** | in truth |
| **setidaknya / sekurang-kurangnya** | at least |
| **selambat-lambatnya** | at the latest |

### The more … the more
**semakin/makin … semakin/makin …**
> ***Semakin** lama, **semakin** mahal.* – The longer, the more expensive.

### Degree
| | |
|---|---|
| *agak* | somewhat, rather |
| *cukup* | fairly, sufficiently |
| *sangat / amat* | very |
| *sekali* (postposed) | very |
| *banget* (colloq., postposed) | totally |
| *terlalu* | too |
| *luar biasa* | extraordinarily |
`,
    examples: ['A prompt reply is requested.', 'You should have said so from the start.', 'The more I think, the more confused I get.'],
    ex: [
      'Laporan harus diserahkan ___ hari Jumat. (at the latest)',
      '___ saya tidak mau, tapi saya tidak enak menolak. (actually)',
      '___ tinggi gunungnya, ___ dingin udaranya. (the more … the more)',
      ['*seharusnya*', 'should actually', 'at least', 'as soon as possible', 'in the end'],
      'as soon as possible',
    ],
  },
  'partikel-b2': {
    title: 'Particles -lah, -kah, pun & copulas',
    summary: 'Focus and emphasis in the standard language; adalah, ialah, merupakan.',
    body: `
### -lah: emphasis, soft imperative
- *Dia**lah** yang bersalah.* – **He/She** is the one to blame.
- *Duduk**lah**.* – Do sit down.

### -kah: question focus (formal)
- *Apa**kah** …?* – Whether …?
- *Benar**kah** itu?* – Is that really true?
- *Siapa**kah** dia?* – Who exactly is he/she?

### pun
1. **also, even** (separate): *Saya **pun** tidak tahu.* – I don't know either.
2. **connector** (together): *walau**pun**, meski**pun**, ada**pun**, bagaimana**pun***
3. **narrative progression**: *Dia **pun** pergi.* – And so he/she left.

### Copulas
| | |
|---|---|
| **adalah** | is (before nouns, definitions) |
| **ialah** | is (definition, enumeration, formal) |
| **merupakan** | constitutes, is (evaluative) |
| **menjadi** | becomes; serves as |

> *Batik **merupakan** warisan budaya Indonesia.*
`,
    examples: ['This is the house where Sukarno was born.', 'Is he/she really already married?', 'And then it began to rain.'],
    ex: [
      'Apa___ Anda sudah menerima surat kami? (question particle)',
      'Saya ___ tidak tahu jawabannya. (me too)',
      'Bagaimana___, kita harus mencoba. (however)',
      ['Formal definition: "Rendang ___ masakan khas Minangkabau."', 'adalah', 'ada', 'yang', 'punya'],
      ['*Dialah yang mengambil uangnya.*', 'HE/SHE took the money.', 'Did he/she take the money?', 'He/She likes taking money.', 'He/She should take the money.'],
    ],
  },
  konnektoren: {
    title: 'Text connectors',
    summary: 'sehingga, sedangkan, padahal, bahkan, namun, oleh karena itu, selain itu.',
    body: `
| Connector | Function | |
|---|---|---|
| **sehingga** | consequence (so that) | *Hujan deras **sehingga** jalan banjir.* |
| **akibatnya** | as a result | |
| **oleh karena itu / maka** | therefore | |
| **sedangkan** | contrast (whereas) | *A suka X, **sedangkan** B suka Y.* |
| **padahal** | unexpected contrast (even though) | *Dia tidak lulus, **padahal** rajin.* |
| **namun** | however (sentence-initial) | |
| **bahkan** | even | |
| **selain itu** | besides | |
| **lagipula** | moreover (argument) | |
| **justru** | precisely, on the contrary | *Itu **justru** masalahnya.* |
| **malah** | instead, even (unexpected) | *Disuruh diam, **malah** teriak.* |
| **misalnya / contohnya** | for example | |
| **dengan kata lain** | in other words | |

### padahal vs. tetapi
**padahal** expresses that the fact **contradicts the expectation** – often with a slight reproach.
`,
    examples: ["He/She didn't come, although he/she had promised.", "It's cheap; besides, the quality is good.", 'Instead of helping, he/she just left.'],
    ex: [
      'Saya bekerja keras ___ akhirnya berhasil. (so that)',
      'Kakak saya tinggi, ___ saya pendek. (whereas – contrast)',
      'Dia masih lapar, ___ sudah makan tiga piring. (even though)',
      'Dia tidak hanya bisa bahasa Jawa, ___ bahasa Sunda juga. (even)',
      ['*Itu justru masalahnya.*', 'That is exactly the problem.', 'That is not a problem.', 'The problem is fair.', 'That used to be a problem.'],
    ],
  },
  topik: {
    title: 'Topicalisation & focus',
    summary: 'Topic–comment structure, yang cleft sentences, -nya as back-reference.',
    body: `
Indonesian is **topic-prominent**: what is known comes first.

### Topic + comment
> *Rumah itu, atap**nya** bocor.* – That house – its roof leaks.
> *Kalau soal makanan, Padang juaranya.* – When it comes to food, Padang is the champion.

### Cleft sentences with yang ("It is X who …")
> ***Yang** saya cari **adalah** kunci.* – What I am looking for is the key.
> *Saya**lah yang** salah.* – I am the one who is at fault.
> *Bukan dia **yang** datang, tapi adiknya.* – It wasn't he/she who came, but his/her younger sibling.

### Passive as a focus strategy
Instead of *Polisi menangkap pencuri itu* one prefers *Pencuri itu ditangkap polisi* when the thief is the topic.

### Predicate first (emphasis, spoken)
> *Bagus sekali **rumahmu**!* – Really beautiful, your house!
> *Sudah berangkat **dia**.* – He/She has already left.
`,
    examples: ['The main thing is that we are healthy.', "Indonesian – the grammar isn't difficult.", 'Incredibly expensive, the price!'],
    ex: [
      'What I need is time.',
      '___ penting kamu selamat. (the main thing)',
      ['"It wasn\'t I who broke it, but he/she."', 'Bukan saya yang merusaknya, tapi dia.', 'Tidak saya yang merusaknya, tapi dia.', 'Bukan saya merusak dia.', 'Saya bukan yang dia rusak.'],
      ['*Hotel itu, kamarnya kecil-kecil.*', 'In that hotel the rooms are small.', 'The hotel has no room.', 'The hotel is smaller than the rooms.', 'The small rooms were brought to the hotel.'],
    ],
  },
  indirekt: {
    title: 'Indirect speech & verbs of saying',
    summary: 'bahwa, katanya, konon, menurut; bilang, mengatakan, menyatakan.',
    body: `
### bahwa = that
> *Dia **mengatakan bahwa** dia sakit.* – He/She said that he/she was ill.

No backshift of tense, no subjunctive! *bahwa* is often dropped in speech.

### Verbs of saying (register)
| | |
|---|---|
| **bilang** | to say (colloq.) |
| **kata** / **katanya** | says/said / allegedly |
| **mengatakan** | to say (neutral) |
| **berkata** | to say (with direct speech) |
| **menyatakan** | to declare (official) |
| **mengungkapkan** | to express |
| **menyebutkan** | to mention |
| **menjelaskan** | to explain |
| **menegaskan** | to stress |

### Hearsay
- **katanya** – allegedly, I heard: *Katanya dia mau pindah.*
- **konon** (literary) – it is said
- **menurut** X – according to X

### Indirect questions
> *Dia bertanya **apakah** saya sudah makan.* – … whether I had eaten.
> *Saya tidak tahu **di mana** dia tinggal.*
`,
    examples: ["The minister declared that the petrol price will not rise.", 'Apparently the restaurant is good.', 'He/She asked when I would come home.'],
    ex: [
      'Dia mengatakan ___ dia tidak bisa datang. (that)',
      '___ besok libur. (allegedly)',
      'Ibu bertanya ___ saya sudah makan. (whether)',
      ['Official statement of a ministry:', 'menyatakan', 'bilang', 'katanya', 'ngomong'],
      'According to the news, it will rain tomorrow.',
    ],
  },
};
