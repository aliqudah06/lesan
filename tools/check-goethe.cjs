// Goethe practice checks (dev only). Usage: node tools/check-goethe.cjs
// 1. Structure: parts, item counts, minutes, plays and word targets match the official model papers
//    (verified on bfu.goethe.de B1/B2/C1 accessible model tests, 2026-11-23).
// 2. Answer keys: every answer exists, matching letters are used at most once, the declared number of distractors is left over.
// 3. Level profile of every German text (sentence length, nominalisations, subordinate clauses, rare-word share by Tatoeba
//    frequency) compared with a band per level; outliers are flagged so the text can be simplified or enriched.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ctx = { window: {} }; vm.createContext(ctx);
for (const f of fs.readdirSync(path.join(__dirname, "..", "app", "js")).filter((x) => /^goethe-(b1|b2|c1)(-\d+)?\.js$/.test(x)).sort()) vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "app", "js", f), "utf8"), ctx);
const SETS = ctx.window.LT_GOETHE.sets;

// official structure: items per Teil, minutes per module, plays per Hören-Teil, writing word targets, speaking parts
const SPEC = {
  B1: { lesen: { min: 65, items: [6, 6, 7, 7, 4] }, hoeren: { min: 40, items: [10, 5, 7, 8], plays: [2, 1, 1, 2] },
    schreiben: { min: 60, words: [80, 80, 40] }, sprechen: { parts: 3 } },
  B2: { lesen: { min: 65, items: [9, 6, 6, 6, 3] }, hoeren: { min: 40, items: [10, 6, 6, 5], plays: [1, 2, 1, 2] },
    schreiben: { min: 75, words: [150, 100] }, sprechen: { parts: 2 } },
  C1: { lesen: { min: 65, items: [8, 6, 8, 7] }, hoeren: { min: 40, items: [6, 9, 8, 7], plays: [1, 2, 1, 2] },
    schreiben: { min: 75, words: [230, 120] }, sprechen: { parts: 2 } },
};
// unused options expected in list-matching parts: [level, module, teil] -> count
const UNUSED = { "B1:lesen:3": 4 /* 10 ads, 7 situations, one of them 0 */, "B2:lesen:2": 2, "B2:lesen:4": 1, "B2:lesen:5": 3, "C1:lesen:3": 2 };

// level bands for reading/listening texts
const BAND = {
  lesen: {
    B1: { sl: [7, 15], nom: [0, 4.5], sub: [0, 0.45], rare: [0, 0.1] },
    B2: { sl: [11, 20], nom: [2, 7.5], sub: [0.2, 0.7], rare: [0.04, 0.14] },
    C1: { sl: [14, 27], nom: [4, 12], sub: [0.3, 1.0], rare: [0.08, 0.22] } },
  // spoken texts: shorter sentences and fewer nominalisations at every level
  hoeren: {
    B1: { sl: [5, 13], nom: [0, 4], sub: [0, 0.4], rare: [0, 0.1] },
    B2: { sl: [8, 16], nom: [0.5, 6], sub: [0.15, 0.6], rare: [0.03, 0.13] },
    C1: { sl: [10, 22], nom: [2, 10], sub: [0.25, 0.9], rare: [0.06, 0.2] } },
};

// Tatoeba word ranks (the raw corpus stays in tools/data; skip the rare-word metric if it is missing)
let RANK = null;
try {
  const freq = new Map();
  for (const line of fs.readFileSync(path.join(__dirname, "data", "deu_sentences.tsv"), "utf8").split("\n")) {
    const s = line.split("\t")[2]; if (!s) continue;
    for (const w of s.toLowerCase().match(/\p{L}+/gu) || []) freq.set(w, (freq.get(w) || 0) + 1);
  }
  RANK = new Map([...freq.entries()].sort((a, b) => b[1] - a[1]).map(([w], i) => [w, i + 1]));
} catch (e) { console.log("(tools/data/deu_sentences.tsv missing – rare-word share skipped)"); }

// a compound counts as rare only if no tail of it (>= 4 letters) is a common word: Gemeinschaftsraum -> raum
function isRare(w) {
  const lw = w.toLowerCase(); if ((RANK.get(lw) || 1e9) <= 8000) return false;
  for (let i = 1; i <= lw.length - 4; i++) { const tail = lw.slice(i); if ((RANK.get(tail) || 1e9) <= 8000) return false; }
  return true;
}
function profile(text) {
  const clean = String(text).replace(/___\d+___/g, "").replace(/\b(Moderator(in)?|Herr \w+|Frau \w+|Mia|Lukas|Ott|Haas|Berger|Demir|Sprecherin|Mann|Frau):/g, "");
  const sents = clean.split(/(?<=[.!?…])\s+/).map((s) => s.trim()).filter((s) => /\p{L}/u.test(s));
  const words = clean.match(/\p{L}+(?:-\p{L}+)*/gu) || [];
  const n = words.length || 1;
  const nom = words.filter((w) => /^\p{Lu}/u.test(w) && /(ung|heit|keit|ion|ität|ismus|schaft)(en)?$/.test(w)).length / n * 100;
  const sub = (clean.match(/,\s*(dass|weil|obwohl|wenn|als|ob|da|während|nachdem|bevor|damit|sodass|indem|wobei|wodurch|der|die|das|den|dem|deren|dessen|denen|wie|was|wo)\b/g) || []).length / Math.max(1, sents.length);
  let rare = null;
  if (RANK) rare = words.filter(isRare).length / n;
  return { words: n, sl: n / Math.max(1, sents.length), nom, sub, rare };
}

let fails = 0, warns = 0;
const fail = (m) => { fails++; console.log("  FAIL " + m); };
const warn = (m) => { warns++; console.log("  WARN " + m); };
const fmt = (x, d = 1) => (x == null ? "–" : x.toFixed(d));

for (const LV of ["B1", "B2", "C1"]) for (const S of (SETS[LV] || []).slice().sort((a, b) => a.no - b.no)) {
  const lv = LV, P = SPEC[lv], setTag = lv + " Satz " + S.no; console.log(`\n== ${setTag}`);
  for (const mod of ["lesen", "hoeren"]) {
    const M = S[mod], sp = P[mod];
    if (M.min !== sp.min) fail(`${lv} ${mod}: ${M.min} min, official ${sp.min}`);
    if (M.teile.length !== sp.items.length) fail(`${lv} ${mod}: ${M.teile.length} Teile, official ${sp.items.length}`);
    M.teile.forEach((teil, i) => {
      const raw = [].concat(teil.items || [], ...(teil.blocks || []).map((b) => b.items || []));
      const tag = `${setTag} ${mod} Teil ${teil.n}`;
      if (raw.length !== sp.items[i]) fail(`${tag}: ${raw.length} items, official ${sp.items[i]}`);
      if (sp.plays && teil.plays !== sp.plays[i]) fail(`${tag}: played ${teil.plays}×, official ${sp.plays[i]}×`);
      // answer keys
      const keys = teil.list ? teil.list.map((x) => x[0]) : null, used = new Map();
      raw.forEach((it, j) => {
        if (Array.isArray(it[1])) { if (!(it[2] >= 0 && it[2] < it[1].length)) fail(`${tag} item ${j + 1}: answer out of range`); if (new Set(it[1]).size !== it[1].length) fail(`${tag} item ${j + 1}: duplicate options`); }
        else if (typeof it[1] === "string") { if (it[1] !== "0" && !keys.includes(it[1])) fail(`${tag} item ${j + 1}: letter ${it[1]} not in list`); if (it[1] !== "0") used.set(it[1], (used.get(it[1]) || 0) + 1); }
        else if (!(it[1] >= 0 && it[1] < (teil.opts || []).length)) fail(`${tag} item ${j + 1}: answer out of range`);
      });
      if (keys) {
        [...used].filter(([, c]) => c > 1).forEach(([k]) => fail(`${tag}: letter ${k} used more than once`));
        const unused = keys.filter((k) => !used.has(k)).length, want = teil.unused != null ? teil.unused : S.no === 1 ? UNUSED[`${lv}:${mod}:${teil.n}`] : undefined;
        if (want != null && unused !== want) fail(`${tag}: ${unused} unused options, expected ${want}`);
      }
      // answer distribution for shared-option parts (avoid all-same keys)
      if (teil.opts && raw.length >= 5) { const c = {}; raw.forEach((it) => { c[it[1]] = (c[it[1]] || 0) + 1; }); const max = Math.max(...Object.values(c)); if (max / raw.length > 0.75) warn(`${tag}: ${max}/${raw.length} answers are the same option`); }
      // level profile of the texts in this Teil
      const text = [].concat((teil.blocks || []).map((b) => b.text || ""), raw.map((it) => (typeof it[1] === "string" || teil.opts) && String(it[0]).length > 80 ? it[0] : "")).join(" ");
      if (teil.genre === "Regelwerk") console.log(`  ${tag}: regulation text – dense legal register is the genre, not banded`);
      else if (text.trim().split(/\s+/).length >= 60) {
        const p = profile(text), B = BAND[mod][lv], out = [];
        if (p.sl < B.sl[0] || p.sl > B.sl[1]) out.push(`sentence length ${fmt(p.sl)} (band ${B.sl.join("–")})`);
        if (p.nom < B.nom[0] || p.nom > B.nom[1]) out.push(`nominalisations ${fmt(p.nom)}/100 (band ${B.nom.join("–")})`);
        if (p.sub < B.sub[0] || p.sub > B.sub[1]) out.push(`subclauses/sentence ${fmt(p.sub, 2)} (band ${B.sub.join("–")})`);
        if (p.rare != null && (p.rare < B.rare[0] || p.rare > B.rare[1])) out.push(`rare words ${fmt(p.rare * 100)}% (band ${B.rare.map((x) => x * 100).join("–")}%)`);
        console.log(`  ${tag}: ${p.words} words · ⌀ sentence ${fmt(p.sl)} · nominal ${fmt(p.nom)}/100 · subclauses ${fmt(p.sub, 2)} · rare ${p.rare == null ? "–" : fmt(p.rare * 100) + "%"}${out.length ? "  ⚠ " : "  ✓"}`);
        out.forEach((o) => warn(`${tag}: ${o}`));
      }
    });
  }
  const W = S.schreiben, SW = P.schreiben;
  if (W.min !== SW.min) fail(`${lv} schreiben: ${W.min} min, official ${SW.min}`);
  if (W.aufgaben.map((a) => a.words).join() !== SW.words.join()) fail(`${lv} schreiben: word targets ${W.aufgaben.map((a) => a.words)} vs official ${SW.words}`);
  if (S.sprechen.aufgaben.length !== P.sprechen.parts) fail(`${lv} sprechen: ${S.sprechen.aufgaben.length} parts, official ${P.sprechen.parts}`);
}
console.log(`\n${fails} failure(s), ${warns} level warning(s)`);
process.exit(fails ? 1 : 0);
