// Builds app/js/open-data.js from Tatoeba (CC BY 2.0 FR) and Kaikki/Wiktionary (CC BY-SA 4.0).
// Dev only. Usage: node tools/import-open-data.cjs   (expects decompressed files in tools/data/)
const fs = require("node:fs");
const path = require("node:path");
const readline = require("node:readline");

const D = path.join(__dirname, "data");
const OUT = path.join(__dirname, "..", "app", "js", "open-data.js");
const LEVELS = ["A1", "A2", "B1", "B2", "C1"];
const PER_LEVEL = 1200; // sentences per level
const NOUNS = 2500, VERBS = 600;

function readTsv(file, fn) {
  return new Promise((res) => {
    const rl = readline.createInterface({ input: fs.createReadStream(path.join(D, file), "utf8"), crlfDelay: Infinity });
    rl.on("line", (l) => fn(l.split("\t"))); rl.on("close", res);
  });
}
const tokens = (s) => s.match(/[\p{L}]+(?:-[\p{L}]+)*/gu) || [];
const lc = (w) => w.toLowerCase();

(async () => {
  // ---- Tatoeba
  const de = new Map();
  await readTsv("deu_sentences.tsv", ([id, , s]) => { if (s) de.set(id, s.trim()); });
  const deEn = new Map(), deAr = new Map();
  await readTsv("deu-eng_links.tsv", ([a, b]) => { if (de.has(a) && !deEn.has(a)) deEn.set(a, b); });
  await readTsv("deu-ara_links.tsv", ([a, b]) => { if (de.has(a) && !deAr.has(a)) deAr.set(a, b); });
  const needEn = new Set(deEn.values()), needAr = new Set(deAr.values());
  const en = new Map(), ar = new Map();
  await readTsv("eng_sentences.tsv", ([id, , s]) => { if (needEn.has(id)) en.set(id, s); });
  await readTsv("ara_sentences.tsv", ([id, , s]) => { if (needAr.has(id)) ar.set(id, s); });

  // word frequency over the whole German corpus
  const freq = new Map();
  const capFreq = new Map(); // capitalised, not sentence-initial: real nouns
  for (const s of de.values()) tokens(s).forEach((w, i) => {
    freq.set(lc(w), (freq.get(lc(w)) || 0) + 1);
    if (i > 0 && /^\p{Lu}/u.test(w)) capFreq.set(w, (capFreq.get(w) || 0) + 1);
  });
  const capRank = new Map([...capFreq.entries()].filter(([w, n]) => n >= 3 && n * 2 >= (freq.get(lc(w)) || 0)).sort((a, b) => b[1] - a[1]).map(([w], i) => [w, i + 1]));
  const rank = new Map([...freq.entries()].sort((a, b) => b[1] - a[1]).map(([w], i) => [w, i + 1]));

  // candidates: translated, 3..16 words, clean punctuation, no names-ish quotes/digits, Tom/Mary heavy corpus trimmed
  const cands = [];
  const seenText = new Set();
  for (const [id, s] of de) {
    const enId = deEn.get(id); if (!enId || !en.has(enId)) continue;
    if (!/^[\p{Lu}„"]/u.test(s) || !/[.!?]$/.test(s) || /[0-9()\[\]{}<>/\\@#*_;:]/.test(s)) continue;
    const tk = tokens(s); if (tk.length < 3 || tk.length > 16) continue;
    if (/\b(Tom|Maria|Mary|Toms|Marias)\b/.test(s) && Math.random() < 0.75) continue; // corpus is Tom-heavy
    const key = lc(s).replace(/[^\p{L} ]/gu, ""); if (seenText.has(key)) continue; seenText.add(key);
    const ranks = tk.map((w) => rank.get(lc(w)) || 1e6).sort((a, b) => a - b);
    const hard = ranks[Math.floor(ranks.length * 0.9) === ranks.length ? ranks.length - 1 : Math.floor(ranks.length * 0.9)];
    // difficulty score: rarity of the hardest words + length
    const score = Math.log10(hard + 10) * 10 + tk.length * 1.2;
    cands.push({ id, s, en: en.get(enId), ar: deAr.has(id) ? ar.get(deAr.get(id)) || "" : "", n: tk.length, score });
  }
  cands.sort((a, b) => a.score - b.score);
  // level bands by quantile of score
  const band = (i) => LEVELS[Math.min(4, Math.floor((i / cands.length) * 5))];
  const byLv = { A1: [], A2: [], B1: [], B2: [], C1: [] };
  cands.forEach((c, i) => byLv[band(i)].push(c));
  // keep sentences with Arabic first, then a spread sample
  const sentences = [];
  for (const lv of LEVELS) {
    const L = byLv[lv];
    const withAr = L.filter((c) => c.ar), rest = L.filter((c) => !c.ar);
    const step = Math.max(1, Math.floor(rest.length / PER_LEVEL));
    const pick = withAr.slice(0, PER_LEVEL / 3);
    for (let i = 0; i < rest.length && pick.length < PER_LEVEL; i += step) pick.push(rest[i]);
    pick.forEach((c) => sentences.push([lv, c.s, c.en, c.ar, Number(c.id)]));
  }

  // ---- Kaikki nouns + verbs, ranked by Tatoeba frequency
  const nouns = new Map(), verbs = new Map();
  const rl = readline.createInterface({ input: fs.createReadStream(path.join(D, "kaikki.org-dictionary-German.jsonl"), "utf8"), crlfDelay: Infinity });
  for await (const line of rl) {
    if (!line.includes('"pos": "noun"') && !line.includes('"pos": "verb"')) continue;
    let e; try { e = JSON.parse(line); } catch { continue; }
    const w = e.word; if (!w || /[\s0-9.]/.test(w)) continue;
    const r = e.pos === "noun" ? capRank.get(w) : rank.get(lc(w)); if (!r || r > 20000) continue;
    if (e.pos === "verb" && ["einen", "meinen", "seinen", "deinen", "keinen", "allen"].includes(w)) continue;
    let gloss = (e.senses || []).filter((s) => !(s.tags || []).some((x) => /obsolete|archaic|dialectal|rare|form-of|vulgar|slang|offensive|derogatory/.test(x)))
      .map((s) => (s.glosses || [])[0]).find((g) => g && g.length < 40 && !/^(plural|genitive|dative|inflection|alternative|forms |used )/i.test(g) && !/ of [\p{L}]+$/u.test(g));
    if (!gloss) continue;
    for (let k = 0; k < 3; k++) gloss = gloss.replace(/\s*\([^()]*\)/g, "");
    gloss = gloss.replace(/[()]/g, "").split(/[,;]/)[0].replace(/\.$/, "").trim();
    gloss = { können: "can, to be able to", müssen: "must, to have to", werden: "to become", dürfen: "may, to be allowed to", sollen: "should, to be supposed to", wollen: "to want", mögen: "to like" }[w] || gloss;
    if (!gloss || gloss.length < 2) continue;
    const ht = (e.head_templates || [])[0] || {};
    if (e.pos === "noun" && ht.name === "de-noun" && /^\p{Lu}/u.test(w) && !nouns.has(w)) {
      const g = String((ht.args || {})["1"] || "").split(/[,.]/)[0];
      const art = { m: "der", f: "die", n: "das" }[g]; if (!art) continue;
      const pl = ((e.forms || []).find((f) => f.tags && f.tags.length === 1 && f.tags[0] === "plural") || {}).form || "";
      if (pl === "-" || /\s/.test(pl)) continue;
      nouns.set(w, [w, art, pl, gloss, r]);
    } else if (e.pos === "verb" && ht.name === "de-verb" && /^\p{Ll}+en$/u.test(w) && !verbs.has(w)) {
      const x = ht.expansion || "";
      const m3 = x.match(/third-person singular present ([\p{L}]+)/u), mp = x.match(/past tense ([\p{L}]+)/u),
        pp = x.match(/past participle ([\p{L}]+)/u), aux = x.match(/auxiliary (haben|sein)/);
      if (!m3 || !mp || !pp || !aux) continue;
      verbs.set(w, [w, m3[1], mp[1], pp[1], aux[1], gloss, r]);
    }
  }
  const lvOf = (r) => (r <= 800 ? "A1" : r <= 2000 ? "A2" : r <= 4500 ? "B1" : r <= 9000 ? "B2" : "C1");
  const lvN = (r) => (r <= 300 ? "A1" : r <= 800 ? "A2" : r <= 1600 ? "B1" : r <= 2400 ? "B2" : "C1");
  const nounList = [...nouns.values()].sort((a, b) => a[4] - b[4]).slice(0, NOUNS).map(([w, a, p, g, r]) => [w, a, p, g, lvN(r)]);
  const verbList = [...verbs.values()].sort((a, b) => a[6] - b[6]).slice(0, VERBS).map(([w, s3, pt, pp, aux, g, r]) => [w, s3, pt, pp, aux, g, lvOf(r)]);

  const js = `/* Generated by tools/import-open-data.cjs — do not edit by hand.
   Sentences: Tatoeba (https://tatoeba.org), CC BY 2.0 FR. Sentence ids kept for attribution.
   Nouns/verbs: Wiktionary via kaikki.org, CC BY-SA 4.0; this word data is shared under the same licence.
   Formats: s = [level, de, en, ar, tatoebaId]; n = [noun, article, plural, en, level]; v = [inf, 3sg, praet, pp, aux, en, level] */
window.LT_OPEN = ${JSON.stringify({ built: new Date().toISOString().slice(0, 10), s: sentences, n: nounList, v: verbList })};
`;
  fs.writeFileSync(OUT, js);
  const ara = sentences.filter((s) => s[3]).length;
  console.log(`sentences ${sentences.length} (${ara} with Arabic), nouns ${nounList.length}, verbs ${verbList.length}, ${(js.length / 1048576).toFixed(2)} MB`);
})();
