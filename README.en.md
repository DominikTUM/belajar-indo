# Belajar – learn Indonesian & Javanese

[Deutsch](README.md) · **English**

A self-hosted learning web app for **Bahasa Indonesia (A1–C1)**, the **Aksara Jawa (Hanacaraka)** script and **Basa Jawa** with its speech levels ngoko, krama and krama inggil. The interface is **bilingual (German and English)**, built for phone and desktop, and installable as a PWA. An **AI tutor** can be connected via **MCP**.

## Documentation

**[Documentation with screenshots](docs/en/README.md)**: feature tour, setup, content & translations, architecture ([Deutsch](docs/de/README.md)).

<p align="center"><img src="docs/screenshots/en/dashboard.png" width="260" alt="Belajar: home screen"></p>

## Support the project

[![Donate](https://img.shields.io/badge/Donate-PayPal-green.svg)](https://www.paypal.com/donate/?hosted_button_id=TNSYA2FQA3RP8)

Belajar is open source and free to use. If the app helps you learn, a donation is much appreciated. It funds further development (new content, exercises and features) and the work on a **hosted service**, so you can use the app without running your own server. That work is already under way.

## Interface languages: German and English

Belajar supports **German and English**. The language is taken from the browser on first start and can be switched on the sign-in page and under **Settings → Language**.

- **Interface**: fully available in both languages.
- **Learning content** (meanings, example sentences, grammar lessons, reading texts): German is the base language and English is layered on top as an overlay. Where no English version exists, the app automatically shows the German text. Vocabulary (Indonesian A1–C1, Javanese), grammar lessons, reading texts and can-do lists are translated.
- Translations are welcome, see [Extending the content](#extending-the-content).

## Didactic approach

| Principle | Implementation |
|---|---|
| **Spaced repetition (FSRS-7)** | Every card is reviewed shortly before you would forget it (`ts-fsrs`). The target retention is adjustable. |
| **Frequency first** | Vocabulary is sorted by usefulness within each level and introduced in daily portions. |
| **Lexical approach** | Chunks and phrases (*sudah makan?*, *tidak apa-apa*) are learning units of their own. |
| **Morphology as a system** | Word families, automatic affix analysis, word-formation exercises, search with Indonesian stemming. |
| **Receptive before productive** | “Type the translation into Indonesian” is only unlocked once the recognition card is solid. |
| **Comprehensible input** | Graded reading texts with tap-to-look-up glossary. The AI tutor preferably writes with words you already know. |
| **Output & feedback** | Writing and conversation practice (native → ID, ID → native, free) with corrections. Recurring mistakes are recorded as study topics. |
| **CEFR can-do statements & level tests** | Checklists and mixed tests per level (pass mark 70 %). |

## Features

- **Review**: one daily session across all areas (FSRS), rating by keyboard or tap
- **Indonesian**: 764 words A1–C1 in 203 word families, 42 grammar lessons, 10 reading texts, word analysis
- **Aksara Jawa**: 12 lessons, transliterator, writing pad
- **Basa Jawa**: 209 words with ngoko/krama/krama inggil, 7 lessons, speech-level trainer
- **Exercises & level tests**: 15 exercise modes, tests for Indonesian A1–C1 and Javanese A1–B1
- **Discover**: random words from Wiktionary (cached in Redis, MongoDB, Elasticsearch and IndexedDB)
- **Writing & topics**: log of sessions with the AI tutor (score, corrections, new words) and study topics
- **Account**: sign-in with **passkeys** (WebAuthn) or password, multiple passkeys, management of MCP tokens
- **Offline**: starts from the local snapshot, reviews are synced afterwards

## Architecture

```
Browser (React, PWA)
  ├─ IndexedDB cache: content bundle (ETag), progress snapshot, dictionary hits
  └─ Service worker: app shell & assets
        │  HTTPS
Node 24 / Express (native TypeScript)
  ├─ REST API  /api/*
  ├─ MCP server  /mcp  (streamable HTTP, token auth)
  ├─ MongoDB        users, cards, reviews, results, content (vocabulary, grammar, texts)
  ├─ Redis          sessions, rate limits, WebAuthn challenges, content and dictionary cache
  └─ Elasticsearch  full-text search for vocabulary (ID stemming, German, English) and dictionary
```

The prepared content lives as source files in `src/content/data/` and is loaded into MongoDB and Elasticsearch with `npm run seed`. Seeding is idempotent: entries with `source: "admin"` are kept. The app serves the content as a versioned bundle (`/api/content`, ETag); clients only reload it when the version changes. English fields are part of the bundle and applied in the browser according to the selected language.

## AI tutor via MCP

1. In the app, create a token under **Account → AI tutor (MCP)**.
2. Connect:
   - **Claude Code**: `claude mcp add --transport http belajar https://<host>/mcp --header "Authorization: Bearer <token>"`
   - **claude.ai / Claude Desktop** (custom connector): URL `https://<host>/mcp/<token>`
3. Prompts: `tutor`, `writing_practice`, `conversation_practice`. You can also just write: *“Let's write about food in Indonesian.”*

**Tools:** `get_learning_status`, `get_weak_spots`, `get_vocabulary`, `search_vocabulary`, `get_grammar_overview`, `get_grammar_lesson`, `lookup_word`, `add_words_to_deck`, `grade_words`, `log_issue`, `list_issues`, `update_issue`, `get_writing_task`, `log_writing_session`, `get_writing_history`.

## Development

Requirements: Node.js 24 and Docker.

```bash
npm install
npm run infra:up     # MongoDB, Redis, Elasticsearch (docker-compose.dev.yml)
npm run seed         # load content
npm run dev          # API :3000, frontend http://localhost:5173
npm test             # unit tests
npm run test:e2e -- http://localhost:3000 "<path to Chrome>"   # browser test incl. passkeys
```

## Deployment

Total resource needs: about 2.5 GB RAM. MongoDB 8 on ARM64 requires ARMv8.2 (e.g. Raspberry Pi 5; the Pi 4 is not enough). Elasticsearch runs without `mmap`, so no privileged `vm.max_map_count` sysctl is needed.

### Docker Compose

```bash
docker compose up -d --build      # app + MongoDB + Redis + Elasticsearch (auto-seed)
```

### Environment variables

| Variable | Default | Meaning |
|---|---|---|
| `MONGO_URL` / `MONGO_DB` | `mongodb://localhost:27017` / `belajar` | MongoDB |
| `REDIS_URL` | `redis://localhost:6379` | Redis |
| `ELASTICSEARCH_URL` | `http://localhost:9200` | Elasticsearch |
| `AUTO_SEED` | `false` | seed on start if the database is empty |
| `ALLOW_REGISTRATION` | `false` | allow further accounts (the first account is always possible) |
| `PUBLIC_URL` | – | public URL (used in the MCP instructions) |
| `RP_ID` / `ORIGIN` | from the request | WebAuthn domain and origin (set behind a proxy) |
| `COOKIE_SECURE` / `TRUST_PROXY` | `false` / – | set to `true` behind an HTTPS reverse proxy |

## Extending the content

- `src/content/data/id/vocab-*.ts`: one line per word: `word|german|pos|example|example_de|root`
- **English translation**: `src/content/data/en/vocab-*.ts` contains the same lines in the same order as `word|english|example_en` and is wired up in `src/content/source.ts`. `npm test` checks that words and order match.
- **Interface texts**: the German text is the key, `t("German text")`. English texts live in `src/i18n/en.ts`. If an entry is missing, the German text is shown.
- `src/content/data/id/grammar-*.ts`: lessons (Markdown) with exercises (`gap`, `mc`, `ord`, `tr`). The English version lives in `src/content/data/en/grammar-*.ts`, keyed by lesson `id` (`title`, `summary`, `body`, `examples`, and `ex` for the exercise texts, in the same order). Reading texts and can-do lists: `src/content/data/en/readings.ts`. Missing or mismatched entries make the build and `npm test` fail.
- `src/content/data/id/readings.ts`, `src/content/data/jv/*.ts`

Afterwards run `npm test` (consistency check) and `npm run seed`. With `AUTO_SEED=true` the content is seeded on start if the database is empty.

> **Note on accuracy:** The content was created carefully but has not been proofread by native speakers. Javanese speech levels vary regionally (the Solo/Yogya standard is used here).

## Licences and sources

The code is released under the [MIT licence](LICENSE). Dictionary: [Wiktionary](https://en.wiktionary.org) (CC BY-SA 4.0) · Script: Noto Sans Javanese (OFL) · Scheduling: [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs) (MIT)
