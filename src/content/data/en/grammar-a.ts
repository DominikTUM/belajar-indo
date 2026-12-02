import type { GrammarEn } from '../../types.ts';

// English text for ../id/grammar-a.ts, keyed by lesson id.
export const GRAMMAR_A_EN: Record<string, GrammarEn> = {
  aussprache: {
    title: 'Pronunciation & spelling',
    summary: 'Indonesian is written almost exactly as it is spoken.',
    body: `
Indonesian spelling (EYD) is very regular. A few letters sound different from English:

| Letter | Pronunciation | Example |
|---|---|---|
| **c** | like *ch* in "church" | *cari* "to search" |
| **j** | like English *j* in "jam" | *jalan* "street" |
| **y** | like English *y* in "yes" | *saya* "I" |
| **ng** | like in "sing" (also at the start of a word!) | *ngantuk* "sleepy" |
| **ny** | like *ny* in "canyon" | *nyamuk* "mosquito" |
| **r** | rolled or tapped r | *rumah* "house" |
| **s** | always voiceless (like in "sun") | *saya* |
| **h** | audible at the end of a word | *rumah* |
| **k** | glottal stop at the end of a word (unreleased) | *tidak* |

### The letter e
The *e* has **two pronunciations** that are not distinguished in writing:
- **Schwa** (ə) as in English "about": *besar*, *empat*, *sekolah*
- **é** as in "day" (without the glide): *enak*, *sore*, *meja*

Tip: learn every word with audio. Dictionaries often mark é with an accent.

### Stress
Usually on the **second-to-last** syllable, but weak. That makes Indonesian sound "even".
`,
    examples: ['to search (cha-ri)', 'to go for a walk (ja-lan)', 'to sing', 'to have coffee (colloquial)'],
    ex: [
      ['How is the "c" in *cantik* pronounced?', 'like "ch" in "church"', 'like k', 'like ts', 'like s'],
      ['How is the "j" in *jam* pronounced?', 'like English "j"', 'like English "y"', 'like "kh"', 'like "sh"'],
      'Which letter sounds like the English "y"?',
      'In which word is the e a schwa (as in "about")?',
      ['How is *k* at the end of a word (e.g. *tidak*) usually pronounced?', 'as a glottal stop', 'like "kh"', 'like g', 'not at all'],
    ],
  },
  satzbau: {
    title: 'Sentence structure: S–P–O and no "to be"',
    summary: 'Subject–predicate–object; nouns and adjectives need no verb "to be".',
    body: `
The basic sentence follows **subject – predicate – object**, just like an English main clause:

> *Saya makan nasi.* – I eat rice.

### No "to be" needed
In noun or adjective sentences the verb **"to be" is simply missing**:

- *Saya guru.* – I (am a) teacher.
- *Rumahnya besar.* – His/her house (is) big.
- *Dia di kantor.* – He/She (is) at the office.

In formal texts **adalah** sometimes appears before nouns (*Jakarta adalah ibu kota Indonesia*), but never before adjectives.

### No conjugation
Verbs do **not** change for person or tense: *saya makan, dia makan, mereka makan*. Time comes from context or time words (→ the aspect lesson).

### No articles
There are no articles. *buku* = a book / the book / books. If needed, definiteness is shown with *itu/ini* or *-nya*.
`,
    examples: ['I am a student.', 'The coffee is hot.', 'They drink tea.', 'My mother is at the market.'],
    ex: [
      'I drink coffee.',
      'He/She is my teacher.',
      'I am German.',
      'The house is big.',
      'Which sentence is correct?',
      'Dia ___ di Berlin. (lives)',
    ],
  },
  pronomen: {
    title: 'Personal pronouns & forms of address',
    summary: 'saya/aku, kamu/Anda, dia, kami vs. kita, mereka – and addressing people with Pak/Bu.',
    body: `
| | neutral/polite | familiar |
|---|---|---|
| I | **saya** | **aku** |
| you (sg.) | **Anda** (formal), name/title | **kamu** |
| he, she | **dia** / **ia** (written) | dia |
| we (excl.) | **kami** | |
| we (incl.) | **kita** | |
| you (pl.) | **kalian** | |
| they | **mereka** | |

### kami vs. kita
- **kami** = we *without* the person addressed: *Kami dari Jerman* (we – not you).
- **kita** = we *including* the person addressed: *Ayo kita makan!* (you and I).

### Address in practice
Indonesians often avoid pronouns and use **kinship terms or titles**:
- **Bapak / Pak** (older/respected men), **Ibu / Bu** (women)
- **Mas** (young man, Javanese), **Mbak** (young woman, Javanese), **Kak** (older sibling, general)

> *Pak, mau ke mana?* – Where would you like to go, sir?

**Anda** sounds rather stiff in conversation (advertising, forms).
`,
    examples: ['We live in Germany, where do you live?', "Let's go together, okay!", 'How much is this (said to a woman)?'],
    ex: [
      'You say to your friend: "Let\'s go!"',
      'You tell a hotel employee: "We (my wife and I) are from Germany."',
      'How do you politely address an older man?',
      '___ dari mana? (you all)',
      'They are my friends.',
    ],
  },
  verneinung: {
    title: 'Negation: tidak, bukan, belum, jangan',
    summary: 'tidak negates verbs/adjectives, bukan negates nouns.',
    body: `
| Word | negates | Example |
|---|---|---|
| **tidak** (colloq. *nggak, gak*) | verbs, adjectives | *Saya **tidak** makan daging.* |
| **bukan** | nouns, pronouns | *Dia **bukan** guru.* |
| **belum** | "not yet" | *Saya **belum** makan.* |
| **jangan** | prohibition | ***Jangan** merokok!* |

### Rule of thumb
Ask yourself: is a **thing/person** after the negation → *bukan*. An **action/quality** → *tidak*.

### bukan as a tag question
*…, **bukan**?* (colloq. *kan?*) = "…, right?"
> *Kamu orang Jerman, bukan?* – You are German, aren't you?

### belum instead of tidak
To questions with *sudah* one politely answers **belum** (not yet), even if one has no plan to do it – it sounds more optimistic.
`,
    examples: ["I don't like durian.", "This isn't coffee, it's tea.", 'Already married? – Not yet.', "Don't worry!"],
    ex: [
      'Saya ___ lapar. (not)',
      'Itu ___ mobil saya. (not)',
      'Dia ___ datang. (not yet)',
      '___ lupa, ya! (don\'t – prohibition)',
      ['Which negation? "He is not a doctor."', 'Dia bukan dokter.', 'Dia tidak dokter.', 'Dia belum dokter.', 'Dia jangan dokter.'],
      "I don't understand.",
    ],
  },
  fragen: {
    title: 'Asking questions',
    summary: 'Question words, apakah and intonation questions.',
    body: `
### Yes/no questions
1. **Intonation** (spoken): *Kamu lapar?* ↗
2. **apakah** at the start of the sentence (formal/written): *Apakah Anda lapar?*
3. Colloquially also just **apa**: *Apa kamu lapar?*

### Question words
| | |
|---|---|
| **apa** | what |
| **siapa** | who |
| **di mana / ke mana / dari mana** | where / where to / where from |
| **kapan** | when |
| **berapa** | how much / how many (numbers, price, time) |
| **bagaimana** | how (manner) |
| **mengapa / kenapa** | why |
| **yang mana** | which |

### Position
Question words can stand **at the beginning or at the end**:
- *Siapa nama Anda?* = *Nama Anda siapa?*
- *Kamu mau ke mana?*

### Ask for names with *siapa*!
> *Siapa nama Anda?* (lit. "Who is your name?") – not *apa*.
`,
    examples: ['Is the shop open?', 'How old are you?', 'What time is it now?', 'Which one is yours?'],
    ex: [
      '___ nama Anda? (What is your name?)',
      'Kamu tinggal di ___? (where)',
      '___ harganya? (how much)',
      '___ kabarnya? (how)',
      '"Where do you come from?"',
      'When are you coming?',
    ],
  },
  attribution: {
    title: 'Word order: the head noun comes first',
    summary: 'The main noun stands first: rumah besar, rumah saya, rumah itu.',
    body: `
Indonesian follows the **D-M principle** (*Diterangkan – Menerangkan*, "explained – explaining"): first the **head noun**, then everything that describes it.

| English | Indonesian |
|---|---|
| big house | *rumah **besar*** |
| my house | *rumah **saya*** |
| this house | *rumah **ini*** |
| my big house | *rumah besar saya* |
| this big house | *rumah besar ini* |
| Bahasa Indonesia | "language of Indonesia" |

### Possession
- Simply attach the pronoun at the end: *buku saya*, *mobil dia*
- Short forms: **-ku** (my), **-mu** (your), **-nya** (his/her): *bukuku, bukumu, bukunya*
- Persons: *rumah Budi* = Budi's house

### -nya as "the"
**-nya** often marks something known: *Kopinya enak.* "The coffee is tasty." (the one we're drinking)

### Order: noun – adjective – owner – ini/itu
> *mobil merah saya itu* – that red car of mine
`,
    examples: ['This is my room.', 'This room is big. (sentence!)', 'I like your red shirt.', 'How much is the price?'],
    ex: [
      'This is my new house.',
      'my friend',
      'this book',
      ['"This is my car." vs. "This car is mine." – Which sentence means "This is my car"?', 'Ini mobil saya.', 'Mobil ini saya.', 'Mobil saya ini.', 'Saya mobil ini.'],
      'Nama___ siapa? (his/her name)',
      'That black coffee is tasty.',
    ],
  },
  aspekt: {
    title: 'Time without conjugation: sudah, sedang, akan, belum',
    summary: 'Aspect words and time expressions instead of tenses.',
    body: `
Indonesian verbs have **no tenses**. Time is expressed through **context**, **time expressions** or **aspect markers**:

| Marker | Meaning | Example |
|---|---|---|
| **sudah** (colloq. *udah*) | already, completed | *Saya **sudah** makan.* |
| **sedang** | currently (in progress) | *Dia **sedang** tidur.* |
| **lagi** (colloq.) | currently | *Aku **lagi** masak.* |
| **akan** | will (future) | *Kami **akan** pergi.* |
| **mau** | want to / about to | *Saya **mau** pulang.* |
| **belum** | not yet | *Dia **belum** datang.* |
| **masih** | still | *Dia **masih** tidur.* |
| **baru** | just (now) | *Saya **baru** tiba.* |
| **pernah** | ever (experience) | *Saya **pernah** ke Bali.* |

### Time expressions are often enough
> *Kemarin saya ke pasar.* – Yesterday I went to the market.
> *Besok saya ke pasar.* – Tomorrow I'm going to the market.

When the time is clear, no marker is needed.
`,
    examples: ['Eaten yet? – Yes, already.', "I'm currently learning Indonesian.", "Next year I'll go to Yogya.", 'Have you ever eaten durian?'],
    ex: [
      'Saya ___ makan. (already)',
      'Dia ___ tidur, jangan berisik. (currently)',
      'Besok kami ___ pergi ke Bandung. (will)',
      'Saya ___ ke Lombok. (never been)',
      '"He is still sleeping."',
      'I have already eaten.',
    ],
  },
  praepositionen: {
    title: 'Place prepositions: di, ke, dari',
    summary: 'di = where, ke = where to, dari = where from.',
    body: `
| | Question | Meaning |
|---|---|---|
| **di** | *di mana?* | location (in, at, on) |
| **ke** | *ke mana?* | direction (to, towards) |
| **dari** | *dari mana?* | origin (from) |

> *Saya **di** Jakarta.* – I am in Jakarta.
> *Saya pergi **ke** Jakarta.* – I am going to Jakarta.
> *Saya **dari** Jakarta.* – I come from Jakarta.

### Precise locations
With place nouns: *di **atas** meja* (on the table), *di **dalam** tas* (in the bag), *ke **luar** rumah* (out of the house), *dari **belakang*** (from behind).

More: *depan* (in front of), *belakang* (behind), *samping/sebelah* (next to), *bawah* (under), *antara* (between).

### Watch the spelling
The preposition **di** is written **separately** (*di rumah*), whereas the passive prefix **di-** is written **together** (*dimakan*). A common mistake even among native speakers!

### ke without a verb
*ke* often suffices on its own: *Saya ke pasar.* – I'm going to the market.
`,
    examples: ['The key is on the table.', "We're going to the beach tomorrow.", 'He/She has just come back from the office.'],
    ex: [
      'Saya tinggal ___ Berlin.',
      'Besok saya pergi ___ Bali.',
      'Dia ___ Belanda. (comes from)',
      'Kucing itu di ___ meja. (under)',
      ['Which spelling is correct? "in the house"', 'di rumah', 'dirumah', 'di-rumah', 'dirumahnya'],
      'Where are you going?',
    ],
  },
  zahlen: {
    title: 'Numbers & classifiers',
    summary: 'Numbers form with belas, puluh, ratus, ribu; classifiers orang, buah, ekor.',
    body: `
### Numbers
1–10: *satu, dua, tiga, empat, lima, enam, tujuh, delapan, sembilan, sepuluh*

- **11–19**: number + **belas** → *dua belas* (12). Note: 11 = **sebelas**
- **Tens**: number + **puluh** → *tiga puluh* (30)
- **100** = **seratus**, 1000 = **seribu**, 1 million = **satu juta**
- The prefix **se-** = "one": *sepuluh, seratus, seribu*

> 2,575 = *dua ribu lima ratus tujuh puluh lima*

### Ordinal numbers
**ke-** + number: *kedua* (second), *ketiga*. Exception: *pertama* (first). They stand **after** the noun: *hari pertama* (the first day).

### Classifiers (counting words)
When counting things, a classifier often stands between the number and the noun:
| Classifier | for | Example |
|---|---|---|
| **orang** | people | *tiga orang guru* |
| **ekor** | animals | *dua ekor kucing* |
| **buah** | things (general) | *sebuah rumah* |
| **biji** | small round things | *dua biji telur* |
| **lembar** | sheets, paper | *selembar kertas* |
| **potong** | pieces | *sepotong kue* |

In everyday speech the classifier is often dropped: *dua kopi*.
`,
    examples: ['I have two younger siblings.', 'The price is fifty thousand.', 'This is my first visit.'],
    ex: [
      'twelve',
      'eleven',
      'forty-five',
      'one hundred',
      'Dia punya tiga ___ kucing. (classifier for animals)',
      ['"the second day"', 'hari kedua', 'kedua hari', 'dua hari', 'hari dua'],
    ],
  },
  mehrzahl: {
    title: 'Plural & quantity words',
    summary: 'Plural through context, reduplication or banyak/beberapa/para.',
    body: `
Nouns have **no plural form**. *buku* = book or books. Plural is expressed by:

1. **Context / numbers**: *dua buku* (not *buku-buku*!)
2. **Quantity words**: *banyak* (many), *beberapa* (some), *semua* (all), *setiap* (every), *para* (the, for groups of people)
3. **Reduplication** (doubling) for variety/generality: *anak-anak* (children), *buku-buku* (books)

### Important
After numbers or quantity words **no** doubling:
- ✅ *banyak orang* — ❌ *banyak orang-orang*
- ✅ *tiga anak* — ❌ *tiga anak-anak*

### para
Only for people, often formal: *para tamu* (the guests), *para mahasiswa*.
`,
    examples: ['The children are playing outside.', 'There are many tourists in Bali.', 'The guests have already arrived.'],
    ex: [
      '"many people"',
      '"three children"',
      '___ tamu dimohon duduk. (the guests – formal)',
      'some friends',
      'all people',
    ],
  },
  'ada-punya': {
    title: 'ada & punya: there is / to have',
    summary: 'ada = to exist/be there; punya = to own.',
    body: `
### ada
- **there is/are**: *Ada banyak warung di sini.*
- **to be there / present**: *Pak Budi ada?* – Is Mr. Budi in?
- **to have** (colloq., availability): *Ada kamar kosong?* – Do you have a free room?
- Negated: **tidak ada** (there isn't / is not there)

### punya / mempunyai / memiliki
- **punya** = to have, to own (neutral): *Saya punya mobil.*
- **mempunyai**, **memiliki** = formal
- **punya** also for ownership: *Ini punya siapa?* – Whose is this?

### Typical chunks
- *Ada apa?* – What's the matter?
- *Tidak ada apa-apa.* – Nothing.
- *Ada yang bisa saya bantu?* – Can I help you?
`,
    examples: ['There are two beds in the room.', "Sorry, Mr. Andi isn't here.", 'Do you have time tomorrow?'],
    ex: [
      '___ toilet di sini? (Is there)',
      'Saya ___ dua anak. (have)',
      '"What\'s the matter?"',
      'There is no water.',
      'Whose is this?',
    ],
  },
  ber: {
    title: 'The prefix ber-',
    summary: 'Intransitive verbs: to do, to have, to be in a state.',
    body: `
**ber-** mostly forms **intransitive** verbs (without a direct object).

### Meanings
| Meaning | Example |
|---|---|
| to perform an activity | *main* → **bermain** (to play), *kerja* → **bekerja** |
| to have/possess something | *anak* → **beranak** (to have children), *nama* → **bernama** (to be named) |
| to wear/use something | *sepeda* → **bersepeda** (to cycle), *baju* → **berbaju** |
| state | *beda* → **berbeda**, *bahaya* → **berbahaya** |
| reciprocal | *temu* → **bertemu** (to meet), *kenal* → **berkenalan** |
| number/group | *dua* → **berdua** (two together) |

### Forms
- **ber-** standard: *berjalan, berbicara*
- **be-** before *r* and before syllables with *-er-*: *bekerja, beternak, berenang* (ber+renang)
- **bel-** only in *belajar* (← *ajar*)

### Colloquial speech
In speech *ber-* is often dropped: *kerja, jalan, main*.
`,
    examples: ['I work in the hospital.', 'We speak Indonesian.', 'They went together (the two of them).', 'The hotel is called Melati.'],
    ex: [
      'Anak-anak ___ di taman. (play)',
      'Saya ___ di kantor pos. (work)',
      'Saya ___ bahasa Indonesia. (teach/learn: ajar)',
      'Dia suka ___ di laut. (swim)',
      ['What does *bersepeda* mean?', 'to cycle', 'to buy a bicycle', 'to repair a bicycle', 'to sell a bicycle'],
      "We'll meet tomorrow.",
    ],
  },
  men: {
    title: 'The prefix meN- and nasal rules',
    summary: 'Active verbs; the nasal adapts to the initial sound.',
    body: `
**meN-** forms **active**, mostly transitive verbs. The *N* stands for a nasal that adapts to the first sound of the root. **The voiceless sounds k, p, t, s drop out!**

| Root begins with | Prefix | Example |
|---|---|---|
| l, m, n, r, w, y, ny, ng | **me-** | *lihat* → **melihat**, *masak* → **memasak** |
| b, f, v | **mem-** | *beli* → **membeli** |
| **p** (drops) | **mem-** | *pakai* → **memakai** |
| c, d, j, z | **men-** | *cari* → **mencari**, *dengar* → **mendengar** |
| **t** (drops) | **men-** | *tulis* → **menulis** |
| **s** (drops) | **meny-** | *sewa* → **menyewa** |
| vowel, g, h, kh | **meng-** | *ambil* → **mengambil**, *ganggu* → **mengganggu** |
| **k** (drops) | **meng-** | *kirim* → **mengirim** |
| one syllable | **menge-** | *cat* → **mengecat**, *bom* → **mengebom** |

### Mnemonic: "K-P-T-S drop out"
### Think backwards
If you look up *menulis* in the dictionary, you have to find the root *tulis*. The app automatically shows you the root in the **word analysis**.

### Colloquial speech
In speech often just the nasal: *nulis, nyari, ngirim*, or without any prefix: *tulis, cari*.
`,
    examples: ['He/She writes a letter.', "I'm looking for the key.", 'We rent a car.', 'Mother cooks in the kitchen.'],
    ex: [
      'Saya ___ buku. (read)',
      'Dia ___ pesan. (send)',
      'Kami ___ kamar. (rent)',
      'Ayah ___ mobil baru. (buy)',
      'Saya ___ teman di bandara. (wait for)',
      'Dia ___ baju batik. (wear)',
      'What is the root of *menolong*?',
    ],
  },
  imperativ: {
    title: 'Imperative & polite requests',
    summary: 'tolong, silakan, mohon, coba, ayo, jangan and -lah.',
    body: `
The bare imperative (*Duduk!*) sounds curt. People use **politeness words**:

| Word | Function | Example |
|---|---|---|
| **tolong** | please (do me a favour) | *Tolong tutup pintunya.* |
| **silakan** | please (offer, permission) | *Silakan duduk.* |
| **mohon** | please (very formal) | *Mohon tunggu sebentar.* |
| **coba** | try / just | *Coba lihat ini.* |
| **ayo / mari** | let's | *Ayo makan!* |
| **jangan** | don't! | *Jangan lupa!* |
| **-lah** | softens the command | *Duduklah.* |
| **dong / deh** (colloq.) | emphasis / persuasion | *Cepat dong!*, *Coba deh!* |

### meN- verbs in the imperative
In imperatives **meN-** is usually dropped: *membaca* → **Baca!**, *menulis* → **Tulis!**

### tolong vs. silakan
- **tolong**: the person addressed does *you* a favour.
- **silakan**: you *offer* them something or give permission.
`,
    examples: ['Please help me.', 'Please come in.', 'We apologise for the delay.', 'Please do not smoke here.'],
    ex: [
      'You ask the waiter for the bill:',
      'You offer a guest a seat:',
      '___ lupa bawa paspor! (don\'t forget!)',
      '___ kita pergi sekarang! (Come on, let\'s)',
      'Please wait a moment.',
    ],
  },
  vergleich: {
    title: 'Comparisons: lebih, paling, se-, sama',
    summary: 'Comparative, superlative and equality.',
    body: `
| | Pattern | Example |
|---|---|---|
| Comparative | **lebih** + adj. + **dari(pada)** | *Bali **lebih** kecil **dari** Jawa.* |
| Less | **kurang** + adj. + **dari** | *Ini **kurang** pedas.* |
| Superlative | **paling** + adj. | *Ini yang **paling** enak.* |
| Superlative (formal) | **ter-** + adj. | *gunung **ter**tinggi* |
| Equality | **se-** + adj. | *Dia **se**tinggi saya.* |
| Equality | **sama** + adj. + **dengan** | *Dia **sama** tinggi **dengan** saya.* |

### Note: ter-
*ter-* + adjective = superlative (*terbesar*, *termurah*). But *ter-* also has other meanings (→ B1).

### Intensification
- *semakin/makin* + adj.: *makin mahal* – more and more expensive
- *Semakin … semakin …*: the more … the more … (→ B2)
`,
    examples: ['This coffee is better than that coffee.', 'Jakarta is the biggest city in Indonesia.', 'My younger sibling is as tall as I am.'],
    ex: [
      'Mobil ini ___ mahal dari mobil itu. (more)',
      'Ini restoran ___ enak di kota. (most)',
      'Gunung Jaya Wijaya adalah gunung ___ di Indonesia. (highest, with ter-)',
      'He is as tall as I am.',
      'The bus is cheaper than the train.',
    ],
  },
  yang: {
    title: 'yang: relative clauses and emphasis',
    summary: 'yang = "who/which/that", links a noun with a description.',
    body: `
**yang** links a noun with a closer description – like an English relative pronoun.

### 1. Relative clause
> *Orang **yang** duduk di sana guru saya.* – The person **who** is sitting over there is my teacher.

### 2. Emphasising / distinguishing an adjective
> *Saya mau **yang** merah.* – I want **the red one**.
> *rumah **yang** besar* – the house that is big (as opposed to others)

### 3. With question words
> *Yang mana?* – Which one?
> *Siapa **yang** datang?* – Who (is the one who) came?

### 4. With several adjectives
> *rumah besar **yang** bagus* – big, nice house

### Important
Relative clauses with *yang* refer to the **subject** of the relative clause. For "the book that I am reading" you use passive type 2: *buku **yang** saya baca* (→ B1).
`,
    examples: ['The book you gave me is very good.', 'Who wants coffee?', "I'm looking for something cheaper."],
    ex: [
      'Orang ___ tinggal di sebelah ramah sekali.',
      '"I want the blue one."',
      'Siapa ___ memasak hari ini?',
      'The clever child is my younger sibling.',
      'Which one?',
    ],
  },
  konjunktionen: {
    title: 'Conjunctions: connecting sentences',
    summary: 'dan, atau, tetapi, karena, jadi, kalau, waktu, supaya, sebelum, sesudah.',
    body: `
| Conjunction | Meaning |
|---|---|
| **dan** | and |
| **atau** | or |
| **tetapi / tapi** | but |
| **karena** | because |
| **jadi** | so, therefore |
| **kalau / jika** | if, when |
| **waktu / ketika** | when, while |
| **supaya / agar** | so that |
| **sebelum** | before |
| **sesudah / setelah** | after |
| **lalu / kemudian** | then, afterwards |
| **sambil** | while (simultaneous, same subject) |

### Word order stays the same!
Unlike in German, the word order does **not** change in the subordinate clause:
> *Saya tidak datang **karena** saya sakit.* – … because I was ill.

### sambil
Two activities at the same time by the same person:
> *Dia makan **sambil** menonton TV.* – He/She eats while watching TV.
`,
    examples: ["If it rains, we won't go.", 'When I was little, I lived in a village.', 'Study diligently so that you pass.'],
    ex: [
      'Saya mau ikut, ___ saya tidak punya uang. (but)',
      'Dia tidak masuk kerja ___ sakit. (because)',
      '___ sudah sampai, telepon saya, ya. (when)',
      'Cuci tangan ___ makan. (before)',
      'Dia menyanyi ___ memasak. (while, simultaneously)',
      'Coffee or tea?',
    ],
  },
  uhrzeit: {
    title: 'Time, dates & time expressions',
    summary: 'jam berapa?, setengah, lewat, kurang, tanggal, tadi/nanti.',
    body: `
### Telling the time
- **Jam berapa?** – What time is it?
- *jam tiga* – 3 o'clock; *pukul tiga* – 3 o'clock (formal)
- *jam tiga **lewat** sepuluh* – 3:10
- *jam tiga **kurang** sepuluh* – 2:50
- *jam **setengah** empat* – **3:30** (half to four – as in German, not "half past"!)
- *jam tiga **seperempat*** – 3:15

### Parts of the day
*pagi* (until about 11), *siang* (11–15), *sore* (15–18), *malam* (from 18):
> *jam tujuh malam* – 7 p.m.

### Duration
**jam** = hour: *dua jam* – two hours. Distinguish: *jam dua* (2 o'clock) vs. *dua jam* (2 hours)!

### Dates
*tanggal 17 Agustus 1945*. Months: *Januari, Februari, Maret, April, Mei, Juni, Juli, Agustus, September, Oktober, November, Desember*.

### Relative time
*tadi* (earlier), *nanti* (later), *kemarin* (yesterday), *besok* (tomorrow), *lusa* (the day after tomorrow), *minggu lalu* (last week), *bulan depan* (next month)
`,
    examples: ["It's now half past seven (7:30).", 'I work eight hours a day.', 'This morning I went to the market.'],
    ex: [
      ['What does *jam setengah lima* mean?', '4:30', '5:30', '5:15', '4:15'],
      '"two hours"',
      'Jam ___ sekarang? (how much)',
      'next week',
      '*jam enam kurang seperempat*',
    ],
  },
  modal: {
    title: 'Modal verbs',
    summary: 'bisa, dapat, boleh, harus, perlu, mau, ingin, mungkin.',
    body: `
| Word | Meaning | Example |
|---|---|---|
| **bisa** | can (ability, possibility) | *Saya **bisa** berenang.* |
| **dapat** | can (formal) | *Anda **dapat** membayar di kasir.* |
| **boleh** | may | ***Boleh** saya masuk?* |
| **harus** | must | *Saya **harus** pergi.* |
| **perlu** | to need, to have to (necessity) | *Kamu tidak **perlu** datang.* |
| **mau** | to want | *Saya **mau** pulang.* |
| **ingin** | to wish (more formal) | *Saya **ingin** belajar.* |
| **mungkin** | maybe, possible | ***Mungkin** dia lupa.* |
| **sebaiknya** | had better | ***Sebaiknya** kamu istirahat.* |

### Negation
- *tidak bisa* – cannot
- *tidak boleh* – may not
- *tidak perlu* / *tidak usah* – do not have to, not necessary
- *tidak harus* – not necessarily have to

### Careful
"You don't have to come" = *Kamu **tidak perlu** datang* (not *tidak harus*, which sounds like "not necessarily").
`,
    examples: ['May I borrow a pen?', "Don't go to any trouble.", 'I would like to live in Indonesia.'],
    ex: [
      '___ saya merokok di sini? (may)',
      'Saya ___ bicara bahasa Inggris. (can)',
      'Kamu tidak ___ bayar. (don\'t have to – not necessary)',
      'Saya ___ pulang sekarang. (must)',
      'Maybe tomorrow.',
      '"You had better go to the doctor."',
    ],
  },
  'partikel-a2': {
    title: 'Small words: juga, saja, lagi, masih, sudah … belum',
    summary: 'Common adverbs and answer patterns.',
    body: `
| Word | Meaning | Example |
|---|---|---|
| **juga** | also (stands **after** the word it refers to!) | *Saya **juga** suka.* |
| **saja** (colloq. *aja*) | only; just | *Teh **saja**.* – Just tea. |
| **lagi** | again, (some) more | *Satu **lagi**!* – One more! |
| **masih** | still | *Masih ada?* – Is there still some? |
| **sudah … belum?** | already … or not yet? | *Sudah makan **belum**?* |
| **kok** | how come | *Kok sepi?* |
| **ya** | right? / okay | *Besok, **ya**.* |

### Answering yes/no questions
Indonesian often answers with the **verb** instead of *ya*:
> *Sudah makan? – **Sudah**.* / *– **Belum**.*
> *Bisa? – **Bisa**.* / *– **Tidak bisa**.*
> *Ada? – **Ada**.* / *– **Tidak ada**.*

### saja for indifference
*Apa **saja*** – anything; *di mana **saja*** – anywhere; *siapa **saja*** – anyone
`,
    examples: ['I want nasi goreng too.', 'What do you want to eat? – Anything.', 'Are you finished yet?'],
    ex: [
      'Saya ___ dari Jerman. (also)',
      'Air putih ___. (only)',
      'Satu ___, ya! (one more)',
      ['Answer to *Bisa datang besok?* (yes)', 'Bisa.', 'Ya bisa tidak.', 'Ada.', 'Sudah.'],
      'Anywhere.',
    ],
  },
};
