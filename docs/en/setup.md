# Setup & operation

[← Documentation](README.md)

## Requirements

- Node.js 24
- Docker (for MongoDB, Redis and Elasticsearch)
- About 2.5 GB RAM for the whole stack

## Local development

```bash
npm install
npm run infra:up     # MongoDB, Redis, Elasticsearch (docker-compose.dev.yml)
npm run seed         # load content
npm run dev          # API :3000, frontend http://localhost:5173
npm test             # unit tests
```

Without Elasticsearch the app still starts; only the full-text vocabulary search is switched off.

## Running with Docker Compose

```bash
docker compose up -d --build      # app + MongoDB + Redis + Elasticsearch (auto-seed)
```

The first account can always be created. `ALLOW_REGISTRATION=true` allows further accounts.

### Environment variables

| Variable | Default | Meaning |
|---|---|---|
| `MONGO_URL` / `MONGO_DB` | `mongodb://localhost:27017` / `belajar` | MongoDB |
| `REDIS_URL` | `redis://localhost:6379` | Redis |
| `ELASTICSEARCH_URL` | `http://localhost:9200` | Elasticsearch |
| `AUTO_SEED` | `false` | seed on start if the database is empty |
| `ALLOW_REGISTRATION` | `false` | allow further accounts |
| `PUBLIC_URL` | – | public URL (used in the MCP instructions) |
| `RP_ID` / `ORIGIN` | from the request | WebAuthn domain and origin (set behind a proxy) |
| `COOKIE_SECURE` / `TRUST_PROXY` | `false` / – | set to `true` behind an HTTPS reverse proxy |

### Notes

- **Passkeys** need HTTPS (or `localhost`). Behind a reverse proxy set `RP_ID`, `ORIGIN`, `COOKIE_SECURE=true` and `TRUST_PROXY`.
- **ARM64**: MongoDB 8 requires ARMv8.2 (e.g. Raspberry Pi 5, not Pi 4).
- Elasticsearch runs without `mmap`, so no privileged `vm.max_map_count` is needed.

## Loading the content

```bash
npm run seed
```

Seeding is idempotent; entries with `source: "admin"` are kept. Run it again after changing the source files in `src/content/data/`.

## AI tutor via MCP

1. In the app, create a token under **Account → AI tutor (MCP)**.
2. Connect:
   - **Claude Code**: `claude mcp add --transport http belajar https://<host>/mcp --header "Authorization: Bearer <token>"`
   - **claude.ai / Claude Desktop** (custom connector): URL `https://<host>/mcp/<token>`
3. Prompts: `tutor`, `writing_practice`, `conversation_practice`. You can also just write: *“Let's write about food in Indonesian.”*

**Tools:** `get_learning_status`, `get_weak_spots`, `get_vocabulary`, `search_vocabulary`, `get_grammar_overview`, `get_grammar_lesson`, `lookup_word`, `add_words_to_deck`, `grade_words`, `log_issue`, `list_issues`, `update_issue`, `get_writing_task`, `log_writing_session`, `get_writing_history`.

## Browser test

```bash
npm run test:e2e -- http://localhost:3000 "<path to Chrome>"
```

The test registers with a virtual passkey, visits all pages, reviews cards, signs out and signs back in.
