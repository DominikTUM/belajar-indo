# Architektur

[← Dokumentation](README.md)

```
Browser (React, PWA)
  ├─ IndexedDB-Cache: Inhaltsbündel (ETag), Lernstand, Wörterbuchtreffer
  └─ Service Worker: App-Shell & Assets
        │  HTTPS
Node 24 / Express (natives TypeScript)
  ├─ REST-API  /api/*
  ├─ MCP-Server  /mcp  (Streamable HTTP, Token-Auth)
  ├─ MongoDB        Nutzer, Karten, Wiederholungen, Ergebnisse, Inhalte
  ├─ Redis          Sessions, Rate-Limits, WebAuthn-Challenges, Inhalts- und Wörterbuch-Cache
  └─ Elasticsearch  Volltextsuche (ID-Stemming, Deutsch, Englisch) und Wörterbuch
```

## Inhalte

Die aufbereiteten Inhalte liegen als Quelldateien in `src/content/data/` und werden mit `npm run seed` in MongoDB und Elasticsearch geladen. Die App liefert sie als versioniertes Bündel (`/api/content`, ETag). Clients laden es nur neu, wenn sich die Version ändert. Englische Felder sind Teil des Bündels und werden im Browser je nach gewählter Sprache angewendet (`localizeBundle`).

## Zweisprachigkeit

- `src/i18n/lang.ts`: Sprachzustand ohne React (`getLang`, `setLang`, `subscribeLang`), gespeichert unter `belajar.lang`; Standard aus `navigator.language`.
- `src/i18n/index.ts`: `t(deutsch, vars?)`, `useLang()`, `localeTag()` für Datumsformate.
- Beim Umschalten wird die App über `key={lang}` neu aufgebaut, das Inhaltsbündel wird neu lokalisiert.
- Die Suche in Elasticsearch enthält die Felder `en` und `exampleEn` mit englischem Analyzer.

## Lernalgorithmus

Wiederholungen planen `ts-fsrs` (FSRS). Pro Karte werden Stabilität und Schwierigkeit gespeichert; die Zielbehaltensquote ist einstellbar. Produktive Karten schalten sich erst frei, wenn die Wiedererkennung stabil ist.

## Offline

Die App startet aus dem lokalen Snapshot (IndexedDB). Bewertungen werden in eine Warteschlange gelegt und synchronisiert, sobald der Server wieder erreichbar ist.

## Tests

```bash
npm run typecheck
npm test              # Unit-Tests (Lernlogik, Inhalte, Übersetzungen)
npm run test:e2e -- http://localhost:3000 "<Pfad zu Chrome>"   # Browser-Test mit Passkeys
```

## Screenshots neu erzeugen

Die Bilder dieser Dokumentation erzeugt `scripts/screenshots.mjs` mit einem echten Browser (deutsch und englisch, Handy und Desktop):

```bash
ALLOW_REGISTRATION=true ORIGIN=http://localhost:3999 RP_ID=localhost PORT=3999 node server/index.ts &
node scripts/screenshots.mjs http://localhost:3999 "<Pfad zu Chrome>" docs/screenshots
```

Das Skript legt pro Sprache einen Wegwerf-Nutzer mit virtuellem Passkey an und bewertet einige Karten, damit Startseite und Fortschritt echte Daten zeigen.
