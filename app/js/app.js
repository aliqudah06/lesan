/* ==========================================================================
   LeseTheorie Deutsch v10 – application
   Vanilla JS, no build step. Works from file:// or the bundled server.py.
   ========================================================================== */
(function () {
  "use strict";
  const C = window.LT_CONTENT, X = window.LT_EXTRA, I18N = window.LT_I18N;
  const LEVELS = ["A0", "A1", "A2", "B1", "B2", "C1"];
  const RATING = { A0: [0, 300], A1: [300, 520], A2: [520, 740], B1: [740, 900], B2: [900, 1100], C1: [1100, 1400] };
  const START_RATING = { A0: 150, A1: 340, A2: 560, B1: 770, B2: 930, C1: 1120 };
  const SRS_DAYS = [0, 1, 3, 7, 14, 30];
  const PATH_HOOKS = []; // add-on modules insert milestone items into a level path: (lv, items) => items (js/checkpoints.js, js/roleplay.js)
  const WSET = { sc: 3, er: 2 }; // one writing set = 3 word-order items, 2 fix-the-mistake items, 1 short text
  const aOf = (x) => (Array.isArray(x) ? x : []);
  const MIN_WORDS = { A1: 15, A2: 25, B1: 40, B2: 50, C1: 60 };
  const SEEN_CAP = 5000; // exposure log size; pruned to 90 % when exceeded
  const GRAM_RUN = 8; // grammar drills per run

  /* ------------------------------------------------------------ utilities */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sample = (a, n) => shuffle(a).slice(0, n);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const dkey = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const today = () => dkey(new Date());
  const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return dkey(d); };
  const norm = (s) => String(s).toLowerCase().replace(/[„“”"'‚‘’.,!?;:()\[\]–—-]/g, " ").replace(/\s+/g, " ").trim();
  const normU = (s) => norm(s).replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");
  const wc = (s) => (String(s).trim().match(/\S+/g) || []).length;
  const lvIdx = (l) => LEVELS.indexOf(l);
  function lev(a, b) {
    const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, i) => i);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }

  /* ------------------------------------------------------------ icons */
  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    path: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>',
    chart: '<path d="M4 20V11M10 20V5M16 20v-6M21 20H3"/>',
    gear: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    play: '<path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/>',
    pause: '<path d="M7 4h3.5v16H7zM13.5 4H17v16h-3.5z" fill="currentColor"/>',
    sound: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
    chev: '<path d="m9 6 6 6-6 6"/>',
    back: '<path d="m15 6-6 6 6 6"/>',
    palette: '<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1.4" fill="currentColor"/><circle cx="12" cy="7.5" r="1.4" fill="currentColor"/><circle cx="16" cy="10" r="1.4" fill="currentColor"/><path d="M12 21a3 3 0 0 1 0-6h2"/>',
    lines: '<path d="M4 7h16M4 12h10M4 17h6"/><path d="M17 15l3 3-3 3"/>',
    translate: '<path d="M4 5h8M8 3v2M5.5 11c2.2-1.3 3.8-3.4 4.5-6M6 7.5c.9 1.9 2.6 3.6 4.6 4.5"/><path d="m13 21 4-9 4 9M14.4 18h5.2"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    replay: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    print: '<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3"/><path d="M7 14h10v7H7z"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h14v15H6a2 2 0 0 0-2 2z"/><path d="M4 20V5"/>',
  };
  const ic = (n, cls) => `<svg ${cls ? `class="${cls}" ` : ""}viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ""}</svg>`;

  /* ------------------------------------------------------------ profile */
  const KEY = "lt10_profile";
  const VERSION = String((window.LESAN_CONFIG || {}).version || "1.0");
  function defaults() {
    return {
      v: 10, createdAt: Date.now(), updatedAt: Date.now(), onboarded: false, name: "", ui: guessLang(), level: "A0", rating: START_RATING.A0,
      xp: 0, goal: 50, streak: 0, lastDay: null, days: {}, done: {}, skills: {}, ratingLog: [], mistakes: [], deck: {}, reads: [],
      writings: [], custom: [], asked: {}, seen: {}, hideHow: false,
      settings: { theme: "auto", read: 1, rate: 0.9, gender: false, clauses: false, trans: "auto", sound: true, preview: false },
    };
  }
  // Arabic when any preferred browser language is Arabic, otherwise English (German stays available in Settings)
  function guessLang() { const ls = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"]); return ls.some((l) => /^ar\b/i.test(l)) ? "ar" : "en"; }
  /* Every profile (localStorage, backup file, server) passes through fix(): types are coerced and
     values whitelisted, because many of them end up in HTML templates. */
  const S_ = (v, n) => (typeof v === "string" ? v.slice(0, n || 400) : "");
  const num = (v, f, min, max) => (v !== null && v !== "" && Number.isFinite(+v) ? clamp(+v, min, max) : f);
  const isObj = (o) => !!o && typeof o === "object" && !Array.isArray(o);
  function fix(p) {
    const d = defaults();
    p = isObj(p) ? p : {};
    const o = Object.assign(d, p);
    const st = isObj(p.settings) ? p.settings : {};
    o.settings = {
      theme: ["auto", "light", "dark"].includes(st.theme) ? st.theme : "auto", read: num(st.read, 1, 0.8, 1.6), rate: num(st.rate, 0.9, 0.5, 1.5),
      trans: ["auto", "always", "never"].includes(st.trans) ? st.trans : "auto", gender: !!st.gender, clauses: !!st.clauses, sound: st.sound !== false, preview: !!st.preview,
    };
    o.v = 10; o.onboarded = !!o.onboarded; o.hideHow = !!o.hideHow; o.name = S_(o.name, 30);
    o.ui = ["en", "ar", "de"].includes(o.ui) ? o.ui : "en";
    o.level = LEVELS.includes(o.level) ? o.level : "A0";
    o.xp = Math.round(num(o.xp, 0, 0, 1e9)); o.rating = Math.round(num(o.rating, START_RATING.A0, 0, 1400));
    o.goal = [20, 50, 100].includes(+o.goal) ? +o.goal : 50; o.streak = Math.round(num(o.streak, 0, 0, 1e5));
    o.updatedAt = num(o.updatedAt, Date.now(), 0, 1e15); o.createdAt = num(o.createdAt, Date.now(), 0, 1e15);
    o.lastDay = typeof o.lastDay === "string" && /^\d{4}-\d\d-\d\d$/.test(o.lastDay) ? o.lastDay : null;
    ["days", "done", "skills", "deck", "asked", "seen", "customModules", "testdaf"].forEach((k) => { if (!isObj(o[k])) o[k] = {}; });
    ["ratingLog", "mistakes", "reads", "writings", "custom"].forEach((k) => { if (!Array.isArray(o[k])) o[k] = []; });
    Object.keys(o.days).forEach((k) => { if (!/^\d{4}-\d\d-\d\d$/.test(k)) delete o.days[k]; else o.days[k] = Math.round(num(o.days[k], 0, 0, 1e6)); });
    Object.keys(o.done).forEach((k) => { const v = o.done[k]; if (!isObj(v) || k.length > 120 || k === "__proto__") { delete o.done[k]; return; } o.done[k] = { best: v.best == null ? null : Math.round(num(v.best, 0, 0, 100)), n: Math.round(num(v.n, 1, 0, 1e6)), date: S_(v.date, 10) }; });
    Object.keys(o.skills).forEach((k) => { const v = o.skills[k]; if (!X.skills[k] || !isObj(v)) delete o.skills[k]; else o.skills[k] = { t: Math.round(num(v.t, 0, 0, 1e7)), c: Math.round(num(v.c, 0, 0, 1e7)) }; });
    Object.keys(o.asked).forEach((k) => { if (!LEVELS.includes(k)) delete o.asked[k]; else o.asked[k] = !!o.asked[k]; });
    Object.keys(o.seen).forEach((k) => { const v = o.seen[k]; if (k === "__proto__" || k.length > 120 || !isObj(v)) { delete o.seen[k]; return; } o.seen[k] = { n: Math.round(num(v.n, 0, 0, 1e6)), last: num(v.last, 0, 0, 1e15) }; });
    pruneSeen(o);
    Object.keys(o.deck).forEach((k) => {
      const v = o.deck[k]; if (!isObj(v) || k.length > 80 || k === "__proto__") { delete o.deck[k]; return; }
      o.deck[k] = { box: Math.round(num(v.box, 0, 0, 5)), due: typeof v.due === "string" && /^\d{4}-\d\d-\d\d$/.test(v.due) ? v.due : today(), seen: Math.round(num(v.seen, 0, 0, 1e6)), ok: Math.round(num(v.ok, 0, 0, 1e6)),
        art: ["der", "die", "das"].includes(v.art) ? v.art : null, en: S_(v.en, 200), ar: S_(v.ar, 200), ex: S_(v.ex, 300), e: S_(v.e, 16), level: LEVELS.includes(v.level) ? v.level : "A1" };
    });
    o.ratingLog = o.ratingLog.filter((x) => isObj(x)).map((x) => ({ d: S_(x.d, 10), r: Math.round(num(x.r, 0, 0, 1400)) })).slice(-500);
    o.reads = o.reads.filter((x) => isObj(x)).map((x) => ({ id: S_(x.id, 80), wpm: Math.round(num(x.wpm, 0, 0, 2000)), date: S_(x.date, 10), pct: Math.round(num(x.pct, 0, 0, 100)) })).slice(-500);
    o.writings = o.writings.filter((x) => isObj(x)).map((x) => ({ date: S_(x.date, 10), title: S_(x.title, 160), text: S_(x.text, 4000), words: Math.round(num(x.words, 0, 0, 1e5)) })).slice(-200);
    o.mistakes = o.mistakes.filter((m) => isObj(m) && Array.isArray(m.opts) && m.opts.length >= 2 && m.opts.every((x) => typeof x === "string") && Number.isInteger(m.ans) && m.ans >= 0 && m.ans < m.opts.length)
      .map((m) => ({ key: S_(m.key, 200), title: S_(m.title, 200), ask: S_(m.ask, 600), de: S_(m.de, 800), show: S_(m.show, 300), tr: S_(m.tr, 600), opts: m.opts.map((x) => S_(x, 400)), ans: m.ans, optDe: !!m.optDe, why: S_(m.why, 800), whyDe: !!m.whyDe, date: S_(m.date, 10), audio: S_(m.audio, 800) })).slice(-60);
    o.custom = o.custom.map(sanitizePassage).filter(Boolean).slice(-200);
    // an imported file may carry any number of keys: keep the newest few thousand so the app stays fast
    [["days", 800], ["done", 3000], ["deck", 5000]].forEach(([k, n]) => { const ks = Object.keys(o[k]); if (k === "days") ks.sort(); ks.slice(0, Math.max(0, ks.length - n)).forEach((x) => { delete o[k][x]; }); });
    if (isObj(o.customModules) && Object.keys(o.customModules).length) o.customModules = sanitizeModules(o.customModules).mods;
    return o;
  }
  /* one validator for imported / restored / pasted reading texts */
  function sanitizePassage(p) {
    if (!isObj(p)) return null;
    const paragraphs = Array.isArray(p.paragraphs) ? p.paragraphs.filter((x) => typeof x === "string" && x.trim()).map((x) => x.slice(0, 6000)).slice(0, 40) : [];
    if (!paragraphs.length || !S_(p.title, 200).trim() || /^Absatz \d+:/.test(paragraphs[0])) return null;
    const vocab = {};
    if (isObj(p.vocab)) Object.entries(p.vocab).slice(0, 80).forEach(([k, v]) => { if (k && k.length <= 60 && isObj(v)) vocab[k] = { pos: S_(v.pos, 60), en: S_(v.en, 200), ar: S_(v.ar, 200), ex: S_(v.ex, 300), auto: !!v.auto }; });
    const SK = window.LT_EXTRA.skills;
    const questions = (Array.isArray(p.questions) ? p.questions : []).filter((q) => isObj(q) && typeof q.stem === "string" && Array.isArray(q.options) && q.options.length >= 2 && q.options.length <= 6 && q.options.every((o) => typeof o === "string") && Number.isInteger(q.correct) && q.correct >= 0 && q.correct < q.options.length)
      .slice(0, 20).map((q, i) => ({ id: S_(q.id, 80) || "q" + i, skill: SK[q.skill] ? q.skill : "Detailverständnis", stem: S_(q.stem, 600), stemEn: S_(q.stemEn, 600), stemAr: S_(q.stemAr, 600), options: q.options.map((o) => S_(o, 400)), correct: q.correct, evidence: S_(q.evidence, 800),
        distractors: Array.isArray(q.distractors) ? q.distractors.filter((x) => typeof x === "string").map((x) => S_(x, 300)).slice(0, 5) : [], optLang: ["en", "ar"].includes(q.optLang) ? q.optLang : undefined, auto: !!q.auto }));
    const level = LEVELS.slice(1).includes(p.level) ? p.level : "B1";
    const lexile = Math.round(num(p.lexile, START_RATING[level], 0, 1400));
    const est = isObj(p.estimate) ? { level: LEVELS.includes(p.estimate.level) ? p.estimate.level : level, lexile: Math.round(num(p.estimate.lexile, lexile, 0, 1400)) } : undefined;
    const id = S_(p.id, 80).replace(/[^\w-]/g, "") || "c_" + Date.now().toString(36);
    return { id, title: S_(p.title, 200).trim(), level, lexile, topic: S_(p.topic, 80), paragraphs, vocab, questions, custom: true, wordCount: wc(paragraphs.join(" ")), estimate: est };
  }
  function load() { try { const r = localStorage.getItem(KEY); if (r) return fix(JSON.parse(r)); } catch (e) { } return defaults(); }
  let P = load();
  let saveT = null, quotaWarned = false;
  function save() {
    P.updatedAt = Date.now();
    if (P.ratingLog.length > 500) P.ratingLog = P.ratingLog.slice(-500);
    if (P.reads.length > 500) P.reads = P.reads.slice(-500);
    if (P.writings.length > 200) P.writings = P.writings.slice(-200);
    try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { if (!quotaWarned) { quotaWarned = true; setTimeout(() => toast(t("save_failed")), 0); } }
    clearTimeout(saveT); saveT = setTimeout(syncUp, 900);
  }
  const SERVER = /^https?:$/.test(location.protocol) && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  let SERVER_OK = false, syncFails = 0;
  function syncUp(keepalive) {
    if (!SERVER || !SERVER_OK) return;
    fetch("api/profile", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(P), keepalive: !!keepalive })
      .then((r) => { if (!r.ok) throw new Error(r.status); syncFails = 0; })
      .catch(() => { if (!keepalive && ++syncFails <= 3) { clearTimeout(saveT); saveT = setTimeout(syncUp, 2000 * syncFails); } });
  }
  window.addEventListener("pagehide", () => { if (saveT) { clearTimeout(saveT); saveT = null; syncUp(true); } });
  // Another tab saved: take its newer profile, otherwise this tab's next save would overwrite it with a stale copy.
  // shortcut: latest save wins (no field-level merge); fine for one learner, upgrade if two devices write at once.
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY || !e.newValue) return;
    let d; try { d = JSON.parse(e.newValue); } catch (err) { return; }
    if (!isObj(d) || !(+d.updatedAt > P.updatedAt)) return;
    P = fix(d); applyPrefs(); buildCatalog();
    if (!["run", "read", "exam"].includes(CUR) && !EXT.busy(CUR)) route();
  });
  async function syncDown() {
    if (!SERVER) return;
    try {
      const st = await fetch("api/status", { cache: "no-store" }); if (!st.ok) return;
      const sj = await st.json(); if (!sj || sj.status !== "online") return;
      SERVER_OK = true;
      const r = await fetch("api/profile", { cache: "no-store" }); if (!r.ok) return;
      const d = await r.json();
      if (!isObj(d) || d.v !== 10) { syncUp(); return; }
      if (+d.updatedAt > P.updatedAt) {
        P = fix(d); try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { }
        applyPrefs(); buildCatalog();
        if (!["run", "read", "exam"].includes(CUR) && !EXT.busy(CUR)) route();
      } else if (P.updatedAt > +d.updatedAt && P.onboarded) syncUp();
    } catch (e) { }
  }

  /* ------------------------------------------------------------ i18n */
  let PLURAL = null, PLURAL_LANG = "";
  function t(k, p) {
    const D = I18N[P.ui] || {}, E = I18N.en;
    if (p && typeof p.n === "number") {
      try { if (PLURAL_LANG !== P.ui) { PLURAL = new Intl.PluralRules(P.ui); PLURAL_LANG = P.ui; } const kk = k + "_" + PLURAL.select(p.n); if (D[kk] != null) k = kk; else if (P.ui !== "ar" && E[kk] != null && !D[k]) k = kk; } catch (e) { }
    }
    let s = D[k] != null ? D[k] : (E[k] != null ? E[k] : k);
    if (p) s = s.replace(/\{(\w+)\}/g, (m, n) => (p[n] != null ? esc(p[n]) : m));
    return s;
  }
  const loc = (o) => (o ? (o[P.ui] != null ? o[P.ui] : o.en) : "");
  const glossLang = () => (P.ui === "ar" ? "ar" : "en");
  function stemTr(q, key) {
    if (P.ui === "ar") return (X.arStems[key || q.id]) || q.stemAr || q.stemEn || "";
    return q.stemEn || "";
  }
  function glossOf(w, word) {
    if (P.ui === "ar") return w.ar || X.arWords[word || w.de || w.word] || w.en;
    return w.en;
  }
  const levelName = (l) => loc(X.levels[l].name);
  const skillName = (s) => (X.skills[s] ? loc(X.skills[s]) : s);
  function showTrans() { const s = P.settings.trans; return s === "always" || (s === "auto" && lvIdx(P.level) <= 2); }

  function applyPrefs() {
    const h = document.documentElement;
    h.lang = P.ui; h.dir = P.ui === "ar" ? "rtl" : "ltr";
    if (P.settings.theme === "auto") h.removeAttribute("data-theme"); else h.setAttribute("data-theme", P.settings.theme);
    h.style.setProperty("--read-size", (1.18 * P.settings.read).toFixed(2) + "rem");
  }

  /* ------------------------------------------------------------ catalog */
  let PASSAGES = [];
  /* merged built-in + user-imported exercise modules (Settings → Import custom exercises) */
  const M = { words: {}, grammar: {}, listening: {}, writing: {} };
  function buildModules() {
    const cm = (P && P.customModules) || {};
    const arr = (x) => (Array.isArray(x) ? x : []);
    LEVELS.slice(1).forEach((lv) => {
      M.words[lv] = arr(C.words[lv]).concat(arr((cm.words || {})[lv]));
      M.listening[lv] = arr(C.listening[lv]).concat(arr((cm.listening || {})[lv]));
      const g = C.grammar[lv] || {}, cg = (cm.grammar || {})[lv] || {};
      const cd = arr(g.caseDrills).concat(arr(cg.caseDrills)), vd = arr(g.verbDrills).concat(arr(cg.verbDrills));
      M.grammar[lv] = cd.length || vd.length ? { ruleTitle: g.ruleTitle || cg.ruleTitle || lv + " Grammatik", ruleSummary: g.ruleSummary || cg.ruleSummary || "", caseDrills: cd, verbDrills: vd } : null;
      const w = C.writing[lv] || {}, cw = (cm.writing || {})[lv] || {};
      const sc = arr(w.scrambles).concat(arr(cw.scrambles)), er = arr(w.errors).concat(arr(cw.errors)), pr = arr(w.prompts).concat(arr(cw.prompts));
      M.writing[lv] = sc.length || er.length || pr.length ? { scrambles: sc, errors: er, prompts: pr } : null;
    });
  }
  function buildCatalog() {
    buildModules(); buildWords();
    PASSAGES = [...C.passages, ...X.passages, ...(P.custom || [])].filter((p) => p && Array.isArray(p.paragraphs) && LEVELS.includes(p.level));
    PASSAGES.sort((a, b) => (a.lexile || 0) - (b.lexile || 0));
  }
  const passage = (id) => PASSAGES.find((p) => p.id === id);

  const GENDER = Object.assign({}, C.genders);
  const WORDS = [], WORD_BY_KEY = new Map(); // WORD_BY_KEY: first word per key, so lookups are not a scan of the whole list
  const addWord = (x) => { WORDS.push(x); if (!WORD_BY_KEY.has(x.key)) WORD_BY_KEY.set(x.key, x); };
  function buildWords() {
    WORDS.length = 0; WORD_BY_KEY.clear();
    LEVELS.slice(1).forEach((lv) => (M.words[lv] || []).forEach((w) => {
      if (!w || !w.word) return;
      addWord({ key: w.word, de: w.word, art: w.art, en: w.en, ar: X.arWords[w.word], ex: w.ex, level: lv });
      GENDER[w.word] = GENDER[w.word] || { der: "m", die: "f", das: "n" }[w.art];
    }));
    THEMES.forEach((th) => th.list.forEach((w) => {
      const old = WORD_BY_KEY.get(w.word);
      if (old) { if (lvIdx(th.lv) < lvIdx(old.level)) old.level = th.lv; if (!old.ar) old.ar = w.ar; return; }
      addWord({ key: w.word, de: w.word, art: w.art, en: w.en, ar: w.ar, ex: w.ex, level: th.lv });
      if (w.art) GENDER[w.word] = GENDER[w.word] || { der: "m", die: "f", das: "n" }[w.art];
    }));
    X.basics.forEach((b) => b.items.forEach((it) => {
      if (it.art) {
        const word = it.de.replace(/^(der|die|das) /, "");
        addWord({ key: word, de: word, art: it.art, en: it.en, ar: it.ar, ex: "", level: "A0", e: it.e });
        GENDER[word] = GENDER[word] || { der: "m", die: "f", das: "n" }[it.art];
      }
    }));
    X.passages.forEach((p) => Object.entries(p.vocab).forEach(([k, v]) => {
      const m = /\((m|f|n)\)/.exec(v.pos || ""); if (m && !GENDER[k]) GENDER[k] = m[1];
    }));
    // Wiktionary genders (open-data.js) for nouns the hand-made content does not cover
    ((window.LT_OPEN || {}).n || []).forEach(([w, art]) => { if (!GENDER[w]) GENDER[w] = { der: "m", die: "f", das: "n" }[art]; });
  }
  const ART_OF = { m: "der", f: "die", n: "das" };
  /* themed vocabulary (js/vocab-themes.js). Row: [word with article, plural ("pl" = plural-only), en, ar, example] */
  const THEMES = (window.LT_THEMES || []).map((th) => ({ ...th, list: th.words.map(([d, pl, en, ar, ex]) => {
    const m = /^(der|die|das) (.+)$/.exec(d);
    return { word: m ? m[2] : d, art: m && pl !== "pl" ? m[1] : "", plOnly: pl === "pl", pl: pl && pl !== "pl" ? pl : "", en, ar, ex };
  }) }));
  const wLabel = (w) => (w.plOnly ? "die " + w.word : (["der", "die", "das"].includes(w.art) ? w.art + " " : "") + w.word);

  /* learning path per level */
  function buildPath(lv) {
    if (lv === "A0") {
      const out = [];
      X.basics.forEach((b, i) => {
        out.push({ id: "b:" + b.id, kind: "basics", icon: b.e, title: loc(b.title), sub: t("k_basics") + " · " + b.items.length + " " + t("items"), mins: 5 });
        if (i % 3 === 2) out.push(drillItem("A0", "match", (i - 2) / 3));
      });
      return out;
    }
    const Q = {
      read: PASSAGES.filter((p) => p.level === lv && p.questions && p.questions.length).map((p) => ({ id: "r:" + p.id, kind: "read", icon: "📖", title: p.title, de: true, sub: t("k_read") + " · " + p.questions.length + " " + t("questions"), mins: Math.max(4, Math.round((p.wordCount || 150) / 50) + p.questions.length) })),
      words: chunkEven(M.words[lv] || [], 6).map((c, i) => ({ id: `v:${lv}:${i}`, kind: "words", icon: "🗂️", title: t("word_set", { n: i + 1 }), sub: c.slice(0, 3).map((w) => (w.art ? w.art + " " : "") + w.word).join(" · "), subDe: true, mins: 4 })),
      listen: (M.listening[lv] || []).map((h) => ({ id: "h:" + h.id, kind: "listen", icon: "🎧", title: h.title, de: true, sub: t("k_listen"), mins: 4 })),
      grammar: M.grammar[lv] ? [{ id: "g:" + lv, kind: "grammar", icon: "🧠", title: M.grammar[lv].ruleTitle.replace(/^[A-C][12] Kern-Grammatik:\s*/, ""), de: true, sub: t("k_grammar") + " · " + (M.grammar[lv].caseDrills.length + M.grammar[lv].verbDrills.length) + " " + t("questions"), mins: 6 }] : [],
      write: M.writing[lv] ? Array.from({ length: writeSets(lv) }, (_, k) => ({ id: k ? `w:${lv}:${k}` : "w:" + lv, kind: "write", icon: "✍️", title: t("write_title", { lv }) + (k ? " · " + (k + 1) : ""), sub: t("k_write"), mins: 8 })) : [],
      gtopic: (window.LT_GTOPICS || []).filter((g) => g.lv === lv).map((g) => ({ id: "gt:" + g.id, kind: "grammar", icon: "🧩", title: g.title, de: true, sub: t("k_grammar") + " · " + g.drills.length + " " + t("questions"), mins: 4 })),
      theme: THEMES.filter((th) => th.lv === lv).flatMap((th) => chunkEven(th.list, 7).map((c, i, all) => ({ id: `tw:${th.id}:${i}`, kind: "words", icon: th.icon, title: loc(th.title) + (all.length > 1 ? " " + (i + 1) : ""), sub: c.slice(0, 3).map(wLabel).join(" · "), subDe: true, mins: 4 }))),
      drill: [["match", 0], ["trans", 0], ["plural", 0], ["verbs", 0], ["match", 1], ["trans", 1], ["plural", 1], ["verbs", 1], ["trans", 2]].map(([ty, n]) => drillItem(lv, ty, n)),
      speak: lvIdx(lv) <= 3 ? [{ id: "s:" + lv, kind: "speak", icon: "🎙️", title: t("speak_title", { lv }), sub: t("k_speak"), mins: 4 }] : [],
    };
    const pattern = ["read", "theme", "gtopic", "words", "theme", "drill", "gtopic", "theme", "listen", "grammar", "theme", "gtopic", "read", "theme", "drill", "speak", "gtopic", "theme", "write", "listen", "words", "theme", "drill", "gtopic", "read", "theme"];
    const out = [];
    while (Object.values(Q).some((q) => q.length)) pattern.forEach((k) => { if (Q[k].length) out.push(Q[k].shift()); });
    return PATH_HOOKS.reduce((p, f) => { try { return f(lv, p) || p; } catch (e) { return p; } }, out);
  }
  const DRILLS = { match: ["🔗", "p_match", "p_match_d", 3], trans: ["✍️", "p_trans", "p_trans_d", 6], plural: ["👥", "p_plural", "p_plural_d", 5], verbs: ["🔤", "p_verbs", "p_verbs_d", 6] };
  let DRILL_N = 0;
  const DRILL_ID = (lv, ty) => "d:" + lv + ":" + ty + ":" + DRILL_N;
  function drillItem(lv, ty, n) { const d = DRILLS[ty]; return { id: "d:" + lv + ":" + ty + ":" + n, kind: "drill", icon: d[0], title: t(d[1]) + " " + (n + 1), sub: t(d[2]), mins: d[3] }; }
  function chunk(a, n) { const out = []; for (let i = 0; i < a.length; i += n) out.push(a.slice(i, i + n)); return out; }
  function chunkEven(a, max) { if (!a.length) return []; return chunk(a, Math.ceil(a.length / Math.ceil(a.length / max))); }
  const isDone = (id) => !!P.done[id];
  const EXTRA = /^(tw|gt|rp):|^h:hx_|^w:[A-C]\d:|^r:r1_/; // themed word sets, grammar topics, role-plays, extra listening tracks (hx_), later writing sets and the extra reading texts (r1_): extra practice, left out of level-up and exam-gate counts (checkpoint tests "ck:" do count)
  function levelStats(lv, core) { const p = buildPath(lv).filter((s) => !core || !EXTRA.test(s.id)); const d = p.filter((s) => isDone(s.id)).length; return { total: p.length, done: d, pct: p.length ? d / p.length : 0 }; }
  /* "Report a problem": content only (where, key, text, options, expected answer, app version, UI language, level).
     Never the learner's name or progress. Opens the configured form, otherwise shows the text to copy. */
  function reportProblem(ctx) {
    const lines = [["Lesan", VERSION], ["UI", P.ui], ["Level", P.level], ["Where", ctx.where], ["Key", ctx.key], ["Type", ctx.type],
      ["Task", ctx.task], ["Text", ctx.text], ["Options", ctx.options], ["Expected answer", ctx.answer]].filter(([, v]) => v).map(([k, v]) => k + ": " + String(v).slice(0, 400));
    const text = lines.join("\n"), url = String((window.LESAN_CONFIG || {}).reportUrl || "");
    const body = `<h2>⚑ ${t("report")}</h2><p class="small muted">${t("report_d")}</p>
      <textarea id="reportText" lang="en" dir="ltr" rows="8" style="width:100%;font-size:.85rem">${esc(text)}</textarea>
      <label class="stack-sm" style="display:block;margin-top:8px"><span class="small bold">${t("report_what")}</span><textarea id="reportNote" rows="3" style="width:100%"></textarea></label>
      <p class="xs muted">${t("report_privacy")}</p>
      <div class="row wrap" style="margin-top:10px">${/^(https:\/\/|mailto:)/.test(url) ? `<button class="btn btn-primary" data-act="reportSend">${t("report_send")}</button>` : `<button class="btn btn-primary" data-act="reportCopy">${t("report_copy")}</button>`}
      <button class="btn btn-ghost" data-act="closeModal">${t("close")}</button></div>`;
    modal(body);
  }
  function reportFull() { const ta = $("#reportText"); if (!ta) return null; const n = ($("#reportNote") || {}).value || ""; return ta.value + (n.trim() ? "\nNote: " + n.trim().slice(0, 600) : ""); }
  /* Exam gate: practice for level X opens when the learner is at X or above, or at the level below with at least
     half of its lessons done. "Try anyway" (a seen-key) opens it early. */
  function examGate(target) {
    if (P.settings.preview) return { open: true, preview: true }; // teacher preview: every exam section is open
    const i = lvIdx(target), me = lvIdx(P.level), prev = LEVELS[i - 1];
    if (me >= i) return { open: true };
    const s = levelStats(prev, true), need = Math.ceil(s.total / 2);
    const early = me === i - 1 && s.done >= need;
    const bypass = !!P.done["gate:" + target]; // P.done is never pruned (P.seen is)
    return { open: early || bypass, earned: early, bypass, prev, done: s.done, need, total: s.total };
  }
  function gateHTML(target, examName, back) {
    const g = examGate(target), pct = g.need ? Math.min(100, Math.round((g.done / g.need) * 100)) : 0;
    return `<div class="stack" style="max-width:640px">${back || ""}<div class="card pad stack center">
      <div style="font-size:2.6rem" aria-hidden="true">🔒</div>
      <h1 class="page-title">${esc(examName)} · ${target}</h1>
      <p>${t("gate_why", { lv: target, prev: g.prev })}</p>
      <div class="progress" aria-label="${esc(t("gate_progress", { n: g.done, m: g.need, prev: g.prev }))}"><span style="width:${pct}%"></span></div>
      <p class="small muted">${t("gate_progress", { n: g.done, m: g.need, prev: g.prev })}</p>
      <div class="row wrap" style="justify-content:center"><a class="btn btn-primary" href="#/learn/${g.prev}">${t("gate_continue", { prev: g.prev })}</a><button class="btn btn-line" data-act="placement">🧭 ${t("p_test")}</button></div>
      <details class="small"><summary class="muted">${t("gate_try")}</summary><p style="margin:8px 0">${t("gate_warn", { lv: target })}</p><button class="btn btn-soft btn-sm" data-act="gateBypass" data-v="${target}">${t("gate_try_btn")}</button></details>
    </div></div>`;
  }
  function nextItem() {
    for (let i = lvIdx(P.level); i < LEVELS.length; i++) {
      const n = buildPath(LEVELS[i]).find((s) => !isDone(s.id));
      if (n) return Object.assign({ lv: LEVELS[i] }, n);
    }
    return null;
  }
  function findItem(id) { for (const lv of LEVELS) { const s = buildPath(lv).find((x) => x.id === id); if (s) return Object.assign({ lv }, s); } return null; }

  /* ------------------------------------------------------------ progress, xp, srs */
  function computedStreak() { return P.lastDay === today() || P.lastDay === addDays(-1) ? P.streak : 0; }
  function addXP(n) {
    if (!n) return;
    P.xp += n; P.days[today()] = (P.days[today()] || 0) + n;
    if (P.lastDay !== today()) { P.streak = P.lastDay === addDays(-1) ? P.streak + 1 : 1; P.lastDay = today(); }
  }
  function srs(key, correct, info) {
    const d = P.deck[key] || Object.assign({ box: 0, due: today(), seen: 0, ok: 0 }, info || {});
    if (info) Object.assign(d, info);
    d.seen++; if (correct) d.ok++;
    d.box = correct ? Math.min(5, d.box + 1) : 1;
    d.due = addDays(SRS_DAYS[d.box]);
    P.deck[key] = d;
  }
  function addToDeck(key, info) { if (!P.deck[key]) P.deck[key] = Object.assign({ box: 0, due: today(), seen: 0, ok: 0 }, info); }
  const dueWords = () => Object.entries(P.deck).filter(([, d]) => d.due <= today()).map(([k, d]) => Object.assign({ key: k }, d));
  /* ---- exposure log (Phase 0): remembers what the learner has seen, so pools rotate.
     Key scheme: "w:<word>" words · "g:<lv>:<hash>" grammar · "s:<de>" speaking · "o:<tokens>" word order ·
     "e:<set>:<i>" exam items · "r:<passage>:<q>" reading questions · "basic:<de>" A0 items · "<mistake key>" mistakes */
  const seenOf = (k) => (Object.prototype.hasOwnProperty.call(P.seen, k) ? P.seen[k] : { n: 0, last: 0 });
  function markSeen(key) {
    if (!key || key === "__proto__") return;
    const s = seenOf(key);
    P.seen[key] = { n: s.n + 1, last: Date.now() };
    pruneSeen(P);
  }
  function pruneSeen(obj) {
    const ks = Object.keys(obj.seen);
    if (ks.length <= SEEN_CAP) return;
    ks.sort((a, b) => obj.seen[a].last - obj.seen[b].last).slice(0, ks.length - Math.round(SEEN_CAP * 0.9)).forEach((k) => delete obj.seen[k]);
  }
  /* the key a finished step is recorded under */
  function seenKeyOf(s) {
    if (s.seenKey) return s.seenKey;
    if (s.key) return s.key;
    if (s.srsKey) return "w:" + s.srsKey;
    if (s.type === "order" && s.target) return "o:" + s.target.join(" ").slice(0, 100);
    return null;
  }
  const gramHash = (s) => { let h = 5381; for (const c of String(s)) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0; return h.toString(36); };
  /* all items, least recently seen first (never seen = first), random among ties */
  function rankFresh(items, keyFn) {
    return items.map((it) => { const s = seenOf(keyFn(it)); return { it, last: s.last, n: s.n, r: Math.random() }; })
      .sort((a, b) => (a.last - b.last) || (a.n - b.n) || (a.r - b.r)).map((x) => x.it);
  }
  /* up to n freshest items, never the same key twice in one pick */
  function pickFresh(items, n, keyFn) {
    const taken = new Set(), out = [];
    for (const it of rankFresh(items, keyFn)) {
      if (out.length >= n) break;
      const k = keyFn(it); if (taken.has(k)) continue; taken.add(k); out.push(it);
    }
    return out;
  }
  const SKILL_OFF = { "Hauptgedanke": -40, "Detailverständnis": -60, "Schlussfolgerung": 60, "Wortschatz im Kontext": 20, "Textstruktur & Ton": 50 };
  function elo(lex, skill, ok) {
    const d = (lex || 500) + (SKILL_OFF[skill] || 0);
    const exp = 1 / (1 + Math.pow(10, (d - P.rating) / 250));
    let delta = 28 * ((ok ? 1 : 0) - exp);
    if (!ok && d > P.rating + 120) delta *= 0.5;
    P.rating = clamp(Math.round(P.rating + delta), 0, 1400);
  }
  const ratingLevel = (r) => LEVELS.slice().reverse().find((l) => r >= RATING[l][0]) || "A0";
  function addSkill(skill, ok) { if (!X.skills[skill]) return; const s = P.skills[skill] || { t: 0, c: 0 }; s.t++; if (ok) s.c++; P.skills[skill] = s; }

  /* ------------------------------------------------------------ speech */
  let voiceWarned = false;
  function pickVoice() {
    if (!("speechSynthesis" in window)) return null;
    const v = speechSynthesis.getVoices();
    return v.find((x) => /^de[-_]DE/i.test(x.lang) && /natural|online|google|neural/i.test(x.name)) || v.find((x) => /^de[-_]DE/i.test(x.lang)) || v.find((x) => /^de/i.test(x.lang)) || null;
  }
  if ("speechSynthesis" in window) { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices(); }
  /* The active utterance is kept in module scope: Chromium can garbage-collect a local
     SpeechSynthesisUtterance mid-sentence and then never fires onend, which stalled read-aloud.
     A watchdog timer finishes the utterance if onend/onerror never arrive. */
  let CUR_UTT = null, UTT_TIMER = null, UTT_SEQ = 0;
  function speak(text, opts) {
    opts = opts || {};
    const done = () => { if (opts.onend) { const f = opts.onend; opts.onend = null; f(); } };
    if (!("speechSynthesis" in window) || !window.SpeechSynthesisUtterance) { toast(t("no_tts")); done(); return; }
    clearTimeout(UTT_TIMER);
    const seq = ++UTT_SEQ;
    if (CUR_UTT) { CUR_UTT.onend = CUR_UTT.onerror = null; }
    try { speechSynthesis.cancel(); } catch (e) { }
    const u = new SpeechSynthesisUtterance(String(text || ""));
    u.lang = "de-DE"; const v = pickVoice(); if (v) u.voice = v; else if (!voiceWarned) { voiceWarned = true; toast(t("no_voice")); }
    u.rate = opts.rate || P.settings.rate;
    if (opts.pitch) u.pitch = clamp(opts.pitch, 0.5, 1.6);
    const finish = () => { if (seq !== UTT_SEQ) return; clearTimeout(UTT_TIMER); UTT_TIMER = null; if (CUR_UTT === u) CUR_UTT = null; done(); };
    u.onend = finish; u.onerror = finish;
    CUR_UTT = u;
    // watchdog: ~85 ms per character at rate 1, plus a 2.5 s margin (and 1 s start delay)
    const est = 3500 + (String(text || "").length * 85) / (u.rate || 1);
    // if the engine still reports speaking at the deadline, allow one extension, then give up
    UTT_TIMER = setTimeout(() => { if (seq !== UTT_SEQ) return; let busy = false; try { busy = speechSynthesis.speaking && !speechSynthesis.paused; } catch (e) { } if (busy) UTT_TIMER = setTimeout(finish, est); else finish(); }, est);
    setTimeout(() => { if (seq !== UTT_SEQ) return; try { speechSynthesis.speak(u); } catch (e) { finish(); } }, 30);
  }
  function stopSpeech() {
    UTT_SEQ++; clearTimeout(UTT_TIMER); UTT_TIMER = null;
    if (CUR_UTT) { CUR_UTT.onend = CUR_UTT.onerror = null; CUR_UTT = null; }
    try { if ("speechSynthesis" in window) speechSynthesis.cancel(); } catch (e) { }
    if (READ) READ.playing = false;
  }
  let AC = null;
  function tone(ok) {
    if (!P.settings.sound) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      const now = AC.currentTime, notes = ok ? [660, 990] : [240, 190];
      notes.forEach((f, i) => {
        const o = AC.createOscillator(), g = AC.createGain(), s = now + i * 0.11;
        o.type = ok ? "sine" : "triangle"; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(0.16, s + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.2);
        o.connect(g).connect(AC.destination); o.start(s); o.stop(s + 0.22);
      });
    } catch (e) { }
  }

  /* ------------------------------------------------------------ ui helpers */
  function toast(msg) {
    const el = document.createElement("div"); el.className = "toast"; el.textContent = msg;
    $("#toasts").appendChild(el); setTimeout(() => el.remove(), 3200);
  }
  let MODAL_CB = {}, MODAL_RET = null;
  function modal(html, cbs) {
    MODAL_CB = cbs || {};
    if (!$("#layer").innerHTML) MODAL_RET = document.activeElement;
    $("#layer").innerHTML = `<div class="modal-bg" data-act="modalBg"><div class="modal card pad-lg" role="dialog" aria-modal="true" aria-labelledby="mdlT">${html}</div></div>`;
    const h = $("#layer .modal h2"); if (h) h.id = "mdlT";
    const f = $("#layer .modal input, #layer .modal textarea, #layer .modal button"); f && f.focus();
  }
  function closeModal() {
    const had = !!$("#layer").innerHTML; $("#layer").innerHTML = ""; MODAL_CB = {};
    if (had && MODAL_RET && document.contains(MODAL_RET)) { try { MODAL_RET.focus(); } catch (e) { } } MODAL_RET = null;
  }
  /* one persistent live region: content injected together with a region is often not announced */
  function announce(msg) { const r = $("#srStatus"); if (!r) return; r.textContent = ""; setTimeout(() => { r.textContent = String(msg || ""); }, 60); }
  function confirmBox(title, text, okLabel, onOk, danger) {
    modal(`<div class="stack"><h2 style="font-size:1.3rem">${esc(title)}</h2><p class="muted">${esc(text)}</p>
      <div class="row" style="justify-content:flex-end"><button class="btn btn-line" data-act="modalClose">${t("cancel")}</button>
      <button class="btn ${danger ? "btn-bad" : "btn-primary"}" data-act="modalOk">${esc(okLabel)}</button></div></div>`, { ok: onOk });
  }
  function confetti() {
    const box = document.createElement("div"); box.className = "confetti";
    const cols = ["#2340C8", "#FFE15A", "#172038", "#C7302B", "#12805E", "#2457D6", "#FFFFFF"]; // ink, highlighter, red pen
    for (let i = 0; i < 70; i++) {
      const p = document.createElement("i");
      p.style.left = Math.random() * 100 + "vw"; p.style.background = cols[i % cols.length];
      p.style.animationDuration = 1.6 + Math.random() * 1.8 + "s"; p.style.animationDelay = Math.random() * 0.4 + "s";
      box.appendChild(p);
    }
    document.body.appendChild(box); setTimeout(() => box.remove(), 4200);
  }
  function download(name, data) {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function pickFile(cb) {
    const inp = document.createElement("input"); inp.type = "file"; inp.accept = ".json,application/json";
    inp.onchange = () => { const f = inp.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { try { cb(JSON.parse(r.result)); } catch (e) { toast(t("bad_file")); } }; r.readAsText(f); };
    inp.click();
  }
  const lvChip = (l) => `<span class="chip lv lv-${l}">${l}</span>`;
  const deSpan = (s, cls) => `<span class="de ${cls || ""}" lang="de" dir="ltr">${esc(s)}</span>`;
  function artWord(art, word) {
    const g = { der: "m", die: "f", das: "n" }[art];
    return `<span class="de" lang="de" dir="ltr">${art ? `<b class="art-${g}">${esc(art)}</b> ` : ""}${esc(word)}</span>`;
  }

  /* ======================================================================
     ROUTER
     ====================================================================== */
  let MOUNT = null, CUR = "", ARG = "", PREV = "#/home";
  /* extension hooks used by optional add-on modules (e.g. js/testdaf-app.js) */
  const EXT = { nav: [], navAlias: {}, focus: [], cleanup: [], examBanner: null, practiceTiles: [], homeCards: [], items: {}, pathHooks: PATH_HOOKS, busy: () => false }; // items: path-style id prefix -> opener (js/trail.js uses "tr")
  const view = () => $("#view");
  /* one short entrance when the content changes (a new page or the next question); CSS turns it off for reduced motion */
  function enter(el) { if (!el) return; el.classList.remove("enter"); void el.offsetWidth; el.classList.add("enter"); }
  /* the teacher's marks in the answer bar: a tick that draws itself, or a wavy red correction line */
  const MARK_OK = '<svg class="mark-ok" viewBox="0 0 40 40" width="40" height="40"><path d="M9 21.5l7.5 7.5L32 12"/></svg>';
  const MARK_BAD = '<svg class="mark-bad" viewBox="0 0 40 40" width="40" height="40"><path d="M5 22c4-6 7.5 6 11.5 0s7.5 6 11.5 0 6 4 7 2"/></svg>';
  function go(h) { if (location.hash === h) route(); else location.hash = h; }
  function soft() { view().innerHTML = (VIEWS[CUR] || VIEWS.home)(ARG); renderChrome(CUR); if (MOUNT) { const m = MOUNT; MOUNT = null; m(); } }
  function back() { go(PREV || "#/home"); }
  function route() {
    const h = location.hash.replace(/^#\/?/, "");
    const parts = h.split("/"); const name = parts[0] || "home"; let arg = parts.slice(1).join("/"); try { arg = decodeURIComponent(arg); } catch (e) { }
    closePop(); stopSpeech(); closeModal();
    clearInterval(EXAM_T); spkReset(); EXT.cleanup.forEach((f) => { try { f(name, arg); } catch (e) { } });
    /* #/preview turns the teacher preview on (and skips onboarding on a fresh phone); #/preview/off turns it off */
    if (name === "preview") { P.settings.preview = arg !== "off"; if (P.settings.preview) P.onboarded = true; save(); toast(t(P.settings.preview ? "preview_on" : "preview_off")); location.replace("#/home"); return; }
    if (!P.onboarded && !["welcome", "run", "result", "privacy", "about", "install"].includes(name)) { location.replace("#/welcome"); return; }
    CUR = name; ARG = arg;
    const focus = ["run", "read", "result", "welcome"].includes(name) || (name === "exam" && !!arg) || EXT.focus.some((f) => { try { return f(name, arg); } catch (e) { return false; } });
    if (!focus) PREV = "#/" + h;
    document.body.classList.toggle("focus", focus);
    const V = VIEWS[name] || VIEWS.home;
    view().innerHTML = V(arg);
    renderChrome(name);
    if (MOUNT) { const m = MOUNT; MOUNT = null; m(); }
    window.scrollTo(0, 0);
    focusHeading(ROUTED); ROUTED = true;
  }
  let ROUTED = false;
  /* after a view change: update the tab title and move focus to the main heading (not on first load) */
  function focusHeading(move) {
    const h1 = $("#view h1");
    document.title = (h1 && h1.textContent.trim() ? h1.textContent.trim().slice(0, 60) + " · " : "") + "Lesan";
    if (move && h1 && !$("#layer").innerHTML && !(document.activeElement && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName))) { h1.setAttribute("tabindex", "-1"); try { h1.focus({ preventScroll: true }); } catch (e) { } }
  }
  function renderChrome(name) {
    $("#nav").setAttribute("aria-label", t("nav_main")); $("#bottomNav").setAttribute("aria-label", t("nav_main"));
    const items = [["home", "home", t("nav_home")], ["learn", "path", t("nav_learn")], ["practice", "target", t("nav_practice")], ...EXT.nav.map((n) => [n.route, n.icon, t(n.label)]), ["progress", "chart", t("nav_progress")]];
    const active = Object.assign({ library: "practice", glossary: "practice", exam: "practice" }, EXT.navAlias)[name] || name;
    const html = items.map(([r, i, l]) => `<a href="#/${r}" class="${active === r ? "active" : ""}" ${active === r ? 'aria-current="page"' : ""}>${ic(i)}<span>${esc(l)}</span></a>`).join("");
    $("#nav").innerHTML = html; $("#bottomNav").innerHTML = html;
    const s = computedStreak();
    $("#topRight").innerHTML = `
      ${P.settings.preview ? `<a class="chip" href="#/settings" title="${esc(t("teacher_preview_d"))}" style="text-decoration:none">👩‍🏫 ${esc(t("preview_chip"))}</a>` : ""}
      <span class="stat-pill" title="${esc(t("streak"))}"><span class="ico">🔥</span>${s}</span>
      <span class="stat-pill hide-sm" title="XP"><span class="ico">⚡</span>${P.xp}</span>
      <a class="chip lv lv-${P.level}" href="#/learn/${P.level}" title="${esc(t("your_level"))}" style="padding:7px 11px;text-decoration:none">${P.level}</a>
      <a class="icon-btn" href="#/settings" aria-label="${esc(t("settings"))}">${ic("gear")}</a>`;
  }

  /* ======================================================================
     VIEWS
     ====================================================================== */
  const VIEWS = {};

  /* ---------------------------------------------------------- onboarding */
  let ONB = { step: 0, level: null };
  VIEWS.welcome = function () {
    const s = ONB.step;
    const dots = `<div class="dots" aria-hidden="true">${[0, 1, 2].map((i) => `<i class="${i === s ? "on" : ""}"></i>`).join("")}</div>`;
    if (s === 0) {
      return `<div class="onb stack center">
        <div class="onb-logo"><svg class="lesan-mark" width="72" height="72" viewBox="0 0 96 96" aria-hidden="true" focusable="false"><rect width="96" height="96" rx="22" fill="#2340C8"/><path d="M53 52c0 17-10 25-22 25-10 0-15-7-14-17" fill="none" stroke="#FFE15A" stroke-width="9.5" stroke-linecap="round"/><path d="M53 17V52H76" fill="none" stroke="#fff" stroke-width="9.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
        <div><h1 class="page-title"><span class="lesan-word">Lesan</span> <span lang="ar" dir="rtl" class="lesan-word-ar">لِسان</span></h1><p class="lesan-tag"><span lang="de">Lesen. Verstehen. Ankommen.</span> · <span lang="en">Read your way to German.</span> · <span lang="ar" dir="rtl">اقرأ. افهم. انطلق.</span></p><h2 style="font-size:1.25rem;margin-top:6px">Willkommen! · Welcome! · أهلًا بك!</h2>
        <ul class="onb-feat" aria-label="Lesan"><li><span aria-hidden="true">🗺️</span><span><b>A0 → C1, step by step</b><span lang="ar" dir="rtl">خطوة بخطوة من A0 إلى C1</span></span></li><li><span aria-hidden="true">🎙️</span><span><b>Speaking role-plays</b><span lang="ar" dir="rtl">محادثات تمثيلية للتحدث</span></span></li><li><span aria-hidden="true">📴</span><span><b>Free · offline · no account</b><span lang="ar" dir="rtl">مجاني · دون إنترنت · دون حساب</span></span></li><li><span aria-hidden="true">📝</span><span><b>Exam practice B1–C1</b><span lang="ar" dir="rtl">تدريب على الامتحانات B1–C1</span></span></li></ul>
        <p class="muted" style="margin-top:6px">Choose the language for menus and explanations<br><span lang="ar" dir="rtl">اختر لغة القوائم والشروحات</span></p></div>
        <div class="stack-sm" style="text-align:start">
          ${[["en", "EN", "English", "Explanations in English", "#2f6fe0"], ["ar", "ع", "العربية", "الشروحات باللغة العربية", "#1f9d63"], ["de", "DE", "Deutsch", "Erklärungen auf Deutsch", "#d9456a"]].map(([k, f, n, d, c]) =>
            `<button class="choice ${P.ui === k ? "on" : ""}" data-act="onbLang" data-v="${k}" ${k === "ar" ? 'dir="rtl" lang="ar"' : ""}><span class="c-ico"><span class="lang-badge" style="background:${c}">${f}</span></span><div class="grow"><h3>${n}</h3><p>${d}</p></div>${ic("chev", "flip-x")}</button>`).join("")}
        </div>
        <div class="row wrap" style="justify-content:center;gap:14px"><a class="xs muted" href="#/install">📲 Install the app · <span lang="ar" dir="rtl">ثبّت التطبيق</span></a><a class="xs muted" href="#/privacy">${t("privacy")}</a></div>
        ${dots}
      </div>`;
    }
    if (s === 1) {
      const opts = [["A0", "🌱", t("onb_l0"), t("onb_l0d")], ["A1", "🙂", t("onb_l1"), t("onb_l1d")], ["A2", "💬", t("onb_l2"), t("onb_l2d")], ["B1", "📰", t("onb_l3"), t("onb_l3d")], ["B2", "🎓", t("onb_l4"), t("onb_l4d")]];
      return `<div class="onb stack">
        <button class="btn btn-ghost btn-sm" data-act="onbBack" style="align-self:flex-start">${ic("back", "flip-x")} ${t("back")}</button>
        <div class="center"><h1 class="page-title">${t("onb_q_level")}</h1><p class="muted" style="margin-top:6px">${t("onb_q_level_sub")}</p></div>
        <div class="stack-sm">
          <button class="choice" data-act="onbLevel" data-v="A0"><span class="c-ico">🌱</span><div class="grow"><h3>${t("onb_new")}</h3><p>${t("onb_new_d")}</p></div>${lvChip("A0")}</button>
          <button class="choice" data-act="onbTest"><span class="c-ico">🧭</span><div class="grow"><h3>${t("onb_some")}</h3><p>${t("onb_some_d")}</p></div></button>
          <details class="card pad"><summary class="small bold">${t("onb_know_level")}</summary><div class="stack-sm" style="margin-top:10px">
          ${opts.map(([lv, e, h, d]) => `<button class="choice" data-act="onbLevel" data-v="${lv}"><span class="c-ico">${e}</span><div class="grow"><h3>${esc(h)}</h3><p>${esc(d)}</p></div>${lvChip(lv)}</button>`).join("")}
          </div></details>
        </div>
        ${dots}
      </div>`;
    }
    const goals = [[20, "☕", t("goal_casual"), t("goal_min", { n: 5 })], [50, "🚶", t("goal_regular"), t("goal_min", { n: 10 })], [100, "🚀", t("goal_serious"), t("goal_min", { n: 20 })]];
    return `<div class="onb stack">
      <button class="btn btn-ghost btn-sm" data-act="onbBack" style="align-self:flex-start">${ic("back", "flip-x")} ${t("back")}</button>
      <div class="center"><h1 class="page-title">${t("onb_q_goal")}</h1><p class="muted" style="margin-top:6px">${t("onb_q_goal_sub")}</p></div>
      <div class="stack-sm">${goals.map(([g, e, h, d]) => `<button class="choice ${P.goal === g ? "on" : ""}" data-act="onbGoal" data-v="${g}"><span class="c-ico">${e}</span><div class="grow"><h3>${esc(h)}</h3><p>${esc(d)} · ${g} XP</p></div></button>`).join("")}</div>
      <label class="stack-sm" style="display:block"><span class="bold small">${t("your_name")}</span><input type="text" id="onbName" maxlength="30" value="${esc(P.name)}" placeholder="${esc(t("name_ph"))}"></label>
      <button class="btn btn-primary btn-lg btn-block" data-act="onbFinish">${t("onb_start")}</button>
      ${dots}
    </div>`;
  };

  /* ---------------------------------------------------------- home */
  VIEWS.home = function () {
    const n = nextItem();
    const h = new Date().getHours();
    const greet = h < 11 ? ["Guten Morgen", t("gm")] : h < 18 ? ["Guten Tag", t("gd")] : ["Guten Abend", t("ge")];
    const todayXP = P.days[today()] || 0, pct = clamp(Math.round((todayXP / P.goal) * 100), 0, 100);
    const due = dueWords().length, mist = P.mistakes.length;
    const fmt = new Intl.DateTimeFormat(P.ui === "ar" ? "ar" : P.ui, { weekday: "narrow" });
    const week = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - (6 - i)); const k = dkey(d); return `<div class="d ${P.days[k] ? "on" : ""} ${i === 6 ? "today" : ""}">${esc(fmt.format(d))}<i>${P.days[k] ? "🔥" : ""}</i></div>`; }).join("");
    const wotd = wordOfDay();
    return `<div class="stack" style="--gap:18px">
      <section class="hero">
        <div class="hero-flag" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="row wrap between" style="position:relative">
          <div>
            <h1><span lang="de" dir="ltr">${greet[0]}${P.name ? ", " + esc(P.name) : ""}!</span></h1>
            <p class="small" style="margin-top:2px">${esc(greet[1])} · ${t("your_level")}: <b>${P.level} – ${esc(levelName(P.level))}</b></p>
          </div>
        </div>
        ${n ? `<div class="next-card">
          <div class="next-ico">${esc(n.icon)}</div>
          <div class="grow"><div class="eyebrow">${t("up_next")} · ${n.lv}</div>
            <div class="next-title">${n.de ? deSpan(n.title) : esc(n.title)}</div>
            <div class="small muted">${esc(n.sub)} · ~${n.mins} ${t("min")}</div></div>
          <button class="btn btn-primary btn-lg" data-act="open" data-id="${esc(n.id)}">${ic("play")} ${isAnyDone() ? t("continue") : t("start")}</button>
        </div>` : `<div class="next-card"><div class="next-ico">🏆</div><div class="grow bold">${t("all_done")}</div><a class="btn btn-primary" href="#/practice">${t("nav_practice")}</a></div>`}
      </section>

      <div class="grid g2">
        <div class="card pad row" style="gap:18px">
          <div class="goal-ring" style="--p:${pct}"><div dir="ltr">${todayXP}<small>/ ${P.goal} XP</small></div></div>
          <div class="grow stack-sm">
            <div class="bold">${pct >= 100 ? t("goal_done") : t("daily_goal")}</div>
            <div class="week">${week}</div>
          </div>
        </div>
        <div class="card pad stack-sm" aria-labelledby="todayPlan">
          <div class="eyebrow" id="todayPlan">${t("today_plan")}</div>
          <div class="row wrap">${due ? `<button class="btn btn-soft btn-sm" data-act="review">🔁 ${t("today_due", { n: due })}</button>` : `<span class="small muted">${t("today_none")}</span>`}${mist ? `<button class="btn btn-soft btn-sm" data-act="mistakes">🩹 ${t("today_mist", { n: mist })}</button>` : ""}${n ? `<button class="btn btn-line btn-sm" data-act="open" data-id="${esc(n.id)}">${ic("play")} ${t("today_next")}</button>` : ""}</div>
        </div>
        <div class="card pad stack-sm">
          <div class="row between"><div class="eyebrow">${t("wotd")}</div>${lvChip(wotd.level)}</div>
          <div class="row"><button class="icon-btn" data-act="say" data-t="${esc((wotd.art ? wotd.art + " " : "") + wotd.de)}" aria-label="${t("listen")}">${ic("sound")}</button>
            <div class="grow"><div class="wotd-word" lang="de">${artWord(wotd.art, wotd.de)}</div><div class="muted small">${esc(glossOf(wotd))}</div></div>
            <button class="icon-btn" data-act="saveWord" data-k="${esc(wotd.key)}" aria-label="${t("save_word")}" title="${t("save_word")}">${ic("star")}</button></div>
          ${wotd.ex ? `<div class="small muted">${deSpan(wotd.ex)}</div>` : ""}
        </div>
      </div>

      ${EXT.homeCards.map((f) => { try { return f() || ""; } catch (e) { return ""; } }).join("")}
      ${!P.hideHow && P.xp < 150 ? `<div class="card pad stack">
        <div class="row between"><div class="section-title" style="margin:0">💡 ${t("how_title")}</div><button class="btn btn-ghost btn-sm" data-act="hideHow">${t("got_it")}</button></div>
        <div class="grid g3">
          <div class="row" style="align-items:flex-start"><span style="font-size:1.6rem">🗺️</span><div><b>${t("how1")}</b><p class="small muted">${t("how1d")}</p></div></div>
          <div class="row" style="align-items:flex-start"><span style="font-size:1.6rem">👆</span><div><b>${t("how2")}</b><p class="small muted">${t("how2d")}</p></div></div>
          <div class="row" style="align-items:flex-start"><span style="font-size:1.6rem">🔁</span><div><b>${t("how3")}</b><p class="small muted">${t("how3d")}</p></div></div>
        </div></div>` : ""}

      ${due || mist ? `<div class="grid g2">
        ${due ? `<button class="tile" data-act="review" style="--tint:var(--warn-soft)"><div class="row"><div class="t-ico">🔁</div><span class="chip warn badge">${due}</span></div><h3>${t("review_words")}</h3><p>${t("review_words_d", { n: due })}</p></button>` : ""}
        ${mist ? `<button class="tile" data-act="mistakes" style="--tint:var(--bad-soft)"><div class="row"><div class="t-ico">🩹</div><span class="chip badge" style="background:var(--bad-soft);color:var(--bad)">${mist}</span></div><h3>${t("fix_mistakes")}</h3><p>${t("fix_mistakes_d")}</p></button>` : ""}
      </div>` : ""}

      <section>
        <div class="section-title">🧭 ${t("journey")}</div>
        <div class="journey">${LEVELS.map((l) => { const s = levelStats(l); return `<button class="lvl-node lv-${l} ${l === P.level ? "current" : ""}" data-here="${esc(t("you_here"))}" data-act="goLevel" data-v="${l}" style="--lvc:var(--lv-${l})">
          <span class="code">${l}</span><span class="nm">${esc(levelName(l))}</span><div class="progress thin"><span style="width:${Math.round(s.pct * 100)}%"></span></div><span class="xs muted">${s.done}/${s.total}</span></button>`; }).join("")}</div>
      </section>

      <section>
        <div class="section-title">⚡ ${t("quick")}</div>
        <div class="grid g4 keep2">
          <button class="tile" data-act="review" style="--tint:var(--warn-soft)"><div class="t-ico">🗂️</div><h3>${t("p_words")}</h3><p>${t("p_words_d")}</p></button>
          <button class="tile" data-act="artGame" style="--tint:var(--der-soft)"><div class="t-ico">🎨</div><h3>der · die · das</h3><p>${t("p_art_d")}</p></button>
          <button class="tile" data-act="quickListen" style="--tint:var(--das-soft)"><div class="t-ico">🎧</div><h3>${t("p_listen")}</h3><p>${t("p_listen_d")}</p></button>
          <a class="tile" href="#/library" style="--tint:var(--primary-soft)"><div class="t-ico">📚</div><h3>${t("library")}</h3><p>${t("library_d", { n: PASSAGES.length })}</p></a>
        </div>
      </section>
    </div>`;
  };
  function isAnyDone() { return Object.keys(P.done).some((k) => !/^(gate|gz):/.test(k)); } // exam practice alone is not "course started"
  function wordOfDay() {
    const pool = WORDS.filter((w) => lvIdx(w.level) <= Math.max(1, lvIdx(P.level)) && (P.level !== "A0" || w.level === "A0"));
    const list = pool.length ? pool : WORDS;
    const seed = today().split("-").join("") * 1;
    return list[seed % list.length];
  }

  /* ---------------------------------------------------------- learn */
  /* the learning path in units: a unit runs up to and including a checkpoint (🏁); the level test closes the last one.
     Only the unit with the next step is open at first, finished units stay folded. */
  function unitsOf(path, nxt) {
    const units = []; let cur = [];
    path.forEach((s, i) => { cur.push({ s, i }); if (/^ck:/.test(s.id) && !/:final$/.test(s.id)) { units.push(cur); cur = []; } });
    if (cur.length) units.push(cur);
    return units.map((items, k) => {
      const doneN = items.filter(({ s }) => isDone(s.id)).length, last = items[items.length - 1].s;
      const title = /^ck:/.test(last.id) ? last.title : (k === units.length - 1 ? t("unit_rest") : last.title);
      const hasNext = !!nxt && items.some(({ s }) => s.id === nxt.id);
      return { title: title, items, doneN, done: doneN === items.length, open: hasNext || (!nxt && k === 0) };
    });
  }
  VIEWS.learn = function (arg) {
    const lv = LEVELS.includes(arg) ? arg : P.level;
    const path = buildPath(lv), st = levelStats(lv);
    const nxt = path.find((s) => !isDone(s.id));
    return `<div class="stack">
      <div class="lvl-tabs" role="group" aria-label="${esc(t("level"))}">${LEVELS.map((l) => `<button class="lvl-tab lv-${l} ${l === lv ? "on" : ""}" style="--lvc:var(--lv-${l})" data-act="goLevel" data-v="${l}" ${l === lv ? 'aria-current="page"' : ""}><span class="dot"></span>${l}<span class="xs" style="font-weight:600">${esc(levelName(l))}</span></button>`).join("")}</div>
      <section class="lvl-head" style="--lvc:var(--lv-${lv})">
        <div class="row wrap" style="gap:18px;align-items:flex-start">
          <div class="big">${lv}</div>
          <div class="grow stack-sm" style="min-width:220px">
            <h1 style="font-size:1.35rem">${esc(levelName(lv))}</h1>
            <p style="opacity:.92">${esc(loc(X.levels[lv].can))}</p>
            <div class="row"><div class="progress grow" style="background:rgba(255,255,255,.25)"><span style="width:${Math.round(st.pct * 100)}%;background:#fff"></span></div><span class="small bold">${st.done}/${st.total}</span></div>
          </div>
        </div>
        <div class="row wrap" style="margin-top:14px">
          ${lv !== P.level ? `<button class="btn btn-sm" style="background:#fff;color:#222" data-act="setLevel" data-v="${lv}">${t("make_my_level")}</button>` : `<span class="chip" style="background:rgba(255,255,255,.2);color:#fff">📍 ${t("your_level")}</span>`}
          ${lv === P.level && lv !== LEVELS[LEVELS.length - 1] && st.pct >= 0.8 && !levelPassed(lv) ? `<span class="small" style="color:#fff">${t("lvl_need_test", { lv })}</span> <button class="btn btn-sm" style="background:rgba(255,255,255,.18);color:#fff" data-act="lvlOverride" data-v="${lv}">${t("lvl_override")}</button>` : ""}
          ${lv === "A0" ? `<button class="btn btn-sm" style="background:rgba(255,255,255,.18);color:#fff" data-act="placement">🧭 ${t("know_some")}</button>` : ""}
        </div>
      </section>
      <div class="path" style="--lvc:var(--lv-${lv})">
        ${unitsOf(path, nxt).map((u) => `<details class="unit" ${u.open ? "open" : ""}><summary class="unit-h"><span class="grow">${esc(u.title)}</span><span class="chip ${u.done ? "ok" : ""}">${u.doneN}/${u.items.length}</span></summary>
${u.items.map(({ s, i }) => `<button class="step ${isDone(s.id) ? "done" : ""} ${nxt && nxt.id === s.id ? "next" : ""} ${s.milestone ? "milestone" : ""}" data-act="open" data-id="${esc(s.id)}">
          <span class="s-ico">${esc(s.icon)}</span>
          <span class="grow"><span class="meta">${i + 1}. ${esc(kindName(s.kind))} · ~${s.mins} ${t("min")}${P.done[s.id] && P.done[s.id].best != null ? " · " + P.done[s.id].best + "%" : ""}</span>
            <h4>${s.de ? deSpan(s.title) : esc(s.title)}</h4>
            <span class="meta">${s.subDe ? deSpan(s.sub) : esc(s.sub)}</span></span>
          ${nxt && nxt.id === s.id ? `<span class="chip pri">${t("up_next")}</span>` : ""}
          <span class="go">${ic("chev")}</span></button>`).join("")}</details>`).join("")}
      </div>
      ${lv !== "A0" ? `<div class="callout"><span class="ico">📚</span><div class="grow small">${t("glossary_hint")} <a href="#/glossary">${t("glossary")}</a></div></div>` : ""}
    </div>`;
  };
  function kindName(k) { const s = t("k_" + k); return s === "k_" + k ? t("k_read") : s; }

  /* ---------------------------------------------------------- practice */
  VIEWS.practice = function () {
    const due = dueWords().length;
    const tiles = [
      ["review", "🔁", t("review_words"), due ? t("review_words_d", { n: due }) : t("review_none"), "--warn-soft", due],
      ["mistakes", "🩹", t("fix_mistakes"), P.mistakes.length ? t("fix_mistakes_d") : t("no_mistakes"), "--bad-soft", P.mistakes.length],
      ["artGame", "🎨", "der · die · das", t("p_art_d"), "--der-soft"],
      ["quickListen", "🎧", t("p_listen"), t("p_listen_d"), "--das-soft"],
      ["speakPractice", "🎙️", t("p_speak"), t("p_speak_d"), "--das-soft"],
      ["builder", "🧱", t("p_builder"), t("p_builder_d"), "--primary-soft"],
      ["flashCards", "🃏", t("p_flash"), t("p_flash_d"), "--warn-soft"],
      ["matchGame", "🔗", t("p_match"), t("p_match_d"), "--die-soft"],
      ["speedRound", "⚡", t("p_speed"), t("p_speed_d"), "--bad-soft"],
      ...(OV.length ? [["verbForms", "🔤", t("p_verbs"), t("p_verbs_d"), "--der-soft"]] : []),
      ...(ON.length ? [["plurals", "👥", t("p_plural"), t("p_plural_d"), "--das-soft"]] : []),
      ...(OS.length ? [["translateIt", "✍️", t("p_trans"), t("p_trans_d"), "--primary-soft"]] : []),
      ...(OS.length ? [["openBank", "🌍", t("p_open"), t("p_open_d", { n: OS.length }), "--das-soft"]] : []),
      ["examPrep", "⏱️", t("p_exam"), t("p_exam_d"), "--warn-soft"],
      ["placement", "🧭", t("p_test"), t("p_test_d"), "--surface-3"],
      ...EXT.practiceTiles.map((x) => [x.act, x.icon, t(x.title), t(x.desc), x.tint || "--primary-soft"]),
    ];
    return `<div class="stack">
      <div><h1 class="page-title">${t("nav_practice")}</h1><p class="muted">${t("practice_sub")}</p></div>
      <div class="grid g3">${tiles.map(([a, e, h, d, tint, badge]) => `<button class="tile" data-act="${a}" style="--tint:var(${tint})"><div class="row"><div class="t-ico">${e}</div>${badge ? `<span class="chip warn badge">${badge}</span>` : ""}</div><h3>${esc(h)}</h3><p>${esc(d)}</p></button>`).join("")}</div>
      <div class="grid g3">
        <a class="tile" href="#/library"><div class="t-ico">📚</div><h3>${t("library")}</h3><p>${t("library_d", { n: PASSAGES.length })}</p></a>
        <a class="tile" href="#/glossary"><div class="t-ico">📘</div><h3>${t("glossary")}</h3><p>${t("glossary_d")}</p></a>
        <button class="tile" data-act="addText"><div class="t-ico">➕</div><h3>${t("add_text")}</h3><p>${t("add_text_d")}</p></button>
      </div>
      ${Object.keys(P.deck).length ? `<div class="card pad"><div class="section-title">⭐ ${t("my_words")} <span class="chip">${Object.keys(P.deck).length}</span></div>
        <div class="row wrap">${Object.entries(P.deck).slice(-40).reverse().map(([k, d]) => `<button class="chip" data-act="say" data-t="${esc((d.art ? d.art + " " : "") + k)}" style="cursor:pointer;font-size:.85rem;padding:6px 10px">${artWord(d.art, k)} <span class="muted" style="font-weight:500">· ${esc(P.ui === "ar" ? (d.ar || d.en || "") : (d.en || ""))}</span></button>`).join("")}</div></div>` : ""}
    </div>`;
  };

  /* ---------------------------------------------------------- library */
  let LIB = { lv: "all", q: "" };
  VIEWS.library = function () {
    const list = PASSAGES.filter((p) => (LIB.lv === "all" || (LIB.lv === "mine" ? p.custom : p.level === LIB.lv)) &&
      (!LIB.q || (p.title + " " + (p.topic || "")).toLowerCase().includes(LIB.q.toLowerCase())));
    return `<div class="stack">
      <div class="row wrap between"><div><h1 class="page-title">${t("library")}</h1><p class="muted">${t("library_sub")}</p></div>
        <button class="btn btn-soft" data-act="addText">${ic("plus")} ${t("add_text")}</button></div>
      <div class="row wrap">
        <div class="seg">${["all", ...LEVELS.slice(1), "mine"].map((l) => `<button class="${LIB.lv === l ? "on" : ""}" data-act="libLv" data-v="${l}">${l === "all" ? t("all") : l === "mine" ? t("mine") : l}</button>`).join("")}</div>
        <div class="grow" style="min-width:200px;position:relative"><input type="search" id="libQ" value="${esc(LIB.q)}" placeholder="${esc(t("search"))}" aria-label="${esc(t("search"))}"></div>
      </div>
      ${list.length ? `<div class="grid g3">${list.map((p) => `<a class="tile" href="#/read/${encodeURIComponent(p.id)}">
          <div class="row">${lvChip(p.level)}${p.custom ? `<span class="chip">${t("mine")}</span>` : ""}${isDone("r:" + p.id) ? `<span class="chip ok badge">✓ ${P.done["r:" + p.id].best != null ? P.done["r:" + p.id].best + "%" : ""}</span>` : ""}</div>
          <h3>${deSpan(p.title)}</h3>
          <p>${esc(p.topic || "")}${p.topic ? " · " : ""}${esc(Number.isFinite(+p.wordCount) && +p.wordCount > 0 ? +p.wordCount : wc(p.paragraphs.join(" ")))} ${t("words")} · ${(p.questions || []).length} ${t("questions")}</p></a>`).join("")}</div>`
        : `<div class="empty card"><div class="e">🔎</div><p>${t("nothing_found")}</p></div>`}
    </div>`;
  };

  /* ---------------------------------------------------------- glossary */
  let GQ = "";
  VIEWS.glossary = function () {
    const terms = X.glossary.filter((g) => !GQ || (g.term + " " + loc(g.d) + " " + g.ex).toLowerCase().includes(GQ.toLowerCase()));
    return `<div class="stack">
      <div><h1 class="page-title">📘 ${t("glossary")}</h1><p class="muted">${t("glossary_sub")}</p></div>
      <input type="search" id="glossQ" value="${esc(GQ)}" placeholder="${esc(t("search"))}" aria-label="${esc(t("search"))}">
      <div class="grid g2">${terms.map((g) => `<div class="card pad stack-sm">
        <div class="row between"><h3 style="font-size:1.08rem">${deSpan(g.term)}</h3>${lvChip(g.lvl)}</div>
        <p>${esc(loc(g.d))}</p>
        <div class="row small"><button class="icon-btn" style="width:32px;height:32px" data-act="say" data-t="${esc(g.ex)}" aria-label="${t("listen")}">${ic("sound")}</button><span class="bold">${deSpan(g.ex)}</span></div>
      </div>`).join("")}</div>
    </div>`;
  };

  /* ---------------------------------------------------------- progress */
  VIEWS.progress = function () {
    const days = [...Array(14)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - (13 - i)); return { k: dkey(d), d }; });
    const max = Math.max(P.goal, ...days.map((x) => P.days[x.k] || 0));
    const fmt = new Intl.DateTimeFormat(P.ui === "ar" ? "ar" : P.ui, { weekday: "narrow" });
    const words = Object.keys(P.deck).length, strong = Object.values(P.deck).filter((d) => d.box >= 3).length;
    const reads = P.reads.length, wpm = reads ? Math.round(P.reads.slice(-5).reduce((a, r) => a + r.wpm, 0) / Math.min(5, reads)) : 0;
    const rl = ratingLevel(P.rating);
    const log = P.ratingLog.slice(-20);
    const cefr = [{ level: "A0", titleEn: levelName("A0"), descEn: loc(X.levels.A0.can), descDe: loc(X.levels.A0.can) }, ...C.cefr];
    return `<div class="stack" id="report">
      <div class="row wrap between"><div><h1 class="page-title">${t("nav_progress")}</h1><p class="muted">${t("progress_sub")}</p></div>
        <button class="btn btn-line no-print" data-act="print">${ic("print")} ${t("print")}</button></div>
      <div class="grid g4 keep2">
        <div class="kpi"><b style="color:var(--lvt-${P.level})">${P.level}</b><span>${t("your_level")}</span></div>
        <div class="kpi"><b>🔥 ${computedStreak()}</b><span>${t("streak")}</span></div>
        <div class="kpi"><b>⚡ ${P.xp}</b><span>${t("total_xp")}</span></div>
        <div class="kpi"><b>${words}</b><span>${t("words_learned", { n: strong })}</span></div>
      </div>
      <div class="grid g2">
        <div class="card pad"><div class="section-title">📅 ${t("last_14")}</div>
          <div class="bars">${days.map((x) => { const v = P.days[x.k] || 0; return `<div class="b ${v >= P.goal ? "goal" : ""}" title="${x.k}: ${v} XP"><span style="height:${Math.round((v / max) * 100)}%"></span><small>${esc(fmt.format(x.d))}</small></div>`; }).join("")}</div>
          <p class="xs muted" style="margin-top:8px">${t("bars_hint", { n: P.goal })}</p></div>
        <div class="card pad"><div class="section-title">📈 ${t("reading_level")}</div>
          <div class="row" style="gap:16px"><div><div style="font-size:2rem;font-weight:900;color:var(--lvt-${rl})">${rl}</div><div class="xs muted">${t("score")} ${P.rating}</div></div>
            <div class="grow">${sparkline(log.map((x) => x.r))}</div></div>
          <p class="xs muted" style="margin-top:8px">${reads ? t("reading_info", { n: reads, w: wpm }) : t("reading_none")}</p></div>
      </div>
      <div class="card pad"><div class="section-title">🎯 ${t("skills")}</div>
        <div class="stack-sm">${Object.keys(X.skills).map((s) => { const v = P.skills[s]; const p = v && v.t ? Math.round((v.c / v.t) * 100) : null; return `<div class="skill-row"><span class="small bold">${esc(skillName(s))}</span><div class="progress ${p >= 80 ? "ok" : ""}"><span style="width:${p || 0}%"></span></div><span class="small muted">${p == null ? "–" : p + "%"}</span></div>`; }).join("")}</div>
        ${weakest() ? `<div class="callout warn" style="margin-top:14px"><span class="ico">💡</span><div class="small">${t("weak_tip", { s: skillName(weakest()) })}</div></div>` : ""}</div>
      <div class="card pad"><div class="section-title">🏅 ${t("cefr_title")}</div>
        <p class="small muted" style="margin-bottom:6px">${t("cefr_sub")}</p>
        ${cefr.map((c) => { const st = levelStats(c.level, true); const ok = st.pct >= 0.8 || (c.level !== "A0" && P.rating >= RATING[c.level][1]); return `<div class="check ${ok ? "done" : ""}"><span class="box">${ok ? "✓" : ""}</span><div class="grow"><div class="row wrap">${lvChip(c.level)}<b class="small">${esc(P.ui === "de" ? (c.titleDe || c.titleEn) : c.titleEn)}</b></div><p class="small muted" style="margin-top:4px">${esc(P.ui === "de" ? (c.descDe || c.descEn) : c.level === "A0" ? c.descEn : (P.ui === "ar" ? loc(X.levels[c.level].can) : c.descEn))}</p>
          <div class="progress thin" style="margin-top:8px"><span style="width:${Math.round(st.pct * 100)}%;background:var(--lv-${c.level})"></span></div></div></div>`; }).join("")}</div>
    </div>`;
  };
  function weakest() {
    const e = Object.entries(P.skills).filter(([, v]) => v.t >= 3).map(([k, v]) => [k, v.c / v.t]).sort((a, b) => a[1] - b[1]);
    return e.length && e[0][1] < 0.75 ? e[0][0] : null;
  }
  function sparkline(vals) {
    if (vals.length < 2) return `<div class="muted small" style="padding:18px 0">${t("chart_soon")}</div>`;
    const w = 300, h = 80, mn = Math.min(...vals) - 20, mx = Math.max(...vals) + 20;
    const pts = vals.map((v, i) => [(i / (vals.length - 1)) * w, h - ((v - mn) / (mx - mn)) * h]);
    const d = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
    return `<svg viewBox="0 0 ${w} ${h + 6}" width="100%" height="90" role="img" aria-label="${esc(t("reading_level"))}" style="overflow:visible">
      <path d="${d} L ${w} ${h + 6} L 0 ${h + 6} Z" fill="var(--primary-soft)"/><path d="${d}" fill="none" stroke="var(--primary)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
      <circle cx="${pts[pts.length - 1][0]}" cy="${pts[pts.length - 1][1]}" r="4.5" fill="var(--primary)"/></svg>`;
  }

  /* ---------------------------------------------------------- settings */
  VIEWS.settings = function () {
    const S = P.settings;
    const seg = (act, cur, opts) => `<div class="seg">${opts.map(([v, l]) => `<button class="${String(cur) === String(v) ? "on" : ""}" data-act="${act}" data-v="${v}">${esc(l)}</button>`).join("")}</div>`;
    const sw = (key, label, desc) => `<div class="list-item"><div class="grow"><div class="bold">${label}</div>${desc ? `<div class="small muted">${desc}</div>` : ""}</div><label class="switch"><input type="checkbox" data-act="toggle" data-k="${key}" aria-label="${esc(label)}" ${S[key] ? "checked" : ""}><span></span></label></div>`;
    return `<div class="stack" style="max-width:760px">
      <h1 class="page-title">${t("settings")}</h1>
      <div class="card pad">
        <div class="list-item"><div class="grow"><div class="bold">${t("ui_lang")}</div></div>${seg("setUi", P.ui, [["en", "English"], ["ar", "العربية"], ["de", "Deutsch"]])}</div>
        <div class="list-item"><div class="grow"><div class="bold">${t("theme")}</div></div>${seg("setTheme", S.theme, [["auto", t("auto")], ["light", t("light")], ["dark", t("dark")]])}</div>
        <div class="list-item"><div class="grow"><div class="bold">${t("text_size")}</div></div>${seg("setRead", S.read, [[0.9, "A−"], [1, "A"], [1.15, "A+"], [1.3, "A++"]])}</div>
        <div class="list-item"><div class="grow"><div class="bold">${t("speech_rate")}</div><div class="small muted">${t("speech_rate_d")}</div></div>${seg("setRate", S.rate, [[0.7, t("slow")], [0.9, t("normal")], [1.1, t("fast")]])}</div>
        <div class="list-item"><div class="grow"><div class="bold">${t("translations")}</div><div class="small muted">${t("translations_d")}</div></div>${seg("setTrans", S.trans, [["auto", t("auto")], ["always", t("always")], ["never", t("never")]])}</div>
        ${sw("gender", t("gender_colors"), t("gender_colors_d"))}
        ${sw("clauses", t("clause_hl"), t("clause_hl_d"))}
        ${sw("sound", t("sounds"), "")}
        ${sw("preview", t("teacher_preview"), t("teacher_preview_d"))}
      </div>
      <div class="card pad">
        <div class="list-item"><div class="grow"><div class="bold">${t("your_name")}</div></div><input type="text" id="setName" aria-label="${esc(t("your_name"))}" value="${esc(P.name)}" maxlength="30" style="max-width:220px" placeholder="${esc(t("name_ph"))}"></div>
        <div class="list-item"><div class="grow"><div class="bold">${t("daily_goal")}</div></div>${seg("setGoal", P.goal, [[20, "20"], [50, "50"], [100, "100"]])}</div>
        <div class="list-item"><div class="grow"><div class="bold">${t("your_level")}</div><div class="small muted">${t("level_d")}</div></div>${seg("setLevel", P.level, LEVELS.map((l) => [l, l]))}</div>
        <div class="list-item"><div class="grow"><div class="bold">${t("p_test")}</div><div class="small muted">${t("p_test_d")}</div></div><button class="btn btn-soft btn-sm" data-act="placement">🧭 ${t("start")}</button></div>
      </div>
      <div class="card pad">
        <div class="section-title">💾 ${t("data")}</div>
        <p class="small muted" style="margin-bottom:10px">${SERVER_OK ? t("data_server") : t("data_local")}</p>
        <div class="row wrap">
          <button class="btn btn-line btn-sm" data-act="exportData">${t("export")}</button>
          <button class="btn btn-line btn-sm" data-act="importData">${t("import")}</button>
          <button class="btn btn-line btn-sm" data-act="importPassages">${t("import_passages")}</button>
          <button class="btn btn-line btn-sm" data-act="importModules">${t("import_modules")}</button>
          <button class="btn btn-ghost btn-sm" data-act="modulesTemplate">${t("modules_template")}</button>
          ${P.customModules && Object.values(P.customModules).some((x) => x && Object.keys(x).length) ? `<button class="btn btn-ghost btn-sm" data-act="clearModules">${t("clear_modules")}</button>` : ""}
          <button class="btn btn-line btn-sm" data-act="exportPassages">${t("export_passages")}</button>
          <button class="btn btn-ghost btn-sm" style="color:var(--bad)" data-act="reset">${t("reset")}</button>
        </div>
      </div>
      <div class="card pad stack-sm">
        <div class="section-title">🌍 ${t("attrib")}</div>
        <p class="small">${t("attrib_tatoeba", { n: OS.length })} <a href="https://tatoeba.org" target="_blank" rel="noopener">tatoeba.org</a> · <a href="https://creativecommons.org/licenses/by/2.0/fr/deed.en" target="_blank" rel="noopener">CC BY 2.0 FR</a></p>
        <p class="small">${t("attrib_wikt", { n: OPEN.n.length + OV.length })} <a href="https://kaikki.org" target="_blank" rel="noopener">kaikki.org</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a></p>
      <div class="row wrap"><a class="btn btn-line btn-sm" href="#/install">📲 ${t("install_title")}</a><a class="btn btn-line btn-sm" href="#/about">${t("about")}</a><a class="btn btn-line btn-sm" href="#/privacy">${t("privacy")}</a></div>
      </div>
      <p class="xs muted center">Lesan ${VERSION} · ${PASSAGES.length} ${t("texts")} · ${WORDS.length} ${t("words")} · ${X.basics.length} ${t("k_basics")}</p>
    </div>`;
  };

  /* ======================================================================
     ACTIVITY RUNNER
     ====================================================================== */
  let RUN = null, LAST = null;
  function mcq(o) {
    const idx = shuffle(o.opts.map((_, i) => i));
    return Object.assign({}, o, { type: "mcq", graded: o.graded !== false, opts: idx.map((i) => o.opts[i]), ans: idx.indexOf(o.ans), whyWrong: o.whyWrong ? idx.map((i) => o.whyWrong[i]) : null });
  }
  function startRun(cfg) {
    RUN = { cfg, steps: cfg.steps || [], i: 0, answers: [], xp: 0, mistakes: [], start: Date.now(), phase: "answer", sel: null, ord: [], fb: null, val: "" };
    if (cfg.next && !RUN.steps.length) { const s = cfg.next(RUN, null); if (s) RUN.steps.push(s); }
    const f = RUN.steps[0]; if (f && f.type === "type" && f.prefill) RUN.val = f.prefill;
    go("#/run");
  }
  VIEWS.run = function () {
    if (!RUN) { setTimeout(() => location.replace("#/home"), 0); return ""; }
    MOUNT = mountStep;
    return runHTML();
  };
  function runHTML() {
    const s = RUN.steps[RUN.i], total = RUN.cfg.maxSteps || RUN.steps.length;
    return `<div class="act-wrap">
      <div class="act-top"><button class="icon-btn ghost" data-act="quitRun" aria-label="${t("close")}">${ic("x")}</button>
        <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${RUN.i}"><span style="width:${Math.min(100, (RUN.i / total) * 100)}%"></span></div>
        ${RUN.cfg.deadline ? `<span class="stat-pill" id="spdT" aria-label="${esc(t("time"))}">⏱ ${Math.max(0, Math.ceil((RUN.cfg.deadline - Date.now()) / 1000))}</span>` : ""}
        ${RUN.cfg.silent ? "" : `<span class="stat-pill">⚡ ${RUN.xp}</span>`}
        ${s && s.type !== "intro" ? `<button class="icon-btn ghost" data-act="reportStep" aria-label="${esc(t("report"))}" title="${esc(t("report"))}"><span aria-hidden="true">⚑</span></button>` : ""}</div>
      <div id="stepHost">${stepHTML(s)}</div>
      <div class="sheet-spacer"></div>
    </div>
    <div class="${barClass()}" id="actbar">${barHTML(s)}</div>`;
  }
  function barClass() { return "sheet show " + (RUN.phase === "feedback" ? (RUN.fb.ok ? "ok" : "bad") : "neutral"); }
  function rerun() { view().innerHTML = runHTML(); enter($("#stepHost")); mountStep(); fitSpacer(); if (!$("#typeIn") && !$("#writeIn")) focusHeading(true); }
  /* keep content above the fixed answer bar reachable, whatever the bar's height */
  function fitSpacer() { const b = $("#actbar"), sp = $(".sheet-spacer"); if (b && sp) sp.style.height = b.offsetHeight + 24 + "px"; }
  function ready(s) {
    if (s.type === "match") return !!RUN.match && RUN.match.done.length === s.pairs.length;
    if (s.type === "flash") return RUN.sel != null;
    if (!s.graded && s.type !== "write") return true;
    if (s.type === "mcq" || s.type === "article") return RUN.sel != null;
    if (s.type === "order") return RUN.ord.length === s.tokens.length;
    if (s.type === "type") return RUN.val.trim().length > 0;
    if (s.type === "write") return true;
    return true;
  }
  function barHTML(s) {
    if (RUN.phase === "feedback") {
      const f = RUN.fb;
      return `<div class="sheet-inner"><div class="badge-ico" aria-hidden="true">${f.ok ? MARK_OK : MARK_BAD}</div>
        <div class="grow" aria-live="assertive"><h3>${esc(f.title)}</h3>${f.answer ? `<div class="why"><b>${t("correct_answer")}:</b> ${f.answerDe ? deSpan(f.answer) : esc(f.answer)}</div>` : ""}${f.why ? `<div class="why">${f.why}</div>` : ""}
        ${f.override ? `<button class="btn btn-ghost btn-sm" style="padding:4px 0;min-height:0;margin-top:4px;text-decoration:underline" data-act="override">${t("i_was_right")}</button>` : ""}</div>
        <button class="btn ${f.ok ? "btn-ok" : "btn-bad"} btn-lg" data-act="nextStep" id="nextBtn">${t("continue")}</button></div>`;
    }
    if (s.type === "flash") return `<div class="sheet-inner"><div class="grow"></div>${RUN.flip
      ? `<button class="btn btn-line btn-lg" data-act="flashRate" data-v="0">${t("not_yet")}</button><button class="btn btn-primary btn-lg" data-act="flashRate" data-v="1" id="checkBtn">${t("knew_it")}</button>`
      : `<button class="btn btn-primary btn-lg" data-act="flashFlip" id="checkBtn">${t("flip")}</button>`}</div>`;
    if (s.type === "match") return `<div class="sheet-inner"><div class="grow small muted">${t("match_left", { n: s.pairs.length - (RUN.match ? RUN.match.done.length : 0) })}</div></div>`;
    const graded = s.graded;
    const label =s.type === "write" ? t("done_writing") : graded ? t("check") : t("continue");
    return `<div class="sheet-inner"><div class="grow">${s.skip ? `<button class="btn btn-ghost" data-act="skipStep">${t("dont_know")}</button>` : s.type === "mcq" ? `<span class="xs muted hide-sm">${t("kbd_hint")}</span>` : ""}</div>
      <button class="btn btn-primary btn-lg" data-act="${graded ? "check" : "nextStep"}" id="checkBtn" ${ready(s) ? "" : "disabled"}>${label}</button></div>`;
  }
  function audioBtn(text, big) {
    return `<button class="${big ? "btn btn-primary btn-lg" : "icon-btn"}" data-act="say" data-t="${esc(text)}" aria-label="${t("listen")}">${ic("sound")}${big ? " " + t("listen") : ""}</button>${big ? ` <button class="btn btn-line btn-lg" data-act="say" data-slow="1" data-t="${esc(text)}" aria-label="${t("slow")}">🐢 ${t("slow")}</button>` : ""}`;
  }
  function trBlock(tr) {
    if (!tr) return "";
    const on = showTrans();
    return `<div><button class="btn btn-ghost btn-sm" data-act="toggleTr" style="padding-inline:0">${ic("translate")} ${t("translation")}</button><div class="translate-line ${on ? "" : "hidden"}" id="trLine" dir="auto">${esc(tr)}</div></div>`;
  }
  function blankify(s) { return esc(s).replace(/_{3,}/g, '<span class="blank" style="display:inline-block;min-width:64px;border-bottom:3px solid var(--primary);margin:0 4px"></span>'); }

  function stepHTML(s) {
    const fbk = RUN.phase === "feedback";
    switch (s.type) {
      case "intro":
        return `<div class="stack center" style="padding-top:4vh"><div style="font-size:4rem" aria-hidden="true">${esc(s.icon || "📘")}</div><h1 class="page-title">${esc(s.title)}</h1>
          <p style="font-size:1.08rem;max-width:560px;margin:0 auto">${esc(s.text)}</p>
          ${s.tip ? `<div class="callout" style="text-align:start;max-width:560px;margin:16px auto 0"><span class="ico">💡</span><div>${esc(s.tip)}</div></div>` : ""}</div>`;
      case "learn": {
        const it = s.item, m = /^(der|die|das) (?=[A-ZÄÖÜ])/.exec(it.de), art = it.plOnly ? null : it.art || (m && m[1]); // plural-only nouns (die Eltern): no gender
        const g = art ? { der: "m", die: "f", das: "n" }[art] : null;
        const word = art ? it.de.replace(/^(der|die|das) /, "") : it.de;
        return `<div class="stack"><div class="eyebrow center">${t("new_word")} · ${s.n}/${s.of}</div>
          <div class="learn-card stack">
            ${it.e ? `<div class="emoji" aria-hidden="true">${esc(it.e)}</div>` : ""}
            <div class="big-de" lang="de" dir="ltr">${g ? `<span class="art-${g}">${esc(art)}</span> ` : ""}${esc(word)}</div>
            <div class="row" style="justify-content:center">${audioBtn(it.de)}<button class="icon-btn" data-act="say" data-slow="1" data-t="${esc(it.de)}" aria-label="${t("slow")}" title="${t("slow")}">🐢</button></div>
            <div style="font-size:1.25rem;font-weight:700" dir="auto">${esc(glossOf(it))}</div>
            ${it.h ? `<div><span class="hint">🗣️ ${esc(loc(it.h))}</span></div>` : ""}
            ${it.ex ? `<div class="muted">${deSpan(it.ex)}</div>` : ""}
            ${g ? `<div class="xs muted">${t("gender_" + g)}</div>` : ""}
          </div></div>`;
      }
      case "rule":
        return `<div class="stack"><div class="eyebrow">${t("k_grammar")} · ${s.lv}</div><h1 class="prompt-h">${deSpan(s.title)}</h1>
          <div class="card pad"><p style="font-size:1.05rem">${deSpan(s.text)}</p></div>
          ${s.terms.length ? `<div class="section-title" style="margin-top:8px">📘 ${t("terms_explained")}</div>
          <div class="stack-sm">${s.terms.map((g) => `<div class="card pad stack-sm"><div class="row between"><b>${deSpan(g.term)}</b><button class="icon-btn" style="width:32px;height:32px" data-act="say" data-t="${esc(g.ex)}" aria-label="${t("listen")}">${ic("sound")}</button></div><p class="small">${esc(loc(g.d))}</p><div class="small bold">${deSpan(g.ex)}</div></div>`).join("")}</div>` : ""}</div>`;
      case "text":
        return `<div class="stack"><div class="eyebrow">${esc(s.eyebrow || t("k_read"))}</div><h1 class="prompt-h" lang="de" dir="ltr">${deSpan(s.title)}</h1>
          <div class="card pad stack-sm" lang="de" dir="ltr">${s.paras.map((p) => `<p style="font-size:var(--read-size);line-height:1.75">${deSpan(p)}</p>`).join("")}</div>
          <div class="row wrap">${audioBtn(s.paras.join(" "))}${s.hint ? `<span class="small muted" dir="auto">${esc(s.hint)}</span>` : ""}</div></div>`;
      case "listenIntro":
        return `<div class="stack center" style="padding-top:2vh"><div class="eyebrow">${t("k_listen")}</div><h1 class="prompt-h">${deSpan(s.title)}</h1>
          <p class="muted">${t("listen_intro")}</p>
          <div style="font-size:4.4rem">🎧</div>
          <div class="row" style="justify-content:center">${audioBtn(s.text, true)}<button class="icon-btn" data-act="say" data-t="${esc(s.text)}" data-fast="1" aria-label="${esc(t("fast_speed"))}" title="${esc(t("fast_speed"))}">⚡</button></div>
          <div><button class="btn btn-ghost btn-sm" data-act="toggleTranscript">${t("show_text")}</button></div>
          <div class="card pad hidden" id="transcript" style="text-align:start">${deSpan(s.text)}</div></div>`;
      case "mcq": {
        return `<div class="stack">
          ${s.eyebrow ? `<div class="eyebrow">${esc(s.eyebrow)}</div>` : ""}
          <div><h1 class="prompt-h" dir="auto">${esc(s.ask)}</h1>${s.sub ? `<p class="prompt-sub" dir="auto">${esc(s.sub)}</p>` : ""}</div>
          ${s.bigPlay ? `<div class="row" style="justify-content:center;padding:10px 0">${audioBtn(s.audio, true)}</div>` : ""}
          ${s.show ? `<div class="card pad center" style="font-size:1.5rem;font-weight:800" dir="auto">${esc(s.show)}</div>` : ""}
          ${s.de ? `<div class="card pad row" style="gap:14px">${s.audio && !s.bigPlay ? audioBtn(s.audio) : ""}<div class="grow ${s.deBig ? "big-de" : ""}" style="${s.deBig ? "" : "font-size:1.12rem;font-weight:600;line-height:1.6"}" lang="de" dir="ltr">${blankify(s.de)}</div></div>` : ""}
          ${s.ctx ? `<details class="card pad"><summary class="small bold">📖 ${t("show_text")}</summary><div class="stack-sm" style="margin-top:8px" lang="de" dir="ltr">${s.ctx.map((p) => `<p>${deSpan(p)}</p>`).join("")}</div></details>` : ""}
          ${s.listenAgain ? `<div>${`<button class="btn btn-line btn-sm" data-act="say" data-t="${esc(s.listenAgain)}">${ic("sound")} ${t("listen_again")}</button>`}</div>` : ""}
          ${trBlock(s.tr)}
          <div class="opts ${s.two ? "two" : ""}" role="radiogroup">${s.opts.map((o, i) => {
            let cls = RUN.sel === i ? "sel" : "";
            if (fbk && !RUN.cfg.silent) { if (i === s.ans) cls = "right"; else if (RUN.sel === i) cls = "wrong"; }
            return `<button class="opt ${cls}" data-act="pick" data-i="${i}" role="radio" aria-checked="${RUN.sel === i}" ${fbk ? "disabled" : ""}><span class="k">${i + 1}</span><span class="grow" ${s.optDe ? 'lang="de" dir="ltr"' : 'dir="auto"'}>${esc(o)}</span></button>`;
          }).join("")}</div></div>`;
      }
      case "article": {
        return `<div class="stack center"><h1 class="prompt-h">${t("q_article")}</h1>
          <div class="learn-card stack">${s.emoji ? `<div class="emoji" aria-hidden="true">${esc(s.emoji)}</div>` : ""}<div class="big-de" lang="de" dir="ltr">${esc(s.word)}</div><div class="muted" dir="auto">${esc(s.gloss)}</div>
          <div class="row" style="justify-content:center">${audioBtn(s.word)}</div></div>
          <div class="art-btns">${["der", "die", "das"].map((a) => { let c = ""; if (fbk) { if (a === s.ans) c = "right"; else if (RUN.sel === a) c = "wrong"; } return `<button class="art-btn ${a} ${c}" data-act="pickArt" data-v="${a}" ${fbk ? "disabled" : ""}>${a}</button>`; }).join("")}</div>
          <p class="xs muted">${t("art_legend")}</p></div>`;
      }
      case "order": {
        return `<div class="stack"><div><h1 class="prompt-h">${t("q_order")}</h1>${s.sub ? `<p class="prompt-sub" dir="auto">${esc(s.sub)}</p>` : ""}</div>
          ${trBlock(s.tr)}
          <div class="slot-line" dir="ltr" aria-label="${t("your_sentence")}">${RUN.ord.length ? RUN.ord.map((ti, k) => `<button class="token" data-act="unorder" data-k="${k}" lang="de" ${fbk ? "disabled" : ""}>${esc(s.tokens[ti])}</button>`).join("") : `<span class="muted small">${t("tap_words")}</span>`}</div>
          <div class="bank" dir="ltr">${s.tokens.map((tk, i) => `<button class="token ${RUN.ord.includes(i) ? "used" : ""}" data-act="order" data-i="${i}" lang="de" ${fbk ? "disabled" : ""}>${esc(tk)}</button>`).join("")}</div>
          ${fbk && s.note ? `<div class="callout"><span class="ico">📏</span><div class="small">${deSpan(s.note)}</div></div>` : ""}</div>`;
      }
      case "type": {
        return `<div class="stack">${s.eyebrow ? `<div class="eyebrow">${esc(s.eyebrow)}</div>` : ""}<div><h1 class="prompt-h">${esc(s.ask)}</h1>${s.sub ? `<p class="prompt-sub">${esc(s.sub)}</p>` : ""}</div>
          ${s.audio ? `<div class="row" style="justify-content:center;padding:8px 0">${audioBtn(s.audio, true)}</div>` : ""}
          ${s.show ? `<div class="card pad center" style="font-size:1.3rem;font-weight:800" dir="auto">${esc(s.show)}</div>` : ""}
          ${s.de ? `<div class="card pad" style="font-size:1.1rem;font-weight:600" lang="de" dir="ltr">${blankify(s.de)}</div>` : ""}
          <input type="text" id="typeIn" aria-label="${esc(s.ask || t("type_here"))}" lang="de" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(RUN.val)}" ${fbk ? "disabled" : ""} placeholder="${esc(t("type_here"))}" style="font-size:1.1rem">
          <div class="row wrap" dir="ltr">${["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"].map((c) => `<button class="token" style="padding:6px 12px" data-act="insChar" data-c="${c}" ${fbk ? "disabled" : ""}>${c}</button>`).join("")}</div>
          ${fbk && s.hint ? `<div class="callout"><span class="ico">💡</span><div class="small">${deSpan(s.hint)}</div></div>` : ""}
          ${fbk && RUN.fb.diff ? `<div class="card pad diff" lang="de" dir="ltr">${RUN.fb.diff}</div>` : ""}</div>`;
      }
      case "match": {
        if (!RUN.match || RUN.match.s !== s) { const ix = s.pairs.map((_, i) => i); RUN.match = { s, l: shuffle(ix), r: shuffle(ix), done: [], sel: null, bad: null, err: 0 }; }
        const m = RUN.match;
        const col = (side, list) => list.map((i) => {
          const p = s.pairs[i], done = m.done.includes(i), sel = m.sel && m.sel.side === side && m.sel.i === i, bad = m.bad && m.bad[side] === i;
          return `<button class="opt ${done ? "right" + (m.fresh === i ? " fresh" : "") : sel ? "sel" : bad ? "wrong" : ""}" data-act="matchPick" data-side="${side}" data-i="${i}" aria-pressed="${!!sel}" ${done || fbk ? "disabled" : ""} ${side === "de" ? 'lang="de" dir="ltr"' : 'dir="auto"'}><span class="grow">${esc(side === "de" ? p.de : p.tr)}</span></button>`;
        }).join("");
        return `<div class="stack">${s.eyebrow ? `<div class="eyebrow">${esc(s.eyebrow)}</div>` : ""}<div><h1 class="prompt-h">${t("q_match")}</h1><p class="prompt-sub">${t("q_match_sub")}</p></div>
          <div class="match-grid"><div class="opts">${col("de", m.l)}</div><div class="opts">${col("tr", m.r)}</div></div></div>`;
      }
      case "flash":
        return `<div class="stack center"><div class="eyebrow">${t("p_flash")} · ${s.n}/${s.of}</div>
          <div class="learn-card stack ${RUN.flip ? "flipped" : ""}">${s.e ? `<div class="emoji" aria-hidden="true">${esc(s.e)}</div>` : ""}
            <div class="big-de" lang="de" dir="ltr">${esc(s.de)}</div>
            <div class="row" style="justify-content:center">${audioBtn(s.de)}</div>
            ${RUN.flip ? `<div style="font-size:1.25rem;font-weight:700" dir="auto">${esc(s.back)}</div>${s.ex ? `<div class="muted">${deSpan(s.ex)}</div>` : ""}` : `<p class="muted small">${t("flash_think")}</p>`}</div></div>`;
      case "speak": {
        return `<div class="stack center"><div class="eyebrow">🎙️ ${t("k_speak")}</div><h1 class="prompt-h">${t("q_speak")}</h1>
          <div class="learn-card stack">${s.e ? `<div class="emoji" aria-hidden="true">${esc(s.e)}</div>` : ""}
            <div class="big-de" lang="de" dir="ltr" style="font-size:clamp(1.3rem,4vw,1.8rem)">${esc(s.de)}</div>
            ${s.tr ? `<div class="muted" dir="auto">${esc(s.tr)}</div>` : ""}
            <div class="row" style="justify-content:center">${audioBtn(s.de)}<button class="icon-btn" data-act="say" data-slow="1" data-t="${esc(s.de)}" aria-label="${t("slow")}" title="${t("slow")}">🐢</button></div></div>
          <div class="row wrap" style="justify-content:center" id="spkCtl">${spkControls()}</div>
          <div id="spkOut" aria-live="polite">${spkResultHTML(s.de)}</div>
          <p class="xs muted">${MIC.supported() ? "" : t("no_mic") + " "}${RECOG.supported() ? t("recog_privacy") : t("no_recog")}</p></div>`;
      }
      case "write": {
        const used = s.connectors.filter((c) => RUN.val.toLowerCase().includes(c.toLowerCase()));
        const n = wc(RUN.val);
        return `<div class="stack"><div class="eyebrow">${t("k_write")}</div><h1 class="prompt-h">${deSpan(s.title)}</h1>
          <p>${s.descDe ? deSpan(s.descDe) : ""}</p>${s.desc && P.ui !== "de" ? `<p class="muted small" lang="en" dir="ltr">${esc(s.desc)}</p>` : ""}
          <div class="row wrap"><span class="small bold">${t("try_use")}:</span>${s.connectors.map((c) => `<span class="chip ${used.includes(c) ? "ok" : ""}" lang="de">${used.includes(c) ? "✓ " : ""}${esc(c)}</span>`).join("")}</div>
          <textarea id="writeIn" aria-label="${esc(t("write_here"))}" lang="de" dir="ltr" placeholder="${esc(t("write_here"))}">${esc(RUN.val)}</textarea>
          <div class="row between small"><span class="${n >= s.minWords ? "" : "muted"}">${t("word_count", { n, m: s.minWords })}</span><button class="btn btn-ghost btn-sm" data-act="toggleSample">${t("show_example")}</button></div>
          <div class="card pad hidden" id="sample"><div class="eyebrow">${t("example")}</div><p style="margin-top:6px">${deSpan(s.sample)}</p></div></div>`;
      }
    }
    return "";
  }
  function mountStep() {
    const s = RUN && RUN.steps[RUN.i]; if (!s) return;
    if (RUN.phase === "answer") {
      if (s.autoplay && s.audio) speak(s.audio);
      else if (s.type === "learn") speak(s.item.de);
      else if (s.type === "listenIntro") speak(s.text);
      else if (s.type === "speak") speak(s.de);
      else if (s.type === "flash" && !RUN.flip) speak(s.de);
      const ti = $("#typeIn"); if (ti) { ti.addEventListener("input", () => { RUN.val = ti.value; updBar(); }); ti.focus(); }
      const wi = $("#writeIn"); if (wi) wi.addEventListener("input", () => { RUN.val = wi.value; refreshWrite(s); });
    } else { const b = $("#nextBtn"); b && b.focus(); }
  }
  function refreshWrite(s) {
    const used = s.connectors.filter((c) => RUN.val.toLowerCase().includes(c.toLowerCase())); const n = wc(RUN.val);
    const host = $("#stepHost"); const chips = host.querySelectorAll(".row.wrap .chip");
    chips.forEach((ch, i) => { const c = s.connectors[i]; const on = used.includes(c); ch.classList.toggle("ok", on); ch.textContent = (on ? "✓ " : "") + c; });
    const cnt = host.querySelector(".row.between span"); if (cnt) { cnt.textContent = t("word_count", { n, m: s.minWords }); cnt.className = n >= s.minWords ? "" : "muted"; }
  }
  function updBar() { const s = RUN.steps[RUN.i], b = $("#actbar"); if (!b) return; b.className = barClass(); b.innerHTML = barHTML(s); fitSpacer(); }
  function updStep() { const h = $("#stepHost"); h.classList.remove("enter"); h.innerHTML = stepHTML(RUN.steps[RUN.i]); updBar(); } // feedback redraw: no entrance replay

  function check() {
    const s = RUN.steps[RUN.i]; if (!ready(s) || RUN.phase !== "answer") return;
    let ok = false, answer = "", answerDe = false, why = "", diff = "", override = false;
    if (s.type === "mcq") {
      ok = RUN.sel === s.ans; if (!ok) { answer = s.opts[s.ans]; answerDe = !!s.optDe; }
      why = s.why ? esc(s.why) : "";
      if (!ok && s.whyWrong && s.whyWrong[RUN.sel]) why = esc(s.whyWrong[RUN.sel]) + (why ? "<br>" + why : "");
      if (s.why && s.whyDe) why = `<span lang="de" dir="ltr">${why}</span>`;
    } else if (s.type === "article") {
      ok = RUN.sel === s.ans; if (!ok) { answer = s.ans + " " + s.word; answerDe = true; }
    } else if (s.type === "order") {
      const got = RUN.ord.map((i) => s.tokens[i]).join(" "), want = s.target.join(" ");
      ok = norm(got) === norm(want); if (!ok) { answer = want; answerDe = true; }
    } else if (s.type === "match") {
      ok = RUN.match.err <= 1; if (RUN.match.err) why = esc(t("match_err", { n: RUN.match.err }));
    } else if (s.type === "flash") {
      ok = RUN.sel === 1; if (!ok) answer = s.back;
    } else if (s.type === "type") {
      const a = normU(RUN.val), alts = [s.ans, ...(s.alts || [])].map(normU), b = alts.find((x) => x === a) || alts[0];
      ok = a === b;
      const close = !ok && !s.exact && b.length > 6 && lev(a, b) <= Math.max(1, Math.round(b.length * 0.06)); // exact: a fix-the-mistake item must be fixed, not nearly
      if (close) ok = true;
      if (!ok || close) { diff = wordDiff(RUN.val, s.ans); }
      if (!ok) { answer = s.ans; answerDe = true; override = !!s.allowOverride; }
      if (close) why = esc(t("almost_typo"));
    }
    RUN.answers.push(ok);
    const sk = seenKeyOf(s); markSeen(sk);
    if (s.srsKey && sk !== "w:" + s.srsKey) markSeen("w:" + s.srsKey); // word-level freshness for the word pickers
    if (s.optKey) markSeen(s.optKey);
    save();
    if (s.srsKey) srs(s.srsKey, ok, s.srsInfo);
    if (s.onAnswer) s.onAnswer(ok);
    if (ok && !RUN.cfg.silent) { RUN.xp += 10; addXP(10); }
    if (!ok && s.type === "mcq" && !RUN.cfg.silent && !RUN.cfg.isReview) recordMistake(s, RUN.cfg);
    if (!ok) RUN.mistakes.push({ ask: s.ask || t("q_" + s.type), q: s.de || s.word || s.show || "", user: userAnswerText(s), correct: answer, why: s.why || s.hint || "" });
    if (RUN.cfg.silent || s.type === "flash") { RUN.phase = "answer"; RUN.lastAdv = 0; return advance(); }
    tone(ok);
    RUN.phase = "feedback";
    RUN.fb = { ok, title: ok ? praise() : t("not_quite"), answer, answerDe, why, diff, override };
    announce(RUN.fb.title + (answer ? ". " + t("correct_answer") + ": " + answer : ""));
    updStep(); mountStep();
    document.dispatchEvent(new CustomEvent("lt:answer", { detail: { ok, xp: ok ? 10 : 0 } })); // for js/motion.js
  }
  function userAnswerText(s) {
    if (s.type === "mcq") return s.opts[RUN.sel];
    if (s.type === "article") return RUN.sel + " " + s.word;
    if (s.type === "order") return RUN.ord.map((i) => s.tokens[i]).join(" ");
    if (s.type === "flash") return t("not_yet");
    if (s.type === "match") return t("match_err", { n: RUN.match ? RUN.match.err : 0 });
    return RUN.val;
  }
  function praise() { const p = t("praise").split("|"); return p[Math.floor(Math.random() * p.length)]; }
  function wordDiff(got, want) {
    const g = got.trim().split(/\s+/), w = want.trim().split(/\s+/);
    const gn = g.map(normU), wn = w.map(normU);
    return w.map((x, i) => (gn.includes(wn[i]) ? esc(x) : `<ins>${esc(x)}</ins>`)).join(" ") +
      (g.some((x, i) => !wn.includes(gn[i])) ? `<div class="xs muted" style="margin-top:6px">${t("you_wrote")}: ${g.map((x, i) => (wn.includes(gn[i]) ? esc(x) : `<del>${esc(x)}</del>`)).join(" ")}</div>` : "");
  }
  function advance() {
    if (!RUN) return;
    if (Date.now() - (RUN.lastAdv || 0) < 300) return; // ignore double clicks on Continue
    RUN.lastAdv = Date.now();
    const s = RUN.steps[RUN.i];
    if (s.type === "write" && RUN.val.trim()) {
      const n = wc(RUN.val);
      P.writings.push({ date: today(), title: s.title, text: RUN.val.slice(0, 4000), words: n });
      if (n >= s.minWords) { RUN.xp += 20; addXP(20); }
    }
    if (s.type === "speak") { spkReset(); markSeen(s.seenKey || "s:" + s.de); }
    if (RUN.cfg.next) { const last = RUN.answers[RUN.answers.length - 1]; const ns = RUN.cfg.next(RUN, last); if (ns) RUN.steps.push(ns); }
    RUN.i++; RUN.phase = "answer"; RUN.sel = null; RUN.ord = []; RUN.val = ""; RUN.fb = null; RUN.flip = false; RUN.match = null;
    const nx = RUN.steps[RUN.i];
    if (nx && nx.type === "type" && nx.prefill) RUN.val = nx.prefill;
    if (RUN.i >= RUN.steps.length) return finishRun();
    rerun(); window.scrollTo(0, 0);
  }
  function finishRun() {
    const r = RUN, c = r.cfg;
    stopSpeech();
    const graded = r.answers.length, score = r.answers.filter(Boolean).length;
    const pct = graded ? Math.round((score / graded) * 100) : 100;
    if (!c.silent) { const bonus = 10 + (graded && score === graded ? 10 : 0); r.xp += bonus; addXP(bonus); }
    if (c.id) { const d = P.done[c.id] || { best: 0, n: 0 }; P.done[c.id] = { best: Math.max(d.best || 0, pct), n: (d.n || 0) + 1, date: today() }; }
    const extra = c.onFinish ? c.onFinish(r, pct) : null;
    save();
    LAST = { title: c.title, titleDe: c.titleDe, kind: c.kind, id: c.id, pct, score, graded, xp: r.xp, secs: Math.round((Date.now() - r.start) / 1000), mistakes: r.mistakes, extra, silent: c.silent };
    RUN = null;
    go("#/result");
  }
  function recordMistake(s, cfg) {
    P.mistakes = P.mistakes.filter((m) => m.key !== (s.key || s.ask + s.de));
    P.mistakes.push({ key: s.key || (s.ask + (s.de || "")), title: cfg.title, ask: s.ask, de: s.de || "", show: s.show || "", tr: s.tr || "", opts: s.opts, ans: s.ans, optDe: !!s.optDe, why: s.why || "", whyDe: !!s.whyDe, date: today(), audio: s.audio || "" });
    if (P.mistakes.length > 60) P.mistakes = P.mistakes.slice(-60);
  }

  /* ---------------------------------------------------------- result */
  VIEWS.result = function () {
    if (!LAST) { setTimeout(() => location.replace("#/home"), 0); return ""; }
    const L = LAST;
    if (L.kind === "placement") return placementResultHTML(L);
    const medal = L.pct >= 90 ? "🏆" : L.pct >= 70 ? "🎉" : L.pct >= 50 ? "👍" : "💪";
    const head = L.pct >= 90 ? t("res_great") : L.pct >= 70 ? t("res_good") : L.pct >= 50 ? t("res_ok") : t("res_try");
    const nxt = nextItem();
    const lvCheck = () => { if (CUR === "result" && LAST === L) checkLevelUp(); };
    const cheer = () => document.dispatchEvent(new CustomEvent("lt:celebrate"));
    if (L.pct >= 90 && L.graded) MOUNT = () => { confetti(); cheer(); setTimeout(lvCheck, 900); }; else MOUNT = () => { if (L.pct >= 50) cheer(); setTimeout(lvCheck, 600); };
    const mm = Math.floor(L.secs / 60), ss = String(L.secs % 60).padStart(2, "0");
    return `<div class="act-wrap stack">
      <div class="card result-hero stack-sm"><div class="medal">${medal}</div><h1 class="page-title">${head}</h1><p class="muted">${L.title ? (L.titleDe === false ? esc(L.title) : deSpan(L.title)) : ""}</p></div>
      <div class="kpis">
        <div class="kpi"><b>${L.graded ? L.score + "/" + L.graded : "✓"}</b><span>${t("correct")}</span></div>
        <div class="kpi"><b style="color:var(--gold)">+${L.xp}</b><span>XP</span></div>
        <div class="kpi"><b>${mm}:${ss}</b><span>${t("time")}</span></div>
      </div>
      ${L.extra ? L.extra : ""}
      ${L.mistakes.length ? `<div class="card pad"><div class="section-title">🩹 ${t("review_these")}</div>
        ${L.mistakes.map((m) => `<div class="list-item" style="align-items:flex-start"><span style="font-size:1.2rem">❌</span><div class="grow small stack-sm">
          <div class="bold" dir="auto">${esc(m.ask)}</div>${m.q ? `<div>${deSpan(m.q)}</div>` : ""}
          <div><span class="muted">${t("you_said")}:</span> <span style="color:var(--bad)" dir="auto">${esc(m.user || "–")}</span></div>
          ${m.correct ? `<div><span class="muted">${t("correct_answer")}:</span> <b style="color:var(--ok)" dir="auto">${esc(m.correct)}</b></div>` : ""}
          ${m.why ? `<div class="muted" dir="auto">${esc(m.why)}</div>` : ""}</div></div>`).join("")}</div>` : ""}
      <div class="row wrap" style="justify-content:center">
        ${nxt ? `<button class="btn btn-primary btn-lg" data-act="open" data-id="${esc(nxt.id)}">${t("next_lesson")} ${ic("chev", "flip-x")}</button>` : ""}
        ${L.id ? `<button class="btn btn-line btn-lg" data-act="open" data-id="${esc(L.id)}">${ic("replay")} ${t("again")}</button>` : ""}
        <a class="btn btn-ghost btn-lg" href="#/home">${t("nav_home")}</a>
      </div>
    </div>`;
  };
  /* a level is passed when its level test (checkpoint "final") reached 70 %, or the learner chose "I know this level" */
  const levelPassed = (lv) => ((P.done["ck:" + lv + ":final"] || {}).best || 0) >= 70 || !!P.done["ovr:" + lv];
  function checkLevelUp() {
    const lv = P.level, i = lvIdx(lv);
    if (i >= LEVELS.length - 1 || P.asked[lv]) return;
    const st = levelStats(lv, true);
    if (st.pct >= 0.8 && levelPassed(lv)) {
      P.asked[lv] = true; save();
      const nl = LEVELS[i + 1];
      modal(`<div class="stack center"><div style="font-size:3.5rem">🚀</div><h2 style="font-size:1.4rem">${t("lvlup_title", { lv })}</h2>
        <p class="muted">${t("lvlup_text", { nl, name: levelName(nl) })}</p>
        <div class="row" style="justify-content:center"><button class="btn btn-line" data-act="modalClose">${t("stay")}</button><button class="btn btn-primary" data-act="modalOk">${t("move_up", { nl })}</button></div></div>`,
        { ok: () => { setLevel(nl); confetti(); go("#/learn/" + nl); } });
    }
  }

  /* ---------------------------------------------------------- activity builders */
  function openItem(id) {
    const [k, ...rest] = id.split(":"); const v = rest.join(":");
    if (k === "r") return go("#/read/" + encodeURIComponent(v));
    if (k === "b") { const b = X.basics.find((x) => x.id === v); if (b) return startRun(basicsRun(b)); }
    if (k === "v") { const [lv, i] = v.split(":"); return startRun(wordsRun(lv, +i)); }
    if (k === "tw") { const [tid, i] = v.split(":"), th = THEMES.find((x) => x.id === tid), c = th && chunkEven(th.list, 7)[+i]; if (c) return startRun(wordsRun(th.lv, +i, c, th)); }
    if (k === "h") { for (const lv of LEVELS) { const tr = (M.listening[lv] || []).find((x) => x.id === v); if (tr) return startRun(listenRun(tr, lv)); } }
    if (k === "g" && M.grammar[v]) return startRun(grammarRun(v));
    if (k === "w") { const [wl, wk] = v.split(":"); if (M.writing[wl] && (+wk || 0) < writeSets(wl)) return startRun(writeRun(wl, +wk || 0)); }
    if (k === "s" && LEVELS.includes(v)) return startRun(speakRun(v));
    if (k === "e") return go("#/exam/" + encodeURIComponent(v));
    if (EXT.items[k]) return EXT.items[k](v);
    if (k === "gt") { const g = (window.LT_GTOPICS || []).find((x) => x.id === v); if (g) return startRun(topicRun(g)); }
    if (k === "d") { const [lv, ty, n] = v.split(":"); const f = { match: matchRun, trans: transRun, plural: pluralRun, verbs: verbRun }[ty]; if (f && LEVELS.includes(lv)) { DRILL_N = +n || 0; return startRun(f(lv)); } }
    toast(t("not_found"));
  }

  /* pronunciation practice: short phrases at the learner's level */
  function speakPhrases(lv, n) {
    const out = [];
    if (lv === "A0") X.basics.forEach((b) => b.items.forEach((it) => { if (/\s/.test(it.de) || it.de.length > 3) out.push({ de: it.de, tr: glossOf(it), e: it.e }); }));
    else {
      (M.words[lv] || []).forEach((w) => { if (w.ex && wc(w.ex) <= 12) out.push({ de: w.ex, tr: (w.art ? w.art + " " : "") + w.word + " – " + glossOf(WORD_BY_KEY.get(w.word) || w, w.word) }); });
      PASSAGES.filter((p) => p.level === lv && !p.custom).forEach((p) => p.paragraphs.forEach((para) => (para.match(/[^.!?]+[.!?]/g) || []).forEach((s) => { s = s.trim(); if (wc(s) >= 4 && wc(s) <= 11 && !/[„“"]/.test(s)) out.push({ de: s, tr: "" }); })));
    }
    return shuffle(pickFresh(out, n, (o) => "s:" + o.de));
  }
  function speakRun(lv) {
    const steps = [{ type: "intro", icon: "🎙️", title: t("speak_title", { lv }), text: t("speak_intro"), tip: t("speak_tip") }];
    speakPhrases(lv, 6).forEach((p) => steps.push({ type: "speak", de: p.de, tr: p.tr, e: p.e }));
    return { id: "s:" + lv, title: t("speak_title", { lv }), titleDe: false, kind: "speak", steps };
  }

  function basicsRun(b) {
    const g = (it) => glossOf(it);
    const steps = [{ type: "intro", icon: b.e, title: loc(b.title), text: loc(b.intro), tip: loc(b.tip) }];
    b.items.forEach((it, i) => steps.push({ type: "learn", item: it, n: i + 1, of: b.items.length }));
    const pool = b.items, quiz = [];
    shuffle(pickFresh(pool, Math.min(8, pool.length), (it) => "basic:" + it.de)).forEach((it, i) => {
      const others = sample(pool.filter((x) => x !== it && g(x) !== g(it)), 3);
      const key = "basic:" + it.de;
      const info = { art: it.art || null, en: it.en, ar: it.ar, e: it.e, level: "A0" };
      const word = it.art ? it.de.replace(/^(der|die|das) /, "") : it.de;
      const srsKey = word;
      if (b.articles && it.art && i % 2 === 0) { quiz.push({ type: "article", graded: true, word, emoji: it.e, gloss: g(it), ans: it.art, srsKey, srsInfo: info, seenKey: key }); return; }
      const kinds = b.numbers ? ["listenNum", "meaning", "listenNum", "reverse"] : ["meaning", "listen", "reverse"];
      const kd = kinds[i % kinds.length];
      if (kd === "meaning") quiz.push(mcq({ key, ask: t("q_meaning"), de: it.de, deBig: true, audio: it.de, autoplay: true, opts: [g(it), ...others.map(g)], ans: 0, srsKey, srsInfo: info }));
      else if (kd === "reverse") quiz.push(mcq({ key, ask: t("q_reverse"), show: (it.e ? it.e + "  " : "") + g(it), opts: [it.de, ...others.map((o) => o.de)], optDe: true, ans: 0, srsKey, srsInfo: info }));
      else if (kd === "listen") quiz.push(mcq({ key, ask: t("q_listen"), audio: it.de, autoplay: true, bigPlay: true, opts: [it.de, ...others.map((o) => o.de)], optDe: true, ans: 0, srsKey, srsInfo: info }));
      else quiz.push(mcq({ key, ask: t("q_listen_num"), audio: it.de, autoplay: true, bigPlay: true, opts: [it.en, ...others.map((o) => o.en)], ans: 0, two: true, srsKey, srsInfo: info }));
    });
    (b.drills || []).forEach((d) => quiz.push(mcq({ key: "drill:" + d.q, ask: t("q_fill"), de: d.q, audio: d.q.replace("___", d.a), tr: loc(d.t), opts: d.o, ans: d.o.indexOf(d.a), optDe: true, two: true })));
    (b.orders || []).forEach((o) => quiz.push({ type: "order", graded: true, tokens: shuffleNotSame(o.tokens), target: o.tokens, tr: loc(o.t) }));
    // say it yourself: two phrases from this lesson
    shuffle(pickFresh(pool.filter((it) => !b.numbers || it.de.length > 4), 2, (it) => "s:" + it.de)).forEach((it) => quiz.push({ type: "speak", de: it.de, tr: glossOf(it), e: it.e }));
    return {
      id: "b:" + b.id, title: loc(b.title), titleDe: false, kind: "basics", steps: steps.concat(quiz),
      onFinish: () => {
        b.items.forEach((it) => { const w = it.art ? it.de.replace(/^(der|die|das) /, "") : it.de; addToDeck(w, { art: it.art || null, en: it.en, ar: it.ar, e: it.e, level: "A0" }); });
        if (P.rating < 300 && (P.done["b:" + b.id] || {}).n === 1) P.rating = Math.min(300, P.rating + 13);
        return null;
      },
    };
  }
  function shuffleNotSame(a) { if (a.length < 2) return a.slice(); let s; do { s = shuffle(a); } while (s.join() === a.join()); return s; }

  function wordsRun(lv, idx, given, th) {
    const list = given || chunkEven(M.words[lv] || [], 6)[idx] || [];
    let pool = WORDS.filter((w) => w.level === lv);
    if (pool.length < 4) pool = WORDS.slice();
    const artOf = (w) => (["der", "die", "das"].includes(w.art) ? w.art : "");
    const steps = list.map((w, i) => ({ type: "learn", item: { de: wLabel(w), art: artOf(w) || null, plOnly: !!w.plOnly, en: w.en, ar: w.ar || X.arWords[w.word], ex: w.ex }, n: i + 1, of: list.length }));
    const quiz = [];
    list.forEach((w) => {
      const W = WORD_BY_KEY.get(w.word) || w;
      const others = sample(pool.filter((x) => x.key !== w.word && glossOf(x) !== glossOf(W, w.word)), 3);
      const a = artOf(w), de = wLabel(w);
      const info = { art: a || null, en: w.en, ar: w.ar || X.arWords[w.word], level: lv, ex: w.ex };
      quiz.push(mcq({ key: "w:" + w.word, ask: t("q_meaning"), de, deBig: true, audio: de, opts: [glossOf(W, w.word), ...others.map((o) => glossOf(o))], ans: 0, srsKey: w.word, srsInfo: info }));
      if (a) quiz.push({ type: "article", graded: true, word: w.word, gloss: glossOf(W, w.word), ans: a, srsKey: w.word, srsInfo: info });
    });
    const tail = [];
    if (lvIdx(lv) <= 3) { const ex = list.find((w) => w.ex && wc(w.ex) <= 12); if (ex) tail.push({ type: "speak", de: ex.ex, tr: de2(ex) }); }
    function de2(w) { return wLabel(Object.assign({ art: artOf(w) }, w)) + " – " + glossOf(WORD_BY_KEY.get(w.word) || w, w.word); }
    const title = th ? loc(th.title) + " · " + lv : t("word_set", { n: idx + 1 }) + " · " + lv;
    return { id: th ? `tw:${th.id}:${idx}` : `v:${lv}:${idx}`, title, titleDe: false, kind: "words", steps: steps.concat(shuffle(quiz), tail) };
  }

  function listenRun(tr, lv) {
    const steps = [{ type: "listenIntro", title: tr.title, text: tr.transcript }];
    const parts = listenParts(tr, ((P.done["h:" + tr.id] || {}).n || 0) + 1);
    tr.questions.forEach((q, i) => steps.push(mcq({ key: tr.id + "_" + i, ask: t("q_listen_q"), de: q.stem, tr: stemTr(q, tr.id + "_" + i), listenAgain: tr.transcript, opts: q.options, ans: q.correct, optDe: true, why: q.explanation, whyDe: true })));
    if (parts.opts && parts.target) steps.push(mcq({ key: tr.id + "_cloze_" + gramHash(parts.before + parts.target + parts.after), ask: t("q_cloze"), de: parts.before + "___" + parts.after, listenAgain: parts.before + parts.target + parts.after, opts: parts.opts, ans: parts.opts.indexOf(parts.target), optDe: true, two: true }));
    if (parts.dict) steps.push({ type: "type", graded: true, ask: t("q_dictation"), sub: t("q_dictation_sub"), audio: parts.dict, autoplay: true, ans: parts.dict });
    return { id: "h:" + tr.id, title: tr.title, kind: "listen", steps, onFinish: () => `<div class="card pad stack-sm"><div class="section-title">📝 ${t("transcript")}</div><div class="row" style="align-items:flex-start">${audioBtn(tr.transcript)}<p>${deSpan(tr.transcript)}</p></div></div>` };
  }

  function grammarRun(lv) {
    const g = M.grammar[lv];
    const terms = X.glossary.filter((x) => x.lvl === lv);
    const steps = [{ type: "rule", lv, title: g.ruleTitle, text: g.ruleSummary, terms }];
    // Hand-written drills the learner has not seen yet come first; generated drills fill the run up to GRAM_RUN.
    const hand = [...(g.caseDrills || []), ...(g.verbDrills || [])].filter((d) => d && Array.isArray(d.options) && d.options.includes(d.correct));
    const gk = (d) => "g:" + lv + ":" + gramHash(d.sentence);
    const handRun = rankFresh(hand, gk).filter((d) => seenOf(gk(d)).n === 0).slice(0, GRAM_RUN);
    const need = GRAM_RUN - handRun.length;
    const gen = [];
    if (need > 0 && window.LT_GEN) {
      const cands = [];
      for (let k = 0; k < need * 3; k++) { const d = LT_GEN.next(lv, Math.random); if (d) cands.push(d); }
      gen.push(...pickFresh(cands, need, (d) => d.key));
    }
    handRun.forEach((d) => steps.push(mcq({ key: gk(d), eyebrow: d.title, ask: d.prompt || t("q_fill"), de: d.sentence, opts: d.options, ans: d.options.indexOf(d.correct), optDe: true, two: true, why: d.explanation, whyDe: true })));
    gen.forEach((d) => steps.push(mcq({ key: d.key, eyebrow: "✨ " + t("gen_chip") + " · " + d.title, ask: t("q_fill"), de: d.sentence, opts: d.options, ans: d.options.indexOf(d.correct), optDe: true, two: true, why: d.explanation, whyDe: true })));
    return { id: "g:" + lv, title: g.ruleTitle, kind: "grammar", steps };
  }

  /* grammar topics (js/grammar-topics.js): a short explanation in the learner's language, then five gap sentences */
  function topicRun(g) {
    const steps = [{ type: "intro", icon: "🧩", title: g.title, text: loc(g.text), tip: (g.ex || []).join("  ·  ") }];
    shuffle(g.drills.map((d, i) => [d, i])).forEach(([d, i]) => steps.push(mcq({ key: "gt:" + g.id + ":" + i, eyebrow: g.title, ask: t("q_fill"), de: d[0], opts: d[1], ans: d[2], optDe: true, two: d[1].every((o) => o.length < 26), why: d[3], whyDe: true })));
    return { id: "gt:" + g.id, title: g.title, kind: "grammar", steps };
  }
  /* The writing practice of a level comes in sets: 3 word-order items, 2 fix-the-mistake items and 1 short text each. */
  function writeSets(lv) { const w = M.writing[lv] || {}; return Math.max(1, Math.ceil(aOf(w.scrambles).length / WSET.sc), Math.ceil(aOf(w.errors).length / WSET.er), aOf(w.prompts).length); }
  function writeRun(lv, k) {
    k = k || 0; const w = M.writing[lv]; const steps = [];
    aOf(w.scrambles).slice(k * WSET.sc, (k + 1) * WSET.sc).forEach((s) => steps.push({ type: "order", graded: true, sub: P.ui === "en" ? s.promptEn : "", tokens: shuffleNotSame(s.tokens), target: s.tokens, note: s.ruleNote }));
    aOf(w.errors).slice(k * WSET.er, (k + 1) * WSET.er).forEach((e) => steps.push({ type: "type", graded: true, ask: t("q_fix"), sub: t("q_fix_sub"), de: e.flawed, prefill: e.flawed, ans: e.correct, hint: e.hint, allowOverride: true }));
    aOf(w.prompts).slice(k, k + 1).forEach((p) => steps.push({ type: "write", title: p.title, descDe: p.descDe, desc: p.descEn, connectors: p.connectors, sample: p.sampleText, minWords: MIN_WORDS[lv] || 20 }));
    return { id: k ? `w:${lv}:${k}` : "w:" + lv, title: t("write_title", { lv }) + (k ? " · " + (k + 1) : ""), titleDe: false, kind: "write", steps };
  }

  /* Review questions (Phase 2). Per word: the least recently used question type; distractors that look
     alike (same article group, different gloss); an option set already shown is redrawn when possible. */
  const glossR = (x) => (P.ui === "ar" ? (x.ar || x.en) : x.en);
  const deR = (x) => (x.art ? x.art + " " : "") + x.key;
  function exampleBlank(key, ex) {
    if (!ex || !key || wc(ex) > 14) return null;
    const re = new RegExp("(?<!\\p{L})" + key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?!\\p{L})", "u");
    return re.test(ex) ? ex.replace(re, "___") : null;
  }
  function pickOthers(w, pool, n) {
    const same = [], rest = [], taken = new Set([glossR(w)]), out = [];
    for (const x of shuffle(pool)) { if (x.key !== w.key) (!!x.art === !!w.art ? same : rest).push(x); }
    for (const x of same.concat(rest)) { if (out.length >= n) break; const g = glossR(x); if (taken.has(g)) continue; taken.add(g); out.push(x); }
    return out;
  }
  function reviewStep(w, ty, pool, blank) {
    const info = { art: w.art || null, en: w.en, ar: w.ar, level: w.level, e: w.e };
    const srsKey = w.key, seenKey = "w:" + w.key + ":" + ty, gl = glossR(w);
    if (ty === "article") return { type: "article", graded: true, word: w.key, emoji: w.e, gloss: gl, ans: w.art, srsKey, srsInfo: info, seenKey };
    if (ty === "spell") return { type: "type", graded: true, ask: t("q_spell"), show: gl, ans: w.key, srsKey, srsInfo: info, seenKey };
    let pick = null;
    for (let a = 0; a < 6 && !pick; a++) {
      const others = pickOthers(w, pool, 3);
      const opts = ty === "meaning" ? [gl, ...others.map(glossR)]
        : ty === "reverse" ? [deR(w), ...others.map(deR)] : [w.key, ...others.map((x) => x.key)];
      const optKey = "os:" + w.key + ":" + ty + ":" + gramHash(opts.slice().sort().join("|"));
      if (!pick || seenOf(optKey).n === 0) pick = { opts, optKey };
      if (seenOf(optKey).n === 0) break;
    }
    const base = { ans: 0, srsKey, srsInfo: info, seenKey, optKey: pick.optKey, opts: pick.opts };
    if (ty === "meaning") return mcq(Object.assign(base, { ask: t("q_meaning"), de: deR(w), deBig: true, audio: deR(w), autoplay: true }));
    if (ty === "reverse") return mcq(Object.assign(base, { ask: t("q_reverse"), show: (w.e ? w.e + "  " : "") + gl, optDe: true }));
    return mcq(Object.assign(base, { ask: t("q_fill"), de: blank, optDe: true }));
  }
  function reviewRun() {
    const cap = Math.max(1, lvIdx(P.level));
    const dueNow = dueWords();
    const dueKeys = new Set(dueNow.map((d) => d.key));
    const soon = Object.entries(P.deck).filter(([k, d]) => !dueKeys.has(k) && d.due <= addDays(1)).map(([k, d]) => Object.assign({ key: k }, d));
    // due words first, then words due within a day, then fresh words when the deck has nothing to review
    let list = pickFresh(dueNow, 12, (w) => "w:" + w.key);
    if (list.length < 12) list = list.concat(pickFresh(soon, 12 - list.length, (w) => "w:" + w.key));
    if (!list.length) {
      const base = WORDS.filter((w) => lvIdx(w.level) <= Math.max(lvIdx(P.level), 1) && (P.level === "A0" ? w.level === "A0" : true));
      list = pickFresh(base, 8, (w) => "w:" + w.key).map((w) => ({ key: w.key, art: w.art, en: w.en, ar: w.ar, e: w.e, level: w.level }));
      list.forEach((d) => addToDeck(d.key, { art: d.art, en: d.en, ar: d.ar, e: d.e, level: d.level }));
    }
    list = shuffle(list);
    const pool = Object.entries(P.deck).map(([k, d]) => Object.assign({ key: k }, d))
      .concat(WORDS.map((w) => ({ key: w.key, art: w.art, en: w.en, ar: w.ar, e: w.e, level: w.level, ex: w.ex })))
      .filter((x) => lvIdx(x.level || "A1") <= cap);
    const steps = list.map((w) => {
      const full = Object.assign({}, w, { ex: w.ex || ((WORD_BY_KEY.get(w.key) || {}).ex) });
      const blank = exampleBlank(full.key, full.ex);
      const types = ["meaning", "reverse", "spell"];
      if (full.art) types.push("article");
      if (blank) types.push("gap");
      const ty = pickFresh(types, 1, (x) => "w:" + full.key + ":" + x)[0];
      return reviewStep(full, ty, pool, blank);
    });
    return { id: null, title: t("review_words"), titleDe: false, kind: "review", isReview: true, steps };
  }
  function mistakesRun() {
    const list = pickFresh(P.mistakes, 10, (m) => m.key || m.ask); // practised longest ago first
    const steps = list.map((m) => Object.assign(mcq({ key: m.key, ask: m.ask, de: m.de, show: m.show, tr: m.tr, audio: m.audio, opts: m.opts, ans: m.ans, optDe: m.optDe, why: m.why, whyDe: m.whyDe, two: m.opts.every((o) => o.length < 24), eyebrow: m.title }),
      { onAnswer: (ok) => { if (ok) P.mistakes = P.mistakes.filter((x) => x.key !== m.key); } }));
    return { id: null, title: t("fix_mistakes"), titleDe: false, kind: "review", isReview: true, steps };
  }
  function artRun() {
    let pool = WORDS.filter((w) => w.art && (P.level === "A0" ? w.level === "A0" : lvIdx(w.level) <= lvIdx(P.level)));
    if (pool.length < 10) pool = WORDS.filter((w) => w.art);
    // Wiktionary nouns widen the pool once the hand-made words have all been seen.
    if (P.level !== "A0" && typeof ON !== "undefined") {
      const have = new Set(pool.map((w) => w.key));
      const extra = ON.filter((n) => !have.has(n.w) && lvIdx(n.lv) <= lvIdx(P.level)).map((n) => ({ key: n.w, art: n.art, en: n.en, ar: "", level: n.lv }));
      if (pool.filter((w) => seenOf("w:" + w.key).n === 0).length < 10) pool = pool.concat(extra);
    }
    const steps = shuffle(pickFresh(pool, 10, (w) => "w:" + w.key)).map((w) => ({ type: "article", graded: true, word: w.key, emoji: w.e, gloss: glossOf(w), ans: w.art, srsKey: w.key, srsInfo: { art: w.art, en: w.en, ar: w.ar, level: w.level, e: w.e } }));
    return { id: null, title: "der · die · das", titleDe: false, kind: "review", isReview: true, steps };
  }
  function builderRun() {
    const lvls = P.level === "A0" ? ["A1"] : LEVELS.slice(1, lvIdx(P.level) + 1);
    let all = []; lvls.forEach((l) => ((M.writing[l] || {}).scrambles || []).forEach((s) => all.push(s)));
    X.basics.forEach((b) => (b.orders || []).forEach((o) => all.push({ tokens: o.tokens, tr: loc(o.t) })));
    const steps = shuffle(pickFresh(all, 6, (s) => "o:" + s.tokens.join(" ").slice(0, 100))).map((s) => ({ type: "order", graded: true, sub: P.ui === "en" ? s.promptEn || "" : "", tr: s.tr, tokens: shuffleNotSame(s.tokens), target: s.tokens, note: s.ruleNote }));
    return { id: null, title: t("p_builder"), titleDe: false, kind: "review", steps };
  }

  /* Open sentence bank: Tatoeba sentences (CC BY 2.0 FR) and Wiktionary nouns/verbs (CC BY-SA 4.0) from js/open-data.js. */
  const OPEN = window.LT_OPEN || { s: [], n: [], v: [] };
  const OS = OPEN.s.map(([lv, de, en, ar, id]) => ({ lv, de, en, ar, id }));
  const ON = OPEN.n.map(([w, art, pl, en, lv]) => ({ w, art, pl, en, lv }));
  const OV = OPEN.v.map(([inf, s3, pt, pp, aux, en, lv]) => ({ inf, s3, pt, pp, aux, en, lv }));
  { // hand-checked theme nouns win over the frequency import (article, plural, gloss; the lower level)
    const byW = new Map(ON.map((n) => [n.w, n]));
    THEMES.forEach((th) => th.list.forEach((w) => {
      if (!w.art) return;
      const n = byW.get(w.word);
      if (!n) { const x = { w: w.word, art: w.art, pl: w.pl, en: w.en, lv: th.lv, own: true }; ON.push(x); byW.set(w.word, x); return; }
      Object.assign(n, { art: w.art, pl: w.pl, en: w.en });
      if (lvIdx(th.lv) < lvIdx(n.lv)) n.lv = th.lv;
    }));
  }
  const openLv = () => (P.level === "A0" ? "A1" : P.level);
  const nearLv = (arr, lv) => { const i = lvIdx(lv); const a = arr.filter((x) => Math.abs(lvIdx(x.lv) - i) <= 0 || (i >= 1 && lvIdx(x.lv) === i - 1)); return a.length >= 12 ? a : arr; };
  const trOf = (s) => (P.ui === "ar" && s.ar ? s.ar : s.en);
  const tatoeba = (s) => "Tatoeba #" + s.id;
  function openGap(s, nouns) {
    const tk = s.de.match(/[\p{L}]+/gu) || [];
    const hit = shuffle(tk.slice(1)).find((w) => nouns.has(w));
    if (!hit) return null;
    const n = nouns.get(hit);
    const others = sample(ON.filter((x) => x.w !== hit && x.lv === n.lv && x.art === n.art), 3).map((x) => x.w);
    if (others.length < 3) return null;
    const re = new RegExp("(?<!\\p{L})" + hit + "(?!\\p{L})", "u");
    return { sentence: s.de.replace(re, "___"), ans: hit, opts: shuffle([hit, ...others]) };
  }
  function openRun() {
    const lv = openLv();
    const pool = nearLv(OS, lv), nouns = new Map(ON.map((n) => [n.w, n]));
    const kinds = ["translate", "gap", "order", "meaning", "gap", "dictation", "plural", "translate", "perfect", "order"];
    const picks = shuffle(pickFresh(pool, 14, (s) => "t:" + s.id));
    const steps = []; let i = 0;
    for (const kd of kinds) {
      if (kd === "plural") {
        const n = pickFresh(nearLv(ON, lv).filter((x) => x.pl && x.pl !== x.w), 1, (x) => "on:" + x.w + ":pl")[0]; if (!n) continue;
        const fake = [...new Set([n.w + "e", n.w + "en", n.w + "s", n.w + "er", n.w.replace(/([aou])/, (m) => ({ a: "ä", o: "ö", u: "ü" })[m]) + "e"])].filter((x) => x !== n.pl && x !== n.w);
        const opts = shuffle(["die " + n.pl, ...sample(fake, 3).map((x) => "die " + x)]);
        steps.push(mcq({ key: "on:" + n.w + ":pl", eyebrow: n.own ? "🗂️ Lesan" : "📖 Wiktionary", ask: t("q_plural"), de: n.art + " " + n.w, show: n.en, opts, ans: opts.indexOf("die " + n.pl), optDe: true, two: true, srsKey: n.w, srsInfo: { art: n.art, en: n.en, level: n.lv } }));
        continue;
      }
      if (kd === "perfect") {
        const v = pickFresh(nearLv(OV, lv).filter((x) => x.pp && x.inf !== x.pp), 1, (x) => "ov:" + x.inf)[0]; if (!v) continue;
        const reg = "ge" + v.inf.replace(/en$|n$/, "") + "t";
        const pp = [...new Set([v.pp, reg, "ge" + v.inf, v.pp.replace(/^ge/, "")])].filter((x) => x);
        const opts = [];
        ["hat", "ist"].forEach((a) => pp.slice(0, 2).forEach((p) => opts.push(a + " " + p)));
        const right = (v.aux === "sein" ? "ist " : "hat ") + v.pp;
        if (!opts.includes(right)) opts[0] = right;
        // a verb that takes both auxiliaries (fahren) would have two right answers: drop the other one
        const other = (v.aux === "sein" ? "hat " : "ist ") + v.pp;
        const o = shuffle([...new Set(opts)].filter((x) => v.aux !== "both" || x !== other));
        steps.push(mcq({ key: "ov:" + v.inf, eyebrow: "📖 Wiktionary", ask: t("q_perfect"), de: "er/sie " + v.s3 + " → er/sie ___", show: v.inf + " – " + v.en, opts: o, ans: o.indexOf(right), optDe: true, two: true }));
        continue;
      }
      const s = picks[i++]; if (!s) break;
      const key = "t:" + s.id + ":" + kd, eb = "🌍 " + tatoeba(s);
      if (kd === "translate" || kd === "meaning") {
        const others = sample(pool.filter((x) => x !== s && Math.abs(x.de.length - s.de.length) < 25), 3);
        if (kd === "translate") steps.push(mcq({ key, eyebrow: eb, ask: t("q_reverse"), show: trOf(s), opts: [s.de, ...others.map((x) => x.de)], ans: 0, optDe: true }));
        else steps.push(mcq({ key, eyebrow: eb, ask: t("q_meaning"), de: s.de, audio: s.de, autoplay: true, opts: [trOf(s), ...others.map(trOf)], ans: 0 }));
      } else if (kd === "gap") {
        const g = openGap(s, nouns);
        if (g) steps.push(mcq({ key, eyebrow: eb, ask: t("q_fill"), de: g.sentence, tr: trOf(s), audio: s.de, opts: g.opts, ans: g.opts.indexOf(g.ans), optDe: true, two: true }));
        else steps.push({ type: "speak", de: s.de, tr: trOf(s) });
      } else if (kd === "order") {
        const tk = s.de.replace(/[.!?]$/, "").split(/\s+/);
        if (tk.length >= 3 && tk.length <= 9) steps.push({ type: "order", graded: true, tr: trOf(s), tokens: shuffleNotSame(tk), target: tk, seenKey: key });
        else steps.push(mcq({ key, eyebrow: eb, ask: t("q_meaning"), de: s.de, audio: s.de, opts: [trOf(s), ...sample(pool.filter((x) => x !== s), 3).map(trOf)], ans: 0 }));
      } else if (kd === "dictation") {
        steps.push({ type: "type", graded: true, ask: t("q_dictation"), sub: t("q_dictation_sub"), audio: s.de, autoplay: true, ans: s.de, seenKey: key });
      }
    }
    picks.slice(0, i).forEach((s) => markSeen("t:" + s.id));
    return { id: null, title: t("p_open"), titleDe: false, kind: "review", steps };
  }

  /* ---------------------------------------------------------- more practice modes
     All built from data the app already ships (WORDS, the deck, Tatoeba, Wiktionary), so they add no download size. */
  function lvWords(only) {
    if (only) { // this level's words first; easier levels fill up a short list
      const p = WORDS.filter((w) => w.en && w.level === only);
      if (p.length >= 20 || only === "A0") return p;
      return p.concat(shuffle(WORDS.filter((w) => w.en && lvIdx(w.level) < lvIdx(only))).slice(0, 20 - p.length));
    }
    const cap = Math.max(1, lvIdx(P.level));
    const pool = WORDS.filter((w) => w.en && (P.level === "A0" ? lvIdx(w.level) <= 1 : lvIdx(w.level) <= cap));
    return pool.length >= 24 ? pool : WORDS.filter((w) => w.en);
  }
  const uniqBy = (arr, f) => { const s = new Set(); return arr.filter((x) => { const k = f(x); if (s.has(k)) return false; s.add(k); return true; }); };
  function matchRun(lv) {
    const words = uniqBy(pickFresh(lvWords(lv), 40, (w) => "w:" + w.key), glossR).slice(0, 20);
    const steps = [];
    for (let r = 0; r + 5 <= words.length && steps.length < 4; r += 5) {
      const grp = words.slice(r, r + 5);
      grp.forEach((w) => markSeen("w:" + w.key));
      steps.push({ type: "match", graded: true, seenKey: "m:" + gramHash(grp.map((w) => w.key).join("|")), pairs: grp.map((w) => ({ de: deR(w), tr: glossR(w) })) });
    }
    return { id: lv ? DRILL_ID(lv, "match") : null, title: t("p_match") + (lv ? " · " + lv : ""), titleDe: false, kind: lv ? "drill" : "review", steps };
  }
  function flashRun() {
    const due = dueWords();
    let list = pickFresh(due, 12, (w) => "w:" + w.key);
    if (list.length < 12) list = list.concat(pickFresh(lvWords().filter((w) => !list.some((x) => x.key === w.key)), 12 - list.length, (w) => "w:" + w.key));
    const steps = shuffle(list).map((w, i) => {
      const full = WORD_BY_KEY.get(w.key) || w;
      return { type: "flash", graded: true, de: deR(w), back: glossR(Object.assign({}, full, w)), ex: full.ex, e: w.e || full.e, n: i + 1, of: list.length, srsKey: w.key, seenKey: "fc:" + w.key, srsInfo: { art: w.art || null, en: w.en || full.en, ar: w.ar || full.ar, level: w.level || full.level, e: w.e || full.e } };
    });
    return { id: null, title: t("p_flash"), titleDe: false, kind: "review", steps };
  }
  function speedRun() {
    const pool = lvWords(), cfg = { id: null, title: t("p_speed"), titleDe: false, kind: "review", maxSteps: 20, deadline: Date.now() + 60000 };
    let k = 0;
    cfg.next = () => {
      if (Date.now() > cfg.deadline) return null;
      const w = pickFresh(pool, 1, (x) => "w:" + x.key)[0], others = pickOthers(w, pool, 3), rev = k++ % 3 === 2;
      markSeen("w:" + w.key);
      return rev ? mcq({ key: "sp:" + w.key + ":r", ask: t("q_reverse"), show: (w.e ? w.e + "  " : "") + glossR(w), opts: [deR(w), ...others.map(deR)], ans: 0, optDe: true, two: true })
        : mcq({ key: "sp:" + w.key, ask: t("q_meaning"), de: deR(w), deBig: true, opts: [glossR(w), ...others.map(glossR)], ans: 0, two: true });
    };
    return cfg;
  }
  function verbRun(lvIn) {
    const lv = lvIn || openLv(), verbs = pickFresh(nearLv(OV, lv).filter((v) => v.s3 && v.pt && v.pp), 9, (v) => "vb:" + v.inf);
    const stemOf = (v) => v.inf.replace(/e?n$/, "");
    const steps = verbs.map((v, i) => {
      const key = "vb:" + v.inf + ":" + (i % 3), show = v.inf + " – " + v.en;
      markSeen("vb:" + v.inf);
      if (i % 3 === 0) return { type: "type", graded: true, eyebrow: "📖 Wiktionary", ask: t("q_verb_pres"), show, de: "er / sie / es ___", ans: v.s3, seenKey: key };
      if (i % 3 === 1) {
        const opts = uniqBy([v.pt, stemOf(v) + "te", v.s3, v.pp, stemOf(v) + "ete"], (x) => x).slice(0, 4);
        return mcq({ key, eyebrow: "📖 Wiktionary", ask: t("q_verb_past"), show, de: "gestern: er / sie ___", opts, ans: 0, optDe: true, two: true });
      }
      return { type: "type", graded: true, ask: t("q_verb_perf"), show, de: "er / sie ___", ans: (v.aux === "sein" ? "ist " : "hat ") + v.pp, alts: v.aux === "both" ? ["ist " + v.pp] : [], hint: t("verb_aux_hint"), seenKey: key };
    });
    return { id: lvIn ? DRILL_ID(lv, "verbs") : null, title: t("p_verbs") + (lvIn ? " · " + lv : ""), titleDe: false, kind: lvIn ? "drill" : "review", steps: shuffle(steps) };
  }
  function pluralRun(lv) {
    const nouns = pickFresh(nearLv(ON, lv || openLv()).filter((n) => n.pl && n.pl !== n.w && n.en), 10, (n) => "on:" + n.w + ":pl");
    const steps = nouns.map((n) => ({ type: "type", graded: true, ask: t("q_plural_type"), show: n.en, de: n.art + " " + n.w + " → die ___", ans: n.pl, alts: ["die " + n.pl], seenKey: "on:" + n.w + ":pl", srsKey: n.w, srsInfo: { art: n.art, en: n.en, level: n.lv } }));
    return { id: lv ? DRILL_ID(lv, "plural") : null, title: t("p_plural") + (lv ? " · " + lv : ""), titleDe: false, kind: lv ? "drill" : "review", steps };
  }
  function transRun(lv) {
    const pool = nearLv(OS, lv || openLv()).filter((s) => wc(s.de) >= 3 && wc(s.de) <= 7);
    const steps = shuffle(pickFresh(pool, 8, (s) => "t:" + s.id)).map((s, i) => {
      markSeen("t:" + s.id);
      const tk = s.de.replace(/[.!?]$/, "").split(/\s+/);
      if (i % 3 === 2) return { type: "order", graded: true, tr: trOf(s), tokens: shuffleNotSame(tk), target: tk, seenKey: "t:" + s.id + ":order" };
      return { type: "type", graded: true, eyebrow: "🌍 " + tatoeba(s), ask: t("q_translate_type"), show: trOf(s), ans: s.de, allowOverride: true, hint: t("trans_hint"), seenKey: "t:" + s.id + ":tt" };
    });
    return { id: lv ? DRILL_ID(lv, "trans") : null, title: t("p_trans") + (lv ? " · " + lv : ""), titleDe: false, kind: lv ? "drill" : "review", steps };
  }

  /* ---------------------------------------------------------- placement */
  function placementRun() {
    const pl = C.placement;
    const ladder = [
      { a0: X.placementA0[0] }, { a0: X.placementA0[1] },
      { k: "stage2_low_a1" }, { k: "stage3_low_a1_a2" }, { k: "stage1_a2" }, { k: "stage2_high_b1" }, { k: "stage3_mid_b1_b2" }, { k: "stage3_high_c1" },
    ];
    const rungLv = ["A0", "A0", "A1", "A1", "A2", "B1", "B2", "C1"];
    const st = { pos: 4, step: 2, asked: {}, high: -1, cur: 4 };
    const mk = (r) => {
      const L = ladder[r];
      if (L.a0) {
        const o = L.a0.options[P.ui === "ar" ? "ar" : "en"];
        return mcq({ ask: loc(L.a0.stem), de: L.a0.passage, deBig: true, audio: L.a0.passage, opts: o, ans: 0, skip: true, rung: r });
      }
      const it = pl[L.k];
      return mcq({ eyebrow: t("read_text"), ask: it.stem, de: it.passage, tr: stemTr(it, L.k), opts: it.options, ans: 0, optDe: true, skip: true, rung: r, deBig: false });
    };
    return {
      id: null, kind: "placement", title: t("p_test"), silent: true, maxSteps: 6,
      next: (run, last) => {
        if (last == null) { st.asked[st.pos] = true; st.cur = st.pos; return mk(st.pos); }
        if (last) st.high = Math.max(st.high, st.cur);
        const np = st.cur + (last ? st.step : -st.step);
        st.step = Math.max(1, Math.floor(st.step / 2));
        if (run.answers.length >= 6 || np < 0 || np >= ladder.length || st.asked[np]) return null;
        st.asked[np] = true; st.cur = np; return mk(np);
      },
      onFinish: () => { LAST_PL = st.high < 0 ? "A0" : rungLv[st.high]; return null; },
    };
  }
  let LAST_PL = "A0";
  function placementResultHTML() {
    const lv = LAST_PL;
    MOUNT = () => confetti();
    return `<div class="act-wrap stack center" style="padding-top:3vh">
      <div style="font-size:4rem">🧭</div>
      <div class="eyebrow">${t("pl_result")}</div>
      <h1 class="page-title"><span class="chip lv lv-${lv}" style="font-size:1.4rem;padding:6px 16px">${lv}</span> ${esc(levelName(lv))}</h1>
      <p style="max-width:520px;margin:0 auto">${esc(loc(X.levels[lv].can))}</p>
      ${lv === "A0" ? `<div class="callout" style="text-align:start"><span class="ico">🌱</span><div>${t("pl_a0")}</div></div>` : ""}
      <div class="row wrap" style="justify-content:center"><button class="btn btn-primary btn-lg" data-act="plAccept" data-v="${lv}">${t("pl_start", { lv })}</button>
      <button class="btn btn-line btn-lg" data-act="plChoose">${t("pl_choose")}</button></div>
    </div>`;
  }

  /* ======================================================================
     READER
     ====================================================================== */
  let READ = null;
  const CONJ = new Set(["weil", "obwohl", "dass", "wenn", "ob", "damit", "sodass", "nachdem", "bevor", "indem", "falls", "sobald", "solange", "seitdem", "sobald", "als", "da"]);
  VIEWS.read = function (id) {
    const p = passage(id);
    if (!p) { setTimeout(() => location.replace("#/library"), 0); return ""; }
    const qs = readerQuestions(p, ((P.done["r:" + p.id] || {}).n || 0) + 1).map((q) => { const idx = shuffle(q.options.map((_, i) => i)); return { q, idx, ans: idx.indexOf(q.correct) }; });
    READ = { p, qs, qi: 0, sel: null, answered: [], open: Date.now(), firstCheck: null, qStart: Date.now(), playing: false, sent: 0, tab: "text", times: [] };
    MOUNT = mountRead;
    const S = P.settings;
    const minutes = Math.max(1, Math.round((p.wordCount || wc(p.paragraphs.join(" "))) / 90));
    const dach = C.dach[p.id];
    return `<div>
      <div class="row" style="margin-bottom:14px"><button class="icon-btn" data-act="leaveRead" aria-label="${t("close")}">${ic("x")}</button>
        <div class="grow row wrap" style="gap:8px">${lvChip(p.level)}<span class="chip">${esc(p.topic || t("k_read"))}</span><span class="chip">⏱ ~${minutes} ${t("min")}</span></div></div>
      ${qs.length ? `<div class="tabs-mobile"><div class="seg"><button class="on" data-act="rtab" data-v="text">📖 ${t("text")}</button><button data-act="rtab" data-v="q">❓ ${t("q_tab")} (${qs.length})</button></div></div>` : ""}
      <div class="reader show-text" id="reader">
        <div class="reader-text-col stack">
          <article class="card reader-text">
            <h1 style="font-size:1.6rem;font-weight:800;margin-bottom:14px" lang="de" dir="ltr">${esc(p.title)}</h1>
            <div class="tools" style="margin-bottom:14px">
              <button class="tool-btn" data-act="readPlay" id="playBtn">${ic("play")} <span>${t("read_aloud")}</span></button>
              <div class="seg" aria-label="${t("speech_rate")}">${[[0.7, t("slow")], [0.9, t("normal")], [1.1, t("fast")]].map(([v, l]) => `<button class="${S.rate == v ? "on" : ""}" data-act="readRate" data-v="${v}">${l}</button>`).join("")}</div>
              <button class="tool-btn ${S.gender ? "on" : ""}" data-act="toolGender" aria-pressed="${S.gender}">${ic("palette")} <span>der/die/das</span></button>
              <button class="tool-btn ${S.clauses ? "on" : ""}" data-act="toolClause" aria-pressed="${S.clauses}">${ic("lines")} <span>${t("clauses")}</span></button>
              <div class="seg"><button data-act="fontDown" aria-label="${t("smaller")}">A−</button><button data-act="fontUp" aria-label="${t("bigger")}">A+</button></div>
            </div>
            <div class="legend ${S.gender || S.clauses ? "" : "hidden"}" id="legend" style="margin-bottom:12px">
              ${S.gender ? `<span class="m">der · ${t("masc")}</span><span class="f">die · ${t("fem")}</span><span class="n">das · ${t("neut")}</span>` : ""}
              ${S.clauses ? `<span class="c">${t("clause_legend")}</span>` : ""}</div>
            <div class="passage ${S.gender ? "gender-on" : ""} ${S.clauses ? "clause-on" : ""}" id="passage" lang="de" dir="ltr">
              ${p.paragraphs.map((para, i) => `<p><span class="pn">${i + 1}</span>${tokenize(para, p)}</p>`).join("")}
            </div>
            <div class="callout" style="margin-top:6px"><span class="ico">👆</span><div class="small">${t("tap_hint")}</div></div>
          </article>
          ${dach ? `<div class="card pad stack-sm"><div class="section-title" style="margin:0">🌍 ${t("did_you_know")} <span class="chip">${esc(dach.region)}</span></div>${P.ui === "de" ? `<p class="small" lang="de">${esc(dach.de)}</p>` : `<p class="small" lang="en" dir="ltr">${esc(dach.en)}</p>`}</div>` : ""}
        </div>
        <aside class="reader-q"><div class="card pad" id="qpanel">${qs.length ? qHTML() : freeHTML()}</div></aside>
      </div>
    </div>`;
  };
  function tokenize(para, p) {
    const vocab = p.vocab || {};
    const multi = Object.keys(vocab).filter((k) => k.includes(" "));
    const sents = para.match(/[^.!?…]+[.!?…]+["“”«»“]*\s*|[^.!?…]+$/g) || [para];
    let out = "";
    sents.forEach((s) => {
      const parts = s.split(/([A-Za-zÄÖÜäöüß]+(?:-[A-Za-zÄÖÜäöüß]+)*)/);
      let inClause = false, lastWordIdx = -1; const toks = [];
      parts.forEach((pt, i) => {
        if (i % 2 === 1) {
          const lw = pt.toLowerCase();
          const cls = ["w"];
          if (vocab[pt] || multi.some((m) => m.split(" ")[0] === pt && s.includes(m))) cls.push("vk");
          const g = GENDER[pt]; if (g && /^[A-ZÄÖÜ]/.test(pt)) cls.push("g-" + g);
          if (CONJ.has(lw) && lw !== "als" && lw !== "da") { cls.push("conj"); inClause = true; }
          toks.push({ w: pt, cls }); lastWordIdx = toks.length - 1;
        } else {
          if (inClause && /[,.;:!?–]/.test(pt) && lastWordIdx >= 0) { toks[lastWordIdx].cls.push("cverb"); inClause = false; }
          toks.push({ t: pt });
        }
      });
      out += `<span class="sent">${toks.map((x) => (x.w ? `<span class="${x.cls.join(" ")}" data-w="${esc(x.w)}" role="button" tabindex="-1">${esc(x.w)}</span>` : esc(x.t))).join("")}</span>`;
    });
    return out;
  }
  function mountRead() {
    const r = $("#reader"); if (!r) return;
    // inject clause verb style once
    if (!$("#cverbStyle")) { const st = document.createElement("style"); st.id = "cverbStyle"; st.textContent = ".clause-on .w.cverb{text-decoration:underline 3px var(--warn);text-underline-offset:5px;font-weight:700}"; document.head.appendChild(st); }
    const w0 = $("#passage .w"); if (w0) w0.tabIndex = 0;
  }
  function qHTML() {
    const R = READ, item = R.qs[R.qi], q = item.q, done = R.answered[R.qi];
    const nav = `<div class="qnav" aria-hidden="true">${R.qs.map((_, i) => `<i class="${R.answered[i] ? (R.answered[i].ok ? "ok" : "bad") : i === R.qi ? "cur" : ""}"></i>`).join("")}</div>`;
    const tr = stemTr(q);
    return `<div class="stack">
      <div class="row between"><span class="eyebrow">${t("question_n", { n: R.qi + 1, m: R.qs.length })}</span><span class="row" style="gap:6px">${q.gen ? `<span class="chip">✨ ${esc(t("gen_chip"))}</span>` : ""}<span class="chip pri">${esc(skillName(q.skill))}</span></span></div>
      ${nav}
      <h2 style="font-size:1.15rem;font-weight:800;line-height:1.4" lang="de" dir="ltr">${esc(q.stem)}</h2>
      ${tr ? trBlock(tr) : ""}
      <div class="opts" role="radiogroup">${item.idx.map((oi, i) => {
        let cls = R.sel === i ? "sel" : "";
        if (done) { if (i === item.ans) cls = "right"; else if (done.sel === i) cls = "wrong"; }
        return `<button class="opt" data-act="rpick" data-i="${i}" ${done ? "disabled" : ""} role="radio" aria-checked="${R.sel === i}" style="font-size:.97rem"><span class="k">${String.fromCharCode(65 + i)}</span><span class="grow" ${q.optLang ? 'dir="auto"' : 'lang="de" dir="ltr"'}>${esc(q.options[oi])}</span>${done && i === item.ans ? `<span class="sr-only"> (${esc(t("correct_answer"))})</span>` : ""}${done && done.sel === i && i !== item.ans ? `<span class="sr-only"> (${esc(t("you_said"))})</span>` : ""}</button>`.replace('class="opt"', `class="opt ${cls}"`);
      }).join("")}</div>
      ${done ? `<div class="callout ${done.ok ? "ok" : "warn"}" aria-live="polite"><span class="ico">${done.ok ? "✅" : "💡"}</span><div class="small stack-sm">
          <b>${done.ok ? esc(praise()) : t("not_quite")}</b>
          ${!done.ok && q.distractors && whyWrongR(item, done.sel) ? `<div lang="de" dir="ltr">${esc(whyWrongR(item, done.sel))}</div>` : ""}
          <div lang="de" dir="ltr"><b>${t("evidence")}:</b> ${esc(q.evidence || "")}</div></div></div>
        <button class="btn btn-primary btn-block btn-lg" data-act="rnext">${R.qi < R.qs.length - 1 ? t("next_question") : t("finish")} ${ic("chev", "flip-x")}</button>`
        : `<button class="btn btn-primary btn-block btn-lg" data-act="rcheck" ${R.sel == null ? "disabled" : ""}>${t("check")}</button>
           <p class="xs muted center">${t("reader_hint")}</p>`}
    </div>`;
  }
  function whyWrongR(item, sel) {
    const q = item.q, orig = item.idx[sel];
    const wrongs = q.options.map((_, i) => i).filter((i) => i !== q.correct);
    return (q.distractors || [])[wrongs.indexOf(orig)] || "";
  }
  function freeHTML() {
    return `<div class="stack center"><div style="font-size:3rem">📖</div><h2 style="font-size:1.2rem">${t("free_read")}</h2><p class="muted small">${t("free_read_d")}</p>
      <button class="btn btn-primary btn-block" data-act="freeDone">${t("mark_read")}</button></div>`;
  }
  function rcheck() {
    const R = READ; if (R.sel == null || R.answered[R.qi]) return;
    const item = R.qs[R.qi], ok = R.sel === item.ans;
    if (!R.firstCheck) R.firstCheck = Date.now();
    R.times.push((Date.now() - R.qStart) / 1000);
    R.answered[R.qi] = { ok, sel: R.sel };
    announce((ok ? praise() : t("not_quite")) + ". " + t("correct_answer") + ": " + item.q.options[item.q.correct]);
    tone(ok);
    if (ok) addXP(10);
    if (!item.q.gen) { elo(R.p.lexile, item.q.skill, ok); addSkill(item.q.skill, ok); } // generated questions do not move the reading rating
    markSeen(item.q.key);
    if (!ok) {
      const q = item.q;
      P.mistakes = P.mistakes.filter((m) => m.key !== (q.key || q.id));
      P.mistakes.push({ key: q.key || q.id || q.stem, title: R.p.title, ask: q.stem, de: "", tr: stemTr(q), opts: item.idx.map((i) => q.options[i]), ans: item.ans, optDe: true, why: q.evidence || "", whyDe: true, date: today() });
    }
    save();
    $("#qpanel").innerHTML = qHTML();
    const nb = $("#qpanel [data-act=rnext]"); nb && nb.focus();
  }
  function rnext() {
    const R = READ;
    if (R.qi < R.qs.length - 1) { R.qi++; R.sel = null; R.qStart = Date.now(); $("#qpanel").innerHTML = qHTML(); if (innerWidth <= 960) $("#qpanel").scrollIntoView({ block: "start" }); return; }
    finishRead();
  }
  function finishRead() {
    const R = READ, p = R.p;
    stopSpeech();
    const score = R.answered.filter((a) => a && a.ok).length, total = R.qs.length;
    const pct = total ? Math.round((score / total) * 100) : 100;
    const words = p.wordCount || wc(p.paragraphs.join(" "));
    const readSecs = Math.max(20, ((R.firstCheck || Date.now()) - R.open) / 1000);
    const wpm = Math.round(words / (readSecs / 60));
    const rushed = R.times.filter((x) => x < 8).length;
    const before = P.ratingLog.length ? P.ratingLog[P.ratingLog.length - 1].r : null;
    P.reads.push({ id: p.id, wpm, date: today(), pct });
    P.ratingLog.push({ d: today(), r: P.rating });
    const bonus = 10 + (total && score === total ? 10 : 0); addXP(bonus);
    const id = "r:" + p.id; const d = P.done[id] || { best: 0, n: 0 }; P.done[id] = { best: Math.max(d.best || 0, pct), n: (d.n || 0) + 1, date: today() };
    p.vocab && Object.entries(p.vocab).forEach(([k, v]) => { if (!k.includes(" ")) { const m = /\((m|f|n)\)/.exec(v.pos || ""); addToDeck(k, { art: m ? ART_OF[m[1]] : null, en: v.en, ar: v.ar || X.arWords[k], level: p.level, ex: v.ex }); } });
    save();
    const mistakes = R.qs.map((it, i) => ({ it, a: R.answered[i] })).filter((x) => x.a && !x.a.ok).map((x) => ({ ask: x.it.q.stem, user: x.it.q.options[x.it.idx[x.a.sel]], correct: x.it.q.options[x.it.q.correct], why: x.it.q.evidence }));
    const extra = `<div class="grid g2">
      <div class="card pad"><div class="eyebrow">${t("reading_speed")}</div><div style="font-size:1.6rem;font-weight:900">${wpm} <span class="small muted">${t("wpm")}</span></div><p class="xs muted">${t("wpm_hint")}</p></div>
      <div class="card pad"><div class="eyebrow">${t("reading_level")}</div><div style="font-size:1.6rem;font-weight:900;color:var(--lvt-${ratingLevel(P.rating)})">${ratingLevel(P.rating)} <span class="small muted">${P.rating}${before != null ? ` <bdi dir="ltr">(${P.rating - before >= 0 ? "+" : ""}${P.rating - before})</bdi>` : ""}</span></div><p class="xs muted">${t("rating_hint")}</p></div>
    </div>${rushed >= 2 ? `<div class="callout warn"><span class="ico">⏱️</span><div class="small">${t("rushed", { n: rushed })}</div></div>` : ""}`;
    LAST = { title: p.title, kind: "read", id, pct, score, graded: total, xp: score * 10 + bonus, secs: Math.round((Date.now() - R.open) / 1000), mistakes, extra };
    READ = null;
    go("#/result");
  }

  /* word popover */
  function openPop(el) {
    closePop();
    const R = READ; if (!R) return;
    if (R.playing) { stopSpeech(); $$("#passage .sent").forEach((s) => s.classList.remove("speaking")); setPlayBtn(); }
    POP_EL = el;
    const w = el.dataset.w, p = R.p, vocab = p.vocab || {};
    let entry = vocab[w], key = w;
    if (!entry) { const m = Object.keys(vocab).find((k) => k.split(" ")[0] === w && k.includes(" ")); if (m) { entry = vocab[m]; key = m; } }
    const g = GENDER[w] || stemGender(w);
    const W = WORD_BY_KEY.get(w);
    const comp = C.compounds[w] || C.compounds[w.replace(/(en|n|s|es|e)$/, "")];
    const gloss = entry ? (P.ui === "ar" ? (entry.ar || X.arWords[key] || entry.en) : entry.en) : W ? glossOf(W) : (X.arWords[w] && P.ui === "ar" ? X.arWords[w] : "");
    const isEnFallback = P.ui === "ar" && entry && !entry.ar && !X.arWords[key];
    const art = g && /^[A-ZÄÖÜ]/.test(w) ? ART_OF[g] : null;
    const tl = P.ui === "de" ? "en" : P.ui;
    const saved = !!P.deck[key];
    el.classList.add("picked");
    const pop = document.createElement("div"); pop.className = "pop"; pop.id = "pop"; pop.setAttribute("role", "dialog");
    pop.innerHTML = `<div class="stack-sm">
      <div class="row between"><div class="word" lang="de" dir="ltr">${art ? `<span class="art art-${g}">${art}</span> ` : ""}${esc(key)}</div><button class="icon-btn ghost" data-act="closePop" aria-label="${t("close")}">${ic("x")}</button></div>
      ${entry && entry.pos ? `<div class="xs muted" lang="de">${esc(entry.pos)}</div>` : ""}
      ${gloss ? `<div style="font-size:1.08rem;font-weight:700" dir="auto">${esc(gloss)}${isEnFallback ? ' <span class="chip">EN</span>' : ""}</div>` : `<div class="small muted">${t("no_gloss")}</div>`}
      ${entry && entry.ex ? `<div class="small" lang="de" dir="ltr">„${esc(entry.ex)}“</div>` : ""}
      ${art ? `<div class="xs muted">${t("gender_" + g)}</div>` : ""}
      ${comp ? `<div class="stack-sm"><div class="eyebrow">🧩 ${t("compound")}</div><div class="parts">${comp.parts.map((pt) => `<span class="part ${pt.isLinker ? "lnk" : ""}"><b lang="de">${esc(pt.part)}</b><bdi ${P.ui === "de" ? 'lang="de"' : 'lang="en"'}>${esc(P.ui === "de" ? pt.glossDe : pt.glossEn)}</bdi></span>`).join('<span class="muted">+</span>')}</div><div class="xs muted" lang="de">${esc(comp.fugenNote || "")}</div></div>` : ""}
      <div class="row wrap" style="margin-top:4px">
        <button class="btn btn-soft btn-sm" data-act="say" data-t="${esc((art ? art + " " : "") + key)}">${ic("sound")} ${t("listen")}</button>
        <button class="btn btn-line btn-sm" data-act="popSave" data-k="${esc(key)}" ${saved ? "disabled" : ""}>${ic("star")} ${saved ? t("saved") : t("save_word")}</button>
        <a class="btn btn-ghost btn-sm" target="_blank" rel="noopener noreferrer" href="https://translate.google.com/?sl=de&tl=${tl}&text=${encodeURIComponent(key)}&op=translate">${ic("ext")} ${t("translate_more")}</a>
      </div></div>`;
    document.body.appendChild(pop);
    POP_DATA = { key, art, en: entry ? entry.en : W ? W.en : "", ar: entry ? (entry.ar || X.arWords[key]) : W ? W.ar : X.arWords[w], ex: entry ? entry.ex : "", level: p.level };
    if (innerWidth > 560) {
      const rc = el.getBoundingClientRect(), ph = pop.offsetHeight;
      let top = rc.bottom + 8; if (top + ph > innerHeight - 10) top = Math.max(10, rc.top - ph - 8);
      pop.style.top = top + "px"; pop.style.left = clamp(rc.left - 20, 12, innerWidth - pop.offsetWidth - 12) + "px";
    }
    speak((art ? art + " " : "") + key, { rate: 0.85 });
    pop.setAttribute("aria-label", key); const cb = pop.querySelector("[data-act=closePop]"); if (cb && POP_KBD) cb.focus();
  }
  let POP_DATA = null, POP_EL = null, POP_KBD = false;
  function stemGender(w) { for (const suf of ["en", "n", "s", "es", "e"]) { if (w.endsWith(suf) && GENDER[w.slice(0, -suf.length)]) return GENDER[w.slice(0, -suf.length)]; } return null; }
  function closePop(restore) { const p = $("#pop"); if (p) p.remove(); $$(".w.picked").forEach((x) => x.classList.remove("picked")); if (p && restore && POP_EL && document.contains(POP_EL)) { try { POP_EL.focus(); } catch (e) { } } }

  /* read aloud with sentence highlighting */
  function readPlay() {
    const R = READ; if (!R) return;
    if (!("speechSynthesis" in window) || !window.SpeechSynthesisUtterance) { toast(t("no_tts")); return; }
    if (R.playing) { stopSpeech(); $$("#passage .sent").forEach((s) => s.classList.remove("speaking")); setPlayBtn(); return; }
    const sents = $$("#passage .sent"); if (!sents.length) return;
    if (R.sent >= sents.length) R.sent = 0;
    R.playing = true; setPlayBtn();
    const step = () => {
      if (!READ || !R.playing) return;
      sents.forEach((s) => s.classList.remove("speaking"));
      if (R.sent >= sents.length) { R.playing = false; R.sent = 0; setPlayBtn(); return; }
      const el = sents[R.sent]; el.classList.add("speaking");
      el.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      speak(el.textContent, { onend: () => { el.classList.remove("speaking"); if (!R.playing) return; R.sent++; step(); } });
    };
    step();
  }
  function setPlayBtn() { const b = $("#playBtn"); if (!b || !READ) return; b.innerHTML = READ.playing ? `${ic("pause")} <span>${t("pause")}</span>` : `${ic("play")} <span>${t("read_aloud")}</span>`; b.classList.toggle("on", READ.playing); }

  /* ======================================================================
     ACTIONS (event delegation)
     ====================================================================== */
  /* ======================================================================
     SPEAKING: recording (MediaRecorder) + optional speech recognition
     ====================================================================== */
  const SRC = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  const MIC = {
    rec: null, stream: null, url: null, timer: null, onchange: null,
    supported() { return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder); },
    get recording() { return !!(this.rec && this.rec.state === "recording"); },
    async start(maxMs) {
      if (this.recording) return true;
      if (!this.supported()) { toast(t("no_mic")); return false; }
      try { this.stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { toast(t("mic_denied")); return false; }
      stopSpeech();
      const chunks = [];
      let rec;
      try { rec = new MediaRecorder(this.stream); } catch (e) { this.release(); toast(t("no_mic")); return false; }
      this.rec = rec;
      rec.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
      rec.onstop = () => {
        clearTimeout(this.timer); this.release();
        if (this.url) URL.revokeObjectURL(this.url);
        this.url = chunks.length ? URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || "audio/webm" })) : null;
        this.rec = null; this.onchange && this.onchange();
      };
      rec.start(); this.onchange && this.onchange();
      this.timer = setTimeout(() => this.stop(), maxMs || 15000);
      return true;
    },
    stop() { try { if (this.recording) this.rec.stop(); } catch (e) { this.release(); } },
    play() { if (!this.url) return; stopSpeech(); try { const a = new Audio(this.url); a.play().catch(() => { }); } catch (e) { } },
    release() { if (this.stream) { this.stream.getTracks().forEach((tr) => { try { tr.stop(); } catch (e) { } }); this.stream = null; } },
    reset() { clearTimeout(this.timer); this.onchange = null; this.stop(); this.release(); if (this.url) URL.revokeObjectURL(this.url); this.url = null; this.rec = null; },
  };
  const RECOG = {
    r: null, listening: false,
    supported() { return !!SRC; },
    start(onresult, onend) {
      if (!SRC) { toast(t("no_recog")); return false; }
      this.stop();
      let r; try { r = new SRC(); } catch (e) { toast(t("no_recog")); return false; }
      r.lang = "de-DE"; r.interimResults = false; r.maxAlternatives = 3; r.continuous = false;
      this.r = r; this.listening = true; stopSpeech();
      r.onresult = (e) => { const alts = []; const res = e.results && e.results[0]; if (res) for (let i = 0; i < res.length; i++) alts.push(res[i].transcript); onresult && onresult(alts); };
      r.onerror = (e) => { if (e && (e.error === "not-allowed" || e.error === "service-not-allowed")) toast(t("mic_denied")); else if (e && e.error !== "aborted" && e.error !== "no-speech") toast(t("recog_failed")); else if (e && e.error === "no-speech") toast(t("recog_nospeech")); };
      r.onend = () => { this.listening = false; this.r = null; onend && onend(); };
      try { r.start(); } catch (e) { this.listening = false; this.r = null; toast(t("recog_failed")); return false; }
      return true;
    },
    stop() { try { if (this.r) this.r.abort(); } catch (e) { } this.r = null; this.listening = false; },
  };
  function similarity(a, b) { a = normU(a); b = normU(b); const m = Math.max(a.length, b.length) || 1; return Math.max(0, 1 - lev(a, b) / m); }
  function wordMatchHTML(target, heard) {
    const hw = new Set(normU(heard).split(" "));
    return String(target).split(/\s+/).map((w) => { const n = normU(w); const ok = !n || hw.has(n) || [...hw].some((h) => h && n.length > 3 && lev(h, n) <= 1); return ok ? `<span style="color:var(--ok);font-weight:700">${esc(w)}</span>` : `<span style="color:var(--bad);font-weight:700;text-decoration:underline">${esc(w)}</span>`; }).join(" ");
  }
  const SPK = { heard: "", score: null, xp: false };
  function spkReset() { MIC.reset(); RECOG.stop(); SPK.heard = ""; SPK.score = null; SPK.xp = false; }
  function spkControls() {
    return `<button class="btn ${MIC.recording ? "btn-bad" : "btn-primary"} btn-lg" data-act="recToggle" aria-pressed="${MIC.recording}">${MIC.recording ? "■ " + t("rec_stop") : "● " + t("rec_start")}</button>
      <button class="btn btn-line btn-lg" data-act="recPlay" ${MIC.url ? "" : "disabled"}>${ic("play")} ${t("rec_play")}</button>
      ${RECOG.supported() ? `<button class="btn btn-soft btn-lg" data-act="recog" ${RECOG.listening ? "disabled" : ""}>🗣️ ${RECOG.listening ? t("recog_listening") : t("recog_check")}</button>` : ""}`;
  }
  function spkResultHTML(target) {
    if (SPK.score == null) return "";
    const p = Math.round(SPK.score * 100);
    const label = p >= 90 ? t("pron_great") : p >= 70 ? t("pron_good") : t("pron_try");
    return `<div class="callout ${p >= 70 ? "ok" : "warn"}" style="text-align:start"><span class="ico">${p >= 90 ? "🌟" : p >= 70 ? "👍" : "🔁"}</span><div class="stack-sm small">
      <b>${label} · ${p}%</b><div><span class="muted">${t("you_said_rec")}:</span> <span lang="de" dir="ltr">${esc(SPK.heard || "–")}</span></div>
      <div lang="de" dir="ltr">${wordMatchHTML(target, SPK.heard)}</div></div></div>`;
  }
  function refreshSpk() {
    const s = RUN && RUN.steps[RUN.i]; if (!s || s.type !== "speak") return;
    const c = $("#spkCtl"); if (c) c.innerHTML = spkControls();
    const o = $("#spkOut"); if (o) o.innerHTML = spkResultHTML(s.de);
  }
  function spkAward() { if (!SPK.xp && RUN) { SPK.xp = true; RUN.xp += 5; addXP(5); const pill = $(".act-top .stat-pill"); if (pill) pill.textContent = "⚡ " + RUN.xp; } }

  /* ======================================================================
     EXAM PREP: timed Richtig/Falsch and Ja/Nein/Text sagt dazu nichts
     ====================================================================== */
  let EXAM = null, EXAM_T = null;
  const EXAM_OPTS = { rf: [["R", "Richtig"], ["F", "Falsch"]], jnt: [["J", "Ja"], ["N", "Nein"], ["T", "Text sagt dazu nichts"]] };
  function examSets() {
    const E = X.examPrep || {};
    return [...(E.rf || []).map((s) => Object.assign({ kind: "rf" }, s)), ...(E.jnt || []).map((s) => Object.assign({ kind: "jnt" }, s))]
      .filter((s) => s && s.id && s.text && Array.isArray(s.items) && s.items.length)
      .sort((a, b) => (P.done["e:" + a.id] ? 1 : 0) - (P.done["e:" + b.id] ? 1 : 0)); // not yet done first
  }
  const mmss = (sec) => { sec = Math.max(0, Math.round(sec)); return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0"); };
  VIEWS.exam = function (arg) {
    if (!arg) {
      const sets = examSets();
      const card = (s) => { const d = P.done["e:" + s.id]; return `<a class="tile" href="#/exam/${encodeURIComponent(s.id)}"><div class="row wrap">${lvChip(s.level)}<span class="chip">${esc(t("exam_" + s.kind))}</span><span class="chip">⏱ ${s.minutes || 8} ${t("min")}</span>${d ? `<span class="chip ok badge">✓ ${d.best}%</span>` : ""}</div><h3>${deSpan(s.title)}</h3><p>${t("items_n", { n: s.items.length })}</p></a>`; };
      const rf = sets.filter((s) => s.kind === "rf"), jnt = sets.filter((s) => s.kind === "jnt");
      return `<div class="stack">
        <div><h1 class="page-title">⏱️ ${t("exam_title")}</h1><p class="muted">${t("exam_sub")}</p></div>
        ${EXT.examBanner ? EXT.examBanner() : ""}
        ${sets.length ? "" : `<div class="empty card"><div class="e">📭</div><p>${t("nothing_found")}</p></div>`}
        ${rf.length ? `<section><div class="section-title">✅ ${t("exam_rf")}</div><p class="small muted" style="margin:-6px 0 12px">${t("exam_rf_info")}</p><div class="grid g3">${rf.map(card).join("")}</div></section>` : ""}
        ${jnt.length ? `<section><div class="section-title">🔎 ${t("exam_jnt")}</div><p class="small muted" style="margin:-6px 0 12px">${t("exam_jnt_info")}</p><div class="grid g3">${jnt.map(card).join("")}</div></section>` : ""}
      </div>`;
    }
    const set = examSets().find((s) => s.id === arg);
    if (!set) { setTimeout(() => location.replace("#/exam"), 0); return ""; }
    EXAM = { set, items: examItems(set, (P.done["e:" + set.id] || {}).n || 0), ans: {}, start: Date.now(), total: (set.minutes || 8) * 60, done: false, score: 0 };
    MOUNT = mountExam;
    const paras = String(set.text).split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
    return `<div>
      <div class="row" style="margin-bottom:14px"><button class="icon-btn" data-act="examLeave" aria-label="${t("close")}">${ic("x")}</button>
        <div class="grow row wrap">${lvChip(set.level)}<span class="chip">${esc(t("exam_" + set.kind))}</span><span class="chip">${t("items_n", { n: EXAM.items.length })}</span></div>
        <span class="stat-pill" id="examTimer" role="timer" aria-label="${esc(t("time"))}">⏱ ${mmss(EXAM.total)}</span></div>
      <div class="tabs-mobile"><div class="seg"><button class="on" data-act="rtab" data-v="text">📖 ${t("text")}</button><button data-act="rtab" data-v="q">❓ ${t("q_tab")} (${EXAM.items.length})</button></div></div>
      <div class="reader show-text" id="reader">
        <div class="reader-text-col"><article class="card reader-text"><h1 style="font-size:1.4rem;font-weight:800;margin-bottom:14px" lang="de" dir="ltr">${esc(set.title)}</h1>
          <div class="passage" lang="de" dir="ltr">${paras.map((p) => `<p>${esc(p)}</p>`).join("")}</div></article></div>
        <aside class="reader-q"><div class="card pad" id="examPanel">${examPanelHTML()}</div></aside>
      </div></div>`;
  };
  function examPanelHTML() {
    const E = EXAM, s = Object.assign({}, E.set, { items: E.items }), opts = EXAM_OPTS[s.kind];
    const n = Object.keys(E.ans).length;
    const items = s.items.map((it, i) => {
      const a = E.ans[i], tr = P.ui === "ar" ? (it.ar || it.en) : it.en;
      const right = E.done && a === it.a;
      return `<div class="stack-sm" style="padding:12px 0;border-top:1px solid var(--border)">
        <div class="row" style="align-items:flex-start"><b class="small" style="min-width:22px">${i + 1}.</b><div class="grow"><div style="font-weight:650" lang="de" dir="ltr">${esc(it.s)}</div>
        ${tr && P.ui !== "de" ? `<details class="xs muted"><summary style="cursor:pointer">${t("translation")}</summary><span dir="auto">${esc(tr)}</span></details>` : ""}</div>
        ${E.done ? `<span aria-label="${right ? esc(t("correct")) : esc(t("not_quite"))}">${right ? "✅" : "❌"}</span>` : ""}</div>
        <div class="seg" role="radiogroup" aria-label="${esc(it.s)}">${opts.map(([v, l]) => `<button class="${a === v ? "on" : ""}" data-act="exPick" data-i="${i}" data-v="${v}" role="radio" aria-checked="${a === v}" ${E.done ? "disabled" : ""} lang="de" style="${E.done && v === it.a ? "outline:2px solid var(--ok)" : ""}">${l}</button>`).join("")}</div>
        ${E.done ? `<div class="xs" lang="de" dir="ltr"><b>${t("correct_answer")}:</b> ${esc(opts.find((o) => o[0] === it.a)[1])} · ${esc(it.ev || "")}</div>` : ""}
      </div>`;
    }).join("");
    const head = `<div class="row between"><span class="eyebrow">${esc(s.kind === "rf" ? t("exam_rf") : t("exam_jnt"))}</span><span class="xs muted">${t("answered_n", { n, m: s.items.length })}</span></div>
      <p class="small muted" style="margin-top:6px">${s.kind === "rf" ? t("exam_rf_info") : t("exam_jnt_info")}</p>`;
    const foot = E.done
      ? `<div class="callout ${E.score / s.items.length >= 0.6 ? "ok" : "warn"}" style="margin-top:12px"><span class="ico">🏁</span><div><b>${t("exam_score", { n: E.score, m: s.items.length })}</b></div></div>
         <div class="row wrap" style="margin-top:12px"><a class="btn btn-primary" href="#/exam/${encodeURIComponent(s.id)}" data-act="examAgain">${ic("replay")} ${t("again")}</a><a class="btn btn-line" href="#/exam">${t("exam_back")}</a></div>`
      : `<button class="btn btn-primary btn-block btn-lg" style="margin-top:12px" data-act="exSubmit" ${n ? "" : "disabled"}>${t("submit")}</button>`;
    return head + items + foot;
  }
  function mountExam() {
    clearInterval(EXAM_T);
    EXAM_T = setInterval(() => {
      if (!EXAM || EXAM.done) { clearInterval(EXAM_T); return; }
      const left = EXAM.total - (Date.now() - EXAM.start) / 1000;
      const el = $("#examTimer"); if (el) { el.textContent = "⏱ " + mmss(left); el.style.color = left < 60 ? "var(--bad)" : ""; }
      if (left <= 0) { toast(t("time_up")); submitExam(); }
    }, 1000);
  }
  function submitExam() {
    const E = EXAM; if (!E || E.done) return;
    clearInterval(EXAM_T); E.done = true;
    E.score = E.items.filter((it, i) => E.ans[i] === it.a).length;
    E.items.forEach((it) => markSeen(it.key));
    const pct = Math.round((E.score / E.items.length) * 100);
    addXP(E.score * 5 + 10);
    const d = P.done["e:" + E.set.id] || { best: 0, n: 0 }; P.done["e:" + E.set.id] = { best: Math.max(d.best || 0, pct), n: (d.n || 0) + 1, date: today() };
    save(); tone(pct >= 60); if (pct >= 90) confetti();
    const pnl = $("#examPanel"); if (pnl) pnl.innerHTML = examPanelHTML();
    const r = $("#reader"); if (r && innerWidth <= 960) { r.classList.add("show-q"); r.classList.remove("show-text"); }
  }

  /* ======================================================================
     OWN TEXTS: offline German level estimator + automatic question generator
     ====================================================================== */
  const SUBCONJ = ["weil", "obwohl", "dass", "während", "infolgedessen", "nachdem", "wenn", "ob", "damit", "sodass", "indem", "wodurch", "wohingegen", "falls", "bevor", "sobald", "seitdem", "zumal", "insofern"];
  const NOT_NOUN = new Set("Ich Du Er Sie Es Wir Ihr Man Der Die Das Den Dem Des Ein Eine Einen Einem Einer Eines Kein Keine Dies Diese Dieser Dieses Diesen Jeder Jede Jedes Alle Viele Manche Einige Mein Meine Dein Deine Sein Seine Ihre Unser Unsere Euer Und Oder Aber Doch Denn Dann Danach Darum Deshalb Daher Trotzdem Außerdem Zudem Jedoch Auch Noch Schon Nur Sehr Hier Dort Heute Gestern Morgens Abends Jetzt Nun Immer Nie Oft Wenn Weil Als Wie Was Wer Wo Woher Wohin Warum Wann Ob Dass Obwohl Während Nachdem Bevor Im In Am An Auf Aus Bei Mit Nach Seit Von Vor Zu Zum Zur Für Gegen Ohne Um Durch Über Unter Zwischen Neben Hinter Nicht Ja Nein So Da Etwa Gerade Bereits Zwar Sowohl Weder Laut Trotz Wegen Statt Angesichts Infolge Somit Also Allerdings Vielleicht Leider Besonders Insgesamt Gleichzeitig Zunächst Schließlich Endlich Plötzlich Natürlich".split(" "));
  function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function seeded(seed) { let a = seed || 1; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let x = Math.imul(a ^ (a >>> 15), 1 | a); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }
  function sentencesOf(text) { return (String(text).match(/[^.!?…]+[.!?…]+["“”«»]*|[^.!?…]+$/g) || []).map((s) => s.trim()).filter((s) => wc(s) >= 3); }
  function estimateLevel(text) {
    const sents = sentencesOf(text), words = String(text).match(/[A-Za-zÄÖÜäöüß]+/g) || [];
    const avg = words.length / Math.max(1, sents.length);
    const longR = words.filter((w) => w.length >= 11).length / Math.max(1, words.length);
    const conj = words.filter((w) => SUBCONJ.includes(w.toLowerCase())).length / Math.max(1, sents.length);
    const lexile = clamp(Math.round(120 + avg * 30 + longR * 1400 + conj * 160), 325, 1200);
    const level = lexile < 520 ? "A1" : lexile < 740 ? "A2" : lexile < 900 ? "B1" : lexile < 1080 ? "B2" : "C1";
    return { level, lexile, avg: +avg.toFixed(1), longR: +longR.toFixed(3), conj: +conj.toFixed(2) };
  }
  function guessGender(w) {
    if (GENDER[w]) return GENDER[w];
    for (const suf of ["en", "n", "s", "es", "e"]) if (w.endsWith(suf) && GENDER[w.slice(0, -suf.length)]) return GENDER[w.slice(0, -suf.length)];
    if (/(ende|enden|ierte|ierten)$/.test(w)) return null; // nominalised participles/plurals (Studierende, Lehrenden)
    for (let i = 3; i < w.length - 3; i++) { const tail = w[i].toUpperCase() + w.slice(i + 1); if (tail.length >= 4 && GENDER[tail]) return GENDER[tail]; }
    if (/(ung|heit|keit|schaft|tät|ion|ik|ur|ei|ie|enz|anz|in)$/.test(w)) return "f";
    if (/(chen|lein|ment|um|tum|ma)$/.test(w)) return "n";
    if (/(ling|ismus|ist|or|ant|eur|ör|ig)$/.test(w)) return "m";
    return null;
  }
  let GLOSS_IDX = null;
  function glossIndex() {
    if (GLOSS_IDX) return GLOSS_IDX;
    GLOSS_IDX = {};
    WORDS.forEach((w) => { GLOSS_IDX[w.key] = { en: w.en, ar: w.ar || X.arWords[w.key] }; });
    [...C.passages, ...X.passages].forEach((p) => Object.entries(p.vocab || {}).forEach(([k, v]) => { if (!GLOSS_IDX[k]) GLOSS_IDX[k] = { en: v.en, ar: v.ar || X.arWords[k] }; }));
    return GLOSS_IDX;
  }
  function analyzeText(title, paras, salt) {
    const text = paras.join(" "), est = estimateLevel(text), sents = sentencesOf(text);
    const rnd = seeded(hashStr(text + (salt ? "|" + salt : "")));
    const pickN = (arr, n) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); };
    const short = (s) => { const w = s.split(/\s+/); return w.length > 18 ? w.slice(0, 16).join(" ") + " …" : s; };
    const q = (s) => "„" + s + "“";
    // candidate nouns: capitalised, not sentence-initial unless known/suffixed, not function words
    const freq = new Map();
    sents.forEach((s) => (s.match(/[A-Za-zÄÖÜäöüß]+(?:-[A-Za-zÄÖÜäöüß]+)*/g) || []).forEach((w, i) => {
      if (!/^[A-ZÄÖÜ]/.test(w) || w.length < 4 || NOT_NOUN.has(w)) return;
      if (i === 0 && !GENDER[w] && !guessGender(w)) return;
      freq.set(w, (freq.get(w) || 0) + 1);
    }));
    const nouns = [...freq.entries()].sort((a, b) => b[1] - a[1] || b[0].length - a[0].length).map((x) => x[0]);
    const gi = glossIndex(), lang = P.ui === "ar" ? "ar" : "en";
    const vocab = {};
    nouns.slice(0, 7).forEach((w) => {
      const g = guessGender(w), gl = gi[w] || {};
      vocab[w] = { pos: "Substantiv" + (g ? " (" + g + ")" : ""), en: gl.en || "", ar: gl.ar || "", ex: (sents.find((s) => s.includes(w)) || "").slice(0, 160), auto: true };
      if (g && !GENDER[w]) GENDER[w] = g;
    });
    const foreign = WORDS.map((w) => w.key).filter((k) => !text.includes(k) && /^[A-ZÄÖÜ]/.test(k));
    const qs = [];
    const add = (skill, stem, stemEn, stemAr, options, evidence, distractors, extra) => {
      if (new Set(options.map((o) => o.toLowerCase())).size !== 4) return false;
      qs.push(Object.assign({ id: "auto_" + qs.length, skill, stem, stemEn, stemAr, options, correct: 0, evidence, distractors, auto: true }, extra || {}));
      return true;
    };
    // 1 main idea
    if (nouns.length >= 2 && foreign.length >= 6) {
      const f = pickN(foreign, 6);
      const pair = (a, b) => `„${a}“ und „${b}“`;
      add("Hauptgedanke", "Welche Begriffe stehen im Mittelpunkt des Textes?", "Which terms are at the centre of the text?", "ما المفاهيم التي تقع في صميم النص؟",
        [pair(nouns[0], nouns[1]), pair(f[0], f[1]), pair(f[2], f[3]), pair(f[4], f[5])],
        `Die wichtigsten Begriffe des Textes sind „${nouns[0]}“ und „${nouns[1]}“. Der Text beginnt so: ${q(sents[0] || "")}`,
        ["Diese Begriffe kommen im Text nicht vor.", "Davon ist im Text nicht die Rede.", "Das ist nicht das Thema des Textes."]);
    }
    // 2 detail: missing word in a sentence from the text
    const clozeS = pickN(sents.filter((s) => wc(s) >= 6 && wc(s) <= 28 && nouns.some((n) => s.split(/\s+/).slice(1).some((t2) => t2.replace(/[^A-Za-zÄÖÜäöüß-]/g, "") === n))), 3);
    for (const s of clozeS) {
      const target = nouns.find((n) => s.split(/\s+/).slice(1).some((t2) => t2.replace(/[^A-Za-zÄÖÜäöüß-]/g, "") === n));
      const others = nouns.filter((n) => n !== target && !s.includes(n));
      const pool = others.length >= 3 ? others : others.concat(pickN(foreign, 3 - others.length));
      if (pool.length < 3) continue;
      const gap = s.replace(new RegExp("(^|[^A-Za-zÄÖÜäöüß])" + target + "(?![A-Za-zÄÖÜäöüß])"), "$1___");
      if (add("Detailverständnis", `Welches Wort fehlt in diesem Satz aus dem Text? „${short(gap)}“`, "Which word is missing from this sentence from the text?", "ما الكلمة الناقصة في هذه الجملة من النص؟",
        [target, ...pickN(pool, 3)], q(s), ["Dieses Wort steht nicht in diesem Satz.", "Dieses Wort steht nicht in diesem Satz.", "Dieses Wort steht nicht in diesem Satz."])) break;
    }
    // 3 inference: sentence that states a reason or consequence
    const CAUSE = /\b(weil|denn|deshalb|daher|darum|deswegen|dadurch|sodass|infolgedessen|aus diesem Grund)\b/i;
    const cause = sents.filter((s) => CAUSE.test(s) && wc(s) <= 30), plain = sents.filter((s) => !CAUSE.test(s) && wc(s) >= 5);
    if (cause.length && plain.length >= 3) {
      const c = pickN(cause, 1)[0];
      add("Schlussfolgerung", "Welcher Satz aus dem Text nennt einen Grund oder eine Folge?", "Which sentence from the text gives a reason or a consequence?", "أي جملة من النص تذكر سببًا أو نتيجة؟",
        [short(c), ...pickN(plain, 3).map(short)], q(c) + " – das Signalwort „" + (c.match(CAUSE) || [""])[0] + "“ zeigt den Zusammenhang.",
        ["Dieser Satz beschreibt nur eine Tatsache, keinen Grund.", "Hier fehlt ein Grund oder eine Folge.", "Dieser Satz enthält kein kausales Signalwort."]);
    } else if (sents.length >= 4) {
      const last = sents[sents.length - 1];
      add("Schlussfolgerung", "Mit welcher Aussage endet der Text?", "Which statement does the text end with?", "بأي عبارة ينتهي النص؟",
        [short(last), ...pickN(sents.slice(0, -1), 3).map(short)], q(last), ["Dieser Satz steht weiter vorne im Text.", "Dieser Satz steht weiter vorne im Text.", "Dieser Satz steht weiter vorne im Text."]);
    }
    // 4 vocabulary in context
    const known = nouns.filter((n) => gi[n] && gi[n][lang]);
    const glossPool = Object.entries(gi).filter(([k, v]) => v[lang] && !text.includes(k)).map(([, v]) => v[lang]);
    if (known.length && glossPool.length >= 3) {
      const w = known[0], s = sents.find((x) => x.includes(w)) || "";
      add("Wortschatz im Kontext", `Was bedeutet „${w}“ im Text?`, `What does „${w}“ mean in the text?`, `ماذا تعني «${w}» في النص؟`,
        [gi[w][lang], ...pickN([...new Set(glossPool.filter((g) => g !== gi[w][lang]))], 3)], q(s), ["Diese Bedeutung passt nicht zum Satz.", "Diese Bedeutung passt nicht zum Satz.", "Diese Bedeutung passt nicht zum Satz."], { optLang: lang });
    } else if (nouns.length && foreign.length >= 3) {
      const w = nouns[0];
      add("Wortschatz im Kontext", "Welches dieser Wörter kommt im Text vor?", "Which of these words appears in the text?", "أي من هذه الكلمات يرد في النص؟",
        [w, ...pickN(foreign, 3)], q(sents.find((x) => x.includes(w)) || ""), ["Dieses Wort steht nicht im Text.", "Dieses Wort steht nicht im Text.", "Dieses Wort steht nicht im Text."]);
    }
    // 5 structure: how does the text begin?
    if (sents.length >= 4) {
      add("Textstruktur & Ton", "Womit beginnt der Text?", "How does the text begin?", "بماذا يبدأ النص؟",
        [short(sents[0]), ...pickN(sents.slice(Math.ceil(sents.length / 2)), 3).map(short)], q(sents[0]), ["Dieser Satz steht in der zweiten Hälfte.", "Dieser Satz steht in der zweiten Hälfte.", "Dieser Satz steht in der zweiten Hälfte."]);
    }
    return { est, vocab, questions: qs.slice(0, 5) };
  }

  /* ---- Phase 3: retake variants. Every generated item quotes a sentence that occurs verbatim in the text. */
  const TF_TIME = { heute: "gestern", gestern: "heute", jetzt: "später" };
  const TF_NUM = { eins: "zwei", zwei: "drei", drei: "vier", vier: "fünf", fünf: "sechs", sechs: "sieben", sieben: "acht", acht: "neun", neun: "zehn", zehn: "elf" };
  const TF_VERB = /\b(ist|sind|war|waren|hat|haben|hatte|kann|können|muss|müssen|wird|werden)\b/;
  // quantifier / comparison swaps: the classic academic-exam "Quantor" and "Vergleich" traps
  const TF_SWAP = { viele: "wenige", wenige: "viele", alle: "einige", immer: "selten", oft: "selten", häufig: "selten", selten: "häufig",
    mehr: "weniger", weniger: "mehr", höher: "niedriger", niedriger: "höher", größer: "kleiner", kleiner: "größer", besser: "schlechter",
    schlechter: "besser", stärker: "schwächer", schneller: "langsamer", langsamer: "schneller", meisten: "wenigsten", deutlich: "kaum",
    steigt: "sinkt", sinkt: "steigt", steigen: "sinken", sinken: "steigen", zunehmend: "abnehmend", früher: "später", später: "früher",
    positiv: "negativ", negativ: "positiv", leicht: "schwer", schwer: "leicht", wichtig: "unwichtig", bereits: "noch nicht" };
  const TF_SWAP_RE = new RegExp("(?<!\\p{L})(" + Object.keys(TF_SWAP).join("|") + ")(?!\\p{L})", "u");
  const repAt = (s, m, r) => s.slice(0, m.index) + r + s.slice(m.index + m[0].length);
  const capWords = (s) => (String(s).match(/[A-ZÄÖÜ][a-zäöüß]{3,}/g) || []).filter((w) => !NOT_NOUN.has(w));
  const shuffleR = (a, rnd) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const qKey = (pid, q) => "r:" + pid + ":" + (q.id || gramHash(q.stem));
  /* false versions of a true sentence: negation, swapped noun of the same gender, changed time or number */
  function falseVariants(sent, text, rnd, strict) {
    const out = [];
    // Inserting "nicht" breaks word order too often, so only quantifier/comparison swaps, time, number and noun
    // changes are used, plus removing an existing simple "nicht" (not in "nicht …, sondern" or "nicht mehr").
    const sw = sent.match(TF_SWAP_RE);
    if (sw) {
      const pre = sent.slice(0, sw.index), post = sent.slice(sw.index + sw[0].length);
      const risky = strict && (/(nicht|fast|nahezu)\s*$/i.test(pre) || /^ nur/.test(post) ||
        (/^(mehr|weniger)$/.test(sw[0]) && !/^ \p{Lu}/u.test(post))); // "weniger eindeutig" → "mehr eindeutig" is wrong
      if (!risky) out.push(repAt(sent, sw, TF_SWAP[sw[0]]));
    }
    const tm = sent.match(/\b(heute|gestern|jetzt)\b/);
    if (tm && !strict) out.push(repAt(sent, tm, TF_TIME[tm[0]])); // the verb tense would not match
    const nm = sent.match(/\b(\d+|eins|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn)\b/);
    if (nm) { const rep = /^\d/.test(nm[0]) ? String(+nm[0] + 1) : TF_NUM[nm[0]]; if (rep) out.push(repAt(sent, nm, rep)); }
    const first = sent.split(/\s+/)[0];
    const mine = shuffleR(capWords(sent).filter((w) => w !== first), rnd);
    const pool = shuffleR([...new Set(capWords(text))].filter((w) => !sent.includes(w)), rnd);
    for (const w of strict ? [] : mine) {
      const g = guessGender(w); if (!g) continue;
      const alt = pool.find((x) => guessGender(x) === g);
      if (alt) { out.push(sent.replace(new RegExp("(?<!\\p{L})" + w + "(?!\\p{L})", "u"), alt)); break; }
    }
    if (/ nicht /.test(sent) && !/sondern|nicht mehr|nicht nur|nicht zuletzt|nicht einfach|^Nicht/.test(sent) && TF_VERB.test(sent)) out.push(sent.replace(" nicht ", " "));
    return [...new Set(out)].filter((x) => x && x !== sent && !text.includes(x));
  }
  /* up to 6 sentences with three false versions each: { s: true sentence, f: [false, false, false] } */
  function tfItems(paras, salt, minF) {
    minF = minF || 3;
    const text = paras.join(" "), rnd = seeded(hashStr(text + "|tf|" + salt));
    const sents = shuffleR(sentencesOf(text).filter((s) => wc(s) >= 6 && wc(s) <= 30 && !/[„“"«»]/.test(s)), rnd);
    const out = [];
    for (const s of sents) {
      const f = falseVariants(s, text, rnd, minF === 1);
      if (f.length >= minF) { out.push({ s, f: f.slice(0, 3) }); if (out.length >= 6) break; }
    }
    return out;
  }
  function tfQuestion(x) {
    return { id: "tf_" + gramHash(x.s), skill: "Detailverständnis", stem: "Welche Aussage stimmt laut Text?", stemEn: "Which statement is true according to the text?",
      stemAr: "أي عبارة صحيحة حسب النص؟", options: [x.s, ...x.f], correct: 0, evidence: "„" + x.s + "“", distractors: [], auto: true };
  }
  /* attempt 1: the hand-written questions. Later attempts: unseen hand-written questions first, the rest generated
     (questions the learner has not seen yet). Generated questions do not move the reading rating. */
  function readerQuestions(p, attempt) {
    const hand = (p.questions || []).map((q) => Object.assign({}, q, { key: qKey(p.id, q) }));
    if (attempt <= 1 || !hand.length) return hand;
    const target = hand.length;
    const handPart = shuffle(hand.filter((q) => seenOf(q.key).n === 0)).slice(0, Math.ceil(target / 2));
    const gen = [], taken = new Set();
    for (let j = 0; j < 4; j++) {
      const salt = attempt * 31 + j;
      const cands = analyzeText(p.title, p.paragraphs, salt).questions.concat(tfItems(p.paragraphs, salt).map(tfQuestion));
      for (const q of cands) {
        const g = Object.assign({}, q, { gen: true, key: "r:" + p.id + ":g" + gramHash(q.stem + "|" + q.options.join("|")) });
        if (!taken.has(g.key) && seenOf(g.key).n === 0) { taken.add(g.key); gen.push(g); }
      }
    }
    return shuffle(handPart.concat(shuffle(gen).slice(0, Math.max(0, target - handPart.length))));
  }
  /* exam prep: the statements in shuffled order; from the second attempt, generated R/F statements (not seen yet) */
  function examItems(set, attempt) {
    const hand = set.items.map((it) => Object.assign({}, it, { key: "e:" + set.id + ":" + gramHash(it.s) }));
    if (attempt < 1 || set.kind !== "rf") return shuffle(hand);
    const paras = String(set.text).split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
    const pairs = [];
    for (let j = 0; j < 3 && pairs.length < 2; j++) tfItems(paras, attempt * 13 + j, 1).forEach((x) => { if (pairs.length < 2 && !pairs.some((p) => p.s === x.s)) pairs.push(x); });
    const fresh = [];
    pairs.forEach((x) => {
      const rk = "e:" + set.id + ":g" + gramHash(x.s), fk = "e:" + set.id + ":g" + gramHash(x.f[0]);
      if (seenOf(rk).n === 0) fresh.push({ s: x.s, a: "R", ev: x.s, gen: true, key: rk });
      if (seenOf(fk).n === 0) fresh.push({ s: x.f[0], a: "F", ev: x.s, gen: true, key: fk });
    });
    return shuffle(hand.concat(fresh));
  }
  /* listening: from the second attempt the gap and the dictation use other sentences of the transcript */
  function listenParts(tr, attempt) {
    const base = { before: tr.clozeBefore, target: tr.clozeTarget, after: tr.clozeAfter, opts: tr.clozeOptions || null, dict: tr.dictationSentence || null };
    const sents = sentencesOf(tr.transcript || "");
    if (attempt <= 1 || sents.length < 2) return base;
    const k = (attempt - 1) % sents.length, s = sents[k];
    const words = s.match(/[A-Za-zÄÖÜäöüß]{6,}/g) || [];
    if (!words.length) return base;
    const target = words[attempt % words.length];
    const at = s.search(new RegExp("(?<!\\p{L})" + target + "(?!\\p{L})", "u"));
    const pool = [...new Set((tr.transcript.match(/[A-Za-zÄÖÜäöüß]{6,}/g) || []).filter((w) => w !== target))];
    if (at < 0 || pool.length < 3) return base;
    return { before: s.slice(0, at), target, after: s.slice(at + target.length), opts: [target, ...shuffle(pool).slice(0, 3)], dict: sents[(k + 1) % sents.length] };
  }

  function setLevel(lv) { P.level = lv; if (P.rating < RATING[lv][0] || P.rating >= RATING[lv][1]) P.rating = START_RATING[lv]; save(); }
  const A = {
    onbLang: (el) => { P.ui = el.dataset.v; applyPrefs(); ONB.step = 1; route(); },
    onbBack: () => { ONB.step = Math.max(0, ONB.step - 1); route(); },
    onbLevel: (el) => { setLevel(el.dataset.v); ONB.step = 2; route(); },
    onbTest: () => { ONB.fromTest = true; startRun(placementRun()); },
    onbGoal: (el) => { P.goal = +el.dataset.v; $$(".choice[data-act=onbGoal]").forEach((c) => c.classList.toggle("on", c === el)); },
    onbFinish: () => { const n = $("#onbName"); P.name = n ? n.value.trim().slice(0, 30) : ""; P.onboarded = true; save(); toast(t("welcome_toast")); go("#/home"); },
    plAccept: (el) => { setLevel(el.dataset.v); if (!P.onboarded) { ONB.step = 2; go("#/welcome"); } else { toast(t("level_set", { lv: el.dataset.v })); go("#/learn/" + el.dataset.v); } },
    plChoose: () => { if (!P.onboarded) { ONB.step = 1; go("#/welcome"); } else go("#/settings"); },
    open: (el) => openItem(el.dataset.id),
    goLevel: (el) => go("#/learn/" + el.dataset.v),
    lvlOverride: (el) => { P.done["ovr:" + el.dataset.v] = { best: 100, n: 1, date: today() }; save(); checkLevelUp(); soft(); },
    setLevel: (el) => { setLevel(el.dataset.v); toast(t("level_set", { lv: el.dataset.v })); soft(); },
    say: (el) => speak(el.dataset.t, el.dataset.slow ? { rate: 0.6 } : el.dataset.fast ? { rate: 1.2 } : {}),
    saveWord: (el) => { const w = WORD_BY_KEY.get(el.dataset.k); if (w) { addToDeck(w.key, { art: w.art, en: w.en, ar: w.ar, ex: w.ex, level: w.level, e: w.e }); save(); toast(t("saved_toast")); } },
    hideHow: () => { P.hideHow = true; save(); route(); },
    review: () => startRun(reviewRun()),
    mistakes: () => { if (!P.mistakes.length) return toast(t("no_mistakes")); startRun(mistakesRun()); },
    artGame: () => startRun(artRun()),
    builder: () => startRun(builderRun()),
    openBank: () => startRun(openRun()),
    matchGame: () => startRun(matchRun()),
    flashCards: () => startRun(flashRun()),
    verbForms: () => startRun(verbRun()),
    plurals: () => startRun(pluralRun()),
    translateIt: () => startRun(transRun()),
    speedRound: () => {
      const c = speedRun(); startRun(c);
      const iv = setInterval(() => { if (!RUN || RUN.cfg !== c) return clearInterval(iv); const el = $("#spdT"); if (el) el.textContent = "⏱ " + Math.max(0, Math.ceil((c.deadline - Date.now()) / 1000)); }, 500);
    },
    matchPick: (el) => {
      if (!RUN || RUN.phase !== "answer" || !RUN.match) return;
      const m = RUN.match, s = RUN.steps[RUN.i], side = el.dataset.side, i = +el.dataset.i;
      m.bad = null; m.fresh = null; // only the pair matched on this tap animates
      if (!m.sel || m.sel.side === side) m.sel = { side, i };
      else { if (m.sel.i === i) { m.done.push(i); m.fresh = i; speak(s.pairs[i].de); } else { m.err++; m.bad = { [m.sel.side]: m.sel.i, [side]: i }; } m.sel = null; }
      updStep();
      if (m.done.length === s.pairs.length) check();
      else { const b = $(`#stepHost [data-act=matchPick][data-side="${side}"][data-i="${i}"]`); if (b && !b.disabled) b.focus(); }
    },
    flashFlip: () => { if (!RUN || RUN.phase !== "answer") return; RUN.flip = true; updStep(); const b = $("#checkBtn"); b && b.focus(); },
    flashRate: (el) => { if (!RUN || RUN.phase !== "answer" || !RUN.flip) return; RUN.sel = +el.dataset.v; check(); },
    gateBypass: (el) => { P.done["gate:" + el.dataset.v] = { best: null, n: 1, date: today() }; save(); soft(); },
    reportStep: () => {
      if (!RUN) return; const s = RUN.steps[RUN.i] || {};
      const answer = s.type === "mcq" && s.opts ? s.opts[s.ans] : s.ans != null ? String(s.ans) : s.target ? s.target.join(" ") : "";
      reportProblem({ where: RUN.cfg.title || RUN.cfg.id || "", key: seenKeyOf(s) || s.key || "", type: s.type, task: s.ask || "",
        text: [s.de, s.show, s.word, s.eyebrow].filter(Boolean).join(" | "), options: (s.opts || []).join(" / "), answer });
    },
    reportCopy: () => {
      const full = reportFull(); if (full == null) return;
      const done = () => { toast(t("report_copied")); closeModal(); };
      try { navigator.clipboard.writeText(full).then(done, () => { const ta = $("#reportText"); ta.value = full; ta.select(); document.execCommand("copy"); done(); }); }
      catch (e) { const ta = $("#reportText"); ta.value = full; ta.select(); document.execCommand("copy"); done(); }
    },
    reportSend: () => {
      const full = reportFull(), url = String((window.LESAN_CONFIG || {}).reportUrl || ""); if (full == null || !/^(https:\/\/|mailto:)/.test(url)) return;
      const to = url.replace("{text}", encodeURIComponent(full.slice(0, 1800)));
      if (/^mailto:/.test(to)) location.href = to; else window.open(to, "_blank", "noopener"); closeModal(); toast(t("report_thanks"));
    },
    closeModal: () => closeModal(),
    placement: () => startRun(placementRun()),
    quickListen: () => {
      const lv = P.level === "A0" ? "A1" : P.level;
      const tracks = C.listening[lv] || []; const tr = tracks.find((x) => !isDone("h:" + x.id)) || tracks[Math.floor(Math.random() * tracks.length)];
      if (tr) startRun(listenRun(tr, lv));
    },
    libLv: (el) => { LIB.lv = el.dataset.v; soft(); },
    print: () => window.print(),
    // runner
    quitRun: () => confirmBox(t("quit_title"), t("quit_text"), t("quit"), () => { RUN = null; stopSpeech(); if (!P.onboarded) go("#/welcome"); else back(); }, true),
    pick: (el) => { if (!RUN || RUN.phase !== "answer") return; RUN.sel = +el.dataset.i; $$("#stepHost .opt").forEach((o, i) => { o.classList.toggle("sel", i === RUN.sel); o.setAttribute("aria-checked", i === RUN.sel); }); updBar(); },
    pickArt: (el) => { if (!RUN || RUN.phase !== "answer") return; RUN.sel = el.dataset.v; check(); },
    check: () => { if (RUN) check(); },
    nextStep: () => { if (RUN) advance(); },
    skipStep: () => { if (!RUN || RUN.phase !== "answer") return; RUN.sel = -1; RUN.answers.push(false); RUN.phase = "answer"; advance(); },
    override: () => { if (!RUN || !RUN.fb) return; RUN.answers[RUN.answers.length - 1] = true; RUN.mistakes.pop(); RUN.xp += 10; addXP(10); RUN.fb.ok = true; RUN.fb.title = t("accepted"); RUN.fb.override = false; RUN.fb.answer = ""; updStep(); mountStep(); },
    order: (el) => { if (!RUN || RUN.phase !== "answer") return; RUN.ord.push(+el.dataset.i); updStep(); },
    unorder: (el) => { if (!RUN || RUN.phase !== "answer") return; RUN.ord.splice(+el.dataset.k, 1); updStep(); },
    insChar: (el) => { const i = $("#typeIn"); if (!i || !RUN) return; const s = i.selectionStart != null ? i.selectionStart : i.value.length, e2 = i.selectionEnd != null ? i.selectionEnd : s; i.value = i.value.slice(0, s) + el.dataset.c + i.value.slice(e2); i.focus(); i.selectionStart = i.selectionEnd = s + 1; RUN.val = i.value; updBar(); },
    toggleTr: (el) => { const l = $("#trLine"); if (l) { const h = l.classList.toggle("hidden"); el.setAttribute("aria-expanded", String(!h)); } },
    toggleTranscript: (el) => { const l = $("#transcript"); if (l) { const h = l.classList.toggle("hidden"); el.setAttribute("aria-expanded", String(!h)); } },
    toggleSample: (el) => { const l = $("#sample"); if (l) { const h = l.classList.toggle("hidden"); el.setAttribute("aria-expanded", String(!h)); } },
    // reader
    leaveRead: () => { const R = READ; if (R && R.answered.length && R.answered.length < R.qs.length) confirmBox(t("quit_title"), t("quit_text"), t("quit"), () => { READ = null; back(); }, true); else { READ = null; back(); } },
    rtab: (el) => { const r = $("#reader"); r.classList.toggle("show-q", el.dataset.v === "q"); r.classList.toggle("show-text", el.dataset.v !== "q"); $$(".tabs-mobile button").forEach((b) => b.classList.toggle("on", b === el)); window.scrollTo(0, 0); },
    rpick: (el) => { if (!READ || READ.answered[READ.qi]) return; READ.sel = +el.dataset.i; $("#qpanel").innerHTML = qHTML(); const b = $(`#qpanel [data-act=rpick][data-i="${READ.sel}"]`); b && b.focus(); },
    rcheck: () => { if (READ) rcheck(); },
    rnext: () => { if (READ) rnext(); },
    freeDone: () => { if (!READ) return; const p = READ.p; addXP(15); P.done["r:" + p.id] = { best: null, n: ((P.done["r:" + p.id] || {}).n || 0) + 1, date: today() }; save(); toast("+15 XP"); READ = null; go("#/library"); },
    readPlay: () => readPlay(),
    readRate: (el) => { P.settings.rate = +el.dataset.v; save(); $$("[data-act=readRate]").forEach((b) => b.classList.toggle("on", b === el)); if (READ && READ.playing) { const R0 = READ; stopSpeech(); setTimeout(() => { if (READ === R0 && CUR === "read") readPlay(); }, 150); } },
    toolGender: (el) => { P.settings.gender = !P.settings.gender; save(); $("#passage").classList.toggle("gender-on", P.settings.gender); el.classList.toggle("on", P.settings.gender); refreshLegend(); },
    toolClause: (el) => { P.settings.clauses = !P.settings.clauses; save(); $("#passage").classList.toggle("clause-on", P.settings.clauses); el.classList.toggle("on", P.settings.clauses); refreshLegend(); },
    fontUp: () => { P.settings.read = clamp(+(P.settings.read + 0.1).toFixed(2), 0.8, 1.6); save(); applyPrefs(); },
    fontDown: () => { P.settings.read = clamp(+(P.settings.read - 0.1).toFixed(2), 0.8, 1.6); save(); applyPrefs(); },
    closePop: () => closePop(),
    popSave: (el) => { if (POP_DATA) { addToDeck(POP_DATA.key, { art: POP_DATA.art, en: POP_DATA.en, ar: POP_DATA.ar, ex: POP_DATA.ex, level: POP_DATA.level }); save(); el.disabled = true; el.innerHTML = ic("star") + " " + t("saved"); toast(t("saved_toast")); } },
    // modal
    modalBg: (el, e) => { if (e.target === el) closeModal(); },
    modalClose: () => closeModal(),
    modalOk: () => { const cb = MODAL_CB.ok; closeModal(); cb && cb(); },
    // settings
    setUi: (el) => { P.ui = el.dataset.v; save(); applyPrefs(); buildCatalog(); route(); },
    setTheme: (el) => { P.settings.theme = el.dataset.v; save(); applyPrefs(); soft(); },
    setRead: (el) => { P.settings.read = +el.dataset.v; save(); applyPrefs(); soft(); },
    setRate: (el) => { P.settings.rate = +el.dataset.v; save(); speak("Hallo! Ich lerne Deutsch."); soft(); },
    setTrans: (el) => { P.settings.trans = el.dataset.v; save(); soft(); },
    setGoal: (el) => { P.goal = +el.dataset.v; save(); soft(); },
    toggle: (el) => { P.settings[el.dataset.k] = el.checked; save(); if (el.dataset.k === "preview") renderChrome(CUR); },
    exportData: () => download("lesan-backup-" + today() + ".json", P),
    importData: () => pickFile((d) => { if (!d || d.v !== 10) return toast(t("bad_file")); confirmBox(t("import"), t("import_confirm"), t("import"), () => { P = fix(d); save(); applyPrefs(); buildCatalog(); toast(t("imported")); route(); }); }),
    importPassages: () => pickFile((d) => {
      const arr = (Array.isArray(d) ? d : [d]).slice(0, 300); let n = 0;
      const builtIn = new Set([...C.passages, ...X.passages].map((p) => p.id));
      arr.forEach((raw, i) => {
        if (raw && builtIn.has(raw.id)) return; // built-in texts are already in the app
        const p = sanitizePassage(raw); if (!p) return;
        p.id = /^c_/.test(p.id) ? p.id : "c_" + (raw && raw.id ? p.id : Date.now().toString(36) + "_" + i);
        P.custom = P.custom.filter((x) => x.id !== p.id); P.custom.push(p); n++;
      });
      save(); buildCatalog(); toast(t("imported_n", { n })); route();
    }),
    exportPassages: () => download("lesan-texte-" + today() + ".json", P.custom.length ? P.custom : PASSAGES.filter((p) => !p.custom)),
    reset: () => confirmBox(t("reset"), t("reset_confirm"), t("reset"), () => {
      clearTimeout(saveT); saveT = null;
      try { localStorage.removeItem(KEY); } catch (e) { }
      P = defaults();
      // push the fresh profile to disk right away so user_progress.json is not left stale
      if (SERVER_OK) fetch("api/profile", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(P) }).catch(() => { });
      ONB = { step: 0 }; applyPrefs(); buildCatalog(); go("#/welcome");
    }, true),
    addText: () => modal(`<div class="stack"><h2 style="font-size:1.3rem">➕ ${t("add_text")}</h2><p class="small muted">${t("add_text_long")}</p>
      <label class="sr-only" for="ctTitle">${t("title")}</label><input type="text" id="ctTitle" placeholder="${esc(t("title"))}" maxlength="80">
      <label class="sr-only" for="ctBody">${t("paste_here")}</label><textarea id="ctBody" lang="de" placeholder="${esc(t("paste_here"))}" style="min-height:180px" maxlength="20000"></textarea>
      <div class="row wrap"><span class="small bold">${t("level")}:</span><div class="seg" id="ctLv"><button class="on" data-act="ctLv" data-v="auto">${t("level_auto")}</button>${LEVELS.slice(1).map((l) => `<button data-act="ctLv" data-v="${l}">${l}</button>`).join("")}</div></div>
      <div class="list-item" style="border:0;padding:0"><div class="grow"><div class="bold small">${t("auto_q")}</div><div class="xs muted">${t("auto_q_d")}</div></div><label class="switch"><input type="checkbox" id="ctAuto" checked aria-label="${esc(t("auto_q"))}"><span></span></label></div>
      <div class="row" style="justify-content:flex-end"><button class="btn btn-line" data-act="modalClose">${t("cancel")}</button><button class="btn btn-primary" data-act="ctSave">${t("save")}</button></div></div>`),
    ctLv: (el) => { $$("#ctLv button").forEach((b) => b.classList.toggle("on", b === el)); },
    ctSave: () => {
      const ti = $("#ctTitle"), bo = $("#ctBody"); if (!ti || !bo) return;
      const title = ti.value.trim().slice(0, 80), body = bo.value.trim().slice(0, 20000);
      if (!body) return toast(t("paste_here"));
      const on = $("#ctLv .on"), choice = on ? on.dataset.v : "auto";
      const auto = !!($("#ctAuto") && $("#ctAuto").checked);
      const paras = body.split(/\r?\n\s*\r?\n/).map((x) => x.replace(/\s+/g, " ").trim()).filter(Boolean);
      const an = analyzeText(title, paras);
      const lv = LEVELS.includes(choice) ? choice : an.est.level;
      const p = { id: "c_" + Date.now(), title: title || paras[0].slice(0, 40) + "…", level: lv, lexile: LEVELS.includes(choice) ? START_RATING[lv] : an.est.lexile, topic: t("mine"), paragraphs: paras,
        vocab: an.vocab, questions: auto ? an.questions : [], custom: true, wordCount: wc(body), estimate: an.est };
      P.custom.push(p); save(); buildCatalog(); closeModal();
      toast(t("est_level_toast", { lv: an.est.level, lex: an.est.lexile, n: p.questions.length }));
      go("#/read/" + encodeURIComponent(p.id));
    },
    importModules: () => pickFile((d) => {
      const r = sanitizeModules(d);
      if (!r.count) return toast(t("bad_file"));
      const cm = P.customModules || {};
      ["words", "grammar", "listening", "writing"].forEach((k) => {
        cm[k] = cm[k] || {};
        Object.entries(r.mods[k]).forEach(([lv, v]) => {
          if (k === "words" || k === "listening") cm[k][lv] = (cm[k][lv] || []).concat(v);
          else { const cur = cm[k][lv] || {}; Object.keys(v).forEach((f) => { cur[f] = Array.isArray(v[f]) ? (cur[f] || []).concat(v[f]) : v[f]; }); cm[k][lv] = cur; }
        });
      });
      P.customModules = cm; GLOSS_IDX = null; save(); buildCatalog(); toast(t("modules_imported", { n: r.count })); soft();
    }),
    modulesTemplate: () => download("lesan-uebungen-vorlage.json", MODULE_TEMPLATE),
    clearModules: () => confirmBox(t("clear_modules"), t("clear_modules_d"), t("clear_modules"), () => { P.customModules = {}; GLOSS_IDX = null; save(); buildCatalog(); soft(); }, true),
    // speaking
    recToggle: async () => { if (MIC.recording) { MIC.stop(); return; } MIC.onchange = () => { refreshSpk(); if (MIC.url) spkAward(); }; await MIC.start(12000); refreshSpk(); },
    recPlay: () => MIC.play(),
    recog: () => {
      const s = RUN && RUN.steps[RUN.i]; if (!s || s.type !== "speak") return;
      const ok = RECOG.start((alts) => {
        let best = alts[0] || "", bs = -1; alts.forEach((a) => { const v = similarity(a, s.de); if (v > bs) { bs = v; best = a; } });
        SPK.heard = best; SPK.score = Math.max(0, bs); spkAward(); tone(SPK.score >= 0.7);
      }, refreshSpk);
      if (ok) refreshSpk();
    },
    speakPractice: () => startRun(speakRun(lvIdx(P.level) <= 3 ? P.level : "B1")),
    // exam prep
    examPrep: () => go("#/exam"),
    exPick: (el) => { if (!EXAM || EXAM.done) return; EXAM.ans[+el.dataset.i] = el.dataset.v; const pnl = $("#examPanel"); if (pnl) { const y = pnl.scrollTop; pnl.innerHTML = examPanelHTML(); pnl.scrollTop = y; const b = pnl.querySelector(`[data-act=exPick][data-i="${el.dataset.i}"][data-v="${el.dataset.v}"]`); b && b.focus(); } },
    exSubmit: () => submitExam(),
    examAgain: () => route(),
    examLeave: () => { if (EXAM && !EXAM.done && Object.keys(EXAM.ans).length) confirmBox(t("quit_title"), t("quit_text"), t("quit"), () => { EXAM = null; go("#/exam"); }, true); else { EXAM = null; go("#/exam"); } },
  };

  /* custom exercise modules: validation + template */
  const MODULE_TEMPLATE = {
    words: { A1: [{ word: "Schlüssel", art: "der", en: "key", ar: "مفتاح", ex: "Ich suche meinen Schlüssel." }] },
    grammar: { A2: { caseDrills: [{ title: "Dativ nach ‚mit‘ (A2)", sentence: "Ich fahre mit ___ Bus.", options: ["dem", "den", "der", "das"], correct: "dem", explanation: "‚mit‘ + Dativ: der Bus → mit dem Bus." }], verbDrills: [] } },
    listening: { B1: [{ title: "Durchsage in der Mensa", category: "Campus (B1)", transcript: "Liebe Studierende, die Mensa schließt heute ausnahmsweise schon um 14 Uhr.", dictationSentence: "Die Mensa schließt heute schon um 14 Uhr.", clozeBefore: "die Mensa schließt heute ausnahmsweise schon um ", clozeTarget: "14", clozeAfter: " Uhr.", clozeOptions: ["14", "12", "16", "18"], questions: [{ stem: "Wann schließt die Mensa heute?", stemEn: "When does the canteen close today?", options: ["Um 14 Uhr.", "Um 12 Uhr.", "Um 16 Uhr.", "Gar nicht."], correct: 0, explanation: "„… schon um 14 Uhr.“" }] }] },
    writing: { B1: { scrambles: [{ promptEn: "Build a sentence with 'weil':", tokens: ["Ich", "lerne", "Deutsch,", "weil", "ich", "in Berlin", "studieren", "möchte."], ruleNote: "Nach ‚weil‘ steht das Verb am Ende." }], errors: [{ flawed: "Ich habe gestern nach Hause gegangen.", correct: "Ich bin gestern nach Hause gegangen.", hint: "Bewegungsverben bilden das Perfekt mit ‚sein‘." }], prompts: [] } },
  };
  function sanitizeModules(d) {
    const S = (v, n) => (typeof v === "string" ? v.slice(0, n || 400) : "");
    const A4 = (a) => Array.isArray(a) && a.length >= 2 && a.length <= 6 && a.every((x) => typeof x === "string" && x.trim());
    const mods = { words: {}, grammar: {}, listening: {}, writing: {} }; let count = 0;
    if (!d || typeof d !== "object") return { mods, count };
    LEVELS.slice(1).forEach((lv) => {
      const w = ((d.words || {})[lv] || []).filter((x) => x && S(x.word, 60).trim() && S(x.en, 120)).map((x) => ({ word: S(x.word, 60).trim(), art: ["der", "die", "das"].includes(x.art) ? x.art : "", en: S(x.en, 120), ar: S(x.ar, 120), ex: S(x.ex, 200) }));
      if (w.length) { mods.words[lv] = w; count += w.length; }
      const g = (d.grammar || {})[lv];
      if (g && typeof g === "object") {
        const drill = (x) => x && S(x.sentence) && A4(x.options) && x.options.includes(x.correct);
        const clean = (x) => ({ title: S(x.title, 120) || lv, prompt: S(x.prompt, 200), sentence: S(x.sentence), options: x.options.map((o) => S(o, 80)), correct: S(x.correct, 80), explanation: S(x.explanation) });
        const cd = (g.caseDrills || []).filter(drill).map(clean), vd = (g.verbDrills || []).filter(drill).map(clean);
        if (cd.length || vd.length) { mods.grammar[lv] = { caseDrills: cd, verbDrills: vd }; count += cd.length + vd.length; if (g.ruleTitle) mods.grammar[lv].ruleTitle = S(g.ruleTitle, 120); if (g.ruleSummary) mods.grammar[lv].ruleSummary = S(g.ruleSummary, 600); }
      }
      const l = ((d.listening || {})[lv] || []).filter((x) => x && S(x.transcript, 4000).trim() && Array.isArray(x.questions)).map((x, i) => {
        const qs = x.questions.filter((q) => q && S(q.stem) && A4(q.options) && Number.isInteger(q.correct) && q.correct >= 0 && q.correct < q.options.length).map((q) => ({ stem: S(q.stem), stemEn: S(q.stemEn), options: q.options.map((o) => S(o, 200)), correct: q.correct, explanation: S(q.explanation) }));
        const cl = A4(x.clozeOptions) && x.clozeOptions.includes(x.clozeTarget) ? { clozeBefore: S(x.clozeBefore), clozeTarget: S(x.clozeTarget, 80), clozeAfter: S(x.clozeAfter), clozeOptions: x.clozeOptions.map((o) => S(o, 80)) } : {};
        return Object.assign({ id: "cm_" + lv.toLowerCase() + "_" + Date.now().toString(36) + "_" + i, title: S(x.title, 120) || lv, category: S(x.category, 120), transcript: S(x.transcript, 4000), dictationSentence: S(x.dictationSentence, 200), questions: qs }, cl);
      });
      if (l.length) { mods.listening[lv] = l; count += l.length; }
      const wr = (d.writing || {})[lv];
      if (wr && typeof wr === "object") {
        const sc = (wr.scrambles || []).filter((x) => x && Array.isArray(x.tokens) && x.tokens.length >= 2 && x.tokens.every((tk) => typeof tk === "string")).map((x) => ({ promptEn: S(x.promptEn), tokens: x.tokens.map((tk) => S(tk, 60)), ruleNote: S(x.ruleNote) }));
        const er = (wr.errors || []).filter((x) => x && S(x.flawed) && S(x.correct)).map((x) => ({ flawed: S(x.flawed), correct: S(x.correct), hint: S(x.hint) }));
        const pr = (wr.prompts || []).filter((x) => x && S(x.title) && (S(x.descDe) || S(x.descEn))).map((x) => ({ title: S(x.title, 160), descDe: S(x.descDe), descEn: S(x.descEn), connectors: Array.isArray(x.connectors) ? x.connectors.filter((c) => typeof c === "string").map((c) => S(c, 40)).slice(0, 10) : [], sampleText: S(x.sampleText, 2000) }));
        if (sc.length || er.length || pr.length) { mods.writing[lv] = { scrambles: sc, errors: er, prompts: pr }; count += sc.length + er.length + pr.length; }
      }
    });
    return { mods, count };
  }
  function refreshLegend() {
    const S = P.settings, l = $("#legend"); if (!l) return;
    l.classList.toggle("hidden", !(S.gender || S.clauses));
    l.innerHTML = (S.gender ? `<span class="m">der · ${t("masc")}</span><span class="f">die · ${t("fem")}</span><span class="n">das · ${t("neut")}</span>` : "") + (S.clauses ? `<span class="c">${t("clause_legend")}</span>` : "");
  }

  document.addEventListener("click", (e) => {
    const wEl = e.target.closest(".passage .w");
    if (wEl && READ) { e.preventDefault(); POP_KBD = e.detail === 0; openPop(wEl); return; }
    const el = e.target.closest("[data-act]");
    if (!e.target.closest("#pop") && !(el && el.dataset.act === "say")) closePop();
    if (!el) return;
    const fn = A[el.dataset.act];
    if (fn) { if (!/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) e.preventDefault(); fn(el, e); }
  });
  document.addEventListener("input", (e) => {
    if (e.target.id === "libQ") { LIB.q = e.target.value; const pos = e.target.selectionStart; soft(); const n = $("#libQ"); n.focus(); n.setSelectionRange(pos, pos); }
    if (e.target.id === "glossQ") { GQ = e.target.value; const pos = e.target.selectionStart; soft(); const n = $("#glossQ"); n.focus(); n.setSelectionRange(pos, pos); }
    if (e.target.id === "setName") { P.name = e.target.value.trim().slice(0, 30); save(); }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { const hadPop = !!$("#pop"); closePop(hadPop); if ($("#layer").innerHTML) closeModal(); return; }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const ae = document.activeElement || document.body;
    const inText = /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName);
    const onBtn = ae.tagName === "BUTTON" || ae.tagName === "A";
    // modal: keep Tab inside the dialog
    if (e.key === "Tab" && $("#layer .modal")) {
      const f = $$("#layer .modal button:not([disabled]), #layer .modal input, #layer .modal textarea, #layer .modal a[href]");
      if (f.length) { const first = f[0], last = f[f.length - 1]; if (e.shiftKey && ae === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && ae === last) { e.preventDefault(); first.focus(); } }
      return;
    }
    // reader words: arrow keys move between words, Enter/Space opens the word card
    if (ae.classList && ae.classList.contains("w") && ae.closest("#passage")) {
      const ws = $$("#passage .w"), i = ws.indexOf(ae);
      let j = -1;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") j = e.key === "ArrowRight" ? i + 1 : i - 1;
      if (e.key === "Home") j = 0;
      if (e.key === "End") j = ws.length - 1;
      if (j >= 0 && j < ws.length) { e.preventDefault(); ae.tabIndex = -1; ws[j].tabIndex = 0; ws[j].focus(); return; }
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); POP_KBD = true; openPop(ae); return; }
    }
    if (CUR === "run" && RUN) {
      const s = RUN.steps[RUN.i];
      if (e.key === "Enter" && ae.tagName !== "TEXTAREA") {
        // a focused option/token/button keeps its native Enter behaviour (it gets clicked)
        if (onBtn && !["check", "nextStep"].includes(ae.dataset.act)) return;
        e.preventDefault();
        if (RUN.phase === "feedback") advance(); else if (s.graded) check(); else advance();
        return;
      }
      if (inText) return;
      const n = parseInt(e.key, 10);
      if (s.type === "mcq" && n >= 1 && n <= s.opts.length && RUN.phase === "answer") { RUN.sel = n - 1; updStep(); const b = $(`#stepHost [data-act=pick][data-i="${RUN.sel}"]`); b && b.focus(); }
      if (s.type === "article" && n >= 1 && n <= 3 && RUN.phase === "answer") { RUN.sel = ["der", "die", "das"][n - 1]; check(); }
      if (((e.key === " " && !onBtn) || e.key === "r") && (s.audio || s.de)) { e.preventDefault(); speak(s.audio || s.de); }
    }
    if (CUR === "read" && READ && READ.qs.length && !inText && !(ae.classList && ae.classList.contains("w"))) {
      const k = e.key.toUpperCase(), i = "ABCD".indexOf(k), n = parseInt(e.key, 10);
      const idx = i >= 0 ? i : n >= 1 && n <= 4 ? n - 1 : -1;
      if (idx >= 0 && !READ.answered[READ.qi] && idx < READ.qs[READ.qi].idx.length) { READ.sel = idx; $("#qpanel").innerHTML = qHTML(); const b = $(`#qpanel [data-act=rpick][data-i="${idx}"]`); b && b.focus(); }
      if (e.key === "Enter" && !onBtn) { e.preventDefault(); READ.answered[READ.qi] ? rnext() : rcheck(); }
    }
  });
  window.addEventListener("hashchange", route);
  let lastW = innerWidth; window.addEventListener("resize", () => { if (innerWidth !== lastW) { lastW = innerWidth; closePop(); } });
  window.addEventListener("scroll", () => { if (innerWidth > 560 && $("#pop")) closePop(); }, { passive: true });

  /* ------------------------------------------------------------ boot */
  (function migrateOld() {
    try {
      if (P.custom.length || localStorage.getItem("lt10_migrated")) return;
      const raw = localStorage.getItem("lesetheorie_custom_passages"); localStorage.setItem("lt10_migrated", "1");
      if (!raw) return; const arr = JSON.parse(raw);
      if (Array.isArray(arr)) arr.slice(0, 300).forEach((raw) => { const p = sanitizePassage(raw); if (p) { p.id = "c_" + p.id; P.custom.push(p); } });
      save();
    } catch (e) { }
  })();
  /* public API for add-on modules loaded after this file */
  window.LT_APP = {
    readerQuestions, examItems, listenParts, tfItems, qKey, openRun, artRun,
    version: VERSION, get P() { return P; }, save, t, loc, esc, ic, go, route, soft, back, VIEWS, A, EXT, LEVELS,
    speak, stopSpeech, toast, modal, closeModal, confirmBox, addXP, tone, confetti, lvChip, deSpan, artWord, levelName,
    wc, norm, normU, lev, shuffle, sample, clamp, today, mmss, MIC, RECOG, similarity, wordMatchHTML, download, showTrans,
    get CUR() { return CUR; }, get ARG() { return ARG; }, setMount: (f) => { MOUNT = f; }, announce, focusHeading, estimateLevel, analyzeText,
    markSeen, seenOf, gramHash, pickFresh, rankFresh, seenKeyOf, reviewRun, levelStats, lvIdx, examGate, gateHTML, reportProblem,
    startRun, mcq, elo, addSkill, ratingLevel, addToDeck,
  };
  function boot() {
    applyPrefs(); buildCatalog(); route(); syncDown();
    // PWA bits only when served over http(s); file:// cannot load a manifest or a service worker
    if (/^https?:$/.test(location.protocol)) {
      const l = document.createElement("link"); l.rel = "manifest"; l.href = "manifest.json"; document.head.appendChild(l);
      if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => { });
    }
  }
  // wait until add-on scripts placed after app.js have registered their views
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else setTimeout(boot, 0);
})();
