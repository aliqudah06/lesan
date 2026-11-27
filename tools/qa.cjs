// Release QA (dev only). Usage: node tools/qa.cjs [--offline-only] [--a11y-only]
//  layout  : every route at 375 / 768 / 1280 px, English and Arabic (RTL), light and dark: no horizontal overflow,
//            a heading, no console errors
//  a11y    : unnamed buttons/links/inputs, images without alt, duplicate ids, missing main/h1, targets under 24 px
//            (WCAG 2.5.8), text contrast under 4.5:1 (3:1 for large text), reduced-motion support
//  offline : after one visit over http the app reloads with the network off; every file index.html loads is precached
const fs = require("node:fs");
const path = require("node:path");
const http = require("node:http");
const { pathToFileURL } = require("node:url");
const { launch, sleep } = require("./cdp.cjs");

const APP = process.env.LESAN_APP ? path.resolve(process.env.LESAN_APP) : path.resolve(__dirname, "..", "app"); // LESAN_APP=dist/site checks a built release
const INDEX = pathToFileURL(path.join(APP, "index.html")).href;
const ROUTES = ["#/home", "#/learn/A0", "#/learn/A1", "#/learn/B1", "#/learn/C1", "#/practice", "#/library", "#/glossary", "#/progress", "#/settings", "#/about", "#/privacy",
  "#/exam", "#/testdaf", "#/testdaf/lv", "#/testdaf/hv", "#/testdaf/sa", "#/testdaf/ma", "#/testdaf/ma/4g", "#/testdaf/mock", "#/testdaf/info",
  "#/goethe", "#/goethe/B1", "#/goethe/B2", "#/goethe/C1", "#/goethe/B1/lesen/1", "#/goethe/B1/lesen/3", "#/goethe/B2/hoeren/4", "#/goethe/C1-2/lesen/3", "#/goethe/B1/schreiben/1", "#/goethe/C1/sprechen/2"];
const WIDTHS = [375, 768, 1280];
const only = (f) => process.argv.includes(f);
let failures = 0; const fail = (m) => { failures++; console.log("  FAIL " + m); }; const info = (m) => console.log("  info " + m);

const PROFILE = (ui, theme, level) => `localStorage.setItem("lt10_profile", JSON.stringify({ v: 10, ui: "${ui}", onboarded: true, name: "T", level: "${level || "C1"}", settings: { theme: "${theme}" } }))`;

// runs inside the page
// contrast is audited on the settled page: wait for entrance animations (js/motion.js) to finish, at most 1.5 s
const SETTLE = `document.querySelectorAll(".reveal").forEach((e) => e.classList.add("revealed")), new Promise((r) => setTimeout(r, 60)).then(() => Promise.race([Promise.all(document.getAnimations().filter((a) => a.effect && a.effect.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => 0))), new Promise((r) => setTimeout(r, 1500))])).then(() => 1)`; // below-the-fold blocks reveal on scroll; reveal them as a reader scrolling would
const AUDIT = `(() => {
  const out = { unnamed: [], noalt: [], dupIds: [], small: [], contrast: [], h1: document.querySelectorAll("h1").length, main: document.querySelectorAll("main").length };
  const vis = (e) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none"; };
  const sig = (e) => e.tagName.toLowerCase() + (e.dataset && e.dataset.act ? "[" + e.dataset.act + "]" : "") + (e.className && typeof e.className === "string" ? "." + e.className.split(" ")[0] : "");
  const name = (e) => {
    if ((e.getAttribute("aria-label") || "").trim() || (e.getAttribute("title") || "").trim()) return true;
    const lb = e.getAttribute("aria-labelledby"); if (lb && lb.split(" ").some((id) => (document.getElementById(id) || {}).textContent)) return true;
    if (e.id && document.querySelector('label[for="' + e.id + '"]')) return true; if (e.closest("label")) return true;
    if ((e.innerText || e.textContent || "").trim()) return true;
    return !!e.querySelector("img[alt]:not([alt=''])");
  };
  document.querySelectorAll("button, a[href], input:not([type=hidden]), select, textarea, [role=button], [role=radio], [role=tab], summary").forEach((e) => {
    if (!vis(e)) return;
    if (!name(e)) out.unnamed.push(sig(e));
    const r = e.getBoundingClientRect(), inline = e.tagName === "A" && getComputedStyle(e).display === "inline" && e.closest("p, li, .small, .xs, .muted, span, div.passage");
    if (!inline && !e.classList.contains("sr-only") && !(e.classList.contains("w") && e.closest(".passage, .transcript, p")) && // WCAG 2.5.8 inline exception: tap-to-translate words sit inside running text
       (r.width < 24 || r.height < 24)) out.small.push(sig(e) + " " + Math.round(r.width) + "x" + Math.round(r.height));
  });
  document.querySelectorAll("img").forEach((i) => { if (!i.hasAttribute("alt")) out.noalt.push(i.getAttribute("src") || "img"); });
  const ids = {}; document.querySelectorAll("[id]").forEach((e) => { ids[e.id] = (ids[e.id] || 0) + 1; }); Object.keys(ids).filter((k) => ids[k] > 1).forEach((k) => out.dupIds.push(k));
  // contrast
  const parse = (c) => { const m = String(c).match(/rgba?\\(([^)]+)\\)/); if (!m) return null; const p = m[1].split(/[ ,\\/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
  const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const L = (c) => 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
  const over = (f, b) => ({ r: f.r * f.a + b.r * (1 - f.a), g: f.g * f.a + b.g * (1 - f.a), b: f.b * f.a + b.b * (1 - f.a), a: 1 });
  function bgOf(e) {
    const layers = []; let n = e;
    while (n && n.nodeType === 1) { const s = getComputedStyle(n); if (s.backgroundImage !== "none") return null; const c = parse(s.backgroundColor); if (c && c.a > 0) { layers.push(c); if (c.a >= 1) break; } n = n.parentElement; }
    let base = { r: 255, g: 255, b: 255, a: 1 }; for (let i = layers.length - 1; i >= 0; i--) base = over(layers[i], base); return base;
  }
  const seen = new Set();
  document.querySelectorAll("body *").forEach((e) => {
    if (!vis(e) || e.closest("svg, [aria-hidden=true]") || e.disabled || e.closest("[disabled]")) return;
    const own = Array.from(e.childNodes).some((n) => n.nodeType === 3 && n.textContent.trim().length > 1); if (!own) return;
    const s = getComputedStyle(e); let op = 1, n = e; while (n && n.nodeType === 1) { op *= +getComputedStyle(n).opacity; n = n.parentElement; }
    const bg = bgOf(e); if (!bg) return; let fg = parse(s.color); if (!fg) return; fg = Object.assign({}, fg, { a: fg.a * op });
    const f = over(fg, bg), l1 = L(f), l2 = L(bg), ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    const px = parseFloat(s.fontSize), bold = +s.fontWeight >= 700, large = px >= 24 || (px >= 18.66 && bold), need = large ? 3 : 4.5;
    if (ratio < need) { const k = sig(e) + "|" + s.color + "|" + s.backgroundColor; if (!seen.has(k)) { seen.add(k); out.contrast.push(sig(e) + " " + ratio.toFixed(2) + ":1 (need " + need + ") “" + e.textContent.trim().slice(0, 28) + "”"); } }
  });
  return out; })()`;

async function layoutAndA11y() {
  const b = await launch(9350);
  const agg = { unnamed: new Map(), noalt: new Map(), dup: new Map(), small: new Map(), contrast: new Map(), noH1: [], noMain: [], overflow: [] };
  const note = (m, k, ctx) => { const a = m.get(k) || new Set(); a.add(ctx); m.set(k, a); };
  let pages = 0;
  try {
    const configs = [];
    for (const w of WIDTHS) { configs.push(["en", "light", w]); configs.push(["ar", "light", w]); }
    configs.push(["en", "dark", 375], ["ar", "dark", 1280]);
    let n = 0;
    for (const [ui, theme, w] of configs) {
      await b.viewport(w, w < 768 ? 812 : 800, theme === "dark");
      await b.goto(INDEX + "?qa=" + (++n) + "#/home"); // a new query string forces a real load, a hash change would not
       await b.evaluate(PROFILE(ui, theme)); await b.reload(); await sleep(250); b.takeLogs();
      for (const route of ROUTES) {
        await b.evaluate(`location.hash = "${route}"`); await sleep(170); pages++;
        const ctx = `${route} ${ui}/${theme}/${w}`;
        const ov = await b.evaluate(`document.documentElement.scrollWidth - document.documentElement.clientWidth`);
        if (ov > 1) agg.overflow.push(`${ctx}: +${ov}px`);
        const errs = b.takeLogs(); if (errs.length) fail(`console error on ${ctx}: ${errs[0].slice(0, 120)}`);
        if (only("--a11y-only") || !only("--offline-only")) {
          if (w === 375 || w === 1280) {
            const a = (await b.evaluate(SETTLE), await b.evaluate(AUDIT));
            if (a.h1 !== 1) agg.noH1.push(ctx + " (h1 x" + a.h1 + ")"); if (a.main !== 1) agg.noMain.push(ctx);
            a.unnamed.forEach((k) => note(agg.unnamed, k, route)); a.noalt.forEach((k) => note(agg.noalt, k, route)); a.dupIds.forEach((k) => note(agg.dup, k, route));
            a.small.forEach((k) => note(agg.small, k, route)); a.contrast.forEach((k) => note(agg.contrast, k + " [" + theme + "]", route));
          }
        }
      }
    }
    // interactive states: a reading page, a practice question, the report dialog, a Goethe result
    for (const [ui, w] of [["en", 375], ["ar", 1280], ["en", 1280]]) {
      await b.viewport(w, w < 768 ? 812 : 800, false);
      await b.goto(INDEX + "?qas=" + (++n) + "#/home"); await b.evaluate(PROFILE(ui, "light")); await b.reload(); await sleep(250); b.takeLogs();
      const states = [
        ["reading page", `location.hash = "#/read/p1_a1_markt"`],
        ["practice question", `location.hash = "#/practice"; await new Promise(r => setTimeout(r, 200)); document.querySelector('[data-act="artGame"]').click()`],
        ["report dialog", `document.querySelector('[data-act="reportStep"]').click()`],
        ["goethe result", `document.querySelector('[data-act="closeModal"]') && document.querySelector('[data-act="closeModal"]').click(); location.hash = "#/goethe/B1/lesen/1"; await new Promise(r => setTimeout(r, 250)); document.querySelectorAll('[data-act="gzPick"][data-v="0"]').forEach(x => x.click()); document.querySelector('[data-act="gzCheck"]').click()`],
      ];
      for (const [name, js] of states) {
        await b.evaluate(`(async () => { ${js} })()`); await sleep(350); pages++;
        const ctx = `${name} ${ui}/${w}`;
        const ov = await b.evaluate(`document.documentElement.scrollWidth - document.documentElement.clientWidth`); if (ov > 1) agg.overflow.push(`${ctx}: +${ov}px`);
        const a = (await b.evaluate(SETTLE), await b.evaluate(AUDIT));
        if (name !== "report dialog" && a.h1 !== 1 && name !== "practice question") agg.noH1.push(ctx + " (h1 x" + a.h1 + ")");
        a.unnamed.forEach((k) => note(agg.unnamed, k, ctx)); a.noalt.forEach((k) => note(agg.noalt, k, ctx)); a.dupIds.forEach((k) => note(agg.dup, k, ctx));
        a.small.forEach((k) => note(agg.small, k, ctx)); a.contrast.forEach((k) => note(agg.contrast, k, ctx));
        const errs = b.takeLogs(); if (errs.length) fail(`console error on ${ctx}: ${errs[0].slice(0, 120)}`);
      }
    }
    // welcome flow (not onboarded)
    for (const ui of ["en", "ar"]) {
      await b.viewport(375, 812, false); await b.goto(INDEX + "?qaw=" + (++n) + "#/welcome"); await b.evaluate(`localStorage.clear()`); await b.reload(); await sleep(250);
      const ov = await b.evaluate(`document.documentElement.scrollWidth - document.documentElement.clientWidth`); if (ov > 1) agg.overflow.push(`welcome ${ui}: +${ov}px`);
      await b.evaluate(`document.querySelector('[data-act="onbLang"][data-v="${ui}"]').click()`); await sleep(200);
      const ov2 = await b.evaluate(`document.documentElement.scrollWidth - document.documentElement.clientWidth`); if (ov2 > 1) agg.overflow.push(`welcome step 2 ${ui}: +${ov2}px`);
    }
  } finally { b.close(); }
  console.log(`layout/a11y: ${pages} pages checked`);
  agg.overflow.forEach((m) => fail("overflow " + m));
  agg.noH1.forEach((m) => fail("not exactly one h1: " + m)); agg.noMain.forEach((m) => fail("no single main: " + m));
  for (const [name, m] of [["control without an accessible name", agg.unnamed], ["image without alt", agg.noalt], ["duplicate id", agg.dup], ["target smaller than 24 px", agg.small], ["low contrast", agg.contrast]]) {
    [...m.entries()].forEach(([k, s]) => fail(`${name}: ${k}  (${[...s].slice(0, 3).join(", ")}${s.size > 3 ? ", +" + (s.size - 3) : ""})`));
  }
  const css = fs.readFileSync(path.join(APP, "css", "app.css"), "utf8");
  /prefers-reduced-motion/.test(css) ? info("reduced-motion media query present") : fail("no prefers-reduced-motion rule");
  /:focus-visible/.test(css) ? info(":focus-visible styles present") : fail("no :focus-visible styles");
  const bare = (css.match(/outline\s*:\s*(none|0)\b[^;}]*/g) || []); if (bare.length) info(bare.length + " outline:none rules (check each has a visible replacement)");
}

async function offline() {
  const idx = fs.readFileSync(path.join(APP, "index.html"), "utf8"), sw = fs.readFileSync(path.join(APP, "sw.js"), "utf8");
  const assets = [...sw.matchAll(/"([^"]+)"/g)].map((m) => m[1]).filter((x) => /\.(js|css|html|json|svg|png|woff2)$/.test(x) || x === "./");
  const used = [...idx.matchAll(/(?:src|href)="((?:js|css|icons)\/[^"]+|manifest\.json)"/g)].map((m) => m[1]);
  used.filter((u) => !assets.includes(u)).forEach((u) => fail("index.html loads " + u + " but sw.js does not precache it"));
  assets.filter((a) => a !== "./" && !fs.existsSync(path.join(APP, a))).forEach((a) => fail("sw.js precaches missing file " + a));
  const fcss = path.join(APP, "css", "fonts.css");
  if (fs.existsSync(fcss)) [...fs.readFileSync(fcss, "utf8").matchAll(/url\(\.\.\/([^)]+)\)/g)].forEach((m) => { if (!assets.includes(m[1])) fail("fonts.css uses " + m[1] + " but sw.js does not precache it"); });
  const man = JSON.parse(fs.readFileSync(path.join(APP, "manifest.json"), "utf8")); man.icons.forEach((i) => { if (!fs.existsSync(path.join(APP, i.src))) fail("manifest icon missing: " + i.src); });
  const bytes = assets.filter((a) => a !== "./").reduce((s, a) => s + (fs.existsSync(path.join(APP, a)) ? fs.statSync(path.join(APP, a)).size : 0), 0);
  info(`precache: ${assets.length} files, ${(bytes / 1048576).toFixed(2)} MB uncompressed`); if (bytes > 8 * 1048576) fail("precache over 8 MB");

  const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png" };
  const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split("?")[0]); if (p === "/") p = "/index.html"; const f = path.join(APP, p); if (!f.startsWith(APP) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r); });
  await new Promise((r) => srv.listen(8765, "127.0.0.1", r));
  const b = await launch(9351);
  try {
    await b.viewport(1280, 800, false);
    await b.goto("http://localhost:8765/?off=1#/home"); await b.evaluate(PROFILE("en", "light")); await b.reload(); await sleep(500);
    await b.evaluate(`navigator.serviceWorker.ready.then(() => 1)`); await sleep(1500);
    const ext = await b.evaluate(`performance.getEntriesByType("resource").map((r) => r.name).filter((n) => !n.startsWith(location.origin))`);
    ext.length ? fail("page loads from other websites: " + ext.slice(0, 3).join(", ")) : info("no requests to other websites");
    // load() resolves with the faces it loaded; an empty list means no face matched, i.e. the font is not served by the app
    const fonts = await b.evaluate(`Promise.all([document.fonts.load("16px 'IBM Plex Sans'", "Äöüß"), document.fonts.load("700 16px 'IBM Plex Sans Arabic'", "مرحبا"), document.fonts.load("16px 'Source Serif 4'", "Ä")]).then((r) => r.map((x) => x.length > 0 && x.every((f) => f.status === "loaded")))`);
    fonts.every(Boolean) ? info("fonts load from the app") : fail("fonts did not load: " + JSON.stringify(fonts));
    const st = await b.evaluate(`(async () => { const k = await caches.keys(); const c = k.length ? await caches.open(k[0]) : null; const n = c ? (await c.keys()).length : 0; return { ctl: !!navigator.serviceWorker.controller, cache: k, n }; })()`);
    if (!st.cache.length) fail("service worker created no cache"); else info(`service worker cache ${st.cache[0]}: ${st.n} entries`);
    await b.send("Network.enable"); await b.send("Network.emulateNetworkConditions", { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
    for (const route of ["#/home", "#/goethe/B2", "#/testdaf", "#/practice"]) {
      await b.send("Page.navigate", { url: "http://localhost:8765/" + route }); await sleep(900);
      const t = await b.evaluate(`({ text: (document.querySelector("#view") || document.body).innerText.length, scripts: !!window.LT_APP, goethe: !!window.LT_GOETHE })`);
      t.scripts && t.text > 100 ? info(`offline ${route}: renders`) : fail(`offline ${route} did not render (${JSON.stringify(t)})`);
    }
    await b.send("Network.emulateNetworkConditions", { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
  } finally { b.close(); srv.close(); }
}

(async () => {
  try {
    if (!only("--offline-only")) await layoutAndA11y();
    if (!only("--a11y-only")) await offline();
  } catch (e) { fail("exception: " + e.stack); }
  console.log(failures ? `\n${failures} finding(s)` : "\nall checks passed");
  process.exit(failures ? 1 : 0);
})();
