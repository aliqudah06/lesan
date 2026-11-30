// Tiny Chrome DevTools Protocol driver for the test scripts (no npm packages; needs Node 22+ for global WebSocket).
// Finds Chrome or Edge, or uses the CHROME environment variable.
const { spawn } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const CANDIDATES = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function findChrome() {
  const p = process.env.CHROME || CANDIDATES.find((c) => fs.existsSync(c));
  if (!p) throw new Error("Chrome or Edge not found; set CHROME=/path/to/browser");
  return p;
}

// the first free port from the requested one: a leftover browser on that port must not make a test fail
function freePort(from) {
  const net = require("node:net");
  return new Promise((resolve) => {
    const tryPort = (p, left) => {
      const srv = net.createServer();
      srv.once("error", () => (left > 0 ? tryPort(p + 1, left - 1) : resolve(from)));
      srv.listen(p, "127.0.0.1", () => srv.close(() => resolve(p)));
    };
    tryPort(from, 200);
  });
}

async function launch(requested = 9333) {
  const port = await freePort(requested);
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "lesan-cdp-"));
  const proc = spawn(findChrome(), [
    "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check", "--mute-audio",
    `--user-data-dir=${profile}`, `--remote-debugging-port=${port}`, "--window-size=1280,900", "about:blank",
  ], { stdio: "ignore" });

  let target = null;
  for (let i = 0; i < 100 && !target; i++) {
    await sleep(150);
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      target = list.find((t) => t.type === "page");
    } catch (e) { /* not up yet */ }
  }
  if (!target) { proc.kill(); throw new Error("browser did not start"); }

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = () => rej(new Error("websocket failed")); });

  let nextId = 0;
  const pending = new Map();
  const handlers = new Set();
  const logs = [];
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) {
      const { res, rej } = pending.get(m.id); pending.delete(m.id);
      m.error ? rej(new Error(m.error.message)) : res(m.result);
    } else if (m.method) {
      for (const h of handlers) h(m);
    }
  };
  const send = (method, params = {}) => new Promise((res, rej) => {
    const id = ++nextId; pending.set(id, { res, rej }); ws.send(JSON.stringify({ id, method, params }));
  });
  const on = (method, fn) => { const h = (m) => { if (m.method === method) fn(m.params); }; handlers.add(h); return () => handlers.delete(h); };
  const once = (method, timeout = 10000) => new Promise((res, rej) => {
    const timer = setTimeout(() => { off(); rej(new Error("timeout waiting for " + method)); }, timeout);
    const off = on(method, (p) => { clearTimeout(timer); off(); res(p); });
  });

  // collect runtime problems so tests can assert "no errors"
  on("Runtime.exceptionThrown", (p) => { const d = p.exceptionDetails; logs.push("exception: " + ((d.exception && d.exception.description) || d.text)); });
  on("Runtime.consoleAPICalled", (p) => { if (p.type === "error") logs.push("console.error: " + p.args.map((a) => a.value ?? a.description ?? "").join(" ")); });
  on("Log.entryAdded", (p) => { if (p.entry.level === "error") logs.push("log: " + p.entry.text + " " + (p.entry.url || "")); });
  await send("Page.enable"); await send("Runtime.enable"); await send("Log.enable");

  async function evaluate(expression) {
    const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  }
  async function goto(url, settle = 400) {
    const loaded = once("Page.loadEventFired");
    await send("Page.navigate", { url });
    await loaded; await sleep(settle);
  }
  async function reload(settle = 400) {
    const loaded = once("Page.loadEventFired");
    await send("Page.reload", {}); await loaded; await sleep(settle);
  }
  function takeLogs() { return logs.splice(0, logs.length); }
  async function viewport(width, height, dark) {
    await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: width < 768 });
    await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: dark ? "dark" : "light" }] });
  }
  function close() { try { ws.close(); } catch (e) { /* */ } proc.kill(); }

  return { send, evaluate, goto, reload, takeLogs, viewport, close, sleep };
}

module.exports = { launch, sleep };
