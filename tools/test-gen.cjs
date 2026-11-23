// Grammar generator tests (dev only). Usage: node tools/test-gen.cjs
//  1. known-answer cases (article, endings, relative pronouns, verb forms, helpers)
//  2. 2 000 drills per generator at its lowest and highest level: validity invariants
//  3. writes tools/out/grammar-sample.md (100 random drills) for native-speaker review
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const dir = path.resolve(__dirname, "..", "app", "js");
const win = {};
const ctx = vm.createContext({ window: win, Math });
for (const f of ["gen-data.js", "gen-grammar.js"]) vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), ctx, { filename: f });
const G = win.LT_GEN;

// deterministic random numbers (mulberry32)
function rngFrom(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

let failures = 0, checks = 0;
const check = (cond, msg) => { checks++; if (!cond) { failures++; if (failures <= 60) console.log("  FAIL " + msg); } };

// ---- 1. known answers
const known = [
  ["article m dat def", G.article("m", "dat", true), "dem"], ["article n acc def", G.article("n", "acc", true), "das"],
  ["article f gen def", G.article("f", "gen", true), "der"], ["article f acc def", G.article("f", "acc", true), "die"],
  ["article pl dat def", G.article("pl", "dat", true), "den"], ["article pl gen def", G.article("pl", "gen", true), "der"],
  ["article m acc ind", G.article("m", "acc", false), "einen"], ["article f dat ind", G.article("f", "dat", false), "einer"],
  ["article n nom ind", G.article("n", "nom", false), "ein"], ["article n gen ind", G.article("n", "gen", false), "eines"],
  ["article m gen def", G.article("m", "gen", true), "des"], ["article f nom def", G.article("f", "nom", true), "die"],
  ["article m nom ind", G.article("m", "nom", false), "ein"], ["article n dat ind", G.article("n", "dat", false), "einem"],
  ["article m acc def", G.article("m", "acc", true), "den"], ["article n dat def", G.article("n", "dat", true), "dem"],
  ["ending def nom m", G.adjEnding("def", "nom", "m"), "e"], ["ending def acc m", G.adjEnding("def", "acc", "m"), "en"],
  ["ending def acc f", G.adjEnding("def", "acc", "f"), "e"], ["ending def dat n", G.adjEnding("def", "dat", "n"), "en"],
  ["ending def gen pl", G.adjEnding("def", "gen", "pl"), "en"], ["ending ind nom m", G.adjEnding("ind", "nom", "m"), "er"],
  ["ending ind nom n", G.adjEnding("ind", "nom", "n"), "es"], ["ending ind acc n", G.adjEnding("ind", "acc", "n"), "es"],
  ["ending ind dat f", G.adjEnding("ind", "dat", "f"), "en"], ["ending ind gen f", G.adjEnding("ind", "gen", "f"), "en"],
  ["ending none gen m", G.adjEnding("none", "gen", "m"), "en"], ["ending none dat f", G.adjEnding("none", "dat", "f"), "er"],
  ["ending none nom pl", G.adjEnding("none", "nom", "pl"), "e"], ["ending none dat pl", G.adjEnding("none", "dat", "pl"), "en"],
  ["ending none gen pl", G.adjEnding("none", "gen", "pl"), "er"], ["ending none nom m", G.adjEnding("none", "nom", "m"), "er"],
  ["ending none acc n", G.adjEnding("none", "acc", "n"), "es"], ["ending none dat m", G.adjEnding("none", "dat", "m"), "em"],
  ["relative m acc", G.relForm("m", "acc"), "den"], ["relative m dat", G.relForm("m", "dat"), "dem"],
  ["relative f dat", G.relForm("f", "dat"), "der"], ["relative n gen", G.relForm("n", "gen"), "dessen"],
  ["relative pl dat", G.relForm("pl", "dat"), "denen"], ["relative f gen", G.relForm("f", "gen"), "deren"],
  ["verb sein er", G.verbForm("sein", 2), "ist"], ["verb essen du", G.verbForm("essen", 1), "isst"],
  ["verb sehen du", G.verbForm("sehen", 1), "siehst"], ["verb arbeiten ihr", G.verbForm("arbeiten", 4), "arbeitet"],
  ["verb können wir", G.verbForm("können", 3), "können"], ["verb waschen du", G.verbForm("waschen", 1), "wäschst"],
  ["helper gehen ich", G.helper("gehen", 0), "bin"], ["helper essen er", G.helper("essen", 2), "hat"],
  ["helper sein wir", G.helper("sein", 3), "sind"],
];
for (const [name, got, want] of known) check(got === want, `known answer ${name}: got ${got}, want ${want}`);
console.log(`known answers: ${known.length} cases`);

// ---- 2. invariants, 2 000 drills per generator
const BAD = /\{|\}|undefined|null|NaN/;
const report = [];
for (const name of Object.keys(G.GENERATORS)) {
  const { min } = G.GENERATORS[name];
  const levels = unique([min, "C1"]);
  for (const lv of levels) {
    const rng = rngFrom(1000 + name.length * 7 + G.ORDER.indexOf(lv));
    let made = 0, misses = 0; const sentences = new Set();
    for (let k = 0; k < 2000; k++) {
      const d = G.generate(name, lv, rng);
      if (!d) { misses++; continue; }
      made++; sentences.add(d.sentence + "|" + d.correct);
      check(d.options.length === 4, `${name}/${lv}: ${d.options.length} options`);
      check(new Set(d.options).size === 4, `${name}/${lv}: duplicate options ${d.options.join("/")}`);
      check(d.options.every((o) => typeof o === "string" && o.trim().length > 0), `${name}/${lv}: empty option`);
      check(d.options.includes(d.correct), `${name}/${lv}: correct not among options`);
      check(d.sentence.split("___").length === 2, `${name}/${lv}: gap count in "${d.sentence}"`);
      check(!BAD.test(d.sentence) && !BAD.test(d.explanation) && !BAD.test(d.options.join(" ")), `${name}/${lv}: placeholder left in "${d.sentence}"`);
      check(!/ {2,}/.test(d.sentence), `${name}/${lv}: double space in "${d.sentence}"`);
      check(d.explanation && d.explanation.length > 3, `${name}/${lv}: empty explanation`);
      check(/^gen:/.test(d.key), `${name}/${lv}: bad key`);
    }
    report.push(`${name.padEnd(9)} ${lv}: ${made}/2000 valid, ${misses} failed attempts, ${sentences.size} distinct sentence+answer pairs`);
  }
}
console.log(report.join("\n"));

// ---- 3. sample for native-speaker review
const rng = rngFrom(20260101);
const rows = [];
for (let k = 0; rows.length < 100 && k < 5000; k++) {
  const d = G.next(pick(rng, ["A1", "A2", "B1", "B2", "C1"]), rng);
  if (d) rows.push(d);
}
const md = ["# Grammar generator sample (for native-speaker review)", "",
  "Check each line: is the sentence natural German, and is the marked answer the only correct one?", ""];
rows.forEach((d, i) => {
  md.push(`## ${i + 1}. ${d.level} · ${d.title} (${d.gen})`, "", `${d.sentence}`, "",
    `Options: ${d.options.map((o) => (o === d.correct ? `**${o}**` : o)).join(" · ")}`, "",
    `Note: ${d.explanation}`, "", "- [ ] correct  - [ ] natural German  - [ ] fix: ", "");
});
const outDir = path.resolve(__dirname, "out");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "grammar-sample.md"), md.join("\n"), "utf8");
console.log(`sample: ${rows.length} drills written to ${path.join(outDir, "grammar-sample.md")}`);

console.log(`\n${checks} checks, ${failures} failure(s)`);
process.exit(failures ? 1 : 0);

function unique(a) { return Array.from(new Set(a)); }
function pick(r, a) { return a[Math.floor(r() * a.length)]; }
