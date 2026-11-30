/* ==========================================================================
   LeseTheorie Deutsch v10.2 – GJU TestDaF Mastery Layer (#/testdaf)
   Add-on module: registers views/actions through window.LT_APP. Content comes from
   js/testdaf.js (trainers) and js/testdaf-mocks.js (mock exams).
   All scores are practice ESTIMATES on the published 0–20 point scale
   (0–4 unter TDN 3 · 5–9 TDN 3 · 10–15 TDN 4 · 16–20 TDN 5).
   ========================================================================== */
(function () {
  "use strict";
  const L = window.LT_APP; if (!L) return;
  const { t, esc, ic, go, toast, confirmBox, speak, stopSpeech, addXP, save, wc, clamp, today, mmss, MIC, tone, confetti, normU } = L;
  const loc = L.loc;
  const T = () => window.LT_TESTDAF || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const de = (s) => `<span lang="de" dir="ltr">${esc(s)}</span>`;
  const n0 = (v) => (Number.isFinite(+v) ? +v : 0);
  const TILES = ["lv", "hv", "sa", "ma"];

  /* ------------------------------------------------------------ state (stored in profile) */
  function D() {
    const p = L.P; if (!p.testdaf || typeof p.testdaf !== "object") p.testdaf = {};
    const d = p.testdaf;
    d.target = +d.target === 5 ? 5 : 4;
    d.maMode = d.maMode === "digital" ? "digital" : "classic";
    if (!d.tiles || typeof d.tiles !== "object") d.tiles = {};
    TILES.forEach((k) => { d.tiles[k] = (Array.isArray(d.tiles[k]) ? d.tiles[k] : []).filter((x) => x && Number.isFinite(+x.p)).map((x) => ({ p: clamp(Math.round(+x.p), 0, 20), d: String(x.d || "").slice(0, 10), s: String(x.s || "").slice(0, 20) })).slice(-30); });
    ["mocks", "trap", "hv", "drafts", "ma", "trapN", "hvN"].forEach((k) => { if (!d[k] || typeof d[k] !== "object" || Array.isArray(d[k])) d[k] = {}; });
    // restored profiles are untrusted: coerce every stored value that reaches a template
    const sc = (v) => (v == null || v === "" || !Number.isFinite(+v) ? null : clamp(Math.round(+v), 0, 20));
    const pc = (v) => (Number.isFinite(+v) ? clamp(Math.round(+v), 0, 100) : 0);
    Object.keys(d.mocks).forEach((id) => {
      const r = d.mocks[id]; if (!r || typeof r !== "object" || !/^[\w-]{1,20}$/.test(id)) { delete d.mocks[id]; return; }
      const parts = {};
      ["lv", "hv"].forEach((s) => { const src = r.parts && r.parts[s]; if (src && typeof src === "object") { parts[s] = {}; Object.keys(src).slice(0, 6).forEach((k) => { if (/^[A-Z]{2}\d$/.test(k)) parts[s][k] = { c: Math.round(n0(src[k] && src[k].c)), n: Math.round(n0(src[k] && src[k].n)) }; }); } });
      d.mocks[id] = { date: String(r.date || "").slice(0, 10).replace(/[^\d-]/g, ""), pts: TILES.reduce((o, s) => { o[s] = sc(r.pts && r.pts[s]); return o; }, {}), parts };
    });
    ["trap", "hv"].forEach((k) => Object.keys(d[k]).forEach((id) => { d[k][id] = pc(d[k][id]); }));
    ["trapN", "hvN"].forEach((k) => Object.keys(d[k]).forEach((id) => { d[k][id] = clamp(Math.round(n0(d[k][id])), 0, 9999); }));
    Object.keys(d.ma).forEach((n) => { const v = sc(d.ma[n]); if (v == null) delete d.ma[n]; else d.ma[n] = v; });
    Object.keys(d.drafts).forEach((id) => { const x = d.drafts[id]; if (!x || typeof x !== "object") { delete d.drafts[id]; return; } x.grade = sc(x.grade); if (x.sections && typeof x.sections === "object") Object.keys(x.sections).forEach((k) => { x.sections[k] = String(x.sections[k] == null ? "" : x.sections[k]).slice(0, 6000); }); else x.sections = {}; });
    return d;
  }
  const pts = (frac) => Math.round(clamp(frac, 0, 1) * 20);
  const bandOf = (names) => (p) => (p >= 16 ? names[0] : p >= 10 ? names[1] : p >= 5 ? names[2] : names[3]); // points of a section (0–20) → grade, same cut-offs for both scales
  const tdnOf = bandOf([5, 4, 3, "u3"]);
  const tdnText = (x) => (x === "u3" ? t("td_u3") : x == null ? "–" : "TDN " + x);
  /* GJUDaF (German Jordanian University): same task types, scored in points: under 2 / 2 = B1 / 3 = B1/B2 / 4 = B2 */
  const isGJ = (m) => !!m && m.exam === "gjudaf";
  const mockById = (id) => (T().mocks || []).find((x) => x.id === id);
  const gjOf = bandOf([4, 3, 2, "u2"]);
  const gjText = (x) => (x === "u2" ? t("gj_u2") : x == null ? "–" : t("gj_pts", { n: x, lv: { 2: "B1", 3: "B1/B2", 4: "B2" }[x] }));
  const gradeText = (m, p) => (isGJ(m) ? gjText(gjOf(p)) : tdnText(tdnOf(p)));
  const topGrade = (m, p) => (isGJ(m) ? gjOf(p) === 4 : tdnOf(p) === 5);
  const passGrade = (m, p) => (isGJ(m) ? gjOf(p) !== "u2" : tdnOf(p) !== "u3" && tdnOf(p) >= 4);
  const tdnCls = (x) => (x === 5 ? "td5" : x === 4 ? "td4" : x === 3 ? "td3" : "tdu");
  function record(tile, p, src) { const d = D(); d.tiles[tile].push({ p: clamp(Math.round(p), 0, 20), d: today(), s: src || "" }); d.tiles[tile] = d.tiles[tile].slice(-30); save(); }
  function readiness(tile) { const a = D().tiles[tile]; if (!a.length) return null; const last = a.slice(-3); return Math.round(last.reduce((s, x) => s + x.p, 0) / last.length); }

  /* ------------------------------------------------------------ helpers */
  function chip(x) { return `<span class="chip ${tdnCls(x)}"><bdi>${esc(tdnText(x))}</bdi></span>`; }
  function paras(text) { return String(text || "").split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean); }
  function markText(text, quotes) {
    // escape, then wrap verbatim quotes in <mark>
    let h = esc(text);
    (quotes || []).forEach((q, i) => { const e = esc(q.q); if (e && h.includes(e)) h = h.replace(e, `<mark class="td-ev" id="ev${q.id != null ? q.id : i}">${e}</mark>`); });
    return h;
  }
  function textHTML(text, quotes) { return paras(text).map((p) => `<p>${markText(p, quotes)}</p>`).join(""); }
  const strip = (s) => String(s || "").replace(/^[„"']|[“"']$/g, "").trim();
  function keyMatch(ans, keys) { const a = " " + normU(ans) + " "; return (keys || []).some((k) => { const n = normU(k); return n && a.includes(n); }); }

  let BEEP = null;
  function beep(freq, ms) { try { BEEP = BEEP || new (window.AudioContext || window.webkitAudioContext)(); const o = BEEP.createOscillator(), g = BEEP.createGain(), s = BEEP.currentTime; o.frequency.value = freq || 880; g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(0.25, s + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, s + (ms || 300) / 1000); o.connect(g).connect(BEEP.destination); o.start(s); o.stop(s + (ms || 300) / 1000 + 0.05); } catch (e) { } }

  /* read a transcript aloud, giving each speaker a slightly different pitch */
  let SPK_TOKEN = 0;
  function speakLines(text, onDone) {
    const tok = ++SPK_TOKEN, lines = String(text || "").split(/\n+/).map((s) => s.trim()).filter(Boolean);
    const who = {}; let k = 0;
    const next = (i) => {
      if (tok !== SPK_TOKEN) return;
      if (i >= lines.length) { onDone && onDone(); return; }
      const m = /^([A-ZÄÖÜ][\wÄÖÜäöüß .-]{0,24}):\s+(.*)$/.exec(lines[i]);
      const name = m ? m[1] : "", body = m ? m[2] : lines[i];
      if (name && who[name] == null) who[name] = [1, 0.78, 1.22, 0.9][k++ % 4];
      speak(body, { pitch: name ? who[name] : 1, onend: () => setTimeout(() => next(i + 1), 250) });
    };
    next(0);
  }
  function stopLines() { SPK_TOKEN++; stopSpeech(); }

  /* simple SVG chart (grouped bars or lines) + an accessible data table */
  function chartHTML(g) {
    if (!g || !Array.isArray(g.labels) || !Array.isArray(g.series)) return "";
    const W = 560, H = 250, pl = 46, pr = 12, pt = 16, pb = 46;
    const vals = g.series.flatMap((s) => (s.values || []).map(Number)).filter(Number.isFinite);
    const max = Math.max(1, ...vals) * 1.12, n = g.labels.length, cw = (W - pl - pr) / Math.max(1, n);
    const col = ["var(--primary)", "var(--gold)", "var(--das)", "var(--die)"];
    const y = (v) => pt + (H - pt - pb) * (1 - v / max);
    let svg = "";
    for (let i = 0; i <= 4; i++) { const v = (max / 4) * i, yy = y(v); svg += `<line x1="${pl}" x2="${W - pr}" y1="${yy}" y2="${yy}" stroke="var(--border)"/><text x="${pl - 6}" y="${yy + 4}" text-anchor="end" font-size="11" fill="var(--muted)">${Math.round(v)}</text>`; }
    g.labels.forEach((lb, i) => { const x = pl + cw * i + cw / 2, maxC = Math.max(6, Math.floor(cw / 6.2)); const words = String(lb).split(/(?<=[-\s])/); const lines = [""]; words.forEach((w) => { if ((lines[lines.length - 1] + w).length > maxC && lines[lines.length - 1]) lines.push(w); else lines[lines.length - 1] += w; }); svg += `<text x="${x}" y="${H - pb + 14}" text-anchor="middle" font-size="10.5" fill="var(--text-2)">${lines.slice(0, 3).map((l, k) => `<tspan x="${x}" dy="${k ? 12 : 0}">${esc(l.trim().length > maxC + 2 ? l.trim().slice(0, maxC) + "…" : l.trim())}</tspan>`).join("")}<title>${esc(lb)}</title></text>`; });
    if (g.kind === "line") {
      g.series.forEach((s, si) => { const pts2 = (s.values || []).map((v, i) => [pl + cw * i + cw / 2, y(+v)]); svg += `<polyline fill="none" stroke="${col[si % 4]}" stroke-width="3" points="${pts2.map((p) => p.join(",")).join(" ")}"/>` + pts2.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${col[si % 4]}"><title>${esc(s.name)} ${esc(g.labels[i])}: ${esc(s.values[i])}</title></circle>`).join(""); });
    } else {
      const bw = (cw * 0.72) / Math.max(1, g.series.length);
      g.series.forEach((s, si) => (s.values || []).forEach((v, i) => { const x = pl + cw * i + cw * 0.14 + bw * si, yy = y(+v); svg += `<rect x="${x}" y="${yy}" width="${bw - 2}" height="${H - pb - yy}" rx="3" fill="${col[si % 4]}"><title>${esc(s.name)} ${esc(g.labels[i])}: ${esc(v)}</title></rect>`; }));
    }
    const legend = g.series.map((s, si) => `<span><i style="background:${col[si % 4]}"></i>${esc(s.name)}</span>`).join("");
    const table = `<div class="sr-only"><table><caption>${esc(g.title)}</caption><tr><th></th>${g.labels.map((l) => `<th>${esc(l)}</th>`).join("")}</tr>${g.series.map((s) => `<tr><th>${esc(s.name)}</th>${(s.values || []).map((v) => `<td>${esc(v)}</td>`).join("")}</tr>`).join("")}</table></div>`;
    return `<figure class="td-chart" lang="de"><figcaption class="bold small">${esc(g.title)}${g.unit ? ` <span class="muted">(${esc(g.unit)})</span>` : ""}</figcaption>
      <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${esc(g.title)}">${svg}</svg>
      <div class="td-legend">${legend}</div>${g.source ? `<div class="xs muted">${t("td_source")}: ${esc(g.source)}</div>` : ""}${table}</figure>`;
  }

  /* highlighter for reading texts */
  function highlightSelection(root) {
    const sel = window.getSelection(); if (!sel || !sel.rangeCount || sel.isCollapsed) { toast(t("td_hl_hint")); return; }
    const r = sel.getRangeAt(0); if (!root.contains(r.commonAncestorContainer)) { toast(t("td_hl_hint")); return; }
    try { const m = document.createElement("mark"); m.className = "td-hl"; r.surroundContents(m); }
    catch (e) { const m = document.createElement("mark"); m.className = "td-hl"; m.appendChild(r.extractContents()); r.insertNode(m); }
    sel.removeAllRanges();
  }
  function clearHighlights(root) { $$("mark.td-hl", root).forEach((m) => { const p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); p.removeChild(m); }); }

  /* ------------------------------------------------------------ SA grader */
  const SUB = ["weil", "obwohl", "dass", "während", "wenn", "da", "nachdem", "indem", "sodass", "damit", "ob", "falls", "wohingegen", "wodurch", "zumal", "sofern"];
  const SECTION_RX = {
    intro: /\b(thema|heutzutage|in den letzten jahren|immer mehr|in der heutigen|zunehmend|die frage)\b/i,
    graph: /\b(grafik|schaubild|diagramm|statistik|tabelle|prozent|anteil|zeigt|veranschaulicht)\b/i,
    pro: /\b(vorteil|dafür spricht|spricht (vor allem |zunächst )?(dafür|für)|argument dafür|befürworter|positiv|einerseits|zum einen)\b/i,
    contra: /\b(nachteil|dagegen spricht|spricht (jedoch )?dagegen|lässt sich einwenden|kritiker|gegenargument|negativ|andererseits|zum anderen|allerdings)\b/i,
    opinion: /\b(meiner meinung|meines erachtens|ich bin der (ansicht|meinung|auffassung)|aus meiner sicht|ich vertrete)\b/i,
    home: /\b(jordanien|heimatland|in meinem land|in meiner heimat|amman)\b/i,
    end: /\b(zusammenfassend|abschließend|insgesamt|alles in allem|letztendlich|fazit)\b/i,
  };
  function gradeSA(sections, prompt) {
    const sa = T().sa || {}, secDefs = sa.sections || [];
    const full = Object.values(sections).join("\n\n"), words = wc(full), low = full.toLowerCase();
    const crit = [];
    const add = (id, area, got, max, tip) => crit.push({ id, area, got, max, tip });
    // Gesamteindruck: length + structure
    add("length", "Gesamteindruck", words >= 300 ? 4 : words >= 250 ? 3 : words >= 200 ? 2 : words >= 150 ? 1 : 0, 4, words < 250 ? t("td_g_len", { n: words }) : "");
    let covered = 0;
    const ids = Object.keys(SECTION_RX);
    ids.forEach((id) => {
      const def = secDefs.find((s) => s.id === id) || { minWords: 30 };
      if (sections[id] != null) { if (wc(sections[id]) >= Math.max(10, (def.minWords || 30) * 0.6)) covered++; }
      else if (SECTION_RX[id].test(full)) covered++;
    });
    const missing = ids.filter((id) => (sections[id] != null ? wc(sections[id]) < 10 : !SECTION_RX[id].test(full)));
    add("structure", "Gesamteindruck", Math.round((covered / ids.length) * 4), 4, missing.length ? t("td_g_struct", { s: missing.map((m) => t("td_sec_" + m)).join(", ") }) : "");
    // Behandlung der Aufgabe: graph data, both sides, home country
    const nums = new Set(((prompt && prompt.graph && prompt.graph.series) || []).flatMap((s) => (s.values || []).map((v) => String(v).replace(".", ","))));
    const graphText = sections.graph != null ? sections.graph : full;
    const usedNums = [...nums].filter((v) => graphText.includes(v) || graphText.includes(v.replace(",", "."))).length;
    add("graph", "Behandlung der Aufgabe", usedNums >= 3 ? 3 : usedNums >= 2 ? 2 : usedNums >= 1 ? 1 : 0, 3, usedNums < 3 ? t("td_g_graph") : "");
    const sides = (SECTION_RX.pro.test(full) ? 1 : 0) + (SECTION_RX.contra.test(full) ? 1 : 0) + (SECTION_RX.opinion.test(full) ? 1 : 0);
    add("argument", "Behandlung der Aufgabe", sides, 3, sides < 3 ? t("td_g_arg") : "");
    const home = SECTION_RX.home.test(full) && (sections.home == null || wc(sections.home) >= 20);
    add("home", "Behandlung der Aufgabe", home ? 2 : 0, 2, home ? "" : t("td_g_home"));
    // Sprachliche Realisierung: connectors, subordinate clauses, Nominalstil, Redemittel, repetition
    const cons = (sa.connectors || []).filter((c) => c && low.includes(String(c).toLowerCase()));
    add("connectors", "Sprachliche Realisierung", cons.length >= 8 ? 3 : cons.length >= 5 ? 2 : cons.length >= 3 ? 1 : 0, 3, cons.length < 8 ? t("td_g_conn", { n: cons.length }) : "");
    const tokens = full.match(/[A-Za-zÄÖÜäöüß]+/g) || [];
    const subs = tokens.filter((w) => SUB.includes(w.toLowerCase())).length;
    add("clauses", "Sprachliche Realisierung", subs >= 6 ? 2 : subs >= 3 ? 1 : 0, 2, subs < 6 ? t("td_g_sub") : "");
    const nomR = tokens.filter((w) => /^[A-ZÄÖÜ]/.test(w) && /(ung|heit|keit|tion|ität|nahme|ismus)(en)?$/.test(w)).length / Math.max(1, tokens.length);
    add("nominal", "Sprachliche Realisierung", nomR >= 0.035 ? 2 : nomR >= 0.02 ? 1 : 0, 2, nomR < 0.035 ? t("td_g_nom") : "");
    const allRm = secDefs.flatMap((s) => s.redemittel || []).map((r) => String(r).split("…")[0].trim().toLowerCase()).filter((r) => r.length > 6);
    const usedRm = [...new Set(allRm.filter((r) => low.includes(r)))].length;
    add("redemittel", "Sprachliche Realisierung", usedRm >= 6 ? 2 : usedRm >= 3 ? 1 : 0, 2, usedRm < 6 ? t("td_g_rm") : "");
    const ichFinde = (low.match(/ich finde/g) || []).length;
    const raw = crit.reduce((s, c) => s + c.got, 0) - (ichFinde > 2 ? 1 : 0);
    const max = crit.reduce((s, c) => s + c.max, 0);
    const points = pts(Math.max(0, raw) / max);
    return { points, tdn: tdnOf(points), crit, words, ichFinde };
  }
  function gradeHTML(g) {
    const areas = ["Gesamteindruck", "Behandlung der Aufgabe", "Sprachliche Realisierung"];
    return `<div class="card pad stack-sm td-grade">
      <div class="row between wrap"><div class="section-title" style="margin:0">📝 ${t("td_grade_title")}</div><div class="row">${chip(g.tdn)}<b>${g.points}/20</b></div></div>
      <div class="progress"><span style="width:${g.points * 5}%"></span></div>
      ${areas.map((a) => `<div><div class="eyebrow" lang="de">${esc(a)}</div>${g.crit.filter((c) => c.area === a).map((c) => `<div class="row small" style="align-items:flex-start;margin-top:6px"><span>${c.got === c.max ? "✅" : c.got ? "🟡" : "⭕"}</span><div class="grow"><b>${esc(t("td_c_" + c.id))}</b> <span class="muted">${c.got}/${c.max}</span>${c.tip ? `<div class="muted xs">${esc(c.tip)}</div>` : ""}</div></div>`).join("")}</div>`).join("")}
      ${g.ichFinde > 2 ? `<div class="callout warn small"><span class="ico">🔁</span><div>${t("td_g_ichfinde")}</div></div>` : ""}
      <p class="xs muted">${t("td_grade_note")}</p></div>`;
  }

  /* ------------------------------------------------------------ views */
  let MK = null, TIMER = null, BOOTH = null, REC = null, HVD = null, TRAP = null, SHQ = null;
  function stopAll() { clearInterval(TIMER); TIMER = null; stopLines(); MIC.reset(); if (REC) { try { REC.abort(); } catch (e) { } REC = null; } if (BOOTH) { clearInterval(BOOTH.iv); } }

  const gjCard = () => `<div class="card pad stack-sm"><div class="section-title" style="margin:0">🇯🇴 GJUDaF</div><p class="small muted">${t("gj_card_d")}</p><a class="btn btn-primary btn-sm" href="#/testdaf/gjudaf">${t("gj_open")}</a></div>`;
  function view(arg) {
    const data = T();
    if (!data.meta) return `<div class="empty card"><div class="e">📭</div><p>${t("td_missing")}</p></div>`;
    const [a, b] = String(arg || "").split("/");
    const gj = a === "gjudaf" || (["mock", "score", "cert"].includes(a) && isGJ(mockById(b)));
    if (gj) { if (L.examGate && !L.examGate("B1").open) return L.gateHTML("B1", "GJUDaF"); if (a === "gjudaf") return gjView(); }
    else if (L.examGate && !L.examGate("B2").open) return L.gateHTML("B2", "TestDaF") + (L.examGate("B1").open ? `<div class="stack" style="max-width:640px;margin-top:16px">${gjCard()}</div>` : ""); // GJUDaF opens at B1
    if (a === "lv") return b ? trapView(b) : trapList();
    if (a === "hv") return b ? hvDrillView(b) : hvHome();
    if (a === "sa") return b ? saStudio(b) : saList();
    if (a === "ma") return b ? boothView(+b.replace("g", ""), /g$/.test(b)) : boothList();
    if (a === "mock") return b ? mockView(b) : mockList();
    if (a === "score") return scoreView(b);
    if (a === "cert") return certView(b);
    if (a === "info") return infoView();
    return homeView();
  }
  const back = (to) => `<a class="btn btn-ghost btn-sm" href="#/testdaf${to ? "/" + to : ""}">${ic("back", "flip-x")} ${t("back")}</a>`;

  /* ---------- academy home */
  function stageNow() {
    const lv = L.LEVELS.indexOf(L.P.level);
    if (lv < 3) return "A0";
    const r = TILES.map(readiness);
    if (r.some((x) => x == null)) return "B1";
    const min = Math.min(...r.map((p) => { const x = tdnOf(p); return x === "u3" ? 2 : x; }));
    return min >= 5 ? "TDN5" : min >= 4 ? "TDN5" : min >= 3 ? "TDN4" : "TDN3";
  }
  function homeView() {
    const d = D(), data = T(), cur = stageNow(), stages = data.roadmap || [];
    const ci = Math.max(0, stages.findIndex((s) => s.stage === cur));
    const tileInfo = { lv: ["📖", "lv"], hv: ["🎧", "hv"], sa: ["✍️", "sa"], ma: ["🎙️", "ma"] };
    const r = TILES.map((k) => readiness(k));
    const allAt = (n) => r.every((p) => p != null && tdnOf(p) !== "u3" && tdnOf(p) >= n);
    return `<div class="stack">
      <section class="td-hero">
        <div class="row wrap between" style="gap:14px"><div><div class="eyebrow" style="color:rgba(255,255,255,.8)">GJU · TestDaF</div><h1>${t("td_title")}</h1><p>${t("td_sub")}</p></div>
          <div class="stack-sm"><span class="xs" style="opacity:.85">${t("td_target")}</span><div class="seg td-seg" role="group" aria-label="${esc(t("td_target"))}">${[4, 5].map((n) => `<button class="${d.target === n ? "on" : ""}" aria-pressed="${d.target === n}" data-act="tdTarget" data-v="${n}" dir="ltr">4 × TDN ${n}</button>`).join("")}</div></div></div>
        <div class="row wrap" style="margin-top:14px;gap:8px"><span class="chip ${allAt(4) ? "ok" : ""}">${allAt(4) ? "✅" : "⏳"} ${t("td_gju_goal")}</span><span class="chip ${allAt(5) ? "ok" : ""}">${allAt(5) ? "🏆" : "⏳"} ${t("td_full_goal")}</span></div>
      </section>
      <section><div class="section-title">🗺️ ${t("td_roadmap")}</div>
        <ol class="td-road">${stages.map((s, i) => `<li class="${i < ci ? "done" : i === ci ? "cur" : ""}"><div class="td-dot" aria-hidden="true">${i < ci ? "✓" : i + 1}</div><div class="grow"><div class="row between wrap"><b>${esc(loc(s.title))}</b>${i === ci ? `<span class="chip pri">${t("td_you_here")}</span>` : ""}</div>
          <p class="small muted">${esc(loc(s.goal))}</p>${i === ci ? `<ul class="small">${(s.steps || []).map((x) => `<li>${esc(loc(x))}</li>`).join("")}</ul>${s.route ? `<a class="btn btn-primary btn-sm" href="${esc(/^#\//.test(s.route) ? s.route : "#/testdaf")}">${t("td_go")} ${ic("chev", "flip-x")}</a>` : ""}` : ""}</div></li>`).join("")}</ol></section>
      <section><div class="section-title">🎯 ${t("td_tiles")}</div>
        <div class="grid g4 keep2">${TILES.map((k, i) => { const p = r[i]; return `<div class="card pad stack-sm td-tile"><div class="row between"><span style="font-size:1.6rem" aria-hidden="true">${tileInfo[k][0]}</span>${p == null ? `<span class="chip">${t("td_nodata")}</span>` : chip(tdnOf(p))}</div>
          <h3 style="font-size:1rem">${t("td_tile_" + k)}</h3><p class="xs muted">${t("td_tile_" + k + "_d")}</p>
          <div class="progress thin" aria-label="${esc(t("td_tile_" + k))}"><span style="width:${(p || 0) * 5}%"></span></div><div class="xs muted">${p == null ? "–" : p + "/20"} · ${t("td_need")} ${d.target === 5 ? 16 : 10}</div>
          <a class="btn btn-soft btn-sm" href="#/testdaf/${tileInfo[k][1]}">${t("td_train")}</a></div>`; }).join("")}</div></section>
      <section class="grid g2">
        <div class="card pad stack-sm"><div class="section-title" style="margin:0">⏱️ ${t("td_mock")}</div><p class="small muted">${t("td_mock_d")}</p>
          ${(data.mocks || []).filter((m) => !isGJ(m)).map((m) => { const res = d.mocks[m.id]; return `<div class="list-item"><div class="grow"><b lang="de">${esc(m.title)}</b>${res ? `<div class="xs muted">${esc(res.date)} · ${TILES.map((k) => (res.pts && res.pts[k] != null ? "⁦" + t("td_short_" + k) + " " + tdnText(tdnOf(res.pts[k])) + "⁩" : "")).filter(Boolean).join(" · ")}</div>` : ""}</div>${res ? `<a class="btn btn-ghost btn-sm" href="#/testdaf/score/${esc(m.id)}">${t("td_scorecard")}</a>` : ""}<a class="btn btn-primary btn-sm" href="#/testdaf/mock/${esc(m.id)}">${t("start")}</a></div>`; }).join("") || `<p class="small muted">${t("td_missing")}</p>`}</div>
        ${gjCard()}
        <div class="card pad stack-sm"><div class="section-title" style="margin:0">ℹ️ ${t("td_info")}</div><p class="small">${esc(loc(data.meta.scoring))}</p><p class="xs muted">${esc(loc(data.meta.disclaimer))}</p><a class="btn btn-line btn-sm" href="#/testdaf/info">${t("td_info_more")}</a></div>
      </section>
    </div>`;
  }

  /* ---------- info */
  function infoView() {
    const m = T().meta, f = m.formats || {};
    const tbl = (fm) => !fm ? "" : `<div class="card pad stack-sm"><h2 style="font-size:1.1rem">${esc(loc(fm.title))}</h2><table class="td-table"><thead><tr><th>${t("td_part")}</th><th>${t("min")}</th><th>${t("td_items")}</th><th>${t("td_what")}</th></tr></thead><tbody>${(fm.parts || []).map((p) => `<tr><td><b>${esc(t("td_tile_" + String(p.tile).toLowerCase()))}</b></td><td>${esc(p.minutes)}</td><td>${esc(p.items)}</td><td>${esc(loc(p.desc))}</td></tr>`).join("")}</tbody></table>${fm.note ? `<p class="xs muted">${esc(loc(fm.note))}</p>` : ""}</div>`;
    return `<div class="stack" style="max-width:900px">${back()}<h1 class="page-title">ℹ️ ${t("td_info")}</h1>
      <div class="callout"><span class="ico">⚖️</span><div class="small">${esc(loc(m.disclaimer))}</div></div>
      ${tbl(f.classic)}${tbl(f.digital)}
      <div class="card pad stack-sm"><h2 style="font-size:1.1rem">📊 ${t("td_scoring")}</h2><p class="small">${esc(loc(m.scoring))}</p></div>
      <div class="card pad stack-sm"><h2 style="font-size:1.1rem">🎓 GJU</h2><p class="small">${esc(loc(m.gju))}</p></div>
      <div class="card pad stack-sm"><h2 style="font-size:1.1rem">💡 ${t("td_tips")}</h2>${(m.arabicTips || []).map((x) => `<div class="list-item" style="align-items:flex-start"><div><b class="small">${esc(loc(x.title))}</b><p class="small muted">${esc(loc(x.tip))}</p></div></div>`).join("")}</div>
      <div class="card pad stack-sm"><h2 style="font-size:1.1rem">🔗 ${t("td_sources")}</h2><ul class="small">${(m.sources || []).filter((s) => /^https:\/\//.test(s.url)).map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a></li>`).join("")}</ul></div></div>`;
  }

  /* ---------- LV trap detective */
  function trapList() {
    const sets = T().trap || [], d = D();
    return `<div class="stack">${back()}<div><h1 class="page-title">🔎 ${t("td_trap_title")}</h1><p class="muted">${t("td_trap_sub")}</p></div>
      <div class="callout"><span class="ico">🧠</span><div class="small">${t("td_jnt_rule")}</div></div>
      <div class="grid g3">${sets.map((s) => `<a class="tile" href="#/testdaf/lv/${esc(s.id)}"><div class="row wrap"><span class="chip lv lv-${esc(s.level)}">${esc(s.level)}</span><span class="chip">${s.items.length} ${t("questions")}</span>${d.trap[s.id] != null ? `<span class="chip ok badge">✓ ${n0(d.trap[s.id])}%</span>` : ""}</div><h3>${de(s.title)}</h3></a>`).join("")}</div>
      <a class="btn btn-line" href="#/exam">${t("td_more_drills")}</a></div>`;
  }
  /* Phase 4: attempt 1 = the hand-written items in shuffled order. From attempt 2, up to three answered J/N items
     are swapped for generated ones (J = sentence quoted from the text, N = a changed version of it); T items stay. */
  function trapItems(set, attempt) {
    const key = (it) => "td:" + set.id + ":" + L.gramHash(it.s);
    const hand = set.items.map((it) => Object.assign({}, it, { key: key(it) }));
    if (attempt <= 1 || !L.tfItems) return L.shuffle(hand);
    const paras = String(set.text).split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
    const gen = [];
    for (let j = 0; j < 4 && gen.length < 4; j++) L.tfItems(paras, "td" + attempt * 7 + j, 1).forEach((x) => {
      const jk = "td:" + set.id + ":g" + L.gramHash(x.s), nk = "td:" + set.id + ":g" + L.gramHash(x.f[0]);
      if (gen.length < 4 && !gen.some((g) => g.ev === x.s)) {
        if (L.seenOf(jk).n === 0 && gen.filter((g) => g.a === "J").length < 2) gen.push({ s: x.s, a: "J", ev: x.s, trap: "Wörtlich im Text", gen: true, key: jk });
        else if (L.seenOf(nk).n === 0 && gen.filter((g) => g.a === "N").length < 2) gen.push({ s: x.f[0], a: "N", ev: x.s, trap: "Detail verändert", gen: true, key: nk });
      }
    });
    const swappable = L.shuffle(hand.filter((it) => it.a !== "T")).sort((a, b) => L.seenOf(b.key).n - L.seenOf(a.key).n);
    const drop = new Set(swappable.slice(0, Math.min(3, gen.length)).map((it) => it.key));
    return L.shuffle(hand.filter((it) => !drop.has(it.key)).concat(gen.slice(0, drop.size)));
  }
  function trapView(id) {
    const set0 = (T().trap || []).find((s) => s.id === id); if (!set0) { setTimeout(() => go("#/testdaf/lv"), 0); return ""; }
    const set = Object.assign({}, set0, { items: trapItems(set0, n0(D().trapN[id]) + 1) });
    TRAP = { set, ans: {} };
    return `<div class="stack">${back("lv")}<div class="row wrap between"><h1 class="page-title" lang="de">${esc(set.title)}</h1><div class="row"><button class="tool-btn" data-act="tdHl" data-root="#tdText">🖍️ ${t("td_hl")}</button><button class="tool-btn" data-act="tdHlClear" data-root="#tdText">${t("td_hl_clear")}</button></div></div>
      <div class="reader" id="reader"><div class="reader-text-col"><article class="card reader-text"><div class="passage" id="tdText" lang="de" dir="ltr">${textHTML(set.text)}</div></article></div>
      <aside class="reader-q"><div class="card pad" id="tdPanel">${trapPanel()}</div></aside></div></div>`;
  }
  function trapPanel() {
    const s = TRAP.set, opts = [["J", "Ja"], ["N", "Nein"], ["T", "Text sagt dazu nichts"]];
    const n = Object.keys(TRAP.ans).length, ok = s.items.filter((it, i) => TRAP.ans[i] === it.a).length;
    return `<div class="row between"><span class="eyebrow">${t("td_trap_title")}</span><span class="xs muted">${t("answered_n", { n, m: s.items.length })}</span></div>` +
      s.items.map((it, i) => { const a = TRAP.ans[i]; return `<div class="stack-sm td-item"><div><b class="small">${i + 1}.</b> ${it.gen ? `<span class="chip xs">✨ ${t("gen_chip")}</span> ` : ""}<span lang="de" style="font-weight:650">${esc(it.s)}</span></div>
        <div class="seg" role="radiogroup" aria-label="${esc(it.s)}">${opts.map(([v, l]) => `<button class="${a === v ? "on" : ""}" role="radio" aria-checked="${a === v}" data-act="tdTrapPick" data-i="${i}" data-v="${v}" ${a ? "disabled" : ""} lang="de" style="${a && v === it.a ? "outline:2px solid var(--ok)" : ""}">${l}</button>`).join("")}</div>
        ${a ? `<div class="callout ${a === it.a ? "ok" : "warn"} small"><span class="ico">${a === it.a ? "✅" : "🕵️"}</span><div class="stack-sm"><b>${a === it.a ? t("correct") : t("not_quite")} · <span lang="de">${esc(opts.find((o) => o[0] === it.a)[1])}</span></b>
          ${it.trap ? `<div><span class="muted">${t("td_trap_type")}:</span> <span lang="de">${esc(it.trap)}</span></div>` : ""}<div lang="de">${esc(it.ev)}</div>${it.why ? `<div class="muted">${esc(loc(it.why))}</div>` : ""}</div></div>` : ""}</div>`; }).join("") +
      (n === s.items.length ? `<div class="callout ok" style="margin-top:12px"><span class="ico">🏁</span><div><b>${t("exam_score", { n: ok, m: s.items.length })}</b></div></div><a class="btn btn-primary btn-block" style="margin-top:10px" href="#/testdaf/lv">${t("td_trap_more")}</a>` : "");
  }

  /* ---------- HV note-taking trainer */
  function hvHome() {
    const hv = T().hv || {}, d = D();
    const cats = [...new Set((hv.signals || []).map((s) => s.cat))];
    return `<div class="stack">${back()}<div><h1 class="page-title">🎧 ${t("td_hv_title")}</h1><p class="muted">${t("td_hv_sub")}</p></div>
      <div class="callout"><span class="ico">👂</span><div class="small">${t("td_hv_rule")}</div></div>
      <section><div class="section-title">📡 ${t("td_signals")}</div><div class="grid g3">${cats.map((c) => `<div class="card pad stack-sm"><div class="eyebrow" lang="de">${esc(c)}</div>${(hv.signals || []).filter((s) => s.cat === c).map((s) => `<button class="td-sig" data-act="say" data-t="${esc(s.de)}"><b lang="de">${esc(s.de)}</b><span class="xs muted">${esc(loc(s.fn))}</span></button>`).join("")}</div>`).join("")}</div></section>
      <section><div class="section-title">✂️ ${t("td_short")}</div><div class="card pad" id="tdShort">${shortQuizHTML()}</div></section>
      <section><div class="section-title">📝 ${t("td_drills")}</div><div class="grid g3">${(hv.drills || []).map((x) => `<a class="tile" href="#/testdaf/hv/${esc(x.id)}"><div class="row wrap"><span class="chip">${x.plays === 1 ? t("td_play1") : t("td_play2")}</span>${d.hv[x.id] != null ? `<span class="chip ok badge">✓ ${n0(d.hv[x.id])}%</span>` : ""}</div><h3>${de(x.title)}</h3><p>${x.items.length} ${t("questions")}</p></a>`).join("")}</div></section></div>`;
  }
  function shortQuizHTML() {
    const list = (T().hv || {}).shorthand || [];
    if (!SHQ) return `<div class="row wrap between"><p class="small muted">${t("td_short_d")}</p><button class="btn btn-primary btn-sm" data-act="tdShortStart">${t("start")}</button></div>
      <div class="row wrap" style="margin-top:10px">${list.slice(0, 12).map((s) => `<span class="chip" lang="de">${esc(s.full)} → <b>${esc(s.short)}</b></span>`).join("")}</div>`;
    if (SHQ.i >= SHQ.qs.length) return `<div class="row between wrap"><b>${t("exam_score", { n: SHQ.ok, m: SHQ.qs.length })}</b><button class="btn btn-line btn-sm" data-act="tdShortStart">${ic("replay")} ${t("again")}</button></div>`;
    const q = SHQ.qs[SHQ.i];
    return `<div class="stack-sm"><div class="eyebrow">${SHQ.i + 1}/${SHQ.qs.length}</div><div class="prompt-h" lang="de">${esc(q.full)}</div><div class="opts two">${q.opts.map((o, i) => `<button class="opt ${SHQ.sel != null ? (o === q.short ? "right" : i === SHQ.sel ? "wrong" : "") : ""}" data-act="tdShortPick" data-i="${i}" ${SHQ.sel != null ? "disabled" : ""} lang="de"><span class="k">${i + 1}</span>${esc(o)}</button>`).join("")}</div>
      ${SHQ.sel != null ? `<button class="btn btn-primary btn-sm" data-act="tdShortNext">${t("continue")}</button>` : ""}</div>`;
  }
  function hvDrillView(id) {
    const dr0 = ((T().hv || {}).drills || []).find((x) => x.id === id); if (!dr0) { setTimeout(() => go("#/testdaf/hv"), 0); return ""; }
    // more than 6 questions: ask 6, least recently asked first, kept in transcript order
    const hk = (it) => "td:" + dr0.id + ":" + L.gramHash(it.q);
    const keep = dr0.items.length > 6 ? new Set(L.pickFresh(dr0.items, 6, hk)) : null;
    const dr = Object.assign({}, dr0, { items: keep ? dr0.items.filter((it) => keep.has(it)) : dr0.items, hk });
    HVD = { dr, played: 0, playing: false, checked: false };
    return `<div class="stack" style="max-width:860px">${back("hv")}<h1 class="page-title" lang="de">${esc(dr.title)}</h1>
      <div class="callout"><span class="ico">${dr.plays === 1 ? "1️⃣" : "2️⃣"}</span><div class="small">${dr.plays === 1 ? t("td_play1_d") : t("td_play2_d")}</div></div>
      <div class="card pad stack-sm"><div class="row wrap" id="tdPlayRow">${hvPlayBtn()}</div></div>
      <div class="card pad stack-sm"><label class="bold small" for="tdNotes">🗒️ ${t("td_scratch")}</label><textarea id="tdNotes" lang="de" dir="ltr" style="min-height:120px" placeholder="${esc(t("td_scratch_ph"))}"></textarea></div>
      <div class="card pad stack" id="tdHvItems">${hvItemsHTML()}</div></div>`;
  }
  function hvPlayBtn() {
    const left = HVD.dr.plays - HVD.played;
    return `<button class="btn btn-primary btn-lg" data-act="tdHvPlay" ${left <= 0 || HVD.playing ? "disabled" : ""}>${ic("play")} ${HVD.playing ? t("td_playing") : t("td_play_left", { n: left })}</button>${HVD.playing ? `<button class="btn btn-line btn-lg" data-act="tdHvStop">■ ${t("rec_stop")}</button>` : ""}`;
  }
  function hvItemsHTML() {
    const dr = HVD.dr;
    return dr.items.map((it, i) => `<div class="stack-sm"><label class="small" for="hvA${i}"><b>${i + 1}.</b> <span lang="de">${esc(it.q)}</span></label>
      <input type="text" id="hvA${i}" lang="de" dir="ltr" autocomplete="off" ${HVD.checked ? "disabled" : ""} value="${esc((HVD.vals || [])[i] || "")}">
      ${HVD.checked ? `<div class="small">${keyMatch((HVD.vals || [])[i], it.keys) ? "✅" : "❌"} <span class="muted">${t("td_model")}:</span> <b lang="de">${esc(it.model || (it.keys || [])[0])}</b></div>` : ""}</div>`).join("") +
      (HVD.checked ? `<details class="card pad"><summary class="bold">${t("transcript")}</summary><p lang="de" style="white-space:pre-line;margin-top:8px">${esc(dr.transcript)}</p></details><a class="btn btn-line" href="#/testdaf/hv">${t("td_back_trainer")}</a>`
        : `<button class="btn btn-primary btn-block btn-lg" data-act="tdHvCheck">${t("check")}</button>`);
  }

  /* ---------- SA template studio */
  function saList() {
    const sa = T().sa || {};
    return `<div class="stack">${back()}<div><h1 class="page-title">✍️ ${t("td_sa_title")}</h1><p class="muted">${t("td_sa_sub")}</p></div>
      <div class="callout"><span class="ico">🧱</span><div class="small">${t("td_sa_structure")}</div></div>
      <div class="grid g2">${(sa.prompts || []).map((p) => { const dr = D().drafts[p.id]; return `<a class="tile" href="#/testdaf/sa/${esc(p.id)}"><div class="row wrap"><span class="chip" lang="de">${esc(p.topic || "")}</span>${dr && dr.grade != null ? `<span class="chip ok badge">${n0(dr.grade)}/20</span>` : ""}</div><h3>${de(p.title)}</h3><p lang="de">${esc(p.question)}</p></a>`; }).join("")}</div>
      <section><div class="section-title">🧩 ${t("td_nominal")}</div><div class="card pad">${nominalTable()}</div></section></div>`;
  }
  function nominalTable(insert) {
    return `<table class="td-table" lang="de"><thead><tr><th>${t("td_verbal")}</th><th>${t("td_nominal_col")}</th><th class="hide-sm">EN</th></tr></thead><tbody>${((T().sa || {}).nominal || []).map((x, i) => `<tr><td>${esc(x.verbal)}</td><td>${insert ? `<button class="btn btn-ghost btn-sm" data-act="tdInsNom" data-i="${i}">${esc(x.nominal)}</button>` : `<b>${esc(x.nominal)}</b>`}</td><td class="hide-sm" lang="en">${esc(x.en)}</td></tr>`).join("")}</tbody></table>`;
  }
  let SA = null, SA_SAVE = null;
  function saStudio(id) {
    const sa = T().sa || {}, p = (sa.prompts || []).find((x) => x.id === id); if (!p) { setTimeout(() => go("#/testdaf/sa"), 0); return ""; }
    const dr = D().drafts[id] || {};
    SA = { p, focus: "intro" };
    L.setMount(() => updWordCount());
    return `<div class="stack">${back("sa")}<h1 class="page-title" lang="de">${esc(p.title)}</h1>
      <div class="grid g2" style="align-items:start">
        <div class="stack"><div class="card pad stack-sm"><div class="eyebrow">${t("td_task")}</div><p lang="de" style="white-space:pre-line">${esc(p.task || p.question)}</p>${chartHTML(p.graph)}</div>
          <div class="card pad stack-sm"><div class="eyebrow">${t("td_ideas")}</div><div class="grid g2"><div><b class="small">👍 Pro</b><ul class="small" lang="de">${(p.pro || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div><div><b class="small">👎 Contra</b><ul class="small" lang="de">${(p.contra || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div></div>
          ${p.homeHint ? `<div class="callout small"><span class="ico">🏠</span><div>${esc(loc(p.homeHint))}</div></div>` : ""}</div>
          <details class="card pad"><summary class="bold">🧩 ${t("td_nominal")}</summary><div style="margin-top:8px">${nominalTable(true)}</div></details></div>
        <div class="stack"><div class="card pad row between wrap td-sticky"><div><b id="tdWc">0</b> ${t("words")} <span class="xs muted">(${t("td_wc_target")})</span></div><div class="row wrap"><button class="btn btn-primary btn-sm" data-act="tdSaGrade">${t("td_grade")}</button><button class="btn btn-line btn-sm" data-act="tdSaModel">${t("td_show_model")}</button></div></div>
          ${(sa.sections || []).map((s, i) => `<div class="card pad stack-sm"><div class="row between"><label class="bold" for="saS_${esc(s.id)}">${i + 1}. ${esc(loc(s.title))}</label><span class="xs muted" id="saC_${esc(s.id)}">0/${n0(s.minWords)}</span></div><p class="xs muted">${esc(loc(s.hint))}</p>
            <div class="row wrap td-chips" dir="ltr">${(s.redemittel || []).map((r, j) => `<button class="chip td-rm" data-act="tdInsRm" data-s="${esc(s.id)}" data-j="${j}" lang="de">${esc(r)}</button>`).join("")}</div>
            <textarea id="saS_${esc(s.id)}" data-sec="${esc(s.id)}" lang="de" dir="ltr" style="min-height:${s.id === "graph" ? 150 : 100}px">${esc((dr.sections || {})[s.id] || "")}</textarea></div>`).join("")}
          <div id="tdSaOut"></div></div></div></div>`;
  }
  function saSections() { const o = {}; $$("textarea[data-sec]").forEach((ta) => { o[ta.dataset.sec] = ta.value; }); return o; }
  function updWordCount() {
    const secs = saSections(), n = wc(Object.values(secs).join(" ")); const el = $("#tdWc"); if (el) { el.textContent = n; el.style.color = n >= 250 ? "var(--ok)" : ""; }
    ((T().sa || {}).sections || []).forEach((s) => { const c = $("#saC_" + s.id); if (c) c.textContent = wc(secs[s.id] || "") + "/" + n0(s.minWords); });
  }
  function insertAt(ta, text) { if (!ta) return; const s = ta.selectionStart != null ? ta.selectionStart : ta.value.length, e = ta.selectionEnd != null ? ta.selectionEnd : s; const pre = ta.value.slice(0, s), sp = pre && !/\s$/.test(pre) ? " " : ""; ta.value = pre + sp + text + ta.value.slice(e); const pos = s + sp.length + text.length; ta.focus(); ta.setSelectionRange(pos, pos); ta.dispatchEvent(new Event("input", { bubbles: true })); }

  /* ---------- MA speaking booth */
  function maTasks() { return ((T().ma || {}).classic || []); }
  const mockMaTasks = () => (MK && MK.m.ma && MK.m.ma.tasks && MK.m.ma.tasks.length ? MK.m.ma.tasks : maTasks());
  function timesFor(task) { const d = D(), dig = ((T().ma || {}).digitalSpeakSec || [])[task.n - 1]; return { prep: n0(task.prepSec), speak: d.maMode === "digital" && dig && !(MK && isGJ(MK.m)) ? dig : n0(task.speakSec) }; }
  function boothList() {
    const d = D();
    return `<div class="stack">${back()}<div><h1 class="page-title">🎙️ ${t("td_ma_title")}</h1><p class="muted">${t("td_ma_sub")}</p></div>
      <div class="row wrap"><span class="small bold">${t("td_timers")}:</span><div class="seg" role="group">${["classic", "digital"].map((m) => `<button class="${d.maMode === m ? "on" : ""}" aria-pressed="${d.maMode === m}" data-act="tdMaMode" data-v="${m}">${t("td_mode_" + m)}</button>`).join("")}</div></div>
      <p class="xs muted">${t("td_mode_note")}</p>
      <div class="grid g2">${maTasks().map((k) => { const tm = timesFor(k), res = d.ma[k.n]; return `<a class="tile" href="#/testdaf/ma/${k.n}"><div class="row wrap"><span class="chip pri">${t("td_task")} ${k.n}</span><span class="chip">⏳ ${mmss(tm.prep)} · 🗣️ ${mmss(tm.speak)}</span>${res != null ? `<span class="chip ok badge">${n0(res)}/20</span>` : ""}</div><h3 lang="de">${esc(k.title)}</h3><p lang="de">${esc(k.type || "")}</p></a>`; }).join("")}</div>
      ${window.LT_TDGEN ? `<section class="stack-sm"><div class="section-title">✨ ${t("td_gen_title")}</div><p class="small muted">${t("td_gen_sub")}</p>
        <div class="row wrap">${maTasks().filter((k) => LT_TDGEN.tasks.includes(k.n)).map((k) => `<a class="btn btn-line" href="#/testdaf/ma/${k.n}g">${t("td_task")} ${k.n} · <span lang="de">${esc(k.type || "")}</span> <span class="chip xs">${LT_TDGEN.count(k.n)}</span></a>`).join("")}</div></section>` : ""}</div>`;
  }
  /* Phase 4: a fresh generated prompt for tasks 2/4/5/7 (least recently shown first). No model answer. */
  function genTask(base) {
    const G = window.LT_TDGEN; if (!G || !G.tasks.includes(base.n)) return null;
    const p = L.pickFresh(G.all(base.n), 1, (x) => x.key)[0]; if (!p) return null;
    L.markSeen(p.key); save();
    return Object.assign({}, base, { situation: p.situation, prompt: p.prompt, topic: p.topic, gen: true, model: "", graph: null });
  }
  function boothView(n, gen) {
    const base = maTasks().find((k) => k.n === n); if (!base) { setTimeout(() => go("#/testdaf/ma"), 0); return ""; }
    const task = (gen && genTask(base)) || base;
    BOOTH = { task, phase: "idle", left: 0, transcript: "", checks: {}, exam: false };
    return `<div class="stack" style="max-width:900px">${back("ma")}<div id="tdBooth">${boothHTML()}</div></div>`;
  }
  function boothHTML() {
    const B = BOOTH, k = B.task, tm = timesFor(k);
    const total = B.phase === "prep" ? tm.prep : tm.speak, frac = B.phase === "prep" || B.phase === "speak" ? 1 - B.left / Math.max(1, total) : B.phase === "done" ? 1 : 0;
    const showModel = B.phase === "done" && !B.exam;
    return `<div class="stack"><div class="row wrap between"><div><div class="eyebrow">${k.gen ? "✨ " + t("gen_chip") + " · " : ""}${t("td_task")} ${k.n} · ${esc(k.type || "")}</div><h1 class="page-title" lang="de">${esc(k.gen ? k.topic : k.title)}</h1></div>
        <div class="td-ring ${B.phase}" style="--p:${Math.round(frac * 100)}" role="timer" aria-label="${esc(t("time"))}"><div><b>${B.phase === "prep" || B.phase === "speak" ? mmss(B.left) : mmss(B.phase === "done" ? 0 : tm.prep)}</b><small>${t("td_phase_" + B.phase)}</small></div></div></div>
      <div class="card pad stack-sm"><p lang="de"><b>${esc(k.situation || "")}</b></p><p lang="de" style="white-space:pre-line">${esc(k.prompt || "")}</p>${chartHTML(k.graph)}</div>
      ${B.phase === "idle" ? `<div class="row wrap"><button class="btn btn-primary btn-lg" data-act="tdBoothStart">▶ ${t("td_booth_start", { p: mmss(tm.prep), s: mmss(tm.speak) })}</button></div><p class="xs muted">${t("td_booth_note")}</p>` : ""}
      ${B.phase === "prep" ? `<div class="row wrap"><button class="btn btn-line" data-act="tdBoothSkip">${t("td_skip_prep")}</button></div><textarea lang="de" dir="ltr" placeholder="${esc(t("td_scratch_ph"))}" aria-label="${esc(t("td_scratch"))}" style="min-height:100px"></textarea>` : ""}
      ${B.phase === "speak" ? `<div class="callout warn"><span class="ico">${MIC.recording ? "🔴" : "🗣️"}</span><div><b>${MIC.recording ? t("td_recording") : t("td_speak_now")}</b>${B.transcript ? `<div class="small" lang="de">${esc(B.transcript)}</div>` : ""}</div></div><button class="btn btn-line" data-act="tdBoothEnd">${t("td_end_early")}</button>` : ""}
      ${B.phase === "done" ? `<div class="card pad stack-sm"><div class="row wrap">${MIC.url ? `<button class="btn btn-primary" data-act="recPlay">${ic("play")} ${t("rec_play")}</button>` : `<span class="small muted">${t("td_no_rec")}</span>`}</div>
          ${B.transcript ? `<div class="small"><b>${t("you_said_rec")}:</b> <span lang="de">${esc(B.transcript)}</span><div class="xs muted">${t("td_words_spoken", { n: wc(B.transcript), s: tm.speak })}</div></div>` : ""}
          <div class="eyebrow" style="margin-top:6px">${t("td_selfcheck")}</div>${(k.check || []).map((c, i) => `<label class="row small" style="gap:8px"><input type="checkbox" data-act="tdBoothCheck" data-i="${i}" ${B.checks[i] ? "checked" : ""}> ${esc(loc(c))}</label>`).join("")}
          <div class="row wrap"><button class="btn btn-primary" data-act="tdBoothSave">${B.exam ? t("td_next_task") : t("td_save_rating")}</button>${!B.exam ? `<button class="btn btn-line" data-act="tdBoothAgain">${ic("replay")} ${t("again")}</button>` : ""}</div></div>
        ${showModel && k.gen ? `<div class="callout"><span class="ico">ℹ️</span><div class="stack-sm small"><div>${t("td_gen_nomodel")}</div><div class="row wrap" dir="ltr">${(k.redemittel || []).map((r) => `<span class="chip" lang="de">${esc(r)}</span>`).join("")}</div><button class="btn btn-primary btn-sm" data-act="tdGenNext">${t("td_gen_next")}</button></div></div>` : ""}
        ${showModel && !k.gen ? `<details class="card pad"><summary class="bold">⭐ ${t("td_model_answer")}</summary><div class="stack-sm" style="margin-top:8px"><button class="btn btn-soft btn-sm" data-act="say" data-t="${esc(k.model || "")}">${ic("sound")} ${t("listen")}</button><p lang="de">${esc(k.model || "")}</p>
          <div class="row wrap" dir="ltr">${(k.redemittel || []).map((r) => `<span class="chip" lang="de">${esc(r)}</span>`).join("")}</div></div></details>` : ""}` : ""}</div>`;
  }
  function boothRender() { const h = $("#tdBooth"); if (h) h.innerHTML = boothHTML(); }
  function boothTick(onPhaseEnd) {
    clearInterval(BOOTH.iv); const B = BOOTH;
    B.iv = setInterval(() => {
      if (BOOTH !== B) { clearInterval(B.iv); return; }
      B.left--; const r = $(".td-ring b"); if (r) r.textContent = mmss(B.left);
      const ring = $(".td-ring"); if (ring) { const tm = timesFor(B.task), total = B.phase === "prep" ? tm.prep : tm.speak; ring.style.setProperty("--p", Math.round((1 - B.left / Math.max(1, total)) * 100)); }
      if (B.left === 10 && B.phase === "speak") beep(660, 120);
      if (B.left <= 0) { clearInterval(B.iv); onPhaseEnd(); }
    }, 1000);
  }
  function boothPrep() { const B = BOOTH, tm = timesFor(B.task); B.phase = "prep"; B.left = tm.prep; beep(880, 250); boothRender(); boothTick(boothSpeak); }
  async function boothSpeak() {
    const B = BOOTH; if (!B) return; const tm = timesFor(B.task);
    B.phase = "speak"; B.left = tm.speak; beep(1046, 400); B.transcript = "";
    boothRender();
    MIC.onchange = () => { if (BOOTH === B && B.phase !== "speak") boothRender(); };
    const ok = await MIC.start((tm.speak + 2) * 1000);
    if (BOOTH !== B) { MIC.reset(); return; }
    startTranscribe(B);
    boothRender(); boothTick(boothEnd);
  }
  function startTranscribe(B) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) return;
    try {
      const r = new SR(); r.lang = "de-DE"; r.continuous = true; r.interimResults = false; REC = r;
      r.onresult = (e) => { let s = ""; for (let i = 0; i < e.results.length; i++) if (e.results[i].isFinal) s += e.results[i][0].transcript + " "; if (BOOTH === B) B.transcript = s.trim(); };
      r.onerror = () => { }; r.onend = () => { if (REC === r && BOOTH === B && B.phase === "speak") { try { r.start(); } catch (e) { } } };
      r.start();
    } catch (e) { REC = null; }
  }
  function boothEnd() {
    const B = BOOTH; if (!B || B.phase !== "speak") return; clearInterval(B.iv);
    B.phase = "done"; beep(523, 500); MIC.stop();
    if (REC) { const r = REC; REC = null; try { r.stop(); } catch (e) { } }
    setTimeout(() => { if (BOOTH === B) boothRender(); }, 700);
    boothRender();
  }
  function boothScore(B) {
    const k = B.task, tm = timesFor(k), checks = (k.check || []).length || 4;
    const self = Object.values(B.checks).filter(Boolean).length / checks;
    let p = self * 20;
    if (B.transcript) { const ratio = wc(B.transcript) / Math.max(1, tm.speak * 1.6); p = p * 0.7 + clamp(ratio, 0, 1) * 6; }
    return clamp(Math.round(p), 0, 20);
  }

  /* ---------- GJUDaF: format overview and its mock exams */
  function gjView() {
    const d = D(), rows = [["lv", "60", "30", "gj_fmt_lv"], ["hv", "≈ 40", "25", "gj_fmt_hv"], ["sa", "60", "1", "gj_fmt_sa"], ["ma", "≈ 30", "5", "gj_fmt_ma"]];
    return `<div class="stack" style="max-width:900px">${back()}<div><h1 class="page-title">🇯🇴 GJUDaF</h1><p class="muted">${t("gj_sub")}</p></div>
      <div class="callout warn"><span class="ico">ℹ️</span><div class="small">${t("gj_disclaimer")}</div></div>
      <div class="card pad stack-sm"><div class="section-title" style="margin:0">${t("gj_format")}</div>
        <table class="td-table"><thead><tr><th>${t("td_part")}</th><th>${t("min")}</th><th>${t("td_items")}</th><th>${t("td_what")}</th></tr></thead><tbody>${rows.map(([k, mi, n, dk]) => `<tr><td><b>${t("td_tile_" + k)}</b></td><td>${mi}</td><td>${n}</td><td>${t(dk)}</td></tr>`).join("")}</tbody></table>
        <p class="small">${t("gj_scoring")}</p></div>
      <div class="section-title">⏱️ ${t("gj_mocks")}</div>
      <div class="grid g2">${(T().mocks || []).filter(isGJ).map((m) => { const r = d.mocks[m.id]; return `<div class="card pad stack-sm"><h2 style="font-size:1.15rem" lang="de">${esc(m.title)}</h2><p class="small muted">${esc(loc(m.note))}</p>
        ${r ? `<div class="xs muted">${esc(r.date)} · ${SECS.map((k) => (r.pts && r.pts[k] != null ? "⁦" + t("td_short_" + k) + " " + gradeText(m, r.pts[k]) + "⁩" : "")).filter(Boolean).join(" · ")}</div>` : ""}
        <div class="row wrap"><a class="btn btn-primary" href="#/testdaf/mock/${esc(m.id)}">${t("td_start_mock")}</a>${r ? `<a class="btn btn-line" href="#/testdaf/score/${esc(m.id)}">${t("td_scorecard")}</a>` : ""}</div></div>`; }).join("") || `<p class="small muted">${t("td_missing")}</p>`}</div></div>`;
  }

  /* ---------- full mock exam */
  const SECS = ["lv", "hv", "sa", "ma"];
  function mockList() {
    const d = D();
    return `<div class="stack">${back()}<div><h1 class="page-title">⏱️ ${t("td_mock")}</h1><p class="muted">${t("td_mock_d")}</p></div>
      <div class="grid g2">${(T().mocks || []).filter((m) => !isGJ(m)).map((m) => { const r = d.mocks[m.id]; return `<div class="card pad stack-sm"><h2 style="font-size:1.15rem" lang="de">${esc(m.title)}</h2><p class="small muted">${esc(loc(m.note))}</p>
        <ul class="small">${SECS.map((s) => `<li>${t("td_tile_" + s)} · ${s === "ma" ? "≈ 35" : n0((m[s] || {}).minutes)} ${t("min")}</li>`).join("")}</ul>
        <div class="row wrap"><a class="btn btn-primary" href="#/testdaf/mock/${esc(m.id)}">${t("td_start_mock")}</a>${r ? `<a class="btn btn-line" href="#/testdaf/score/${esc(m.id)}">${t("td_scorecard")}</a>` : ""}</div></div>`; }).join("")}</div></div>`;
  }
  function mockView(id) {
    const m = (T().mocks || []).find((x) => x.id === id); if (!m) { setTimeout(() => go("#/testdaf/mock"), 0); return ""; }
    if (!MK || MK.id !== id) MK = { id, m, sec: "intro", part: 0, ans: {}, plays: {}, notes: "", sa: "", ma: [], maIdx: 0, start: 0, left: 0, results: {} };
    L.setMount(mockMount);
    return `<div id="tdMock">${mockHTML()}</div>`;
  }
  function mockMount() { if (MK && ["lv", "hv", "sa"].includes(MK.sec)) startSecTimer(); }
  function mockRender() { const h = $("#tdMock"); if (h) { const y = scrollY; h.innerHTML = mockHTML(); window.scrollTo(0, y); } }
  function secMinutes(sec) { return sec === "ma" ? (isGJ(MK.m) ? 30 : 35) : n0((MK.m[sec] || {}).minutes) || 40; }
  function startSecTimer() {
    clearInterval(TIMER);
    TIMER = setInterval(() => {
      if (!MK || !["lv", "hv", "sa"].includes(MK.sec)) { clearInterval(TIMER); return; }
      MK.left = Math.round(MK.total - (Date.now() - MK.start) / 1000);
      const el = $("#tdClock"); if (el) { el.textContent = "⏱ " + mmss(MK.left); el.classList.toggle("warn", MK.left < 300); }
      if (MK.left === 300) { toast(t("td_5min")); beep(700, 200); }
      if (MK.left <= 0) { clearInterval(TIMER); toast(t("time_up")); finishSection(); }
    }, 1000);
  }
  function beginSection(sec) {
    stopLines(); MK.sec = sec; MK.part = 0; MK.total = secMinutes(sec) * 60; MK.start = Date.now(); MK.left = MK.total;
    if (sec === "ma") { MK.maIdx = 0; mockRender(); maNext(); return; }
    mockRender(); startSecTimer(); window.scrollTo(0, 0);
  }
  function header(title) {
    return `<div class="td-examhead"><div class="row wrap" style="gap:8px"><b lang="de">${esc(MK.m.title)}</b><span class="chip pri">${esc(title)}</span></div>
      <div class="row">${["lv", "hv", "sa"].includes(MK.sec) ? `<span class="stat-pill td-clock" id="tdClock" role="timer">⏱ ${mmss(MK.left || MK.total)}</span>` : ""}${["lv", "hv", "sa"].includes(MK.sec) ? `<button class="icon-btn ghost" data-act="tdReport" aria-label="${esc(t("report"))}" title="${esc(t("report"))}"><span aria-hidden="true">⚑</span></button>` : ""}<button class="btn btn-ghost btn-sm" data-act="tdMockQuit">${ic("x")} ${t("td_quit")}</button></div></div>`;
  }
  function partTabs(parts) { return `<div class="seg td-parts" role="tablist">${parts.map((p, i) => `<button role="tab" aria-selected="${MK.part === i}" class="${MK.part === i ? "on" : ""}" data-act="tdPart" data-i="${i}">${esc(p.id)}</button>`).join("")}</div>`; }
  function mockHTML() {
    const m = MK.m;
    if (MK.sec === "intro") return `<div class="stack" style="max-width:820px;margin:0 auto">${header(t("td_intro"))}<h1 class="page-title" lang="de">${esc(m.title)}</h1><p class="muted">${esc(loc(m.note))}</p>${isGJ(m) ? '<div class="callout warn"><span class="ico">ℹ️</span><div class="small">${t("gj_disclaimer")}</div></div>' : ""}
      <div class="card pad"><ol class="stack-sm">${SECS.map((s) => `<li><b>${t("td_tile_" + s)}</b> · ${secMinutes(s)} ${t("min")}<div class="xs muted">${t((isGJ(m) && s === "ma" ? "gj" : "td") + "_rule_" + s)}</div></li>`).join("")}</ol></div>
      <div class="callout"><span class="ico">ℹ️</span><div class="small">${t("td_mock_rules")}</div></div>
      <button class="btn btn-primary btn-lg" data-act="tdSecStart" data-v="lv">${t("td_begin", { s: t("td_tile_lv") })}</button></div>`;
    if (MK.sec === "lv" || MK.sec === "hv") {
      const parts = m[MK.sec].parts || [], p = parts[MK.part], A = (MK.ans[p.id] = MK.ans[p.id] || {});
      const items = p.items || [];
      let left = "";
      if (MK.sec === "lv") left = p.kind === "match" ? `<div class="stack-sm">${(p.options || []).map((o) => `<div class="card pad"><b>${esc(o.key)}</b> · <b lang="de">${esc(o.title || "")}</b><p class="small" lang="de">${esc(o.text)}</p></div>`).join("")}</div>`
        : `<article class="card reader-text"><div class="passage" id="tdText" lang="de" dir="ltr">${textHTML(p.text)}</div></article>`;
      else {
        const used = MK.plays[p.id] || 0, lim = n0(p.plays) || 1;
        left = `<div class="card pad stack-sm"><div class="row wrap"><button class="btn btn-primary btn-lg" data-act="tdMockPlay" ${used >= lim || MK.playing ? "disabled" : ""}>${ic("play")} ${MK.playing ? t("td_playing") : t("td_play_left", { n: lim - used })}</button></div><p class="xs muted">${lim === 1 ? t("td_play1_d") : t("td_play2_d")}</p></div>
          <div class="card pad stack-sm"><label class="bold small" for="tdScratch">🗒️ ${t("td_scratch")}</label><textarea id="tdScratch" lang="de" dir="ltr" style="min-height:220px" placeholder="${esc(t("td_scratch_ph"))}">${esc(MK.notes)}</textarea></div>`;
      }
      const right = items.map((it, i) => {
        const v = A[i];
        if (p.kind === "match") return `<div class="td-item row between wrap"><span class="small grow" lang="de"><b>${i + 1}.</b> ${esc(it.text)}</span><select data-act="tdAns" data-p="${esc(p.id)}" data-i="${i}" aria-label="${esc(it.text)}"><option value="">–</option>${["0", ...(p.options || []).map((o) => o.key)].map((k) => `<option ${v === k ? "selected" : ""}>${esc(k)}</option>`).join("")}</select></div>`;
        if (p.kind === "mc") return `<div class="td-item stack-sm"><div class="small" lang="de"><b>${i + 1}.</b> ${esc(it.q)}</div><div class="stack-sm" role="radiogroup">${it.options.map((o, oi) => `<label class="row small td-radio" lang="de"><input type="radio" name="mc${i}" data-act="tdAnsR" data-p="${esc(p.id)}" data-i="${i}" value="${oi}" ${v === String(oi) ? "checked" : ""}> <b>${"abcd"[oi]}</b> ${esc(o)}</label>`).join("")}</div></div>`;
        if (p.kind === "jnt" || p.kind === "rf") { const opts = p.kind === "jnt" ? [["J", "Ja"], ["N", "Nein"], ["T", "Text sagt dazu nichts"]] : [["R", "Richtig"], ["F", "Falsch"]]; return `<div class="td-item stack-sm"><div class="small" lang="de"><b>${i + 1}.</b> ${esc(it.s)}</div><div class="seg" role="radiogroup">${opts.map(([k, l]) => `<button role="radio" aria-checked="${v === k}" class="${v === k ? "on" : ""}" data-act="tdAnsB" data-p="${esc(p.id)}" data-i="${i}" data-v="${k}" lang="de">${l}</button>`).join("")}</div></div>`; }
        return `<div class="td-item stack-sm"><label class="small" for="nt${i}" lang="de"><b>${i + 1}.</b> ${esc(it.q)}</label><input type="text" id="nt${i}" data-act="tdAnsT" data-p="${esc(p.id)}" data-i="${i}" lang="de" dir="ltr" autocomplete="off" value="${esc(v || "")}"></div>`;
      }).join("");
      const last = MK.part === parts.length - 1;
      return `<div class="stack">${header(t("td_tile_" + MK.sec))}${partTabs(parts)}
        <div class="card pad"><b lang="de">${esc(p.title || p.id)}</b><p class="small" lang="de">${esc(p.instructions || "")}</p>${MK.sec === "lv" && p.kind !== "match" ? `<div class="row wrap"><button class="tool-btn" data-act="tdHl" data-root="#tdText">🖍️ ${t("td_hl")}</button><button class="tool-btn" data-act="tdHlClear" data-root="#tdText">${t("td_hl_clear")}</button></div>` : ""}</div>
        <div class="reader td-split"><div class="reader-text-col">${left}</div><aside class="reader-q"><div class="card pad">${right}</div></aside></div>
        <div class="row wrap" style="justify-content:flex-end">${MK.part > 0 ? `<button class="btn btn-line" data-act="tdPart" data-i="${MK.part - 1}">${t("back")}</button>` : ""}${!last ? `<button class="btn btn-primary" data-act="tdPart" data-i="${MK.part + 1}">${t("td_next_part")}</button>` : `<button class="btn btn-primary" data-act="tdSecFinish">${t("td_finish_sec")}</button>`}</div></div>`;
    }
    if (MK.sec === "sa") {
      const s = m.sa || {};
      return `<div class="stack">${header(t("td_tile_sa"))}<div class="grid g2" style="align-items:start"><div class="card pad stack-sm"><p lang="de" style="white-space:pre-line">${esc(s.task || s.question || "")}</p>${chartHTML(s.graph)}</div>
        <div class="stack"><div class="card pad row between"><span><b id="tdWc">${wc(MK.sa)}</b> ${t("words")}</span><span class="xs muted">${t("td_wc_target")}</span></div>
        <label class="sr-only" for="tdSaText">${t("td_tile_sa")}</label><textarea id="tdSaText" lang="de" dir="ltr" style="min-height:420px" spellcheck="false">${esc(MK.sa)}</textarea>
        <button class="btn btn-primary btn-lg" data-act="tdSecFinish">${t("td_finish_sec")}</button></div></div></div>`;
    }
    if (MK.sec === "ma") return `<div class="stack">${header(t("td_tile_ma"))}<div class="seg td-parts">${mockMaTasks().map((k, i) => `<button class="${i === MK.maIdx ? "on" : ""}" disabled>${k.n}</button>`).join("")}</div><div id="tdBooth">${BOOTH ? boothHTML() : ""}</div></div>`;
    if (MK.sec === "break") return `<div class="stack center" style="max-width:640px;margin:0 auto">${header(t("td_break"))}<div style="font-size:3rem">☕</div><h1 class="page-title">${t("td_sec_done", { s: t("td_tile_" + MK.prev) })}</h1>
      <p class="muted">${t("td_break_d")}</p><button class="btn btn-primary btn-lg" data-act="tdSecStart" data-v="${MK.nextSec}">${t("td_begin", { s: t("td_tile_" + MK.nextSec) })}</button><button class="btn btn-ghost" data-act="tdSecSkip">${t("td_skip_sec")}</button></div>`;
    return "";
  }
  function maNext() {
    const tasks = mockMaTasks();
    if (MK.maIdx >= tasks.length) { MK.results.ma = Math.round(MK.ma.reduce((s, x) => s + x, 0) / Math.max(1, MK.ma.length)); return endMock(); }
    BOOTH = { task: Object.assign({ check: (maTasks()[MK.maIdx] || {}).check || [] }, tasks[MK.maIdx]), phase: "idle", left: 0, transcript: "", checks: {}, exam: true };
    mockRender(); boothPrep();
  }
  function scoreSection(sec) {
    const m = MK.m;
    if (sec === "lv" || sec === "hv") {
      let ok = 0, all = 0; const parts = {};
      (m[sec].parts || []).forEach((p) => {
        const A = MK.ans[p.id] || {}; let c = 0;
        (p.items || []).forEach((it, i) => {
          const v = A[i];
          const right = p.kind === "match" ? v === it.answer : p.kind === "mc" ? +v === it.correct && v !== undefined && v !== "" : p.kind === "jnt" || p.kind === "rf" ? v === it.a : keyMatch(v || "", it.keys);
          if (right) c++;
        });
        parts[p.id] = { c, n: (p.items || []).length }; ok += c; all += (p.items || []).length;
      });
      MK.results[sec] = pts(ok / Math.max(1, all)); MK.results[sec + "Parts"] = parts;
    }
    if (sec === "sa") { const g = gradeSA({ full: MK.sa }, m.sa); MK.results.sa = g.points; MK.results.saGrade = g; }
  }
  function finishSection() {
    clearInterval(TIMER); stopLines();
    const sec = MK.sec;
    if (sec === "sa") { const ta = $("#tdSaText"); if (ta) MK.sa = ta.value; }
    scoreSection(sec);
    const order = ["lv", "hv", "sa", "ma"], next = order[order.indexOf(sec) + 1];
    MK.prev = sec; MK.nextSec = next; MK.sec = "break"; mockRender(); window.scrollTo(0, 0);
  }
  function endMock() {
    stopAll();
    const d = D(), r = MK.results, out = { date: today(), pts: {}, parts: { lv: r.lvParts, hv: r.hvParts } };
    SECS.forEach((s) => { if (r[s] != null) { out.pts[s] = r[s]; if (!isGJ(MK.m)) record(s, r[s], "mock " + MK.id); } }); // GJUDaF is another scale: not TestDaF readiness
    d.mocks[MK.id] = out; addXP(50); save();
    const id = MK.id, mm = MK.m; MK = null; BOOTH = null;
    const all = SECS.every((s) => out.pts[s] != null && topGrade(mm, out.pts[s])); if (all) confetti();
    go("#/testdaf/score/" + encodeURIComponent(id));
  }

  function scoreView(id) {
    const res = D().mocks[id], m = (T().mocks || []).find((x) => x.id === id);
    if (!res || !m) { setTimeout(() => go("#/testdaf/mock"), 0); return ""; }
    const t5 = SECS.every((s) => res.pts[s] != null && topGrade(m, res.pts[s])), t4 = SECS.every((s) => res.pts[s] != null && passGrade(m, res.pts[s]));
    const g4 = isGJ(m) ? t("gj_goal_b1") : t("td_gju_goal"), g5 = isGJ(m) ? t("gj_goal_b2") : t("td_full_goal");
    return `<div class="stack" style="max-width:900px">${back(isGJ(m) ? "gjudaf" : "mock")}<h1 class="page-title">📋 ${t("td_scorecard")} · <span lang="de">${esc(m.title)}</span></h1>
      <div class="grid g4 keep2">${SECS.map((s) => { const p = res.pts[s]; return `<div class="kpi"><span>${t("td_tile_" + s)}</span><b>${p == null ? "–" : esc(gradeText(m, p))}</b><span>${p == null ? t("td_skipped") : p + "/20"}</span></div>`; }).join("")}</div>
      <div class="card pad stack-sm"><div class="row wrap"><span class="chip ${t4 ? "ok" : ""}">${t4 ? "✅" : "❌"} ${g4}</span><span class="chip ${t5 ? "ok" : ""}">${t5 ? "🏆" : "❌"} ${g5}</span></div>
        <p class="xs muted">${t(isGJ(m) ? "gj_estimate_note" : "td_estimate_note")}</p></div>
      ${["lv", "hv"].map((s) => res.parts && res.parts[s] ? `<div class="card pad"><div class="section-title">${t("td_tile_" + s)}</div>${Object.entries(res.parts[s]).map(([k, v]) => `<div class="skill-row"><span class="small bold">${esc(k)}</span><div class="progress"><span style="width:${(n0(v.c) / Math.max(1, n0(v.n))) * 100}%"></span></div><span class="small muted">${n0(v.c)}/${n0(v.n)}</span></div>`).join("")}</div>` : "").join("")}
      <div class="row wrap"><a class="btn btn-primary" href="#/testdaf/cert/${esc(id)}">🎓 ${t("td_cert")}</a><a class="btn btn-line" href="#/testdaf/mock/${esc(id)}" data-act="tdMockRetake" data-v="${esc(id)}">${ic("replay")} ${t("again")}</a><a class="btn btn-ghost" href="${isGJ(m) ? "#/testdaf/gjudaf" : "#/testdaf"}">${isGJ(m) ? "GJUDaF" : t("td_title")}</a></div></div>`;
  }
  function certView(id) {
    const res = D().mocks[id], m = (T().mocks || []).find((x) => x.id === id);
    if (!res || !m) { setTimeout(() => go("#/testdaf"), 0); return ""; }
    const t5 = SECS.every((s) => res.pts[s] != null && topGrade(m, res.pts[s])), t4 = SECS.every((s) => res.pts[s] != null && passGrade(m, res.pts[s]));
    const g4 = isGJ(m) ? t("gj_goal_b1") : t("td_gju_goal"), g5 = isGJ(m) ? t("gj_goal_b2") : t("td_full_goal");
    return `<div class="stack"><div class="row no-print">${back("score/" + id)}<button class="btn btn-primary btn-sm" data-act="print">${ic("print")} ${t("print")}</button></div>
      <div class="td-cert"><div class="td-cert-logo"><svg class="lesan-mark" width="56" height="56" viewBox="0 0 96 96" aria-hidden="true" focusable="false"><rect width="96" height="96" rx="22" fill="#2340C8"/><path d="M53 52c0 17-10 25-22 25-10 0-15-7-14-17" fill="none" stroke="#FFE15A" stroke-width="9.5" stroke-linecap="round"/><path d="M53 17V52H76" fill="none" stroke="#fff" stroke-width="9.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div class="eyebrow">Lesan · ${isGJ(m) ? "GJUDaF" : "GJU TestDaF Academy"}</div><h1>${t("td_cert_title")}</h1>
        <p>${t("td_cert_for")}</p><div class="td-cert-name">${esc(L.P.name || "—")}</div><p lang="de">${esc(m.title)} · ${esc(res.date)}</p>
        <table class="td-table"><tbody>${SECS.map((s) => `<tr><td>${t("td_tile_" + s)}</td><td><b>${res.pts[s] == null ? "–" : esc(gradeText(m, res.pts[s]))}</b></td><td>${res.pts[s] == null ? "" : res.pts[s] + "/20"}</td></tr>`).join("")}</tbody></table>
        <p><b>${t4 ? "✅" : "—"} ${g4}</b> · <b>${t5 ? "🏆" : "—"} ${g5}</b></p>
        <p class="xs">${t(isGJ(m) ? "gj_disclaimer" : "td_cert_disclaimer")}</p></div></div>`;
  }

  /* ------------------------------------------------------------ actions */
  const AC = L.A;
  Object.assign(AC, {
    tdOpen: () => go("#/testdaf"),
    tdTarget: (el) => { D().target = +el.dataset.v; save(); L.soft(); },
    tdHl: (el) => { const r = $(el.dataset.root); if (r) highlightSelection(r); },
    tdHlClear: (el) => { const r = $(el.dataset.root); if (r) clearHighlights(r); },
    tdTrapPick: (el) => {
      if (!TRAP) return; const i = +el.dataset.i, it = TRAP.set.items[i]; if (TRAP.ans[i]) return;
      TRAP.ans[i] = el.dataset.v; const ok = el.dataset.v === it.a; tone(ok); if (ok) addXP(5);
      L.announce((ok ? t("correct") : t("not_quite")) + ". " + (it.ev || ""));
      const revealed = TRAP.set.items.map((x, j) => (TRAP.ans[j] && x.a !== "T" ? { q: strip(x.ev), id: j } : null)).filter(Boolean);
      const tx = $("#tdText"); if (tx) tx.innerHTML = textHTML(TRAP.set.text, revealed);
      const pnl = $("#tdPanel"); if (pnl) pnl.innerHTML = trapPanel();
      const mk = $("#ev" + i); if (mk && innerWidth > 960) mk.scrollIntoView({ block: "center", behavior: "smooth" });
      const b = $(`#tdPanel [data-i="${i}"][data-v="${el.dataset.v}"]`); b && b.focus();
      if (it.key) L.markSeen(it.key);
      if (Object.keys(TRAP.ans).length === TRAP.set.items.length) { const id0 = TRAP.set.id; D().trapN[id0] = n0(D().trapN[id0]) + 1; const pct = Math.round((TRAP.set.items.filter((x, j) => TRAP.ans[j] === x.a).length / TRAP.set.items.length) * 100); D().trap[TRAP.set.id] = Math.max(n0(D().trap[TRAP.set.id]), pct); record("lv", pct / 5, "trap"); }
    },
    tdShortStart: () => { const list = (T().hv || {}).shorthand || []; const qs = L.sample(list, Math.min(8, list.length)).map((q) => ({ full: q.full, short: q.short, opts: L.shuffle([q.short, ...L.sample(list.filter((x) => x.short !== q.short), 3).map((x) => x.short)]) })); SHQ = { qs, i: 0, ok: 0, sel: null }; const h = $("#tdShort"); if (h) h.innerHTML = shortQuizHTML(); },
    tdShortPick: (el) => { if (!SHQ || SHQ.sel != null) return; SHQ.sel = +el.dataset.i; const q = SHQ.qs[SHQ.i], ok = q.opts[SHQ.sel] === q.short; if (ok) { SHQ.ok++; addXP(2); } tone(ok); const h = $("#tdShort"); if (h) h.innerHTML = shortQuizHTML(); },
    tdShortNext: () => { if (!SHQ) return; SHQ.i++; SHQ.sel = null; const h = $("#tdShort"); if (h) h.innerHTML = shortQuizHTML(); if (SHQ.i >= SHQ.qs.length) save(); },
    tdHvPlay: () => {
      if (!HVD || HVD.playing || HVD.played >= HVD.dr.plays) return;
      HVD.played++; HVD.playing = true; const r = $("#tdPlayRow"); if (r) r.innerHTML = hvPlayBtn();
      speakLines(HVD.dr.transcript, () => { if (!HVD) return; HVD.playing = false; const r2 = $("#tdPlayRow"); if (r2) r2.innerHTML = hvPlayBtn(); });
    },
    tdHvStop: () => { stopLines(); if (HVD) { HVD.playing = false; const r = $("#tdPlayRow"); if (r) r.innerHTML = hvPlayBtn(); } },
    tdHvCheck: () => {
      if (!HVD) return; HVD.vals = HVD.dr.items.map((_, i) => { const e = $("#hvA" + i); return e ? e.value : ""; });
      HVD.checked = true; stopLines(); HVD.playing = false;
      HVD.dr.items.forEach((it) => L.markSeen(HVD.dr.hk(it))); D().hvN[HVD.dr.id] = n0(D().hvN[HVD.dr.id]) + 1;
      const ok = HVD.dr.items.filter((it, i) => keyMatch(HVD.vals[i], it.keys)).length, pct = Math.round((ok / HVD.dr.items.length) * 100);
      D().hv[HVD.dr.id] = Math.max(n0(D().hv[HVD.dr.id]), pct); record("hv", pct / 5, "drill"); addXP(ok * 5);
      const h = $("#tdHvItems"); if (h) h.innerHTML = hvItemsHTML(); const r = $("#tdPlayRow"); if (r) r.innerHTML = hvPlayBtn();
      L.announce(t("exam_score", { n: ok, m: HVD.dr.items.length }));
    },
    tdInsRm: (el) => { const s = ((T().sa || {}).sections || []).find((x) => x.id === el.dataset.s); if (!s) return; const txt = String(s.redemittel[+el.dataset.j] || ""); insertAt($("#saS_" + s.id), txt.replace(/…/g, " … ").replace(/\s+/g, " ").trim()); },
    tdInsNom: (el) => { const x = ((T().sa || {}).nominal || [])[+el.dataset.i]; if (!x) return; const ta = $(`textarea[data-sec="${SA ? SA.focus : "intro"}"]`) || $("textarea[data-sec]"); insertAt(ta, x.nominal); },
    tdSaGrade: () => { if (!SA) return; const secs = saSections(), g = gradeSA(secs, SA.p); const d = D(); d.drafts[SA.p.id] = { sections: secs, grade: g.points }; record("sa", g.points, "studio"); addXP(20); save(); const o = $("#tdSaOut"); if (o) { o.innerHTML = gradeHTML(g); o.scrollIntoView({ block: "start", behavior: "smooth" }); } L.announce(t("td_grade_title") + ": " + g.points + "/20"); },
    tdSaModel: () => { if (!SA) return; L.modal(`<div class="stack"><h2 style="font-size:1.2rem">⭐ ${t("td_model_answer")}</h2><p class="small muted">${t("td_model_note")}</p><div lang="de" dir="ltr" style="white-space:pre-line;max-height:55vh;overflow:auto">${esc(SA.p.model || "")}</div><div class="row" style="justify-content:flex-end"><button class="btn btn-primary" data-act="modalClose">${t("close")}</button></div></div>`); },
    tdMaMode: (el) => { D().maMode = el.dataset.v === "digital" ? "digital" : "classic"; save(); L.soft(); },
    tdBoothStart: () => { if (BOOTH && BOOTH.phase === "idle") boothPrep(); },
    tdBoothSkip: () => { if (BOOTH && BOOTH.phase === "prep") { clearInterval(BOOTH.iv); boothSpeak(); } },
    tdBoothEnd: () => boothEnd(),
    tdBoothCheck: (el) => { if (BOOTH) BOOTH.checks[+el.dataset.i] = el.checked; },
    tdGenNext: () => { if (!BOOTH) return; stopAll(); const t2 = genTask(maTasks().find((k) => k.n === BOOTH.task.n) || BOOTH.task); if (!t2) return; BOOTH = { task: t2, phase: "idle", left: 0, transcript: "", checks: {}, exam: false }; boothRender(); scrollTo(0, 0); },
    tdBoothAgain: () => { if (!BOOTH) return; MIC.reset(); BOOTH = { task: BOOTH.task, phase: "idle", left: 0, transcript: "", checks: {}, exam: false }; boothRender(); },
    tdBoothSave: () => {
      if (!BOOTH) return; const p = boothScore(BOOTH);
      if (BOOTH.exam && MK) { MK.ma.push(p); MK.maIdx++; MIC.reset(); maNext(); return; }
      D().ma[BOOTH.task.n] = p; record("ma", p, "booth " + BOOTH.task.n); addXP(15); save(); toast(t("td_saved_rating", { p })); go("#/testdaf/ma");
    },
    tdSecStart: (el) => { if (MK) beginSection(el.dataset.v); },
    tdSecSkip: () => { if (!MK) return; const order = ["lv", "hv", "sa", "ma"], next = order[order.indexOf(MK.nextSec) + 1]; if (!next) { endMock(); return; } MK.prev = MK.nextSec; MK.nextSec = next; mockRender(); },
    tdSecFinish: () => { if (!MK) return; confirmBox(t("td_finish_sec"), t("td_finish_sec_d"), t("td_finish_sec"), () => finishSection()); },
    tdPart: (el) => { if (!MK) return; stopLines(); MK.playing = false; MK.part = clamp(+el.dataset.i, 0, (MK.m[MK.sec].parts || []).length - 1); mockRender(); window.scrollTo(0, 0); },
    tdAns: (el) => { if (MK) (MK.ans[el.dataset.p] = MK.ans[el.dataset.p] || {})[+el.dataset.i] = el.value; },
    tdAnsR: (el) => { if (MK) (MK.ans[el.dataset.p] = MK.ans[el.dataset.p] || {})[+el.dataset.i] = el.value; },
    tdAnsB: (el) => { if (!MK) return; (MK.ans[el.dataset.p] = MK.ans[el.dataset.p] || {})[+el.dataset.i] = el.dataset.v; const g = el.parentElement; $$("button", g).forEach((b) => { const on = b === el; b.classList.toggle("on", on); b.setAttribute("aria-checked", on); }); },
    tdAnsT: () => { },
    tdMockPlay: () => {
      if (!MK || MK.playing) return; const p = MK.m.hv.parts[MK.part], used = MK.plays[p.id] || 0; if (used >= (n0(p.plays) || 1)) return;
      MK.plays[p.id] = used + 1; MK.playing = true; mockRender();
      speakLines(p.transcript, () => { if (!MK) return; MK.playing = false; mockRender(); });
    },
    tdReport: () => {
      if (!MK) return; const sec = MK.sec, S = MK.m[sec] || {}, p = (S.parts || [])[MK.part] || {};
      L.reportProblem({ where: MK.m.title + " · " + t("td_tile_" + sec) + (p.id ? " · " + p.id : ""), key: [MK.id, sec, p.id].filter(Boolean).join(":"), type: sec, task: p.instructions || S.task || "", text: p.title || S.title || "" });
    },
    tdMockQuit: () => confirmBox(t("td_quit"), t("td_quit_d"), t("td_quit"), () => { stopAll(); MK = null; BOOTH = null; go("#/testdaf"); }, true),
    tdMockRetake: (el) => { MK = null; go("#/testdaf/mock/" + encodeURIComponent(el.dataset.v)); },
  });

  // inputs: radio/select/text/textarea changes (the core click delegation does not cover "input"/"change")
  document.addEventListener("change", (e) => { const el = e.target; if (!el.dataset || !el.dataset.act) return; if (el.dataset.act === "tdAns" || el.dataset.act === "tdAnsR") AC[el.dataset.act](el); });
  document.addEventListener("input", (e) => {
    const el = e.target;
    if (el.dataset && el.dataset.act === "tdAnsT" && MK) (MK.ans[el.dataset.p] = MK.ans[el.dataset.p] || {})[+el.dataset.i] = el.value;
    if (el.id === "tdScratch" && MK) MK.notes = el.value;
    if (el.id === "tdSaText" && MK) { MK.sa = el.value; const w = $("#tdWc"); if (w) w.textContent = wc(el.value); }
    if (el.dataset && el.dataset.sec && SA) { updWordCount(); clearTimeout(SA_SAVE); SA_SAVE = setTimeout(() => { if (!SA) return; const d = D(); d.drafts[SA.p.id] = Object.assign({}, d.drafts[SA.p.id], { sections: saSections() }); save(); }, 800); }
  });
  document.addEventListener("focusin", (e) => { if (SA && e.target.dataset && e.target.dataset.sec) SA.focus = e.target.dataset.sec; });

  /* ------------------------------------------------------------ registration */
  L.VIEWS.testdaf = view;
  L.EXT.nav.push({ route: "testdaf", icon: "star", label: "td_nav" });
  L.EXT.focus.push((name, arg) => name === "testdaf" && /^(mock\/|cert\/)/.test(arg || ""));
  L.EXT.cleanup.push((name, arg) => {
    stopAll(); TRAP = null; HVD = null; SA = null;
    if (!(name === "testdaf" && /^mock\//.test(arg || ""))) { BOOTH = null; }
    if (name !== "testdaf" || !/^mock\//.test(arg || "")) { if (MK && MK.sec !== "intro") { /* leaving mid-exam abandons it */ } MK = null; }
  });
  L.EXT.busy = (cur) => cur === "testdaf" && !!MK;
  L.EXT.examBanner = () => `<a class="card pad row td-banner" href="#/testdaf" style="text-decoration:none;color:inherit"><span style="font-size:2rem" aria-hidden="true">🎓</span><div class="grow"><b>${t("td_title")}</b><p class="small muted">${t("td_banner_d")}</p></div>${ic("chev", "flip-x")}</a>`;
  L.EXT.practiceTiles.push({ act: "tdOpen", icon: "🎓", title: "td_title", desc: "td_banner_d", tint: "--primary-soft" });
  L.EXT.navAlias.exam = "practice";
})();
