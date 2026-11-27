/* Checks js/vocab-themes.js: row shape, articles, plurals, Arabic glosses, examples, duplicates. Exit 1 on any problem. */
const fs = require("fs"), vm = require("vm"), path = require("path");
const w = {}; w.window = w; vm.createContext(w);
vm.runInContext(fs.readFileSync(path.join(__dirname, "../app/js/vocab-themes.js"), "utf8"), w);
const bad = [], seen = new Map(), ids = new Set(); let n = 0;
const stemOf = (x) => x.toLowerCase().replace(/(en|e|n|s)$/, "").slice(0, Math.max(3, Math.min(5, x.length - 2)));
for (const th of w.LT_THEMES) {
  if (ids.has(th.id)) bad.push("duplicate theme id " + th.id); ids.add(th.id);
  if (!/^(A1|A2|B1|B2|C1)$/.test(th.lv) || !th.title.en || !th.title.ar || !th.title.de) bad.push("theme header " + th.id);
  for (const r of th.words) {
    n++;
    const [d, pl, en, ar, ex] = r, where = th.id + ": " + d;
    if (r.length !== 5 || [d, en, ar, ex].some((x) => typeof x !== "string" || !x.trim())) { bad.push("shape " + where); continue; }
    const m = /^(der|die|das) ([A-ZÄÖÜ][\wäöüßÄÖÜ-]*)$/.exec(d);
    if (/^(der|die|das) /.test(d) && !m) bad.push("noun form " + where);
    if (!m && /^[A-ZÄÖÜ]/.test(d)) bad.push("noun without article " + where);
    if (!m && pl) bad.push("plural on non-noun " + where);
    if (pl === "pl" && m && m[1] !== "die") bad.push("plural-only noun must use die " + where);
    if (m && pl && pl !== "pl" && !/^[A-ZÄÖÜ]/.test(pl)) bad.push("plural form " + where);
    if (!/[؀-ۿ]/.test(ar)) bad.push("Arabic gloss " + where);
    if (!/[.!?]$/.test(ex) || !/^[A-ZÄÖÜ„]/.test(ex)) bad.push("example punctuation " + where);
    const word = m ? m[2] : d;
    if (![word, pl].filter((x) => x && x !== "pl").some((x) => ex.toLowerCase().includes(stemOf(x.split("-")[0])))) bad.push("example lacks word? " + where + " | " + ex);
    const k = th.lv + "|" + word;
    if (seen.has(k)) bad.push("duplicate in level " + where + " (also " + seen.get(k) + ")"); seen.set(k, th.id);
  }
}
console.log("themes", w.LT_THEMES.length, "words", n);
bad.forEach((b) => console.log("  ✗ " + b));
process.exit(bad.length ? 1 : 0);
