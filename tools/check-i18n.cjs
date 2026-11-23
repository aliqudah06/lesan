// i18n parity check: every key in en must exist, non-empty, in ar and de (and vice versa).
// Usage: node tools/check-i18n.cjs   → exit 0 when all languages match.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const dir = path.resolve(__dirname, "..", "app", "js");
const win = {};
const ctx = vm.createContext({ window: win });
for (const f of ["i18n.js", "i18n-testdaf.js"]) {
  vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), ctx, { filename: f });
}

const I = win.LT_I18N || {};
const langs = ["en", "ar", "de"];
let bad = 0;
for (const l of langs) if (!I[l]) { console.log("missing language block:", l); bad++; }
if (bad) process.exit(1);

// Plural forms (Arabic has zero/two/few/many, English only one/other) are allowed as extra keys
// when their family (the key without the suffix) exists in en.
const PLURAL = /_(zero|one|two|few|many|other)$/;
const base = new Set(Object.keys(I.en));
const family = (stem) => [...base].some((k) => k === stem || k.startsWith(stem + "_"));
for (const l of langs) {
  const keys = new Set(Object.keys(I[l]));
  const missing = [...base].filter((k) => !keys.has(k) && !PLURAL.test(k));
  const extra = [...keys].filter((k) => !base.has(k) && !(PLURAL.test(k) && family(k.replace(PLURAL, ""))));
  if (missing.length || extra.length) { bad++; console.log(`${l}: missing [${missing.join(", ")}] extra [${extra.join(", ")}]`); }
  for (const [k, v] of Object.entries(I[l])) if (typeof v !== "string" || !v.trim()) { bad++; console.log(`${l}: empty value for ${k}`); }
}
console.log(`${base.size} keys per language, ${bad ? bad + " problem(s)" : "parity OK"}`);
process.exit(bad ? 1 : 0);
