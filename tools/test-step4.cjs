// Step 4 checks (dev only). Usage: node tools/test-step4.cjs
//  - browser language: Arabic browser -> Arabic UI; German or English browser -> English UI
//  - first run: "I'm new" sets A0; "I know some German" starts the placement test; level list still reachable
//  - report: the ⚑ button opens a report with the question, without the learner's name; copy works without a form link
//  - About / Privacy render in en, ar, de (privacy also before onboarding); no untranslated keys; no console errors
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { launch } = require("./cdp.cjs");
const INDEX = pathToFileURL(path.resolve(__dirname, "..", "app", "index.html")).href;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  let failures = 0; const fail = (m) => { failures++; console.log("  FAIL " + m); };
  // 1. browser language
  for (const [langs, want] of [[["ar-JO", "en"], "ar"], [["de-DE", "de"], "en"], [["en-US"], "en"], [["fr-FR", "ar"], "ar"]]) {
    const b = await launch(9347);
    try {
      await b.send("Page.addScriptToEvaluateOnNewDocument", { source: `Object.defineProperty(navigator, "languages", { get: () => ${JSON.stringify(langs)} }); Object.defineProperty(navigator, "language", { get: () => ${JSON.stringify(langs[0])} });` });
      await b.goto(INDEX + "?s4=1#/welcome"); await b.evaluate(`localStorage.clear()`); await b.reload(); await sleep(300);
      const ui = await b.evaluate(`window.LT_APP.P.ui`);
      console.log(`browser ${langs.join(",")} -> UI ${ui}`);
      if (ui !== want) fail(`browser ${langs.join(",")}: UI ${ui}, expected ${want}`);
    } finally { b.close(); }
  }
  const b = await launch(9348);
  try {
    await b.viewport(1280, 800, false);
    await b.goto(INDEX + "?s4=2#/welcome"); await b.evaluate(`localStorage.clear()`); await b.reload(); await sleep(300); b.takeLogs();
    // privacy before onboarding
    await b.evaluate(`location.hash = "#/privacy"`); await sleep(200);
    if (!/cookies/i.test(await b.evaluate(`document.body.innerText`))) fail("privacy page not reachable before onboarding");
    // first run
    await b.evaluate(`location.hash = "#/welcome"`); await sleep(200);
    await b.evaluate(`document.querySelector('[data-act="onbLang"][data-v="en"]').click()`); await sleep(200);
    const step1 = await b.evaluate(`document.body.innerText`);
    if (!/completely new/.test(step1) || !/already know some/.test(step1)) fail("first-run choices missing");
    if ((await b.evaluate(`document.querySelectorAll('details [data-act="onbLevel"]').length`)) < 5) fail("level list not available under 'I know my level'");
    await b.evaluate(`document.querySelector('[data-act="onbTest"]').click()`); await sleep(250);
    if ((await b.evaluate(`location.hash`)) !== "#/run") fail("'I know some German' did not start the placement test");
    await b.evaluate(`localStorage.clear(); location.hash = "#/welcome"`); await b.reload(); await sleep(300);
    await b.evaluate(`document.querySelector('[data-act="onbLang"][data-v="en"]').click()`); await sleep(150);
    await b.evaluate(`document.querySelector('.choice[data-act="onbLevel"][data-v="A0"]').click()`); await sleep(150);
    if ((await b.evaluate(`window.LT_APP.P.level`)) !== "A0") fail("'I'm new' did not set A0");
    // report from a practice run
    await b.evaluate(`(() => { const P = window.LT_APP.P; P.onboarded = true; P.name = "Secret Name"; P.level = "A2"; window.LT_APP.save(); })()`);
    await b.evaluate(`location.hash = "#/practice"`); await sleep(200);
    await b.evaluate(`document.querySelector('[data-act="artGame"]').click()`); await sleep(250);
    // a configured email link shows "Send"; without a link the report is copied
    const url0 = await b.evaluate(`(window.LESAN_CONFIG || {}).reportUrl || ""`);
    await b.evaluate(`window.LESAN_CONFIG.reportUrl = "mailto:test@example.com?body={text}"; document.querySelector('[data-act="reportStep"]').click()`); await sleep(200);
    if (!(await b.evaluate(`!!document.querySelector('[data-act="reportSend"]')`))) fail("send button missing with an email link");
    await b.evaluate(`document.querySelector('[data-act="closeModal"]').click(); window.LESAN_CONFIG.reportUrl = ""`); await sleep(150);
    await b.evaluate(`document.querySelector('[data-act="reportStep"]').click()`); await sleep(200);
    const rep = await b.evaluate(`(document.querySelector("#reportText") || {}).value || ""`);
    if (!/Key: /.test(rep) || !/Expected answer: (der|die|das)/.test(rep)) fail("report lacks question details: " + rep.slice(0, 120));
    if (/Secret Name/.test(rep)) fail("report contains the learner's name");
    if (!(await b.evaluate(`!!document.querySelector('[data-act="reportCopy"]')`))) fail("copy button missing without a form link");
    await b.evaluate(`document.querySelector('[data-act="reportCopy"]').click()`); await sleep(200);
    await b.evaluate(`window.LESAN_CONFIG.reportUrl = ${JSON.stringify(url0)}`);
    // Goethe report
    await b.evaluate(`window.LT_APP.P.level = "B1"; location.hash = "#/goethe/B1/lesen/1"`); await sleep(250);
    await b.evaluate(`document.querySelector('[data-act="gzReport"]').click()`); await sleep(150);
    if (!/Certificate B1/.test(await b.evaluate(`(document.querySelector("#reportText") || {}).value || ""`))) fail("certificate report missing");
    await b.evaluate(`document.querySelector('[data-act="closeModal"]').click()`);
    // pages in three languages
    for (const ui of ["en", "ar", "de"]) {
      await b.evaluate(`window.LT_APP.P.ui = "${ui}"; window.LT_APP.save()`); await b.reload(); await sleep(250);
      for (const h of ["#/about", "#/privacy", "#/settings"]) {
        await b.evaluate(`location.hash = "${h}"`); await sleep(150);
        const tx = await b.evaluate(`document.body.innerText`);
        const keys = tx.match(/\b(report|about|privacy|onb|gz|gate)_[a-z_]+\b/g);
        if (keys) fail(`${ui} ${h}: untranslated ${keys.join(",")}`);
        if (h !== "#/settings" && tx.length < 600) fail(`${ui} ${h}: page empty`);
      }
    }
    const errs = b.takeLogs(); if (errs.length) fail("console errors: " + errs.join(" | "));
  } catch (e) { fail("exception: " + e.message); } finally { b.close(); }
  console.log(failures ? `${failures} failure(s)` : "all checks passed");
  process.exit(failures ? 1 : 0);
})();
