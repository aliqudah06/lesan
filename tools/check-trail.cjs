/* Checks js/trail-data.js: every theme has a text at A1, A2 and B1; text length and lexile fit the level;
   4 reading questions with 3 distinct options; one true and one false listening statement;
   a fix item that really differs; an order sentence; a writing task; at least two sentences to speak.
   Exit 1 on any problem. */
const fs = require("fs"), vm = require("vm"), path = require("path");
const w = {}; w.window = w; vm.createContext(w);
for (const f of ["trail-data", "trail-data-2"]) vm.runInContext(fs.readFileSync(path.join(__dirname, "../app/js/" + f + ".js"), "utf8"), w);
const D = w.LT_TRAIL, bad = [];
const SKILLS = ["Hauptgedanke", "Detailverständnis", "Schlussfolgerung", "Wortschatz im Kontext", "Textstruktur & Ton"];
const WORDS = { A1: [38, 70], A2: [70, 110], B1: [80, 140], B2: [105, 175] }, LEX = { A1: [300, 520], A2: [520, 740], B1: [740, 900], B2: [900, 1100] };
const wc = (s) => (s.match(/[\p{L}\d]+/gu) || []).length;
const sentences = (paras) => paras.join(" ").match(/[^.!?]+[.!?]/g).map((x) => x.trim());
const ids = new Set(), themeIds = new Set(D.themes.map((t) => t.id));
D.themes.forEach((t) => { if (!t.icon || !t.title.en || !t.title.ar || !t.title.de || !/[؀-ۿ]/.test(t.title.ar)) bad.push("theme " + t.id); });
D.themes.forEach((t) => ["A1", "A2", "B1", "B2"].forEach((lv) => { if (!D.texts.some((x) => x.theme === t.id && x.lv === lv)) bad.push("missing " + t.id + " " + lv); if (lv !== "B2" && D.texts.filter((x) => x.theme === t.id && x.lv === lv).length < 2) bad.push("needs a second text: " + t.id + " " + lv); }));
for (const x of D.texts) {
  const at = x.id;
  if (ids.has(at)) bad.push("duplicate id " + at); ids.add(at);
  if (!themeIds.has(x.theme)) bad.push("unknown theme " + at);
  const n = wc(x.paras.join(" ")), [lo, hi] = WORDS[x.lv] || [0, 0];
  if (n < lo || n > hi) bad.push(at + ": " + n + " words, expected " + lo + "–" + hi);
  const [a, b] = LEX[x.lv] || [0, 0]; if (!(x.lex >= a && x.lex < b)) bad.push(at + ": lexile " + x.lex);
  if (!/^[A-ZÄÖÜ]/.test(x.title)) bad.push(at + ": title");
  x.paras.forEach((p) => { if (!/[.!?“]$/.test(p)) bad.push(at + ": paragraph without final punctuation"); });
  if (x.rq.length !== 4) bad.push(at + ": needs 4 reading questions");
  x.rq.forEach(([q, opts, skill, why], i) => {
    if (!/\?$/.test(q)) bad.push(at + " rq" + i + ": question mark");
    if (opts.length !== 3 || new Set(opts).size !== 3) bad.push(at + " rq" + i + ": 3 distinct options");
    if (!SKILLS.includes(skill)) bad.push(at + " rq" + i + ": skill " + skill);
    if (!why) bad.push(at + " rq" + i + ": why");
  });
  if (!x.rq.some((r) => r[2] === "Hauptgedanke")) bad.push(at + ": no main-idea question");
  if (x.lq.length !== 2 || x.lq.filter((l) => l[1] === true).length !== 1 || x.lq.filter((l) => l[1] === false).length !== 1) bad.push(at + ": listening needs one true and one false");
  x.lq.forEach(([s, v, why]) => { if (!/[.!?]$/.test(s) || !why) bad.push(at + ": listening statement"); });
  const [flawed, fixed, hint] = x.fix;
  if (!flawed || !fixed || flawed === fixed || !hint) bad.push(at + ": fix");
  if (Math.abs(flawed.split(/\s+/).length - fixed.split(/\s+/).length) > 3) bad.push(at + ": fix differs too much");
  if (x.order.split(/\s+/).length < 4 || /[.!?]$/.test(x.order)) bad.push(at + ": order sentence");
  const [wt, wd, conn, sample] = x.wr;
  if (!wt || !wd || !conn.length || wc(sample) < 12) bad.push(at + ": write task");
  const ss = sentences(x.paras).filter((s) => wc(s) >= 4 && wc(s) <= 14);
  if (ss.length < 3) bad.push(at + ": only " + ss.length + " sentences to speak/dictate");
}
console.log("themes", D.themes.length, "texts", D.texts.length);
bad.forEach((b) => console.log("  ✗ " + b));
process.exit(bad.length ? 1 : 0);
