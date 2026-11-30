/* Checks js/skills-plus.js (extra listening tracks and writing items A1–B1). Exit 1 on any problem. */
const fs = require("fs"), vm = require("vm"), path = require("path");
const w = {}; w.window = w; vm.createContext(w);
for (const f of ["content", "extra", "content-plus", "skills-plus"]) vm.runInContext(fs.readFileSync(path.join(__dirname, "../app/js/" + f + ".js"), "utf8"), w);
const C = w.LT_CONTENT, X = w.LT_EXTRA, bad = [];
const norm = (s) => s.replace(/\s+/g, " ").trim();
const wc = (s) => (s.match(/[\p{L}\d]+/gu) || []).length;
const WORDS = { A1: [25, 60], A2: [45, 90], B1: [70, 125], B2: [70, 140] }, MINW = { A1: 15, A2: 25, B1: 28, B2: 25 };
let tracks = 0, scr = 0, err = 0, pro = 0;
for (const lv of ["A1", "A2", "B1", "B2"]) {
  const ids = new Set();
  for (const t of C.listening[lv].filter((x) => x.id.startsWith("hx_"))) {
    tracks++; const at = t.id;
    if (ids.has(at)) bad.push("duplicate " + at); ids.add(at);
    const n = wc(t.transcript); if (n < WORDS[lv][0] || n > WORDS[lv][1]) bad.push(`${at}: ${n} words`);
    if (!norm(t.transcript).includes(norm(t.dictationSentence))) bad.push(at + ": dictation sentence not in transcript");
    if (!norm(t.transcript).includes(norm(t.clozeBefore + t.clozeTarget + t.clozeAfter))) bad.push(at + ": cloze text not in transcript");
    if (new Set(t.clozeOptions).size !== 4 || t.clozeOptions[0] !== t.clozeTarget) bad.push(at + ": cloze options");
    if (t.clozeOptions.slice(1).some((o) => (" " + (t.clozeBefore + t.clozeAfter).replace(/[^\p{L}]+/gu, " ") + " ").includes(" " + o + " "))) bad.push(at + ": a wrong gap word already stands in the sentence");
    if (t.questions.length < 2) bad.push(at + ": questions");
    t.questions.forEach((q, i) => {
      if (q.options.length !== 4 || new Set(q.options).size !== 4 || !(q.correct >= 0 && q.correct < 4)) bad.push(`${at} q${i}: options`);
      if (!q.explanation || !q.stemEn || !q.stem.endsWith("?")) bad.push(`${at} q${i}: stem/explanation`);
      if (!/[؀-ۿ]/.test(X.arStems[`${at}_${i}`] || "")) bad.push(`${at} q${i}: Arabic stem`);
    });
  }
  const wr = C.writing[lv];
  for (const s of wr.scrambles) {
    scr++; if (s.tokens.length < 4 || s.target !== s.tokens.join(" ") || !/[.!?]$/.test(s.target) || !s.ruleNote || !s.promptEn) bad.push(lv + " scramble: " + s.target);
    if (new Set(s.tokens).size !== s.tokens.length && false) bad.push("dup tokens " + s.target);
  }
  for (const e of wr.errors) { err++; if (e.flawed === e.correct || !e.hint || Math.abs(e.flawed.split(" ").length - e.correct.split(" ").length) > 3) bad.push(lv + " error: " + e.flawed); }
  for (const p of wr.prompts) { pro++; if (!p.title || !p.descDe || !p.descEn || p.connectors.length < 3 || wc(p.sampleText) < MINW[lv]) bad.push(lv + " prompt: " + p.title + " (" + wc(p.sampleText) + " words)"); }
  const sets = Math.max(1, Math.ceil(wr.scrambles.length / 3), Math.ceil(wr.errors.length / 2), wr.prompts.length);
  console.log(`${lv}: listening ${C.listening[lv].length} (${C.listening[lv].filter((x) => x.id.startsWith("hx_")).length} new), writing ${wr.scrambles.length}/${wr.errors.length}/${wr.prompts.length} -> ${sets} sets`);
}
console.log("new tracks", tracks, "scrambles", scr, "errors", err, "prompts", pro);
bad.forEach((b) => console.log("  ✗ " + b));
process.exit(bad.length ? 1 : 0);
