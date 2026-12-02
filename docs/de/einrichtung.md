# Einrichtung & Betrieb

[← Dokumentation](README.md)

## Voraussetzungen

- Node.js 24
- Docker (für MongoDB, Redis und Elasticsearch)
- Etwa 2,5 GB RAM für den gesamten Stack

## Lokal entwickeln

```bash
npm install
npm run infra:up     # MongoDB, Redis, Elasticsearch (docker-compose.dev.yml)
npm run seed         # Inhalte laden
npm run dev          # API :3000, Frontend http://localhost:5173
npm test             # Unit-Tests
```

Ohne Elasticsearch startet die App trotzdem; nur die Volltextsuche im Wortschatz ist dann abgeschaltet.

## Betrieb mit Docker Compose

```bash
docker compose up -d --build      # App + MongoDB + Redis + Elasticsearch (Auto-Seed)
```

Der erste angelegte Account ist immer möglich. Weitere Accounts erlaubt `ALLOW_REGISTRATION=true`.

### Umgebungsvariablen

| Variable | Standard | Bedeutung |
|---|---|---|
| `MONGO_URL` / `MONGO_DB` | `mongodb://localhost:27017` / `belajar` | MongoDB |
| `REDIS_URL` | `redis://localhost:6379` | Redis |
| `ELASTICSEARCH_URL` | `http://localhost:9200` | Elasticsearch |
| `AUTO_SEED` | `false` | beim Start seeden, wenn die Datenbank leer ist |
| `ALLOW_REGISTRATION` | `false` | weitere Accounts erlauben |
| `PUBLIC_URL` | – | öffentliche URL (für die MCP-Anleitung) |
| `RP_ID` / `ORIGIN` | aus der Anfrage | WebAuthn-Domain und -Origin (hinter einem Proxy setzen) |
| `COOKIE_SECURE` / `TRUST_PROXY` | `false` / – | hinter einem HTTPS-Reverse-Proxy auf `true` |

### Hinweise

- **Passkeys** brauchen HTTPS (oder `localhost`). Hinter einem Reverse-Proxy `RP_ID`, `ORIGIN`, `COOKIE_SECURE=true` und `TRUST_PROXY` setzen.
- **ARM64**: MongoDB 8 braucht ARMv8.2 (z. B. Raspberry Pi 5, nicht Pi 4).
- Elasticsearch läuft ohne `mmap`, ein privilegiertes `vm.max_map_count` ist nicht nötig.

## Inhalte laden

```bash
npm run seed
```

Das Seeding ist idempotent; Einträge mit `source: "admin"` bleiben erhalten. Nach Änderungen an den Quelldateien in `src/content/data/` erneut ausführen.

## KI-Tutor per MCP

1. In der App unter **Konto → KI-Tutor (MCP)** ein Token erstellen.
2. Verbinden:
   - **Claude Code**: `claude mcp add --transport http belajar https://<host>/mcp --header "Authorization: Bearer <token>"`
   - **claude.ai / Claude Desktop** (eigener Connector): URL `https://<host>/mcp/<token>`
3. Prompts: `tutor`, `writing_practice`, `conversation_practice`. Du kannst auch einfach schreiben: *„Lass uns über Essen auf Indonesisch schreiben.“*

**Tools:** `get_learning_status`, `get_weak_spots`, `get_vocabulary`, `search_vocabulary`, `get_grammar_overview`, `get_grammar_lesson`, `lookup_word`, `add_words_to_deck`, `grade_words`, `log_issue`, `list_issues`, `update_issue`, `get_writing_task`, `log_writing_session`, `get_writing_history`.

## Browser-Test

```bash
npm run test:e2e -- http://localhost:3000 "<Pfad zu Chrome>"
```

Der Test registriert sich mit einem virtuellen Passkey, besucht alle Seiten, wiederholt Karten, meldet sich ab und wieder an.
