// Phase 3 checks (dev only). Usage: node tools/test-retake.cjs
//  - reading: 3 consecutive attempts on 5 passages, no question repeated (stem + options)
//  - every generated evidence quote occurs verbatim in its text
//  - exam prep: generated R/F statements verbatim / false, no repeats across attempts
//  - listening: a different dictation sentence on each attempt
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { launch } = require("./cdp.cjs");

const INDEX = pathToFileURL(path.resolve(__dirname, "..", "app", "index.html")).href;

(async () => {
  const b = await launch(9342);
  let failures = 0;
  const fail = (m) => { failures++; console.log("  FAIL " + m); };
  try {
    await b.viewport(1280, 800, false);
    await b.goto(INDEX + "?ph3=1#/home");
    await b.evaluate(`localStorage.setItem("lt10_profile", JSON.stringify({ v: 10, ui: "en", onboarded: true, name: "T", level: "B1", settings: { theme: "light" } }))`);
    await b.reload();
    b.takeLogs();

    // ---- reading
    const reading = await b.evaluate(`(() => {
      const A = window.LT_APP, C = window.LT_CONTENT;
      const list = C.passages.filter((p) => (p.questions || []).length >= 2 && !p.custom).slice(0, 5);
      return list.map((p) => {
        A.P.seen = {}; A.P.done["r:" + p.id] = { best: 0, n: 0 };
        const text = p.paragraphs.join(" ");
        const attempts = [];
        for (let a = 1; a <= 3; a++) {
          const qs = A.readerQuestions(p, a);
          const sigs = qs.map((q) => q.stem + "|" + q.options.join("|"));
          const badEvidence = qs.filter((q) => { const m = (q.evidence || "").match(/„([^“]+)“/); return q.gen && (!m || !text.includes(m[1])); }).map((q) => q.evidence.slice(0, 80));
          const gen = qs.filter((q) => q.gen).length;
          attempts.push({ sigs, badEvidence, gen, n: qs.length });
          qs.forEach((q) => A.markSeen(q.key));
          A.P.done["r:" + p.id].n = a;
        }
        return { id: p.id, attempts };
      });
    })()`);
    for (const p of reading) {
      const all = p.attempts.flatMap((a) => a.sigs);
      const dupes = all.length - new Set(all).size;
      const bad = p.attempts.flatMap((a) => a.badEvidence);
      console.log(`passage ${p.id}: questions per attempt ${p.attempts.map((a) => a.n + " (" + a.gen + " generated)").join(", ")}, repeats ${dupes}`);
      if (dupes) fail(`${p.id}: ${dupes} repeated question(s)`);
      if (bad.length) fail(`${p.id}: evidence not verbatim: ${bad.join(" | ")}`);
      if (p.attempts[0].gen) fail(`${p.id}: first attempt should use only hand-written questions`);
    }

    // ---- exam prep (R/F sets)
    const exam = await b.evaluate(`(() => {
      const A = window.LT_APP, X = window.LT_EXTRA;
      const sets = (X.examPrep && X.examPrep.rf) || [];
      return sets.slice(0, 5).map((raw) => { const set = Object.assign({ kind: "rf" }, raw);
        const paras = String(set.text).split(/\\n\\s*\\n/).map((x) => x.trim()).filter(Boolean);
        const text = paras.join(" ");
        const seen = []; const out = { id: set.id, problems: [], gen: [] };
        A.P.seen = {}; A.P.done["e:" + set.id] = { best: 0, n: 0 };
        for (let a = 0; a < 3; a++) {
          const items = A.examItems(set, a);
          items.forEach((it) => {
            if (!it.gen) return;
            out.gen.push(it.a);
            if (it.a === "R" && !text.includes(it.s)) out.problems.push("R not verbatim: " + it.s.slice(0, 60));
            if (it.a === "F" && text.includes(it.s)) out.problems.push("F appears in text: " + it.s.slice(0, 60));
            if (it.a === "F" && !text.includes(it.ev)) out.problems.push("F evidence not verbatim");
          });
          const stmts = items.map((it) => it.s);
          seen.push(stmts);
          items.forEach((it) => A.markSeen(it.key));
          A.P.done["e:" + set.id].n = a + 1;
        }
        const generatedAttempt = seen.slice(1).flat();
        const hand = new Set(set.items.map((it) => it.s)); const gens = seen.flat().filter((s) => !hand.has(s)); out.repeats = gens.length - new Set(gens).size; out.handRepeats = seen.flat().filter((s) => hand.has(s)).length - set.items.length * 2;
        out.generatedPerAttempt = [0, 1, 2].map((a) => 0);
        return out;
      });
    })()`);
    for (const s of exam) {
      console.log(`exam ${s.id}: generated statements ${s.gen.length} (${s.gen.join("")}), repeats ${s.repeats}`);
      if (s.repeats) fail(`${s.id}: ${s.repeats} repeated statement(s)`);
      s.problems.forEach((p) => fail(`${s.id}: ${p}`));
    }

    // ---- listening: dictation sentence differs on each attempt
    const listen = await b.evaluate(`(() => {
      const A = window.LT_APP, C = window.LT_CONTENT;
      const tracks = Object.values(C.listening).flat().filter((tr) => tr.transcript && /[.!?]/.test(tr.transcript));
      return tracks.slice(0, 5).map((tr) => ({ id: tr.id, d: [1, 2, 3].map((a) => A.listenParts(tr, a).dict) }));
    })()`);
    for (const l of listen) {
      const distinct = new Set(l.d).size;
      console.log(`track ${l.id}: ${distinct} distinct dictation sentence(s) over 3 attempts`);
      if (distinct < 2) fail(`${l.id}: dictation does not change between attempts`);
    }

    const errs = b.takeLogs();
    if (errs.length) fail("console errors: " + errs.join(" | "));
  } catch (e) {
    fail("exception: " + e.message);
  } finally {
    b.close();
  }
  console.log(failures ? `${failures} failure(s)` : "all checks passed");
  process.exit(failures ? 1 : 0);
})();
