# Release and deployment (Lesan 1.0 RC1)

## Build
```bash
python tools/package.py --version "1.0 RC1" --report-url "https://…{text}" --analytics-token "<cloudflare token>"
```
All three options are optional; without them the values in `app/js/config.js` are used (`reportUrl` and `analyticsToken` are empty there, so the report button copies the text and analytics stay off).
Output in `dist/` (never committed):
- `dist/site/`: the static site. No server files. Has a `_headers` file (CSP with `frame-ancestors 'none'`, no sniffing, no referrer, microphone only for the site itself, no-cache for `index.html`, `sw.js` and `config.js`).
- `dist/lesan_<version>.zip`: the local package (app, `server.py`, start scripts, README). Contains no tools, docs, review sheets, progress files, PDFs or zips.
- The service-worker cache name is set from a hash of the files, so every change refreshes installed copies. Nothing to bump by hand.

## Publish on Cloudflare Pages (free)
1. Cloudflare dashboard → Workers & Pages → Create → Pages → **Upload assets** (direct upload). Name the project, then upload the **contents of `dist/site/`**.
2. Your site is live on `https://<project>.pages.dev`. Later releases: rebuild, then upload again.
3. **Analytics (optional):** Cloudflare → Analytics → Web Analytics → add the site → copy the token → rebuild with `--analytics-token`.
4. **Reports:** create a Google Form (or Tally form) with one long-answer question, open "Get pre-filled link", put `{text}` as the answer, and rebuild with `--report-url`.
5. Custom domain: only after the trademark and app-store check of the name "Lesan".

## Release bar for v1.0 (docs/SCOPE.md) – status
| Item | Status |
|---|---|
| Phase 4 (TestDaF variety) | done |
| Phase 9 QA | done: `tools/qa.cjs` (layout at 375/768/1280 px, English and Arabic, light and dark; names, alt text, contrast, 24 px targets; offline reload), `tools/test-package.cjs`, all earlier tests |
| All automated tests pass | yes (see below) |
| No layout bugs at 375 px | none found on 31 routes and 4 interactive states |
| **A0–B1 content reviewed by native speakers** | **open.** Sheets are ready (`docs/REVIEW.md`). Until this is done the build is a release candidate, not 1.0 |
| Name check ("Lesan") | open (yours) |

Run everything:
```bash
node tools/smoke.cjs && node tools/check-i18n.cjs && node tools/check-goethe.cjs && node tools/qa.cjs
node tools/test-goethe.cjs && node tools/test-phase4.cjs && node tools/test-open.cjs && node tools/test-retake.cjs
node tools/test-review.cjs && node tools/test-step4.cjs && node tools/test-robust.cjs && node tools/test-review-sheets.cjs
node tools/test-gen.cjs && node tools/test-package.cjs && python tools/test_server.py
```

## Known limits
- **Browsers:** tested in Chrome only (headless). Firefox, Safari and Edge were not run. Firefox has no speech recognition, so the pronunciation check there only records and plays back.
- **Fonts** are served from the app (`app/fonts/`, SIL OFL; refresh with `node tools/fetch-fonts.cjs`). The app makes no requests to other websites, except Cloudflare Web Analytics when you enable it.
- **Screen readers** were not run by hand; the automated check covers names, structure and contrast only.
- **Audio** uses each device's German text-to-speech voice; quality varies by device.
- **Content:** nobody has reviewed the German or Arabic texts yet (see docs/REVIEW.md).
