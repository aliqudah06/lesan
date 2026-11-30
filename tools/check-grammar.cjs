/* Checks js/grammar-topics.js + js/grammar-topics-2.js: every topic has 10 drills (B2: 8+), one blank per sentence, 3 distinct options with the
   right one first, a reason, no repeated sentence in a topic, a one-to-four-word right answer (the checkpoint tests ask for it typed),
   and trilingual explanations. Exit 1 on any problem. */
const fs = require("fs"), vm = require("vm"), path = require("path");
const w = {}; w.window = w; vm.createContext(w);
for (const f of ["grammar-topics", "grammar-topics-2"]) vm.runInContext(fs.readFileSync(path.join(__dirname, "../app/js/" + f + ".js"), "utf8"), w);
const G = w.LT_GTOPICS, bad = [], ids = new Set(), AR = /[؀-ۿ]/;
const count = {};
for (const g of G) {
  count[g.lv] = (count[g.lv] || 0) + 1;
  if (ids.has(g.id)) bad.push("duplicate topic " + g.id); ids.add(g.id);
  if (!["A1", "A2", "B1", "B2"].includes(g.lv) || !g.title) bad.push(g.id + ": header");
  if (!g.text.en || !g.text.de || !AR.test(g.text.ar || "")) bad.push(g.id + ": explanation in en/ar/de");
  if (!g.ex || g.ex.length < 2) bad.push(g.id + ": examples");
  const need = g.lv === "B2" ? 8 : 10;
  if (g.drills.length < need) bad.push(`${g.id}: ${g.drills.length} drills, need ${need}`);
  const seen = new Set();
  g.drills.forEach((d, i) => {
    const at = `${g.id} #${i + 1}`, [s, opts, right, why, alts] = d;
    if (alts !== undefined && (!Array.isArray(alts) || alts.some((x) => typeof x !== "string" || !x.trim() || opts.includes(x)))) bad.push(at + ": alternative answers must be a list of new words");
    if ((s.match(/_{3}/g) || []).length !== 1) bad.push(at + ": needs exactly one blank");
    if (!Array.isArray(opts) || opts.length !== 3 || new Set(opts).size !== 3) bad.push(at + ": 3 distinct options");
    if (right !== 0) bad.push(at + ": the right option must be first");
    if (!why) bad.push(at + ": reason");
    if (seen.has(s)) bad.push(at + ": repeated sentence"); seen.add(s);
    const a = opts[right] || ""; if (!/^[\p{L}][\p{L}' -]{0,24}$/u.test(a) || a.split(" ").length > 4) bad.push(at + ": right answer not a short word group: " + a);
    if (/___\s*\./.test(s) === false && !/___/.test(s)) bad.push(at + ": blank missing");
  });
}
console.log("topics", G.length, JSON.stringify(count), "drills", G.reduce((n, g) => n + g.drills.length, 0));
bad.forEach((b) => console.log("  ✗ " + b));
process.exit(bad.length ? 1 : 0);
