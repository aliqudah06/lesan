# Plan: endless, non-repeating questions (templates + optional local AI)

Project: `app/` (LeseTheorie Deutsch v10.2). Work happens in `app/`. Package a new zip only in the last phase.

## Settled decisions
| # | Decision | Choice |
|---|---|---|
| Q1 | What to generate | **Both**: more questions for existing content, plus new content |
| Q2 | Approach | **Template generators are the base** (always on, offline, phones). **AI is optional** on top |
| Q3 | Who generates | **Both**: learners on demand (opt-in) **and** pre-generated packs that you review and ship |
| Q4 | AI devices | **Laptop/desktop only**. Phones use templates + packs |

## Assumed decisions (my recommendations – change before starting the phase that needs them)
| # | Decision | Recommendation | Needed by |
|---|---|---|---|
| A1 | AI runtime | **Ollama** on the same computer, reached through `server.py` (`/api/ai/*` proxy). Keeps CSP `connect-src 'self'`, no CORS issues, no model download inside the browser. In-browser WebGPU models (WebLLM) are skipped: big downloads, weak German, fragile | Phase 5 |
| A2 | Default model | `qwen2.5:7b` (good German + Arabic). Fallback for weak laptops: `qwen2.5:3b`. Setting lets the user pick any installed Ollama model | Phase 5 |
| A3 | Trust rules for AI items | Every AI item is **validated by code** (see Phase 6), labelled **"AI"** in the UI, **excluded from the reading rating (Elo) and TestDaF scores**, and reportable ("this question is wrong") | Phase 6 |
| A4 | AI new texts | **Only through the author pack tool** (Phase 7/8), never live for learners. You review before shipping | Phase 8 |
| A5 | Storage | Generated items are cached in the profile (`P.gen`, capped ~1 500 items) and dropped when content changes. Packs use the existing JSON import paths | Phase 0 |

---

## How to run this plan in separate sessions
- Start each session with: **"Read `docs/PLAN_question_generation.md` and do Phase N. Follow its acceptance checks."**
- Phases list their **files** so you can run independent phases in parallel sessions without edit conflicts.
- Size guide: **S** ≈ one short session · **M** ≈ one full session · **L** ≈ one long session or two.
- Reusable test tools from earlier sessions are gone with the old scratch folder. Phase 0 recreates a small `tools/` test harness in the project (not shipped in the zip).

| Phase | What | Size | Depends on | Files (main) |
|---|---|---|---|---|
| 0 | Exposure log + question pool + test harness | S–M | – | `js/app.js`, `tools/*` |
| 1 | Grammar template generators | M | 0 | `js/gen-grammar.js` (new), `js/gen-data.js` (new), `js/app.js` (hook only) |
| 2 | Vocabulary rotation + distractor pools | S | 0 | `js/app.js` |
| 3 | Reading/listening/exam retake variants | S–M | 0 | `js/app.js` |
| 4 | TestDaF variety (trap, HV, MA from templates) | S | 0 | `js/testdaf-app.js` |
| 5 | Local AI bridge (Ollama via server.py) + settings | M | – | `server.py`, `js/ai.js` (new), `js/app.js` (settings), i18n |
| 6 | On-demand AI questions for learners | M–L | 0, 5 | `js/ai.js`, `js/app.js`, i18n |
| 7 | Author pack tool + review screen | M–L | 5 (and 6's validators) | `tools/make-pack.py` (new), `js/pack-review.js` (new) |
| 8 | AI new content (texts + questions) via packs | M | 7 | `tools/make-pack.py`, prompts |
| 9 | QA, docs, package v10.3 | S–M | all | README, zip |

Parallel-safe groups: **{1, 4, 5}** can run at the same time after Phase 0. **{2, 3}** both touch `app.js` – run one after the other.

---

## Phase 0 – Exposure log, question pool, test harness (S–M)
**Goal:** the app remembers what each learner saw, and every activity picks from a pool that favours unseen/least-recent items.

**Status: done.** Built in `app/js/app.js` (`P.seen`, `markSeen`, `rankFresh`, `pickFresh`, `seenKeyOf`, exposed on `LT_APP`). Deviations: words use `w:<word>` (per-type keys `w:<word>:<type>` come with Phase 2); the exposure record stores `{n, last}` with `last` as a millisecond timestamp. Also fixed a pre-existing 375 px overflow on Home (`.g2` grid column; `app.css`). Harness in `tools/`: `serve.cjs`, `cdp.cjs`, `check-i18n.cjs`, `smoke.cjs` (449 checks, all pass).

Steps
1. Give every question a **stable key**: reading `r:<passageId>:<qid>`, grammar `g:<lv>:<hash(sentence)>`, words `w:<word>:<type>`, listening `h:<trackId>:<i>`, exam `e:<setId>:<i>`, TestDaF `td:<set>:<i>`, generated `gen:<generator>:<seed>`.
2. Add `P.seen = { key: { n, last } }` (date + count), validated in `fix()`, capped at ~5 000 keys (drop oldest).
3. Add helper `pickFresh(items, n, keyFn)`. It ranks items by never seen → oldest `last` → lowest `n`, never repeats a key within one run, and adds a little seeded randomness among equals.
4. Use `pickFresh` everywhere the app currently uses `sample()` for questions: `basicsRun`, `wordsRun`, `reviewRun` (inside due words), `artRun`, `builderRun`, `speakPhrases`, `mistakesRun` (oldest first), grammar order, exam sets list ("not done" first).
5. Record a view in `check()`/`rcheck()`/exam submit.
6. Create `tools/` (not shipped): `serve.cjs` (static server), `cdp.cjs` (headless Chrome driver), `check-i18n.cjs`, `smoke.cjs` (visits all routes in en/ar/de, 375 px + desktop, light/dark, reports console errors + overflow).

Acceptance
- Doing the same lesson twice in a row shows a different question order and, where the pool allows, different items.
- `P.seen` survives reload and a restore of a backup. A malformed `seen` is cleaned by `fix()`.
- `node --check` on all JS, `tools/check-i18n.cjs` passes, `tools/smoke.cjs` shows 0 errors.

## Phase 1 – Grammar template generators (M)
**Goal:** effectively unlimited, always-correct grammar drills, offline.

**Status: built (needs native-speaker review).** `app/js/gen-data.js` (tables: 130 nouns, 23 adjectives, 40 verbs, passive, Konjunktiv II, relative, genitive) and `app/js/gen-grammar.js` (10 generators). Grammar runs now show up to 8 drills: unseen hand-written first, then generated (chip "Generated"). `tools/test-gen.cjs`: 49 known-answer cases and 2 000 drills per generator with all invariants passing. Sample for review: `tools/out/grammar-sample.md`. Known limits: Konjunktiv II has only 6 templates (≈6 distinct drills), so it needs more templates; Konjunktiv I is not done; adjectives cover 23 stems.

Data (`js/gen-data.js`, a new hand-checked table):
- ~120 nouns with gender + plural + level (reuse `WORDS` + passage vocab genders, add plurals). Mark n-Deklination nouns.
- ~60 adjectives (level-tagged), ~60 verbs: infinitive, 2nd/3rd person present (vowel change), Präteritum, Partizip II, Perfekt helper (haben/sein), separable prefix, governs Dat/Akk.
- Preposition table: Akk (für, ohne, durch, gegen, um), Dat (mit, aus, bei, nach, seit, von, zu), Wechsel (in, an, auf, über, unter, vor, hinter, neben, zwischen), Gen (wegen, trotz, während, angesichts …).
- Sentence frames per level, e.g. `"Ich fahre {prep} {art}{adj} {noun}."` with slot constraints.

Generators (`js/gen-grammar.js`, each returns the existing drill shape `{title, sentence, options, correct, explanation}`):
1. Article/case after preposition (A1–B1). Distractors are the other case forms of the same gender.
2. Wechselpräposition: wo? vs wohin? frames (A2).
3. Adjective endings: definite / indefinite / no article × 4 cases × 3 genders + plural (B1–B2).
4. Verb present tense with vowel change, modal verbs, separable verbs (A1–A2).
5. Perfekt helper + Partizip II (A2), Präteritum (B1).
6. Passive (werden + PII; with modal verb) (B1–B2).
7. Konjunktiv II (würde/hätte/wäre/könnte) and Konjunktiv I reported speech (B2–C1).
8. Relative pronouns (der/die/das/dem/denen/dessen/deren) by gender/case/number (B1–B2).
9. Genitive prepositions (B2–C1).

Every explanation is a short German rule note built from the slot data (e.g. "mit + Dativ: das Fahrrad → mit dem Fahrrad").

Integration: `grammarRun(lv)` = hand-written drills first (until all are seen), then generated drills via `pickFresh` until 8 per run. Add a "Generated" eyebrow chip.

Acceptance
- A Node test generates 2 000 drills per generator: every `correct` is among the 4 unique options, no option is empty, and no slot leaves `{}` in the text.
- A unit table of ~40 known-answer cases (e.g. "mit + das Fahrrad → dem", "in die Küche (wohin)", "des großen Hauses") all pass.
- **Native-speaker spot check:** export 100 random drills to `tools/out/grammar-sample.md` for review.

## Phase 2 – Vocabulary rotation + distractor pools (S)
**Goal:** the same word never appears in the same form twice in a row.

**Status: built.** Review questions now use five types per word (meaning, reverse, spelling, article, gap-fill from the example sentence when the word occurs in it). The type is the least recently used one; distractors come from the same article group first; an option set already shown is redrawn. Due words come first, then words due within a day. `tools/test-review.cjs` (20 runs, 15-word deck): 0 repeats of multiple-choice questions in 118. Article and spelling questions repeat for a word (43 of 58 each) because their answer set is fixed and each word returns about every run; the plan's criterion needs a decision for those two types. **Decision (user): accepted as is.** Article and spelling repeats are expected for words that return often; only multiple-choice repeats count against the criterion.

1. Question types per word: meaning, reverse, listen, article, spelling (type it), gap-fill from the example sentence, plural form (when known). Store the last type in `P.seen["w:<word>:<type>"]` and pick the least-used type.
2. Distractors: draw from same-level words with the same part of speech/gender where possible, and avoid the exact option set shown last time (store a hash of it).
3. In reviews, put due words first, then "almost due" words. Never show a word twice in one session.

Acceptance: 20 consecutive reviews of a 15-word deck show no identical (word, type, option-set) twice. Smoke test passes.

## Phase 3 – Reading, listening and exam-prep retake variants (S–M)

**Status: built.** Reading: attempt 1 is the hand-written set; later attempts show unseen hand-written questions plus generated ones (analyzeText with an attempt salt, and the new true-statement template "Welche Aussage stimmt laut Text?"). Generated questions carry a "Generated" chip and do not change the reading rating. Exam prep (R/F): statements are shuffled each time; from the second attempt, up to 2 generated R/F pairs are added. Listening: from the second attempt the gap and the dictation use other transcript sentences. `tools/test-retake.cjs`: 5 passages × 3 attempts, 0 repeats, all generated evidence verbatim. Limits: only 2 of 5 R/F sets got generated statements (their sentences rarely have a verb, time word, number or same-gender noun to build false versions from); 2-sentence transcripts cycle.
**Goal:** a second attempt at a text never repeats the first attempt's questions.

1. Reading: attempt 1 shows the hand-written questions. Later attempts mix the unseen hand-written questions with `analyzeText()` output seeded by `hash(passageId + attemptNo)` instead of the text hash (vary the gap sentence, distractor nouns and statement choice). Use the passage's own vocab glosses for "words in context".
2. New offline template: **true-statement detection**. Take a sentence, build 3 false versions (negation insert/remove, swapped noun, changed number/time), shown as "Welche Aussage stimmt laut Text?".
3. Listening: gap-fill on a different transcript sentence per attempt, and dictation of a different sentence per attempt.
4. Exam prep R/F and J/N/T: rotate the order of statements, and from attempt 2 add generated R/F statements (from step 2) marked "Generated".
5. Generated questions don't change the reading rating.

Acceptance: 3 consecutive attempts on 5 different passages have no repeated question (by stem+options hash). Every generated evidence quote is a verbatim substring of the text.

## Phase 4 – TestDaF variety (S)
1. Trap Detective: shuffle set order. On retake, add generated J/N/T items via the Phase 3 statement engine (J = paraphrase-free true sentence, N = contradiction, T = a plausible statement built from a noun not in the text).
2. HV drills: rotate which questions are asked per attempt when the transcript supports more than 6.
3. MA booth: a prompt generator for tasks 2/4/5/7 from topic lists (campus, Jordan, environment, digital life) × situation frames. Model answers stay hand-written per type, and generated prompts get a "no model answer" notice.

Acceptance: smoke test, plus 3 retakes of each trap set show different item sets. MA shows ≥ 10 distinct prompts per task type.

**Status (2026-11-23): built.**
- **Trap Detective:** item order is shuffled. From attempt 2, up to three answered J/N items are swapped for generated ones. J is a sentence quoted from the text. N changes one detail: a quantifier or comparison word (viele/wenige, mehr/weniger, häufig/selten, deutlich/kaum, positiv/negativ), a number, or an existing "nicht" is removed. T items stay hand-written; a generated T needs world knowledge.
- **Statement engine:** "nicht" insertion was dropped from the shared engine because it broke German word order, which also affected Phase 3. Trap and R/F items use a strict mode with no noun swaps and no time swaps. As a side effect, all 5 R/F exam sets now get generated statements (before: 2).
- **HV drills:** rotation is in place for drills with more than 6 questions. No current drill has more than 5, so it applies once content grows.
- **Speaking booth:** `js/testdaf-gen.js` has 52 original prompts (task 2: 15, task 4: 13, task 5: 12, task 7: 12) across campus, Jordan, environment and digital life. Generated prompts show the Redemittel and a "no model answer" notice.
- **Test:** `tools/test-phase4.cjs`.

## Phase 5 – Local AI bridge (M)  · uses A1, A2
1. `server.py`:
   - `GET /api/ai/status` checks `http://127.0.0.1:11434/api/tags` (Ollama) and returns the installed models or `{available:false}`.
   - `POST /api/ai/generate` forwards `{model, system, prompt, schema}` to Ollama `/api/chat` with `stream:false` and `format:<JSON schema>` (structured output), a 90 s timeout and a size cap.
   - Same Host/Origin/Content-Type checks as `/api/profile`. Only that one endpoint is reachable, with no free-form URL proxying.
2. `js/ai.js`: `AI.status()`, `AI.generate(task, input)` with retry (max 2), a JSON-schema check, and a cancel button.
3. Settings → "AI question generator (optional)":
   - Status (not found / ready + model list), a model picker, a "Test" button, and short install instructions: install Ollama, then `ollama pull qwen2.5:7b`.
   - Privacy note: everything stays on this computer.
4. Hidden automatically on `file://`, on phones, or when Ollama isn't running. No errors appear in those cases.

Acceptance: with Ollama off, the app shows the "not found" state and the console is clean. With Ollama on, "Test" returns valid JSON in < 30 s on a normal laptop. `py_compile` passes, and the server security tests (foreign Origin/Host → 403) pass for `/api/ai/*`.

## Phase 6 – On-demand AI questions for learners (M–L) · uses A3, A5
1. Tasks and prompt templates (German system prompt, level-aware, output **only** JSON matching the existing shapes):
   - `readingQuestions(passage, skill, n)`
   - `jntStatements(text, n)` / `rfStatements(text, n)`
   - `grammarDrills(level, topic, n)`
   - `vocabExamples(word, level)` (new example sentences)
   - `speakingPrompts(taskType, level)`
2. **Validators.** An item is rejected unless all of these pass:
   - Exactly 4 unique options (or the required labels), correct index in range.
   - The evidence quote is a verbatim substring of the passage (for J/N/R/F too).
   - The correct answer isn't the longest option in > 70 % of a batch (an answer-length bias check).
   - No option repeats the stem.
   - German text passes a basic check (umlauts allowed, no English sentences).
   - For grammar, the sentence has exactly one gap, and `correct` fills it.
   - Not a near-duplicate of anything already in `P.seen` / `P.gen` (normalized Levenshtein < 0.15).
3. UX:
   - "✨ More questions (AI)" button on a finished text, in the exam-prep list and in grammar results.
   - A progress indicator, then the items join that activity's pool.
   - Items carry an "AI" chip and a "Report a problem" flag, which removes the item and records it.
4. Generated items are excluded from Elo and the TestDaF scorecard (A3), and cached in `P.gen` (A5).

Acceptance:
- 50 generation runs with the default model reach a ≥ 80 % validator pass rate, and every rejected item is logged with the reason.
- Smoke test with AI on and off.
- **Native-speaker spot check** of 50 accepted items exported to `tools/out/ai-sample.md`.

## Phase 7 – Author pack tool + review screen (M–L) · uses A4
1. `tools/make-pack.py` (runs on your computer, uses Ollama directly). It uses the same prompts and validators as Phase 6: port them, or call `js/ai.js` logic via Node if that's simpler.
   - Examples: `python tools/make-pack.py --kind reading-questions --level B2 --per-text 6 --out packs/b2-reading.json`, and `--kind grammar --level B1 --topic Relativsatz --count 40`.
   - Output: the existing import formats (texts JSON / exercise-modules JSON), each item marked `"source":"ai","reviewed":false`.
2. A `#/review` screen (hidden unless opened directly or via Settings → Author tools):
   - Load a pack and see each item with its text and evidence highlighted.
   - Accept / edit / reject per item, then export "reviewed" items only.
3. Reviewed packs are imported with the existing "Import texts" / "Import exercises", or added to `content-plus.js` for the next release.

Acceptance: generate one pack of each kind; the review screen loads it, edits persist, and the export re-imports cleanly; imported items appear without the AI chip when `reviewed:true`.

## Phase 8 – AI new content via packs (M)
1. `--kind passage --level B1 --topic "…" --count 5` generates new reading texts plus 6–7 questions each plus vocab with en/ar glosses.
2. Extra validators:
   - `estimateLevel()` within one level of the target.
   - Word count within the level range.
   - Evidence quotes verbatim; vocab keys occur in the text.
   - No near-copy of existing texts (n-gram overlap check).
3. TestDaF packs: new trap sets and HV transcripts in the same format. Mock exams stay hand-made (too much risk for scored exams).

Acceptance: 10 generated passages per level pass the validators. You review 5 of them in the review screen before shipping.

## Phase 9 – QA, docs, package v10.3 (S–M)
- `node --check` everything, `py_compile`, i18n parity (en/ar/de), schema checks for new data files, and `tools/smoke.cjs` in en/ar/de × mobile/desktop × light/dark.
- `file://` boot test, and a server security test including `/api/ai/*`.
- README: the "More questions" features, the optional AI setup, and the author pack workflow.
- Package `lesetheorie_deutsch_v10.3.zip`, excluding `tools/`, `packs/` and `user_progress.json`.

---

## Quality risks to keep in mind
- **Generated German must be checked by a native speaker** at least by sampling (Phases 1, 6, 8). Template output is grammatically safe only if the data tables are right.
- AI items can be subtly wrong, which is why validators run, items are labelled, the report button exists and Elo is excluded (A3).
- Small local models write noticeably worse German than large ones; that's why A2 defaults to 7B and warns on 3B.
- Ollama needs ~5 GB of disk and 8 GB+ RAM for 7B models; generation takes 5–30 s per batch.
