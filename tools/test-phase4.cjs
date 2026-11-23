// Phase 4 checks (dev only). Usage: node tools/test-phase4.cjs
//  - each trap set: 3 consecutive attempts show different item sets; generated J verbatim, generated N not in text
//  - MA generator: >= 10 distinct prompts per task (2/4/5/7); booth renders a generated prompt without model answer
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { launch } = require("./cdp.cjs");
const INDEX = pathToFileURL(path.resolve(__dirname, "..", "app", "index.html")).href;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const b = await launch(9344);
  let failures = 0; const fail = (m) => { failures++; console.log("  FAIL " + m); };
  try {
    await b.viewport(1280, 800, false);
    await b.goto(INDEX + "?p4=1#/home");
    await b.evaluate(`localStorage.setItem("lt10_profile", JSON.stringify({ v: 10, ui: "en", onboarded: true, name: "T", level: "B2", settings: { theme: "light" } }))`);
    await b.reload(); b.takeLogs();
    const ids = await b.evaluate(`window.LT_TESTDAF.trap.map((s) => s.id)`);
    for (const id of ids) {
      const sets = [];
      for (let a = 0; a < 3; a++) {
        await b.evaluate(`location.hash = "#/testdaf/lv/${id}"`); await sleep(150);
        // answer every item (first option), which marks items seen and counts the attempt
        const r = await b.evaluate(`(async () => { const out = []; for (let i = 0; ; i++) { const btn = document.querySelector('#tdPanel [data-act="tdTrapPick"][data-i="' + i + '"]'); if (!btn) break; btn.click(); }
          const items = Array.from(document.querySelectorAll("#tdPanel .td-item span[lang=de][style]")).map((x) => x.textContent); return items; })()`);
        sets.push(r);
        await b.evaluate(`location.hash = "#/testdaf/lv"`); await sleep(100);
      }
      const sig = sets.map((s) => s.slice().sort().join("|"));
      const distinct = new Set(sig).size;
      console.log(`trap ${id}: ${sets.map((s) => s.length).join("/")} items, ${distinct} distinct item sets over 3 attempts`);
      if (distinct < 3) fail(`${id}: item sets repeat`);
    }
    const gen = await b.evaluate(`(() => { const T = window.LT_TESTDAF, A = window.LT_APP, bad = []; let n = 0;
      // verify generated statements against the text
      for (const set of T.trap) { const text = String(set.text).split(/\\n\\s*\\n/).join(" ");
        for (let a = 2; a < 6; a++) A.tfItems(String(set.text).split(/\\n\\s*\\n/), "td" + a * 7).forEach((x) => { n++; if (!text.includes(x.s)) bad.push("J not verbatim: " + x.s.slice(0, 50)); if (text.includes(x.f[0])) bad.push("N in text: " + x.f[0].slice(0, 50)); }); }
      const ma = {}; for (const k of LT_TDGEN.tasks) { const all = LT_TDGEN.all(k); ma[k] = new Set(all.map((x) => x.situation)).size; }
      return { n, bad, ma }; })()`);
    console.log(`generated statements checked: ${gen.n}`); gen.bad.forEach((m) => fail(m));
    for (const [k, v] of Object.entries(gen.ma)) { console.log(`MA task ${k}: ${v} distinct prompts`); if (v < 10) fail(`task ${k}: fewer than 10 prompts`); }
    await b.evaluate(`location.hash = "#/testdaf/ma/4g"`); await sleep(200);
    const booth = await b.evaluate(`(() => { const h = document.querySelector("#tdBooth"); return h ? h.innerText.slice(0, 200) : "none"; })()`);
    if (!/generated/i.test(booth) || !/Universitätsleitung/.test(booth)) fail("generated booth not shown: " + booth);
    const errs = b.takeLogs(); if (errs.length) fail("console errors: " + errs.join(" | "));
  } catch (e) { fail("exception: " + e.message); } finally { b.close(); }
  console.log(failures ? `${failures} failure(s)` : "all checks passed");
  process.exit(failures ? 1 : 0);
})();
