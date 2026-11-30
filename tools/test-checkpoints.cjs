// Checkpoint tests (dev only). Usage: node tools/test-checkpoints.cjs
//  - every checkpoint and level test of A1, A2, B1 builds with all sections (typed, choice, word order, text, speaking)
//  - the first, a middle and the last checkpoint and the level test of each level are played with the right answers: 100 %, result page, saved as done
//  - one run with wrong answers: below the pass mark, the result lists units to revisit, and the missed items are remembered
//  - later checkpoints draw from earlier units (incremental)
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { launch } = require("./cdp.cjs");
const INDEX = pathToFileURL(path.resolve(__dirname, "..", "app", "index.html")).href;
(async () => {
  const b = await launch(9348);
  let failures = 0; const fail = (m) => { failures++; console.log("  FAIL " + m); };
  try {
    await b.viewport(1280, 800, false);
    await b.goto(INDEX + "?ck=1#/home");
    await b.evaluate(`localStorage.setItem("lt10_profile", JSON.stringify({ v: 10, ui: "en", onboarded: true, name: "T", level: "A2", settings: { theme: "light" } }))`);
    await b.reload(); b.takeLogs();

    // 1. shape
    const shape = JSON.parse(await b.evaluate(`JSON.stringify(["A1","A2","B1","B2"].map((lv) => { const gs = window.LT_CHECKPOINTS.groups(lv);
      return { lv, groups: gs.length, themes: gs.map((g) => g.themes.length), tests: gs.map((_, i) => i).concat(["final"]).map((k) => { const x = window.LT_CHECKPOINTS.build(lv, k);
        return { k, steps: x.steps.length, graded: x.steps.filter((s) => s.graded).length, types: [...new Set(x.steps.map((s) => s.type))].sort().join(",") }; }) }; }))`));
    for (const lv of shape) {
      console.log(lv.lv, "checkpoints", lv.groups, "units per checkpoint", lv.themes.join("/"), "steps", lv.tests.map((x) => x.steps).join("/"));
      if (lv.groups < 4) fail(lv.lv + ": too few checkpoints");
      for (const x of lv.tests) {
        if (x.graded < (x.k === "final" ? 28 : 14)) fail(`${lv.lv} ${x.k}: only ${x.graded} graded steps`);
        for (const need of ["type", "mcq", "order", "speak", "text"]) if (!x.types.includes(need)) fail(`${lv.lv} ${x.k}: no ${need} step`);
      }
    }

    // 2. incremental: the 4th checkpoint of A1 also asks for words of the first three groups
    const inc = JSON.parse(await b.evaluate(`JSON.stringify((() => { const gs = window.LT_CHECKPOINTS.groups("A1");
      const early = new Set(gs.slice(0, 3).flatMap((g) => g.words.map((w) => (w.art ? w.art + " " : "") + w.key))), got = [];
      for (let i = 0; i < 30; i++) window.LT_CHECKPOINTS.build("A1", 3).steps.filter((s) => s.type === "type" && s.show).forEach((s) => got.push(s.ans));
      return { share: got.filter((a) => early.has(a)).length / Math.max(1, got.length) }; })())`));
    console.log("share of recalled words from earlier units in A1 checkpoint 4:", inc.share.toFixed(2));
    if (inc.share < 0.15) fail("checkpoint 4 hardly asks about earlier units");

    // 3. play
    const play = (lv, k, mode) => b.evaluate(`(async () => {
      const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), A = window.LT_APP, mode = ${JSON.stringify(mode)}, k = ${JSON.stringify(k)}, lv = ${JSON.stringify(lv)};
      const x = window.LT_CHECKPOINTS.start(lv, k); await sleep(350);
      const steps = x.steps; let i = 0, guard = 0;
      while (location.hash === "#/run" && guard++ < 160) {
        const h = document.querySelector("#stepHost"); if (!h) break;
        const nx = document.querySelector("#nextBtn"); if (nx) { nx.click(); await sleep(150); continue; }
        const s = steps[i++]; if (!s) break;
        if (s.type === "mcq") {
          const labels = [...h.querySelectorAll(".opts .opt")], right = s.opts[s.ans];
          const pick = mode === "wrong" ? labels.find((o) => o.querySelector(".grow").textContent.trim() !== right) : labels.find((o) => o.querySelector(".grow").textContent.trim() === right);
          (pick || labels[0]).click();
        } else if (s.type === "type") {
          const inp = h.querySelector("#typeIn"); inp.value = mode === "wrong" ? "zzz" : s.ans; inp.dispatchEvent(new Event("input", { bubbles: true }));
        } else if (s.type === "order") {
          const want = mode === "wrong" ? s.target.slice().reverse() : s.target;
          for (const w of want) { const tk = [...h.querySelectorAll(".bank .token:not(.used)")].find((e) => e.textContent === w); if (tk) tk.click(); await sleep(25); }
        }
        await sleep(100);
        const before = h.innerHTML;
        for (let tries = 0; tries < 4; tries++) { const cb = document.querySelector("#checkBtn"); if (cb && !cb.disabled) cb.click(); await sleep(260); const h2 = document.querySelector("#stepHost"); if (!h2 || h2.innerHTML !== before || document.querySelector("#nextBtn")) break; }
      }
      await sleep(500);
      const d = A.P.done["ck:" + lv + ":" + k] || {};
      return { hash: location.hash, best: d.best, n: d.n, card: /Your checkpoint/.test(document.querySelector("#view").textContent), weak: document.querySelectorAll('#view [data-act="open"]').length, steps: steps.length };
    })()`);
    for (const [lv, ks] of [["A1", [0, 2, 5, "final"]], ["A2", [1, 4, "final"]], ["B1", [0, 3, "final"]], ["B2", [0, 3, "final"]]]) {
      for (const k of ks) {
        const r = await play(lv, k, "right");
        console.log(`${lv} ${k}: best ${r.best}, ${r.steps} steps`);
        if (r.hash !== "#/result") fail(`${lv} ${k}: ended on ${r.hash}`);
        if (r.best !== 100) fail(`${lv} ${k}: ${r.best} % with right answers`);
        if (!r.card) fail(`${lv} ${k}: no checkpoint card on the result page`);
      }
    }
    const w = await play("A1", 1, "wrong");
    console.log("wrong answers:", JSON.stringify(w));
    if (!(w.best < 70)) fail("wrong answers reached " + w.best);
    if (!w.weak) fail("result page lists no unit to revisit");
    const miss = await b.evaluate(`Object.keys(window.LT_APP.P.seen).filter((k) => k.startsWith("ckx:")).length`);
    console.log("missed items remembered:", miss);
    if (miss < 5) fail("missed items were not remembered");

    // 4. dialog and tile
    await b.evaluate(`location.hash = "#/practice"`); await b.sleep(500);
    const dlg = await b.evaluate(`(async () => { const s = (ms) => new Promise((r) => setTimeout(r, ms));
      const tile = document.querySelector('[data-act="ckOpen"]'); if (!tile) return { err: "no tile" }; tile.click(); await s(300);
      const out = { a2: document.querySelectorAll('#layer [data-act="ckGo"]').length }; document.querySelector('#layer [data-act="ckLv"][data-v="B1"]').click(); await s(200);
      out.b1 = document.querySelectorAll('#layer [data-act="ckGo"]').length; document.querySelector('#layer [data-act="ckGo"][data-v="final"]').click(); await s(500); out.hash = location.hash; return out; })()`);
    console.log("dialog:", JSON.stringify(dlg));
    if (dlg.err) fail(dlg.err); else { if (dlg.hash !== "#/run") fail("start button did not open the test"); if (dlg.b1 !== 6) fail("B1 should list 5 checkpoints + the level test, got " + dlg.b1); }

    const logs = b.takeLogs().filter((l) => /error|exception/i.test(l));
    if (logs.length) fail("console errors: " + logs.slice(0, 3).join(" | "));
  } catch (e) { fail(e.stack || String(e)); }
  b.close();
  console.log(failures ? failures + " failure(s)" : "all checks passed");
  process.exit(failures ? 1 : 0);
})();
