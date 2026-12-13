---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 0
failedChecks: { app-content-guide: 1, checks-pass: 8 }
---

# Plan: biologie-oekosysteme, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-12. Explore, Plan, Code, Commit.*

## Goal

<!-- 1–2 sentences: what learners do, what they learn. -->

## Key decisions

<!-- One line each: decision and reason. Archetype first. Your own choice without the creator: mark "(guess)". -->

- Archetyp `explainer` (Format 2, Strang `biologie/umwelt`): Kinder lesen erklärende Seiten mit Abbildungen und üben dazwischen; `quiz` hat keine Erklärseiten, `interactive` wäre ein eigenes Spiel. Interaktive Teile (Schlüssel, Netzbild) sind Vue-Komponenten im Explainer.
- Ein Ort, ein wachsendes Netzbild: Teich am Waldrand. Entscheidung aus dem Auftrag.
- Komponenten: `Bestimmungsschluessel` (Ja-Nein-Schlüssel mit Foto und Merkmalen), `Netzbild` (Karten und Pfeile, Rollenfarben, Art entfernen; Pfeilstil als Prop, damit er nach #405 austauschbar ist). Beide unter 20 kB gzip, importieren nur `vue` und Runtime. (guess: genaue Gestalt, bis Musterseite)
- Vorhandenes vor Neuem: Fotos aus Commons/Klexikon; Zeichnungen nur nach Suche, Fable-Agent für Netz-Pfeil-Symbole und Teichzonen-Schnitt, wenn nichts Freies passt. Keine 3D-Modelle (der Raum ist hier nicht der Inhalt). (guess)
- Figuren (guess): drei Kinder und eine Lehrkraft der Klasse 6b-Welt (Jona, Selin, Mia, Frau Berg aus `lernapps-exercise-patterns`), ein Teichausflug mit Lupe und Notizheft; ihre Namen sind fest für die ganze App.
- Fachwörter nach KMK 2024: Erzeuger, Verbraucher, Zersetzer; Karte sagt Produzent, Konsument, Destruent: Glossar nennt beide Formen. Meldung an den Orchestrator für `map-review`.
- Kapitelschnitt: 2 Kapitel, 3 + 3 Seiten, dazu eine Sammel-Wiederholung am Anfang von Kapitel 1.

## Notes

<!-- Strand or subject, competencies by chapter (ids), didactic approach, scope, sources and licences, open questions. -->

**Strang:** `biologie/umwelt` („Lebewesen in ihrer Umwelt“, Karte `biologie`, `explainerFocus: strand`). Welle 1 = Stufe 5-6. Die Karte wird nicht geändert.

**Kompetenzen Welle 1 (ids und „Ich kann“ aus der Karte, unverändert):**

| Kap. | id | Schritt | öffnet | Voraussetzung |
|---|---|---|---|---|
| 1 | `arten-bestimmen`: Ich kann Pflanzen und Tiere mit einem Bestimmungsschlüssel oder einer Bestimmungs-App bestimmen. | 2 | 13 | `pflanzenorgane` (#407) |
| 1 | `oekosystem-grundbegriffe`: Ich kann an einem heimischen Ökosystem wie Wiese, Wald oder Gewässer beschreiben, was Lebensraum (Biotop) und Lebensgemeinschaft (Biozönose) sind. | 3 | 12 | `arten-bestimmen` |
| 2 | `nahrungsbeziehungen`: Ich kann Nahrungsketten und Nahrungsnetze zeichnen und darin Produzenten, Konsumenten und Destruenten zuordnen. | 5 | 9 | `oekosystem-grundbegriffe`, `fotosynthese` (#405) |
| 2 | `eingriffe-des-menschen`: Ich kann an einem Beispiel beschreiben, wie Eingriffe des Menschen wie Düngung, Versiegelung oder Begradigung ein Ökosystem verändern. | 6 | 4 | `nahrungsbeziehungen` |

Nicht in dieser App: `tierkommunikation` (#416). Von außen gebraucht und am Kapitelanfang kompakt wiederholt (Sammel-Wiederholung `recap`): `pflanzenorgane` (Blatt, Wurzel, Sprossachse: gebraucht für Merkmale der Teichpflanzen) und `fotosynthese` (Pflanzen stellen Traubenzucker her: gebraucht für Erzeuger). Tiere als Wirbeltiere (`wirbeltierklassen`, #406) brauche ich nur als Wörter in den Beispielen (Fisch, Lurch, Vogel), nicht als Voraussetzung.

**Kapitelschnitt (Welle 1), eine Seite je Gedanke, Auftrag darf anders geschnitten werden:**
1. Kapitel `wer-lebt-hier` · „Wer lebt hier?“: Recap `pflanzenorgane`, `fotosynthese`; Seiten `pflanzen-bestimmen`, `tiere-bestimmen` (beide `arten-bestimmen`), `biotop-biozoenose` (`oekosystem-grundbegriffe`).
2. Kapitel `netz` · „Wer frisst wen?“: Seiten `nahrungsketten`, `nahrungsnetz` (beide `nahrungsbeziehungen`), `eingriffe` (`eingriffe-des-menschen`).

**Didaktik:** Ein Ort, der Teich am Waldrand, mit wiederkehrenden Kindern (Klasse 6b-Stil, eigene Namen, Entscheidung im Plan). Das Netzbild wächst: Seite 1 die bestimmte Pflanze als Karte, Seite 2 die Tiere, Seite 3 Biotop und Biozönose getrennt, Seite 4 Pfeile einer Kette, Seite 5 das Netz mit Farben (Erzeuger, Verbraucher, Zersetzer), Seite 6 ein Eingriff, Art entfernen. Struktur und Funktion: Bau der Merkmale zur Angepasstheit (Seerose: Schwimmblatt mit Luft; Schilf; Ente: Schwimmhaut; Libellenlarve: Fangmaske; Gebiss/Schnabel nach Nahrung). Beobachten im Freiland (Anleitung ohne Tiere mitzunehmen: Foto, Skizze, Lupe, Zählbogen).

**Wie die Kinder zur Kompetenz kommen (abgeleitet, nicht abgelesen) und welche Fehlvorstellung das Feedback fängt:**
- `arten-bestimmen`: Sie lesen den Schlüssel nicht vor, sondern sehen ein Foto, beantworten Ja-Nein-Fragen nach Merkmalen, landen bei einer Art und prüfen die Merkmale am Bild; später wählen sie am neuen Fall die Merkmalsfrage, die zwischen zwei ähnlichen Arten trennt. Fehler: nach der Größe oder dem Eindruck statt nach einem festen Merkmal fragen; „der Schlüssel zeigt, wie nah verwandt zwei Arten sind“.
- `oekosystem-grundbegriffe`: Sie sortieren Funde vom Teich in Biotop und Biozönose und deuten Fälle (Wasser, Luft, Totholz, Laub, Stein; Ente, Laub?). Fehler: Biotop = nur Wasser; Tote Pflanzenreste = Biozönose; Biozönose = nur Tiere.
- `nahrungsbeziehungen`: Sie lesen Pfeile als „wird gefressen von“ und „geht Stoff und Energie hin“, bauen Ketten aus Beobachtungen am Teich und ordnen Rollen (Erzeuger, Verbraucher, Zersetzer). Fehler: Pfeil verkehrt herum; Pflanze als Verbraucher von Dünger; Zersetzer als Schädling; „Sonne“ als Erzeuger.
- `eingriffe-des-menschen`: Sie nehmen eine Art aus dem Netz und folgen den Pfeilen; deuten Düngung, Fischbesatz, Begradigung am Fall und urteilen mit Gründen (Fakt oder Wertung). Fehler: nur die Art selbst ist betroffen; Raubtiere sind schädlich; „Mehr Fische sind besser“.

**Umfang (Scope):** In: heimischer Teich am Waldrand, Pflanzen und Tiere Mitteleuropas, Ja-Nein-Schlüssel (kein mehrstufiger Mehrfachschlüssel), Biotop und Biozönose ohne Umweltfaktoren (kommen in Kap. 3), Nahrungsketten/-netze mit höchstens 12 Arten, drei Eingriffe. Aus: Messen der Umweltfaktoren, Sukzession, Energiepyramide, Beziehungen (Konkurrenz, Parasitismus), Kohlenstoffkreislauf (Inkremente); Bestimmungs-Apps nur als Hinweis (keine Konten, keine Installation nötig). Sprache: Deutsch.

**Bildplan:** Echte Fotos der Arten (Commons, nur CC0/CC BY/CC BY-SA/PD), Schemata aus Commons/Klexikon wenn vorhanden. Selbst gezeichnet (Fable): Teichzonen-Schnitt falls keine passende freie Vorlage, Pfeil-Symbole des Netzbilds nach Festlegung durch #405. Bilderliste: `.vibe/research/bilder.md`.

**Quellen (geöffnet, Text per Klexikon-API gelesen; Fakten, keine Sätze):** Klexikon „Ökosystem“, „Biotop“, „Nahrungskette“, „Teich“, „Dünger“ (https://klexikon.zum.de/wiki/…, CC BY-SA 4.0). Fund: Klexikon „Nahrungskette“ sagt, Pflanzen holten ihre „Bausteine“ aus dem Boden; das ist verkürzt (Kohlenstoff kommt aus der Luft, Fotosynthese). Ich folge der Fotosynthese-Seite von #407/#405, nicht dem Klexikon. Klexikon-Artikel „Nahrungsnetz“, „Zersetzer“, „Begradigung“, „Bestimmungsschlüssel“, „Eutrophierung“, „Stockente“ gibt es unter diesen Titeln nicht. NICHT GEPRÜFT: BfN, UBA, NABU-Fachseiten (nur Startseiten erreicht); Fakten zu Eutrophierung und Begradigung stehen bis dahin nur auf Klexikon „Dünger“ und „Ökosystem“ und werden vor dem Schreiben aus UBA/BfN belegt.

**Offene Punkte:** Steckbrief/Vergleichstabelle (#406) und Netz-/Kreislaufpfeile (#405) kommen vom Orchestrator; die Musterseite hält beides austauschbar (Komponente `Netzbild` mit Pfeilstil als Prop, Steckbrief als `table` mit höchstens 3 Spalten).

**Prüfer, Runde 1 (Musterseite und ganze App):** Gefunden und geändert: Fehler in `nur-fresser` (Gruppen verwechselt), „Drei Beispiele“ bei vier Punkten, Brennnessel „kaum gefressen“, Seerose „Stiel trägt“, Versiegelung ohne Übung, Wortgleichung unscharf, Löffler-Rückmeldung zu absolut, Seerosenblatt abschneiden (Naturschutz) durch Foto ersetzt; Begriffe vor Erklärung (Pilz, Erzeuger, Hallimasch, Mineralstoffe auf der Biotop-Seite), Netzbild „wächst“ nicht (jetzt alle Karten bis zur Seite, Legende Pflanze/Tier bis die Rollen erklärt sind), orphane Vergleiche (Sieb, Rohr, Paddel, Haus), Selins Fund wird bestimmt, Namen Schnecke/Libelle vereinheitlicht, Urteil mit Gründen geübt, Glossar Fakt/Wertung/Mineralstoffe. Übungen: richtige Option nie die längste (Skript), 3 triviale ersetzt, 7 Wahr/Falsch gemischt. Noch offen: einige Übungen bleiben leicht (z. B. `schluessel-anwenden`: Foto steht schon auf der Seite), Textlänge 350 Wörter bei 4 Seiten leicht überschritten (Hint), Löffler/Teichmolch/Teichmuschel nur in Übungen genannt (neue Fälle).
**Ungeprüft:** BfN/UBA/NABU (nicht erreichbar), KMK-Text, dunkles Farbschema des Netzbilds, schwaches Gerät, Screenreader.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator: Plan-Schnitt ja (2 Kapitel, 6 Seiten plus Wiederholung, Bestimmungsschlüssel und Netzbild mit austauschbarem Pfeilstil, kein 3D). KMK-Wörter Erzeuger/Verbraucher/Zersetzer, Kartenwörter im Glossar: ja. Klexikon 'Bausteine aus dem Boden' nicht folgen: richtig. Bilder: iNaturalist (CC0/CC BY/CC BY-SA, research grade, large.jpg, jedes Foto ansehen), GBIF als Ausweichquelle, Commons nur über den web-fetch-Agenten, Schemata erst danach von Fable. Nicht auf Commons warten.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

Quelle aller Antworten: Auftrag lernapps/apps#415 (`.epic/auftrag.md`), gemeinsame Regeln mit Nachträgen 1 bis 7 (`.epic/regeln.md`) und die Nachricht des Orchestrators, der in der Rolle des Menschen antwortet. Keine eigene Befragung nötig; Lücken sind unten mit „(guess)“ markiert.

- Goal: „Ich verstehe, wie Lebewesen und Umweltfaktoren an einem Ort ein Ökosystem bilden, wie Nahrungsnetze, Energiefluss und Stoffkreisläufe es zusammenhalten, wie es sich verändert und wie der Mensch es gefährden und schützen kann.“ Welle 1 baut nur die Stufe 5-6: Arten bestimmen, Biotop und Biozönose, Nahrungsketten und -netze, Eingriffe des Menschen.
- Learners: Biologie, Klasse 5-6, Gymnasium, Realschule und Gesamtschule. Vorwissen: Pflanzenorgane (#407), Fotosynthese (#405). Bestimmen, zählen, messen und beobachten im Freiland; bei Eingriffen des Menschen Fall und Urteil.
- Model and focus: Muster sind die vier fertigen Apps: biologie-koerper (Seitenaufbau, Geschichte mit Figuren), biologie-pflanzen (Vergleichstabelle, 3D, Lebenskreis, der wächst), biologie-zelle (virtuelles Mikroskop), biologie-sexualitaet (Übungen mit Grenzfällen und Datenaufgaben). Schwerpunkt: Struktur und Funktion zuerst (Nachtrag 7), anspruchsvolle Übungen (Nachtrag 4), echte Bilder (Abschnitt 5).
- Hurdles: Fehlvorstellungen: „Ein Pfeil im Nahrungsnetz zeigt, wer wen frisst“ (statt: wohin Stoffe und Energie gehen), „Wenn man eine Art entfernt, geschieht nur dort etwas“, „Raubtiere sind schädlich“, „Pflanzen fressen Dünger / holen ihre Nahrung aus dem Boden“, „Zersetzer sind Schädlinge“, „Biotop ist nur das Wasser / Lebensgemeinschaft ist nur die Tiere“, „Ein Bestimmungsschlüssel erkennt alles, es gibt nur eine Reihenfolge“. Beobachten im Freiland (Wiese, Hecke, Teich) als Anleitung ohne Tiere mitzunehmen.
- Content: Ich schreibe aus offenen Quellen (Klexikon, BfN, UBA, NABU, Commons); Fakten, keine Sätze. Bilder frei lizenziert; Zeichnungen, die es nicht gibt, gibt ein Fable-Agent aus. Kein eigenes Material der Lehrkraft.
- Amount: Welle 1: 2 Kapitel (Kap. 1 und 2), 6 Inhaltsseiten und eine Sammel-Wiederholung, 4 bis 6 Übungen je Seite. Später: Inkremente 7-8 (Kap. 3-4) und 9-10 (Kap. 5-6).
- Languages: nur Deutsch.
- Look and feel: fixed by the archetype (Aussehen der Runtime, ruhig wie ein Arbeitsblatt, Dunkelmodus folgt dem Gerät); ein Ort (Teich am Waldrand), ein Netzbild, das wächst; wiederkehrende Figuren wie in den Mustern. Dunkelmodus folgt dem Gerät.
- Terms: Biotop, Biozönose, Ökosystem, Erzeuger, Verbraucher, Zersetzer (KMK 2024; nicht „Produzent/Konsument/Destruent“ im Text, sie stehen im Glossar als Nebenform), Angepasstheit, Nahrungskette, Nahrungsnetz, Bestimmungsschlüssel, Vermutung, Variable, Kontrolle, Ergebnis.
- Finding the app: „Ökosystem Teich Klasse 5“, „Nahrungskette Nahrungsnetz erklärt“, „Arten bestimmen Bestimmungsschlüssel“, „Biotop Biozönose“, „Eingriffe des Menschen Ökosystem“.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja. Auf mein Ja warten, auch wenn keine Frage offen ist. Struktur-Funktion-Tabelle in .vibe/research/; auf der Seite statt Tabelle mit 3+ Spalten eine Liste 'Teil: Bau → Aufgabe, weil …' (360 px). Musterseite nahrungsketten gut gewählt. Pfeile von #405 kommen nach dessen Musterseite.

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->
<!-- archetype: content-method -->

**Abschnitte (ids gleich auf jeder Seite):** `einstieg` (Beobachten, Ziel mit Frage), `erklaerung` (Bau, Aufgabe, Grund; Tabelle Teil | Bau, Aufgabe und Grund mit höchstens 3 Spalten, Hinweis, wo der Vergleich nicht passt), `uebung`, `rueckblick` (Netzbild mit Stand, Ausblick). Muster: biologie-pflanzen `bau/bluete-bau`.

**Struktur und Funktion (Nachtrag 7):** Für jede Seite führe ich `.vibe/research/struktur-funktion.md` (Teil | Bau | Funktion | Grund | Stelle | Übung). Leere Zelle = Fund. Der Einstieg verrät nie, was die Seite erst erklärt; Fragen kommen nach der Erklärung.

**Seiten (je eine Zeile Engagement: Einstieg · Wechsel · Belohnung · Geschichte):**
- `wer-lebt-hier/recap` (Recap `biologie/pflanzenorgane`, `biologie/fotosynthese`, kompakt, kein Aufgabenzwang).
- `pflanzen-bestimmen` (`arten-bestimmen`): Einstieg: drei Teichpflanzen als Fotos, Kinder sehen Blattform und Standort (beobachten). Erklärung: Merkmale (Blattform, Blattrand, Stand im Wasser/am Ufer), wozu Bestimmungsschlüssel dienen, wie ein Ja-Nein-Schlüssel gebaut ist („Gabelung“: jede Frage teilt in zwei) und warum feste Merkmale fragen (nicht Größe/Farbe); Bau–Funktion: Schwimmblatt, Schilfhalm, Wasserlinse, Weide, Brennnessel. Komponente `Bestimmungsschluessel` mit Foto. Übungen: Schlüssel anwenden an neuem Foto; Fehler im Schlüssel finden; Merkmalsfrage wählen, die zwei ähnliche Arten trennt; Merkmal → Aufgabe (Schwimmblatt). Netzbild: Pflanzenkarte.
- `tiere-bestimmen` (`arten-bestimmen`): Tiere: Beinzahl, Flügel, Schwimmhaut, Schnabel; Teichtiere (Stockente, Teichfrosch, Libelle, Rückenschwimmer, Hecht, Schnecke); Bau–Funktion Ente (Schwimmhaut), Libellenlarve; Freiland-Anleitung ohne Tiere mitzunehmen (Foto, Skizze, Lupe, Zählbogen, Bestimmungs-App als Hilfe). Komponente `Bestimmungsschluessel` wiederverwendet (zweiter Schlüssel). Netzbild: Tierkarten.
- `biotop-biozoenose` (`oekosystem-grundbegriffe`): Einstieg: Teichfoto, alles benennen, was zu sehen ist. Erklärung: Biotop (Wasser, Licht, Boden, Luft, Totholz, Steine), Biozönose (Pflanzen, Tiere, Pilze), zusammen Ökosystem; auch ein Baumstumpf; Tabelle Teil | Bau/Beispiel | Aufgabe; Schichtung Teichzonen (Bau → Funktion: Röhricht schützt Ufer, Tiefwasser). Übungen: Funde zuordnen (Grenzfälle: Laub, Totholz, Eisvogelnest), anderes Ökosystem (Wiese, Hecke) deuten, Fehlvorstellung „Biotop = Wasser“. Netzbild: getrennt Biotop/Biozönose.
- `nahrungsketten` (`nahrungsbeziehungen`): Pfeil „wird gefressen von“, Energie und Stoffe gehen mit; Erzeuger (Fotosynthese), Verbraucher, Zersetzer; Bau–Funktion Gebiss/Schnabel/Mundwerkzeuge; Kette am Teich aufbauen (`ordering`). Netzbild: Pfeile einer Kette, Rollenfarben.
- `nahrungsnetz` (`nahrungsbeziehungen`): Netz aus Ketten, Mehrfachfresser; Zersetzer schließen den Kreis; Netz lesen und zeichnen; Fall: eine Art fällt aus. Komponente `Netzbild` interaktiv.
- `eingriffe` (`eingriffe-des-menschen`): Fälle Düngung (Algen, Sauerstoff), Fischbesatz, Begradigung/Versiegelung; im Netzbild Art entfernen und folgen; Ende: eigener Fall mit Urteil (Fakt oder Wertung, dafür/dagegen).

**Muster der Übungen (Pattern):** `single-choice` Fall deuten (neue Beobachtung), `matching` Teil ↔ Aufgabe, `multiple-choice` Zuordnung (Biotop/Biozönose) mit Grenzfällen, `ordering` Kette, `true-false` mit Begründung im Feedback, `number` Zählaufgaben (Zählbogen, Mittelwert, typische Fehlwerte). Mindestens die Hälfte je Seite Anwenden/Erklären/Deuten, Optionslänge und Position gemischt, richtige Option nicht am längsten. Rückmeldung je falscher Antwort mit Grund.
**Bilder:** Artenfotos iNaturalist (CC0/BY/BY-SA, Urheber ins Feld `author`), alles im Nachweis; Schemata erst nach Suche, dann Fable. Alt-Texte beschreiben, was man sehen soll.
**Daten:** `src/data/arten.yaml` (id, Name, Rolle, Merkmale, Bild, Lizenz) einmal, von beiden Komponenten gelesen (als Props).
**Komponenten:** `Bestimmungsschluessel` (Props: Baum mit Fragen/Ja/Nein/Ergebnis, Karten; zeigt den Weg und die Art; prüft nichts, ist keine Übung) und `Netzbild` (Props: Knoten, Pfeile, Rollen, `stufe`, `entfernt`, Pfeilstil; zeigt den Zustand, Art-Entfernen als Knopf, Text der Folgen; nojs-Liste). Warum keine Blocks: kein Block zeichnet Netz mit Zustand.
**Spätere Kapitel:** neues Kapitel = Ordner mit `chapter.yaml`, Seiten, `Netzbild` mit höherem `stufe`; Arten aus `arten.yaml`.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Muster: Seite nahrungsketten komplett (Struktur-Funktion-Tabelle, Fotos, Übungen, Komponente Netzbild), bei 360 und 1280 px prüfen
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Orchestrator: Ja, die anderen Seiten folgen dem Muster. zersetzer-versuch angleichen (gleiche Länge, gleicher Ton), alle Übungen von Anfang an so schreiben. Pfeilrichtung einmal ausdrücklich im Text und eine Übung Pfeil lesen. Pfeile von #405 nur wo Stoffe fließen; für 'wird gefressen von' bleibt mein Pfeil. iNaturalist 1024 px ok (Nachtrag 8). Fische: Rutilus rutilus oder Perca fluviatilis mit original probieren, sonst bleibt die Kette. Hallimasch: Satz 'kann auch lebende Bäume befallen' oder reiner Zersetzer (Regenwurm, Bakterien/Schimmel). Steckbrief von #406 kommt nach dessen Musterseite.
- [x] Komponente Bestimmungsschluessel mit Test und nojs; Seite pflanzen-bestimmen (iNaturalist-Fotos, Nachweis)
- [x] Seite tiere-bestimmen mit Freiland-Anleitung
- [x] Seite biotop-biozoenose und Sammel-Wiederholung
- [x] Seite nahrungsnetz (Netzbild interaktiv)
- [x] Seite eingriffe (Fälle und Urteil)
- [x] Selbsteinschätzung der Kapitel, Glossar, Medienübersicht, Lizenzdateien, README
- [x] Struktur-Funktion-Tabelle und Prüfung der Übungen per Skript über alle Antworten
<!-- tasks: pages (7 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Mensch (über Orchestrator): Ja, veröffentlichen als erste Version
- [x] (skipped: Den Merge nach main macht der Orchestrator mit dem Menschen, nicht diese Session) Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [x] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [x] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->
Auch als Datei: `.vibe/entry/biologie-oekosysteme.yaml`. Die `commit`-Id kennt erst, wer gemergt hat. `url` ist die Adresse aus dem Vorschau-Kommentar; Erste Version: Klasse 5-6 (Strang `biologie/umwelt`, 4 von 14 Bausteinen).

```yaml
# yaml-language-server: $schema=https://lernapps.net/apps/schemas/entry.v1.schema.json
title: "Ökosysteme: Wer lebt hier und wie hängt alles zusammen?"
subject: biologie
grades: [5, 6]
summary: >-
  Du besuchst einen Teich am Waldrand. Du bestimmst Pflanzen und Tiere mit einem Bestimmungsschlüssel,
  beschreibst Biotop und Biozönose, stellst Nahrungsketten und ein Nahrungsnetz auf und prüfst, was ein
  Eingriff des Menschen auslöst. Das Netzbild wächst von Seite zu Seite.
url: https://lernapps.net/biologie-oekosysteme/
strand: biologie/umwelt
keywords:
  - Ökosystem
  - Teich
  - Nahrungskette
  - Nahrungsnetz
  - Bestimmungsschlüssel
  - Biotop
  - Biozönose
  - Eingriffe des Menschen
creator: { name: "Oliver Jägle" }
source: https://github.com/lernapps/biologie-oekosysteme
commit: "<VOLLE COMMIT-ID NACH DEM MERGE auf main: git rev-parse HEAD>"
fitness:
  account: false
  install: false
  storage: device
  thirdParty: none
  checked: false
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

Code; Checkpoints Recherche, Plan und Musterseite bestanden. Veröffentlichen gemeldet, vom Orchestrator mit vier Auflagen zurückgegeben (Steckbrief und Stoffpfeile, Netzbild in Kapitel 2, Fachquellen, leichte Übungen), dann mit einer Auflage zu Struktur und Funktion, Eutrophierungsquelle und Netzbild. Alle umgesetzt; der Mensch hat über den Orchestrator mit Ja freigegeben („ok als erste Version“). Merge, Katalogeintrag und Schließen des Issues machen Mensch und Orchestrator.

### Creator turns after the plan

Antworten des Orchestrators: Recherche, Plan, Musterseite, Veröffentlichen mit zwei Runden Auflagen, Freigabe. Dazu eine Mitteilung des Menschen („Weiter“).

### Where I had to guess

Figuren der Klasse 6b (Jona, Selin, Mia, Frau Berg); Kette Wasserlinse, Stockente, Rotfuchs, weil Fische und Libellenlarven bei iNaturalist nicht in brauchbarer Qualität zu finden waren; Symbole für den Zersetzer-Kasten (braunes Blatt, Raute); Tierkarte ohne Feld „Rolle“ (die Rollen kommen erst in Kapitel 2); Fakten zu Versiegelung, Düngung und Begradigung nur teilweise durch Wikipedia, Klexikon, UBA und BfN belegt.
