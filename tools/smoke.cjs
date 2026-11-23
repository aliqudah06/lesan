// Smoke test (dev only, not shipped): every route × en/ar/de × 375px + 1280px × light/dark,
// plus Phase 0 checks on the exposure log. Opens app/index.html over file:// (no server needed).
// Usage: node tools/smoke.cjs      Exit code 1 when anything fails.
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { launch } = require("./cdp.cjs");

const INDEX = pathToFileURL(path.resolve(__dirname, "..", "app", "index.html")).href;
const KEY = "lt10_profile";
const ROUTES = ["#/home", "#/learn/A0", "#/learn/A1", "#/learn/B1", "#/practice", "#/library", "#/glossary", "#/progress", "#/settings", "#/testdaf", "#/exam"];
const LANGS = ["en", "ar", "de"];
const WIDTHS = [375, 1280];
const THEMES = ["light", "dark"];
const profile = (ui, theme) => ({ v: 10, ui, onboarded: true, name: "Tester", level: "A1", settings: { theme, read: 1, rate: 0.9, gender: false, clauses: false, trans: "auto", sound: true } });

let failures = 0, checks = 0;
const fail = (msg) => { failures++; console.log("  FAIL " + msg); };
const ok = (cond, msg) => { checks++; if (!cond) fail(msg); };

(async () => {
  const b = await launch(9333);
  try {
    // ---- 1. matrix: routes in every language, width and theme
    for (const ui of LANGS) for (const width of WIDTHS) for (const theme of THEMES) {
      const label = `${ui} ${width}px ${theme}`;
      await b.viewport(width, 800, theme === "dark");
      await b.goto(INDEX + "?setup=" + label.replace(/\W/g, "") + "#/home");
      await b.evaluate(`localStorage.setItem(${JSON.stringify(KEY)}, ${JSON.stringify(JSON.stringify(profile(ui, theme)))})`);
      let n = 0;
      for (const route of ROUTES) {
        b.takeLogs();
        await b.goto(INDEX + "?r=" + (++n) + "&m=" + width + theme + "#" + route.slice(1), 350);
        const measure = () => b.evaluate(`(() => ({ dir: document.documentElement.dir, lang: document.documentElement.lang,
          overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          text: document.body.innerText.trim().length,
          culprits: (() => { const W = document.documentElement.clientWidth; const out = []; document.querySelectorAll("body *").forEach((el) => { const r = el.getBoundingClientRect(); if (r.width && r.right > W + 1) out.push(el.tagName + (el.id ? "#" + el.id : "") + "." + String(el.className).split(" ").slice(0, 2).join(".") + "@" + Math.round(r.right)); }); return out.slice(0, 4); })() }))()`);
        let info = await measure();
        if (info.overflow > 1) { await b.sleep(600); info = await measure(); } // give late layout a moment before judging
        const errs = b.takeLogs();
        ok(errs.length === 0, `${label} ${route}: errors ${errs.join(" | ")}`);
        ok(info.overflow <= 1, `${label} ${route}: horizontal overflow ${info.overflow}px, wider: ${info.culprits.join(" ")}`);
        ok(info.text > 0, `${label} ${route}: empty page`);
        if (ui === "ar") ok(info.dir === "rtl", `${label} ${route}: dir is "${info.dir}", want rtl`);
      }
      console.log(`${label}: ${ROUTES.length} routes checked`);
    }

    // ---- 2. Phase 0: exposure log behaviour (English, desktop)
    await b.viewport(1280, 800, false);
    await b.goto(INDEX + "?p0=1#/home");
    await b.evaluate(`localStorage.setItem(${JSON.stringify(KEY)}, ${JSON.stringify(JSON.stringify(profile("en", "light")))})`);
    await b.reload();
    b.takeLogs();

    // 2a. pickFresh: recently seen items are left out while enough unseen ones exist; no duplicate keys
    const pick = await b.evaluate(`(() => {
      const A = window.LT_APP; A.P.seen = {};
      const items = Array.from({ length: 12 }, (_, i) => ({ k: "t" + i }));
      A.P.seen["t0"] = { n: 1, last: Date.now() }; A.P.seen["t1"] = { n: 1, last: Date.now() - 5000 };
      const eight = A.pickFresh(items, 8, (x) => x.k).map((x) => x.k);
      const dupes = A.pickFresh([{k:"a"},{k:"a"},{k:"b"}], 5, (x) => x.k).map((x) => x.k);
      const all = A.pickFresh(items, 12, (x) => x.k).map((x) => x.k);
      return { eight, dupes, allCount: new Set(all).size, last: all[11] };
    })()`);
    ok(pick.eight.length === 8, "pickFresh returns requested count");
    ok(!pick.eight.includes("t0") && !pick.eight.includes("t1"), "pickFresh skips recently seen items while unseen ones exist: " + pick.eight.join(","));
    ok(pick.dupes.slice().sort().join() === "a,b", "pickFresh never repeats a key: " + pick.dupes.join(","));
    ok(pick.allCount === 12 && pick.last === "t0", "pickFresh puts the most recently seen item last");

    // 2a-2. two runs of one lesson on a 16-item pool: the second run gets the 8 items the first run left out
    const rotation = await b.evaluate(`(() => {
      const A = window.LT_APP; A.P.seen = {};
      const pool = Array.from({ length: 16 }, (_, i) => ({ k: "w" + i }));
      const run = () => { const picked = A.pickFresh(pool, 8, (x) => x.k); picked.forEach((x) => A.markSeen(x.k)); return picked.map((x) => x.k); };
      const first = run(), second = run();
      return { overlap: second.filter((k) => first.includes(k)).length, total: new Set(first.concat(second)).size };
    })()`);
    ok(rotation.overlap === 0 && rotation.total === 16, "two runs on a 16-item pool share no items: " + JSON.stringify(rotation));

    // 2b. markSeen counts up and survives save + reload
    await b.evaluate(`(() => { const A = window.LT_APP; A.P.seen = {}; A.markSeen("persist-test"); A.markSeen("persist-test"); A.save(); })()`);
    await b.sleep(150);
    await b.reload();
    const persisted = await b.evaluate(`window.LT_APP.P.seen["persist-test"] ? window.LT_APP.P.seen["persist-test"].n : -1`);
    ok(persisted === 2, "P.seen survives reload (n=" + persisted + ")");

    // 2c. malformed seen entries are cleaned on load
    await b.evaluate(`localStorage.setItem(${JSON.stringify(KEY)}, JSON.stringify(Object.assign(${JSON.stringify(profile("en", "light"))},
      { seen: { ok: { n: 2, last: 5 }, bad: "x", neg: { n: -4, last: "zz" }, ["a".repeat(200)]: { n: 1, last: 1 } } })))`);
    await b.reload();
    const clean = await b.evaluate(`(() => { const s = window.LT_APP.P.seen; return JSON.stringify(Object.keys(s)) + " " + JSON.stringify(s.neg || null); })()`);
    ok(clean === '["ok","neg"] {"n":0,"last":0}', "malformed seen cleaned: " + clean);

    // 2d. cap: 5 200 keys are pruned to 4 500 on load
    await b.evaluate(`(() => { const seen = {}; for (let i = 0; i < 5200; i++) seen["k" + i] = { n: 1, last: i + 1 };
      localStorage.setItem(${JSON.stringify(KEY)}, JSON.stringify(Object.assign(${JSON.stringify(profile("en", "light"))}, { seen }))); })()`);
    await b.reload();
    const capped = await b.evaluate(`(() => { const s = window.LT_APP.P.seen; return Object.keys(s).length + " " + (s.k0 ? "k0 kept" : "k0 dropped") + " " + (s.k5199 ? "newest kept" : "newest dropped"); })()`);
    ok(capped === "4500 k0 dropped newest kept", "seen cap: " + capped);

    const finalErrs = b.takeLogs();
    ok(finalErrs.length === 0, "no console errors in Phase 0 checks: " + finalErrs.join(" | "));
  } catch (e) {
    fail("exception: " + e.message);
  } finally {
    b.close();
  }
  console.log(`\n${checks} checks, ${failures} failure(s)`);
  process.exit(failures ? 1 : 0);
})();
