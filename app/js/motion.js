/* Lesan – motion layer. Ink on paper: pages slide like a turned page, touches spread ink, the highlighter glides
   between tabs, right answers scatter ink and fly their XP to the counter, numbers count up.
   Everything here is decoration on top of app.js: if it fails or the device asks for reduced motion, the app works the same. */
(function () {
  "use strict";
  const L = window.LT_APP; if (!L) return;
  const mq = window.matchMedia ? matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  const calm = () => mq.matches;
  const fine = window.matchMedia && matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const view = $("#view"); if (!view) return;
  const rtl = () => document.documentElement.dir === "rtl";
  const ORDER = ["home", "learn", "practice", "library", "glossary", "testdaf", "progress", "settings"];
  const routeName = (h) => (h || "").replace(/^#\/?/, "").split("/")[0] || "home";

  /* ---------------------------------------------------------------- page turns and cascades */
  let lastHash = location.hash, lastIdx = ORDER.indexOf(routeName(lastHash));
  const CASCADE = ".stack > *, .grid > *, .path > *, .journey > *, .opts > *, .kpis > *, .row.wrap > .tile, .art-btns > *";
  function pageIn() {
    const name = routeName(location.hash), idx = ORDER.indexOf(name);
    let dir = idx >= 0 && lastIdx >= 0 && idx !== lastIdx ? (idx > lastIdx ? 1 : -1) : 0;
    if (rtl()) dir = -dir;
    if (idx >= 0) lastIdx = idx;
    view.style.setProperty("--turn", dir * 28 + "px");
    view.classList.remove("turn"); void view.offsetWidth; view.classList.add("turn");
    // stagger the first screenful; anything further down is revealed as it scrolls into view
    let i = 0;
    $$(CASCADE, view).forEach((el) => {
      if (el.closest(".sheet, .modal, .pop") || el.offsetParent === null) return;
      const top = el.getBoundingClientRect().top;
      if (top < innerHeight * 1.05 && i < 16) { el.style.setProperty("--i", i++); el.classList.add("cascade"); }
      else if (io && top >= innerHeight * 1.05) { el.classList.add("reveal"); io.observe(el); }
    });
    countUp(); fillBars(); drawLogo();
  }
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("revealed"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -6% 0px" }) : null;

  /* numbers tally up: XP, scores, goal ring */
  function countUp() {
    $$(".kpi b, .goal-ring > div, .lvl-head .row b, .result-hero + .kpis b", view).forEach((el) => {
      const tn = [...el.childNodes].find((n) => n.nodeType === 3 && /^\s*\+?\d{1,6}(\/\d{1,6})?\s*$/.test(n.nodeValue));
      if (!tn) return;
      const raw = tn.nodeValue, m = raw.match(/(\+?)(\d+)(\/\d+)?/), end = +m[2]; if (end < 2) return;
      const t0 = performance.now(), dur = Math.min(1100, 450 + end * 2);
      const tick = (t) => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); tn.nodeValue = raw.replace(m[0], m[1] + Math.round(end * e) + (m[3] || "")); if (k < 1) requestAnimationFrame(tick); };
      tn.nodeValue = raw.replace(m[0], m[1] + "0" + (m[3] || "")); requestAnimationFrame(tick);
    });
  }
  /* progress bars draw themselves from empty */
  function fillBars() {
    $$(".progress > span", view).forEach((s) => {
      if (s.closest(".act-top")) return;
      const w = s.style.width; if (!w) return;
      s.style.transition = "none"; s.style.width = "0"; void s.offsetWidth;
      s.style.transition = ""; requestAnimationFrame(() => { s.style.width = w; });
    });
  }
  /* the logo writes itself on the welcome screen */
  function drawLogo() { $$(".onb-logo .lesan-mark", view).forEach((m) => m.classList.add("write")); }

  // animate the first real render (the app boots after this script runs) and every later change of page
  let first = true;
  new MutationObserver(() => {
    if (calm()) { lastHash = location.hash; first = false; return; }
    if ((first && view.children.length) || location.hash !== lastHash) { first = false; lastHash = location.hash; pageIn(); moveInk(); }
  }).observe(view, { childList: true });
  addEventListener("hashchange", () => setTimeout(moveInk, 0));

  /* ---------------------------------------------------------------- the highlighter glides between tabs */
  const lastInk = {};
  function moveInk() {
    ["#nav", "#bottomNav"].forEach((sel) => {
      const nav = $(sel); if (!nav) return;
      const a = $("a.active", nav); let ink = $(".nav-ink", nav);
      if (!a) { if (ink) ink.style.opacity = "0"; return; }
      if (!ink) { ink = document.createElement("span"); ink.className = "nav-ink"; ink.setAttribute("aria-hidden", "true"); nav.appendChild(ink); if (lastInk[sel]) Object.assign(ink.style, lastInk[sel]); }
      const nr = nav.getBoundingClientRect(), r = a.getBoundingClientRect();
      // on the phone bar a pill around icon and label, not the whole cell
      const w = sel === "#bottomNav" ? Math.min(r.width - 12, 76) : r.width, x = r.left - nr.left + (r.width - w) / 2;
      const pos = { opacity: "1", width: w + "px", height: r.height + "px", transform: `translate(${x}px, ${r.top - nr.top}px)` };
      if (calm()) ink.style.transition = "none";
      void ink.offsetWidth; // commit the old position first so the move transitions (no rAF: hidden tabs pause frames)
      Object.assign(ink.style, pos); if (r.width) lastInk[sel] = pos;
    });
  }
  // renderChrome rebuilds the nav on every route: re-add the highlighter where it was, then slide it
  ["#nav", "#bottomNav"].forEach((sel) => { const n = $(sel); n && new MutationObserver(() => { if (!$(".nav-ink", n)) moveInk(); }).observe(n, { childList: true }); });
  addEventListener("resize", () => { ["#nav", "#bottomNav"].forEach((s) => { const i = $(s + " .nav-ink"); if (i) i.style.transition = "none"; }); moveInk(); requestAnimationFrame(() => $$(".nav-ink").forEach((i) => (i.style.transition = ""))); });
  setTimeout(moveInk, 60);

  /* ---------------------------------------------------------------- touch: ink spreads from the finger */
  const INKABLE = ".btn, .opt, .tile, .step, .choice, .art-btn, .token, .lvl-tab, .icon-btn, .tool-btn, .seg button, .bottom-nav a, .nav a";
  document.addEventListener("pointerdown", (e) => {
    if (calm() || e.button > 0) return;
    const el = e.target.closest(INKABLE); if (!el || el.disabled) return;
    const r = el.getBoundingClientRect(), d = Math.hypot(Math.max(e.clientX - r.left, r.right - e.clientX), Math.max(e.clientY - r.top, r.bottom - e.clientY)) * 2;
    const ink = document.createElement("span"); ink.className = "ink"; ink.setAttribute("aria-hidden", "true");
    ink.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    el.classList.add("inked"); el.appendChild(ink);
    setTimeout(() => { ink.remove(); if (!el.querySelector(".ink")) el.classList.remove("inked"); }, 650);
  }, { passive: true });

  /* ---------------------------------------------------------------- desktop: cards lean toward the pointer */
  if (fine) {
    const TILT = ".tile, .lvl-node, .next-card, .learn-card";
    let cur = null;
    document.addEventListener("pointermove", (e) => {
      if (calm()) return;
      const el = e.target.closest(TILT);
      if (cur && cur !== el) { cur.style.removeProperty("--rx"); cur.style.removeProperty("--ry"); cur.classList.remove("tilting"); }
      cur = el; if (!el) return;
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      const k = el.classList.contains("learn-card") || el.classList.contains("next-card") ? 3 : 6;
      el.classList.add("tilting");
      el.style.setProperty("--rx", ((0.5 - y) * k).toFixed(2) + "deg"); el.style.setProperty("--ry", ((x - 0.5) * k).toFixed(2) + "deg");
      el.style.setProperty("--mx", (x * 100).toFixed(1) + "%"); el.style.setProperty("--my", (y * 100).toFixed(1) + "%");
    }, { passive: true });
    // the pointer left the window or the card was re-rendered: let the card settle again
    const settle = () => { if (cur) { cur.style.removeProperty("--rx"); cur.style.removeProperty("--ry"); cur.classList.remove("tilting"); cur = null; } };
    document.addEventListener("pointerleave", settle); window.addEventListener("blur", settle); window.addEventListener("hashchange", settle);
    document.documentElement.addEventListener("mouseleave", settle);
    // the exercise-book cover: its squared paper drifts with the pointer
    document.addEventListener("pointermove", (e) => {
      const h = e.target.closest && e.target.closest(".hero, .lvl-head, .td-hero"); if (!h || calm()) return;
      const r = h.getBoundingClientRect();
      h.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5) * 14 + "px"); h.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5) * 14 + "px");
    }, { passive: true });
  }

  /* ---------------------------------------------------------------- answers */
  const COLS = ["#2340C8", "#FFE15A", "#12805E", "#172038", "#FFE15A"];
  function burst(x, y, ok) {
    const box = document.createElement("div"); box.className = "burst"; box.setAttribute("aria-hidden", "true");
    box.style.left = x + "px"; box.style.top = y + "px";
    const n = ok ? 16 : 0;
    for (let i = 0; i < n; i++) {
      const p = document.createElement("i"), a = (Math.PI * 2 * i) / n + Math.random() * 0.5, d = 38 + Math.random() * 46;
      p.style.setProperty("--dx", Math.cos(a) * d + "px"); p.style.setProperty("--dy", Math.sin(a) * d + "px");
      p.style.background = COLS[i % COLS.length]; p.style.animationDelay = Math.random() * 60 + "ms";
      if (i % 3 === 0) p.classList.add("stroke");
      box.appendChild(p);
    }
    document.body.appendChild(box); setTimeout(() => box.remove(), 900);
  }
  function flyXP(from, n) {
    const pill = [...document.querySelectorAll(".act-top .stat-pill")].pop(); if (!pill) return;
    const a = from.getBoundingClientRect(), b = pill.getBoundingClientRect();
    const f = document.createElement("span"); f.className = "xp-fly"; f.textContent = "+" + n; f.setAttribute("aria-hidden", "true");
    f.style.left = a.left + a.width / 2 + "px"; f.style.top = a.top + a.height / 2 + "px";
    f.style.setProperty("--tx", b.left + b.width / 2 - (a.left + a.width / 2) + "px"); f.style.setProperty("--ty", b.top + b.height / 2 - (a.top + a.height / 2) + "px");
    document.body.appendChild(f);
    setTimeout(() => { f.remove(); pill.classList.remove("bump"); void pill.offsetWidth; pill.classList.add("bump"); }, 720);
  }
  document.addEventListener("lt:answer", (e) => {
    const ok = e.detail && e.detail.ok;
    try { if (navigator.vibrate && matchMedia("(pointer: coarse)").matches) navigator.vibrate(ok ? 12 : [18, 40, 18]); } catch (err) { }
    if (calm()) return;
    const el = $("#stepHost .opt.right, #stepHost .art-btn.right") || $("#stepHost #typeIn, #stepHost .slot-line, #stepHost .match-grid") || $("#actbar .badge-ico");
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (ok) { burst(r.left + r.width / 2, r.top + r.height / 2, true); if (e.detail.xp) flyXP(el, e.detail.xp); }
  });

  /* level-up and results: the medal lands with ink around it */
  document.addEventListener("lt:celebrate", () => {
    if (calm()) return; const m = $(".result-hero .medal"); if (!m) return;
    const r = m.getBoundingClientRect(); setTimeout(() => burst(r.left + r.width / 2, r.top + r.height / 2, true), 260);
  });

})();
