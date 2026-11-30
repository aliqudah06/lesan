/* ==========================================================================
   Lesan – Checkpoint tests (add-on module). Course books put a test after every few lessons and a
   test for the whole book. Lesan does the same with its own material and with active recall:
   the learner has to produce the answer (type the word with its article, the plural, the missing
   word, the dictated sentence, the corrected sentence) instead of only picking it.
   Units = the themed vocabulary sets of a level, in order, grouped by three. Each group also gets its share of
   the grammar topics, listening tracks and writing items of that level. Checkpoint n asks about the
   newest group and about everything before it (incremental); things answered wrongly earlier come
   back first. The last test of a level covers all groups. Four skills as in a course-book test:
   listening, writing, reading and speaking, plus vocabulary and grammar. Nothing is copied from any book.
   ========================================================================== */
(function () {
  "use strict";
  const L = window.LT_APP, TH = window.LT_THEMES, GT = window.LT_GTOPICS || [], C = window.LT_CONTENT, TR = window.LT_TRAIL;
  if (!L || !TH || !TH.length || !C) return;
  const { t, esc, loc, startRun, mcq, shuffle, modal, closeModal, markSeen, seenOf } = L;
  const LVS = ["A1", "A2", "B1", "B2"], PASS = 70;
  let LV = null, LAST = null; // level shown in the dialog

  /* ------------------------------------------------------------ units */
  const CACHE = {};
  const spread = (arr, G) => { const out = Array.from({ length: G }, () => []); arr.forEach((x, i) => out[Math.min(G - 1, Math.floor((i * G) / arr.length))].push(x)); return out; };
  function groups(lv) {
    if (CACHE[lv]) return CACHE[lv];
    const themes = TH.filter((x) => x.lv === lv), G = Math.max(1, Math.round(themes.length / 3));
    const th = spread(themes, G), topics = spread(GT.filter((g) => g.lv === lv), G), tracks = spread(C.listening[lv] || [], G);
    const w = C.writing[lv] || {}, scr = spread(w.scrambles || [], G), err = spread(w.errors || [], G), pro = spread(w.prompts || [], G);
    const texts = TR ? TR.texts.filter((x) => x.lv === lv) : [];
    return (CACHE[lv] = th.map((ts, g) => ({
      i: g, themes: ts, topics: topics[g], tracks: tracks[g], scr: scr[g], err: err[g], pro: pro[g], text: texts.length ? texts[g % texts.length] : null,
      words: ts.flatMap((x) => x.words.map((r) => {
        const m = /^(der|die|das) (.+)$/.exec(r[0]);
        return { id: "w:" + r[0], key: m ? m[2] : r[0], art: m ? m[1] : "", pl: r[1], en: r[2], ar: r[3], ex: r[4], th: x, noun: !!m };
      })),
      drills: topics[g].flatMap((tp) => tp.drills.map((d, j) => ({ id: "g:" + tp.id + ":" + j, d, tp }))).filter((x) => /^[\p{L}][\p{L}' -]{0,24}$/u.test(x.d[1][x.d[2]]) && /_{3}/.test(x.d[0])),
    })));
  }

  /* connectors that mean the same: a typed answer from the same group is right (per-drill extras come from the drill's 5th element) */
  const SYN = [["deshalb", "deswegen", "daher", "darum"], ["statt", "anstatt"], ["als ob", "als wenn"], ["desto", "umso"]];
  const altsOf = (d) => { const a = d[1][d[2]], g = SYN.find((x) => x.includes(a.toLowerCase())); return (g ? g.filter((x) => x !== a.toLowerCase()) : []).concat(d[4] || []); };

  /* things answered wrongly before come back first (the exposure log counts misses and hits per item) */
  const weak = (id) => seenOf("ckx:" + id).n - seenOf("cko:" + id).n;
  function choose(items, n) {
    const pool = shuffle(items.slice()), w = pool.filter((x) => weak(x.id) > 0).sort((a, b) => weak(b.id) - weak(a.id)).slice(0, Math.ceil(n / 2));
    return w.concat(pool.filter((x) => !w.includes(x))).slice(0, n);
  }
  /* newest group + earlier groups: n1 from the newest, n2 from the rest; a short pool is topped up from the other */
  function mix(gs, k, pick, n1, n2) {
    if (k === "final") return choose(gs.flatMap(pick), n1 + n2);
    const a = choose(pick(gs[k]), n1), b = choose(gs.slice(0, k).flatMap(pick), n2);
    const rest = choose(gs.slice(0, k + 1).flatMap(pick).filter((x) => !a.includes(x) && !b.includes(x)), Math.max(0, n1 + n2 - a.length - b.length));
    return a.concat(b, rest);
  }

  /* ------------------------------------------------------------ questions */
  const gloss = (w) => (L.P.ui === "ar" ? w.ar || w.en : w.en);
  const scramble = (tokens) => { let a = tokens.slice(), n = 0; do { a = shuffle(a); } while (a.join(" ") === tokens.join(" ") && ++n < 10); return a; };
  const stemTr = (tr, q, j) => (L.P.ui === "ar" ? (window.LT_EXTRA.arStems[tr.id + "_" + j] || q.stemEn || "") : L.P.ui === "en" ? q.stemEn || "" : "");
  const reg = (w) => new RegExp("(?<![\\p{L}])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![\\p{L}])", "iu");

  function build(lv, k) {
    const gs = groups(lv), fin = k === "final", tally = {}, weakUnits = {};
    const secs = ["listen", "words", "grammar", "read", "write"];
    secs.forEach((s) => (tally[s] = [0, 0]));
    const done = (sec, id, unit) => (ok) => {
      tally[sec][1]++; if (ok) tally[sec][0]++;
      markSeen((ok ? "cko:" : "ckx:") + id);
      if (!ok && unit) weakUnits[unit.id] = unit;
    };
    const wUnit = (w) => ({ id: "tw:" + w.th.id + ":0", title: loc(w.th.title) });
    /* a missed word goes into the review deck and is due today, so it comes back in the next review session */
    const missWord = (w) => { L.addToDeck(w.key, { art: w.art || null, en: w.en, ar: w.ar, ex: w.ex, level: w.th.lv, e: undefined }); const d = L.P.deck[w.key]; if (d) d.due = L.today(); };
    const wordDone = (w, id) => (ok) => { done("words", id, wUnit(w))(ok); if (!ok) missWord(w); };
    const eyebrow = (sec) => t("k_" + sec) + " · " + (fin ? t("ck_final", { lv }) : t("ck_cp", { n: k + 1 }));
    const S = { listen: [], words: [], grammar: [], read: [], write: [], speak: [] };
    const nW = fin ? [6, 6] : [4, 3], nP = fin ? 4 : 2, nC = fin ? 4 : 2, nG = fin ? [4, 4] : [3, 2];

    /* listening: one track with two questions, one dictation (two tracks in the level test) */
    const tracks = mix(gs, k, (g) => g.tracks.map((x) => ({ id: "h:" + x.id, tr: x })), fin ? 3 : 1, fin ? 0 : 1);
    tracks.forEach((x, i) => {
      const tr = x.tr, u = { id: "h:" + tr.id, title: tr.title };
      if (i === 0 || fin) tr.questions.slice(0, 2).forEach((q, j) => S.listen.push(mcq({ key: "ck:" + tr.id + ":" + j, eyebrow: eyebrow("listen"), ask: t("q_listen_q"), de: q.stem, tr: stemTr(tr, q, j), audio: tr.transcript, bigPlay: true,
        opts: q.options, ans: q.correct, optDe: true, why: q.explanation, whyDe: true, onAnswer: done("listen", x.id + j, u) })));
      if (i >= 1 || tracks.length === 1) S.listen.push({ type: "type", graded: true, eyebrow: eyebrow("listen"), ask: t("q_dictation"), sub: t("q_dictation_sub"), audio: tr.dictationSentence, autoplay: true, ans: tr.dictationSentence, onAnswer: done("listen", x.id + "d", u) });
    });

    /* vocabulary: typed recall of the word with its article, the plural, and the word missing from a sentence */
    const words = mix(gs, k, (g) => g.words, nW[0], nW[1]);
    words.forEach((w) => S.words.push({ type: "type", graded: true, eyebrow: eyebrow("words"), ask: t("ck_q_word"), show: gloss(w), ans: (w.art ? w.art + " " : "") + w.key, onAnswer: wordDone(w, w.id) }));
    const scope = fin ? gs : gs.slice(0, k + 1);
    const nouns = scope.flatMap((g) => g.words).filter((w) => w.noun && w.pl && w.pl !== "pl");
    choose([...new Map(nouns.map((w) => [w.id, w])).values()], nP).forEach((w) => S.words.push({ type: "type", graded: true, eyebrow: eyebrow("words"), ask: t("ck_q_plural"), show: w.art + " " + w.key + " · " + gloss(w), ans: "die " + w.pl, alts: [w.pl], onAnswer: wordDone(w, w.id + "p") }));
    const withGap = scope.flatMap((g) => g.words).filter((w) => reg(w.key).test(w.ex) && w.ex.split(/\s+/).length >= 4);
    choose(withGap, nC).forEach((w) => {
      const m = reg(w.key).exec(w.ex), at = m.index;
      S.words.push({ type: "type", graded: true, eyebrow: eyebrow("words"), ask: t("ck_q_cloze"), sub: gloss(w), de: w.ex.slice(0, at) + "___" + w.ex.slice(at + m[0].length), ans: m[0], onAnswer: wordDone(w, w.id + "c") });
    });

    /* grammar: type the missing word of a drill */
    mix(gs, k, (g) => g.drills, nG[0], nG[1]).forEach((x) => S.grammar.push({ type: "type", graded: true, eyebrow: eyebrow("grammar"), ask: t("ck_q_gram"), sub: x.tp.title, de: x.d[0], ans: x.d[1][x.d[2]], alts: altsOf(x.d), hint: x.d[3], allowOverride: true, onAnswer: done("grammar", x.id, { id: "gt:" + x.tp.id, title: x.tp.title }) }));

    /* reading: a short text with two questions (two texts in the level test) */
    const texts = fin ? shuffle(TR ? TR.texts.filter((x) => x.lv === lv) : []).slice(0, 2) : [gs[k].text].filter(Boolean);
    texts.forEach((x) => {
      S.read.push({ type: "text", title: x.title, paras: x.paras, hint: t("tr_read_hint") });
      shuffle(x.rq.slice(0, 3)).slice(0, 2).forEach((q, j) => S.read.push(mcq({ key: "ck:" + x.id + ":" + j, eyebrow: eyebrow("read"), ask: t("tr_q_read"), de: q[0], opts: q[1], ans: 0, optDe: true, why: q[3], whyDe: true, ctx: x.paras, onAnswer: done("read", x.id + j, null) })));
    });

    /* writing: word order, fix the mistake; one short text at the end of a level test */
    mix(gs, k, (g) => g.scr.map((s) => ({ id: "s:" + s.target, s })), fin ? 3 : 2, fin ? 0 : 1).forEach((x) => S.write.push({ type: "order", graded: true, sub: L.P.ui === "en" ? x.s.promptEn : "", tokens: scramble(x.s.tokens), target: x.s.tokens, note: x.s.ruleNote, onAnswer: done("write", x.id, null) }));
    mix(gs, k, (g) => g.err.map((e) => ({ id: "e:" + e.correct, e })), fin ? 3 : 1, fin ? 0 : 1).forEach((x) => S.write.push({ type: "type", graded: true, eyebrow: eyebrow("write"), ask: t("q_fix"), sub: t("q_fix_sub"), de: x.e.flawed, prefill: x.e.flawed, ans: x.e.correct, hint: x.e.hint, exact: true, allowOverride: true, onAnswer: done("write", x.id, null) }));
    if (fin) { const p = shuffle(gs.flatMap((g) => g.pro))[0]; if (p) S.write.push({ type: "write", title: p.title, descDe: p.descDe, desc: p.descEn, connectors: p.connectors, sample: p.sampleText, minWords: { A1: 15, A2: 25, B1: 40, B2: 50 }[lv] }); }

    /* speaking: repeat two sentences from the units (not scored) */
    choose(mix(gs, k, (g) => g.words.filter((w) => w.ex.split(/\s+/).length >= 4 && w.ex.split(/\s+/).length <= 9), fin ? 4 : 2, fin ? 0 : 2).map((w) => ({ id: "x:" + w.id, ex: w.ex })), fin ? 3 : 2).forEach((x) => S.speak.push({ type: "speak", de: x.ex, tr: "" }));

    return { steps: [].concat(S.listen, S.words, S.grammar, S.read, S.write, S.speak), tally, weakUnits, secs };
  }

  /* ------------------------------------------------------------ run + result */
  const cpId = (lv, k) => "ck:" + lv + ":" + k;
  const stat = (lv, k) => L.P.done[cpId(lv, k)] || null;
  function start(lv, k) {
    const gs = groups(lv); if (k !== "final" && !gs[k]) return;
    const b = build(lv, k);
    startRun({ id: cpId(lv, k), title: k === "final" ? t("ck_final", { lv }) : t("ck_cp", { n: k + 1 }) + " · " + lv, titleDe: false, kind: "checkpoint", steps: b.steps, onFinish: (r, pct) => resultHTML(lv, k, b, pct) });
    LAST = b; return b;
  }
  function resultHTML(lv, k, b, pct) {
    const gs = groups(lv), last = k === "final" ? null : k + 1 < gs.length ? k + 1 : "final";
    const ok = pct >= PASS, bar = (s) => { const [c, n] = b.tally[s]; return n ? `<div class="skill-row"><span class="small bold">${t("k_" + s)}</span><div class="progress"><span style="width:${Math.round((c / n) * 100)}%"></span></div><span class="small muted"><bdi dir="ltr">${c}/${n}</bdi></span></div>` : ""; };
    const wk = Object.values(b.weakUnits).slice(0, 6);
    return `<div class="card pad stack-sm"><div class="section-title" style="margin:0">🏁 ${t("ck_result")}</div>
      <p class="small ${ok ? "" : "muted"}">${ok ? t(pct >= 90 ? "ck_great" : "ck_pass", { n: PASS }) : t("ck_retry", { n: PASS })}</p>
      <div class="section-title" style="margin:6px 0 0">${t("tr_skills")}</div>${b.secs.map(bar).join("")}
      ${wk.length ? `<div class="section-title" style="margin:6px 0 0">${t("ck_weak")}</div><div class="row wrap">${wk.map((u) => `<button class="btn btn-line btn-sm" data-act="open" data-id="${esc(u.id)}">${esc(u.title)}</button>`).join("")}</div><p class="xs muted">${t("ck_weak_d")}</p>` : ""}
      <div class="row wrap"><button class="btn btn-primary" data-act="ckGo" data-lv="${lv}" data-v="${k}">${t("ck_again")}</button>${last != null ? `<button class="btn btn-line" data-act="ckGo" data-lv="${lv}" data-v="${last}">${t(last === "final" ? "ck_to_final" : "ck_to_next")}</button>` : ""}<button class="btn btn-ghost" data-act="ckOpen">${t("ck_all")}</button></div></div>`;
  }

  /* ------------------------------------------------------------ dialog */
  const level = () => (LVS.includes(L.P.level) ? L.P.level : L.P.level === "A0" ? "A1" : "B2");
  function dialog() {
    const lv = LV || (LV = level()), gs = groups(lv);
    const doneN = (g) => g.themes.filter((x) => (L.P.done["tw:" + x.id + ":0"] || {}).n).length;
    const row = (k) => {
      const g = gs[k], s = stat(lv, k), names = g.themes.map((x) => loc(x.title)).join(" · "), dn = doneN(g);
      return `<div class="card pad stack-sm"><div class="row between wrap"><b>${t("ck_cp", { n: k + 1 })}</b>${s ? `<span class="chip ${s.best >= PASS ? "good" : "warn"}">${t("tr_best", { n: s.best })}</span>` : ""}</div>
        <p class="small muted" style="margin:0" dir="auto">${esc(names)}</p>
        <div class="row between wrap"><span class="xs muted">${t("ck_units", { a: dn, b: g.themes.length })}</span><button class="btn ${dn ? "btn-primary" : "btn-line"} btn-sm" data-act="ckGo" data-lv="${lv}" data-v="${k}">${t(s ? "ck_again" : "ck_start")}</button></div></div>`;
    };
    const fs = stat(lv, "final"), passed = gs.filter((_, k) => (stat(lv, k) || {}).best >= PASS).length;
    modal(`<h2>🏁 ${t("ck_title")}</h2><p class="small muted">${t("ck_intro")}</p>
      <div class="seg" role="group" aria-label="${esc(t("tr_level"))}" style="margin:10px 0">${LVS.map((l) => `<button class="${lv === l ? "on" : ""}" data-act="ckLv" data-v="${l}">${l}</button>`).join("")}</div>
      <div class="stack-sm" style="max-height:52vh;overflow:auto">${gs.map((_, k) => row(k)).join("")}
        <div class="card pad stack-sm" style="border:2px solid var(--primary)"><div class="row between wrap"><b>${t("ck_final", { lv })}</b>${fs ? `<span class="chip ${fs.best >= PASS ? "good" : "warn"}">${t("tr_best", { n: fs.best })}</span>` : ""}</div>
          <p class="small muted" style="margin:0">${t("ck_final_d", { n: gs.reduce((a, g) => a + g.themes.length, 0), p: passed, q: gs.length })}</p>
          <div class="row" style="justify-content:flex-end"><button class="btn btn-primary btn-sm" data-act="ckGo" data-lv="${lv}" data-v="final">${t(fs ? "ck_again" : "ck_start")}</button></div></div></div>
      <div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn btn-ghost" data-act="closeModal">${t("close")}</button></div>`);
  }

  Object.assign(L.A, {
    ckOpen: () => { LV = null; dialog(); },
    ckLv: (el) => { LV = el.dataset.v; dialog(); },
    ckGo: (el) => { closeModal(); const v = el.dataset.v; start(el.dataset.lv, v === "final" ? "final" : +v); },
  });
  L.EXT.items.ck = (id) => { const [lv, k] = id.split(":"); start(lv, k === "final" ? "final" : +k); };
  L.EXT.practiceTiles.push({ act: "ckOpen", icon: "🏁", title: "ck_title", desc: "ck_tile_d", tint: "--primary-soft" });
  /* milestones in the learning path: checkpoint n right after the last word set of its units, the level test at the end */
  (L.EXT.pathHooks || []).push((lv, items) => {
    if (!LVS.includes(lv)) return items;
    const out = items.slice(), gs = groups(lv);
    gs.forEach((g, k) => {
      const ids = new Set(g.themes.map((x) => "tw:" + x.id + ":"));
      let at = -1; out.forEach((s, i) => { if ([...ids].some((p) => s.id.startsWith(p))) at = i; });
      const item = { id: cpId(lv, k), kind: "checkpoint", icon: "🏁", milestone: true, title: t("ck_cp", { n: k + 1 }), sub: g.themes.map((x) => loc(x.title)).join(" · "), mins: 12 };
      out.splice(at < 0 ? out.length : at + 1, 0, item);
    });
    out.push({ id: cpId(lv, "final"), kind: "checkpoint", icon: "🏆", milestone: true, title: t("ck_final", { lv }), sub: t("ck_final_d", { n: gs.reduce((a, g) => a + g.themes.length, 0), p: gs.filter((_, k) => ((stat(lv, k) || {}).best || 0) >= PASS).length, q: gs.length }), mins: 25 });
    return out;
  });
  window.LT_CHECKPOINTS = { groups, build, PASS, start, get last() { return LAST; } };
})();
