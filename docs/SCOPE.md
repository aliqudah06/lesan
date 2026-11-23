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
