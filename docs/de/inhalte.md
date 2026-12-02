# Inhalte & Übersetzungen

[← Dokumentation](README.md)

## Aufbau

Alle Lerninhalte liegen als Quelldateien in `src/content/data/`. Deutsch ist die Basissprache; Englisch liegt als Overlay darüber. Fehlt eine englische Fassung, zeigt die App den deutschen Text.

| Pfad | Inhalt |
|---|---|
| `id/vocab-a.ts`, `vocab-b.ts`, `vocab-c.ts` | Indonesischer Wortschatz A1–C1 |
| `id/grammar-*.ts` | Grammatiklektionen (Markdown) mit Übungen |
| `id/readings.ts` | Lesetexte und Can-do-Listen |
| `jv/vocab.ts`, `jv/grammar.ts` | Javanisch: Wortschatz, Lektionen, Can-do |
| `en/*.ts` | Englische Übersetzungen (siehe unten) |

## Inhalte ergänzen

- **Wortschatz**: eine Zeile pro Wort, `wort|deutsch|wortart|beispiel|beispiel_de|wurzel`.
- **Grammatik**: Lektionen mit Markdown-Text und Übungen (`gap`, `mc`, `ord`, `tr`).
- **Lesetexte**: Absätze auf Indonesisch und Deutsch plus Verständnisfragen.

Danach `npm test` (Konsistenzprüfung) und `npm run seed`.

## Ins Englische übersetzen

Die Übersetzungen stehen getrennt von den deutschen Quellen:

| Inhalt | Datei | Format |
|---|---|---|
| Indonesischer Wortschatz | `en/vocab-a.ts`, `vocab-b.ts`, `vocab-c.ts` | gleiche Zeilen und Reihenfolge, `wort\|english\|example_en` |
| Javanischer Wortschatz | `en/vocab-jv.ts` | `ngoko\|english\|note_en` |
| Grammatik | `en/grammar-a.ts`, `grammar-b.ts`, `grammar-c.ts`, `grammar-jv.ts` | nach Lektions-`id`: `title`, `summary`, `body`, `examples`, `ex` |
| Lesetexte, Can-do | `en/readings.ts` | nach `id` bzw. Niveau |
| Oberfläche | `src/i18n/en.ts` | deutscher Text als Schlüssel |

Bei `ex` steht pro Übung ein Eintrag in derselben Reihenfolge: ein String ersetzt die Aufgabe, ein Array `[Aufgabe, richtige Option, falsche Optionen …]` ersetzt auch die Antwortoptionen einer Multiple-Choice-Frage.

**Absicherung:** Stimmen Anzahl oder Reihenfolge nicht, bricht der Build mit einer klaren Fehlermeldung ab. `npm test` prüft zusätzlich, dass jede Lektion, jeder Lesetext und jede Can-do-Liste eine englische Fassung hat.

## Oberflächentexte

Im Code steht der deutsche Text als Schlüssel:

```tsx
t("Fortschritt")                       // Deutsch: „Fortschritt“, Englisch: „Progress“
t("Du hast {n} Karten", { n: 12 })     // Platzhalter
```

Fehlt der Eintrag in `src/i18n/en.ts`, erscheint der deutsche Text. Der Test `tests/i18n.test.ts` prüft, dass Platzhalter übereinstimmen und keine Übersetzung leer ist.

## Eine weitere Sprache hinzufügen

1. Sprache in `src/i18n/lang.ts` (`UI_LANGS`) ergänzen.
2. Ein Wörterbuch wie `src/i18n/en.ts` anlegen und in `src/i18n/index.ts` einbinden.
3. Inhaltsfelder wie `en`/`exEn` (siehe `src/content/types.ts`) und `localizeBundle` in `src/content/localize.ts` verallgemeinern.

> **Hinweis:** Die Inhalte wurden sorgfältig erstellt, aber nicht von Muttersprachlern geprüft. Javanische Sprachebenen unterscheiden sich regional (hier: Standard von Solo/Yogya).
