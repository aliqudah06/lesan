// Native-speaker review sheets (dev only).
//   node tools/review.cjs export            -> review/sheets/<pack>_<lang>.csv  (send these to the reviewers)
//   node tools/review.cjs import <folder>   -> applies the FIX rows of the returned CSVs to app/js/*.js
//   node tools/review.cjs import <folder> --dry   (report only, change nothing)
// One row = one distinct text. FIX replaces that exact text everywhere it is a whole string literal in the source.
// shortcut: only double-quoted literals are matched; texts built by concatenation or in template literals are
// reported as "not found" for manual editing. REMOVE rows are listed, never applied.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const JS = process.env.LESAN_JS || path.join(__dirname, "..", "app", "js"); // overridable so tests can work on a copy
const OUT = process.env.LESAN_OUT || path.join(__dirname, "..", "review", "sheets");
const FILES = ["content.js", "extra.js", "content-plus.js", "skills-plus.js", "readings-plus.js", "roleplay-data.js", "i18n.js", "i18n-testdaf.js", "testdaf.js", "testdaf-mocks.js", "gjudaf-mocks.js", "gjudaf-mocks-2.js", "gjudaf-mocks-3.js", "testdaf-gen.js", "grammar-topics.js", "grammar-topics-2.js", "vocab-themes.js", "trail-data.js", "trail-data-2.js", "trail-data-2.js",
  "goethe-b1.js", "goethe-b2.js", "goethe-c1.js", "goethe-b1-2.js", "goethe-b2-2.js", "goethe-c1-2.js", "gen-data.js"];
const LEVELS = ["A0", "A1", "A2", "B1", "B2", "C1"];
const PACKS = { "01-A0-A1": "A0 and A1 course", "02-TestDaF": "TestDaF layer", "03-Goethe": "Goethe B1-C1 practice", "04-A2-B1": "A2 and B1 content",
  "05-B2-C1": "B2 and C1 content", "06-UI": "Interface texts (menus, buttons)", "07-Generators": "Words and prompts used by the generators", "08-Shared": "Shared lists (no level)" };
const A0_PATHS = ["LT_EXTRA.basics", "LT_EXTRA.placementA0"]; // the A0 course carries no level field
const SKIP_KEY = /^(id|kind|type|level|lvl|lv|stage|skill|cat|icon|e|emoji|tint|route|key|source|unit|lang|optLang|date|color|bg|class|href|url|n|no|min|plays)$/;
const DE_WORDS = new Set("der die das und ist nicht ich ein eine mit von zu den dem auch auf für sich sind wird wir sie er es im in an bei oder aber wie was wo wenn dass haben hat war werden kann zum zur über nach aus dein du ihr euch uns mein".split(" "));
const EN_WORDS = new Set("the and is are of to in for with you your it this that on at be was not have what how or from by we they he she can will".split(" "));

function loadSandbox() {
  const ctx = { window: {}, console }; ctx.window.window = ctx.window; vm.createContext(ctx);
  for (const f of FILES) vm.runInContext(fs.readFileSync(path.join(JS, f), "utf8"), ctx, { filename: f });
  return ctx.window;
}
function lang(text, key, pth) {
  const seg = (pth || "").split(/[.[]/).reverse().find((x) => x === "en" || x === "ar" || x === "de"); // L(en, ar, de) objects and the UI tables name their language
  if (seg && !/[؀-ۿ]/.test(text) === (seg !== "ar")) return seg;
  if (/[؀-ۿ]/.test(text) && (text.match(/[؀-ۿ]/g) || []).length >= text.replace(/\s/g, "").length * 0.3) return "ar";
  if (key === "de") return "de"; if (key === "en" || /(^|[a-z])En$/.test(key) || /^(gloss|translation)$/i.test(key)) return "en";
  if (/(^|[a-z])Ar$/.test(key)) return "ar";
  const w = text.toLowerCase().match(/[a-zäöüß]+/g) || []; let d = /[äöüßÄÖÜ]/.test(text) ? 2 : 0, e = 0;
  w.forEach((x) => { if (DE_WORDS.has(x)) d++; if (EN_WORDS.has(x)) e++; });
  return e > d ? "en" : "de";
}
function keep(text, key) {
  if (SKIP_KEY.test(key) || text.length < 2 || !/\p{L}/u.test(text)) return false;
  if (/^[a-z0-9_:.\-/#]+$/.test(text) && /[_:./#-]/.test(text)) return false; // ids, paths, colours, file names
  return true;
}
function packOf(root, level) {
  if (root === "LT_TESTDAF") return "02-TestDaF"; if (root === "LT_GOETHE") return "03-Goethe"; if (root === "LT_I18N") return "06-UI";
  if (root === "LT_GEN_DATA" || root === "LT_TDGEN") return "07-Generators";
  if (level === "A0" || level === "A1") return "01-A0-A1"; if (level === "A2" || level === "B1") return "04-A2-B1"; if (level === "B2" || level === "C1") return "05-B2-C1";
  return "08-Shared";
}
function collect(W) {
  const rows = new Map(); // key: pack|lang|text
  function add(root, pth, text, key, level, parent) {
    if (!keep(text, key)) return;
    level = level || A0_PATHS.find((p) => pth.startsWith(p)) && "A0" || level;
    const l = lang(text, key, pth), pack = packOf(root, level), k = pack + "|" + l + "|" + text, r = rows.get(k);
    if (r) { r.uses++; return; }
    const ctxs = parent && !Array.isArray(parent) ? Object.entries(parent).filter(([kk, v]) => typeof v === "string" && v !== text && keep(v, kk) && lang(v, kk, pth.replace(/[^.[]]*$/, kk)) !== l).map(([, v]) => v.slice(0, 120)).filter((v, i, a) => a.indexOf(v) === i).slice(0, 2) : [];
    rows.set(k, { pack, lang: l, level: level || "", uses: 1, where: pth, text, context: ctxs.join(" | ") });
  }
  function walk(o, root, pth, key, level, parent) {
    if (typeof o === "string") return add(root, pth, o, key, level, parent);
    if (Array.isArray(o) && root === "LT_THEMES" && /\.words\[\d+\]$/.test(pth)) { // vocab row [word, plural, en, ar, example]: language by position, glosses carry the German word as context
      const ctx = { de: o[0] };
      return ["de", "de", "en", "ar", "de"].forEach((k, i) => { if (typeof o[i] === "string" && o[i] !== "pl") add(root, pth + "[" + i + "]", o[i], k, level, i === 2 || i === 3 ? ctx : null); });
    }
    if (root === "LT_TRAIL" && /\.rq\[\d+\]\[2\]$/.test(pth)) return; // skill names are labels, not text to review
    if (Array.isArray(o) && root === "LT_TRAIL" && /\.wr$/.test(pth)) { // writing task [title, English task, connectors, sample]
      return [[0, "de"], [1, "en"], [3, "de"]].forEach(([i, k]) => add(root, pth + "[" + i + "]", o[i], k, level, null));
    }
    if (Array.isArray(o)) return o.forEach((x, i) => walk(x, root, pth + "[" + i + "]", key, level, o));
    if (!o || typeof o !== "object") return;
    let lv = level; for (const k of ["level", "lvl", "lv"]) if (LEVELS.includes(o[k])) lv = o[k];
    for (const k of Object.keys(o)) walk(o[k], root, pth ? pth + "." + k : k, k, LEVELS.includes(k) ? k : lv, o);
  }
  for (const root of Object.keys(W)) if (/^LT_/.test(root) && root !== "LT_APP") walk(W[root], root, root, "", "", null);
  return [...rows.values()];
}
const hash = (s) => { let h = 5381; for (const c of s) h = ((h * 33) ^ c.codePointAt(0)) >>> 0; return h.toString(16).padStart(8, "0"); };
const csv = (rows) => "﻿" + rows.map((r) => r.map((c) => '"' + String(c).replace(/"/g, '""') + '"').join(",")).join("\r\n") + "\r\n";
function parseCsv(txt) {
  const out = []; let row = [], f = "", q = false; txt = txt.replace(/^﻿/, "");
  for (let i = 0; i < txt.length; i++) {
    const c = txt[i];
    if (q) { if (c === '"') { if (txt[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true; else if (c === ",") { row.push(f); f = ""; } else if (c === "\n" || c === "\r") { if (c === "\r" && txt[i + 1] === "\n") i++; row.push(f); f = ""; if (row.length > 1 || row[0] !== "") out.push(row); row = []; }
    else f += c;
  }
  if (f !== "" || row.length) { row.push(f); out.push(row); }
  return out;
}
const HEAD = ["id", "level", "uses", "where", "text", "context", "verdict (OK / FIX / REMOVE)", "corrected text (only if FIX)", "note"];

function doExport() {
  const rows = collect(loadSandbox()); fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
  const by = {};
  rows.forEach((r) => { (by[r.pack + "_" + r.lang] = by[r.pack + "_" + r.lang] || []).push(r); });
  const sum = [];
  for (const [name, list] of Object.entries(by).sort()) {
    list.sort((a, b) => a.level.localeCompare(b.level) || a.where.localeCompare(b.where));
    fs.writeFileSync(path.join(OUT, name + ".csv"), csv([HEAD].concat(list.map((r) => [hash(r.text + r.lang), r.level, r.uses, r.where, r.text, r.context, "", "", ""]))));
    sum.push([name, list.length, list.reduce((a, r) => a + r.text.length, 0)]);
  }
  fs.writeFileSync(path.join(OUT, "00-READ-ME.txt"), readme());
  console.log("pack_lang".padEnd(24) + "rows".padStart(7) + "  words");
  sum.forEach(([n, c, ch]) => console.log(n.padEnd(24) + String(c).padStart(7) + "  ~" + Math.round(ch / 6)));
  console.log("\n" + rows.length + " rows in " + sum.length + " files -> " + OUT);
}
function readme() {
  return `LESAN – REVIEW SHEETS
=====================
Each file is one pack of texts in ONE language (the end of the file name: _de German, _ar Arabic, _en English).
Open it in Excel or Google Sheets (UTF-8). Go top to bottom. For every row:

  verdict   OK      the text is correct and natural
            FIX     something is wrong: write the correct text in "corrected text"
            REMOVE  the text should not be in the app (wrong, offensive, unusable): say why in "note"
  Leave the verdict empty for rows you did not check.

Check: spelling, grammar, gender and plural, natural wording, correct level (is it too hard or too easy for
the level in the "level" column?), and for exam practice: is there exactly ONE correct answer?
"context" shows the same item in another language, so you can check the translation.
Do not change the "text" column; the app finds the text by it. "uses" = how many times it appears.

الأسماء: كل ملف يحتوي على نصوص بلغة واحدة. اكتب في عمود verdict إحدى الكلمات: OK (صحيح) أو FIX (خطأ، واكتب الصواب في عمود corrected text) أو REMOVE (يُحذف).
لا تغيّر عمود text. انتبه إلى الإملاء والنحو وطبيعية الصياغة ومناسبة المستوى.

Reihenfolge: 01-A0-A1 zuerst, dann 02-TestDaF, danach 03-Goethe und der Rest.
Bitte prüfe Rechtschreibung, Grammatik, Genus und Plural, natürliche Formulierung und ob der Text zum Niveau passt.
`;
}

function doImport(dir, dry) {
  const files = fs.readdirSync(dir).filter((f) => /\.csv$/i.test(f)); if (!files.length) { console.log("no .csv files in " + dir); process.exit(1); }
  const fixes = new Map(), removes = []; let ok = 0, blank = 0;
  for (const f of files) {
    const rows = parseCsv(fs.readFileSync(path.join(dir, f), "utf8")); const h = rows[0].map((x) => x.toLowerCase());
    const iText = h.indexOf("text"), iV = h.findIndex((x) => x.startsWith("verdict")), iC = h.findIndex((x) => x.startsWith("corrected")), iW = h.indexOf("where"), iN = h.indexOf("note");
    if (iText < 0 || iV < 0 || iC < 0) { console.log("skip " + f + ": columns not recognised"); continue; }
    for (const r of rows.slice(1)) {
      const v = (r[iV] || "").trim().toUpperCase(), text = r[iText];
      if (!v) { blank++; continue; }
      if (v === "OK") { ok++; continue; }
      if (v === "REMOVE") { removes.push({ f, where: r[iW], text, note: r[iN] || "" }); continue; }
      if (v !== "FIX") { console.log(`  ? ${f}: unknown verdict "${r[iV]}" for "${text.slice(0, 40)}"`); continue; }
      const c = r[iC]; if (!c || !c.trim() || c === text) { console.log(`  ? ${f}: FIX without a different corrected text: "${text.slice(0, 40)}"`); continue; }
      (fixes.get(text) || fixes.set(text, new Set()).get(text)).add(c);
    }
  }
  const src = Object.fromEntries(FILES.map((f) => [f, fs.readFileSync(path.join(JS, f), "utf8")]));
  const lit = (s) => '"' + JSON.stringify(s).slice(1, -1) + '"';
  let applied = 0, replaced = 0; const manual = [], conflicts = [];
  for (const [orig, set] of fixes) {
    if (set.size > 1) { conflicts.push({ orig, options: [...set] }); continue; }
    const fixed = [...set][0], from = lit(orig), to = lit(fixed); let n = 0;
    for (const f of FILES) { const parts = src[f].split(from); if (parts.length > 1) { n += parts.length - 1; src[f] = parts.join(to); } }
    if (n) { applied++; replaced += n; } else manual.push(orig);
  }
  if (!dry) for (const f of FILES) fs.writeFileSync(path.join(JS, f), src[f]);
  console.log(`${files.length} file(s): ${ok} OK, ${blank} unchecked, ${fixes.size} FIX row(s), ${removes.length} REMOVE row(s)`);
  console.log(`${dry ? "would apply" : "applied"} ${applied} fix(es) in ${replaced} place(s)`);
  if (conflicts.length) { console.log("\nCONFLICTS (two reviewers corrected the same text differently; decide by hand):"); conflicts.forEach((c) => console.log("  - " + c.orig.slice(0, 60) + "\n      " + c.options.join("\n      "))); }
  if (manual.length) { console.log("\nNOT FOUND as a whole string literal (edit by hand):"); manual.forEach((m) => console.log("  - " + m.slice(0, 100))); }
  if (removes.length) { console.log("\nREMOVE (never applied automatically):"); removes.forEach((r) => console.log(`  - [${r.f}] ${r.where}\n      ${r.text.slice(0, 100)}${r.note ? "\n      note: " + r.note : ""}`)); }
  console.log("\nNext: node tools/check-i18n.cjs && node tools/smoke.cjs && node tools/check-goethe.cjs, then re-export the sheets.");
}

const [cmd, a, b] = process.argv.slice(2);
if (cmd === "export") doExport(); else if (cmd === "import" && a) doImport(path.resolve(a), b === "--dry"); else console.log("usage: node tools/review.cjs export | import <folder> [--dry]");
