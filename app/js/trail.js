/* ==========================================================================
   Lesan – Themenpfad (mixed trail). Add-on module: registers a Practice tile and an item opener.
   The idea is borrowed from adaptive reading programs: the learner always works at the level that fits.
   Here that level is the reading rating Lesan already keeps (P.rating, an Elo-style score moved by every
   reading question). One trail = one original text (js/trail-data.js, js/trail-data-2.js) worked through four skills in a mixed
   order: reading questions, listening (true/false, dictation), writing (put in order, fix, a short text)
   and speaking (repeat sentences). Reading questions move the rating; the result page says where it went,
   and the next trail picks the level from the new rating. Nothing here is copied from another product.
   ========================================================================== */
(function () {
  "use strict";
  const L = window.LT_APP, D = window.LT_TRAIL; if (!L || !D || !D.texts.length) return;
  const { t, esc, loc, startRun, mcq, elo, addSkill, ratingLevel, shuffle, save, addXP, modal, closeModal, lvIdx } = L;
  const LVS = ["A1", "A2", "B1", "B2"], MIN_WORDS = { A1: 15, A2: 25, B1: 40, B2: 50 };
  let FORCE = null; // a level chosen in the dialog; null = automatic (from the reading rating)

  const autoLv = () => { const l = ratingLevel(L.P.rating); return l === "A0" || l === "A1" ? "A1" : l === "A2" ? "A2" : l === "B1" ? "B1" : "B2"; };
  const curLv = () => FORCE || autoLv();
  const stat = (id) => L.P.done["tr:" + id] || { n: 0, best: 0, date: "" };
  const byId = (id) => D.texts.find((x) => x.id === id);

  /* automatic choice: the topic done least often at this level (oldest first) */
  const leastDone = (list) => shuffle(list).sort((a, b) => (stat(a.id).n - stat(b.id).n) || String(stat(a.id).date).localeCompare(String(stat(b.id).date)))[0];
  function pick(themeId, lv) {
    if (themeId && themeId !== "auto") return leastDone(D.texts.filter((x) => x.theme === themeId && x.lv === lv));
    return shuffle(D.texts.filter((x) => x.lv === lv)).sort((a, b) => (stat(a.id).n - stat(b.id).n) || String(stat(a.id).date).localeCompare(String(stat(b.id).date)))[0];
  }

  const sentences = (paras) => paras.join(" ").match(/[^.!?]+[.!?]/g).map((s) => s.trim());
  const words = (s) => (s.match(/[\p{L}\d]+/gu) || []).length;
  function scramble(tokens) { let a = tokens.slice(), n = 0; do { a = shuffle(a); } while (a.join(" ") === tokens.join(" ") && ++n < 10); return a; }

  /* the steps of one trail, mixed: reading first, then the skills take turns in changing order */
  function build(x) {
    const tally = { read: [0, 0], listen: [0, 0], write: [0, 0] };
    const count = (k) => (ok) => { tally[k][1]++; if (ok) tally[k][0]++; };
    const full = x.paras.join(" ");
    const ss = shuffle(sentences(x.paras).filter((s) => words(s) >= 4 && words(s) <= 14 && !/[„“:]/.test(s)));
    const dict = ss.find((s) => words(s) <= 12) || ss[0], say = ss.filter((s) => s !== dict).slice(0, 2);
    const toks = x.order.split(/\s+/);

    const R = x.rq.map(([q, opts, skill, why], i) => {
      const last = i === x.rq.length - 1;
      return Object.assign(mcq({
        key: "tr:" + x.id + ":r" + i, ask: t("tr_q_read"), de: q, eyebrow: last ? "⭐ " + t("tr_challenge") : "", opts, ans: 0, optDe: true, why, whyDe: true, ctx: x.paras,
        onAnswer: (ok) => { count("read")(ok); elo(x.lex + (last ? 30 : 0), skill, ok); addSkill(skill, ok); if (last && ok) addXP(5); save(); },
      }), { sk: "R" });
    });
    const Ls = x.lq.map(([s, v, why], i) => ({ type: "mcq", graded: true, sk: "L", key: "tr:" + x.id + ":l" + i, ask: t("tr_q_listen"), de: s, audio: full, bigPlay: true, two: true,
      opts: [t("tr_true"), t("tr_false")], ans: v ? 0 : 1, why, whyDe: true, onAnswer: count("listen") }));
    if (dict) Ls.push({ type: "type", graded: true, sk: "L", ask: t("q_dictation"), sub: t("q_dictation_sub"), audio: dict, autoplay: true, ans: dict, seenKey: "tr:" + x.id + ":d", onAnswer: count("listen") });
    const W = [
      { type: "order", graded: true, sk: "W", tokens: scramble(toks), target: toks, seenKey: "tr:" + x.id + ":o", onAnswer: count("write") },
      { type: "type", graded: true, sk: "W", ask: t("q_fix"), sub: t("q_fix_sub"), de: x.fix[0], prefill: x.fix[0], ans: x.fix[1], hint: x.fix[2], exact: true, allowOverride: true, seenKey: "tr:" + x.id + ":f", onAnswer: count("write") },
    ];
    const S = say.map((s) => ({ type: "speak", de: s, tr: "", sk: "S" }));

    const buckets = { R, L: Ls, W, S }, seq = [];
    let first = true;
    while (Object.values(buckets).some((b) => b.length)) {
      let ks = shuffle(Object.keys(buckets).filter((k) => buckets[k].length));
      if (first) { ks = ["R"].concat(ks.filter((k) => k !== "R")); first = false; }
      if (seq.length && ks.length > 1 && ks[0] === seq[seq.length - 1].sk) ks.push(ks.shift()); // never the same skill twice in a row when avoidable
      ks.forEach((k) => seq.push(buckets[k].shift()));
    }
    const [wt, wd, conn, sample] = x.wr;
    const free = { type: "write", sk: "W", title: wt, descDe: "Schreibe ein paar Sätze zu diesem Thema und benutze die Wörter unten.", desc: wd, connectors: conn, sample, minWords: MIN_WORDS[x.lv] || 20 };
    const head = { type: "text", title: x.title, paras: x.paras, hint: t("tr_read_hint") };
    return { steps: [head].concat(seq, [free]), tally, spoken: S.length };
  }

  function start(x) {
    if (!x) return;
    const r0 = L.P.rating, b = build(x);
    startRun({ id: "tr:" + x.id, title: x.title, kind: "trail", steps: b.steps, onFinish: (r, pct) => resultHTML(x, b, r0, pct) });
  }

  function resultHTML(x, b, r0, pct) {
    const now = autoLv(), d = L.P.rating - r0;
    const msg = lvIdx(now) > lvIdx(x.lv) ? t("tr_up") : lvIdx(now) < lvIdx(x.lv) ? t("tr_down") : t("tr_same", { lv: now });
    const bar = (k, label) => { const [c, n] = b.tally[k]; return n ? `<div class="skill-row"><span class="small bold">${label}</span><div class="progress"><span style="width:${Math.round((c / n) * 100)}%"></span></div><span class="small muted"><bdi dir="ltr">${c}/${n}</bdi></span></div>` : ""; };
    return `<div class="card pad stack-sm"><div class="section-title" style="margin:0">🧭 ${t("tr_result")}</div>
      <div class="small">${t("tr_rating")}: <bdi dir="ltr"><b>${L.P.rating}</b> (${d >= 0 ? "+" : ""}${d})</bdi></div>
      <p class="small muted">${msg}</p>
      <div class="section-title" style="margin:6px 0 0">${t("tr_skills")}</div>
      ${bar("read", t("k_read"))}${bar("listen", t("k_listen"))}${bar("write", t("k_write"))}
      ${b.spoken ? `<div class="small">🎙️ ${t("tr_spoken", { n: b.spoken })}</div>` : ""}
      <div class="row wrap"><button class="btn btn-primary" data-act="trailNext">${t("tr_next")}</button></div></div>`;
  }

  function dialog() {
    const lv = curLv();
    const best = (th) => { const ss = D.texts.filter((x) => x.theme === th && x.lv === lv).map((x) => stat(x.id)).filter((x) => x.n); return ss.length ? `<span class="xs muted">${t("tr_best", { n: Math.max(...ss.map((x) => x.best)) })}</span>` : ""; };
    modal(`<h2>🧭 ${t("tr_title")}</h2><p class="small muted">${t("tr_intro")}</p>
      <div class="seg" role="group" aria-label="${esc(t("tr_level"))}" style="margin:10px 0"><button class="${FORCE ? "" : "on"}" data-act="trailLv" data-v="auto">${t("tr_auto")}</button>${LVS.map((l) => `<button class="${FORCE === l ? "on" : ""}" data-act="trailLv" data-v="${l}">${l}</button>`).join("")}</div>
      <button class="btn btn-primary btn-lg" style="width:100%" data-act="trailGo" data-v="auto">✨ ${t("tr_go")} · ${lv}</button>
      <div class="stack-sm" style="margin-top:12px">${D.themes.map((th) => `<button class="btn btn-line" style="justify-content:space-between;width:100%" data-act="trailGo" data-v="${th.id}"><span>${th.icon} ${esc(loc(th.title))}</span>${best(th.id)}</button>`).join("")}</div>
      <div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn btn-ghost" data-act="closeModal">${t("close")}</button></div>`);
  }

  Object.assign(L.A, {
    trailOpen: () => { FORCE = null; dialog(); },
    trailLv: (el) => { FORCE = el.dataset.v === "auto" ? null : el.dataset.v; dialog(); },
    trailGo: (el) => { closeModal(); start(pick(el.dataset.v, curLv())); },
    trailNext: () => start(pick("auto", curLv())),
  });
  L.EXT.items.tr = (id) => start(byId(id));
  L.EXT.practiceTiles.push({ act: "trailOpen", icon: "🧭", title: "tr_title", desc: "tr_tile_d", tint: "--primary-soft" });
})();
