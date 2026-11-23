# Lesan – 1.0 RC1 (لِسان · Deutsch lernen, A0 → TestDaF)

*Lesan* joins German **lesen** ("to read") and Arabic **لسان** *lisān* ("tongue, language"). Formerly "LeseTheorie Deutsch". Brand guide: `docs/brand/BRAND.md` in the project folder.

Learn German step by step: from your very first word (A0) to C1 reading and TestDaF.
Menus and explanations in **English, العربية or Deutsch**.

## Run it

- **Easiest:** double-click `index.html`. Everything works offline in your browser.
- **With progress saved to disk + installable app (PWA):** double-click `start_windows.bat` (Windows) or run `./start_mac_linux.sh` (Mac/Linux), then open http://localhost:8000.
  Progress is written to `user_progress.json` next to the app. Over http the app also caches itself for offline use and can be installed from the browser menu.

Audio uses the browser's built-in German voice (Chrome, Edge and Safari work best). Recording uses your microphone and stays on your device; the optional pronunciation check uses the browser's speech recognition (in Chrome the audio is processed by Google).

## What's new

**1.0 RC1**
- **Goethe-Zertifikat practice (`#/goethe`):** B1, B2 and C1, two practice sets each, in the official module structure (Lesen, Hören, Schreiben, Sprechen). Each level opens when you reach it or finish half of the level below ("try anyway" is always possible). TestDaF opens at B2 the same way.
- **Fresh questions:** reading, listening, exam-prep and TestDaF retakes show new items; grammar drills are generated; a new open sentence bank uses Tatoeba sentences and Wiktionary word data (see Settings → Sources & licences).
- **First run:** "I'm new" starts at A0, "I know some German" runs the placement test. Arabic browsers get the Arabic interface.
- **⚑ Report a problem** on every question, **About** and **Privacy** pages, optional cookieless analytics.
- **Safer and sturdier:** progress syncs between open tabs, imported profiles are size-capped, the local server has automated safety tests, and the interface was checked for layout at 375 px, contrast and screen-reader names.

**v10.2 – GJU TestDaF Academy (`#/testdaf`)**
- Roadmap A0 → B1 → TDN 3 → TDN 4 → TDN 5 with readiness per part (LV, HV, SA, MA) and goal checks for 4 × TDN 4 (admission) and 4 × TDN 5.
- LV Trap Detective (Ja / Nein / Text sagt dazu nichts) with the deciding sentence highlighted in the text.
- HV note-taking trainer: signal words, shorthand quiz, drills you can hear only once or twice, scratchpad.
- SA template studio: 7-paragraph builder with Redemittel chips, Nominalstil helper, word counter and an automatic rubric estimate (Gesamteindruck · Behandlung der Aufgabe · Sprachliche Realisierung).
- MA speaking booth: tasks 1–7 with classic (or digital) preparation/speaking timers, beeps, recording, optional transcription, TDN-5 model answers read aloud.
- Two full mock exams in the classic format (LV 30 items · HV 25 items · SA · MA 7 tasks) with section timers, text highlighter, digital scratchpad, scorecard and a printable practice certificate.
- Scores are **estimates** on the published 0–20 point scale (0–4 unter TDN 3 · 5–9 TDN 3 · 10–15 TDN 4 · 16–20 TDN 5). Official cut-offs are not published. All texts are original; this is not an official TestDaF product. Research notes and sources: `docs/testdaf_research.md` in the project folder.

**v10.1**
- Read-aloud no longer stalls (the active utterance is kept alive, with a watchdog timer).
- Own texts: offline level estimate (CEFR + Lexile-style score) and up to 5 automatic questions with evidence quotes.
- More content: 10–12 grammar drills per level A1–C1, 4 reading texts and 4 listening tracks each for B2 and C1, Arabic glosses for all vocabulary.
- Pronunciation practice (record, play back, optional recognition) in the practice hub and in A0–B1 lessons.
- Exam prep: timed Goethe/telc *Richtig/Falsch* and TestDaF *Ja/Nein/Text sagt dazu nichts* drills.
- Import custom exercises (words, grammar, listening, writing) from JSON – Settings → *Import exercises* (download the example file there).
- Offline PWA support (manifest + service worker when served over http/https).
- Security & accessibility: all imported/restored data is validated and escaped, the local server rejects requests from other websites, keyboard navigation in the reader, better contrast, screen-reader announcements.

## Files

```
index.html              app shell
manifest.json, sw.js    PWA (only used over http/https)
css/app.css             design system (light + dark, RTL for Arabic, mobile)
css/testdaf.css         TestDaF academy styles
js/content.js           core reading / listening / writing / vocabulary / grammar content
js/extra.js             A0 course, extra texts, level descriptions, glossary, Arabic translations
js/content-plus.js      v10.1 content expansion + exam-prep drills
js/i18n.js              interface text (en / ar / de)
js/app.js               the application
js/i18n-testdaf.js      TestDaF interface text (en / ar / de)
js/testdaf.js           TestDaF trainer content
js/testdaf-mocks.js     the two mock exams
js/testdaf-app.js       the TestDaF academy
server.py               optional local server (progress on disk)
```

## Importing content

- **Texts:** Settings → *Import texts (JSON)*: an array of passages in the format of `js/content.js`.
- **Exercises:** Settings → *Import exercises (JSON)*: `{ "words": { "A1": [...] }, "grammar": { "A2": { "caseDrills": [...] } }, "listening": { "B1": [...] }, "writing": { "B1": { "scrambles": [...], "errors": [...] } } }` – use *Example file* for a template.
