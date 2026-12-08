/* Checks js/speak-exam-data.js (speaking exam trainer): every prompt complete, ids unique, charts consistent. Exit 1 on a problem. */
const fs = require("fs"), vm = require("vm"), path = require("path");
const w = {}; w.window = w; vm.createContext(w);
vm.runInContext(fs.readFileSync(path.join(__dirname, "../app/js/speak-exam-data.js"), "utf8"), w);
const D = w.LT_SPEAK, bad = [], ids = new Set();
for (const n of [1, 2, 3, 4, 5]) { const ty = D.types[n]; if (!ty || !ty.name || !(ty.prep > 0) || !(ty.speak > 0) || ty.rm.length < 4 || ty.check.length < 3) bad.push("type " + n); for (const c of (ty && ty.check) || []) if (!c.en || !c.ar || !c.de) bad.push("type " + n + " check language"); }
for (const p of D.prompts) {
  if (ids.has(p.id)) bad.push("duplicate " + p.id); ids.add(p.id);
  if (!D.types[p.type] || !p.title || !p.situation || p.points.length < 2 || p.ideas.length < 3) bad.push("incomplete " + p.id);
  if (p.type === 3 && !p.graph) bad.push("chart missing " + p.id);
  if (p.graph && (!p.graph.title || p.graph.series.some((s) => s.values.length !== p.graph.labels.length || s.values.some((v) => !Number.isFinite(v))))) bad.push("chart " + p.id);
}
for (const n of [1, 2, 3, 4, 5]) if (D.prompts.filter((p) => p.type === n).length < 4) bad.push("too few prompts for type " + n);
console.log("speaking prompts:", D.prompts.length);
bad.forEach((b) => console.log("  ✗ " + b));
process.exit(bad.length ? 1 : 0);
