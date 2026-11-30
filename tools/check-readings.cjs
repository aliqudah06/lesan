/* Checks js/readings-plus.js (extra reading texts A1–B1). Exit 1 on any problem. */
const fs = require("fs"), vm = require("vm"), path = require("path");
const w = {}; w.window = w; vm.createContext(w);
for (const f of ["content", "extra", "content-plus", "readings-plus"]) vm.runInContext(fs.readFileSync(path.join(__dirname, "../app/js/" + f + ".js"), "utf8"), w);
const X = w.LT_EXTRA, bad = [], AR = /[؀-ۿ]/;
const BAND = { A1: [70, 180], A2: [130, 230], B1: [170, 290] }, LEX = { A1: [300, 520], A2: [520, 740], B1: [740, 900] };
const SK = Object.keys(X.skills), norm = (s) => s.toLowerCase();
const mine = X.passages.filter((p) => p.id.startsWith("r1_")), ids = new Set();
const count = {};
for (const p of mine) {
  const at = p.id; count[p.level] = (count[p.level] || 0) + 1;
  if (ids.has(at)) bad.push("duplicate " + at); ids.add(at);
  const text = p.paragraphs.join(" "), n = p.wordCount, [lo, hi] = BAND[p.level] || [0, 0];
  if (n < lo || n > hi) bad.push(`${at}: ${n} words (${lo}–${hi})`);
  const [a, b] = LEX[p.level]; if (!(p.lexile >= a && p.lexile < b)) bad.push(at + ": lexile " + p.lexile);
  p.paragraphs.forEach((s, i) => { if (!/[.!?“]$/.test(s)) bad.push(`${at} ¶${i + 1}: no final punctuation`); });
  if (p.questions.length < 4 || p.questions.length > 6) bad.push(at + ": " + p.questions.length + " questions");
  const vk = Object.keys(p.vocab); if (vk.length < 5) bad.push(at + ": few vocabulary entries");
  vk.forEach((k) => { const v = p.vocab[k]; if (!norm(text).includes(norm(k))) bad.push(`${at}: vocab "${k}" not in the text`); if (!v.en || !AR.test(v.ar || "") || !v.ex || !v.pos) bad.push(`${at}: vocab "${k}" incomplete`); else if (!norm(v.ex).includes(norm(k).slice(0, Math.max(3, norm(k).length - 3)))) bad.push(`${at}: vocab example lacks "${k}"`); });
  p.questions.forEach((q, i) => {
    const t = `${at} q${i + 1}`;
    if (!SK.includes(q.skill)) bad.push(t + ": skill " + q.skill);
    if (!q.stem.endsWith("?") || !q.stemEn || !AR.test(q.stemAr || "")) bad.push(t + ": stem");
    if (q.options.length !== 4 || new Set(q.options).size !== 4) bad.push(t + ": options");
    if (!q.evidence || q.distractors.length !== 3 || q.distractors.some((d) => !d)) bad.push(t + ": evidence/distractors");
  });
  if (!p.questions.some((q) => q.skill === "Hauptgedanke" || q.skill === "Textstruktur & Ton")) bad.push(at + ": no main-idea or structure question");
}
console.log("new texts", mine.length, JSON.stringify(count));
bad.forEach((b) => console.log("  ✗ " + b));
process.exit(bad.length ? 1 : 0);
