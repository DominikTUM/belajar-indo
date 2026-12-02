# Belajar – Documentation

[Deutsch](../de/README.md) · **English** · [← back to the project](../../README.en.md)

Belajar is a self-hosted learning app for **Bahasa Indonesia (A1–C1)**, the **Aksara Jawa** script and **Basa Jawa**. This page walks you through the app; the pictures show the English interface (the German version is in the [German documentation](../de/README.md)).

| Page | Contents |
|---|---|
| [Feature tour](#feature-tour) | A walk through all areas (this page) |
| [Setup & operation](setup.md) | Installation, Docker, environment variables, passkeys, AI tutor |
| [Content & translations](content.md) | Extending the content, translating, adding languages |
| [Architecture](architecture.md) | Structure, data flow, offline mode, tests |

## Feature tour

### Signing in: passkey or password

Sign-in uses **passkeys** by default (fingerprint, Face ID or PIN), with a password as an alternative. At the top right you switch between **Deutsch** and **English**; the language is taken from the browser on first start.

<table><tr><td align="center" valign="top"><img src="../screenshots/en/login.png" width="210" alt="Sign-in with language switch"><br><sub>Sign-in with language switch</sub></td><td align="center" valign="top"><img src="../screenshots/en/dashboard.png" width="210" alt="Home with daily goal"><br><sub>Home with daily goal</sub></td><td align="center" valign="top"><img src="../screenshots/en/settings.png" width="210" alt="Settings, including language"><br><sub>Settings, including language</sub></td></tr></table>

### Daily review (FSRS)

A session mixes due and new cards from all areas. Intervals follow the **FSRS** learning algorithm: every card comes back shortly before you would forget it. Under the rating buttons you see when the card will return for each answer.

<table><tr><td align="center" valign="top"><img src="../screenshots/en/review-front.png" width="210" alt="Card: Indonesian → English"><br><sub>Card: Indonesian → English</sub></td><td align="center" valign="top"><img src="../screenshots/en/review-back.png" width="210" alt="Revealed, with example sentence and rating"><br><sub>Revealed, with example sentence and rating</sub></td></tr></table>

You rate by tap or keyboard. Productive cards (“type the Indonesian translation”) are only unlocked once recognition is solid.

### Indonesian

The **Indo** area bundles vocabulary, grammar, reading texts and word analysis.

<table><tr><td align="center" valign="top"><img src="../screenshots/en/id-hub.png" width="210" alt="Hub"><br><sub>Hub</sub></td><td align="center" valign="top"><img src="../screenshots/en/id-vocab.png" width="210" alt="Vocabulary A1–C1"><br><sub>Vocabulary A1–C1</sub></td><td align="center" valign="top"><img src="../screenshots/en/id-grammar.png" width="210" alt="Grammar lessons"><br><sub>Grammar lessons</sub></td><td align="center" valign="top"><img src="../screenshots/en/id-readings.png" width="210" alt="Reading texts"><br><sub>Reading texts</sub></td></tr></table>

- **Vocabulary**: 764 words in word families, sorted by usefulness, with example sentence and audio.
- **Grammar**: 42 lessons with tables, examples and exercises (gap-fill, multiple choice, word order, translation).
- **Reading texts**: graded texts with a tap-to-look-up glossary and comprehension questions.

<p align="center"><img src="../screenshots/en/id-grammar-lesson-desktop.png" width="720" alt="A grammar lesson on desktop: the meN- prefix and nasal rules"><br><sub>A grammar lesson on desktop: the meN- prefix and nasal rules</sub></p>

<table><tr><td align="center" valign="top"><img src="../screenshots/en/id-grammar-lesson.png" width="210" alt="Lesson on a phone"><br><sub>Lesson on a phone</sub></td><td align="center" valign="top"><img src="../screenshots/en/id-reading.png" width="210" alt="Reading text with translation"><br><sub>Reading text with translation</sub></td><td align="center" valign="top"><img src="../screenshots/en/id-analyze-result.png" width="210" alt="Word analysis: mempertimbangkan"><br><sub>Word analysis: mempertimbangkan</sub></td></tr></table>

The **word analysis** splits a word into root and affixes (here *timbang* + *memper-* + *-kan*), explains the affixes and shows the word family.

### Aksara Jawa and Basa Jawa

Twelve lessons lead through the script (Hanacaraka). There is also a **transliterator** (Latin → Aksara Jawa) and a **writing pad**. You learn the speech levels **ngoko, krama and krama inggil** through the vocabulary (209 words) and seven lessons.

<table><tr><td align="center" valign="top"><img src="../screenshots/en/jv-hub.png" width="210" alt="Jawa hub"><br><sub>Jawa hub</sub></td><td align="center" valign="top"><img src="../screenshots/en/jv-aksara.png" width="210" alt="Aksara lessons"><br><sub>Aksara lessons</sub></td><td align="center" valign="top"><img src="../screenshots/en/jv-aksara-lesson.png" width="210" alt="A script lesson"><br><sub>A script lesson</sub></td><td align="center" valign="top"><img src="../screenshots/en/jv-tools.png" width="210" alt="Transliterator & writing pad"><br><sub>Transliterator & writing pad</sub></td></tr></table>

<table><tr><td align="center" valign="top"><img src="../screenshots/en/jv-vocab.png" width="210" alt="Javanese vocabulary with speech levels"><br><sub>Javanese vocabulary with speech levels</sub></td><td align="center" valign="top"><img src="../screenshots/en/jv-grammar-lesson.png" width="210" alt="Lesson on the speech levels"><br><sub>Lesson on the speech levels</sub></td></tr></table>

### Practice and tests

15 exercise modes train individual skills (vocabulary quiz, writing, listening, dictation, grammar drill …). Free practice does not affect your review schedule, but results are saved. Each level has a mixed **test** (pass mark 70 %); CEFR can-do lists show what you can already do.

<table><tr><td align="center" valign="top"><img src="../screenshots/en/practice.png" width="210" alt="Exercise modes"><br><sub>Exercise modes</sub></td><td align="center" valign="top"><img src="../screenshots/en/tests.png" width="210" alt="Level tests"><br><sub>Level tests</sub></td></tr></table>

### Discover, progress and writing

- **Discover** shows random words from Wiktionary (cached) for browsing and look-up.
- **Progress** shows your streak, reviews, activity and the reviews due over the next 14 days.
- **Writing** logs sessions with the AI tutor (score, corrections, new words) and collects recurring mistakes as study topics.

<table><tr><td align="center" valign="top"><img src="../screenshots/en/discover.png" width="210" alt="Discover"><br><sub>Discover</sub></td><td align="center" valign="top"><img src="../screenshots/en/progress.png" width="210" alt="Progress"><br><sub>Progress</sub></td><td align="center" valign="top"><img src="../screenshots/en/journal.png" width="210" alt="Writing & study topics"><br><sub>Writing & study topics</sub></td></tr></table>

### On the desktop

The same app adapts to large screens: navigation on top, content centred.

<p align="center"><img src="../screenshots/en/dashboard-desktop.png" width="640" alt="Home on desktop"><br><sub>Home on desktop</sub></p>

<p align="center"><img src="../screenshots/en/progress-desktop.png" width="640" alt="Progress on desktop"><br><sub>Progress on desktop</sub></p>

### AI tutor via MCP

Under **Account → AI tutor (MCP)** you create a token and connect Claude or another MCP client. The tutor knows your progress, writes with words you already know, corrects you and records mistakes as study topics. Instructions are in [Setup](setup.md#ai-tutor-via-mcp).

---

The screenshots are produced automatically by `scripts/screenshots.mjs` (see [Architecture](architecture.md#regenerating-the-screenshots)).
