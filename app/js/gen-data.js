/* ==========================================================================
   Lesan – grammar generator data (Phase 1). Hand-checked tables.
   Every generated drill is only as correct as these rows: change a row, re-run tools/test-gen.cjs.
   Genders: m · f · n · pl. Levels: A1 … C1. Verb forms: ich, du, er, wir, ihr, sie.
   ========================================================================== */
(function (root) {
  "use strict";
  const noun = (w, g, pl, gen, lvl, en) => ({ w, g, pl, gen: gen || null, lvl, en });
  const verb = (inf, pres, praet, pp, aux, irr, obj, perf, lvl, en) => ({ inf, pres, praet, pp, aux, irr, obj, perf, lvl, en });

  root.LT_GEN_DATA = {
    /* singular nouns with plural and genitive (m/n) forms; "Leute" is the only plural-only entry */
    nouns: [
      noun("Tisch", "m", "Tische", "Tisches", "A1", "table"), noun("Stuhl", "m", "Stühle", "Stuhls", "A1", "chair"),
      noun("Mann", "m", "Männer", "Mannes", "A1", "man"), noun("Freund", "m", "Freunde", "Freundes", "A1", "friend"),
      noun("Bus", "m", "Busse", "Busses", "A1", "bus"), noun("Park", "m", "Parks", "Parks", "A1", "park"),
      noun("Computer", "m", "Computer", "Computers", "A1", "computer"), noun("Garten", "m", "Gärten", "Gartens", "A1", "garden"),
      noun("Zug", "m", "Züge", "Zuges", "A1", "train"), noun("Arzt", "m", "Ärzte", "Arztes", "A1", "doctor"),
      noun("Lehrer", "m", "Lehrer", "Lehrers", "A1", "teacher"), noun("Hund", "m", "Hunde", "Hundes", "A1", "dog"),
      noun("Film", "m", "Filme", "Films", "A1", "film"), noun("Winter", "m", "Winter", "Winters", "A1", "winter"),
      noun("Sommer", "m", "Sommer", "Sommers", "A1", "summer"), noun("Brief", "m", "Briefe", "Briefes", "A2", "letter"),
      noun("Schlüssel", "m", "Schlüssel", "Schlüssels", "A2", "key"), noun("Ausflug", "m", "Ausflüge", "Ausflugs", "A2", "trip"),
      noun("Wagen", "m", "Wagen", "Wagens", "A2", "car"), noun("Preis", "m", "Preise", "Preises", "A2", "price"),
      noun("Urlaub", "m", "Urlaube", "Urlaubs", "A2", "holiday"), noun("Termin", "m", "Termine", "Termins", "B1", "appointment"),
      noun("Vertrag", "m", "Verträge", "Vertrages", "B1", "contract"), noun("Boden", "m", "Böden", "Bodens", "B1", "floor"),
      noun("Regen", "m", "Regen", "Regens", "B1", "rain"),

      noun("Frau", "f", "Frauen", null, "A1", "woman"), noun("Küche", "f", "Küchen", null, "A1", "kitchen"),
      noun("Schule", "f", "Schulen", null, "A1", "school"), noun("Tasche", "f", "Taschen", null, "A1", "bag"),
      noun("Wohnung", "f", "Wohnungen", null, "A1", "flat"), noun("Stadt", "f", "Städte", null, "A1", "city"),
      noun("Blume", "f", "Blumen", null, "A1", "flower"), noun("Straße", "f", "Straßen", null, "A1", "street"),
      noun("Lampe", "f", "Lampen", null, "A1", "lamp"), noun("Hand", "f", "Hände", null, "A1", "hand"),
      noun("Nacht", "f", "Nächte", null, "A1", "night"), noun("Tür", "f", "Türen", null, "A1", "door"),
      noun("Mutter", "f", "Mütter", null, "A1", "mother"), noun("Wand", "f", "Wände", null, "A1", "wall"),
      noun("Arbeit", "f", "Arbeiten", null, "A2", "work"), noun("Zeitung", "f", "Zeitungen", null, "A2", "newspaper"),
      noun("Kirche", "f", "Kirchen", null, "A2", "church"), noun("Reise", "f", "Reisen", null, "A2", "journey"),
      noun("Universität", "f", "Universitäten", null, "B1", "university"), noun("Entscheidung", "f", "Entscheidungen", null, "B1", "decision"),
      noun("Ausbildung", "f", "Ausbildungen", null, "B1", "training"), noun("Gesellschaft", "f", "Gesellschaften", null, "B2", "society"),
      noun("Regierung", "f", "Regierungen", null, "B2", "government"),

      noun("Kind", "n", "Kinder", "Kindes", "A1", "child"), noun("Haus", "n", "Häuser", "Hauses", "A1", "house"),
      noun("Auto", "n", "Autos", "Autos", "A1", "car"), noun("Buch", "n", "Bücher", "Buches", "A1", "book"),
      noun("Fenster", "n", "Fenster", "Fensters", "A1", "window"), noun("Bett", "n", "Betten", "Bettes", "A1", "bed"),
      noun("Land", "n", "Länder", "Landes", "A1", "country"), noun("Kleid", "n", "Kleider", "Kleides", "A1", "dress"),
      noun("Jahr", "n", "Jahre", "Jahres", "A1", "year"), noun("Brot", "n", "Brote", "Brotes", "A1", "bread"),
      noun("Fahrrad", "n", "Fahrräder", "Fahrrads", "A1", "bicycle"), noun("Geschenk", "n", "Geschenke", "Geschenkes", "A2", "gift"),
      noun("Problem", "n", "Probleme", "Problems", "A2", "problem"), noun("Museum", "n", "Museen", "Museums", "A2", "museum"),
      noun("Ticket", "n", "Tickets", "Tickets", "A2", "ticket"), noun("Thema", "n", "Themen", "Themas", "B1", "topic"),
      noun("Ergebnis", "n", "Ergebnisse", "Ergebnisses", "B1", "result"), noun("Angebot", "n", "Angebote", "Angebotes", "B1", "offer"),
      noun("Gericht", "n", "Gerichte", "Gerichtes", "B1", "dish"), noun("Vorteil", "n", "Vorteile", "Vorteils", "B2", "advantage"),
      noun("Konzept", "n", "Konzepte", "Konzepts", "B2", "concept"), noun("Gebiet", "n", "Gebiete", "Gebietes", "B2", "area"),

      noun("Leute", "pl", "Leute", null, "A1", "people"),
    ],
    /* stems chosen so that the ending is added plainly (no e-dropping stems such as teuer, dunkel) */
    adjectives: [
      ["klein", "A1", "small"], ["neu", "A1", "new"], ["groß", "A1", "big"], ["gut", "A1", "good"], ["alt", "A1", "old"],
      ["schön", "A1", "beautiful"], ["lang", "A1", "long"], ["kalt", "A1", "cold"], ["warm", "A1", "warm"],
      ["jung", "A1", "young"], ["nett", "A1", "nice"], ["billig", "A1", "cheap"], ["freundlich", "A1", "friendly"],
      ["schnell", "A1", "fast"], ["frei", "A1", "free"], ["modern", "A2", "modern"], ["interessant", "A2", "interesting"],
      ["wichtig", "A2", "important"], ["schwer", "A2", "heavy/difficult"], ["leicht", "A2", "light/easy"],
      ["hell", "A2", "bright"], ["frisch", "A2", "fresh"], ["ruhig", "A2", "quiet"], ["bequem", "A2", "comfortable"],
    ].map(([stem, lvl, en]) => ({ stem, lvl, en })),

    /* pres = ich, du, er, wir, ihr, sie. Irregular = the present stem changes (e.g. isst, fährt) */
    verbs: [
      verb("sein", ["bin", "bist", "ist", "sind", "seid", "sind"], "war", "gewesen", "s", true, "müde", "in der Schule", "A1", "be"),
      verb("haben", ["habe", "hast", "hat", "haben", "habt", "haben"], "hatte", "gehabt", "h", true, "Zeit", "keine Zeit", "A1", "have"),
      verb("werden", ["werde", "wirst", "wird", "werden", "werdet", "werden"], "wurde", "geworden", "s", true, "Lehrer", "Lehrer", "A2", "become"),
      verb("gehen", ["gehe", "gehst", "geht", "gehen", "geht", "gehen"], "ging", "gegangen", "s", true, "nach Hause", "in die Stadt", "A1", "go"),
      verb("fahren", ["fahre", "fährst", "fährt", "fahren", "fahrt", "fahren"], "fuhr", "gefahren", "s", true, "mit dem Zug", "mit dem Bus", "A1", "drive"),
      verb("kommen", ["komme", "kommst", "kommt", "kommen", "kommt", "kommen"], "kam", "gekommen", "s", true, "aus Jordanien", "aus der Schule", "A1", "come"),
      verb("fliegen", ["fliege", "fliegst", "fliegt", "fliegen", "fliegt", "fliegen"], "flog", "geflogen", "s", true, "nach Berlin", "nach Berlin", "A2", "fly"),
      verb("laufen", ["laufe", "läufst", "läuft", "laufen", "lauft", "laufen"], "lief", "gelaufen", "s", true, "im Park", "im Park", "A2", "run"),
      verb("bleiben", ["bleibe", "bleibst", "bleibt", "bleiben", "bleibt", "bleiben"], "blieb", "geblieben", "s", false, "zu Hause", "zu Hause", "A2", "stay"),
      verb("essen", ["esse", "isst", "isst", "essen", "esst", "essen"], "aß", "gegessen", "h", true, "Pizza", "Pizza", "A1", "eat"),
      verb("lesen", ["lese", "liest", "liest", "lesen", "lest", "lesen"], "las", "gelesen", "h", true, "ein Buch", "ein Buch", "A1", "read"),
      verb("sehen", ["sehe", "siehst", "sieht", "sehen", "seht", "sehen"], "sah", "gesehen", "h", true, "einen Film", "einen Film", "A1", "see"),
      verb("geben", ["gebe", "gibst", "gibt", "geben", "gebt", "geben"], "gab", "gegeben", "h", true, "dem Kind ein Buch", "dem Kind ein Buch", "A2", "give"),
      verb("nehmen", ["nehme", "nimmst", "nimmt", "nehmen", "nehmt", "nehmen"], "nahm", "genommen", "h", true, "den Bus", "den Bus", "A2", "take"),
      verb("schlafen", ["schlafe", "schläfst", "schläft", "schlafen", "schlaft", "schlafen"], "schlief", "geschlafen", "h", true, "lange", "lange", "A2", "sleep"),
      verb("helfen", ["helfe", "hilfst", "hilft", "helfen", "helft", "helfen"], "half", "geholfen", "h", true, "dem Freund", "dem Freund", "A2", "help"),
      verb("sprechen", ["spreche", "sprichst", "spricht", "sprechen", "sprecht", "sprechen"], "sprach", "gesprochen", "h", true, "mit dem Lehrer", "mit dem Lehrer", "B1", "speak"),
      verb("treffen", ["treffe", "triffst", "trifft", "treffen", "trefft", "treffen"], "traf", "getroffen", "h", true, "meine Freunde", "meine Freunde", "A2", "meet"),
      verb("waschen", ["wasche", "wäschst", "wäscht", "waschen", "wascht", "waschen"], "wusch", "gewaschen", "h", true, "das Auto", "das Auto", "B1", "wash"),
      verb("trinken", ["trinke", "trinkst", "trinkt", "trinken", "trinkt", "trinken"], "trank", "getrunken", "h", false, "Tee", "Tee", "A1", "drink"),
      verb("schreiben", ["schreibe", "schreibst", "schreibt", "schreiben", "schreibt", "schreiben"], "schrieb", "geschrieben", "h", false, "einen Brief", "einen Brief", "A2", "write"),
      verb("stehen", ["stehe", "stehst", "steht", "stehen", "steht", "stehen"], "stand", "gestanden", "h", false, "am Fenster", "am Fenster", "A2", "stand"),
      verb("kaufen", ["kaufe", "kaufst", "kauft", "kaufen", "kauft", "kaufen"], "kaufte", "gekauft", "h", false, "Brot", "Brot", "A1", "buy"),
      verb("machen", ["mache", "machst", "macht", "machen", "macht", "machen"], "machte", "gemacht", "h", false, "das Essen", "das Essen", "A1", "make"),
      verb("spielen", ["spiele", "spielst", "spielt", "spielen", "spielt", "spielen"], "spielte", "gespielt", "h", false, "Fußball", "Fußball", "A1", "play"),
      verb("lernen", ["lerne", "lernst", "lernt", "lernen", "lernt", "lernen"], "lernte", "gelernt", "h", false, "Deutsch", "Deutsch", "A1", "learn"),
      verb("wohnen", ["wohne", "wohnst", "wohnt", "wohnen", "wohnt", "wohnen"], "wohnte", "gewohnt", "h", false, "in Berlin", "in Berlin", "A1", "live"),
      verb("arbeiten", ["arbeite", "arbeitest", "arbeitet", "arbeiten", "arbeitet", "arbeiten"], "arbeitete", "gearbeitet", "h", false, "im Büro", "im Büro", "A1", "work"),
      verb("kochen", ["koche", "kochst", "kocht", "kochen", "kocht", "kochen"], "kochte", "gekocht", "h", false, "Suppe", "Suppe", "A1", "cook"),
      /* modals: no Partizip II, so they never appear in Perfekt or Präteritum drills */
      verb("können", ["kann", "kannst", "kann", "können", "könnt", "können"], "konnte", null, "h", true, "gut Deutsch sprechen", null, "A2", "can"),
      verb("müssen", ["muss", "musst", "muss", "müssen", "müsst", "müssen"], "musste", null, "h", true, "heute arbeiten", null, "A2", "must"),
      verb("wollen", ["will", "willst", "will", "wollen", "wollt", "wollen"], "wollte", null, "h", true, "ins Kino gehen", null, "A2", "want"),
      verb("sollen", ["soll", "sollst", "soll", "sollen", "sollt", "sollen"], "sollte", null, "h", true, "mehr Obst essen", null, "B1", "should"),
      verb("dürfen", ["darf", "darfst", "darf", "dürfen", "dürft", "dürfen"], "durfte", null, "h", true, "hier parken", null, "B1", "may"),
    ],
    /* passive: Partizip II of transitive verbs */
    passive: [
      { inf: "bauen", pp: "gebaut" }, { inf: "öffnen", pp: "geöffnet" }, { inf: "reparieren", pp: "repariert" },
      { inf: "schreiben", pp: "geschrieben" }, { inf: "kaufen", pp: "gekauft" }, { inf: "machen", pp: "gemacht" },
      { inf: "waschen", pp: "gewaschen" }, { inf: "verkaufen", pp: "verkauft" },
    ],
    /* Konjunktiv II: ich-forms. tpl has one gap; the correct answer is k2 */
    konjII: [
      { lvl: "B2", inf: "haben", k2: "hätte", ind: "hatte", pres: "habe", alt: "hättest", tpl: "Wenn ich mehr Zeit ___, würde ich öfter reisen." },
      { lvl: "B2", inf: "sein", k2: "wäre", ind: "war", pres: "bin", alt: "wärst", tpl: "Wenn ich reich ___, würde ich um die Welt reisen." },
      { lvl: "B2", inf: "können", k2: "könnte", ind: "konnte", pres: "kann", alt: "könntest", tpl: "Wenn ich mehr übte, ___ ich besser Deutsch sprechen." },
      { lvl: "B2", inf: "müssen", k2: "müsste", ind: "musste", pres: "muss", alt: "müsstest", tpl: "Wenn es regnete, ___ ich zu Hause bleiben." },
      { lvl: "B2", inf: "kommen", k2: "käme", ind: "kam", pres: "komme", alt: "kämst", tpl: "Wenn ich früher ___, würde ich dir helfen." },
      { lvl: "C1", inf: "wissen", k2: "wüsste", ind: "wusste", pres: "weiß", alt: "wüsstest", tpl: "Wenn ich das ___, würde ich dir sofort helfen." },
    ],
    /* relative clauses: the verb (ich-form) decides the case of the relative pronoun */
    relVerbs: [
      { inf: "vertrauen", ich: "vertraue", cas: "dat" }, { inf: "helfen", ich: "helfe", cas: "dat" },
      { inf: "danken", ich: "danke", cas: "dat" }, { inf: "gehören", ich: "gehöre", cas: "dat" },
      { inf: "sehen", ich: "sehe", cas: "acc" }, { inf: "kaufen", ich: "kaufe", cas: "acc" },
      { inf: "besuchen", ich: "besuche", cas: "acc" }, { inf: "kennen", ich: "kenne", cas: "acc" },
    ],
    /* genitive prepositions with a short clause that makes the sentence complete */
    genPreps: [
      { p: "wegen", clause: "blieben wir zu Hause" }, { p: "trotz", clause: "gingen wir spazieren" },
      { p: "während", clause: "schliefen die Kinder" }, { p: "statt", clause: "fuhren wir mit dem Zug" },
      { p: "innerhalb", clause: "war die Arbeit fertig" }, { p: "außerhalb", clause: "gab es kaum Busse" },
    ],
  };
})(window);
