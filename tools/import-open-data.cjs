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
  const lowFreq = new Map(); // written in lower case: verbs (so the noun "Regen" does not rank the verb "regen")
  for (const s of de.values()) tokens(s).forEach((w, i) => {
    freq.set(lc(w), (freq.get(lc(w)) || 0) + 1);
    if (i > 0 && /^\p{Lu}/u.test(w)) capFreq.set(w, (capFreq.get(w) || 0) + 1);
    if (/^\p{Ll}/u.test(w)) lowFreq.set(w, (lowFreq.get(w) || 0) + 1);
  });
  const capRank = new Map([...capFreq.entries()].filter(([w, n]) => n >= 3 && n * 2 >= (freq.get(lc(w)) || 0)).sort((a, b) => b[1] - a[1]).map(([w], i) => [w, i + 1]));
  const rank = new Map([...freq.entries()].sort((a, b) => b[1] - a[1]).map(([w], i) => [w, i + 1]));
  const lowRank = new Map([...lowFreq.entries()].sort((a, b) => b[1] - a[1]).map(([w], i) => [w, i + 1]));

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
  // Every usable sense of every entry is a candidate; the meaning is chosen later from Tatoeba's English translations.
  const FIXED = { können: "can, to be able to", müssen: "must, to have to", werden: "to become", dürfen: "may, to be allowed to", sollen: "should, to be supposed to", wollen: "to want", mögen: "to like", haben: "to have", sein: "to be", lassen: "to let, to leave", finden: "to find", Frau: "woman", Milch: "milk", Wort: "word", Französisch: "French", Spanisch: "Spanish", Englisch: "English", Deutsch: "German",
    // hand-checked meanings for common words where the automatic choice was wrong or odd
    Grund: "reason", Katze: "cat", Sonne: "sun", Spiel: "game", Schlüssel: "key", Bahnhof: "train station", Kuchen: "cake", Mund: "mouth", Firma: "company",
    Klasse: "class", Regierung: "government", Gesellschaft: "society", Vogel: "bird", Arm: "arm", Insel: "island", Berg: "mountain", Stuhl: "chair",
    Fernseher: "television", Punkt: "point", Bein: "leg", Schmerz: "pain", Beziehung: "relationship", Verbrechen: "crime", Jahrhundert: "century",
    Mauer: "wall", Gewalt: "violence", Staat: "state", Stern: "star", Esel: "donkey", Ehefrau: "wife", Mittag: "noon", Glück: "luck", Kerl: "guy",
    Wäsche: "laundry", Ausland: "abroad", Fehler: "mistake", Gegenwart: "present", Vergangenheit: "past", Kampf: "fight", Anwalt: "lawyer", Mensch: "person",
    Zug: "train", Bild: "picture", Koffer: "suitcase", Sorge: "worry", Pause: "break", Menge: "amount", Flugzeug: "plane", Ehemann: "husband", Torte: "cake",
    Schwein: "pig", Ordnung: "order", Bauch: "belly", Nähe: "closeness", Kälte: "cold", Kiste: "box", Haufen: "pile", Lust: "desire", Wunde: "wound",
    fahren: "to drive, to go", glauben: "to believe", treffen: "to meet", stellen: "to put", sorgen: "to take care of", bitten: "to ask for",
    gleichen: "to resemble", studieren: "to study", heißen: "to be called", fehlen: "to be missing", umgehen: "to deal with", verlaufen: "to get lost",
    begreifen: "to understand", benutzen: "to use", hingehen: "to go there", schaffen: "to manage", fressen: "to eat (animals)", erfüllen: "to fulfil" };
  const SKIP = new Set(["Nein", "Rom", "blauen", "grünen", "erwachsen", "regen"]);
  const BAD_TAG = /obsolete|archaic|dialectal|rare|form-of|vulgar|slang|offensive|derogatory|historical|regional|Austria|Switzerland|colloquial|figurative|dated/;
  const cleanGloss = (g) => {
    if (!g) return "";
    for (let k = 0; k < 3; k++) g = g.replace(/\s*\([^()]*\)/g, "");
    g = g.replace(/[()]/g, "").split(/[;]/)[0].replace(/\.$/, "").trim();
    g = g.replace(/^causative of \S+:\s*/i, "").replace(/^(a|an|the) (?=\S)/i, "").replace(/\s*\/.*$/, "");
    g = g.split(/,\s*/)[0].trim(); // main term only: extra synonyms were often odd senses
    return g.length >= 2 && g.length <= 32 && !/^(plural|genitive|dative|inflection|alternative|forms? |used |agent noun|diminutive|female|abbreviation|initialism|synonym)/i.test(g) && !/ of [\p{L}]+$/u.test(g) ? g : "";
  };
  const firstForm = (s) => (s || "").split(/ or /)[0].trim();
  const nounC = new Map(), verbC = new Map(); // word -> [{ gloss, art, pl } | { gloss, s3, pt, pp, aux }]
  const rl = readline.createInterface({ input: fs.createReadStream(path.join(D, "kaikki.org-dictionary-German.jsonl"), "utf8"), crlfDelay: Infinity });
  for await (const line of rl) {
    if (!line.includes('"pos": "noun"') && !line.includes('"pos": "verb"')) continue;
    let e; try { e = JSON.parse(line); } catch { continue; }
    const w = e.word; if (!w || /[\s0-9.]/.test(w)) continue;
    if (SKIP.has(w)) continue;
    const r = e.pos === "noun" ? capRank.get(w) : lowRank.get(w); if (!r || r > 20000) continue;
    if (e.pos === "verb" && ["einen", "meinen", "seinen", "deinen", "keinen", "allen", "unseren", "euren", "ihren"].includes(w)) continue;
    const senses = (e.senses || []).filter((s) => !(s.tags || []).some((x) => BAD_TAG.test(x)));
    const nonRefl = senses.filter((s) => !(s.tags || []).includes("reflexive"));
    const glosses = [...new Set((e.pos === "verb" && nonRefl.length ? nonRefl : senses).map((s) => cleanGloss((s.glosses || [])[0])).filter(Boolean))];
    if (FIXED[w]) glosses.unshift(FIXED[w]);
    if (!glosses.length) continue;
    const ht = (e.head_templates || [])[0] || {};
    if (e.pos === "noun" && ht.name === "de-noun" && /^\p{Lu}/u.test(w)) {
      const g = String((ht.args || {})["1"] || "").split(/[,.]/)[0];
      const art = { m: "der", f: "die", n: "das" }[g]; if (!art) continue;
      const pl = ((e.forms || []).find((f) => f.tags && f.tags.length === 1 && f.tags[0] === "plural") || {}).form || "";
      if (pl === "-" || /\s/.test(pl)) continue;
      // a plural nobody uses ("Milchen") makes a bad question: keep it only if it occurs in the Tatoeba corpus
      const plUsed = !pl || pl === w || (capFreq.get(pl) || 0) + (freq.get(lc(pl)) || 0) > 0 ? pl : "";
      if (!nounC.has(w)) nounC.set(w, { r, c: [] });
      glosses.forEach((gl, i) => nounC.get(w).c.push({ gloss: gl, art, pl: plUsed, order: nounC.get(w).c.length + i }));
    } else if (e.pos === "verb" && ht.name === "de-verb" && /^\p{Ll}+en$/u.test(w)) {
      const x = ht.expansion || "";
      // up to the next comma, so separable verbs keep their particle: "kommt vor", "kam vor"
      const m3 = x.match(/third-person singular present ([^,)]+)/u), mp = x.match(/past tense ([^,)]+)/u),
        pp = x.match(/past participle ([^,)]+)/u), aux = x.match(/auxiliary (haben|sein)(?: or (haben|sein))?/);
      if (!m3 || !mp || !pp || !aux) continue;
      const f = { s3: firstForm(m3[1]), pt: firstForm(mp[1]), pp: firstForm(pp[1]), aux: aux[2] ? "both" : aux[1] }; // "both": hat and ist are both right
      if (![f.s3, f.pt, f.pp].every((s) => /^\p{Ll}+( \p{Ll}+)?$/u.test(s))) continue;
      if (!verbC.has(w)) verbC.set(w, { r, c: [] });
      glosses.forEach((gl) => verbC.get(w).c.push(Object.assign({ gloss: gl, order: verbC.get(w).c.length }, f)));
    }
  }

  // ---- choose each word's meaning from the English translations of Tatoeba sentences that use the word
  const STOP = new Set("to the a an of be one oneself someone something somebody sth sb or and in on for with by at as out up off into from it its all get has have not you can now two very much any some way".split(" "));
  const formsOf = new Map(); // German token -> words it belongs to
  const addForm = (tok, w) => { if (!formsOf.has(tok)) formsOf.set(tok, new Set()); formsOf.get(tok).add(w); };
  nounC.forEach((v, w) => { addForm(w, w); v.c.forEach((c) => c.pl && addForm(c.pl, w)); });
  verbC.forEach((v, w) => { addForm(w, w); v.c.forEach((c) => (c.s3.includes(" ") ? [c.pp] : [c.s3, c.pt, c.pp]).forEach((f) => addForm(f, w))); }); // separable verbs: their short forms ("geht") belong to other verbs
  const evidence = new Map(); // word -> English sentences (max 300)
  for (const [id, s] of de) {
    const enId = deEn.get(id); if (!enId || !en.has(enId)) continue;
    const hit = new Set(); tokens(s).forEach((tk) => (formsOf.get(tk) || []).forEach((w) => hit.add(w)));
    hit.forEach((w) => { const a = evidence.get(w) || []; if (a.length < 300) { a.push(lc(en.get(enId))); evidence.set(w, a); } });
  }
  const stems = (gloss) => gloss.toLowerCase().split(/[^a-z]+/).filter((x) => x.length >= 2 && !STOP.has(x)).map((x) => (x.length > 6 ? x.slice(0, x.length - 2) : x.replace(/e$/, "")));
  // share of translations containing the gloss word plus a short ending ("come" matches "comes", "grou" no longer matches "group"); null = cannot judge
  const scoreOf = (gloss, ev) => { const st = stems(gloss); if (!st.length) return null; const re = st.map((x) => new RegExp("\\b" + x + "[a-z]{0,3}\\b")); return ev.filter((s) => re.some((r) => r.test(s))).length / ev.length; };
  const dropped = [];
  const choose = (w, v) => {
    if (FIXED[w]) return v.c.find((c) => c.gloss === FIXED[w]) || v.c[0];
    const ev = evidence.get(w) || [];
    if (ev.length < 5) return v.c[0]; // too little evidence: keep the dictionary's first sense
    // keep the dictionary's first meaning unless another one clearly matches the translations better
    let best = v.c[0], bs = scoreOf(best.gloss, ev); const s0 = bs == null ? 0 : bs;
    v.c.forEach((c) => { const s = scoreOf(c.gloss, ev); if (s != null && s > (bs || 0) && s > s0 + 0.1 && s >= s0 * 1.5) { bs = s; best = c; } });
    if (bs != null && ev.length >= 10 && bs < 0.03) { dropped.push(w + " (" + v.c[0].gloss + ", " + Math.round(bs * 100) + "%)"); return null; } // no meaning matches how the word is used
    return best;
  };
  const nouns = new Map(), verbs = new Map();
  nounC.forEach((v, w) => { const c = choose(w, v); if (c) nouns.set(w, [w, c.art, c.pl, c.gloss, v.r]); });
  verbC.forEach((v, w) => { const c = choose(w, v); if (c) verbs.set(w, [w, c.s3, c.pt, c.pp, c.aux, c.gloss, v.r]); });
  fs.mkdirSync(path.join(__dirname, "out"), { recursive: true }); fs.writeFileSync(path.join(__dirname, "out", "dropped-words.txt"), dropped.join("\n") + "\n");
  // verbs are banded by their place in the frequency list (100 most common = A1, …), since verb ranks are lower-case only
  const lvOf = (_, i) => (i < 100 ? "A1" : i < 250 ? "A2" : i < 400 ? "B1" : i < 520 ? "B2" : "C1");
  const lvN = (r) => (r <= 300 ? "A1" : r <= 800 ? "A2" : r <= 1600 ? "B1" : r <= 2400 ? "B2" : "C1");
  const nounList = [...nouns.values()].sort((a, b) => a[4] - b[4]).slice(0, NOUNS).map(([w, a, p, g, r]) => [w, a, p, g, lvN(r)]);
  const verbList = [...verbs.values()].sort((a, b) => a[6] - b[6]).slice(0, VERBS).map(([w, s3, pt, pp, aux, g, r], i) => [w, s3, pt, pp, aux, g, lvOf(r, i)]);

  const js = `/* Generated by tools/import-open-data.cjs — do not edit by hand.
   Sentences: Tatoeba (https://tatoeba.org), CC BY 2.0 FR. Sentence ids kept for attribution.
   Nouns/verbs: Wiktionary via kaikki.org, CC BY-SA 4.0; this word data is shared under the same licence.
   Formats: s = [level, de, en, ar, tatoebaId]; n = [noun, article, plural, en, level]; v = [inf, 3sg, praet, pp, aux (haben | sein | both), en, level] */
window.LT_OPEN = ${JSON.stringify({ built: new Date().toISOString().slice(0, 10), s: sentences, n: nounList, v: verbList })};
`;
  fs.writeFileSync(OUT, js);
  const ara = sentences.filter((s) => s[3]).length;
  console.log(`sentences ${sentences.length} (${ara} with Arabic), nouns ${nounList.length}, verbs ${verbList.length}, ${(js.length / 1048576).toFixed(2)} MB`);
})();
