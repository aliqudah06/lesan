// Phase 2 check (dev only): 20 consecutive review runs on a 15-word deck.
// Reports repeated (word, type, option set) questions. Usage: node tools/test-review.cjs
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { launch } = require("./cdp.cjs");

const INDEX = pathToFileURL(path.resolve(__dirname, "..", "app", "index.html")).href;
const WORDS = [["Tisch", "der", "table"], ["Stuhl", "der", "chair"], ["Mann", "der", "man"], ["Frau", "die", "woman"],
  ["Kind", "das", "child"], ["Haus", "das", "house"], ["Auto", "das", "car"], ["Buch", "das", "book"],
  ["Fenster", "das", "window"], ["Küche", "die", "kitchen"], ["Schule", "die", "school"], ["Tasche", "die", "bag"],
  ["Blume", "die", "flower"], ["Lampe", "die", "lamp"], ["Tür", "die", "door"]];

(async () => {
  const b = await launch(9341);
  let failed = false;
  try {
    await b.viewport(1280, 800, false);
    await b.goto(INDEX + "?rv=1#/home");
    await b.evaluate(`localStorage.setItem("lt10_profile", JSON.stringify({ v: 10, ui: "en", onboarded: true, name: "T", level: "A1", settings: { theme: "light" } }))`);
    await b.reload();
    const setup = JSON.stringify(WORDS.map(([key, art, en]) => ({ key, art, en, ar: "", e: "", level: "A1" })));
    await b.evaluate(`(() => { const A = window.LT_APP; A.P.seen = {}; A.P.deck = {};
      const today = A.today(); ${setup}.forEach((w) => { A.P.deck[w.key] = { art: w.art, en: w.en, ar: "", e: "", level: "A1", box: 1, due: today, seen: 0, ok: 0 }; }); })()`);
    const seenTriples = new Map();
    const counts = { mcq: 0, mcqRepeat: 0, article: 0, articleRepeat: 0, spell: 0, spellRepeat: 0, gap: 0, types: {} };
    const perWord = {};
    for (let run = 1; run <= 20; run++) {
      const out = await b.evaluate(`(() => { const A = window.LT_APP; return A.reviewRun().steps.map((s) => {
          const word = s.srsKey || s.word; const type = s.type === "article" ? "article" : s.type === "type" ? "spell" : (s.seenKey || "").split(":").pop();
          const optKey = s.optKey || null; const seenKey = s.seenKey;
          // mirror what check() records after an answer
          A.markSeen(seenKey); if (word && seenKey !== "w:" + word) A.markSeen("w:" + word); if (optKey) A.markSeen(optKey);
          return { word, type, optKey, opts: (s.opts || []).slice().sort().join("|") };
        }); })()`);
      if (out.length !== 12) { console.log(`run ${run}: ${out.length} questions (expected 12)`); }
      for (const s of out) {
        counts.types[s.type] = (counts.types[s.type] || 0) + 1;
        perWord[s.word] = (perWord[s.word] || 0) + 1;
        const id = s.word + "|" + s.type + "|" + (s.optKey ? s.optKey : "fixed");
        if (s.type === "article") counts.article++; else if (s.type === "spell") counts.spell++; else if (s.type === "gap") counts.gap++; else counts.mcq++;
        if (seenTriples.has(id)) {
          if (s.type === "article") counts.articleRepeat++; else if (s.type === "spell") counts.spellRepeat++; else counts.mcqRepeat++;
        }
        seenTriples.set(id, true);
      }
    }
    const errs = b.takeLogs();
    console.log("question types used:", JSON.stringify(counts.types));
    console.log(`repeats of (word, type, option set): multiple-choice ${counts.mcqRepeat} of ${counts.mcq}, article ${counts.articleRepeat} of ${counts.article}, spelling ${counts.spellRepeat} of ${counts.spell}`);
    console.log("reviews per word over 20 runs: min " + Math.min(...Object.values(perWord)) + ", max " + Math.max(...Object.values(perWord)));
    console.log("console errors:", errs.length ? errs.join(" | ") : "none");
    failed = counts.mcqRepeat > 0 || errs.length > 0;
  } catch (e) {
    console.log("EXCEPTION " + e.message); failed = true;
  } finally { b.close(); }
  process.exit(failed ? 1 : 0);
})();

