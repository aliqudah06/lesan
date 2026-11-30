// Speaking role-plays (dev only). Usage: node tools/test-roleplay.cjs
//  - the Practice tile opens the list; every level shows its 4 conversations
//  - every conversation is played by typing the model answer: all ideas covered, partner reaction, result 100 %, saved as done
//  - a wrong answer shows missed ideas, a retry button and the model answers; "Edit" brings the text back into the box
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { launch } = require("./cdp.cjs");
const INDEX = pathToFileURL(path.resolve(__dirname, "..", "app", "index.html")).href;
(async () => {
  const b = await launch(9349);
  let failures = 0; const fail = (m) => { failures++; console.log("  FAIL " + m); };
  try {
    await b.viewport(1100, 900, false);
    await b.goto(INDEX + "?rp=1#/home");
    await b.evaluate(`localStorage.setItem("lt10_profile", JSON.stringify({ v: 10, ui: "en", onboarded: true, name: "T", level: "A2", settings: { theme: "light" } }))`);
    await b.reload(); b.takeLogs();

    // list
    await b.evaluate(`location.hash = "#/practice"`); await b.sleep(400);
    const lst = await b.evaluate(`(async () => { const s = (ms) => new Promise((r) => setTimeout(r, ms)); const tile = document.querySelector('[data-act="talkOpen"]'); if (!tile) return { err: "no tile" };
      tile.click(); await s(400); const out = { hash: location.hash, a2: document.querySelectorAll('[data-act="talkGo"]').length };
      for (const lv of ["A1", "B1", "B2"]) { document.querySelector('[data-act="talkLv"][data-v="' + lv + '"]').click(); await s(200); out[lv] = document.querySelectorAll('[data-act="talkGo"]').length; } return out; })()`);
    console.log("list:", JSON.stringify(lst));
    if (lst.err) fail(lst.err); else if (lst.a2 !== 4 || lst.A1 !== 4 || lst.B1 !== 4 || lst.B2 !== 4) fail("each level should list 4 conversations");

    // play every conversation with the model answers
    const ids = JSON.parse(await b.evaluate(`JSON.stringify(window.LT_ROLEPLAY.scenarios.map((s) => s.id))`));
    for (const id of ids) {
      const r = await b.evaluate(`(async () => {
        const s = (ms) => new Promise((r) => setTimeout(r, ms)), A = window.LT_APP, sc = window.LT_ROLEPLAY.scenarios.find((x) => x.id === ${JSON.stringify(id)});
        location.hash = "#/talk/" + sc.id; await s(400); const log = [];
        for (let i = 0; i < sc.turns.length; i++) {
          if (!document.querySelector("#talkIn")) { const ty = document.querySelector('[data-act="talkType"]'); if (ty) { ty.click(); await s(80); } }
          const ta = document.querySelector("#talkIn"); if (!ta) { log.push("no input at turn " + i); break; }
          ta.value = sc.turns[i].model[i % 2]; ta.dispatchEvent(new Event("input", { bubbles: true })); document.querySelector('[data-act="talkSend"]').click(); await s(120);
          const chips = [...document.querySelectorAll(".chip")].filter((c) => /^[✓✗]/.test(c.textContent.trim())), bad = chips.filter((c) => c.textContent.trim().startsWith("✗")).length;
          log.push(chips.length + ":" + bad);
          document.querySelector('[data-act="talkNext"]').click(); await s(120);
        }
        const d = A.P.done["rp:" + sc.id] || {};
        return { hash: location.hash, log, best: d.best, n: d.n, result: /Your conversation/.test(document.querySelector("#view").textContent) };
      })()`);
      console.log(id, JSON.stringify(r));
      if (!r.result) fail(id + ": no result page");
      if (r.best !== 100) fail(id + ": " + r.best + " % with the model answers");
      if (r.log.some((x) => !/:0$/.test(x))) fail(id + ": a goal was missed with the model answer: " + r.log.join(" "));
    }

    // a wrong answer, retry, edit
    const w = await b.evaluate(`(async () => { const s = (ms) => new Promise((r) => setTimeout(r, ms));
      location.hash = "#/talk/cafe"; await s(400); const out = {};
      if (!document.querySelector("#talkIn")) document.querySelector('[data-act="talkType"]').click(); await s(80);
      document.querySelector("#talkIn").value = "Ich weiß nicht."; document.querySelector('[data-act="talkSend"]').click(); await s(120);
      out.missed = [...document.querySelectorAll(".chip")].filter((c) => c.textContent.trim().startsWith("✗")).length; out.retry = !!document.querySelector('[data-act="talkRetry"]');
      out.model = document.querySelectorAll("details .row").length;
      document.querySelector('[data-act="talkFix"]').click(); await s(120); out.prefilled = (document.querySelector("#talkIn") || {}).value;
      return out; })()`);
    console.log("wrong answer:", JSON.stringify(w));
    if (!(w.missed >= 1) || !w.retry || !(w.model >= 1)) fail("wrong answer feedback incomplete");
    if (w.prefilled !== "Ich weiß nicht.") fail("edit did not bring the text back");

    const logs = b.takeLogs().filter((l) => /error|exception/i.test(l));
    if (logs.length) fail("console errors: " + logs.slice(0, 3).join(" | "));
  } catch (e) { fail(e.stack || String(e)); }
  b.close();
  console.log(failures ? failures + " failure(s)" : "all checks passed");
  process.exit(failures ? 1 : 0);
})();
