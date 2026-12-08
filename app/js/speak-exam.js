/* Lesan – speaking exam trainer (#/sprech), B1–B2. Data: js/speak-exam-data.js (window.LT_SPEAK).
   #/sprech            list of the five task types, the full speaking part and the AI examiner prompt
   #/sprech/<id>       one task: read → preparation timer → speaking timer (recording + transcription) → review
   #/sprech/exam       five tasks in a row, one of each type
   The recording stays in the browser (object URL). "Copy for AI feedback" puts task + transcript + instructions on the
   clipboard; nothing is sent anywhere by the app. Practice counts: P.done["sp:<id>"]. */
(function () {
  "use strict";
  const L = window.LT_APP, D = window.LT_SPEAK; if (!L || !D) return;
  const { t, esc, ic, go, save, today, MIC } = L;
  const P = () => L.P;
  const byId = (id) => D.prompts.find((p) => p.id === id);
  const ofType = (n) => D.prompts.filter((p) => p.type === n);
  const count = (id) => ((P().done["sp:" + id] || {}).n || 0);
  const pick = (n, not) => { const list = ofType(n).filter((p) => p.id !== not); const min = Math.min(...list.map((p) => count(p.id))); const low = list.filter((p) => count(p.id) === min); return low[Math.floor(Math.random() * low.length)]; };
  const mmss = (s) => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  let S = null; // current task state
  let BEEP = null;
  const beep = (f, ms) => { try { BEEP = BEEP || new (window.AudioContext || window.webkitAudioContext)(); const o = BEEP.createOscillator(), g = BEEP.createGain(), s = BEEP.currentTime; o.frequency.value = f; g.gain.setValueAtTime(0.12, s); g.gain.exponentialRampToValueAtTime(0.001, s + ms / 1000); o.connect(g); g.connect(BEEP.destination); o.start(s); o.stop(s + ms / 1000); } catch (e) { } };

  /* ---------- a small chart (bar or line) */
  function chart(g) {
    if (!g || !g.labels || !g.series) return "";
    const W = 520, H = 220, pl = 40, pr = 10, pt = 14, pb = 42, n = g.labels.length, cw = (W - pl - pr) / n;
    const max = Math.max(...g.series.flatMap((s) => s.values)) * 1.15, y = (v) => pt + (H - pt - pb) * (1 - v / max);
    const col = ["var(--primary)", "var(--gold)", "var(--das)", "var(--die)"];
    let s = "";
    for (let i = 0; i <= 4; i++) { const v = (max / 4) * i, yy = y(v); s += `<line x1="${pl}" x2="${W - pr}" y1="${yy}" y2="${yy}" stroke="var(--border)"/><text x="${pl - 5}" y="${yy + 4}" text-anchor="end" font-size="10" fill="var(--muted)">${Math.round(v)}</text>`; }
    g.labels.forEach((lb, i) => { s += `<text x="${pl + cw * i + cw / 2}" y="${H - pb + 16}" text-anchor="middle" font-size="11" fill="var(--text)">${esc(lb)}</text>`; });
    if (g.kind === "line") g.series.forEach((se, si) => { const pts = se.values.map((v, i) => [pl + cw * i + cw / 2, y(v)]); s += `<polyline fill="none" stroke="${col[si]}" stroke-width="3" points="${pts.map((p) => p.join(",")).join(" ")}"/>` + pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${col[si]}"/><text x="${p[0]}" y="${p[1] - 8}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">${se.values[i]}</text>`).join(""); });
    else { const bw = (cw * 0.7) / g.series.length; g.series.forEach((se, si) => se.values.forEach((v, i) => { const x = pl + cw * i + cw * 0.15 + bw * si, yy = y(v); s += `<rect x="${x}" y="${yy}" width="${bw - 2}" height="${H - pb - yy}" rx="3" fill="${col[si]}"/><text x="${x + (bw - 2) / 2}" y="${yy - 4}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">${v}</text>`; })); }
    const legend = g.series.length > 1 ? `<div class="row wrap xs" style="gap:12px">${g.series.map((se, si) => `<span><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${col[si]}"></span> ${esc(se.name)}</span>`).join("")}</div>` : "";
    return `<figure class="card pad stack-sm" style="margin:0" lang="de"><figcaption class="bold small">${esc(g.title)}</figcaption><svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${esc(g.title)}">${s}</svg>${legend}<div class="xs muted">Quelle: ${esc(g.source || "")}</div></figure>`;
  }

  /* ---------- AI prompts (copied to the clipboard; the learner pastes them into an AI chat) */
  const fbLang = () => ({ en: "English", ar: "Arabic", de: "German" }[P().ui] || "English");
  const examinerPrompt = () => `You are my examiner for a German speaking exam at level B1 (university German exam with five speaking tasks).
The five task types are:
1) a phone call to ask for information (formal, Sie) – 30 seconds,
2) a report about the situation in my home country Jordan (informal, du) – 1 minute,
3) describing a chart and comparing it with my home country – 2 minutes,
4) pros and cons of two options and my own opinion – 1.5 minutes,
5) giving advice to a friend – 1 minute.
Run a practice session in German: give me one task at a time with a short realistic situation from university life (for task 3, describe the chart in numbers). Then wait for my answer. After each answer give short feedback in ${fbLang()}: 1) what was good, 2) my three most important mistakes with the correct German version, 3) one phrase I should use next time, 4) an estimate: under B1 / B1 / B1–B2 / B2. Speak slowly and clearly, and keep your own turns short. Start with task 1.`;
  const feedbackPrompt = (p, tr) => { const ty = D.types[p.type]; return `Please evaluate my answer to a German speaking exam task (level B1, university German exam).
My answer is a speech-to-text transcript, so ignore obvious recognition errors.

Task ${p.type}: ${ty.name} (${ty.register}), speaking time ${ty.speak} seconds.
Situation: ${p.situation}
What I had to do:
${p.points.map((x) => "- " + x).join("\n")}

My answer:
"""
${tr || "(no transcript)"}
"""

Please answer in ${fbLang()}:
1. Task fulfilment: which points I covered and which I missed.
2. My 5 most important language mistakes, each with the correct German version and the rule.
3. An improved version of my answer at B1 level (same ideas, about the same length).
4. Three useful phrases for this task type.
5. An estimate of my level for this answer: under B1 / B1 / B1–B2 / B2.`; };
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); }
    catch (e) { const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e2) { } ta.remove(); }
    L.toast(t("sp_ai_copied"));
  }

  /* ---------- list */
  function listHTML() {
    const tiles = [1, 2, 3, 4, 5].map((n) => { const ty = D.types[n], ps = ofType(n), done = ps.filter((p) => count(p.id)).length;
      return `<div class="card pad stack-sm"><div class="row between wrap"><h2 style="font-size:1.05rem" lang="de">${n}. ${esc(ty.name)}</h2><span class="chip ${done === ps.length ? "ok" : ""}">${done}/${ps.length}</span></div>
        <p class="xs muted" lang="de">${esc(ty.register)} · ${t("sp_prep")} ${mmss(ty.prep)} · ${t("sp_speak_t")} ${mmss(ty.speak)}</p>
        <div class="row wrap" style="gap:6px"><button class="btn btn-primary btn-sm" data-act="spRandom" data-v="${n}">🎲 ${t("sp_random")}</button>
        <details class="small"><summary class="muted">${t("sp_all")}</summary><div class="stack-sm" style="margin-top:6px">${ps.map((p) => `<a href="#/sprech/${p.id}" lang="de">${count(p.id) ? "✓ " : ""}${esc(p.title)}</a>`).join("")}</div></details></div></div>`; }).join("");
    return `<div class="stack" style="max-width:900px">
      <div><h1 class="page-title">🎙️ ${t("sp_title")}</h1><p class="muted">${t("sp_sub")}</p></div>
      <a class="card pad row" href="#/sprech/exam" style="text-decoration:none;color:inherit;gap:14px"><span style="font-size:2rem" aria-hidden="true">⏱️</span><div class="grow"><b>${t("sp_exam")}</b><div class="small muted">${t("sp_exam_d")}</div></div>${ic("chev", "flip-x")}</a>
      <div class="grid g2">${tiles}</div>
      <div class="card pad stack-sm"><div class="section-title" style="margin:0">🤖 ${t("sp_ai_title")}</div><p class="small">${t("sp_ai_d")}</p>
        <div class="row wrap"><button class="btn btn-soft btn-sm" data-act="spExaminer">📋 ${t("sp_ai_copy")}</button></div></div>
      <p class="xs muted">${t("sp_privacy")} ${t("sp_fake")}</p>
    </div>`;
  }

  /* ---------- one task */
  function start(p, queue, qi) {
    stopAll();
    S = { p, phase: "ready", left: 0, iv: null, tr: "", base: "", r: null, t0: 0, secs: 0, queue: queue || null, qi: qi || 0 };
  }
  function taskHTML() {
    const p = S.p, ty = D.types[p.type], ph = S.phase;
    const head = `<div class="row between wrap"><a class="btn btn-ghost btn-sm" href="#/sprech">${ic("back", "flip-x")} ${t("sp_title")}</a>${S.queue ? `<span class="chip pri">${t("sp_task_of", { n: S.qi + 1 })}</span>` : ""}</div>`;
    const task = `<div class="card pad stack-sm" lang="de" dir="ltr"><div class="eyebrow">Aufgabe ${p.type}: ${esc(ty.name)} · ${esc(ty.register)}</div><h1 class="page-title" style="font-size:1.3rem">${esc(p.title)}</h1>
      <p>${esc(p.situation)}</p><ul class="stack-sm">${p.points.map((x) => `<li><b>${esc(x)}</b></li>`).join("")}</ul></div>${p.graph ? chart(p.graph) : ""}`;
    const rm = `<details class="card pad" ${ph === "done" ? "open" : ""}><summary class="bold small">💬 ${t("sp_rm")}</summary><ul class="small stack-sm" style="margin-top:8px" lang="de">${ty.rm.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></details>`;
    if (ph === "ready") return `<div class="stack" style="max-width:820px">${head}${task}
      <div class="callout"><span class="ico">⏱️</span><div class="small">${t("sp_ready_d", { p: mmss(ty.prep), s: mmss(ty.speak) })}</div></div>
      <button class="btn btn-primary btn-lg" data-act="spPrep">▶ ${t("sp_start")}</button>${rm}</div>`;
    if (ph === "prep" || ph === "speak") {
      const total = ph === "prep" ? ty.prep : ty.speak;
      return `<div class="stack" style="max-width:820px">${head}
        <div class="card pad row between wrap" style="gap:12px;${ph === "speak" ? "border:2px solid var(--bad)" : ""}" aria-live="polite">
          <div><div class="eyebrow">${ph === "prep" ? t("sp_prep") : "🔴 " + t("sp_speak")}</div><div id="spClock" style="font-size:2.4rem;font-weight:800;font-variant-numeric:tabular-nums">${mmss(S.left)}</div></div>
          <div class="progress grow" style="min-width:140px"><span id="spBar" style="width:${Math.round((1 - S.left / total) * 100)}%"></span></div>
          ${ph === "prep" ? `<button class="btn btn-primary" data-act="spSpeakNow">🎙️ ${t("sp_skip")}</button>` : `<button class="btn btn-bad" data-act="spFinish">■ ${t("sp_stop")}</button>`}</div>
        ${task}${ph === "prep" ? rm : ""}</div>`;
    }
    // done
    const words = (S.tr.match(/[\p{L}\d]+/gu) || []).length;
    const next = S.queue ? (S.qi < S.queue.length - 1 ? `<button class="btn btn-primary" data-act="spNext">${t("sp_next")} ${ic("chev", "flip-x")}</button>` : `<a class="btn btn-primary" href="#/sprech">✓ ${t("sp_finish_exam")}</a>`) : `<button class="btn btn-primary" data-act="spNext">🎲 ${t("sp_next")}</button>`;
    return `<div class="stack" style="max-width:820px">${head}${task}
      <div class="card pad stack-sm"><div class="row wrap" style="gap:8px">${MIC.url ? `<button class="btn btn-soft" data-act="spPlay">▶ ${t("sp_play")}</button>` : `<span class="small muted">${t("sp_no_rec")}</span>`}<span class="small muted">${t("sp_words", { n: words, s: S.secs })}</span></div>
        <label class="small bold" for="spTr">${S.r === false ? t("sp_transcript_none") : t("sp_transcript")}</label>
        <textarea id="spTr" lang="de" dir="ltr" rows="5" style="width:100%">${esc(S.tr)}</textarea>
        <div class="row wrap"><button class="btn btn-primary" data-act="spFeedback">🤖 ${t("sp_ai")}</button><button class="btn btn-line" data-act="spAgain">↺ ${t("sp_again")}</button>${next}</div></div>
      <div class="card pad stack-sm"><div class="section-title" style="margin:0">✅ ${t("sp_check")}</div>${ty.check.map((c, i) => `<label class="row small" style="gap:8px"><input type="checkbox"> ${esc(L.loc(c))}</label>`).join("")}</div>
      <div class="card pad stack-sm"><div class="section-title" style="margin:0">💡 ${t("sp_ideas")}</div><ul class="small stack-sm" lang="de">${p.ideas.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
      ${rm}</div>`;
  }
  const render = () => { const h = document.getElementById("spHost"); if (h && S) { h.innerHTML = taskHTML(); } };
  function tick(onEnd) {
    clearInterval(S.iv); const s = S;
    s.iv = setInterval(() => {
      if (S !== s) { clearInterval(s.iv); return; }
      s.left--; const c = document.getElementById("spClock"), b = document.getElementById("spBar"), ty = D.types[s.p.type], total = s.phase === "prep" ? ty.prep : ty.speak;
      if (c) c.textContent = mmss(Math.max(0, s.left)); if (b) b.style.width = Math.round((1 - s.left / total) * 100) + "%";
      if (s.left === 10 && s.phase === "speak") beep(660, 120);
      if (s.left <= 0) { clearInterval(s.iv); onEnd(); }
    }, 1000);
  }
  function prep() { const ty = D.types[S.p.type]; S.phase = "prep"; S.left = ty.prep; beep(880, 220); render(); tick(speak); }
  async function speak() {
    const s = S; if (!s) return; clearInterval(s.iv); const ty = D.types[s.p.type];
    s.phase = "speak"; s.left = ty.speak; s.tr = ""; s.base = ""; s.t0 = Date.now(); beep(1046, 380); render();
    MIC.reset(); await MIC.start((ty.speak + 3) * 1000);
    if (S !== s) { MIC.reset(); return; }
    transcribe(s); tick(finish);
  }
  function transcribe(s) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) { s.r = false; return; }
    try {
      const r = new SR(); r.lang = "de-DE"; r.continuous = true; r.interimResults = false; s.r = r;
      r.onresult = (e) => { let x = ""; for (let i = 0; i < e.results.length; i++) if (e.results[i].isFinal) x += e.results[i][0].transcript + " "; s.tr = (s.base + " " + x).trim(); };
      r.onerror = () => { };
      r.onend = () => { if (S === s && s.phase === "speak") { s.base = s.tr; try { r.start(); } catch (e) { } } }; // keep what was recognised before a pause
      r.start();
    } catch (e) { s.r = false; }
  }
  function finish() {
    const s = S; if (!s || s.phase !== "speak") return; clearInterval(s.iv);
    s.phase = "done"; s.secs = Math.round((Date.now() - s.t0) / 1000); beep(523, 450);
    MIC.onchange = () => { if (S === s) render(); }; MIC.stop();
    if (s.r) { const r = s.r; s.r = null; try { r.stop(); } catch (e) { } }
    const k = "sp:" + s.p.id, d = P().done[k] || { best: null, n: 0, date: "" }; P().done[k] = { best: null, n: (d.n || 0) + 1, date: today() }; save();
    setTimeout(() => { if (S === s) render(); }, 800); render();
  }
  function stopAll() { if (S) { clearInterval(S.iv); if (S.r) { try { S.r.stop(); } catch (e) { } } S.r = null; } MIC.reset(); }

  L.VIEWS.sprech = (arg) => {
    if (!arg) { stopAll(); S = null; return listHTML(); }
    if (arg === "exam") { if (!S || !S.queue) { const q = [1, 2, 3, 4, 5].map((n) => pick(n).id); start(byId(q[0]), q, 0); } return `<div id="spHost">${taskHTML()}</div>`; }
    const p = byId(arg); if (!p) { setTimeout(() => go("#/sprech"), 0); return ""; }
    if (!S || S.p.id !== p.id) start(p, S && S.queue && S.queue.includes(p.id) ? S.queue : null, S && S.queue ? S.queue.indexOf(p.id) : 0);
    return `<div id="spHost">${taskHTML()}</div>`;
  };
  L.EXT.focus.push((name, arg) => name === "sprech" && !!arg);
  L.EXT.cleanup.push((name) => { if (name !== "sprech") { stopAll(); S = null; } });
  L.EXT.practiceTiles.push({ act: "spOpen", icon: "🎙️", title: "sp_title", desc: "sp_tile_d", tint: "--das-soft" });
  Object.assign(L.A, {
    spOpen: () => go("#/sprech"),
    spRandom: (el) => { const p = pick(+el.dataset.v); S = null; go("#/sprech/" + p.id); },
    spPrep: () => { if (S && S.phase === "ready") prep(); },
    spSpeakNow: () => { if (S && S.phase === "prep") speak(); },
    spFinish: () => finish(),
    spPlay: () => MIC.play(),
    spAgain: () => { if (!S) return; const { p, queue, qi } = S; start(p, queue, qi); render(); },
    spNext: () => {
      if (!S) return;
      if (S.queue) { if (S.qi < S.queue.length - 1) { const q = S.queue, i = S.qi + 1; start(byId(q[i]), q, i); render(); window.scrollTo(0, 0); } return; }
      const p = pick(S.p.type, S.p.id); S = null; go("#/sprech/" + p.id);
    },
    spFeedback: () => { if (!S) return; const ta = document.getElementById("spTr"); if (ta) S.tr = ta.value.trim(); copy(feedbackPrompt(S.p, S.tr)); },
    spExaminer: () => copy(examinerPrompt()),
  });
})();
