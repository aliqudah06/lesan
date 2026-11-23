// Round trip of the review sheets on a COPY of app/js (dev only). Usage: node tools/test-review-sheets.cjs
//  export -> reviewer edits (OK / FIX / REMOVE / conflict / bad rows) -> import -> sources still load, fixes are in,
//  nothing else changed, conflicts and REMOVE rows are reported but not applied, a dry run changes nothing.
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const vm = require("node:vm");
const { execFileSync } = require("node:child_process");

const tool = path.join(__dirname, "review.cjs");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "lesan-review-"));
const js = path.join(tmp, "js"), out = path.join(tmp, "sheets"), back = path.join(tmp, "returned");
fs.cpSync(path.join(__dirname, "..", "app", "js"), js, { recursive: true });
const env = Object.assign({}, process.env, { LESAN_JS: js, LESAN_OUT: out });
const run = (...a) => execFileSync("node", [tool, ...a], { env, encoding: "utf8" });
let failures = 0; const fail = (m) => { failures++; console.log("  FAIL " + m); }; const ok = (m) => console.log("  ok   " + m);
const snapshot = () => Object.fromEntries(fs.readdirSync(js).filter((f) => f.endsWith(".js")).map((f) => [f, fs.readFileSync(path.join(js, f), "utf8")]));

run("export");
const before = snapshot();
// tiny CSV helpers (same quoting as the tool)
const parse = (t) => { const o = []; let r = [], f = "", q = false; t = t.replace(/^﻿/, ""); for (let i = 0; i < t.length; i++) { const c = t[i]; if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; } else if (c === '"') q = true; else if (c === ",") { r.push(f); f = ""; } else if (c === "\n" || c === "\r") { if (c === "\r" && t[i + 1] === "\n") i++; r.push(f); f = ""; o.push(r); r = []; } else f += c; } return o; };
const write = (rows) => "﻿" + rows.map((r) => r.map((c) => '"' + String(c).replace(/"/g, '""') + '"').join(",")).join("\r\n") + "\r\n";
fs.mkdirSync(back);
const file = (n) => path.join(out, n + ".csv");
const pick = (rows, pred) => rows.findIndex((r, i) => i && pred(r));

// 1. UI English: plain fix, fix with quotes and a backslash, REMOVE, OK, unknown verdict, FIX without text
const ui = parse(fs.readFileSync(file("06-UI_en"), "utf8"));
const iT = 4, iV = 6, iC = 7;
const a = pick(ui, (r) => r[iT] === "About Lesan"), b = pick(ui, (r) => r[iT] === "Add your own text"), c = pick(ui, (r) => r[iT] === "OK – counted as correct");
const d = pick(ui, (r) => r[iT].startsWith("Paste any German text and read it"));
if ([a, b, c, d].some((x) => x < 0)) { console.log("  FAIL test rows not found in the sheet"); process.exit(1); }
ui[a][iV] = "FIX"; ui[a][iC] = "About Lesan app";
ui[b][iV] = "fix"; ui[b][iC] = 'Add "your own" text \\ here'; // case-insensitive verdict; quotes and backslash must stay valid JS
ui[c][iV] = "REMOVE"; ui[c][8] = "not needed";
ui[d][iV] = "FIX"; // no corrected text: must be ignored
fs.writeFileSync(path.join(back, "06-UI_en.csv"), write(ui));
// 2. a second reviewer corrects the same German text differently -> conflict
const g1 = parse(fs.readFileSync(file("07-Generators_de"), "utf8")), t1 = g1[1][iT];
g1[1][iV] = "FIX"; g1[1][iC] = t1 + "X";
const g2 = JSON.parse(JSON.stringify(g1)); g2[1][iC] = t1 + "Y";
fs.writeFileSync(path.join(back, "07-Generators_de.csv"), write(g1)); fs.writeFileSync(path.join(back, "07-Generators_de (2nd).csv"), write(g2));
// 3. a text that is not a whole string literal -> reported as manual
const s1 = parse(fs.readFileSync(file("08-Shared_en"), "utf8")); s1[1][iT] = "This text does not exist anywhere"; s1[1][iV] = "FIX"; s1[1][iC] = "x";
fs.writeFileSync(path.join(back, "08-Shared_en.csv"), write(s1));

// dry run first
const dry = run("import", back, "--dry");
const afterDry = snapshot();
JSON.stringify(afterDry) === JSON.stringify(before) ? ok("dry run changes nothing") : fail("dry run changed files");
if (!/would apply 2 fix\(es\)/.test(dry)) fail("dry run summary wrong:\n" + dry); else ok("dry run reports 2 fixes");

const real = run("import", back);
const after = snapshot();
const changed = Object.keys(after).filter((f) => after[f] !== before[f]);
changed.length === 1 && changed[0] === "i18n.js" ? ok("only i18n.js changed") : fail("unexpected files changed: " + changed.join(","));
// everything still loads and has the new values
const ctx = { window: {}, console }; ctx.window.window = ctx.window; vm.createContext(ctx);
try { for (const f of Object.keys(after)) { if (/^(app|sw|config|pages|goethe-app|testdaf-app)\.js$/.test(f)) continue; vm.runInContext(after[f], ctx, { filename: f }); } ok("all content files still load"); } catch (e) { fail("a file no longer loads: " + e.message); }
const en = ctx.window.LT_I18N.en;
en.about === "About Lesan app" ? ok("plain fix applied") : fail("plain fix missing: " + en.about);
en.add_text === 'Add "your own" text \\ here' ? ok("quotes and backslash survive") : fail("escaping broke: " + en.add_text);
en.accepted === "OK – counted as correct" ? ok("REMOVE row left alone") : fail("REMOVE row was applied");
/Paste any German text and read it/.test(en.add_text_d) ? ok("FIX without a corrected text ignored") : fail("empty FIX changed text");
// reported, not applied
/CONFLICTS/.test(real) && /not needed/.test(real) && /NOT FOUND/.test(real) && /REMOVE/.test(real) ? ok("conflict, REMOVE and not-found are reported") : fail("report incomplete:\n" + real);
if (after["gen-data.js"].includes(t1 + "X") || after["gen-data.js"].includes(t1 + "Y")) fail("conflicting fix was applied"); else ok("conflicting fix not applied");
// a fresh export shows the new text
run("export");
fs.readFileSync(file("06-UI_en"), "utf8").includes("About Lesan app") ? ok("re-export shows the corrected text") : fail("re-export is stale");
fs.rmSync(tmp, { recursive: true, force: true });
console.log(failures ? failures + " failure(s)" : "all checks passed");
process.exit(failures ? 1 : 0);
