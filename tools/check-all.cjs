/* One command for all checks and tests (dev only): node tools/check-all.cjs [--quick]
   1. every script and stylesheet loaded by app/index.html is in the offline cache list (app/sw.js), and every cached file exists
   2. the data checkers (no browser)
   3. the browser tests (headless Chrome via tools/cdp.cjs); --quick skips the slow ones
   Exit 1 if anything fails. */
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const ROOT = path.resolve(__dirname, ".."), APP = path.join(ROOT, "app");
const quick = process.argv.includes("--quick");
let failures = 0; const fail = (m) => { failures++; console.log("  FAIL " + m); };

// 1. offline cache list
const html = fs.readFileSync(path.join(APP, "index.html"), "utf8");
const sw = fs.readFileSync(path.join(APP, "sw.js"), "utf8");
const cached = new Set([...sw.matchAll(/"([^"]+)"/g)].map((m) => m[1]).filter((x) => /\.(js|css|html|json|svg|png|woff2)$/.test(x) || x === "./"));
const loaded = [...html.matchAll(/<script\s[^>]*?src="([^"]+)"/g), ...html.matchAll(/<link\s[^>]*?href="([^"]+\.css)"/g)].map((m) => m[1]).filter((x) => !/^https?:/.test(x));
if (loaded.length < 30) fail("only " + loaded.length + " scripts and styles found in index.html; the matcher is probably wrong");
console.log("1. offline cache:", loaded.length, "files loaded by index.html");
for (const f of loaded) if (!cached.has(f)) fail("not in the offline cache list (app/sw.js): " + f);
for (const f of cached) if (f !== "./" && !fs.existsSync(path.join(APP, f))) fail("cached file missing on disk: " + f);
if (!/const CACHE = "lesan-v\d/.test(sw)) fail("cache name not found in sw.js");

// 2 + 3. checkers and tests
const checks = ["check-i18n", "check-themes", "check-trail", "check-skills", "check-roleplay", "check-grammar", "check-speak", "check-readings", "check-open-data", "check-goethe"];
const tests = ["smoke", "qa", "test-open", "test-robust", "test-step4", "test-phase4", "test-retake", "test-review-sheets", "test-package", "test-roleplay", "test-checkpoints", "test-trail", "test-goethe"];
const slow = ["test-motion", "test-review", "test-checkpoints", "test-trail"];
const once = (name) => {
  try { const out = execFileSync(process.execPath, [path.join(__dirname, name + ".cjs")], { cwd: ROOT, encoding: "utf8", timeout: 600000, stdio: ["ignore", "pipe", "pipe"] }); return { ok: true, out }; }
  catch (e) { return { ok: false, out: (e.stdout || "") + (e.stderr || "") }; }
};
// a browser test that cannot start its browser is retried once (a start failure is not a product failure)
const run = (name) => { const r = once(name); return r.ok || !/browser did not start/.test(r.out) ? r : once(name); };
console.log("2. data checks");
for (const c of checks) { const r = run(c); console.log((r.ok ? "  ok   " : "  FAIL ") + c); if (!r.ok) fail(c + ": " + r.out.trim().split("\n").slice(-3).join(" | ")); }
console.log("3. browser tests" + (quick ? " (quick)" : ""));
for (const t of tests) { if (quick && slow.includes(t)) continue; const r = run(t); console.log((r.ok ? "  ok   " : "  FAIL ") + t); if (!r.ok) fail(t + ": " + r.out.trim().split("\n").slice(-3).join(" | ")); }
console.log(failures ? failures + " failure(s)" : "all checks passed");
process.exit(failures ? 1 : 0);
