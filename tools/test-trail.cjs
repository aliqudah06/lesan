// Mixed trail checks (dev only). Usage: node tools/test-trail.cjs
//  - every one of the 49 trails can be played to the end with the right answers: 100 %, 13 steps, saved as done
//  - the skills take turns (no two graded steps of the same skill in a row, except when a skill is all that is left)
//  - correct reading answers raise the reading rating
//  - a "fix the mistake" item is not accepted when the sentence is handed back unchanged
//  - the Practice tile opens the dialog; the level buttons work
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { launch } = require("./cdp.cjs");
const INDEX = pathToFileURL(path.resolve(__dirname, "..", "app", "index.html")).href;

(async () => {
  const b = await launch(9347);
  let failures = 0; const fail = (m) => { failures++; console.log("  FAIL " + m); };
  try {
    await b.viewport(1280, 800, false);
    await b.goto(INDEX + "?tr=1#/home");
    await b.evaluate(`localStorage.setItem("lt10_profile", JSON.stringify({ v: 10, ui: "en", onboarded: true, name: "T", level: "A2", settings: { theme: "light" } }))`);
    await b.reload(); b.takeLogs();

    // play one trail with the right answers; returns what happened
    const play = (id, mode) => b.evaluate(`(async () => {
      const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), A = window.LT_APP, X = window.LT_TRAIL.texts.find((x) => x.id === ${JSON.stringify(id)});
      const r0 = A.P.rating; A.EXT.items.tr(X.id); await sleep(500);
      const log = [], mode = ${JSON.stringify(mode || "right")}; let guard = 0, fixWrongSeen = null;
      const click = (el) => el && el.click();
      while (location.hash === "#/run" && guard++ < 40) {
        const h = document.querySelector("#stepHost"); if (!h) break;
        const nx = document.querySelector("#nextBtn"); if (nx) { click(nx); await sleep(380); continue; }
        const head = (h.querySelector("h1") || {}).textContent || "";
        if (h.querySelector(".opts .opt")) {
          const two = !!h.querySelector(".opts.two"), stem = (h.querySelector(".card .grow") || {}).textContent || "";
          if (two) { const q = X.lq.find((l) => l[0] === stem.trim()); log.push("L"); const opts = [...h.querySelectorAll(".opts .opt")]; click(opts[q[1] ? 0 : 1]); }
          else { const q = X.rq.find((r) => r[0] === stem.trim()); log.push("R"); click([...h.querySelectorAll(".opts .opt")].find((o) => o.querySelector(".grow").textContent.trim() === q[1][0])); }
        } else if (h.querySelector("#typeIn")) {
          const say = h.querySelector('[data-act="say"]'), i = h.querySelector("#typeIn");
          if (say) { log.push("L"); i.value = say.dataset.t; }
          else { log.push("W"); i.value = mode === "fixwrong" ? i.value : X.fix[1]; }
          i.dispatchEvent(new Event("input", { bubbles: true }));
        } else if (h.querySelector(".slot-line")) {
          log.push("W"); const want = X.order.split(" ");
          for (const w of want) { const t = [...h.querySelectorAll(".bank .token:not(.used)")].find((e) => e.textContent === w); click(t); await sleep(40); }
        } else if (h.querySelector("#spkCtl")) log.push("S");
        else if (h.querySelector("#writeIn")) log.push("w");
        else log.push("t");
        await sleep(120);
        const cb = document.querySelector("#checkBtn"); click(cb); await sleep(380);
        if (mode === "fixwrong" && log[log.length - 1] === "W" && h.querySelector("#typeIn") && document.querySelector("#nextBtn")) fixWrongSeen = (document.querySelector("#actbar h3") || {}).textContent;
      }
      await sleep(600);
      const d = A.P.done["tr:" + X.id] || {};
      return { hash: location.hash, log: log.join(""), best: d.best, n: d.n, delta: A.P.rating - r0, kpi: (document.querySelector(".kpi b") || {}).textContent, fixWrongSeen,
        hasResultCard: /Your trail/.test(document.querySelector("#view").textContent) };
    })()`);

    const all = JSON.parse(await b.evaluate(`JSON.stringify(window.LT_TRAIL.texts.map((x) => x.id))`));
    let deltaSum = 0;
    for (const id of all) {
      const r = await play(id);
      const steps = r.log.length;
      if (r.hash !== "#/result") fail(`${id}: ended on ${r.hash}`);
      if (r.best !== 100) fail(`${id}: best ${r.best} (right answers should give 100)`);
      if (steps !== 13) fail(`${id}: ${steps} steps (${r.log})`);
      if (!r.hasResultCard) fail(`${id}: no trail card on the result page`);
      const g = r.log.replace(/[tw]/g, ""); // graded + speaking steps in order
      for (let i = 1; i < g.length; i++) if (g[i] === g[i - 1] && new Set(g.slice(i)).size > 1) { fail(`${id}: same skill twice in a row at ${i} (${r.log})`); break; }
      if (r.log[0] !== "t" || r.log[1] !== "R") fail(`${id}: should start with text then a reading question (${r.log})`);
      deltaSum += r.delta;
    }
    console.log(`played ${all.length} trails; total rating change ${deltaSum >= 0 ? "+" : ""}${deltaSum}`);
    if (deltaSum <= 0) fail("right reading answers did not raise the rating");

    // a fix item handed back unchanged must be wrong (long B1 sentences used to pass as "typos")
    const fw = await play("uni-B1", "fixwrong");
    console.log(`unchanged fix sentence -> "${fw.fixWrongSeen}"`);
    if (!/not quite/i.test(fw.fixWrongSeen || "")) fail("unchanged sentence accepted in the fix item: " + fw.fixWrongSeen);

    // dialog and tile
    await b.evaluate(`location.hash = "#/practice"`); await b.sleep(500);
    const dlg = await b.evaluate(`(async () => { const s = (ms) => new Promise((r) => setTimeout(r, ms));
      const tile = document.querySelector('[data-act="trailOpen"]'); if (!tile) return { err: "no tile" }; tile.click(); await s(300);
      const out = { themes: document.querySelectorAll('#layer [data-act="trailGo"]').length };
      document.querySelector('#layer [data-act="trailLv"][data-v="A1"]').click(); await s(200);
      out.forced = (document.querySelector('#layer [data-act="trailGo"][data-v="auto"]') || {}).textContent;
      document.querySelector('#layer [data-act="trailGo"][data-v="gesundheit"]').click(); await s(700);
      out.hash = location.hash; out.title = document.title; return out; })()`);
    console.log("dialog:", JSON.stringify(dlg));
    if (dlg.err) fail(dlg.err);
    else {
      if (dlg.themes !== 8) fail("dialog should list auto + 7 themes, got " + dlg.themes);
      if (!/A1/.test(dlg.forced || "")) fail("level button did not switch the start button: " + dlg.forced);
      if (dlg.hash !== "#/run" || !/Beim Arzt|Sami ist krank/.test(dlg.title)) fail("theme button did not start the A1 health text: " + dlg.hash + " " + dlg.title);
    }

    const logs = b.takeLogs().filter((l) => /error|exception/i.test(l));
    if (logs.length) fail("console errors: " + logs.slice(0, 3).join(" | "));
  } catch (e) { fail(e.stack || String(e)); }
  b.close();
  console.log(failures ? failures + " failure(s)" : "all checks passed");
  process.exit(failures ? 1 : 0);
})();
