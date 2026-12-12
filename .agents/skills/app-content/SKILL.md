---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer „Ökosysteme: Wer lebt hier und wie hängt alles zusammen?“ (lernapps/apps#415), Strang `biologie/umwelt`, Deutsch. Welle 1 baut Klasse 5-6; 7-8 und 9-10 kommen als Inkremente (`increment/7-8`, `increment/9-10`). Gemeinsame Regeln des Epics: `.epic/regeln.md` (gehen vor).

## Curriculum

Biologie, Klasse 5-6, alle Schulformen. Orientierung: KMK-Bildungsstandards Biologie (2024) und die Lernlandkarte `biologie` (https://lernapps.net/apps/map/biologie/). Kein Lehrplan nötig: die Karte gibt die Reihenfolge. Fachwörter wie die KMK.

## Competencies

Kapitel `wer-lebt-hier` (Ordner `src/wer-lebt-hier/`):
- `arten-bestimmen`: „Ich kann Pflanzen und Tiere mit einem Bestimmungsschlüssel oder einer Bestimmungs-App bestimmen.“ Seiten `pflanzen-bestimmen`, `tiere-bestimmen` (mit Freiland-Anleitung).
- `oekosystem-grundbegriffe`: „Ich kann an einem heimischen Ökosystem wie Wiese, Wald oder Gewässer beschreiben, was Lebensraum (Biotop) und Lebensgemeinschaft (Biozönose) sind.“ Seite `biotop-biozoenose`.
- Sammel-Wiederholung `wiederholung` (`pflanzenorgane`, `fotosynthese`).

Kapitel `netz` (Ordner `src/netz/`):
- `nahrungsbeziehungen`: „Ich kann Nahrungsketten und Nahrungsnetze zeichnen und darin Produzenten, Konsumenten und Destruenten zuordnen.“ Seiten `nahrungsketten`, `nahrungsnetz`.
- `eingriffe-des-menschen`: „Ich kann an einem Beispiel beschreiben, wie Eingriffe des Menschen wie Düngung, Versiegelung oder Begradigung ein Ökosystem verändern.“ Seite `eingriffe`.

Übungs-ids stehen je Seite in der Datei; sie sind sprechend (`kette-ordnen`, `pfeil-richtung`).

## Content structure

Jede Seite hat die Abschnitte `einstieg` (etwas beobachten, Ziel mit Frage; verrät nie, was erst erklärt wird), `erklaerung` (je Teil: Bau, Aufgabe, Grund „weil …, darum …“, vollständig vor jeder Frage; auf der Seite eine Liste „Teil: Bau → Aufgabe, weil …“, keine Tabelle mit mehr als 3 Spalten), `uebung` (4 bis 6 Übungen, mindestens die Hälfte anwenden, erklären, deuten), `rueckblick` (Netzbild mit Stand, Ausblick). Struktur-Funktion-Tabelle je Seite: `.vibe/research/struktur-funktion.md`; leere Zelle ist ein Fund. Geschichte: Klasse 6b am Teich (Jona, Selin, Mia, Frau Berg), Notizheft und Lupe, immer dieselben Figuren, nur Namen, keine Bilder von Kindern. Länge: höchstens 350 Wörter Lesetext je Seite.

## Terminology

Erzeuger, Verbraucher, Zersetzer (KMK 2024); Glossar nennt auch Produzent, Konsument, Destruent. Biotop, Biozönose, Ökosystem, Nahrungskette, Nahrungsnetz, Bestimmungsschlüssel, Merkmal, Angepasstheit (nicht „Anpassung“). Pfeil „wird gefressen von“ (Pfeil zeigt zum Fresser; Stoffe und Energie gehen mit). Vermutung, Variable, Kontrolle, Ergebnis. Dezimalkomma, Einheiten mit Leerzeichen (10 cm). Anrede „du“. Fachwort beim ersten Vorkommen auf jeder Seite kurz erklären und ins Glossar.

## Exercise patterns

- Fall deuten (`single-choice`): neuer Fall mit Beobachtung; falsche Optionen sind Fehlvorstellungen mit eigener Rückmeldung; richtige Option weder die längste noch immer an Platz 1.
- Zuordnen (`matching`): Teil ↔ Aufgabe.
- Einordnen (`multiple-choice`): Biotop/Biozönose mit Grenzfällen (Laub, Totholz).
- Kette ordnen (`ordering`): Nahrungskette am Teich.
- Aussage prüfen (`true-false`): Begründung im Feedback.
- Zählen/Rechnen (`number`): Zählbogen, typische Fehlwerte.
- Schlüssel anwenden: Foto + Schlüssel (Komponente `Bestimmungsschluessel`), Frage danach als `single-choice` mit Material.
Musterseite: `src/netz/nahrungsketten.yaml`. Komponenten: `Netzbild` (Karten Erzeuger/Verbraucher/Zersetzer/Biotop, Pfeile „wird gefressen von“, Knopf „Art entfernen“ mit `entfernbar: true`, Pfeilliste als Text) und `Bestimmungsschluessel` (Ja-Nein-Schlüssel, Props `schritte`, `ergebnisse`); beide ohne Logik für Übungen, sie zeigen nur.

## Figures

Echte Fotos der Arten (iNaturalist CC0/CC BY/CC BY-SA, Commons über web-fetch; Urheber im Feld `author`, Lizenz als SPDX in `licence`, Quelle = Beobachtungs-URL), Alt-Text sagt, was man sehen soll. Netzbild-Farben und Formen: Erzeuger grün (Kreis), Verbraucher orange (Quadrat), Zersetzer braun (Raute); Unterschied immer auch durch Form und Beschriftung. Pfeilstil ist Prop der Komponente und wird nach #405 angepasst. Schemata erst nach Suche freier Vorlagen, dann Fable; eigene Werke CC BY-SA 4.0, Urheber Oliver Jägle. Bilder unter 300 kB, mindestens 1200 px breit.

## Sources

Klexikon (CC BY-SA 4.0: Ökosystem, Biotop, Nahrungskette, Teich, Dünger), BfN/UBA/NABU (zu belegen vor dem Schreiben zu Eutrophierung und Begradigung). Fakten, keine Sätze. Nicht gefolgt: Klexikon „Pflanzen holen Bausteine aus dem Boden“ (Fotosynthese-Seiten von #407/#405 gelten).

## Adding a chapter or round

1. Kompetenz aus `map/biologie` (strand `umwelt`), Ordner `src/<kapitel>/` mit `chapter.yaml` und Seiten anlegen, Kapitel in `src/app.yaml` eintragen.
2. Arten nur aus `src/data/arten.yaml` (id, Name, Rolle, Bild, Lizenz) verwenden; neue Arten dort ergänzen und Bild nachweisen.
3. Netzbild mit höherem `stufe` weiterführen (Kap. 3: Messwerte, Kap. 5: neue Pfeiltypen, Kap. 6: Energiepfeile).
4. Struktur-Funktion-Tabelle ergänzen, Übungen nach den Mustern, 1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt (Kapitel 1 und 2 haben je neun Übungen).
5. `npx --no -- lernapps check`, Seiten bei 360 und 1280 px ansehen, Prüfer (Lernende und Fach), commit.

## Rules learned from mistakes

- Netzbild: Die Spitze des Pfeils zeigt zum Fresser („wird gefressen von“). Jede Seite, die Pfeile zeigt, sagt es im Text (Fehlvorstellung: Pfeil zeigt zum Angegriffenen).
- Vergleiche (Sieb, Verpackung) immer mit dem Hinweis, wo sie nicht passen.
- Eine Seite hat höchstens 350 Wörter Lesetext und 350 Wörter in Übungen und Rückmeldungen (`explainer-text-load`).
- Artenfotos von iNaturalist: `author` mit Klarnamen oder Nutzername, Quelle ist die Beobachtungs-URL, `licence` CC-BY-4.0 / CC-BY-SA-4.0 / CC0-1.0, Bild höchstens 1024 px (large), unter 300 kB.
- Der Einstieg verrät keinen Zusammenhang, den die Seite erst erklärt.
