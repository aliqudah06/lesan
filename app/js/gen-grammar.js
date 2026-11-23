/* ==========================================================================
   Lesan – template generators for grammar drills (Phase 1). Offline, no network.
   Each generator returns a drill in the shape the grammar screen already uses:
   { title, sentence, options, correct, explanation, level, gen, key } or null when the random
   choice cannot make a valid drill (the caller simply tries again).
   Rules every drill must pass (tools/test-gen.cjs): one gap "___", 4 unique options, correct ∈ options.
   ========================================================================== */
(function (root) {
  "use strict";
  const D = root.LT_GEN_DATA;
  const ORDER = ["A0", "A1", "A2", "B1", "B2", "C1"];
  const GAP = "___";
  const PRON = ["ich", "du", "er", "wir", "ihr", "sie"];
  const SUBJ = ["Ich", "Du", "Er", "Wir", "Ihr", "Sie"];
  const HABEN = ["habe", "hast", "hat", "haben", "habt", "haben"];
  const SEIN = ["bin", "bist", "ist", "sind", "seid", "sind"];
  const CASE_DE = { nom: "Nominativ", acc: "Akkusativ", dat: "Dativ", gen: "Genitiv" };
  const GENDER_DE = { m: "maskulin", f: "feminin", n: "neutral", pl: "Plural" };
  const KIND_DE = { def: "bestimmter Artikel", ind: "unbestimmter Artikel", none: "ohne Artikel" };

  /* tables: article, adjective endings, relative pronouns */
  const ART_DEF = {
    m: { nom: "der", acc: "den", dat: "dem", gen: "des" }, f: { nom: "die", acc: "die", dat: "der", gen: "der" },
    n: { nom: "das", acc: "das", dat: "dem", gen: "des" }, pl: { nom: "die", acc: "die", dat: "den", gen: "der" },
  };
  const ART_IND = {
    m: { nom: "ein", acc: "einen", dat: "einem", gen: "eines" }, f: { nom: "eine", acc: "eine", dat: "einer", gen: "einer" },
    n: { nom: "ein", acc: "ein", dat: "einem", gen: "eines" },
  };
  const ENDING = {
    def: { nom: { m: "e", f: "e", n: "e", pl: "en" }, acc: { m: "en", f: "e", n: "e", pl: "en" }, dat: { m: "en", f: "en", n: "en", pl: "en" }, gen: { m: "en", f: "en", n: "en", pl: "en" } },
    ind: { nom: { m: "er", f: "e", n: "es" }, acc: { m: "en", f: "e", n: "es" }, dat: { m: "en", f: "en", n: "en" }, gen: { m: "en", f: "en", n: "en" } },
    none: { nom: { m: "er", f: "e", n: "es", pl: "e" }, acc: { m: "en", f: "e", n: "es", pl: "e" }, dat: { m: "em", f: "er", n: "em", pl: "en" }, gen: { m: "en", f: "er", n: "en", pl: "er" } },
  };
  const REL = {
    m: { nom: "der", acc: "den", dat: "dem", gen: "dessen" }, f: { nom: "die", acc: "die", dat: "der", gen: "deren" },
    n: { nom: "das", acc: "das", dat: "dem", gen: "dessen" }, pl: { nom: "die", acc: "die", dat: "denen", gen: "deren" },
  };
  const ALL_REL = ["der", "den", "dem", "die", "das", "denen", "dessen", "deren"];
  const ALL_DEF = ["der", "die", "das", "den", "dem", "des"];
  const ALL_IND = ["ein", "eine", "einen", "einem", "einer", "eines"];
  const ENDINGS = ["e", "en", "em", "er", "es"];
  const PREP = { acc: ["für", "ohne", "durch", "gegen"], dat: ["mit", "aus", "bei", "nach", "seit", "von", "zu"] };
  const WECHSEL = ["in", "an", "auf", "unter", "über", "vor", "hinter", "neben", "zwischen"];

  /* ---------- small helpers ---------- */
  const lvIdx = (l) => ORDER.indexOf(l);
  const atMost = (item, lv) => lvIdx(item) >= 0 && lvIdx(item) <= lvIdx(lv);
  const pick = (rng, a) => a[Math.floor(rng() * a.length)];
  const unique = (a) => Array.from(new Set(a));
  const shuffle = (rng, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const hash = (s) => { let h = 5381; for (const c of String(s)) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0; return h.toString(36); };
  const nounsAt = (lv) => D.nouns.filter((n) => n.g !== "pl" && atMost(n.lvl, lv));
  const verbsAt = (lv) => D.verbs.filter((v) => atMost(v.lvl, lv));
  const adjsAt = (lv) => D.adjectives.filter((a) => atMost(a.lvl, lv));
  const verbOf = (inf) => D.verbs.find((v) => v.inf === inf) || null;

  /* three distractors: first from `primary`, then from `fallback`; all distinct and different from `correct` */
  function distractors(rng, correct, primary, fallback) {
    const first = shuffle(rng, unique(primary).filter((x) => x && x !== correct));
    const rest = shuffle(rng, unique(fallback || []).filter((x) => x && x !== correct && !first.includes(x)));
    const out = first.concat(rest).slice(0, 3);
    return out.length === 3 ? out : null;
  }
  function build(name, title, sentence, correct, dis, explanation, lv, rng) {
    if (!dis) return null;
    const opts = [correct, ...dis];
    if (new Set(opts).size !== 4 || opts.some((o) => !o || !String(o).trim())) return null;
    if (sentence.split(GAP).length !== 2) return null;
    return { title, sentence, options: shuffle(rng, opts), correct, explanation, level: lv, gen: name,
      key: "gen:" + name + ":" + hash(sentence + "|" + correct) };
  }

  /* ---------- public helpers (also used by the known-answer tests) ---------- */
  function article(g, cas, def) { const t = def ? ART_DEF : ART_IND; return (t[g] && t[g][cas]) || null; }
  function adjEnding(kind, cas, g) { return (ENDING[kind] && ENDING[kind][cas] && ENDING[kind][cas][g]) || null; }
  function relForm(g, cas) { return (REL[g] && REL[g][cas]) || null; }
  function verbForm(inf, i) { const v = verbOf(inf); return v ? v.pres[i] : null; }
  function helper(inf, i) { const v = verbOf(inf); return v ? (v.aux === "s" ? SEIN : HABEN)[i] : null; }

  /* ---------- generators ---------- */
  /* 1 · Präposition + Kasus (A1): für/ohne/durch/gegen (Akk), mit/aus/bei/nach/seit/von/zu (Dat) */
  function prepCase(lv, rng) {
    const cas = pick(rng, ["acc", "dat"]);
    const p = pick(rng, PREP[cas]);
    const n = pick(rng, nounsAt(lv));
    const def = rng() < 0.6;
    const correct = article(n.g, cas, def);
    const frame = cas === "acc" ? `Das ist ein Geschenk ${p} ${GAP} ${n.w}.` : `Er kommt ${p} ${GAP} ${n.w}.`;
    const fallback = def ? ALL_DEF : ALL_IND;
    const same = def ? Object.values(ART_DEF[n.g]) : Object.values(ART_IND[n.g]);
    return build("prepCase", "Präposition + Kasus", frame, correct, distractors(rng, correct, same, fallback),
      `${p} + ${CASE_DE[cas]}: ${p} ${correct} ${n.w}`, lv, rng);
  }

  /* 2 · Wechselpräposition (A2): wohin (Akk) oder wo (Dat) */
  function wechsel(lv, rng) {
    const p = pick(rng, WECHSEL);
    const n = pick(rng, nounsAt(lv));
    const wohin = rng() < 0.5;
    const cas = wohin ? "acc" : "dat";
    const correct = article(n.g, cas, true);
    const frame = wohin ? `Ich stelle die Tasche ${p} ${GAP} ${n.w}.` : `Die Tasche steht ${p} ${GAP} ${n.w}.`;
    const why = wohin ? `wohin? (Bewegung) → Akkusativ: ${p} ${correct} ${n.w}` : `wo? (Ort) → Dativ: ${p} ${correct} ${n.w}`;
    return build("wechsel", "Wechselpräposition: wo? / wohin?", frame, correct,
      distractors(rng, correct, Object.values(ART_DEF[n.g]), ALL_DEF), why, lv, rng);
  }

  /* 3 · Adjektivendungen (B1): Artikel-Typ × Kasus × Genus, Plural mit eingeschlossen */
  function adjEnd(lv, rng) {
    const adj = pick(rng, adjsAt(lv));
    const n = pick(rng, nounsAt(lv));
    const plural = rng() < 0.25;
    const g = plural ? "pl" : n.g;
    const cas = pick(rng, ["nom", "acc", "dat", "gen"]);
    let kind = pick(rng, ["def", "ind", "none"]);
    if (plural && kind === "ind") kind = "def";
    const art = kind === "none" ? null : article(g, cas, kind === "def");
    if (kind !== "none" && !art) return null;
    const ending = adjEnding(kind, cas, g);
    if (!ending) return null;
    const nounForm = plural ? n.pl : (cas === "gen" && n.gen ? n.gen : n.w);
    const frame = { nom: `Hier ist ${art ? art + " " : ""}${adj.stem}${GAP} ${nounForm}.`, acc: `Ich sehe ${art ? art + " " : ""}${adj.stem}${GAP} ${nounForm}.`,
      dat: `Ich helfe ${art ? art + " " : ""}${adj.stem}${GAP} ${nounForm}.`, gen: `Wegen ${art ? art + " " : ""}${adj.stem}${GAP} ${nounForm}.` }[cas];
    const correct = "-" + ending;
    return build("adjEnd", "Adjektivendungen", frame, correct, distractors(rng, correct, [], ENDINGS.map((e) => "-" + e)),
      `${CASE_DE[cas]}, ${GENDER_DE[g]}, ${KIND_DE[kind]}: ${correct}`, lv, rng);
  }

  /* 4 · Präsens (A1): Person + Vokalwechsel + Modalverben */
  function present(lv, rng) {
    const v = pick(rng, verbsAt(lv));
    const i = Math.floor(rng() * 6);
    const correct = v.pres[i];
    const others = unique(v.pres).filter((x) => x !== correct);
    const frame = `${SUBJ[i]} ${GAP} ${v.obj}.`;
    return build("present", "Präsens", frame, correct, distractors(rng, correct, others, []),
      `${v.inf} · ${PRON[i]} → ${correct}${v.irr ? " (unregelmäßig)" : ""}`, lv, rng);
  }

  /* 5 · Perfekt: Hilfsverb haben/sein (A2) */
  function perfekt(lv, rng) {
    const v = pick(rng, verbsAt(lv).filter((x) => x.pp));
    const i = pick(rng, [0, 2, 3, 5]);
    const correct = helper(v.inf, i);
    const frame = `Gestern ${GAP} ${PRON[i]} ${v.perf} ${v.pp}.`;
    return build("perfekt", "Perfekt: Hilfsverb", frame, correct,
      distractors(rng, correct, [HABEN[i], SEIN[i]], [...HABEN, ...SEIN]),
      `${v.inf}: Perfekt mit ${v.aux === "s" ? "sein" : "haben"} → ${correct} ${v.pp}`, lv, rng);
  }

  /* 6 · Präteritum (B1) */
  function praet(lv, rng) {
    const v = pick(rng, verbsAt(lv).filter((x) => x.pp));
    const i = pick(rng, [0, 2, 5]);
    const correct = v.praet;
    const frame = `Gestern ${GAP} ${PRON[i]} ${v.perf}.`;
    return build("praet", "Präteritum", frame, correct, distractors(rng, correct, [v.pp, v.inf, v.pres[2]], []),
      `Präteritum von ${v.inf}: ${correct}`, lv, rng);
  }

  /* 7 · Passiv mit werden (B1): Präsens (heute) und Präteritum (gestern), Singular und Plural */
  function passive(lv, rng) {
    const pv = pick(rng, D.passive);
    const n = pick(rng, nounsAt(lv));
    const plural = rng() < 0.3;
    const time = pick(rng, ["heute", "gestern"]);
    const subj = plural ? n.pl : n.w;
    const art = plural ? "die" : article(n.g, "nom", true);
    const present = time === "heute";
    const correct = present ? (plural ? "werden" : "wird") : (plural ? "wurden" : "wurde");
    const frame = `${art.charAt(0).toUpperCase() + art.slice(1)} ${subj} ${GAP} ${time} ${pv.pp}.`;
    return build("passive", "Passiv mit werden", frame, correct,
      distractors(rng, correct, [], ["wird", "werden", "wurde", "wurden"]),
      `Passiv = werden + Partizip II (${pv.pp}). ${plural ? "Plural" : "Singular"}, ${present ? "Präsens" : "Präteritum"}: ${correct}`, lv, rng);
  }

  /* 8 · Konjunktiv II (B2) */
  function konjII(lv, rng) {
    const r = pick(rng, D.konjII.filter((x) => atMost(x.lvl, lv)));
    if (!r) return null;
    return build("konjII", "Konjunktiv II", r.tpl, r.k2, distractors(rng, r.k2, [r.ind, r.pres, r.alt], []),
      `Konjunktiv II von ${r.inf}: ich ${r.k2} (nicht ${r.ind} oder ${r.pres}).`, lv, rng);
  }

  /* 9 · Relativpronomen (B1): der Kasus kommt vom Verb */
  function relative(lv, rng) {
    const rv = pick(rng, D.relVerbs);
    let g, ant;
    if (rng() < 0.85) {
      const n = pick(rng, nounsAt(lv));
      g = n.g; ant = `Das ist ${ART_IND[g].nom} ${n.w}`;
    } else {
      g = "pl"; ant = "Das sind Leute";
    }
    const correct = relForm(g, rv.cas);
    const frame = `${ant}, ${GAP} ich ${rv.ich}.`;
    return build("relative", "Relativpronomen", frame, correct, distractors(rng, correct, [], ALL_REL),
      `${rv.inf} + ${CASE_DE[rv.cas]}: ${correct} (${GENDER_DE[g]})`, lv, rng);
  }

  /* 10 · Genitivpräposition (B2): wegen, trotz, während, statt, innerhalb, außerhalb */
  function genitive(lv, rng) {
    const gp = pick(rng, D.genPreps);
    const n = pick(rng, nounsAt(lv));
    const correct = article(n.g, "gen", true);
    const noun = n.g === "f" ? n.w : (n.gen || n.w);
    const frame = `${gp.p.charAt(0).toUpperCase() + gp.p.slice(1)} ${GAP} ${noun}, ${gp.clause}.`;
    return build("genitive", "Genitivpräposition", frame, correct, distractors(rng, correct, [], ["des", "der", "dem", "den"]),
      `${gp.p} + Genitiv: ${gp.p} ${correct} ${noun}`, lv, rng);
  }

  const GENERATORS = {
    prepCase: { min: "A1", fn: prepCase }, present: { min: "A1", fn: present },
    wechsel: { min: "A2", fn: wechsel }, perfekt: { min: "A2", fn: perfekt },
    adjEnd: { min: "B1", fn: adjEnd }, praet: { min: "B1", fn: praet }, passive: { min: "B1", fn: passive }, relative: { min: "B1", fn: relative },
    konjII: { min: "B2", fn: konjII }, genitive: { min: "B2", fn: genitive },
  };

  /* names of generators that can run at this level */
  function eligible(lv) { return Object.keys(GENERATORS).filter((k) => atMost(GENERATORS[k].min, lv)); }
  /* one drill from a named generator; retries because a random choice can fail validation */
  function generate(name, lv, rng) {
    const G = GENERATORS[name];
    if (!G || !atMost(G.min, lv)) return null;
    for (let k = 0; k < 30; k++) { const d = G.fn(lv, rng); if (d) return d; }
    return null;
  }
  /* one drill from any eligible generator */
  function next(lv, rng) {
    const names = eligible(lv);
    for (let k = 0; k < 30 && names.length; k++) { const d = generate(pick(rng, names), lv, rng); if (d) return d; }
    return null;
  }

  root.LT_GEN = { ORDER, GENERATORS, eligible, generate, next, article, adjEnding, relForm, verbForm, helper, hash };
})(window);
