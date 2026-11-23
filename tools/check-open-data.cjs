// Checks app/js/open-data.js (Tatoeba + Wiktionary) for entries that would make bad questions. Dev only.
// Usage: node tools/check-open-data.cjs   (exit code 1 on any failure)
const fs = require("node:fs");
const path = require("node:path");
const w = {};
new Function("window", fs.readFileSync(path.join(__dirname, "..", "app", "js", "open-data.js"), "utf8"))(w);
const { s, n, v } = w.LT_OPEN;
const LV = ["A1", "A2", "B1", "B2", "C1"];
const fail = [];
const bad = (what, x) => fail.push(what + ": " + JSON.stringify(x));
const BAD_GLOSS = /^(a|an|the) |^causative|^plural|^agent noun|^alternative|^diminutive| of [\p{L}]+$|\bsemen\b|fellatio|\//u;

const seenN = new Set();
for (const x of n) {
  const [word, art, pl, en, lv] = x;
  if (seenN.has(word)) bad("duplicate noun", x); seenN.add(word);
  if (!/^\p{Lu}[\p{L}-]*$/u.test(word)) bad("noun not capitalised", x);
  if (!["der", "die", "das"].includes(art)) bad("noun article", x);
  if (pl && !/^\p{Lu}[\p{L}-]*$/u.test(pl)) bad("noun plural", x);
  if (!en || en.length > 32 || BAD_GLOSS.test(en)) bad("noun gloss", x);
  if (!LV.includes(lv)) bad("noun level", x);
}
const seenV = new Set();
for (const x of v) {
  const [inf, s3, pt, pp, aux, en, lv] = x;
  if (seenV.has(inf)) bad("duplicate verb", x); seenV.add(inf);
  if (!/^\p{Ll}+en$/u.test(inf)) bad("verb infinitive", x);
  for (const f of [s3, pt, pp]) if (!/^\p{Ll}+( \p{Ll}+)?$/u.test(f)) bad("verb form", x);
  // a separable verb keeps its particle in both finite forms, and the participle contains it
  const part = s3.includes(" ") ? s3.split(" ")[1] : null;
  if (part && (!pt.endsWith(" " + part) || !pp.startsWith(part) || !inf.startsWith(part))) bad("separable verb forms", x);
  if (!part && pt.includes(" ")) bad("verb past has a particle but present has none", x);
  if (!["haben", "sein", "both"].includes(aux)) bad("verb aux", x);
  if (!en || en.length > 40 || BAD_GLOSS.test(en)) bad("verb gloss", x);
  if (!LV.includes(lv)) bad("verb level", x);
}
// the verb "past tense" question must have one right answer: the regular-looking distractor may not be another real form
for (const x of v) {
  const [inf, s3, pt, pp] = x, stem = inf.replace(/e?n$/, "");
  const opts = [...new Set([pt, stem + "te", s3, pp, stem + "ete"])].slice(0, 4);
  if (opts.length < 3) bad("verb past question has too few options", x);
  if (opts.filter((o) => o === pt).length !== 1) bad("verb past question answer", x);
}
for (const x of s) {
  const [lv, de, en] = x;
  if (!LV.includes(lv) || !de || !en) bad("sentence", x);
}
const per = (arr, i) => LV.map((l) => l + ":" + arr.filter((x) => x[i] === l).length).join(" ");
console.log("nouns", n.length, per(n, 4), "| with plural", n.filter((x) => x[2] && x[2] !== x[0]).length);
console.log("verbs", v.length, per(v, 6), "| separable", v.filter((x) => x[1].includes(" ")).length);
console.log("sentences", s.length, per(s, 0));
if (fail.length) { console.log(fail.slice(0, 40).join("\n")); console.log(fail.length + " failure(s)"); process.exit(1); }
console.log("all checks passed");
