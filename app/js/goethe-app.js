/* ==========================================================================
   Lesan – certificate exam practice (#/goethe), B1 · B2 · C1.
   Content: js/goethe-b1.js, goethe-b2.js, goethe-c1.js (original texts in the official module structure).
   Each level opens via LT_APP.examGate (level reached, or half of the level below done, or "try anyway").
   Results: P.done["gz:<lv>:<module>:<n>"] = { best %, n attempts, date }.
   ========================================================================== */
(function () {
  "use strict";
  const L = window.LT_APP; if (!L) return;
  const { t, esc, ic, go, save, today, mmss, wc, tone, addXP, MIC } = L;
  const G = () => window.LT_GOETHE || { sets: {} };
  const $ = (s, r = document) => r.querySelector(s);
  const de = (s) => `<span lang="de" dir="ltr">${esc(s)}</span>`;
  const LVS = ["B1", "B2", "C1"];
  const MODS = [["lesen", "📖"], ["hoeren", "🎧"], ["schreiben", "✍️"], ["sprechen", "🎙️"]];
  let RUN = null, TIMER = null;

  const key = (tok, m, n) => "gz:" + tok + ":" + m + ":" + n;
  const sets = (lv) => (G().sets[lv] || []).slice().sort((a, b) => a.no - b.no);
  const tokOf = (lv, no) => (no === 1 ? lv : lv + "-" + no);
  const label = (tok) => { const [lv, no] = tok.split("-"); return lv + (no ? " · " + t("gz_set", { n: no }) : ""); };
  const result = (lv, m, n) => L.P.done[key(lv, m, n)] || null;
  function stop() { clearInterval(TIMER); TIMER = null; try { speechSynthesis.cancel(); } catch (e) { } if (RUN && RUN.rec) { try { MIC.stop(); } catch (e) { } } }
  const back = (to) => `<a class="btn btn-ghost btn-sm" href="#/goethe${to ? "/" + to : ""}">${ic("back", "flip-x")} ${t("back")}</a>`;
  const paras = (s) => String(s || "").split(/\n\s*\n/).map((p) => `<p>${esc(p.trim()).replace(/___(\d+)___/g, '<b class="gz-gap">($1)</b>')}</p>`).join("");

  /* normalise items of a Teil into { q, opts, a } */
  function items(teil) {
    const raw = [].concat(teil.items || [], ...(teil.blocks || []).map((b) => b.items || []));
    const listKeys = teil.list ? teil.list.map((x) => x[0]) : null;
    const needsZero = raw.some((it) => it[1] === "0");
    return raw.map((it) => {
      if (Array.isArray(it[1])) return { q: it[0], opts: it[1], a: it[2], letters: true };
      if (typeof it[1] === "string") { const o = listKeys.concat(needsZero ? ["0"] : []); return { q: it[0], opts: o, a: o.indexOf(it[1]), keys: true }; }
      return { q: it[0], opts: teil.opts, a: it[1] };
    });
  }

  /* ---------------------------------------------------------------- views */
  function view(arg) {
    stop(); RUN = null;
    const [tok, mod, n] = String(arg || "").split("/");
    if (!tok) return overview();
    const lv = tok.split("-")[0], no = +(tok.split("-")[1] || 1);
    if (!LVS.includes(lv) || !sets(lv).length) { setTimeout(() => go("#/goethe"), 0); return ""; }
    if (!L.examGate(lv).open) return L.gateHTML(lv, t("gz_title"), back());
    if (!mod) return levelView(lv);
    const set = sets(lv).find((x) => x.no === no), M = set && set[mod]; if (!M) { setTimeout(() => go("#/goethe/" + lv), 0); return ""; }
    if (mod === "schreiben") return writeView(tok, M.aufgaben.find((a) => a.n === +n) || M.aufgaben[0]);
    if (mod === "sprechen") return speakView(tok, M, M.aufgaben.find((a) => a.n === +n) || M.aufgaben[0]);
    return teilView(tok, mod, M.teile.find((x) => x.n === +n) || M.teile[0]);
  }

  function overview() {
    return `<div class="stack">
      <div><h1 class="page-title">🎓 ${t("gz_title")}</h1><p class="muted">${t("gz_sub")}</p></div>
      <div class="callout"><span class="ico">ℹ️</span><div class="small">${t("gz_note")}</div></div>
      <div class="grid g3">${LVS.map((lv) => { const g = L.examGate(lv), ss = sets(lv); if (!ss.length) return "";
        let parts = 0, done = 0;
        ss.forEach((s) => MODS.forEach(([m]) => (s[m].teile || s[m].aufgaben).forEach((x) => { parts++; if (result(tokOf(lv, s.no), m, x.n)) done++; })));
        return `<a class="tile" href="#/goethe/${lv}" style="--tint:var(--lv-${lv}-soft, var(--primary-soft))">
          <div class="row wrap"><span class="chip lv lv-${lv}">${lv}</span>${g.open ? `<span class="chip">${done}/${parts} ${t("gz_parts")}</span>` : `<span class="chip">🔒 ${t("gz_locked")}</span>`}</div>
          <h3>${t("gz_short")} ${lv}</h3><p>${g.open ? t("gz_sets_n", { n: ss.length }) + " · " + t("gz_level_d") : t("gate_progress", { n: g.done, m: g.need, prev: g.prev })}</p></a>`; }).join("")}</div></div>`;
  }

  function levelView(lv) {
    return `<div class="stack">${back()}<div><h1 class="page-title">${t("gz_short")} ${lv}</h1><p class="muted">${t("gz_level_d")}</p></div>
      ${L.examGate(lv).bypass && !L.examGate(lv).earned && L.lvIdx(L.P.level) < L.lvIdx(lv) ? `<div class="callout warn"><span class="ico">⚠️</span><div class="small">${t("gate_warn", { lv })}</div></div>` : ""}
      ${sets(lv).length > 1 ? `<div class="row wrap">${sets(lv).map((s) => `<button class="btn btn-line btn-sm" data-act="gzJump" data-v="${s.no}">📦 ${t("gz_set", { n: s.no })}</button>`).join("")}</div>` : ""}
      ${sets(lv).map((s) => { const tok = tokOf(lv, s.no); return `<h2 class="section-title" id="gzset${s.no}" style="margin-top:12px;scroll-margin-top:80px">📦 ${esc(s.title)}</h2>` + MODS.map(([m, e]) => { const M = s[m], list = M.teile || M.aufgaben;
        return `<section class="stack-sm"><div class="section-title">${e} ${t("gz_" + m)} <span class="chip">${M.min} ${t("gz_min")}</span></div>
          <div class="grid g3">${list.map((x) => { const r = result(tok, m, x.n), nItems = x.blocks || x.items ? items(x).length : 0;
            return `<a class="tile" href="#/goethe/${tok}/${m}/${x.n}"><div class="row wrap"><span class="chip pri">${m === "schreiben" || m === "sprechen" ? t("gz_task") : "Teil"} ${x.n}</span>
              ${nItems ? `<span class="chip">${nItems} ${t("questions")}</span>` : ""}${x.words ? `<span class="chip">~${x.words} ${t("gz_words")}</span>` : ""}${x.min ? `<span class="chip">⏱ ${x.min} ${t("gz_min")}</span>` : ""}
              ${r ? `<span class="chip ok badge">✓ ${r.best != null ? r.best + "%" : ""}</span>` : ""}</div><h3 lang="de">${esc(x.title)}</h3></a>`; }).join("")}</div></section>`; }).join(""); }).join("")}</div>`;
  }

  /* ---------- Lesen / Hören */
  function teilView(lv, mod, teil) {
    const its = items(teil), audio = mod === "hoeren";
    RUN = { lv, mod, teil, its, ans: {}, checked: false, played: {}, audio };
    const blocks = teil.blocks || [];
    const textCol = audio
      ? blocks.map((b, i) => `<div class="card pad stack-sm"><div class="row wrap between"><b lang="de">${esc(b.head || "")}</b><span id="gzPlay${i}">${playBtn(i)}</span></div>
          <details class="gz-tr" ${RUN.checked ? "open" : ""} hidden><summary>${t("transcript")}</summary><div lang="de" dir="ltr">${paras(b.text)}</div></details></div>`).join("")
      : blocks.filter((b) => b.text || b.head).map((b) => `<article class="card reader-text pad"><div class="passage" lang="de" dir="ltr">${b.head ? `<h3>${esc(b.head)}</h3>` : ""}${paras(b.text)}</div></article>`).join("");
    const listHTML = teil.list ? `<div class="card pad stack-sm"><div class="eyebrow">${t("gz_options")}</div>${teil.list.map(([k, x]) => `<div class="small" lang="de"><b>${k})</b> ${esc(x)}</div>`).join("")}${its.some((x) => x.opts.includes("0")) ? `<div class="small"><b>0)</b> ${t("gz_none")}</div>` : ""}</div>` : "";
    return `<div class="stack">${back(lv.split("-")[0])}
      <div class="row wrap between"><div><div class="eyebrow">${t("gz_short")} ${label(lv)} · ${t("gz_" + mod)} · Teil ${teil.n}</div><h1 class="page-title" lang="de">${esc(teil.title)}</h1></div>
        <div class="row"><button class="btn btn-ghost btn-sm" data-act="gzReport" title="${esc(t("report"))}">⚑ <span class="sr-only">${t("report")}</span></button>${teil.min ? `<button class="btn btn-line btn-sm" data-act="gzTimer" data-v="${teil.min}" id="gzClock">⏱ ${teil.min}:00</button>` : ""}</div></div>
      <div class="callout"><span class="ico">📋</span><div class="small" lang="de">${esc(teil.instr)}${audio ? `<br><b>${teil.plays === 2 ? t("gz_play2") : t("gz_play1")}</b>` : ""}</div></div>
      <div class="reader"><div class="reader-text-col stack">${textCol}${listHTML}</div>
      <aside class="reader-q"><div class="card pad stack" id="gzQ">${questionsHTML()}</div></aside></div></div>`;
  }
  function playBtn(i) {
    const max = RUN.teil.plays || 1, used = RUN.played[i] || 0;
    if (RUN.checked) return `<button class="btn btn-soft btn-sm" data-act="gzPlay" data-i="${i}">${ic("sound")} ${t("listen")}</button>`;
    return `<button class="btn btn-primary btn-sm" data-act="gzPlay" data-i="${i}" ${used >= max ? "disabled" : ""}>${ic("play")} ${t("td_play_left", { n: max - used })}</button>`;
  }
  function questionsHTML() {
    const R = RUN, n = Object.keys(R.ans).length;
    const ok = R.its.filter((it, i) => R.ans[i] === it.a).length;
    return `<div class="row between"><span class="eyebrow">${t("answered_n", { n, m: R.its.length })}</span></div>` +
      R.its.map((it, i) => { const a = R.ans[i];
        const lab = (o, j) => it.letters ? String.fromCharCode(97 + j) + ") " + o : it.keys ? o : o;
        const btns = it.opts.map((o, j) => `<button class="${a === j ? "on" : ""}" role="radio" aria-checked="${a === j}" data-act="gzPick" data-i="${i}" data-v="${j}" ${R.checked ? "disabled" : ""} lang="de"
          style="${R.checked && j === it.a ? "outline:2px solid var(--ok)" : R.checked && a === j ? "outline:2px solid var(--bad)" : ""}">${esc(lab(o, j))}</button>`).join("");
        return `<div class="stack-sm td-item"><div class="small"><b>${i + 1}.</b> <span lang="de">${esc(it.q)}</span>${R.checked ? (a === it.a ? " ✅" : " ❌") : ""}</div>
          <div class="seg wrap ${it.letters ? "gz-col" : ""}" role="radiogroup" aria-label="${esc(it.q)}">${btns}</div></div>`; }).join("") +
      (R.checked ? `<div class="callout ok"><span class="ico">🏁</span><div><b>${t("exam_score", { n: ok, m: R.its.length })}</b> · ${Math.round((ok / R.its.length) * 100)}%</div></div>
          <div class="row wrap"><button class="btn btn-line" data-act="gzRetry">${ic("replay")} ${t("again")}</button><a class="btn btn-primary" href="#/goethe/${R.lv.split("-")[0]}">${t("gz_back_level")}</a></div>`
        : `<button class="btn btn-primary btn-block btn-lg" data-act="gzCheck" ${n < R.its.length ? "disabled" : ""}>${t("check")}</button>`);
  }

  /* ---------- Schreiben */
  function draftKey(lv, n) { return "lesan_gz_draft_" + lv + "_" + n; }
  function writeView(lv, task) {
    let draft = ""; try { draft = localStorage.getItem(draftKey(lv, task.n)) || ""; } catch (e) { }
    RUN = { lv, mod: "schreiben", task };
    return `<div class="stack" style="max-width:860px">${back(lv.split("-")[0])}
      <div class="row wrap between"><div><div class="eyebrow">${t("gz_short")} ${label(lv)} · ${t("gz_schreiben")} · ${t("gz_task")} ${task.n} · ${esc(task.register)}</div><h1 class="page-title" lang="de">${esc(task.title)}</h1></div>
        <button class="btn btn-line btn-sm" data-act="gzTimer" data-v="${task.min}" id="gzClock">⏱ ${task.min}:00</button></div>
      <div class="card pad stack-sm" lang="de"><p>${esc(task.prompt)}</p><ul>${task.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>${task.note ? `<p class="small muted">${esc(task.note)}</p>` : ""}</div>
      <div class="card pad stack-sm"><textarea id="gzWrite" lang="de" dir="ltr" style="min-height:260px" aria-label="${esc(t("gz_your_text"))}">${esc(draft)}</textarea>
        <div class="row between small"><span id="gzWc">${wc(draft)} / ~${task.words} ${t("gz_words")}</span><span class="muted">${t("gz_autosave")}</span></div></div>
      <div class="card pad stack-sm"><div class="eyebrow">${t("td_selfcheck")}</div>${task.check.map((c, i) => `<label class="row small" style="gap:8px"><input type="checkbox" data-gzc="${i}"> <span lang="de">${esc(c)}</span></label>`).join("")}
        <button class="btn btn-primary" data-act="gzWriteDone">${t("td_save_rating")}</button></div></div>`;
  }

  /* ---------- Sprechen */
  function speakView(lv, M, task) {
    RUN = { lv, mod: "sprechen", task, phase: "idle", left: 0 };
    return `<div class="stack" style="max-width:860px">${back(lv.split("-")[0])}
      <div><div class="eyebrow">${t("gz_short")} ${label(lv)} · ${t("gz_sprechen")} · ${t("gz_task")} ${task.n}${task.partner ? " · 👥 " + t("gz_partner") : ""}</div><h1 class="page-title" lang="de">${esc(task.title)}</h1></div>
      <div class="card pad stack-sm" lang="de"><p>${esc(task.prompt)}</p>${task.choose ? `<ul>${task.choose.map((c) => `<li><b>${esc(c)}</b></li>`).join("")}</ul>` : ""}<ul>${task.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>
      ${task.partner ? `<div class="callout"><span class="ico">👥</span><div class="small">${t("gz_partner_d")}</div></div>` : ""}
      <div class="card pad stack-sm" id="gzSpeak">${speakHTML()}</div>
      <div class="card pad stack-sm"><div class="eyebrow">${t("td_selfcheck")}</div>${task.check.map((c, i) => `<label class="row small" style="gap:8px"><input type="checkbox" data-gzc="${i}"> <span lang="de">${esc(c)}</span></label>`).join("")}
        <button class="btn btn-primary" data-act="gzSpeakDone">${t("td_save_rating")}</button></div>
      <p class="xs muted">${t("gz_prep_note", { m: M.prep })}</p></div>`;
  }
  function speakHTML() {
    const R = RUN, tk = R.task;
    if (R.phase === "idle") return `<div class="row wrap"><button class="btn btn-primary btn-lg" data-act="gzSpeakStart">▶ ${t("gz_speak_start", { s: mmss(tk.speak) })}</button></div>`;
    if (R.phase === "speak") return `<div class="row wrap between"><b>${MIC.recording ? "🔴 " + t("td_recording") : "🗣️ " + t("td_speak_now")}</b><span class="stat-pill" id="gzLeft" role="timer">${mmss(R.left)}</span></div><button class="btn btn-line" data-act="gzSpeakEnd">${t("td_end_early")}</button>`;
    return `<div class="row wrap">${MIC.url ? `<button class="btn btn-primary" data-act="recPlay">${ic("play")} ${t("rec_play")}</button>` : `<span class="small muted">${t("td_no_rec")}</span>`}<button class="btn btn-line" data-act="gzSpeakStart">${ic("replay")} ${t("again")}</button></div>`;
  }
  async function speakStart() {
    const R = RUN; if (!R) return; stop(); R.phase = "speak"; R.left = R.task.speak; R.rec = true;
    $("#gzSpeak").innerHTML = speakHTML();
    try { await MIC.start((R.task.speak + 2) * 1000); } catch (e) { }
    if (RUN !== R) return; $("#gzSpeak").innerHTML = speakHTML();
    TIMER = setInterval(() => { if (RUN !== R) return stop(); R.left--; const el = $("#gzLeft"); if (el) el.textContent = mmss(R.left); if (R.left <= 0) speakEnd(); }, 1000);
  }
  function speakEnd() { const R = RUN; if (!R || R.phase !== "speak") return; clearInterval(TIMER); try { MIC.stop(); } catch (e) { } R.phase = "done"; setTimeout(() => { const h = $("#gzSpeak"); if (h && RUN === R) h.innerHTML = speakHTML(); }, 600); }

  function record(pct) {
    const R = RUN, k = key(R.lv, R.mod, (R.teil || R.task).n), prev = L.P.done[k];
    L.P.done[k] = { best: Math.max(prev && prev.best != null ? prev.best : 0, pct), n: (prev ? prev.n : 0) + 1, date: today() };
    save();
  }
  function selfPct() { const boxes = Array.from(document.querySelectorAll("[data-gzc]")); return boxes.length ? Math.round((boxes.filter((b) => b.checked).length / boxes.length) * 100) : 0; }

  /* ---------------------------------------------------------------- actions */
  Object.assign(L.A, {
    gzOpen: () => go("#/goethe"),
    gzReport: () => { const R = RUN; if (!R || !R.teil) return; L.reportProblem({ where: "Certificate " + R.lv + " · " + R.mod + " · Teil " + R.teil.n, key: key(R.lv, R.mod, R.teil.n), type: R.mod, task: R.teil.instr,
      text: R.its.map((it, i) => (i + 1) + ") " + it.q.slice(0, 60) + " → " + it.opts[it.a]).join(" | "), options: "", answer: "" }); },
    gzJump: (el) => { const h = document.getElementById("gzset" + el.dataset.v); if (h) h.scrollIntoView({ block: "start" }); },
    gzPick: (el) => { if (!RUN || RUN.checked) return; RUN.ans[+el.dataset.i] = +el.dataset.v; const q = $("#gzQ"); if (q) { const y = scrollY; q.innerHTML = questionsHTML(); scrollTo(0, y); } },
    gzCheck: () => {
      const R = RUN; if (!R || R.checked) return; R.checked = true; stop();
      const ok = R.its.filter((it, i) => R.ans[i] === it.a).length, pct = Math.round((ok / R.its.length) * 100);
      tone(pct >= 60); addXP(ok * 3); record(pct);
      R.its.forEach((it, i) => L.markSeen(key(R.lv, R.mod, R.teil.n) + ":" + i));
      $("#gzQ").innerHTML = questionsHTML();
      document.querySelectorAll(".gz-tr").forEach((d) => { d.hidden = false; });
      (R.teil.blocks || []).forEach((_, i) => { const p = $("#gzPlay" + i); if (p) p.innerHTML = playBtn(i); });
      L.announce(t("exam_score", { n: ok, m: R.its.length }));
    },
    gzRetry: () => L.soft(),
    gzPlay: (el) => {
      const R = RUN; if (!R) return; const i = +el.dataset.i, b = (R.teil.blocks || [])[i]; if (!b) return;
      if (!R.checked) { if ((R.played[i] || 0) >= (R.teil.plays || 1)) return; R.played[i] = (R.played[i] || 0) + 1; }
      el.disabled = true;
      L.speak(b.text, { onend: () => { const p = $("#gzPlay" + i); if (p && RUN === R) p.innerHTML = playBtn(i); } });
    },
    gzTimer: (el) => {
      clearInterval(TIMER); let left = +el.dataset.v * 60; const btn = el;
      TIMER = setInterval(() => { left--; if (!document.body.contains(btn)) return clearInterval(TIMER); btn.textContent = "⏱ " + mmss(Math.max(0, left)); if (left <= 0) { clearInterval(TIMER); btn.textContent = "⏱ " + t("gz_time_up"); tone(false); } }, 1000);
    },
    gzWriteDone: () => { if (!RUN) return; record(selfPct()); addXP(15); L.toast(t("saved")); go("#/goethe/" + RUN.lv.split("-")[0]); },
    gzSpeakStart: () => speakStart(),
    gzSpeakEnd: () => speakEnd(),
    gzSpeakDone: () => { if (!RUN) return; stop(); record(selfPct()); addXP(15); L.toast(t("saved")); go("#/goethe/" + RUN.lv.split("-")[0]); },
  });
  document.addEventListener("input", (e) => {
    if (e.target.id !== "gzWrite" || !RUN || RUN.mod !== "schreiben") return;
    const v = e.target.value, el = $("#gzWc"); if (el) el.textContent = wc(v) + " / ~" + RUN.task.words + " " + t("gz_words");
    try { localStorage.setItem(draftKey(RUN.lv, RUN.task.n), v); } catch (err) { }
  });

  L.VIEWS.goethe = view;
  L.EXT.cleanup.push((name) => { if (name === "goethe") { stop(); RUN = null; } });
  L.EXT.practiceTiles.push({ act: "gzOpen", icon: "🎓", title: "gz_title", desc: "gz_tile_d", tint: "--warn-soft" });
  L.EXT.navAlias.goethe = "practice";
})();
