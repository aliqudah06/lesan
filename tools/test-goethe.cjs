// Goethe practice UI checks (dev only). Usage: node tools/test-goethe.cjs
//  - gating: A1 learner sees B1 locked; "try anyway" opens it; B1 learner has B1 open, B2 locked; TestDaF locked below B2
//  - every Lesen/Hören Teil renders, can be answered with the key and scores 100 %; result is stored
//  - Schreiben/Sprechen pages render; no horizontal overflow at 375 px; no console errors
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { launch } = require("./cdp.cjs");
const INDEX = pathToFileURL(path.resolve(__dirname, "..", "app", "index.html")).href;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const b = await launch(9346);
  let failures = 0; const fail = (m) => { failures++; console.log("  FAIL " + m); };
  const setLevel = async (lv) => { await b.evaluate(`localStorage.setItem("lt10_profile", JSON.stringify({ v: 10, ui: "en", onboarded: true, name: "T", level: "${lv}", settings: { theme: "light" } }))`); await b.reload(); await sleep(300); };
  const page = async (h) => { await b.evaluate(`location.hash = "${h}"`); await sleep(200); return b.evaluate(`document.querySelector("#view, main") ? (document.querySelector("#view") || document.querySelector("main")).innerText : document.body.innerText`); };
  try {
    await b.viewport(1280, 800, false);
    await b.goto(INDEX + "?gz=1#/home");
    await setLevel("A1"); b.takeLogs();
    let txt = await page("#/goethe/B1");
    if (!/🔒/.test(txt)) fail("A1: B1 should be locked");
    txt = await page("#/testdaf");
    if (!/🔒/.test(txt)) fail("A1: TestDaF should be locked");
    await page("#/goethe/B1");
    await b.evaluate(`document.querySelector('[data-act="gateBypass"]').click()`); await sleep(250);
    txt = await b.evaluate(`document.body.innerText`);
    if (/🔒/.test(txt) || !/Lesen|Reading/.test(txt)) fail("try anyway did not open B1");
    await setLevel("B1");
    if (/🔒/.test(await page("#/goethe/B1"))) fail("B1 learner: B1 should be open");
    if (!/🔒/.test(await page("#/goethe/B2"))) fail("B1 learner (0 lessons): B2 should be locked");
    await setLevel("C1");
    const toks = await b.evaluate(`Object.entries(window.LT_GOETHE.sets).flatMap(([lv, a]) => a.map((s) => ({ lv, no: s.no, tok: s.no === 1 ? lv : lv + "-" + s.no })))`);
    for (const { lv, no, tok } of toks) {
      const SET = `window.LT_GOETHE.sets["${lv}"].find((s) => s.no === ${no})`;
      for (const mod of ["lesen", "hoeren"]) {
        const teile = await b.evaluate(`${SET}["${mod}"].teile.map((x) => x.n)`);
        for (const n of teile) {
          await page(`#/goethe/${tok}/${mod}/${n}`);
          // answer every item with the key: read normalised items from the rendered radios + data
          const r = await b.evaluate(`(() => {
            const teil = ${SET}["${mod}"].teile.find((x) => x.n === ${n});
            const raw = [].concat(teil.items || [], ...(teil.blocks || []).map((b) => b.items || []));
            const keys = teil.list ? teil.list.map((x) => x[0]) : null, zero = raw.some((it) => it[1] === "0");
            raw.forEach((it, i) => {
              const a = Array.isArray(it[1]) ? it[2] : typeof it[1] === "string" ? keys.concat(zero ? ["0"] : []).indexOf(it[1]) : it[1];
              const btn = document.querySelector('[data-act="gzPick"][data-i="' + i + '"][data-v="' + a + '"]'); if (btn) btn.click();
            });
            const chk = document.querySelector('[data-act="gzCheck"]'); if (!chk || chk.disabled) return "check disabled";
            chk.click(); return document.querySelector("#gzQ").innerText; })()`);
          const pct = (String(r).match(/(\d+)%/) || [])[1];
          if (pct !== "100") fail(`${tok} ${mod} ${n}: score ${pct || r.slice(0, 80)}`);
        }
      }
      for (const mod of ["schreiben", "sprechen"]) {
        const n = await b.evaluate(`${SET}["${mod}"].aufgaben.length`);
        for (let i = 1; i <= n; i++) { const tx = await page(`#/goethe/${tok}/${mod}/${i}`); if (/b(gz|td|gate)_[a-z]/.test(tx)) fail(`${lv} ${mod} ${i}: untranslated key`); if (tx.length < 200) fail(`${lv} ${mod} ${i}: page empty`); }
      }
      const stored = await b.evaluate(`Object.keys(window.LT_APP.P.done).filter((k) => k.startsWith("gz:${tok}:")).length`);
      console.log(`${tok}: all Lesen/Hören parts scored with the key; ${stored} results stored`);
    }
    // phone layout
    await b.viewport(375, 812, true);
    for (const h of ["#/goethe", "#/goethe/B2", "#/goethe/C1/lesen/3", "#/goethe/B1/hoeren/4", "#/goethe/C1/schreiben/1"]) {
      await page(h);
      const ov = await b.evaluate(`document.documentElement.scrollWidth - document.documentElement.clientWidth`);
      if (ov > 1) fail(`${h}: ${ov}px horizontal overflow at 375px`);
    }
    const keys = await b.evaluate(`document.body.innerText.match(/\\b(gz|gate|td)_[a-z_]+/g)`);
    if (keys) fail("untranslated keys: " + keys.join(", "));
    const errs = b.takeLogs(); if (errs.length) fail("console errors: " + errs.join(" | "));
  } catch (e) { fail("exception: " + e.message); } finally { b.close(); }
  console.log(failures ? `${failures} failure(s)` : "all checks passed");
  process.exit(failures ? 1 : 0);
})();
