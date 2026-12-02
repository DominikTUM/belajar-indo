# Architecture

[← Documentation](README.md)

```
Browser (React, PWA)
  ├─ IndexedDB cache: content bundle (ETag), progress snapshot, dictionary hits
  └─ Service worker: app shell & assets
        │  HTTPS
Node 24 / Express (native TypeScript)
  ├─ REST API  /api/*
  ├─ MCP server  /mcp  (streamable HTTP, token auth)
  ├─ MongoDB        users, cards, reviews, results, content
  ├─ Redis          sessions, rate limits, WebAuthn challenges, content and dictionary cache
  └─ Elasticsearch  full-text search (ID stemming, German, English) and dictionary
```

## Content

The prepared content lives as source files in `src/content/data/` and is loaded into MongoDB and Elasticsearch with `npm run seed`. The app serves it as a versioned bundle (`/api/content`, ETag); clients only reload it when the version changes. English fields are part of the bundle and are applied in the browser according to the selected language (`localizeBundle`).

## Bilingual interface

- `src/i18n/lang.ts`: language state without React (`getLang`, `setLang`, `subscribeLang`), stored under `belajar.lang`; default from `navigator.language`.
- `src/i18n/index.ts`: `t(german, vars?)`, `useLang()`, `localeTag()` for date formats.
- Switching rebuilds the app via `key={lang}` and re-localises the content bundle.
- The Elasticsearch search contains the fields `en` and `exampleEn` with an English analyzer.

## Learning algorithm

Reviews are scheduled by `ts-fsrs` (FSRS). Stability and difficulty are stored per card; the target retention is adjustable. Productive cards unlock only once recognition is stable.

## Offline

The app starts from the local snapshot (IndexedDB). Ratings are queued and synced once the server is reachable again.

## Tests

```bash
npm run typecheck
npm test              # unit tests (learning logic, content, translations)
npm run test:e2e -- http://localhost:3000 "<path to Chrome>"   # browser test with passkeys
```

## Regenerating the screenshots

The pictures in this documentation are produced by `scripts/screenshots.mjs` with a real browser (German and English, phone and desktop):

```bash
ALLOW_REGISTRATION=true ORIGIN=http://localhost:3999 RP_ID=localhost PORT=3999 node server/index.ts &
node scripts/screenshots.mjs http://localhost:3999 "<path to Chrome>" docs/screenshots
```

The script creates a throw-away user per language with a virtual passkey and rates a few cards so that home and progress show real data.
