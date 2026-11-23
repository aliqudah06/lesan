// Robustness checks (dev only). Usage: node tools/test-robust.cjs
//  1. hostile profile (as an imported/restored file would arrive): script in name, wrong types, __proto__ keys,
//     huge maps -> sanitised, capped, nothing executes
//  2. another tab saves a newer profile ("storage" event) -> this tab takes it; an older one is ignored
//  3. "try anyway" on a locked exam level survives the exposure log being pruned
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { launch } = require("./cdp.cjs");
const INDEX = pathToFileURL(path.resolve(__dirname, "..", "app", "index.html")).href;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const b = await launch(9349);
  let failures = 0; const fail = (m) => { failures++; console.log("  FAIL " + m); };
  const ok = (m) => console.log("  ok   " + m);
  try {
    await b.viewport(1280, 800, false);
    await b.goto(INDEX + "?rb=1#/home"); await b.evaluate(`localStorage.clear()`);

    // 1. hostile profile, written as raw JSON text so "__proto__" is a real key
    await b.evaluate(`(() => {
      const many = (n, f) => { const o = {}; for (let i = 0; i < n; i++) o["k" + i] = f(i); return o; };
      const days = {}; for (let i = 0; i < 1000; i++) days["2020-01-" + String(i % 28 + 1).padStart(2, "0")] = 1; for (let i = 0; i < 1000; i++) days[(2000 + i) + "-01-01"] = 5;
      const p = { v: 10, onboarded: true, name: '<img src=x onerror="window.__pwn=1">', ui: "xx", level: "<script>", xp: "1e99", goal: "abc", streak: -5,
        settings: { theme: "<b>", read: 99, trans: {} },
        done: Object.assign(many(5000, () => ({ best: 5, n: 1, date: "2020-01-01" })), { "bad": "x", ["x".repeat(500)]: {} }),
        deck: many(6000, (i) => ({ box: 99, due: "tomorrow", en: "<i>" + i, art: "evil" })),
        seen: many(8000, (i) => ({ n: 1, last: i })), days,
        mistakes: [].concat(Array.from({ length: 3000 }, () => ({ nonsense: true })), Array.from({ length: 200 }, (_, i) => ({ key: "m" + i, opts: ["a", "b"], ans: 0, ask: "<b>x</b>" }))),
        custom: Array.from({ length: 400 }, (_, i) => ({ title: "t" + i, paragraphs: ["Hallo Welt."] })) };
      let raw = JSON.stringify(p);
      raw = raw.replace('"done":{', '"done":{"__proto__":{"best":1,"n":1,"date":"x"},').replace('"deck":{', '"deck":{"__proto__":{"box":1},');
      localStorage.setItem("lt10_profile", raw); })()`);
    await b.reload(); await sleep(500); b.takeLogs();
    const r = await b.evaluate(`(() => { const P = window.LT_APP.P; return {
      ui: P.ui, level: P.level, xp: P.xp, goal: P.goal, streak: P.streak, theme: P.settings.theme, read: P.settings.read, trans: P.settings.trans,
      done: Object.keys(P.done).length, deck: Object.keys(P.deck).length, seen: Object.keys(P.seen).length, days: Object.keys(P.days).length,
      mistakes: P.mistakes.length, custom: P.custom.length, name: P.name,
      protoDone: Object.getPrototypeOf(P.done) === Object.prototype, protoDeck: Object.getPrototypeOf(P.deck) === Object.prototype,
      deckBox: Math.max(...Object.values(P.deck).map((d) => d.box)), deckArt: [...new Set(Object.values(P.deck).map((d) => d.art))].join(","),
      keyLen: Math.max(...Object.keys(P.done).map((k) => k.length)) }; })()`);
    const want = (name, cond) => (cond ? ok(name) : fail(name + " " + JSON.stringify(r)));
    want("language and level fall back to valid values", ["en", "ar", "de"].includes(r.ui) && r.level === "A0");
    want("numbers clamped", r.xp <= 1e9 && r.goal === 50 && r.streak === 0 && r.read <= 1.6 && r.theme === "auto" && r.trans === "auto");
    want("done capped at 3000", r.done <= 3000 && r.keyLen <= 120);
    want("deck capped at 5000", r.deck <= 5000 && r.deckBox <= 5 && r.deckArt === "");
    want("seen capped at 5000", r.seen <= 5000);
    want("days capped at 800", r.days <= 800);
    want("mistakes capped at 60, custom at 200", r.mistakes <= 60 && r.custom <= 200);
    want("__proto__ keys dropped", r.protoDone && r.protoDeck);
    for (const h of ["#/home", "#/practice", "#/settings", "#/progress"]) { await b.evaluate(`location.hash = "${h}"`); await sleep(200); }
    const exec = await b.evaluate(`({ pwn: window.__pwn === 1, imgs: document.querySelectorAll("img[src=x]").length, text: document.body.innerHTML.includes("<img src=x") })`);
    want("name never runs as HTML", !exec.pwn && exec.imgs === 0 && !exec.text);
    const errs = b.takeLogs(); if (errs.length) fail("console errors: " + errs.join(" | "));

    // 2. another tab saves
    await b.evaluate(`localStorage.clear(); localStorage.setItem("lt10_profile", JSON.stringify({ v: 10, onboarded: true, name: "A", level: "A2", xp: 10, updatedAt: 1000 }))`);
    await b.reload(); await sleep(300);
    const send = (xp, at) => b.evaluate(`window.dispatchEvent(new StorageEvent("storage", { key: "lt10_profile", newValue: JSON.stringify({ v: 10, onboarded: true, name: "B", level: "A2", xp: ${xp}, updatedAt: ${at} }) })); window.LT_APP.P.xp`);
    if ((await send(777, 5000)) !== 777) fail("newer profile from another tab not taken"); else ok("newer profile from another tab taken");
    if ((await send(1, 2000)) !== 777) fail("older profile from another tab overwrote the newer one"); else ok("older profile ignored");
    await b.evaluate(`window.dispatchEvent(new StorageEvent("storage", { key: "other", newValue: "{}" })); window.dispatchEvent(new StorageEvent("storage", { key: "lt10_profile", newValue: "{broken" }))`);
    if (b.takeLogs().length) fail("storage event with bad data threw"); else ok("bad storage events ignored");

    // 3. gate bypass survives pruning
    await b.evaluate(`localStorage.clear(); localStorage.setItem("lt10_profile", JSON.stringify({ v: 10, onboarded: true, name: "T", level: "A1", settings: {} }))`);
    await b.reload(); await sleep(300);
    await b.evaluate(`location.hash = "#/goethe/B1"`); await sleep(200);
    if (!/🔒/.test(await b.evaluate(`document.body.innerText`))) fail("B1 should start locked for A1");
    await b.evaluate(`document.querySelector('[data-act="gateBypass"]').click()`); await sleep(250);
    if (/🔒/.test(await b.evaluate(`document.body.innerText`))) fail("bypass did not open B1");
    await b.evaluate(`(() => { const P = window.LT_APP.P; for (let i = 0; i < 9000; i++) P.seen["z" + i] = { n: 1, last: Date.now() + i }; window.LT_APP.save(); })()`);
    await b.reload(); await sleep(400);
    await b.evaluate(`location.hash = "#/goethe/B1"`); await sleep(250);
    if (/🔒/.test(await b.evaluate(`document.body.innerText`))) fail("bypass lost after the exposure log was pruned"); else ok("bypass survives pruning");
    const start = await b.evaluate(`location.hash = "#/home"; 0`); await sleep(250);
    if (/Continue/.test(await b.evaluate(`(document.querySelector('[data-act="open"]') || {}).innerText || ""`))) fail("exam bypass makes Home say 'Continue' before any lesson"); else ok("Home still says Start");
    const errs2 = b.takeLogs(); if (errs2.length) fail("console errors: " + errs2.join(" | "));
  } catch (e) { fail("exception: " + e.message); } finally { b.close(); }
  console.log(failures ? `${failures} failure(s)` : "all checks passed");
  process.exit(failures ? 1 : 0);
})();
