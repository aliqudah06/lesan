# Native-speaker review: how it works

## 1. Make the sheets
```bash
node tools/review.cjs export
```
Writes `review/sheets/` (not committed; regenerate any time): one CSV per pack and language, plus `00-READ-ME.txt`
(instructions for reviewers in English, Arabic and German). About 9,300 distinct texts, roughly 95,000 words.

| Order | Pack | Languages | Who |
|---|---|---|---|
| 1 | `01-A0-A1` | de, ar, en | German reviewer for `_de`, Arabic reviewer for `_ar`, English check for `_en` |
| 2 | `02-TestDaF` | de, ar, en | same |
| 3 | `03-Goethe` | de | German reviewer (largest: about 19,000 words) |
| 4 | `04-A2-B1`, `05-B2-C1` | de, ar, en | same |
| 5 | `06-UI` | de, ar, en | interface menus and buttons |
| 6 | `07-Generators`, `08-Shared` | de, ar, en | word lists, prompts, glossaries |

v1.0 needs A0–B1 reviewed (`01`, `04`, the B1 part of `03`). The rest can follow in v1.1.

## 2. Reviewers
They fill two columns: `verdict` (OK, FIX or REMOVE) and, for FIX, `corrected text`. They never change `text`.
Sheets open in Excel or Google Sheets. Send back the CSV files (UTF-8).

## 3. Apply the answers
Put the returned CSVs in one folder, then:
```bash
node tools/review.cjs import <folder> --dry   # report only
node tools/review.cjs import <folder>         # apply
```
- **FIX:** replaces that exact text everywhere it is a whole `"..."` string in `app/js/*.js`.
- **Conflicts** (two reviewers fixed the same text differently), **texts that could not be found** (built by concatenation or in a template literal) and **REMOVE** rows are listed and never applied. Handle them by hand.
- Afterwards run `node tools/check-i18n.cjs`, `node tools/smoke.cjs`, `node tools/check-goethe.cjs`, then export again.

## 4. Not in the sheets
- German wording inside `app.js` (question templates such as "Welche Aussage stimmt laut Text?") and `gen-grammar.js`. Review `tools/out/grammar-sample.md` instead (`node tools/test-gen.cjs` rebuilds it).
- Tatoeba sentences (`open-data.js`): volunteer-written and not checked. Wiktionary noun and verb data likewise.
- Generated questions are built from the reviewed texts and word lists, so errors there come from those sources.
- A correct translation can still be an unnatural one. Ask Arabic reviewers to read `_ar` rows next to their `context`.

Tested by `node tools/test-review-sheets.cjs` (round trip on a copy of `app/js`).
