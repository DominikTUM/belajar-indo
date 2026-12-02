# Belajar – Indonesisch & Javanisch lernen

**Deutsch** · [English](README.en.md)

Selbst gehostete Lern-Web-App für **Bahasa Indonesia (A1–C1)**, die Schrift **Aksara Jawa (Hanacaraka)** und **Basa Jawa** mit den Sprachebenen Ngoko, Krama und Krama inggil. Die Oberfläche ist **zweisprachig (Deutsch und Englisch)**, für Handy und Desktop gebaut und als PWA installierbar. Ein **KI-Tutor** lässt sich über **MCP** anbinden.

## Dokumentation

**[Dokumentation mit Screenshots](docs/de/README.md)**: Feature-Tour, Einrichtung, Inhalte & Übersetzungen, Architektur ([English](docs/en/README.md)).

<p align="center"><img src="docs/screenshots/de/dashboard.png" width="260" alt="Belajar: Startseite"></p>

## Unterstützen

[![Donate](https://img.shields.io/badge/Donate-PayPal-green.svg)](https://www.paypal.com/donate/?hosted_button_id=TNSYA2FQA3RP8)

Belajar ist Open Source und kostenlos nutzbar. Wenn dir die App beim Lernen hilft, freue ich mich über eine Spende. Sie finanziert die Weiterentwicklung (neue Inhalte, Übungen und Funktionen) und den Aufbau eines **gehosteten Dienstes**, damit du die App ohne eigenen Server nutzen kannst. Daran arbeite ich bereits.

## Sprachen der Oberfläche: Deutsch und Englisch

Belajar unterstützt **Deutsch und Englisch**. Die Sprache wird beim ersten Start aus dem Browser übernommen und lässt sich auf der Anmeldeseite sowie unter **Einstellungen → Sprache** umschalten.

- **Oberfläche**: vollständig in beiden Sprachen.
- **Lerninhalte** (Bedeutungen, Beispielsätze, Grammatiklektionen, Lesetexte): Deutsch ist die Basis, Englisch liegt als Overlay darüber. Wo keine englische Fassung existiert, zeigt die App automatisch den deutschen Text. Übersetzt sind Wortschatz (Indonesisch A1–C1, Javanisch), Grammatiklektionen, Lesetexte und Can-do-Listen.
- Übersetzungen sind willkommen, siehe [Inhalte erweitern](#inhalte-erweitern).

## Didaktischer Ansatz

| Prinzip | Umsetzung |
|---|---|
| **Spaced Repetition (FSRS-7)** | Jede Karte wird kurz vor dem Vergessen wiederholt (`ts-fsrs`). Die Ziel-Behaltensrate ist einstellbar. |
| **Häufigkeit zuerst** | Der Wortschatz ist pro Niveau nach Nützlichkeit sortiert und wird täglich dosiert eingeführt. |
| **Lexikalischer Ansatz** | Chunks und Wendungen (*sudah makan?*, *tidak apa-apa*) sind eigene Lerneinheiten. |
| **Morphologie als System** | Wortfamilien, automatische Affix-Analyse, Wortbildungsübungen, Suche mit indonesischem Stemming. |
| **Rezeptiv vor produktiv** | „Deutsch → Indonesisch tippen“ wird erst freigeschaltet, wenn die Erkennungskarte sitzt. |
| **Comprehensible Input** | Gestufte Lesetexte mit Tipp-Glossar. Der KI-Tutor schreibt bevorzugt mit Wörtern, die du schon kannst. |
| **Output & Feedback** | Schreib- und Konversationstraining (DE → ID, ID → DE, frei) mit Korrekturen. Wiederkehrende Fehler werden als Lernthemen festgehalten. |
| **GER-Kann-Beschreibungen & Niveautests** | Checklisten und gemischte Tests pro Niveau (bestanden ab 70 %). |

## Funktionen

- **Wiederholen**: eine tägliche Sitzung über alle Bereiche (FSRS), Bewertung per Tastatur oder Tippen
- **Indonesisch**: 764 Wörter A1–C1 in 203 Wortfamilien, 42 Grammatiklektionen, 10 Lesetexte, Wortanalyse
- **Aksara Jawa**: 12 Lektionen, Transliterator, Schreibpad
- **Basa Jawa**: 209 Wörter mit Ngoko/Krama/Krama inggil, 7 Lektionen, Sprachebenen-Trainer
- **Übungen & Niveautests**: 15 Übungsmodi, Tests für Indonesisch A1–C1 und Javanisch A1–B1
- **Entdecken**: zufällige Wörter aus Wiktionary (gecacht in Redis, MongoDB, Elasticsearch und IndexedDB)
- **Schreiben & Themen**: Protokoll der Sitzungen mit dem KI-Tutor (Punktzahl, Korrekturen, neue Wörter) und Lernthemen
- **Konto**: Anmeldung mit **Passkey** (WebAuthn) oder Passwort, mehrere Passkeys, Verwaltung der MCP-Tokens
- **Offline**: Start aus dem lokalen Snapshot, Bewertungen werden nachsynchronisiert

## Architektur

```
Browser (React, PWA)
  ├─ IndexedDB-Cache: Content-Bundle (ETag), Lernstand-Snapshot, Wörterbuch-Treffer
  └─ Service Worker: App-Shell & Assets
        │  HTTPS
Node 24 / Express (TypeScript nativ)
  ├─ REST-API  /api/*
  ├─ MCP-Server  /mcp  (Streamable HTTP, Token-Auth)
  ├─ MongoDB        Nutzer, Karten, Reviews, Ergebnisse, Inhalte (Wortschatz, Grammatik, Texte)
  ├─ Redis          Sessions, Rate-Limits, WebAuthn-Challenges, Content- und Wörterbuch-Cache
  └─ Elasticsearch  Volltextsuche Wortschatz (ID-Stemming, Deutsch) und Wörterbuch
```

Die vorbereiteten Inhalte liegen als Quelldateien in `src/content/data/` und werden mit `npm run seed` in MongoDB und Elasticsearch geladen. Das Seed ist idempotent: Einträge mit `source: "admin"` bleiben erhalten. Die App liefert die Inhalte als versioniertes Bundle aus (`/api/content`, ETag). Clients laden es nur neu, wenn sich die Version ändert.

## KI-Tutor über MCP

1. In der App unter **Konto → KI-Tutor (MCP)** ein Token erstellen.
2. Verbinden:
   - **Claude Code**: `claude mcp add --transport http belajar https://<host>/mcp --header "Authorization: Bearer <token>"`
   - **claude.ai / Claude Desktop** (benutzerdefinierter Konnektor): URL `https://<host>/mcp/<token>`
3. Prompts: `tutor`, `writing_practice`, `conversation_practice`. Du kannst auch einfach schreiben: *„Lass uns auf Indonesisch über Essen schreiben.“*

**Tools:** `get_learning_status`, `get_weak_spots`, `get_vocabulary`, `search_vocabulary`, `get_grammar_overview`, `get_grammar_lesson`, `lookup_word`, `add_words_to_deck`, `grade_words`, `log_issue`, `list_issues`, `update_issue`, `get_writing_task`, `log_writing_session`, `get_writing_history`.

## Entwicklung

Voraussetzungen: Node.js 24 und Docker.

```bash
npm install
npm run infra:up     # MongoDB, Redis, Elasticsearch (docker-compose.dev.yml)
npm run seed         # Inhalte laden
npm run dev          # API :3000, Frontend http://localhost:5173
npm test             # Unit-Tests
npm run test:e2e -- http://localhost:3000 "<Pfad zu Chrome>"   # Browser-Test inkl. Passkeys
```

## Deployment

Ressourcenbedarf gesamt: ca. 2,5 GB RAM. MongoDB 8 auf ARM64 braucht ARMv8.2 (z. B. Raspberry Pi 5; der Pi 4 reicht nicht). Elasticsearch läuft ohne `mmap`, es ist also kein privilegierter `vm.max_map_count`-Sysctl nötig.

### Docker Compose

```bash
docker compose up -d --build      # App + MongoDB + Redis + Elasticsearch (Auto-Seed)
```

### Umgebungsvariablen

| Variable | Standard | Bedeutung |
|---|---|---|
| `MONGO_URL` / `MONGO_DB` | `mongodb://localhost:27017` / `belajar` | MongoDB |
| `REDIS_URL` | `redis://localhost:6379` | Redis |
| `ELASTICSEARCH_URL` | `http://localhost:9200` | Elasticsearch |
| `AUTO_SEED` | `false` | Seed beim Start, falls die Datenbank leer ist |
| `ALLOW_REGISTRATION` | `false` | weitere Konten erlauben (das erste Konto ist immer möglich) |
| `PUBLIC_URL` | – | öffentliche URL (für die MCP-Anleitung) |
| `RP_ID` / `ORIGIN` | aus der Anfrage | WebAuthn-Domain und Origin (hinter einem Proxy setzen) |
| `COOKIE_SECURE` / `TRUST_PROXY` | `false` / – | hinter einem HTTPS-Reverse-Proxy auf `true` setzen |

## Inhalte erweitern

- `src/content/data/id/vocab-*.ts`: eine Zeile pro Wort: `wort|deutsch|wortart|beispiel|beispiel_de|wurzel`
- **Englische Übersetzung**: `src/content/data/en/vocab-*.ts` enthält dieselben Zeilen in derselben Reihenfolge als `wort|english|example_en` und wird in `src/content/source.ts` eingebunden. `npm test` prüft, dass Wörter und Reihenfolge übereinstimmen.
- **Oberflächentexte**: Der deutsche Text ist der Schlüssel, `t("Deutscher Text")`. Englische Texte stehen in `src/i18n/en.ts`. Fehlt ein Eintrag, erscheint der deutsche Text.
- `src/content/data/id/grammar-*.ts`: Lektionen (Markdown) mit Übungen (`gap`, `mc`, `ord`, `tr`). Die englische Fassung steht in `src/content/data/en/grammar-*.ts` (nach Lektions-`id`: `title`, `summary`, `body`, `examples` und `ex` für die Übungstexte, in derselben Reihenfolge). Lesetexte und Can-do-Listen: `src/content/data/en/readings.ts`. Fehlende oder unpassende Einträge lassen den Build bzw. `npm test` fehlschlagen.
- `src/content/data/id/readings.ts`, `src/content/data/jv/*.ts`

Danach `npm test` (Konsistenzprüfung) und `npm run seed`. Mit `AUTO_SEED=true` wird beim Start geseedet, falls die Datenbank leer ist.

> **Hinweis zur Genauigkeit:** Die Inhalte wurden sorgfältig erstellt, aber nicht von Muttersprachlern lektoriert. Javanische Sprachebenen variieren regional (hier Solo/Yogya-Standard).

## Lizenzen und Quellen

Der Code steht unter der [MIT-Lizenz](LICENSE). Wörterbuch: [Wiktionary](https://en.wiktionary.org) (CC BY-SA 4.0) · Schrift: Noto Sans Javanese (OFL) · Scheduling: [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs) (MIT)
