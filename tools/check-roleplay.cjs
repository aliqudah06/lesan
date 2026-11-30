/* Checks js/roleplay-data.js: every model answer covers all goals of its turn, the partner's own line does not,
   nonsense covers (almost) nothing, goals have enough keywords, texts exist in en/ar/de. Exit 1 on any problem. */
const fs = require("fs"), vm = require("vm"), path = require("path");
const w = {}; w.window = w; vm.createContext(w);
vm.runInContext(fs.readFileSync(path.join(__dirname, "../app/js/roleplay-data.js"), "utf8"), w);
const R = w.LT_ROLEPLAY, bad = [], ids = new Set();
const AR = /[؀-ۿ]/, tri = (o) => o && o.en && o.ar && o.de && AR.test(o.ar);
let turns = 0, goals = 0;
for (const lv of ["A1", "A2", "B1", "B2"]) console.log(lv, R.scenarios.filter((s) => s.lv === lv).length, "scenarios");
for (const s of R.scenarios) {
  if (ids.has(s.id)) bad.push("duplicate " + s.id); ids.add(s.id);
  if (!["A1", "A2", "B1", "B2"].includes(s.lv) || !tri(s.title) || !tri(s.setting) || !s.partner || !s.icon) bad.push(s.id + ": header");
  if (s.turns.length < 4 || s.turns.length > 6) bad.push(s.id + ": " + s.turns.length + " turns");
  s.turns.forEach((t, i) => {
    const at = `${s.id}#${i + 1}`; turns++;
    if (!t.say || !/[.?!]$/.test(t.say)) bad.push(at + ": say");
    if (!tri({ en: t.task[0], ar: t.task[1], de: t.task[2] })) bad.push(at + ": task");
    if (t.goals.length < 1 || t.goals.length > 3) bad.push(at + ": goals");
    t.goals.forEach((g) => { goals++; if (!tri({ en: g[0][0], ar: g[0][1], de: g[0][2] }) || g[1].length < 2) bad.push(at + ": goal " + g[0][0]); });
    if (t.model.length < 2 || t.phrases.length < 2 || !t.ok || !t.miss) bad.push(at + ": model/phrases/ok/miss");
    t.model.forEach((m) => { const r = R.match(t.goals, m); if (r.frac < 1) bad.push(`${at}: model "${m}" misses ${t.goals.filter((_, k) => !r.covered[k]).map((g) => g[0][0]).join("; ")}`); });
    const echo = R.match(t.goals, t.say); if (!t.echoOk && echo.frac >= 1 && t.goals.length > 1) bad.push(at + ": the partner's own line covers everything");
    const non = R.match(t.goals, "Ich weiß nicht, was ich sagen soll."); if (non.frac > 0.5) bad.push(at + ": nonsense covers " + non.frac);
    const half = R.match(t.goals, t.model[0].split(" ").slice(0, 2).join(" ")); // only the first two words must not be enough for 2+ goals
    if (t.goals.length >= 3 && half.frac >= 1) bad.push(at + ": two words cover everything");
  });
}
console.log("scenarios", R.scenarios.length, "turns", turns, "goals", goals);
bad.forEach((b) => console.log("  ✗ " + b));
process.exit(bad.length ? 1 : 0);
