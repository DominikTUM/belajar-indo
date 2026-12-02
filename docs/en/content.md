# Content & translations

[← Documentation](README.md)

## Layout

All learning content lives as source files in `src/content/data/`. German is the base language; English is layered on top as an overlay. Where an English version is missing, the app shows the German text.

| Path | Contents |
|---|---|
| `id/vocab-a.ts`, `vocab-b.ts`, `vocab-c.ts` | Indonesian vocabulary A1–C1 |
| `id/grammar-*.ts` | Grammar lessons (Markdown) with exercises |
| `id/readings.ts` | Reading texts and can-do lists |
| `jv/vocab.ts`, `jv/grammar.ts` | Javanese: vocabulary, lessons, can-do |
| `en/*.ts` | English translations (see below) |

## Extending the content

- **Vocabulary**: one line per word, `word|german|pos|example|example_de|root`.
- **Grammar**: lessons with Markdown text and exercises (`gap`, `mc`, `ord`, `tr`).
- **Reading texts**: paragraphs in Indonesian and German plus comprehension questions.

Afterwards run `npm test` (consistency check) and `npm run seed`.

## Translating into English

Translations are kept apart from the German sources:

| Content | File | Format |
|---|---|---|
| Indonesian vocabulary | `en/vocab-a.ts`, `vocab-b.ts`, `vocab-c.ts` | same rows and order, `word\|english\|example_en` |
| Javanese vocabulary | `en/vocab-jv.ts` | `ngoko\|english\|note_en` |
| Grammar | `en/grammar-a.ts`, `grammar-b.ts`, `grammar-c.ts`, `grammar-jv.ts` | by lesson `id`: `title`, `summary`, `body`, `examples`, `ex` |
| Reading texts, can-do | `en/readings.ts` | by `id` or level |
| Interface | `src/i18n/en.ts` | German text as the key |

In `ex` there is one entry per exercise, in the same order: a string replaces the prompt, an array `[prompt, correct option, wrong options …]` also replaces the answer options of a multiple-choice question.

**Safeguards:** if count or order do not match, the build fails with a clear error. `npm test` also checks that every lesson, reading text and can-do list has an English version.

## Interface texts

In the code the German text is the key:

```tsx
t("Fortschritt")                       // German: "Fortschritt", English: "Progress"
t("Du hast {n} Karten", { n: 12 })     // placeholders
```

If the entry is missing from `src/i18n/en.ts`, the German text appears. `tests/i18n.test.ts` checks that placeholders match and no translation is empty.

## Adding another language

1. Add the language to `src/i18n/lang.ts` (`UI_LANGS`).
2. Create a dictionary like `src/i18n/en.ts` and wire it into `src/i18n/index.ts`.
3. Generalise the content fields such as `en`/`exEn` (see `src/content/types.ts`) and `localizeBundle` in `src/content/localize.ts`.

> **Note:** The content was created carefully but has not been proofread by native speakers. Javanese speech levels vary regionally (the Solo/Yogya standard is used here).
