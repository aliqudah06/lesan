// Release package checks (dev only). Usage: node tools/test-package.cjs
// Builds with sample settings, then asserts what is (and is not) in the site and the zip, that the settings and the
// hashed cache name were stamped into the copies only, and that the built site works offline (tools/qa.cjs --offline-only).
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const root = path.join(__dirname, "..");
let failures = 0; const fail = (m) => { failures++; console.log("  FAIL " + m); }; const ok = (m) => console.log("  ok   " + m);
const py = (...a) => execFileSync("python", [path.join(__dirname, "package.py"), ...a], { encoding: "utf8" });
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)).map((x) => e.name + "/" + x) : [e.name]));

const srcCfg = fs.readFileSync(path.join(root, "app", "js", "config.js"), "utf8"), srcSw = fs.readFileSync(path.join(root, "app", "sw.js"), "utf8");
py("--version", "9.9 Test", "--report-url", "https://forms.example/r?e={text}", "--analytics-token", "TESTTOKEN123");
const site = path.join(root, "dist", "site"), files = walk(site);
const zip = fs.readdirSync(path.join(root, "dist")).find((f) => f.endsWith(".zip"));
zip === "lesan_9.9_test.zip" ? ok("zip named from the version") : fail("zip name: " + zip);

["server.py", "start_windows.bat", "start_mac_linux.sh", "README.md"].forEach((f) => (files.includes(f) ? fail("site contains " + f) : ok("site has no " + f)));
files.includes("_headers") && /frame-ancestors 'none'/.test(fs.readFileSync(path.join(site, "_headers"), "utf8")) ? ok("_headers with CSP and frame-ancestors") : fail("_headers missing or without frame-ancestors");
files.some((f) => /^(tools|docs|review|packs)\//.test(f) || /user_progress|\.pdf$|\.zip$/.test(f)) ? fail("site contains dev or private files") : ok("no dev or private files in the site");
const cfg = fs.readFileSync(path.join(site, "js", "config.js"), "utf8"), sw = fs.readFileSync(path.join(site, "sw.js"), "utf8");
/version: "9\.9 Test"/.test(cfg) && /reportUrl: "https:\/\/forms\.example\/r\?e=\{text\}"/.test(cfg) && /analyticsToken: "TESTTOKEN123"/.test(cfg) ? ok("settings stamped into the site copy") : fail("config not stamped:\n" + cfg);
/const CACHE = "lesan-9\.9-test-[0-9a-f]{8}"/.test(sw) ? ok("cache name carries the content hash") : fail("cache name: " + (sw.match(/const CACHE.*/) || [])[0]);
fs.readFileSync(path.join(root, "app", "js", "config.js"), "utf8") === srcCfg && fs.readFileSync(path.join(root, "app", "sw.js"), "utf8") === srcSw ? ok("app/ left untouched") : fail("app/ was modified");

// the hash changes with the content, and is stable without a change
const c1 = (sw.match(/const CACHE = "([^"]+)"/) || [])[1]; py("--version", "9.9 Test", "--report-url", "https://forms.example/r?e={text}", "--analytics-token", "TESTTOKEN123");
const c2 = (fs.readFileSync(path.join(site, "sw.js"), "utf8").match(/const CACHE = "([^"]+)"/) || [])[1];
c1 === c2 ? ok("same content, same cache name") : fail("cache name not stable: " + c1 + " vs " + c2);

// zip contents (list through python's zipfile)
const names = JSON.parse(execFileSync("python", ["-c", `import zipfile,json;print(json.dumps(zipfile.ZipFile(r"${path.join(root, "dist", zip)}").namelist()))`], { encoding: "utf8" }));
["lesan/index.html", "lesan/server.py", "lesan/start_windows.bat", "lesan/README.md", "lesan/sw.js"].forEach((f) => (names.includes(f) ? ok("zip has " + f) : fail("zip lacks " + f)));
names.some((n) => /user_progress|^lesan\/(tools|docs|review|packs)\/|\.pdf$|\.zip$|\/\./.test(n)) ? fail("zip contains dev or private files") : ok("no dev or private files in the zip");

// the built site works offline and the report button uses the stamped form link
try { execFileSync("node", [path.join(__dirname, "qa.cjs"), "--offline-only"], { env: Object.assign({}, process.env, { LESAN_APP: site }), encoding: "utf8" }); ok("built site passes the offline check"); }
catch (e) { fail("offline check on dist/site:\n" + String(e.stdout).slice(-600)); }

// leave a normal build behind
py();
console.log(failures ? failures + " failure(s)" : "all checks passed");
process.exit(failures ? 1 : 0);
