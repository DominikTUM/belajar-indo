import type { GrammarEn } from '../../types.ts';

// English text for ../jv/grammar.ts, keyed by lesson id.
export const GRAMMAR_JV_EN: Record<string, GrammarEn> = {
  'jv-undha-usuk': {
    title: 'The speech levels (undha-usuk basa)',
    summary: 'Ngoko, Krama and Krama inggil: who speaks to whom?',
    body: `
Javanese has **speech levels**: depending on your relationship to the person you are talking to, many words change completely.

| Level | When? | "to eat" |
|---|---|---|
| **Ngoko** | with friends, younger people, family, to yourself | *mangan* |
| **Krama** (madya/alus) | with strangers, older or higher-ranking people | *nedha* |
| **Krama inggil** (KI) | for the **actions/things of the respected person** | *dhahar* |

### The golden rule
**Never use krama inggil for yourself!** KI raises the other person. For your own actions towards people you respect there is **krama andhap** (humble): *matur* (to say), *sowan* (to visit), *nyuwun* (to ask).

> ✅ *Bapak **sampun dhahar**?* – Have you (father) eaten yet?
> ✅ *Kula **sampun nedha**.* – I have already eaten.
> ❌ *Kula sampun dhahar.* – (embarrassing: you are elevating yourself)

### Ngoko alus & Krama alus
In practice the levels are mixed: **Ngoko alus** = a ngoko sentence with KI words for the respected person (e.g. among colleagues about the boss). **Krama alus** = krama + KI, the standard towards older people.

### Tip for learners
At first speak **krama** with strangers and older people – Javanese are delighted and forgive mistakes. Many young Javanese themselves only master krama uncertainly!
`,
    examples: ['Have you eaten yet? (ngoko)', 'Have you eaten yet? (krama)', 'Have you eaten yet? (krama alus, very polite)'],
    ex: [
      'You ask your grandmother whether she has eaten yet:',
      'You tell an elderly gentleman: "I have already eaten."',
      'Which level do you use with your younger brother?',
      'Krama inggil of *turu* (to sleep):',
      'Ngoko of *nedha* (to eat): ___',
    ],
  },
  'jv-pronomen': {
    title: 'Pronouns & forms of address',
    summary: 'aku/kula, kowe/sampeyan/panjenengan, Mas/Mbak/Pak/Bu.',
    body: `
| | Ngoko | Krama | Krama inggil |
|---|---|---|---|
| I | **aku** | **kula** | – (*dalem* = humble) |
| you | **kowe** | **sampeyan** | **panjenengan** |
| he/she | **dheweke** | **piyambakipun** | **panjenenganipun** |

### Possessive
Ngoko: **-ku** (my), **-mu** (your), **-(n)e** (his/her, the): *omahku, omahmu, omahe*
Krama: pronoun placed after / **-ipun**: *griya kula, griya panjenengan, griyanipun*

### Forms of address
- **Mas** (young man), **Mbak** (young woman) – also common throughout Indonesia
- **Pak / Bu** – older people
- **Dhik** – younger people
- **Le** (boy), **Nduk** (girl) – affectionate, from older people

**sampeyan** is medium politeness; towards clearly older people or people you respect, **panjenengan** is better.
`,
    examples: ['What is your name? (ngoko)', 'What is your name? (krama alus)', 'My name is Lukas. (krama)'],
    ex: [
      ['"What is your name?" to an older lady (very polite):', 'Asmanipun panjenengan sinten?', 'Jenengmu sapa?', 'Nama kula sinten?', 'Asma kula sapa?'],
      '___ Lukas. (My name is – krama)',
      'omah + -ku → ___ (my house)',
      'Krama of *kowe*:',
      'I (krama)',
    ],
  },
  'jv-negasi': {
    title: 'Yes, no, not & questions',
    summary: 'iya/inggih, ora/mboten, dudu/sanes, durung/dereng, question words.',
    body: `
| | Ngoko | Krama |
|---|---|---|
| yes | *iya* | *inggih* |
| no, not | *ora* | *mboten* (*boten*) |
| not (nouns) | *dudu* | *sanes* |
| not yet | *durung* | *dereng* |
| already | *wis* | *sampun* |
| don't! | *aja* | *sampun* |

### Question words
| | Ngoko | Krama |
|---|---|---|
| what | *apa* | *menapa* (*napa*) |
| who | *sapa* | *sinten* |
| where | *ngendi* | *pundi* |
| when | *kapan* | *kapan* |
| how | *piye* | *pripun* |
| how much | *pira* | *pinten* |
| why | *kenapa* | *kenging menapa* |

### Typical greetings
> *Saking pundi, Mas?* – Where do you come from?
> *Badhe tindak pundi?* – Where are you going? (often just a greeting!)
> Answer: *Mriki kemawon.* – Just over here (evasive, polite).
`,
    examples: ['Yes, that is right. (krama)', "I don't know. (krama: ngertos)", 'How much does it cost? (krama)'],
    ex: [
      'Kula ___ saged. (not – krama)',
      '___ reginipun? (how much – krama)',
      'Sampeyan saking ___? (where from – krama)',
      'Krama of *durung*:',
      'Ngoko of *pripun*:',
    ],
  },
  'jv-aspek': {
    title: 'Aspect & time',
    summary: 'wis/sampun, lagi/saweg, arep/badhe, isih/taksih.',
    body: `
As in Indonesian there are no tenses. Aspect words:

| Meaning | Ngoko | Krama | Indonesian |
|---|---|---|---|
| already | **wis** | **sampun** | sudah |
| not yet | **durung** | **dereng** | belum |
| currently | **lagi** | **saweg** / **nembe** | sedang |
| will/want | **arep** | **badhe** | akan/mau |
| still | **isih** | **taksih** | masih |
| just now | **lagi wae** | **nembe kemawon** | baru saja |
| ever | **tau** | **nate** | pernah |

> *Aku **lagi** mangan.* – I am eating right now.
> *Kula **badhe kesah** dhateng Solo.* – I will travel to Solo. (own action: *kesah* = krama, **not** KI *tindak*)
`,
    examples: ['Father is still asleep. (KI for father)', 'I want to buy rice.', 'Have you ever been to Bali?'],
    ex: [
      'Kula ___ kesah dhateng peken. (will – krama)',
      'Aku ___ mangan. (currently – ngoko)',
      'Krama of *isih*:',
      '"Father is still asleep." (polite)',
      'already (krama)',
    ],
  },
  'jv-afiks': {
    title: 'Verb affixes: N-, di-/dipun-, -ake/-aken, -i',
    summary: 'Javanese verb morphology compared with Indonesian.',
    body: `
| Function | Ngoko | Krama | Indonesian |
|---|---|---|---|
| Active (nasal) | **N-**: *tulis → nulis* | same | meN- |
| Passive 3rd pers. | **di-**: *ditulis* | **dipun-**: *dipunserat* | di- |
| Causative/benefactive | **-ake** | **-aken** | -kan |
| Locative | **-i** | **-i** | -i |
| Possessive/definiteness | **-(n)e** | **-(n)ipun** | -nya |

### Nasal rules (similar to meN-)
- *k* → **ng**: *kirim → ngirim*
- *p* → **m**: *pangan → mangan* (to eat!)
- *t* → **n**: *tulis → nulis*
- *s* → **ny**: *sapu → nyapu* (to sweep)
- *b* → **mb**: *bayar → mbayar*; *d* → **nd**: *delok → ndelok*; *j* → **nj**: *jupuk → njupuk*; *g* → **ngg**: *goreng → nggoreng*
- vowel → **ng**: *ombe → ngombe* (to drink)

### Examples
> *Aku **nukokake** adhiku klambi.* – I buy my younger sibling clothes.
> *Layange wis **dikirim**.* / *Seratipun sampun **dipunkintun**.* – The letter has been sent.
`,
    examples: ['Mother fries tempeh.', 'The/His/Her house is big.', 'Please fetch me that book.'],
    ex: [
      'tulis → active (N-): ___',
      'kirim → active (N-): ___',
      'sapu → active (N-): ___ (to sweep)',
      'Krama passive of *ditulis*:',
      'Indonesian counterpart of *-ake*:',
    ],
  },
  'jv-partikel': {
    title: 'Discourse particles',
    summary: 'ta, ya, lho, kok, wae/kemawon, mbok, je.',
    body: `
Javanese particles also colour the Indonesian of many speakers.

| Particle | Function | Example |
|---|---|---|
| **ta / to** | confirmation question | *Kowe wis mangan, ta?* – You have eaten already, haven't you? |
| **ya** | soft, agreement | *Aku lunga dhisik, ya.* – I'll be off, okay. |
| **lho** | pointing out, surprise | *Iki enak lho!* – This is really tasty! |
| **kok** | surprise | *Kok wis teka?* – How come you're already here? |
| **wae / kemawon** | only, just | *Teh wae.* / *Teh kemawon.* – Just tea. |
| **mbok** | urging (do just…) | *Mbok ya sinau!* – Do study for once! |
| **je** | justification (Yogya) | *Aku ora iso, sibuk je.* – I can't, I'm busy, you see. |
| **ki** | this here, topic | *Iki ki apa?* – What is this here, actually? |
| **dhisik / rumiyin** | first, beforehand | *Kula pamit rumiyin.* – I'll take my leave (first). |

### Polite farewell formula
*Kula **nyuwun pamit** rumiyin.* – I ask to be allowed to take my leave.
`,
    examples: ["Well, why is it so quiet?", 'Please, just go ahead and drink.', "I'll take my leave then, okay."],
    ex: [
      ['*Iki enak lho!*', 'This is really tasty!', 'Is this tasty?', 'This is not tasty.', 'Make this tasty!'],
      'Teh ___. (only – krama)',
      'Teh ___. (only – ngoko)',
      'Saying a polite goodbye:',
      ['*Kok* expresses:', 'surprise', 'agreement', 'prohibition', 'future'],
    ],
  },
  'jv-andhap': {
    title: 'Krama andhap: making yourself modest',
    summary: 'matur, sowan, nyuwun, ngaturi, ndherek – humble verbs.',
    body: `
**Krama inggil** raises the other person. **Krama andhap** lowers your own action when it is **directed at a person you respect**.

| Meaning | Ngoko | Krama andhap (own action → superior) | Krama inggil (action of the superior) |
|---|---|---|---|
| to say | *kandha* | **matur** | *ngendika* |
| to visit | *nekani* | **sowan** | *tindak/rawuh* |
| to ask for | *njaluk* | **nyuwun** | *ngersakaken* |
| to give | *menehi* | **ngaturi / nyaosi** | *maringi* |
| to accompany | *melu* | **ndherek** | *nderekaken* |
| to ask (question) | *takon* | **nyuwun pirsa** | *ndangu* |

> *Kula badhe **matur** dhateng Bapak.* – I would like to tell you (father/sir) something.
> *Bapak **ngendika** menawi…* – The gentleman said that …
> *Kula **sowan** dhateng dalemipun Simbah.* – I visit grandmother (in her house).

Note: *dalem* (the house of a respected person) stands for the other person's house, *griya kula* for your own.
`,
    examples: ["May I ask where Mr. Harjo's house is?", 'Tomorrow I will visit (you).', 'Excuse me, may I pass?'],
    ex: [
      ['"I would like to tell the teacher something."', 'Kula badhe matur dhateng Bapak Guru.', 'Kula badhe ngendika dhateng Bapak Guru.', 'Aku arep kandha Bapak Guru.', 'Kula badhe dhawuh dhateng Bapak Guru.'],
      ['"The teacher said …"', 'Bapak Guru ngendika…', 'Bapak Guru matur…', 'Bapak Guru nyuwun…', 'Bapak Guru sowan…'],
      'Kula ___ pirsa… (May I ask…)',
      'Politely passing someone:',
      ['Whose house is *dalem* (KI)?', "a respected person's house", 'my own house', 'only a palace', 'a guesthouse'],
    ],
  },
};

export const CANDO_JV_EN: Record<string, string[]> = {
  A1: [
    'I can read all 20 basic letters of the Aksara Jawa.',
    'I can introduce myself in Krama.',
    'I know the difference between Ngoko, Krama and Krama inggil.',
    'I can greet, thank and ask for permission politely (kula nuwun, nuwun sewu).',
  ],
  A2: [
    'I can read and write simple words with vowel marks and pasangan.',
    'I can have simple conversations in Ngoko with friends.',
    'I choose the right level for everyday verbs (eat, sleep, go).',
    'I can ask for prices in Krama at the market.',
  ],
  B1: [
    'I can read short texts in Aksara Jawa (street signs, names).',
    'I use Krama andhap and Krama inggil correctly.',
    'I understand simple Javanese conversations and particles.',
    'I can say goodbye and thank someone politely in Krama alus.',
  ],
};
