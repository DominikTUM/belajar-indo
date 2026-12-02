# Belajar – Dokumentation

[Deutsch](README.md) · [English](../en/README.md) · [← zurück zum Projekt](../../README.md)

Belajar ist eine selbst gehostete Lern-App für **Bahasa Indonesia (A1–C1)**, die **Aksara Jawa** und **Basa Jawa**. Diese Seite führt durch die App; die Bilder zeigen die deutsche Oberfläche (die englische Fassung steht in der [englischen Dokumentation](../en/README.md)).

| Seite | Inhalt |
|---|---|
| [Feature-Tour](#feature-tour) | Rundgang durch alle Bereiche (diese Seite) |
| [Einrichtung & Betrieb](einrichtung.md) | Installation, Docker, Umgebungsvariablen, Passkeys, KI-Tutor |
| [Inhalte & Übersetzungen](inhalte.md) | Lerninhalte erweitern, ins Englische übersetzen, weitere Sprachen |
| [Architektur](architektur.md) | Aufbau, Datenfluss, Offline-Betrieb, Tests |

## Feature-Tour

### Anmelden: Passkey oder Passwort

Die Anmeldung läuft standardmäßig über **Passkeys** (Fingerabdruck, Face ID oder PIN), alternativ per Passwort. Oben rechts wechselst du zwischen **Deutsch** und **English**; die Sprache wird beim ersten Start aus dem Browser übernommen.

<table><tr><td align="center" valign="top"><img src="../screenshots/de/login.png" width="210" alt="Anmeldung mit Sprachumschalter"><br><sub>Anmeldung mit Sprachumschalter</sub></td><td align="center" valign="top"><img src="../screenshots/de/dashboard.png" width="210" alt="Startseite mit Tagesziel"><br><sub>Startseite mit Tagesziel</sub></td><td align="center" valign="top"><img src="../screenshots/de/settings.png" width="210" alt="Einstellungen, u. a. Sprache"><br><sub>Einstellungen, u. a. Sprache</sub></td></tr></table>

### Tägliche Wiederholung (FSRS)

Eine Sitzung mischt fällige und neue Karten aus allen Bereichen. Die Abstände richten sich nach dem Lernalgorithmus **FSRS**: Jede Karte kommt kurz vor dem Vergessen wieder. Unter den Bewertungsknöpfen steht, wann die Karte jeweils wiederkehrt.

<table><tr><td align="center" valign="top"><img src="../screenshots/de/review-front.png" width="210" alt="Karte: Indonesisch → Deutsch"><br><sub>Karte: Indonesisch → Deutsch</sub></td><td align="center" valign="top"><img src="../screenshots/de/review-back.png" width="210" alt="Aufgedeckt, mit Beispielsatz und Bewertung"><br><sub>Aufgedeckt, mit Beispielsatz und Bewertung</sub></td></tr></table>

Bewertet wird per Tippen oder Tastatur. Produktive Karten („Übersetze ins Indonesische“) werden erst freigeschaltet, wenn die Wiedererkennung sitzt.

### Indonesisch

Der Bereich **Indo** bündelt Wortschatz, Grammatik, Lesetexte und die Wortanalyse.

<table><tr><td align="center" valign="top"><img src="../screenshots/de/id-hub.png" width="210" alt="Hub"><br><sub>Hub</sub></td><td align="center" valign="top"><img src="../screenshots/de/id-vocab.png" width="210" alt="Wortschatz A1–C1"><br><sub>Wortschatz A1–C1</sub></td><td align="center" valign="top"><img src="../screenshots/de/id-grammar.png" width="210" alt="Grammatiklektionen"><br><sub>Grammatiklektionen</sub></td><td align="center" valign="top"><img src="../screenshots/de/id-readings.png" width="210" alt="Lesetexte"><br><sub>Lesetexte</sub></td></tr></table>

- **Wortschatz**: 764 Wörter in Wortfamilien, nach Nützlichkeit sortiert, mit Beispielsatz und Audio.
- **Grammatik**: 42 Lektionen mit Tabellen, Beispielen und Übungen (Lückentext, Multiple Choice, Satzbau, Übersetzung).
- **Lesetexte**: gestufte Texte mit Glossar zum Antippen und Verständnisfragen.

<p align="center"><img src="../screenshots/de/id-grammar-lesson-desktop.png" width="720" alt="Grammatiklektion am Desktop: meN-Präfix und Nasalregeln"><br><sub>Grammatiklektion am Desktop: meN-Präfix und Nasalregeln</sub></p>

<table><tr><td align="center" valign="top"><img src="../screenshots/de/id-grammar-lesson.png" width="210" alt="Lektion am Handy"><br><sub>Lektion am Handy</sub></td><td align="center" valign="top"><img src="../screenshots/de/id-reading.png" width="210" alt="Lesetext mit Übersetzung"><br><sub>Lesetext mit Übersetzung</sub></td><td align="center" valign="top"><img src="../screenshots/de/id-analyze-result.png" width="210" alt="Wortanalyse: mempertimbangkan"><br><sub>Wortanalyse: mempertimbangkan</sub></td></tr></table>

Die **Wortanalyse** zerlegt ein Wort in Wurzel und Affixe (hier *timbang* + *memper-* + *-kan*), erklärt die Affixe und zeigt die Wortfamilie.

### Aksara Jawa und Basa Jawa

Zwölf Lektionen führen durch die Schrift (Hanacaraka). Dazu kommen ein **Transliterator** (lateinisch → Aksara Jawa) und ein **Schreibpad**. Die Sprachebenen **ngoko, krama und krama inggil** lernst du im Wortschatz (209 Wörter) und in sieben Lektionen.

<table><tr><td align="center" valign="top"><img src="../screenshots/de/jv-hub.png" width="210" alt="Hub Jawa"><br><sub>Hub Jawa</sub></td><td align="center" valign="top"><img src="../screenshots/de/jv-aksara.png" width="210" alt="Aksara-Lektionen"><br><sub>Aksara-Lektionen</sub></td><td align="center" valign="top"><img src="../screenshots/de/jv-aksara-lesson.png" width="210" alt="Eine Schriftlektion"><br><sub>Eine Schriftlektion</sub></td><td align="center" valign="top"><img src="../screenshots/de/jv-tools.png" width="210" alt="Transliterator & Schreibpad"><br><sub>Transliterator & Schreibpad</sub></td></tr></table>

<table><tr><td align="center" valign="top"><img src="../screenshots/de/jv-vocab.png" width="210" alt="Javanischer Wortschatz mit Sprachebenen"><br><sub>Javanischer Wortschatz mit Sprachebenen</sub></td><td align="center" valign="top"><img src="../screenshots/de/jv-grammar-lesson.png" width="210" alt="Lektion zu den Sprachebenen"><br><sub>Lektion zu den Sprachebenen</sub></td></tr></table>

### Üben und Tests

15 Übungsmodi trainieren gezielt einzelne Fähigkeiten (Vokabel-Quiz, Schreiben, Hörverstehen, Diktat, Grammatik-Drill …). Freies Üben beeinflusst deinen Wiederholungsplan nicht, die Ergebnisse werden aber gespeichert. Für jedes Niveau gibt es einen gemischten **Test** (Bestehensgrenze 70 %); passende CEFR-Can-do-Listen zeigen, was du schon kannst.

<table><tr><td align="center" valign="top"><img src="../screenshots/de/practice.png" width="210" alt="Übungsmodi"><br><sub>Übungsmodi</sub></td><td align="center" valign="top"><img src="../screenshots/de/tests.png" width="210" alt="Niveautests"><br><sub>Niveautests</sub></td></tr></table>

### Entdecken, Fortschritt und Schreiben

- **Entdecken** zeigt zufällige Wörter aus dem Wiktionary (zwischengespeichert), zum Stöbern und Nachschlagen.
- **Fortschritt** zeigt Serie, Wiederholungen, Aktivität und die Fälligkeiten der nächsten 14 Tage.
- **Schreiben** protokolliert Sitzungen mit dem KI-Tutor (Bewertung, Korrekturen, neue Wörter) und sammelt wiederkehrende Fehler als Lernthemen.

<table><tr><td align="center" valign="top"><img src="../screenshots/de/discover.png" width="210" alt="Entdecken"><br><sub>Entdecken</sub></td><td align="center" valign="top"><img src="../screenshots/de/progress.png" width="210" alt="Fortschritt"><br><sub>Fortschritt</sub></td><td align="center" valign="top"><img src="../screenshots/de/journal.png" width="210" alt="Schreiben & Lernthemen"><br><sub>Schreiben & Lernthemen</sub></td></tr></table>

### Am Desktop

Dieselbe App passt sich großen Bildschirmen an: Navigation oben, Inhalte mittig.

<p align="center"><img src="../screenshots/de/dashboard-desktop.png" width="640" alt="Startseite am Desktop"><br><sub>Startseite am Desktop</sub></p>

<p align="center"><img src="../screenshots/de/progress-desktop.png" width="640" alt="Fortschritt am Desktop"><br><sub>Fortschritt am Desktop</sub></p>

### KI-Tutor per MCP

Unter **Konto → KI-Tutor (MCP)** erzeugst du ein Token und verbindest Claude oder einen anderen MCP-Client. Der Tutor kennt deinen Lernstand, schreibt mit Wörtern, die du schon kennst, korrigiert und trägt Fehler als Lernthemen ein. Die Anleitung steht in der [Einrichtung](einrichtung.md#ki-tutor-per-mcp).

---

Die Screenshots entstehen automatisch mit `scripts/screenshots.mjs` (siehe [Architektur](architektur.md#screenshots-neu-erzeugen)).
