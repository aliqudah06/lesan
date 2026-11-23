// Open sentence bank checks (dev only). Usage: node tools/test-open.cjs
//  - every level builds a full run; answers are among the options
//  - 10 consecutive runs: no Tatoeba sentence reused
//  - the run renders and the Settings attribution card shows
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { launch } = require("./cdp.cjs");
const INDEX = pathToFileURL(path.resolve(__dirname, "..", "app", "index.html")).href;

(async () => {
  const b = await launch(9343);
  let failures = 0; const fail = (m) => { failures++; console.log("  FAIL " + m); };
  try {
    await b.viewport(1280, 800, false);
    await b.goto(INDEX + "?op=1#/home");
    await b.evaluate(`localStorage.setItem("lt10_profile", JSON.stringify({ v: 10, ui: "en", onboarded: true, name: "T", level: "A1", settings: { theme: "light" } }))`);
    await b.reload(); b.takeLogs();
    const r = await b.evaluate(`(() => { const A = window.LT_APP, out = {};
      for (const lv of ["A1","A2","B1","B2","C1"]) { A.P.level = lv; A.P.seen = {};
        const ids = []; let bad = [], n = 0, types = {};
        for (let k = 0; k < 10; k++) { const run = A.openRun(); n += run.steps.length;
          run.steps.forEach((s) => { const ty = s.type === "mcq" ? (s.eyebrow || "").split(" ")[1] + ":" + s.ask : s.type; types[ty] = (types[ty]||0)+1;
            if (s.type === "mcq" && !(s.ans >= 0 && s.ans < s.opts.length)) bad.push(s.ask + " " + (s.de||s.show));
            if (s.type === "mcq" && new Set(s.opts).size !== s.opts.length) bad.push("dup opts " + s.opts.join("/"));
            const m = (s.eyebrow || "").match(/#(\\d+)/); if (m) ids.push(m[1] + (s.ask||"")); });
        }
        out[lv] = { n, repeats: ids.length - new Set(ids).size, bad, types };
      }
      A.P.level = "B1"; return out; })()`);
    for (const [lv, x] of Object.entries(r)) {
      console.log(`${lv}: ${x.n} questions over 10 runs, repeated sentence questions ${x.repeats}, types ${JSON.stringify(x.types)}`);
      if (x.n < 80) fail(`${lv}: runs too short`);
      if (x.repeats) fail(`${lv}: ${x.repeats} repeats`);
      x.bad.forEach((m) => fail(`${lv}: ${m}`));
    }
    await b.evaluate(`document.querySelector('[data-act="openBank"]') || (location.hash = "#/practice")`);
    await new Promise((r) => setTimeout(r, 300));
    const ok = await b.evaluate(`(() => { const t = document.querySelector('[data-act="openBank"]'); if (!t) return "no tile"; t.click(); return location.hash; })()`);
    await new Promise((r) => setTimeout(r, 300));
    if (ok !== "#/run") fail("tile did not start a run: " + ok);
    await b.evaluate(`location.hash = "#/settings"`); await new Promise((r) => setTimeout(r, 300));
    const at = await b.evaluate(`document.body.innerText.includes("Tatoeba") && document.body.innerText.includes("CC BY-SA 4.0")`);
    if (!at) fail("attribution card missing");
    const art = await b.evaluate(`(() => { const A = window.LT_APP; A.P.level = "B1"; A.P.seen = {}; const s = new Set(); for (let k = 0; k < 30; k++) A.artRun().steps.forEach((x) => { s.add(x.word); A.P.seen["w:" + x.word] = { n: 1, last: Date.now() }; }); return s.size; })()`);
    console.log("article game: distinct nouns over 30 runs " + art);
    if (art < 200) fail("article pool not widened");
    const errs = b.takeLogs(); if (errs.length) fail("console errors: " + errs.join(" | "));
  } catch (e) { fail("exception: " + e.message); } finally { b.close(); }
  console.log(failures ? `${failures} failure(s)` : "all checks passed");
  process.exit(failures ? 1 : 0);
})();
