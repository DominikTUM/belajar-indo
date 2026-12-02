import type { GrammarEn } from '../../types.ts';

// English text for ../id/grammar-c2.ts, keyed by lesson id.
export const GRAMMAR_C2_EN: Record<string, GrammarEn> = {
  'c2-hukum': {
    title: "Legal and administrative language",
    summary: "Structure of laws and decisions, fixed formulas, reading strategies.",
    body: `
Indonesian laws (*undang-undang*), regulations (*peraturan*) and decisions (*surat keputusan*) follow a fixed structure.

### Structure of a legal text
| Part | Formula | Function |
|---|---|---|
| Heading | ***Dengan Rahmat Tuhan Yang Maha Esa*** | opening formula |
| Considerations | ***Menimbang:*** a. bahwa …; b. bahwa … | reasoning (sociological, philosophical) |
| Legal bases | ***Mengingat:*** 1. Pasal …; 2. Undang-Undang Nomor … | refers to higher-ranking law |
| Decision | ***Memutuskan: Menetapkan:*** … | the actual regulatory part |
| Divisions | *Bab* (chapter) → *Bagian* → *Pasal* (article) → *ayat* (paragraph) → *huruf* (letter) | |

### Typical formulas
- ***sebagaimana dimaksud dalam*** Pasal 3 ayat (1) – as referred to in Art. 3 para. 1
- ***yang selanjutnya disebut*** … – hereinafter referred to as …
- ***dengan ini*** – hereby; ***tersebut di atas*** – the above-mentioned
- ***dipidana dengan pidana penjara paling lama*** … – is punished with imprisonment of up to …
- ***kecuali ditentukan lain*** – unless provided otherwise
- ***berlaku sejak tanggal diundangkan*** – takes effect on the date of promulgation

### Linguistic features
- **Passive and nominal style** dominate: *pengenaan sanksi*, *pelaksanaan ketentuan*
- **"bahwa" cascades**: in the considerations, every partial reason begins with *bahwa*.
- **Long attribute chains with yang**: *setiap orang yang dengan sengaja dan tanpa hak …*
- **Modality**: *wajib* (obligation), *dapat* (may/can), *dilarang* (prohibited), *berhak* (entitled)

**Reading strategy:** First find the main clause (subject + *dipidana / wajib / dapat*), then unravel the *yang* chains.
`,
    examples: ["Anyone who deliberately spreads false news is punished with imprisonment of up to six years.", "This regulation takes effect on the date of promulgation.", "The details of the provisions referred to in paragraph (1) are further regulated by Government Regulation."],
    ex: [
      ["Which formula opens the reasoning part of a law?", "Menimbang", "Mengingat", "Memutuskan", "Menetapkan"],
      ["*Mengingat* introduces …", "the legal bases", "the penal provisions", "the signatures", "the definitions of terms"],
      "Ketentuan sebagaimana ___ dalam Pasal 2 … (referred to)",
      ["*dipidana dengan pidana penjara paling lama lima tahun*", "is punished with imprisonment of up to five years", "must serve at least five years in prison", "was convicted five years ago", "may not be convicted for five years"],
      ["Which modal word expresses an obligation in a legal text?", "wajib", "dapat", "berhak", "boleh"],
      "Yang ___ disebut \"Pemerintah Daerah\" … (hereinafter)",
    ],
  },
  'c2-klassisch': {
    title: "Classical Malay & literary language",
    summary: "Narrative formulas, archaic words and sentence structure of the hikayat tradition.",
    body: `
Modern Bahasa Indonesia descends from **Malay**. Older literature (*Hikayat*, *Syair*) and deliberately archaising style use forms that hardly occur in everyday speech. Modern authors like to quote them for irony or pathos.

### Narrative formulas
| Formula | Meaning |
|---|---|
| ***Alkisah*** / ***Sebermula*** | Once upon a time / In the beginning |
| ***Syahdan*** / ***Hatta*** / ***Arkian*** | Then, thereupon (change of episode) |
| ***Maka*** | and so (sentence opener, very frequent) |
| ***Sebermula*** … ***tersebutlah*** | It is told of … |

### Archaic words
- ***nan*** = *yang*: *Ranah Minang nan indah*
- ***jua*** = *juga / pun*: *akhirnya datang jua*
- ***nian*** = *sekali*: *elok nian*
- ***sahaya*** (I, humble), ***beta*** (I, ruler), ***patik*** (I, subject addressing the king)
- ***titah*** (royal command), ***sembah*** (respectful address to the king), ***murka*** (wrath)

### Sentence structure
- **Predicate first + -lah**: *Maka **berangkatlah** baginda.* – And so His Majesty set out.
- **Passive with oleh**: *Maka dititahkan **oleh** baginda …*
- **-nya as "the one called"**: *Adapun raja itu, **namanya** Sultan Mahmud.*

### -lah inversion in modern literature
*Datanglah ia dengan tergesa-gesa.* – There he came, in a hurry. This sounds narrative and solemn.
`,
    examples: ["Once upon a time there lived a just king in the land of Melaka.", "Then His Majesty fell into a rage on hearing that address.", "Truly beautiful is this lovely land."],
    ex: [
      ["Modern equivalent of *nan*:", "yang", "dan", "juga", "sangat"],
      ["Modern equivalent of *nian* in *elok nian*:", "sekali", "juga", "yang", "belum"],
      ["Who uses *beta* as \"I\" in classical texts?", "the ruler", "a child", "a beggar", "a stranger"],
      "Maka ___ baginda ke istana. (predicate first: \"and so … returned\" – pulang + -lah)",
      ["*Alkisah* introduces …", "a story (\"once upon a time\")", "a legal text", "a question", "a letter"],
      ["*Syahdan* marks …", "a change of episode (\"then\")", "a negation", "a quotation", "the end of the story"],
    ],
  },
  'c2-pantun': {
    title: "Pantun, syair & gurindam",
    summary: "Poetic forms: structure, rhyme schemes and use in speeches.",
    body: `
Poetic forms are part of everyday life in Indonesia: wedding speeches, hosting, even political speeches begin or end with a **pantun**.

### Pantun
- **4 lines**, 8–12 syllables each, rhyme scheme **a-b-a-b**
- Lines 1–2: ***sampiran***, a nature image without direct relation to the content that prepares the sound
- Lines 3–4: ***isi***, the actual message

> *Dari mana punai melayang,* (a)
> *dari sawah turun ke kali.* (b)
> *Dari mana datangnya sayang,* (a)
> *dari mata turun ke hati.* (b)

"Where does love come from? From the eyes it descends into the heart."

**Karmina** (*pantun kilat*): two lines, a-a. Example: *Gendang gendut tali kecapi, kenyang perut senanglah hati.*

### Syair
- 4 lines, rhyme **a-a-a-a**
- all lines carry content, no sampiran; often narrative and in many stanzas

### Gurindam
- 2 lines, rhyme **a-a**: condition → consequence, as a piece of wisdom
- classic: *Gurindam Dua Belas* (Raja Ali Haji, 1847)

> *Barang siapa tiada memegang agama,*
> *sekali-kali tiada boleh dibilangkan nama.*

### Pantun in speeches (modern)
Opening: *Pergi ke pasar membeli tomat, / jangan lupa membeli roti. / Selamat pagi dan salam hormat, / mari kita mulai acara ini.*
`,
    examples: ["A classic modesty pantun: I am still learning – please correct me if I am wrong.", "Karmina: when the belly is full, the heart is glad."],
    ex: [
      ["Rhyme scheme of a pantun:", "a-b-a-b", "a-a-a-a", "a-a-b-b", "a-b-b-a"],
      ["The first two lines of a pantun are called …", "sampiran", "isi", "bait", "rima"],
      ["Rhyme scheme of a syair:", "a-a-a-a", "a-b-a-b", "a-a", "a-b-c-d"],
      ["A two-line moral maxim (condition → consequence) is a …", "gurindam", "pantun", "syair", "hikayat"],
      "",
      ["What is a pantun typically used for at the start of a speech?", "a polite, artful opening", "voting", "greeting only children", "a legal formula"],
    ],
  },
  'c2-stilistik': {
    title: "Stylistics: majas & rhetorical devices",
    summary: "Metaphor, personification, hyperbole, litotes, irony and parallelism.",
    body: `
Indonesian rhetoric (speeches, editorials, songs) makes heavy use of **majas** (figures of speech).

| Majas | Meaning | Example |
|---|---|---|
| **metafora** | metaphor | *Dia **bunga desa**.* (the prettiest girl in the village) |
| **personifikasi** | personification | *Angin **berbisik** di telingaku.* |
| **hiperbola** | exaggeration | *Suaranya **membelah langit**.* |
| **litotes** | understatement, modesty | *Mampirlah ke **gubuk** kami.* (= our home) |
| **ironi** | irony | *Rajin sekali, jam sepuluh baru bangun.* |
| **sarkasme** | biting mockery | *Otakmu di mana?* |
| **eufemisme** | euphemism | *tunawisma* instead of *gelandangan*; *meninggal dunia* instead of *mati* |
| **repetisi / anafora** | repetition | ***Kita** bangun negeri, **kita** jaga persatuan, **kita** …* |
| **paralelisme** | parallel structure | *dari rakyat, oleh rakyat, untuk rakyat* |
| **pleonasme** | redundancy (often a mistake!) | *naik ke atas*, *mundur ke belakang* |

### Euphemisms in official and media language
*tunanetra* (blind), *tunarungu* (deaf), *tunakarya* (unemployed), *penyesuaian harga* (price increase), *diamankan* (arrested), *prasejahtera* (poor)

### Litotes as politeness
Javanese-influenced modesty: *Ini cuma **ala kadarnya**.* (It is only something simple.) This is how one talks about one's own food, house or skills.

### Avoiding pleonasm (bahasa baku)
❌ *para hadirin sekalian* → ✅ *hadirin* or *para hadirin*; ❌ *sangat cantik sekali* → ✅ *sangat cantik* / *cantik sekali*
`,
    examples: ["From tomorrow the fuel price will undergo an \"adjustment\" (= increase).", "Please drop by our \"hut\" (modest for: our home).", "The waves chase each other towards the beach (personification)."],
    ex: [
      ["*Silakan mampir ke gubuk kami.* – Which stylistic device?", "litotes", "hiperbola", "ironi", "personifikasi"],
      ["*penyesuaian harga* is usually a euphemism for …", "price increase", "price cut", "price comparison", "price competition"],
      ["Which phrase is a pleonasm?", "naik ke atas", "naik kereta", "naik gaji", "naik daun"],
      ["*Suaranya membelah langit.*", "hiperbola", "litotes", "eufemisme", "paralelisme"],
      "*tuna___* means \"blind\" (euphemism).",
      ["Correct bahasa baku:", "Hadirin yang saya hormati", "Para hadirin sekalian yang saya hormati", "Para hadirin-hadirin", "Hadirin-hadirin sekalian"],
    ],
  },
  'c2-pragmatik': {
    title: "Discourse particles, finely graded",
    summary: "kok, sih, deh, dong, kan, lho, toh, kali, nih/tuh – nuances and effect.",
    body: `
At C2 level it is about the **effect**: the same request sounds different with *dong*, *deh* or *ya*.

| Particle | Basic function | Example | Effect |
|---|---|---|---|
| **kok** | surprise, contradiction of expectation | *Kok belum siap?* | "Why not yet?" – slightly reproachful |
| **sih** | softens questions; "actually" | *Kamu kerja di mana, sih?* | curious, soft |
| | contrast (statement) | *Bagus sih, tapi mahal.* | "nice, yes, but …" |
| **deh** | persuading, granting agreement | *Coba deh!* / *Ya udah deh.* | encouraging / "all right then" |
| **dong** | emphasis, obviousness | *Iya dong!* / *Bantuin dong!* | "but of course!" / pleading |
| **kan** | shared knowledge | *Kan sudah kubilang.* | "I told you so" |
| **lho / loh** | attention, pointing out | *Enak lho!* | "really!", "by the way!" |
| **toh** | concession, "yes but" (Jav.) | *Toh dia juga salah.* | "he is to blame too, after all" |
| **kali** | supposition | *Dia lupa kali.* | "probably" |
| **nih / tuh** | pointing: here / there | *Nih, buat kamu.* | lively, near/far |
| **ah** | dismissal | *Ah, nggak juga.* | "oh, come on" |
| **yuk** | invitation | *Makan yuk!* | "come on, let's …" |

### Combinations
*Coba aja **deh**.* (Just give it a try.) · *Ya **kan**?* (Right?) · *Jangan gitu **dong**!* (Come on, stop that!)

### Register
These particles belong to **spoken and informal** language. In *bahasa baku* they almost completely disappear; *-lah*, *-kah* and *pun* take over part of their function.
`,
    examples: ["Nice, but too expensive.", "Why didn't you say so from the start?", "All right, then I'll come along."],
    ex: [
      ["*Coba ___, enak kok!* – encouraging persuasion:", "deh", "kok", "kali", "toh"],
      ["*Dia lupa ___.* – supposition (\"probably\"):", "kali", "dong", "deh", "yuk"],
      ["*Bagus ___, tapi mahal.* – \"nice, but …\":", "sih", "dong", "yuk", "nih"],
      ["*___ belum selesai? Katanya tadi sudah.* – surprise/reproach:", "Kok", "Deh", "Yuk", "Kali"],
      ["*Kan sudah kubilang.* means:", "I told you so.", "I will say it.", "Tell me.", "I said nothing."],
      ["Invitation \"Come on, let's eat!\" (colloquial):", "Makan yuk!", "Makan kok!", "Makan kali!", "Makan sih!"],
    ],
  },
  'c2-campur-kode': {
    title: "Code-switching, acronyms & language policy",
    summary: "Bahasa Jaksel, abbreviation culture, standardisation by the Badan Bahasa.",
    body: `
### Campur kode / alih kode
In South Jakarta ("**Bahasa Jaksel**") young people mix Indonesian and English:
> *Which is, gue **literally** nggak **expect** dia bakal **come**.*

Typical markers: *which is*, *literally*, *basically*, *prefer*, *even*, *so far*. Many see it as a prestige signal, others mock it. In formal texts it counts as a mistake.

### Acronyms and abbreviations (*akronim*, *singkatan*)
Indonesian forms **syllable acronyms** very productively:
| Acronym | Long form | Meaning |
|---|---|---|
| *pemilu* | pemilihan umum | general election |
| *puskesmas* | pusat kesehatan masyarakat | community health centre |
| *ormas* | organisasi kemasyarakatan | mass organisation |
| *Kemendikbud* | Kementerian Pendidikan dan Kebudayaan | Ministry of Education and Culture |
| *tilang* | bukti pelanggaran | traffic ticket |
| *curhat* | curahan hati | pouring out one's heart |
| *jayus* / *baper* / *mager* | slang acronyms | (see C2 vocabulary) |

Spelling: acronyms from names are capitalised as **proper nouns** (*Kemendikbud*). Common-noun acronyms are written in **lower case** (*pemilu*). Pure letter abbreviations are in capitals: *DPR*, *KPK*, *TNI*.

### Language policy
- The **Badan Bahasa** (Badan Pengembangan dan Pembinaan Bahasa) standardises the language: **KBBI** (dictionary) and **EYD** (spelling, current version EYD V).
- For loanwords there are recommended replacements (*padanan*): *daring* (online), *luring* (offline), *unduh* (download), *unggah* (upload), *gawai* (gadget), *tagar* (hashtag), *pranala* (link), *swafoto* (selfie), *warganet* (netizen).
- Law No. 24/2009 prescribes Indonesian for public signs and contracts, among other things.
`,
    examples: ["The meeting is held online via the following link.", "Please upload the document in PDF format.", "The chair of the KPK gave a statement to journalists."],
    ex: [
      ["Indonesian replacement word for \"online\":", "daring", "luring", "gawai", "unduh"],
      ["Indonesian replacement word for \"selfie\":", "swafoto", "tagar", "pranala", "swadaya"],
      "\"Download\" is called ___ according to the Badan Bahasa.",
      ["What does *puskesmas* stand for?", "pusat kesehatan masyarakat", "pusat keamanan masyarakat", "pusat kesenian masyarakat", "puskesmas is not an acronym"],
      ["Which spelling is correct according to EYD?", "pemilu", "Pemilu (always capitalised)", "PEMILU", "pe-milu"],
      ["*Which is, gue literally capek banget.* is an example of …", "campur kode (code-mixing)", "bahasa baku", "pantun", "krama inggil"],
    ],
  },
};
