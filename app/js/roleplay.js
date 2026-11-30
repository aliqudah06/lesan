/* ==========================================================================
   Lesan – Sprechtraining: role-play conversations (add-on module, view "#/talk").
   The app plays a partner (spoken with the browser's German voice); the learner answers aloud
   (browser speech recognition, nothing is stored) or types the answer where recognition is not available.
   The answer is checked for the IDEAS it has to contain (keywords per goal, js/roleplay-data.js), not for exact words,
   and the partner reacts. A retry is possible, model answers and useful phrases are shown. Scenarios are original.
   ========================================================================== */
(function () {
  "use strict";
  const L = window.LT_APP, D = window.LT_ROLEPLAY; if (!L || !D || !D.scenarios.length) return;
  const { t, esc, loc, go, speak, shuffle, save, addXP, RECOG } = L;
  const LVS = ["A1", "A2", "B1", "B2"];
  let LV = null;
  const S = { id: null, turn: 0, phase: "ask", scores: [], heard: "", fb: null, listening: false, typed: false, phrases: false, tries: 0, done: false, spoken: -1, draft: "" };

  const sc = (id) => D.scenarios.find((x) => x.id === id);
  const stat = (id) => L.P.done["rp:" + id] || null;
  const level = () => (LVS.includes(L.P.level) ? L.P.level : L.P.level === "A0" ? "A1" : "B2");
  const bubble = (who, name, html, extra) => `<div class="rp-line ${who}"><div class="rp-who xs muted">${esc(name)}</div><div class="rp-bubble ${who}" ${who === "me" ? 'lang="de" dir="ltr"' : 'lang="de" dir="ltr"'}>${html}</div>${extra || ""}</div>`;
  const sayBtn = (text) => `<div class="row" style="gap:4px"><button class="icon-btn" data-act="say" data-t="${esc(text)}" aria-label="${esc(t("listen"))}">${L.ic("sound")}</button><button class="icon-btn" data-act="say" data-slow="1" data-t="${esc(text)}" aria-label="${esc(t("slow"))}" title="${esc(t("slow"))}">🐢</button></div>`;

  function reset(s) { Object.assign(S, { id: s.id, turn: 0, phase: "ask", scores: [], heard: "", fb: null, listening: false, typed: !RECOG.supported(), phrases: false, tries: 0, done: false, spoken: -1, draft: "" }); }

  /* ------------------------------------------------------------ list */
  function list() {
    const lv = LV || (LV = level()), all = D.scenarios.filter((x) => x.lv === lv);
    return `<div class="stack" style="max-width:900px"><div><h1 class="page-title">🎭 ${t("rp_title")}</h1><p class="muted">${t("rp_intro")}</p></div>
      ${RECOG.supported() ? "" : `<div class="callout"><span class="ico">ℹ️</span><div class="small">${t("rp_note_typed")}</div></div>`}
      <div class="seg" role="group" aria-label="${esc(t("tr_level"))}">${LVS.map((l) => `<button class="${lv === l ? "on" : ""}" data-act="talkLv" data-v="${l}">${l}</button>`).join("")}</div>
      <div class="grid g2">${all.map((x) => { const st = stat(x.id); return `<div class="card pad stack-sm"><div class="row between wrap"><h2 style="font-size:1.1rem;margin:0">${x.icon} ${esc(loc(x.title))}</h2>${st ? `<span class="chip ${st.best >= 70 ? "good" : "warn"}">${t("tr_best", { n: st.best })}</span>` : ""}</div>
        <p class="small muted" style="margin:0" dir="auto">${esc(loc(x.setting))}</p>
        <div class="row between wrap"><span class="xs muted">${t("rp_turns", { n: x.turns.length })} · ${esc(x.partner)}</span><button class="btn btn-primary btn-sm" data-act="talkGo" data-id="${x.id}">${t(st ? "ck_again" : "ck_start")}</button></div></div>`; }).join("")}</div></div>`;
  }

  /* ------------------------------------------------------------ scene */
  function scene(s) {
    const n = s.turns.length;
    if (S.done) return result(s);
    const tn = s.turns[S.turn], hist = [];
    for (let i = 0; i < S.turn; i++) { const u = s.turns[i], h = S.scores[i]; hist.push(bubble("them", s.partner, esc(u.say)) + (h && h.heard ? bubble("me", t("rp_you"), esc(h.heard)) : "") + (h && h.react ? bubble("them", s.partner, esc(h.react)) : "")); }
    let body = "";
    if (S.phase === "ask") {
      const chips = tn.goals.map((g) => `<li>${esc(loc({ en: g[0][0], ar: g[0][1], de: g[0][2] }))}</li>`).join("");
      const phrases = S.phrases ? `<div class="card pad stack-sm"><b class="small">${t("rp_help")}</b><div class="row wrap" lang="de" dir="ltr">${tn.phrases.map((p) => `<span class="chip">${esc(p)}</span>`).join("")}</div></div>` : "";
      const typed = S.typed || !RECOG.supported();
      body = `<div class="card pad stack-sm"><div class="eyebrow">${t("rp_your_turn")}</div><div class="bold" dir="auto">${esc(loc({ en: tn.task[0], ar: tn.task[1], de: tn.task[2] }))}</div>
          <div class="xs muted">${t("rp_include")}</div><ul class="small" style="margin:0;padding-inline-start:18px" dir="auto">${chips}</ul></div>${phrases}
        ${typed
          ? `<div class="stack-sm"><textarea id="talkIn" rows="3" lang="de" dir="ltr" autocomplete="off" spellcheck="false" placeholder="${esc(t("rp_placeholder"))}" style="width:100%;font-size:1.05rem">${esc(S.draft)}</textarea>
              <div class="row wrap" dir="ltr">${["ä", "ö", "ü", "ß"].map((c) => `<button class="token" style="padding:6px 12px" data-act="talkChar" data-c="${c}">${c}</button>`).join("")}</div>
              <div class="row wrap"><button class="btn btn-primary btn-lg" data-act="talkSend">${t("rp_check")}</button>${RECOG.supported() ? `<button class="btn btn-line" data-act="talkVoice">🎙️ ${t("rp_voice")}</button>` : ""}<button class="btn btn-ghost" data-act="talkPhrases">${t("rp_help")}</button></div></div>`
          : `<div class="row wrap" style="justify-content:center"><button class="btn ${S.listening ? "btn-bad" : "btn-primary"} btn-lg" data-act="talkMic" aria-pressed="${S.listening}">${S.listening ? "■ " + t("rp_listening") : "🎙️ " + t("rp_speak")}</button>
              <button class="btn btn-line" data-act="talkType">⌨️ ${t("rp_type")}</button><button class="btn btn-ghost" data-act="talkPhrases">${t("rp_help")}</button></div><p class="xs muted center">${t("recog_privacy")}</p>`}`;
    } else {
      const f = S.fb, cur = S.scores[S.turn], good = f.frac >= 1 || (tn.goals.length >= 3 && f.frac >= 0.66);
      const last = S.turn + 1 >= n;
      body = `${bubble("me", t("rp_you"), esc(S.heard || "–"), `<div class="row wrap" style="margin-top:4px"><button class="btn btn-ghost btn-sm" data-act="talkFix">✏️ ${t("rp_not_right")}</button></div>`)}
        <div class="card pad stack-sm"><div class="row wrap">${tn.goals.map((g, i) => `<span class="chip ${f.covered[i] ? "good" : "warn"}">${f.covered[i] ? "✓" : "✗"} ${esc(loc({ en: g[0][0], ar: g[0][1], de: g[0][2] }))}</span>`).join("")}</div></div>
        ${bubble("them", s.partner, esc(good ? tn.ok : tn.miss), sayBtn(good ? tn.ok : tn.miss))}
        <details class="card pad" ${good ? "" : "open"}><summary class="bold small">${t("rp_model")}</summary><div class="stack-sm" style="margin-top:8px">${tn.model.map((m) => `<div class="row" lang="de" dir="ltr"><span class="grow">${esc(m)}</span>${sayBtn(m)}</div>`).join("")}</div></details>
        <div class="row wrap">${f.frac < 1 && S.tries < 2 ? `<button class="btn btn-line" data-act="talkRetry">↻ ${t("rp_retry")}</button>` : ""}<button class="btn btn-primary btn-lg" data-act="talkNext">${t(last ? "rp_finish" : "rp_next")}</button></div>`;
    }
    return `<div class="stack" style="max-width:760px;margin:0 auto"><div class="row between wrap"><a class="btn btn-ghost btn-sm" href="#/talk">← ${t("rp_all")}</a><span class="small muted">${s.icon} ${esc(loc(s.title))} · ${t("rp_turn", { n: S.turn + 1, m: n })}</span></div>
      <div class="progress" aria-hidden="true"><span style="width:${Math.round((S.turn / n) * 100)}%"></span></div>
      ${S.turn === 0 && S.phase === "ask" ? `<div class="callout"><span class="ico">🎭</span><div class="small"><b>${t("rp_you_are")}</b> ${esc(loc(s.setting))}</div></div>` : ""}
      <div class="rp-chat stack-sm" aria-live="polite">${hist.join("")}${S.phase === "ask" ? bubble("them", s.partner, esc(tn.say), sayBtn(tn.say)) : bubble("them", s.partner, esc(tn.say))}</div>${body}</div>
      <style>.rp-line{display:flex;flex-direction:column;gap:2px}.rp-line.me{align-items:flex-end}.rp-bubble{max-width:88%;padding:10px 14px;border-radius:16px;background:var(--surface-2,#f1f1f1);font-size:1.05rem}.rp-bubble.me{background:var(--primary-soft);border-end-end-radius:4px}.rp-bubble.them{border-end-start-radius:4px}</style>`;
  }

  function result(s) {
    const pcts = S.scores.map((x) => (x ? x.frac : 0)), pct = Math.round((pcts.reduce((a, b) => a + b, 0) / s.turns.length) * 100);
    const idx = D.scenarios.filter((x) => x.lv === s.lv), nxt = idx[(idx.indexOf(s) + 1) % idx.length];
    const msg = pct >= 85 ? "rp_great" : pct >= 60 ? "rp_good" : "rp_more";
    return `<div class="stack" style="max-width:760px;margin:0 auto"><h1 class="page-title">🎭 ${t("rp_result")} · ${esc(loc(s.title))}</h1>
      <div class="card pad stack-sm"><div class="kpi"><b>${pct}%</b><span>${t("rp_score", { n: pct })}</span></div><p class="small muted">${t(msg)}</p>
        ${s.turns.map((u, i) => { const h = S.scores[i] || { frac: 0, heard: "" }; return `<div class="list-item"><div class="grow"><div class="small bold" lang="de" dir="ltr">${esc(u.say)}</div><div class="xs muted" lang="de" dir="ltr">${h.heard ? esc(h.heard) : "–"}</div></div><span class="chip ${h.frac >= 1 ? "good" : "warn"}">${Math.round(h.frac * 100)}%</span></div>`; }).join("")}</div>
      <div class="row wrap"><button class="btn btn-primary" data-act="talkGo" data-id="${s.id}">${t("rp_again")}</button>${nxt && nxt !== s ? `<button class="btn btn-line" data-act="talkGo" data-id="${nxt.id}">${t("rp_next_sc")}</button>` : ""}<a class="btn btn-ghost" href="#/talk">${t("rp_all")}</a></div></div>`;
  }

  /* ------------------------------------------------------------ logic */
  function evaluate(alts) {
    const s = sc(S.id), tn = s.turns[S.turn]; if (!s || !alts.length) return;
    let best = alts[0], bm = D.match(tn.goals, best);
    alts.forEach((a) => { const m = D.match(tn.goals, a); if (m.frac > bm.frac) { best = a; bm = m; } });
    judge(best, bm);
  }
  function judge(text, m) {
    const s = sc(S.id), tn = s.turns[S.turn], good = m.frac >= 1 || (tn.goals.length >= 3 && m.frac >= 0.66);
    S.heard = text; S.fb = m; S.tries++; S.phase = "fb"; S.listening = false;
    const prev = S.scores[S.turn];
    if (!prev || m.frac >= prev.frac) S.scores[S.turn] = { frac: m.frac, heard: text, react: good ? tn.ok : tn.miss };
    L.tone && L.tone(good); speak(good ? tn.ok : tn.miss);
  }
  const finish = () => {
    const s = sc(S.id); S.done = true;
    const pct = Math.round((S.scores.reduce((a, x) => a + (x ? x.frac : 0), 0) / s.turns.length) * 100), d = L.P.done["rp:" + s.id] || { best: 0, n: 0 };
    L.P.done["rp:" + s.id] = { best: Math.max(d.best || 0, pct), n: (d.n || 0) + 1, date: L.today() };
    addXP(5 + Math.round(pct / 10)); save(); if (pct >= 85 && L.confetti) L.confetti();
  };

  const view = (arg) => { const s = arg && sc(arg); if (!s) return list(); if (S.id !== s.id) reset(s); return scene(s); };
  L.VIEWS.talk = (arg) => {
    const html = view(arg), s = arg && sc(arg);
    if (s) L.setMount(() => {
      const ta = document.querySelector("#talkIn"); if (ta) { ta.addEventListener("input", () => { S.draft = ta.value; }); ta.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); L.A.talkSend(); } }); }
      if (!S.done && S.phase === "ask" && S.spoken !== S.turn) { S.spoken = S.turn; setTimeout(() => speak(s.turns[S.turn].say), 250); }
    });
    return html;
  };

  Object.assign(L.A, {
    talkOpen: () => go("#/talk"),
    talkLv: (el) => { LV = el.dataset.v; L.soft(); },
    talkGo: (el) => { const s = sc(el.dataset.id); if (!s) return; reset(s); if (location.hash === "#/talk/" + s.id) L.soft(); else go("#/talk/" + s.id); },
    talkMic: () => {
      if (RECOG.listening) { RECOG.stop(); S.listening = false; L.soft(); return; }
      S.listening = true;
      const ok = RECOG.start((alts) => evaluate(alts), () => { S.listening = false; L.soft(); });
      if (!ok) { S.listening = false; S.typed = true; } L.soft();
    },
    talkType: () => { RECOG.stop(); S.typed = true; S.listening = false; L.soft(); },
    talkVoice: () => { S.typed = false; L.soft(); },
    talkPhrases: () => { S.phrases = !S.phrases; L.soft(); },
    talkChar: (el) => { const ta = document.querySelector("#talkIn"); if (!ta) return; const a = ta.selectionStart || ta.value.length, b = ta.selectionEnd || a; ta.value = ta.value.slice(0, a) + el.dataset.c + ta.value.slice(b); S.draft = ta.value; ta.focus(); ta.selectionStart = ta.selectionEnd = a + 1; },
    talkSend: () => { const ta = document.querySelector("#talkIn"); const txt = ta ? ta.value.trim() : ""; if (!txt) return; const tn = sc(S.id).turns[S.turn]; S.draft = ""; judge(txt, D.match(tn.goals, txt)); L.soft(); },
    talkFix: () => { S.draft = S.heard; S.typed = true; S.phase = "ask"; S.tries = Math.max(0, S.tries - 1); L.soft(); },
    talkRetry: () => { S.phase = "ask"; S.fb = null; S.draft = ""; L.soft(); },
    talkNext: () => { const s = sc(S.id); L.stopSpeech && L.stopSpeech(); if (S.turn + 1 >= s.turns.length) finish(); else { S.turn++; S.phase = "ask"; S.fb = null; S.tries = 0; S.draft = ""; S.heard = ""; } L.soft(); window.scrollTo(0, 0); },
  });
  L.EXT.focus.push((name, arg) => name === "talk" && !!arg);
  L.EXT.navAlias.talk = "practice";
  L.EXT.practiceTiles.push({ act: "talkOpen", icon: "🎭", title: "rp_title", desc: "rp_tile_d", tint: "--primary-soft" });
  /* in the learning path: the role-plays of a level are spread over it, each one just before a checkpoint (speak first, then the test) */
  L.EXT.items.rp = (id) => { const s = sc(id); if (!s) return; reset(s); if (location.hash === "#/talk/" + id) L.soft(); else go("#/talk/" + id); };
  (L.EXT.pathHooks || []).push((lv, items) => {
    const rs = D.scenarios.filter((x) => x.lv === lv); if (!rs.length) return items;
    const out = items.slice(), cks = out.filter((s) => s.id.startsWith("ck:" + lv + ":") && !s.id.endsWith(":final"));
    rs.forEach((x, j) => {
      const item = { id: "rp:" + x.id, kind: "roleplay", icon: x.icon, milestone: true, title: loc(x.title), sub: t("k_roleplay") + " · " + x.partner, mins: 6 };
      const ck = cks.length ? cks[Math.max(0, Math.floor(((j + 1) * cks.length) / rs.length) - 1)] : null, at = ck ? out.indexOf(ck) : Math.round(((j + 1) * out.length) / (rs.length + 1));
      out.splice(at, 0, item);
    });
    return out;
  });
})();
