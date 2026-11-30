# Lesan: product scope (agreed 2026-11-23)

## Product
- **Audience:** Arabic speakers learning German for study or work in Germany (GJU students, TestDaF and Goethe candidates). English is a secondary UI language; German is available in Settings.
- **Levels:** A0 to C1. No C2.
- **Price:** free and non-commercial for now.
- **Brand:** keep the Lesan identity (ink, saffron and teal; IBM Plex Sans and Source Serif 4). The owner checks the trademark and app-store availability of "Lesan" before any public launch.

## Distribution and tech
- Main distribution is a static PWA on Cloudflare Pages, on a free subdomain first and a custom domain once the name is cleared.
- `server.py` is an optional local tool for teachers (content packs, later local AI). The public site never depends on it.
- No accounts. Progress stays in local storage, with export and import.
- **Browsers:** the last two versions of Chrome, Edge, Safari and Firefox, from 375 px wide upward.
- **Accessibility target:** WCAG 2.2 AA, checked in Phase 9 QA.
- **Speech:** browser text-to-speech and speech recognition, with a clear notice when the browser doesn't support them.
- **Analytics:** cookieless and privacy-friendly (Cloudflare Web Analytics), no personal data.

## Exams
- TestDaF exists.
- **Goethe B1/B2/C1:** practice by section (Lesen, Hören, Schreiben, Sprechen) with original items written in the exam format. Full timed mock exams come later.
- **DSH:** later, only if GJU students confirm they need it.

## User experience
- **First run:** "I'm new" goes to the A0 course; "I know some German" goes to the placement test.
- **Default language:** Arabic for Arabic-language browsers, English otherwise.
- **Report a problem:** a button on each question opens a Google or Tally form (link supplied by the owner) pre-filled with the question key and text, with no personal data.
- **Pages:** a privacy page and an About page with credits and licences, in en, ar and de. An Impressum only if run as a German business.

## Content quality
- Native German and Arabic reviewers check the content through exported review sheets (German, English, Arabic, plus "correct / fix / remove"). Fixes are imported back into the content files.
- **Review order:** A0–A1, then TestDaF, then the rest.
- **Open data:** Tatoeba (CC BY 2.0 FR) and Wiktionary via kaikki.org (CC BY-SA 4.0), with credits shown in Settings. Raw downloads in `tools/data/` are never shipped.

## Plan
- Phases 5–8 of `PLAN_question_generation.md` (local AI) are deferred until after v1.0.
- **Order of work:**
  1. git setup
  2. Phase 4 (TestDaF variety)
  3. Goethe B1–C1 practice by section
  4. First-run flow, browser-language default, Report button, privacy and About pages, analytics
  5. Review sheets and native-speaker review
  6. Phase 9 QA and v1.0 release

## v1.0 release bar
- Phase 4 and Phase 9 done.
- A0–B1 content reviewed by native speakers.
- All automated tests passing.
- No layout bugs at 375 px.
- B2–C1 and TestDaF reviews can follow in v1.1.

## Needed from the owner
- The Google or Tally form link for reports.
- A Cloudflare account for hosting and analytics.
- Native reviewers.
- The trademark check for "Lesan".

## Status
- **2026-11-23 · Step 3 done: Goethe B1–C1 practice by section** (`js/goethe-*.js`, `#/goethe`).
  - One original practice set per level.
  - The part structure, item counts, item types, timings, number of plays and word targets match the official Goethe model tests (checked on bfu.goethe.de).
  - **Gating:** Goethe level X opens at level X, or after half of the level below. TestDaF opens at B2, or after half of B1. Both have a "try anyway" option with a warning.
  - **Level accuracy:** `tools/check-goethe.cjs` checks structure, answer keys and per-text level profiles (sentence length, nominalisations, subclauses, rare-word share by Tatoeba frequency), with separate bands for written and spoken text. All texts are inside their band.
  - **Second practice set per level added** (`goethe-b1-2.js`, `goethe-b2-2.js`, `goethe-c1-2.js`), with new topics, the same structure and all texts within their level band.
  - **Still needed:** native-speaker review of both sets.
- **2026-11-23 · Step 4 done.**
  - **First-run choice:** "I'm new" starts at A0; "I know some German" opens the placement test; the full level list is still under "I know my level".
  - **Default language:** Arabic when any of the browser's languages is Arabic, otherwise English.
  - **⚑ Report a problem:** on every practice question and every Goethe part. A report contains the question content only.
  - **About and Privacy pages:** in en, ar and de.
  - **Optional analytics:** cookieless Cloudflare Web Analytics, switched off until configured.
  - **To do before launch:** fill in `app/js/config.js` (`reportUrl` with `{text}` placeholder, `analyticsToken`). Without a form link, reports are copied for the learner to paste.
- **2026-11-23 · Audit fixes.**
  - **Tabs:** a second tab no longer overwrites newer progress (latest save wins).
  - **Imported profiles:** capped (done 3000, deck 5000, days 800, custom 200) and `__proto__` keys dropped.
  - **Exam bypass:** "Try anyway" is stored in `P.done`, so it is never pruned.
  - **Local server:** no folder listing; safety checks covered by `tools/test_server.py`.
  - **Hostile-profile test:** `tools/test-robust.cjs`.
  - **Removed:** the `original/` folder (still in git history).
  - **History:** the Goethe model-test PDF was removed from git history.
- **2026-11-24 · Step 5 done: review sheets** (`tools/review.cjs`, `docs/REVIEW.md`). Export and import tested on a copy; sheets generated in `review/sheets/`. Waiting for native reviewers.
- **2026-11-24 · Step 6: QA and release candidate built.** `tools/qa.cjs`, `tools/package.py`, `tools/test-package.cjs`, `docs/DEPLOY.md`. Version label is "1.0 RC1" until the A0–B1 native review is done. Contrast fixes (level C1 colour, faded text), one h1 per page, 24 px checkboxes, Google Fonts disclosed on the Privacy page.
- **2026-11-24 · Fonts self-hosted** (`app/fonts/`, `css/fonts.css`, 0.56 MB): no Google requests, the CSP no longer allows Google hosts, the Privacy page no longer needs the Google disclosure, About credits the fonts. QA checks that nothing is loaded from other websites.

## 2026-11-26 – Grammar topics A1–B1 and GJUDaF

- **Grammar topics (`app/js/grammar-topics.js`):** 45 short units (A1 14, A2 13, B1 18), each with an explanation in en/ar/de and 5 gap sentences, placed in the learning path of their level.
- **GJUDaF (`app/js/gjudaf-mocks.js`, `#/testdaf/gjudaf`):** format overview and Übungstest 1 in the GJUDaF format (LV 30 items, HV 25, SA chart task, MA 5 tasks), scored on the GJUDaF scale (unter 2 / 2 = B1 / 3 = B1/B2 / 4 = B2). Opens at B1.
- **Use of third-party material:** the Momente course books (Hueber) were consulted only for the order of grammar points and topics from A1 to B1. The GJU exam trainer was consulted only for the exam format (parts, task types, item counts, timing, scale). Facts like these are not protected; no text, exercise, example sentence or question was copied. All content is original and needs the same native-speaker review as the rest (the new strings are in the review sheets).

## 2026-11-26 – Themed vocabulary, pass 1 (A1)

- `app/js/vocab-themes.js`: 15 A1 themes, 414 words (nouns with article and plural, plus verbs and adjectives). Each has an English and Arabic gloss and an example sentence written for Lesan.
- The word choice was checked against what the A1 course books teach: words the app did not have were added, and nouns the frequency import had filed too high (for example *Vorname* at C1, *Apotheke* at B2) now count as A1. No glosses, sentences or exercises come from the books.
- In the app: theme sets appear in the A1 learning path (7 words per set), join match, flashcard and review practice, and feed the plural drills. Plural-only nouns (*die Eltern*) get no der/die/das question.
- Check: `node tools/check-themes.cjs` (row shape, articles, plurals, Arabic, examples, duplicates).
- Next passes: A2, then B1 vocabulary; then more grammar drills per topic; then short reading and listening texts per theme.

## 2026-11-26 – Themed vocabulary, pass 2 (A2, A1 completed)

- Word lists of all six course books were compared with the app. The scanned A2.1 book was read with Windows OCR; that text stays outside the repository.
- `vocab-themes.js` now has 33 themes and 978 words: A1 19 themes (572 words), A2 14 themes (406 words). All glosses and example sentences are written for Lesan.
- Coverage of the books' nouns (in the app at or below the book's level): A1.1 97 %, A1.2 82 %, A2.1 93 %, A2.2 86 %. The rest is mostly Austrian/Swiss variants (Trottoir, Sackerl) and feminine forms of jobs already covered, skipped on purpose.
- B1 is next: B1.1 46 %, B1.2 35 % so far.

## 2026-11-26 – Mixed trail (Themenpfad)

- **Idea:** an adaptive reading program's public design (a placement level that keeps adjusting, quizzes built around a passage, a "challenge" question, visible progress and goals) was studied from its public pages only. Its exact adaptive thresholds are not public, so nothing was copied or guessed: the adaptive part reuses Lesan's own reading rating (`P.rating`, Elo-style, moved by every reading question).
- **What it is:** Practice tile "Mixed trail" (`app/js/trail.js`, data in `app/js/trail-data.js`). 7 themes x A1/A2/B1 = 21 original texts. One trail = one text worked through four skills in changing order: reading questions (the last one is a challenge worth extra XP), listening (hear the text, decide true/false; a dictation), writing (put words in order, fix a sentence, a short free text) and speaking (repeat sentences from the text).
- **Adaptive loop:** the level comes from the reading rating (A0/A1 -> A1, A2 -> A2, B1 and above -> B1) or is chosen by hand. The topic done least often is picked first. The result page shows the rating change and which skill went how well; "Next trail" re-reads the rating.
- **Topics:** ideas only (housing, work, food, travel, health, studying, free time), in line with common A1-B1 course themes and the GJUDaF campus topics. No text, sentence or exercise comes from any book.
- **Changes in shared code:** new run step `text` (a reading card), `ctx` on multiple-choice steps (reopen the text), `exact` on typed steps (no typo tolerance for fix-the-mistake items), `EXT.items` (opener for new id prefixes), and a few more exports on `LT_APP`.
- **Checks:** `node tools/check-trail.cjs` (data shape), `node tools/test-trail.cjs` (all 21 trails played to the end in headless Chrome).
- **Not done:** more texts per theme and level (one text means a repeat is the same text), a second pass of native-speaker review for the new German and Arabic.

## 2026-11-27 – Themed vocabulary, pass 3 (B1)

- `vocab-themes.js` now has 48 themes and 1,321 words: 15 new B1 themes with 343 words (school and further training, friends and feelings, applying and working life, tourism, animals, cooking, emergencies and health care, bank and money, state and law, art and media, Austrian/Swiss words, adjectives, linking words, general ideas, verbs). All glosses and example sentences are original.
- Coverage of the B1 books' nouns (in the app at or below B1): B1.1 46 % -> 99 %, B1.2 35 % -> 99 %. Nouns the frequency import had filed at B2/C1 (for example *Notfall*, *Pfanne*, *Statistik*) now count as B1.
- Skipped on purpose: spelled-out numbers (einhundertfünf …), extraction fragments, and feminine job forms of words already covered.
- Next: more trail texts, then more grammar drills per topic; native-speaker review of all new German and Arabic.

## 2026-11-27 – GJUDaF Übungstest 2

- `app/js/gjudaf-mocks-2.js`: a second original practice test in the GJUDaF format, same structure and scoring as Übungstest 1 (LV 3 texts / 30 items, HV 3 texts / 25 items, SA chart task, MA 5 tasks). New topics: city services and offers (matching), digital teaching (multiple choice), sleep and learning (yes/no/not in text); an excursion dialogue, a radio interview about a cycle path and a lecture on how dictionaries are made; essay on a semester abroad with a fictitious bar chart; speaking tasks (phone call to the language centre, a wedding at home, a spending chart, phone ban in lectures, advice on listening practice).
- It appears automatically in the GJUDaF hub, scoring and certificate flows. No text comes from any official material; all statistics are fictitious.
- Cache `lesan-v10.4.1`. Not yet native-speaker reviewed.

## 2026-11-28 – GJUDaF Übungstest 3

- `app/js/gjudaf-mocks-3.js`: third original practice test, same structure and scoring as tests 1 and 2. Topics: leisure and work offers (matching), commuting (multiple choice), multilingualism and the brain (yes/no/not in text); a call to the registrar's office, a radio interview on a campus garden, a lecture on the deposit system; essay on voluntary work during studies with a fictitious chart; five speaking tasks (call to a landlord's office, breakfast at home, smartphone-use chart, compulsory attendance, advice before a first presentation).
- Cache `lesan-v10.4.2`. Not yet native-speaker reviewed; all statistics fictitious.

## 2026-11-28 – More listening and writing, A1–B1

- `app/js/skills-plus.js`: 24 new listening tracks (8 per level, ids `hx_*`; 2–3 comprehension questions each with Arabic stems, a gap word and a dictation) and 90 new writing items (per level 12–13 word-order items, 9–10 fix-the-mistake items, 3–4 short writing tasks). Topics follow common A1–B1 course themes (introductions, housing, shopping, health, work, study, media, environment); the books were used for topic ideas only, all texts are original.
- Writing practice is now split into **sets** (3 word-order + 2 fix-the-mistake + 1 short text each, ids `w:A1`, `w:A1:1`, …): 5 sets per level instead of one long run. The first set keeps its old id, so saved progress stays valid.
- The new listening tracks and the later writing sets count as extra practice: they are left out of the level-up and exam-gate counts, like themed words and grammar topics.
- Check: `node tools/check-skills.cjs` (dictation and gap text really stand in the transcript, 4 distinct options, Arabic stems, writing item shape). Cache `lesan-v10.5.0`. Not yet native-speaker reviewed.

## 2026-11-28 – Checkpoint tests (active recall, incremental)

- **Idea:** course books put a test after every three lessons and one for the whole book (listening, writing, reading, speaking). Lesan does the same with its own material (`app/js/checkpoints.js`, Practice tile "Checkpoint tests"). Nothing is copied from any book.
- **Units:** the themed vocabulary sets of a level, in order, grouped by three (A1 6 checkpoints, A2 5, B1 5). Each group also gets its share of the level's grammar topics, listening tracks, writing items and a reading text.
- **Incremental:** checkpoint n asks about the newest group and about all earlier groups; the level test covers every group (about 50 steps). Items missed before come back first (kept in the exposure log as `ckx:`/`cko:` keys, no new profile field).
- **Active recall:** the learner types instead of choosing: the German word with its article from an English/Arabic gloss, the plural, the missing word of an example sentence, the missing word of a grammar drill, the dictated sentence, the corrected sentence; plus listening questions, a reading text with two questions, word-order items and two sentences to repeat (not scored). The level test ends with one short free text.
- **Result:** score by skill, pass mark 70 %, and buttons that open the units where answers were missed.
- **Checks:** `node tools/test-checkpoints.cjs` (all tests build; first, middle, last checkpoint and level test of every level are played with right answers = 100 %; a wrong-answer run lists units to revisit and remembers misses). Cache `lesan-v10.6.0`; 22 new interface strings per language.
- **Not done:** units follow Lesan's own themes, not the books' lesson order; not tied to level-up or the exam gate; no native-speaker review of the new strings.

## 2026-11-30 – Speaking role-plays (Sprechtraining)

- **What:** Practice tile "Speaking role-plays" (`#/talk`, `app/js/roleplay.js`, data in `app/js/roleplay-data.js`). 12 original conversations, 4 per level A1–B1 (café, introducing yourself, market, making a date; doctor, hotel booking, asking the way, viewing a flat; job interview, complaint, discussing home office, study-abroad advice), 4–5 turns each.
- **How it works:** the partner speaks a line (browser German voice), the learner answers aloud (browser speech recognition, nothing stored) or types where recognition is not available. The answer is checked for the ideas the turn needs (goals with keywords, matched at word start, with a small tolerance for recognition errors), not for exact words. The partner reacts differently to a good and an incomplete answer; the learner can retry, edit a mis-recognised text, see useful phrases and model answers. End screen: score, per-turn view, XP, best score kept (`rp:<id>` in `done`).
- **Checks:** `node tools/check-roleplay.cjs` (every model answer covers every goal; the partner's own line and nonsense do not; three languages for every task) and `node tools/test-roleplay.cjs` (all 12 conversations played with the model answers = 100 %, wrong answer, retry, edit). 30 new interface strings per language; cache `lesan-v10.7.0`.
- **Limits:** keyword checking cannot judge grammar or pronunciation quality; recognition needs Chrome/Edge (typed fallback elsewhere). Content is not native-speaker reviewed.

## 2026-11-30 – More reading texts, A1–B1

- `app/js/readings-plus.js`: 24 new original reading texts, 8 per level (A1 95–135 words, A2 130–170, B1 190–260). Each has a glossed vocabulary (English and Arabic, tap-to-gloss), 4–5 questions with an evidence sentence and an explanation for every wrong option, and Arabic question stems.
- Topics follow common A1–B1 course themes: A1 family, a day in the life, supermarket, autumn weather, a postcard, weekend, German course, a baker; A2 finding a flat, first day at work, a train trip, a surprise party, phone or book, waste separation, sports clubs, internet problems; B1 study abroad, bicycle city, volunteering, living in an apartment house, job interview, social media, Alpine tourism, healthy eating at university.
- They appear in the Library and the learning path as extra practice (left out of level-up and exam-gate counts, like the other extras).
- Check: `node tools/check-readings.cjs` (length and lexile bands, vocabulary words really in the text, four distinct options, evidence and explanations, Arabic stems). Cache `lesan-v10.8.0`. Not native-speaker reviewed.

## 2026-12 – Improvement round

- **One check command:** `node tools/check-all.cjs` (or `--quick` without the slow browser tests). It also checks that every script that `app/index.html` loads is in the offline cache list in `app/sw.js`, and that every cached file exists. A browser test that cannot start its browser is retried once; the browser launcher picks a free debugging port.
- **Level-up needs the level test:** a level counts as passed when its level test (checkpoint "final") reached 70 %. The learning-path header offers "I already know this level" as an override.
- **Missed checkpoint words** go into the review deck and are due the same day.
- **Listening:** a fast-speed button next to the slow one; the transcript stays hidden until the track is finished.
- **Home:** a "Today" card with the words due for review, open mistakes and the next step.
- **Learning path:** grouped into units. Each unit runs up to a checkpoint (🏁); the level test closes the last one. The unit with the next step is open, finished units are folded.
- **Speed:** word lookups use a key map instead of scanning the whole word list; all app scripts load with `defer`. Serving the files compressed (gzip) is recommended for deployment: `open-data.js` is 775 KB raw and about 290 KB compressed.
- **Not done here:** grammar drills per topic (10 instead of 5), a second trail text per theme and level, B2 themed vocabulary, checkpoints and role-plays (large writing jobs); the duplicated GJUDaF helpers; a phone test and native-speaker review (these need people). No git remote exists, so the work is committed locally only.

## 2026-12 – Content round: grammar drills, trail texts, B2

- **Grammar:** `app/js/grammar-topics-2.js` adds 5 drills to each of the 45 A1–B1 topics (10 per topic) and 8 new B2 topics (Konjunktiv I and II of the past, participles as adjectives, prepositions with the genitive, passive with modal verbs, connectors, relative clauses with was/wo/wer, nouns with prepositions) with 8 drills each: 514 drills in all. `node tools/check-grammar.cjs` checks them (one blank, three distinct options, right answer first and short, reasons, no repeated sentences, trilingual explanations).
- **Trail:** `app/js/trail-data-2.js` adds a second text for every theme and level A1–B1 (21) and one B2 text per theme (7): 49 texts. The trail picks the text done least often, shows the best score over all texts of a theme, and offers B2 (level buttons and automatic choice).
- **B2:** 13 themed vocabulary sets (258 words), 4 role-plays (salary negotiation, hotel complaint, presentation with questions, climate debate), 6 listening tracks, writing items (9 word-order, 7 fix-the-mistake, 4 tasks) and the 8 grammar topics. Checkpoints (4 + a level test), role-play milestones and the learning-path units now work for B2 as well.
- **Cleanup:** the GJUDaF answer-spreading code and the two grade-band functions are shared instead of repeated.
- Cache `lesan-v10.11.0`. None of the new German or Arabic has had a native-speaker review.
