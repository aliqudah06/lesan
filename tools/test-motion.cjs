// Verifies js/motion.js in headless Chrome, where animations really run (dev only).
// Usage: node tools/test-motion.cjs   — 24 checks; mid-animation frames go to tools/out/motion-frames/ (gitignored)
const path = require("node:path"), fs = require("node:fs");
const REPO = path.resolve(__dirname, "..");
const { launch, sleep } = require(path.join(REPO, "tools", "cdp.cjs"));
const { pathToFileURL } = require("node:url");
const INDEX = pathToFileURL(path.join(REPO, "app", "index.html")).href;
const OUT = path.join(__dirname, "out", "motion-frames"); fs.mkdirSync(OUT, { recursive: true });
const PROFILE = (ui, level, xp) => `localStorage.setItem("lt10_profile", JSON.stringify({ v: 10, ui: "${ui}", onboarded: true, name: "T", level: "${level}", xp: ${xp || 0}, settings: { theme: "light" } }))`;
const results = []; const ok = (name, pass, info) => { results.push([pass ? "PASS" : "FAIL", name, info === undefined ? "" : JSON.stringify(info)]); };

(async () => {
  const b = await launch();
  const shot = async (name) => { const r = await b.send("Page.captureScreenshot", { format: "png" }); fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.data, "base64")); };
  const click = async (x, y) => { for (const type of ["mousePressed", "mouseReleased"]) await b.send("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1 }); };
  const rect = (sel) => b.evaluate(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
  const anims = () => b.evaluate(`document.getAnimations().map((a) => a.animationName || a.transitionProperty || "?").filter(Boolean)`);
  try {
    await b.viewport(1100, 800, false);
    await b.goto(INDEX + "?m=1#/home"); await b.evaluate(PROFILE("en", "B1", 120)); await b.reload(900); b.takeLogs();
    await b.evaluate(`location.hash = "#/home"`); await sleep(900); // the first load redirected to #/welcome before the profile existed

    // 2. page turn + cascade, nav highlighter glides
    const inkBefore = await b.evaluate(`(document.querySelector("#nav .nav-ink") || {}).style?.transform || null`);
    await b.evaluate(`location.hash = "#/practice"`); await sleep(80);
    const a1 = await anims(); const turnVar = await b.evaluate(`document.querySelector("#view").style.getPropertyValue("--turn")`);
    const midInk = await b.evaluate(`(() => { const i = document.querySelector("#nav .nav-ink"); return i ? getComputedStyle(i).transform : null; })()`);
    await shot("03-practice-mid-turn"); await sleep(250); await shot("04-practice-mid-cascade"); await sleep(900);
    const inkAfter = await b.evaluate(`(() => { const i = document.querySelector("#nav .nav-ink"), a = document.querySelector("#nav a.active"); if (!i || !a) return null; const n = document.querySelector("#nav").getBoundingClientRect(), r = a.getBoundingClientRect(), k = i.getBoundingClientRect(); return { inkLeft: Math.round(k.left - n.left), linkLeft: Math.round(r.left - n.left), w: Math.round(k.width), lw: Math.round(r.width) }; })()`);
    await shot("05-practice-settled");
    ok("page turn runs, sliding from the right going Home → Practice", a1.includes("turn") && turnVar === "28px", { turnVar, running: [...new Set(a1)].slice(0, 12) });
    ok("cascade runs on the first screenful", a1.filter((n) => n === "rise-in").length >= 6, { riseIn: a1.filter((n) => n === "rise-in").length });
    ok("nav highlighter is mid-glide, then lands on the active tab", midInk && inkAfter && Math.abs(inkAfter.inkLeft - inkAfter.linkLeft) <= 1 && Math.abs(inkAfter.w - inkAfter.lw) <= 1, { inkBefore, midInk, inkAfter });
    const settledOpacity = await b.evaluate(`Math.min(...[...document.querySelectorAll("#view .cascade")].map((e) => +getComputedStyle(e).opacity))`);
    ok("after the cascade every card is fully visible", settledOpacity === 1, { settledOpacity });

    // 3. tilt toward the pointer
    const t = await rect(".tile[data-act=artGame]");
    await b.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: t.x + 60, y: t.y - 30 }); await sleep(300);
    const tilt = await b.evaluate(`(() => { const e = document.querySelector(".tile[data-act=artGame]"); return { cls: e.className, rx: e.style.getPropertyValue("--rx"), ry: e.style.getPropertyValue("--ry"), tf: getComputedStyle(e).transform }; })()`);
    await shot("06-tile-tilt");
    ok("tile tilts toward the pointer", /tilting/.test(tilt.cls) && tilt.tf !== "none" && tilt.tf !== "matrix(1, 0, 0, 1, 0, 0)", tilt);
    await b.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 5, y: 790 }); await sleep(600);
    const untilt = await b.evaluate(`document.querySelector(".tile[data-act=artGame]").className`);
    ok("tilt releases when the pointer leaves", !/tilting/.test(untilt), untilt);

    // 4. ink ripple on a real press
    await b.send("Input.dispatchMouseEvent", { type: "mousePressed", x: t.x - 40, y: t.y, button: "left", clickCount: 1 }); await sleep(120);
    const ripple = await b.evaluate(`(() => { const i = document.querySelector(".tile[data-act=artGame] .ink"); return i ? { tf: getComputedStyle(i).transform, op: getComputedStyle(i).opacity } : null; })()`);
    await shot("07-ink-ripple");
    await b.send("Input.dispatchMouseEvent", { type: "mouseReleased", x: t.x - 40, y: t.y, button: "left", clickCount: 1 }); await sleep(700);
    ok("ink spreads from the press point, mid-animation", !!ripple, ripple);
    const leftover = await b.evaluate(`document.querySelectorAll(".ink").length`);
    ok("ink elements clean themselves up", leftover === 0, { leftover });

    // 5. answering: question entrance, burst, flying XP, counter bump, wrong shake
    const route = await b.evaluate(`location.hash`);
    ok("tapping the tile opened the der/die/das game", route === "#/run", route);
    let right = null, wrong = null;
    for (let k = 0; k < 12 && (!right || !wrong); k++) {
      const btn = await rect(`[data-act=pickArt][data-v="${["der", "die", "das"][k % 3]}"]`); if (!btn) break;
      await click(btn.x, btn.y); await sleep(90);
      const st = await b.evaluate(`({ ok: document.querySelector("#actbar").classList.contains("ok"), burst: document.querySelectorAll(".burst i").length, xp: !!document.querySelector(".xp-fly"), shake: document.getAnimations().some((a) => a.animationName === "shake"), draw: document.getAnimations().some((a) => a.animationName === "draw"), sheet: document.getAnimations().some((a) => a.transitionProperty === "transform") })`);
      if (st.ok && !right) { right = st; await shot("08-right-burst-xp"); await sleep(700); right.bump = await b.evaluate(`!!document.querySelector(".act-top .stat-pill.bump")`); await shot("09-right-settled"); }
      else if (!st.ok && !wrong) { wrong = st; await shot("10-wrong-shake"); }
      await sleep(450); const n = await rect("#nextBtn"); if (n) { await click(n.x, n.y); await sleep(160); if (k === 0) { const e = await anims(); ok("next question: its parts arrive in order", e.filter((x) => x === "rise-in").length >= 3, { riseIn: e.filter((x) => x === "rise-in").length }); await shot("11-next-question-entrance"); } await sleep(400); }
    }
    ok("right answer scatters ink dots", right && right.burst >= 12, right);
    ok("right answer sends +10 flying to the counter, which bumps", right && right.xp && right.bump, right);
    ok("right answer: the tick draws itself", right && right.draw, right);
    ok("wrong answer: the option shakes and the red line draws", wrong && wrong.shake && wrong.draw, wrong);

    // 6. flashcard flip
    await b.evaluate(`location.hash = "#/practice"`); await sleep(500);
    const fc = await rect("[data-act=flashCards]"); await click(fc.x, fc.y); await sleep(600);
    const fl = await rect("[data-act=flashFlip]"); await click(fl.x, fl.y); await sleep(160);
    const flip = await b.evaluate(`({ flipped: !!document.querySelector(".learn-card.flipped"), running: document.getAnimations().some((a) => a.animationName === "flip") })`);
    await shot("12-flashcard-flip-mid"); await sleep(700); await shot("13-flashcard-flipped");
    ok("flashcard turns over in 3D", flip.flipped && flip.running, flip);

    // 1. home (after earning XP today): count-up and ring fill are mid-way early, final later
    await b.evaluate(`location.hash = "#/learn"`); await sleep(500); await b.evaluate(`location.hash = "#/home"`); await sleep(90);
    const early = await b.evaluate(`[...document.querySelectorAll(".goal-ring > div")].map((d) => d.firstChild && d.firstChild.nodeValue)`);
    const ringEarly = await b.evaluate(`getComputedStyle(document.querySelector(".goal-ring")).getPropertyValue("--p")`);
    await shot("01-home-mid"); await sleep(1500);
    const late = await b.evaluate(`[...document.querySelectorAll(".goal-ring > div")].map((d) => d.firstChild && d.firstChild.nodeValue)`);
    const ringLate = await b.evaluate(`getComputedStyle(document.querySelector(".goal-ring")).getPropertyValue("--p")`);
    await shot("02-home-settled");
    ok("count-up: goal number tallies from 0 to its value", early[0] !== late[0] && +String(late[0]).trim() > +String(early[0]).trim(), { early, late });
    ok("goal ring fills (registered --p animates)", +ringEarly < +ringLate, { ringEarly, ringLate });

    // 7. frame timing during a page turn (headless: indicative only)
    await b.evaluate(`location.hash = "#/home"`); await sleep(900);
    const frames = await b.evaluate(`new Promise((res) => { const ts = []; let t0 = performance.now(); location.hash = "#/learn"; const f = (t) => { ts.push(t); if (t - t0 < 800) requestAnimationFrame(f); else { const d = ts.slice(1).map((x, i) => x - ts[i]); res({ frames: d.length, avg: +(d.reduce((a, b) => a + b, 0) / d.length).toFixed(1), max: +Math.max(...d).toFixed(1), over33: d.filter((x) => x > 33.4).length }); } }; requestAnimationFrame(f); })`);
    ok("page turn frame timing (no frame over 50 ms)", frames.max < 50, frames);
    const longTask = await b.evaluate(`(() => { const t0 = performance.now(); location.hash = "#/practice"; return +(performance.now() - t0).toFixed(1); })()`);
    ok("route change + motion setup costs under 50 ms of main-thread time", longTask < 50, { ms: longTask });

    // 8. Arabic: the page turn is mirrored
    await b.evaluate(PROFILE("ar", "B1", 120)); await b.goto(INDEX + "?m=2#/home", 900);
    await b.evaluate(`location.hash = "#/practice"`); await sleep(60);
    const arTurn = await b.evaluate(`document.querySelector("#view").style.getPropertyValue("--turn")`);
    await shot("14-arabic-practice-mid");
    ok("Arabic: Home → Practice slides from the left (mirrored)", arTurn === "-28px", { arTurn });

    // 9. welcome: the logo writes itself
    await b.evaluate(`localStorage.clear()`); await b.goto(INDEX + "?m=3#/welcome", 50); await sleep(500);
    const logo = await b.evaluate(`(() => { const m = document.querySelector(".onb-logo .lesan-mark"); return m ? { write: m.classList.contains("write"), offsets: [...m.querySelectorAll("path")].map((p) => getComputedStyle(p).strokeDashoffset) } : null; })()`);
    await shot("15-logo-writing"); await sleep(1400);
    const logoDone = await b.evaluate(`[...document.querySelectorAll(".onb-logo .lesan-mark path")].map((p) => getComputedStyle(p).strokeDashoffset)`);
    await shot("16-logo-written");
    ok("welcome: the logo is drawn stroke by stroke and finishes fully drawn", logo && logo.write && logoDone.every((o) => parseFloat(o) === 0) && logo.offsets.some((o) => parseFloat(o) > 0), { during: logo, after: logoDone });

    // 10. reduced motion: nothing moves, nothing is hidden, tick shows drawn
    await b.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }, { name: "prefers-color-scheme", value: "light" }] });
    await b.evaluate(PROFILE("en", "B1", 120)); await b.goto(INDEX + "?m=4#/home", 600);
    await b.evaluate(`location.hash = "#/learn"`); await sleep(120);
    const rm = await b.evaluate(`({ running: document.getAnimations().filter((a) => a.playState === "running").map((a) => a.animationName || a.transitionProperty), hidden: [...document.querySelectorAll("#view *")].filter((e) => e.offsetParent && +getComputedStyle(e).opacity < 0.5).map((e) => e.tagName + "." + e.className + " op=" + getComputedStyle(e).opacity).slice(0, 3), turn: document.querySelector("#view").classList.contains("turn"), cascade: document.querySelectorAll(".cascade").length, reveal: document.querySelectorAll(".reveal:not(.revealed)").length })`);
    await shot("17-reduced-motion-learn");
    ok("reduced motion: no page turn, cascade or reveal; nothing translucent", !rm.turn && rm.cascade === 0 && rm.reveal === 0 && rm.hidden.length === 0, rm);
    await b.evaluate(`location.hash = "#/practice"`); await sleep(200);
    const ag = await rect(".tile[data-act=artGame]"); await b.send("Input.dispatchMouseEvent", { type: "mousePressed", x: ag.x, y: ag.y, button: "left", clickCount: 1 }); await sleep(60);
    const rmInk = await b.evaluate(`document.querySelectorAll(".ink").length`);
    await b.send("Input.dispatchMouseEvent", { type: "mouseReleased", x: ag.x, y: ag.y, button: "left", clickCount: 1 }); await sleep(400);
    let rmRight = null;
    for (let k = 0; k < 12 && !rmRight; k++) { const bt = await rect(`[data-act=pickArt][data-v="${["der", "die", "das"][k % 3]}"]`); if (!bt) break; await click(bt.x, bt.y); await sleep(100);
      const s = await b.evaluate(`({ ok: document.querySelector("#actbar").classList.contains("ok"), burst: document.querySelectorAll(".burst").length, xp: document.querySelectorAll(".xp-fly").length, tick: (() => { const p = document.querySelector(".mark-ok path"); return p ? getComputedStyle(p).strokeDashoffset : null; })() })`);
      if (s.ok) rmRight = s; else { const n = await rect("#nextBtn"); if (n) { await click(n.x, n.y); await sleep(200); } } }
    await shot("18-reduced-motion-right");
    ok("reduced motion: no ink, no burst, no flying XP; the tick shows fully drawn", rmInk === 0 && rmRight && rmRight.burst === 0 && rmRight.xp === 0 && parseFloat(rmRight.tick) === 0, { rmInk, rmRight });

    const logs = b.takeLogs();
    ok("no console errors or exceptions during the whole run", logs.length === 0, logs.slice(0, 5));
  } catch (e) { ok("script ran to the end", false, String(e && e.stack || e)); }
  finally { b.close(); }
  for (const r of results) console.log(r.join("  "));
  console.log("\n" + results.filter((r) => r[0] === "PASS").length + " passed, " + results.filter((r) => r[0] === "FAIL").length + " failed; frames in " + OUT);
  process.exitCode = results.some((r) => r[0] === "FAIL") ? 1 : 0;
})();
