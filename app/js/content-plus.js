/* LeseTheorie Deutsch – content-plus.js
   Load AFTER content.js and extra.js and BEFORE app.js (app.js reads the globals at start-up).
   Mutates window.LT_CONTENT / window.LT_EXTRA in place:
   1. Grammar drills (A1–C1, ≥ 8 per level)
   2. Reading texts B2 ×2, C1 ×2 (LT_EXTRA.passages)
   3. Listening tracks B2 ×2, C1 ×2 (LT_CONTENT.listening)
   4. Arabic glosses (arWords) + Arabic question stems (arStems)
   5. Exam-prep drills: LT_EXTRA.examPrep = { rf, jnt }
   6. Safe data fixes for existing content (by id, guarded)
   Idempotent: loading it twice does not duplicate anything. */
(function () {
  "use strict";
  const C = window.LT_CONTENT, X = window.LT_EXTRA;
  if (!C || !X) return;
  X.arWords = X.arWords || {};
  X.arStems = X.arStems || {};
  X.passages = X.passages || [];

  const addById = (arr, item) => { if (!arr.some((x) => x && x.id === item.id)) arr.push(item); };
  const addDrill = (arr, d) => { if (!arr.some((x) => x && x.title === d.title)) arr.push(d); };
  const setIfMissing = (obj, map) => Object.keys(map).forEach((k) => { if (!obj[k]) obj[k] = map[k]; });
  const words = (paras) => paras.join(" ").split(/\s+/).filter((w) => /[A-Za-zÄÖÜäöüß0-9]/.test(w)).length;

  /* ================================================================ 1. GRAMMAR */
  const G = {
    A1: {
      caseDrills: [
        { title: "Akkusativ nach ‚haben‘ (A1)", sentence: "Ich habe ___ Bruder (der Bruder) und eine Schwester.", options: ["einen", "ein", "einem", "einer"], correct: "einen", explanation: "‚haben‘ verlangt ein Akkusativobjekt (Wen oder was habe ich?). Maskulin: ‚der Bruder‘ → ‚einen Bruder‘." },
        { title: "Präposition ‚für‘ + Akkusativ (A1)", sentence: "Das Geschenk ist für ___ Vater (der Vater).", options: ["meinen", "meinem", "mein", "meiner"], correct: "meinen", explanation: "‚für‘ steht immer mit dem Akkusativ. Maskulin: ‚mein Vater‘ → ‚für meinen Vater‘." },
        { title: "Verb mit Dativ: ‚helfen‘ (A1)", sentence: "Ich helfe ___ Mutter (die Mutter) in der Küche.", options: ["meiner", "meine", "meinen", "mein"], correct: "meiner", explanation: "‚helfen‘ verlangt den Dativ (Wem helfe ich?). Feminin: ‚meine Mutter‘ → ‚meiner Mutter‘." }
      ],
      verbDrills: [
        { title: "Modalverb ‚müssen‘ im Präsens (A1)", prompt: "Setze die richtige Form von ‚müssen‘ ein:", sentence: "Du _____ (müssen) heute noch deine Hausaufgaben machen.", options: ["musst", "muss", "müsst", "müssen"], correct: "musst", explanation: "2. Person Singular (du): du musst. Das zweite Verb (‚machen‘) steht im Infinitiv am Satzende." },
        { title: "Trennbare Verben: ‚aufstehen‘ (A1)", prompt: "Wähle die richtige Verbform:", sentence: "Ich _____ jeden Morgen um sieben Uhr auf. (aufstehen)", options: ["stehe", "aufstehe", "stehst", "steht"], correct: "stehe", explanation: "Bei trennbaren Verben steht der konjugierte Teil auf Position 2 (‚stehe‘), das Präfix ‚auf‘ geht ans Satzende." },
        { title: "Trennbare Verben: ‚einkaufen‘ (A1)", prompt: "Wähle die richtige Verbform:", sentence: "Am Samstag _____ wir im Supermarkt ein. (einkaufen)", options: ["kaufen", "einkaufen", "kauft", "kaufe"], correct: "kaufen", explanation: "‚wir‘ → ‚kaufen‘ auf Position 2; das Präfix ‚ein‘ steht am Ende: ‚Am Samstag kaufen wir im Supermarkt ein.‘" }
      ]
    },
    A2: {
      caseDrills: [
        { title: "Wechselpräposition ‚an‘: Wohin? → Akkusativ (A2)", sentence: "Ich hänge das Poster an ___ Wand (die Wand).", options: ["die", "der", "den", "dem"], correct: "die", explanation: "‚etwas hängen‘ + Richtung (Wohin hänge ich das Poster?) → Akkusativ. Feminin: ‚an die Wand‘." },
        { title: "Wechselpräposition ‚unter‘: Wo? → Dativ (A2)", sentence: "Die Katze schläft unter ___ Bett (das Bett).", options: ["dem", "das", "den", "der"], correct: "dem", explanation: "‚schlafen‘ beschreibt einen Ort ohne Bewegung (Wo?) → Dativ. Neutrum: ‚unter dem Bett‘." }
      ],
      verbDrills: [
        { title: "Perfekt mit ‚sein‘ (A2)", prompt: "Ergänze das Hilfsverb im Perfekt:", sentence: "Gestern _____ wir mit dem Zug nach Köln gefahren.", options: ["sind", "haben", "seid", "hat"], correct: "sind", explanation: "Verben der Bewegung von A nach B (fahren, gehen, fliegen) bilden das Perfekt mit ‚sein‘: wir sind gefahren." },
        { title: "Perfekt mit ‚haben‘ (A2)", prompt: "Ergänze das Hilfsverb im Perfekt:", sentence: "Am Wochenende _____ ich sehr lange geschlafen.", options: ["habe", "bin", "hat", "ist"], correct: "habe", explanation: "‚schlafen‘ ist keine Bewegung und keine Zustandsveränderung → Perfekt mit ‚haben‘: ich habe geschlafen." },
        { title: "Nebensatz mit ‚weil‘: Verb am Ende (A2)", prompt: "Wähle die richtige Wortstellung:", sentence: "Ich bleibe heute zu Hause, _____.", options: ["weil ich krank bin", "weil ich bin krank", "weil bin ich krank", "weil krank ich bin"], correct: "weil ich krank bin", explanation: "Im weil-Satz steht das konjugierte Verb am Ende: ‚…, weil ich krank bin.‘" },
        { title: "Nebensatz mit ‚dass‘: Verb am Ende (A2)", prompt: "Wähle die richtige Wortstellung:", sentence: "Ich glaube, _____.", options: ["dass der Bus heute später kommt", "dass der Bus kommt heute später", "dass kommt der Bus heute später", "dass der Bus heute kommt später"], correct: "dass der Bus heute später kommt", explanation: "‚dass‘ leitet einen Nebensatz ein: Das konjugierte Verb (‚kommt‘) steht ganz am Ende." },
        { title: "Komparativ mit Umlaut: ‚groß‘ (A2)", prompt: "Bilde den Komparativ:", sentence: "Berlin ist _____ als München. (groß)", options: ["größer", "großer", "mehr groß", "am größten"], correct: "größer", explanation: "Komparativ = Adjektiv + ‚-er‘, Vergleich mit ‚als‘. Viele kurze Adjektive mit a, o, u bekommen einen Umlaut: groß → größer." },
        { title: "Komparativ unregelmäßig: ‚gut‘ (A2)", prompt: "Bilde den Komparativ:", sentence: "Heute fühle ich mich viel _____ als gestern. (gut)", options: ["besser", "guter", "güter", "am besten"], correct: "besser", explanation: "‚gut‘ ist unregelmäßig: gut – besser – am besten." }
      ]
    },
    B1: {
      caseDrills: [
        { title: "Adjektivdeklination nach ‚einer‘ (Dativ) (B1)", sentence: "Wir wohnen in einer ___ Wohnung (klein) am Stadtrand.", options: ["kleinen", "kleine", "kleiner", "kleines"], correct: "kleinen", explanation: "Nach unbestimmtem Artikel im Dativ (‚in einer‘) endet das Adjektiv auf ‚-en‘: in einer kleinen Wohnung." },
        { title: "Adjektivdeklination nach ‚ein‘ (Neutrum) (B1)", sentence: "Das ist ein ___ Buch (spannend).", options: ["spannendes", "spannende", "spannenden", "spannender"], correct: "spannendes", explanation: "Nominativ Neutrum nach ‚ein‘: Der Artikel zeigt das Genus nicht, deshalb trägt das Adjektiv die Endung ‚-es‘: ein spannendes Buch." },
        { title: "Relativpronomen im Dativ (B1)", sentence: "Der Mann, ___ ich gestern geholfen habe, ist mein Nachbar.", options: ["dem", "den", "der", "dessen"], correct: "dem", explanation: "‚helfen‘ verlangt den Dativ (Wem habe ich geholfen?). Maskulin Dativ → Relativpronomen ‚dem‘." },
        { title: "Relativpronomen im Akkusativ Plural (B1)", sentence: "Die Bücher, ___ du mir geliehen hast, sind sehr interessant.", options: ["die", "denen", "deren", "der"], correct: "die", explanation: "‚jemandem etwas leihen‘: Die Bücher sind das Akkusativobjekt. Plural Akkusativ → Relativpronomen ‚die‘." }
      ],
      verbDrills: [
        { title: "Passiv Präteritum (B1)", prompt: "Ergänze ‚werden‘ im Passiv Präteritum:", sentence: "Das alte Rathaus _____ im Jahr 1890 gebaut.", options: ["wurde", "wird", "wurden", "worden"], correct: "wurde", explanation: "Passiv Präteritum = ‚wurde‘ + Partizip II. Das Subjekt ‚das Rathaus‘ ist Singular → ‚wurde gebaut‘." },
        { title: "Konjunktiv II: höfliche Bitte (B1)", prompt: "Wähle die höfliche Form im Konjunktiv II:", sentence: "_____ Sie mir bitte das Salz geben?", options: ["Könnten", "Konnten", "Kannst", "Gekonnt"], correct: "Könnten", explanation: "Höfliche Bitten formuliert man mit dem Konjunktiv II: ‚Könnten Sie …?‘ – nicht mit dem Präteritum ‚konnten‘." },
        { title: "Konjunktiv II: irreale Bedingung (B1)", prompt: "Ergänze den Konjunktiv II:", sentence: "Wenn ich mehr Zeit _____, würde ich öfter Sport machen.", options: ["hätte", "habe", "hatte", "hätten"], correct: "hätte", explanation: "Irreale Bedingung: ‚Wenn ich … hätte, würde ich …‘. Zu ‚ich‘ passt ‚hätte‘." }
      ]
    },
    B2: {
      caseDrills: [
        { title: "Relativsatz mit Präposition (Dativ) (B2)", sentence: "Das ist die Professorin, ___ ich mich gestern lange unterhalten habe.", options: ["mit der", "mit die", "mit dem", "mit denen"], correct: "mit der", explanation: "‚sich unterhalten mit + Dativ‘. Die Präposition steht vor dem Relativpronomen; feminin Singular Dativ → ‚mit der‘." },
        { title: "Relativsatz mit Präposition (Akkusativ) (B2)", sentence: "Das Thema, ___ wir gestern diskutiert haben, war schwierig.", options: ["über das", "über den", "über die", "über dem"], correct: "über das", explanation: "‚diskutieren über + Akkusativ‘. ‚das Thema‘ ist Neutrum → ‚über das‘." },
        { title: "n-Deklination im Dativ (B2)", sentence: "Ich habe gestern mit ___ (der Kollege) über das Projekt gesprochen.", options: ["dem Kollegen", "dem Kollege", "den Kollege", "der Kollegen"], correct: "dem Kollegen", explanation: "Maskuline Nomen der n-Deklination (Kollege, Student, Kunde …) bekommen außer im Nominativ Singular die Endung ‚-n‘: mit dem Kollegen." },
        { title: "n-Deklination im Akkusativ (B2)", sentence: "Die Journalisten interviewen ___ (der Präsident).", options: ["den Präsidenten", "den Präsident", "dem Präsidenten", "der Präsident"], correct: "den Präsidenten", explanation: "‚interviewen‘ verlangt den Akkusativ (‚den‘); ‚Präsident‘ gehört zur n-Deklination → ‚den Präsidenten‘." },
        { title: "Partizipialattribut mit Partizip I (B2)", sentence: "Die ___ Mieten (steigen) belasten viele Studierende.", options: ["steigenden", "steigende", "steigend", "gestiegene"], correct: "steigenden", explanation: "Partizip I (Infinitiv + ‚-d‘) beschreibt einen laufenden Vorgang und wird wie ein Adjektiv dekliniert: Nominativ Plural nach ‚die‘ → ‚die steigenden Mieten‘." },
        { title: "Erweitertes Partizipialattribut mit Partizip II (B2)", sentence: "Der ___ Bericht enthält neue Zahlen zum Wohnungsmarkt. (gestern veröffentlichen)", options: ["gestern veröffentlichte", "gestern veröffentlichende", "gestern veröffentlichten", "gestern veröffentlicht"], correct: "gestern veröffentlichte", explanation: "Partizip II hat passivische Bedeutung (= der Bericht, der gestern veröffentlicht wurde). Nominativ maskulin nach ‚der‘ → Endung ‚-e‘." }
      ],
      verbDrills: [
        { title: "Passiv mit Modalverb (B2)", prompt: "Bilde das Passiv mit Modalverb:", sentence: "Der Antrag muss bis Freitag _____.", options: ["eingereicht werden", "eingereicht worden", "einreichen werden", "eingereicht wird"], correct: "eingereicht werden", explanation: "Passiv mit Modalverb: Modalverb + Partizip II + ‚werden‘ (Infinitiv Passiv) → ‚muss eingereicht werden‘." },
        { title: "Konjunktiv II der Vergangenheit (B2)", prompt: "Ergänze das Hilfsverb im Konjunktiv II der Vergangenheit:", sentence: "Wenn ich früher losgefahren _____, hätte ich den Zug noch erreicht.", options: ["wäre", "hätte", "würde", "war"], correct: "wäre", explanation: "Konjunktiv II Vergangenheit = ‚wäre/hätte‘ + Partizip II. ‚losfahren‘ bildet das Perfekt mit ‚sein‘ → ‚wäre losgefahren‘." },
        { title: "Konjunktiv II der Vergangenheit mit Modalverb (B2)", prompt: "Ergänze die richtige Form:", sentence: "Du _____ mich wirklich anrufen sollen!", options: ["hättest", "wärst", "würdest", "solltest"], correct: "hättest", explanation: "Mit Modalverb: ‚hätte‘ + Infinitiv + Modalverb im Infinitiv (Ersatzinfinitiv) → ‚Du hättest mich anrufen sollen.‘" }
      ]
    },
    C1: {
      caseDrills: [
        { title: "Nominalisierung: Temporalsatz → Präpositionalgruppe (C1)", sentence: "Nachdem der Vertrag unterzeichnet worden war, begann die Arbeit. → Nach ___ des Vertrags begann die Arbeit.", options: ["der Unterzeichnung", "die Unterzeichnung", "den Unterzeichnung", "des Unterzeichnung"], correct: "der Unterzeichnung", explanation: "Im Nominalstil wird der Nebensatz zur Präpositionalgruppe. ‚nach‘ verlangt den Dativ: ‚die Unterzeichnung‘ → ‚nach der Unterzeichnung‘." },
        { title: "Nominalstil: Kausalsatz → Präposition (C1)", sentence: "Weil die Mieten stark gestiegen sind, ziehen viele ins Umland. → ___ der stark gestiegenen Mieten ziehen viele ins Umland.", options: ["Wegen", "Weil", "Obwohl", "Trotz"], correct: "Wegen", explanation: "Der kausale Nebensatz (‚weil …‘) wird im Nominalstil zu ‚wegen‘ + Genitiv. ‚Weil‘ und ‚obwohl‘ sind Konjunktionen, ‚trotz‘ ist konzessiv." },
        { title: "Funktionsverbgefüge: ‚in Kraft treten‘ (C1)", sentence: "Die neue Prüfungsordnung tritt am 1. Oktober in ___.", options: ["Kraft", "Gang", "Frage", "Betracht"], correct: "Kraft", explanation: "‚in Kraft treten‘ = gültig werden. ‚in Gang‘, ‚in Frage‘ und ‚in Betracht‘ verbinden sich mit anderen Verben (kommen, ziehen)." },
        { title: "Funktionsverbgefüge: ‚zur Verfügung stellen‘ (C1)", sentence: "Die Universität ___ allen Studierenden kostenlose Software zur Verfügung.", options: ["stellt", "setzt", "bringt", "legt"], correct: "stellt", explanation: "‚zur Verfügung stellen‘ = bereitstellen. Das Funktionsverb ‚stellen‘ ist fest mit dem Nomen ‚Verfügung‘ verbunden." }
      ],
      verbDrills: [
        { title: "Konjunktiv I in der indirekten Rede (C1)", prompt: "Wähle die Form im Konjunktiv I:", sentence: "Die Ministerin erklärte, sie _____ keine Kenntnis von dem Vorfall.", options: ["habe", "hat", "hatte", "haben"], correct: "habe", explanation: "Konjunktiv I, 3. Person Singular: Stamm + ‚-e‘ → ‚sie habe‘. So wird die Aussage als wiedergegebene Rede markiert." },
        { title: "Indirekte Rede: Ersatzform Konjunktiv II (C1)", prompt: "Wähle die korrekte Form der indirekten Rede:", sentence: "Die Forscher behaupten, sie _____ eindeutige Belege für ihre These.", options: ["hätten", "haben", "habe", "hatten"], correct: "hätten", explanation: "Der Konjunktiv I ‚sie haben‘ ist mit dem Indikativ identisch. Deshalb weicht man in den Konjunktiv II aus: ‚sie hätten‘." },
        { title: "Subjektives Modalverb ‚müssen‘: sichere Vermutung (C1)", prompt: "Drücke eine sichere Vermutung aufgrund von Indizien aus:", sentence: "Sein Büro ist seit Tagen dunkel – er _____ verreist sein.", options: ["muss", "soll", "will", "darf"], correct: "muss", explanation: "Subjektives ‚müssen‘ + Infinitiv = fast sichere Schlussfolgerung aus Indizien. ‚soll‘ = Hörensagen, ‚will‘ = Selbstbehauptung." },
        { title: "Subjektives Modalverb ‚wollen‘: Selbstbehauptung (C1)", prompt: "Der Angeklagte behauptet das selbst. Wähle das passende Modalverb:", sentence: "Der Angeklagte _____ zur Tatzeit zu Hause gewesen sein.", options: ["will", "soll", "muss", "kann"], correct: "will", explanation: "Subjektives ‚wollen‘ = jemand behauptet etwas über sich selbst (oft mit Zweifel des Sprechers). ‚soll‘ hieße: Andere behaupten es." },
        { title: "Passiversatz: ‚sich lassen‘ + Infinitiv (C1)", prompt: "Ergänze die Passiversatzform:", sentence: "Das Problem lässt sich mit einfachen Mitteln _____.", options: ["lösen", "gelöst", "zu lösen", "löst"], correct: "lösen", explanation: "‚sich lassen‘ + Infinitiv ersetzt ‚kann … werden‘: Das Problem kann gelöst werden = Das Problem lässt sich lösen." },
        { title: "Passiversatz: Adjektiv auf ‚-bar‘ (C1)", prompt: "Ersetze ‚kann nicht widerlegt werden‘ durch eine Passiversatzform:", sentence: "Diese These ist empirisch nicht _____.", options: ["widerlegbar", "widerlegt", "widerlegend", "widerlegen"], correct: "widerlegbar", explanation: "Adjektive auf ‚-bar‘ drücken eine passivische Möglichkeit aus: nicht widerlegbar = kann nicht widerlegt werden. ‚nicht widerlegt‘ hieße nur, dass es (noch) niemand getan hat." }
      ]
    }
  };
  Object.keys(G).forEach((lv) => {
    const g = (C.grammar[lv] = C.grammar[lv] || { caseDrills: [], verbDrills: [], ruleTitle: lv + " Kern-Grammatik", ruleSummary: "" });
    g.caseDrills = g.caseDrills || []; g.verbDrills = g.verbDrills || [];
    G[lv].caseDrills.forEach((d) => addDrill(g.caseDrills, d));
    G[lv].verbDrills.forEach((d) => addDrill(g.verbDrills, d));
  });

  /* ================================================================ 2. READING */
  const NEW_PASSAGES = [
    {
      id: "x_b2_wohnungsmarkt",
      title: "Zimmer gesucht: Wohnungsnot in Universitätsstädten",
      level: "B2",
      lexile: 1010,
      topic: "Wohnen & Studium",
      paragraphs: [
        "Jedes Wintersemester wiederholt sich in Städten wie München, Köln oder Frankfurt dasselbe Bild: Dutzende Studierende drängen sich bei der Besichtigung eines WG-Zimmers, das oft kaum zwölf Quadratmeter groß ist. Wer kurzfristig zum Studium anreist, übernachtet in den ersten Wochen nicht selten bei Bekannten, in Jugendherbergen oder sogar in Notunterkünften, die manche Studierendenwerke eigens für den Semesterbeginn einrichten. Für viele beginnt das Studium so mit Stress, noch bevor die erste Vorlesung stattgefunden hat.",
        "Die Ursachen sind vielschichtig. Einerseits ist die Zahl der Studierenden in den vergangenen zwanzig Jahren deutlich gestiegen, andererseits hat der Bau günstiger Wohnheime mit dieser Entwicklung nicht Schritt gehalten. Hinzu kommt, dass Studierende auf dem freien Markt mit Berufstätigen, Familien und Pendlern konkurrieren, die meist ein höheres und vor allem regelmäßiges Einkommen nachweisen können. Vermieter verlangen deshalb häufig eine Bürgschaft der Eltern – für internationale Studierende eine kaum zu überwindende Hürde.",
        "Manche Städte reagieren mit unkonventionellen Ideen. In Projekten unter dem Motto „Wohnen für Hilfe“ leben Studierende sehr günstig bei Seniorinnen und Senioren und unterstützen sie dafür im Haushalt oder beim Einkaufen. Andere Kommunen lassen leer stehende Bürogebäude zu Kleinstwohnungen umbauen, und einige Hochschulen vermitteln Zimmer bei privaten Gastgebern, die sonst nie an Studierende vermietet hätten. Solche Initiativen sind sinnvoll, doch sie lösen das Grundproblem nicht.",
        "Fachleute sind sich weitgehend einig, dass nur ein dauerhaft geförderter Wohnheimbau Abhilfe schaffen kann. Das würde nicht nur Studierenden helfen, sondern auch den übrigen Wohnungsmarkt entlasten. Andernfalls droht, dass die Wahl des Studienorts künftig weniger vom Interesse am Fach als vom Geldbeutel der Eltern abhängt."
      ],
      vocab: {
        "vielschichtig": { pos: "Adjektiv", en: "complex / multi-layered", ar: "متعدّد الجوانب / معقّد", ex: "Das Problem ist vielschichtig und hat mehrere Ursachen." },
        "konkurrieren": { pos: "Verb", en: "to compete", ar: "يتنافس", ex: "Viele Bewerber konkurrieren um wenige Zimmer." },
        "Bürgschaft": { pos: "Substantiv (f)", en: "guarantee (given by a guarantor)", ar: "كفالة / ضمان", ex: "Der Vermieter verlangt eine Bürgschaft der Eltern." },
        "Hürde": { pos: "Substantiv (f)", en: "hurdle / obstacle", ar: "عقبة", ex: "Die Sprache ist oft die größte Hürde." },
        "Abhilfe": { pos: "Substantiv (f)", en: "remedy / relief", ar: "علاج / حلّ للمشكلة", ex: "Neue Wohnheime könnten Abhilfe schaffen." },
        "Geldbeutel": { pos: "Substantiv (m)", en: "wallet (fig.: financial means)", ar: "المحفظة (مجازًا: القدرة المالية)", ex: "Ob man in München studiert, hängt oft vom Geldbeutel ab." }
      },
      questions: [
        { id: "x_wm_1", skill: "Hauptgedanke", stem: "Worum geht es in dem Text hauptsächlich?", stemEn: "What is the text mainly about?", stemAr: "عمّ يتحدث النص بشكل رئيسي؟",
          options: ["Um Ursachen und Folgen der Wohnungsnot für Studierende sowie um mögliche Lösungen.", "Um die Vorteile von Wohngemeinschaften gegenüber Wohnheimen.", "Um einen Vorschlag, die Zahl der Studierenden zu begrenzen.", "Um Kritik an Seniorinnen und Senioren, die Zimmer vermieten."], correct: 0,
          evidence: "„Die Ursachen sind vielschichtig.“ – Abs. 2 nennt Ursachen, Abs. 3 Initiativen, Abs. 4 eine Forderung.",
          distractors: ["WGs werden nur als Beispiel für enge Zimmer erwähnt; ein Vergleich mit Wohnheimen findet nicht statt.", "Die gestiegene Zahl der Studierenden ist eine Ursache – eine Begrenzung wird nicht vorgeschlagen.", "„Wohnen für Hilfe“ wird als sinnvolle Initiative dargestellt, nicht kritisiert."] },
        { id: "x_wm_2", skill: "Detailverständnis", stem: "Warum ist die Wohnungssuche für internationale Studierende laut Text besonders schwer?", stemEn: "According to the text, why is finding a flat especially hard for international students?", stemAr: "لماذا يُعدّ البحث عن سكن صعبًا بشكل خاص على الطلاب الدوليين حسب النص؟",
          options: ["Weil Vermieter häufig eine Bürgschaft der Eltern verlangen.", "Weil sie nicht in Wohngemeinschaften wohnen dürfen.", "Weil die Studierendenwerke sie von Notunterkünften ausschließen.", "Weil sie ein höheres Einkommen als Berufstätige nachweisen müssen."], correct: 0,
          evidence: "„Vermieter verlangen deshalb häufig eine Bürgschaft der Eltern – für internationale Studierende eine kaum zu überwindende Hürde.“",
          distractors: ["Ein solches Verbot wird nirgends erwähnt.", "Die Notunterkünfte werden gerade für Neuankömmlinge eingerichtet.", "Nicht Studierende, sondern Berufstätige haben meist das höhere Einkommen – ein höheres wird nicht verlangt."] },
        { id: "x_wm_3", skill: "Detailverständnis", stem: "Welche zwei Entwicklungen nennt der Text als Ursachen der Wohnungsnot?", stemEn: "Which two developments does the text name as causes of the housing shortage?", stemAr: "ما التطوّران اللذان يذكرهما النص سببين لأزمة السكن؟",
          options: ["Mehr Studierende und zu wenig neu gebaute günstige Wohnheime.", "Steigende Baukosten und strengere Bauvorschriften.", "Der Abriss alter Wohnheime und der Zuzug von Seniorinnen und Senioren.", "Sinkende Studierendenzahlen und leer stehende Bürogebäude."], correct: 0,
          evidence: "„Einerseits ist die Zahl der Studierenden in den vergangenen zwanzig Jahren deutlich gestiegen, andererseits hat der Bau günstiger Wohnheime mit dieser Entwicklung nicht Schritt gehalten.“",
          distractors: ["Klingt plausibel, steht aber nicht im Text.", "Weder ein Abriss noch ein Zuzug von Senioren wird genannt.", "Die Zahl der Studierenden ist gestiegen; leere Büros sind Teil einer Lösung, keine Ursache."] },
        { id: "x_wm_4", skill: "Wortschatz im Kontext", stem: "Was bedeutet „nicht Schritt gehalten“ in Absatz 2?", stemEn: "What does 'nicht Schritt gehalten' mean in paragraph 2?", stemAr: "ماذا تعني عبارة «nicht Schritt gehalten» في الفقرة الثانية؟",
          options: ["Es ist nicht im gleichen Tempo mitgewachsen.", "Es wurde vollständig eingestellt.", "Es ist schneller gewachsen als nötig.", "Es wurde gesetzlich verboten."], correct: 0,
          evidence: "„hat der Bau günstiger Wohnheime mit dieser Entwicklung nicht Schritt gehalten“ – der Bau wuchs langsamer als die Zahl der Studierenden.",
          distractors: ["Es wird weiter gebaut, nur zu langsam.", "Das ist das Gegenteil der Aussage.", "Von einem Verbot ist keine Rede."] },
        { id: "x_wm_5", skill: "Schlussfolgerung", stem: "Was befürchten die Fachleute im letzten Absatz?", stemEn: "What do the experts fear in the last paragraph?", stemAr: "ممّ يخشى الخبراء في الفقرة الأخيرة؟",
          options: ["Dass die Wahl des Studienorts künftig stärker von den Finanzen der Familie abhängt.", "Dass Universitäten in kleinere Städte umziehen müssen.", "Dass bald zu viele Kleinstwohnungen leer stehen.", "Dass Studierende das Interesse an ihrem Fach verlieren."], correct: 0,
          evidence: "„weniger vom Interesse am Fach als vom Geldbeutel der Eltern abhängt“ – Geld würde wichtiger als die fachliche Neigung.",
          distractors: ["Ein Umzug von Universitäten wird nicht erwähnt.", "Kleinstwohnungen sind eine Initiative, kein Überangebot.", "Das Interesse am Fach dient nur als Gegensatz zum Geld; ein Interessenverlust ist nicht gemeint."] },
        { id: "x_wm_6", skill: "Textstruktur & Ton", stem: "Wie bewertet der Autor die Projekte in Absatz 3?", stemEn: "How does the author evaluate the projects in paragraph 3?", stemAr: "كيف يقيّم الكاتب المشاريع المذكورة في الفقرة الثالثة؟",
          options: ["Als sinnvoll, aber nicht ausreichend.", "Als endgültige Lösung des Problems.", "Als nutzlos und zu teuer.", "Als gefährlich für ältere Menschen."], correct: 0,
          evidence: "„Solche Initiativen sind sinnvoll, doch sie lösen das Grundproblem nicht.“",
          distractors: ["Laut Autor lösen sie das Grundproblem gerade nicht.", "Er nennt sie ausdrücklich sinnvoll; Kosten werden nicht erwähnt.", "Die Senioren werden unterstützt; von einer Gefahr ist keine Rede."] },
        { id: "x_wm_7", skill: "Schlussfolgerung", stem: "Was lässt sich aus der Erwähnung der Notunterkünfte in Absatz 1 schließen?", stemEn: "What can be inferred from the mention of emergency accommodation in paragraph 1?", stemAr: "ماذا يمكن أن نستنتج من ذكر أماكن الإيواء الطارئ في الفقرة الأولى؟",
          options: ["Viele Neuankömmlinge finden zu Semesterbeginn zunächst keine eigene Unterkunft.", "Die Studierendenwerke haben genügend Wohnheimplätze für alle.", "Notunterkünfte sind bei Studierenden besonders beliebt.", "Internationale Studierende dürfen nur in Notunterkünften wohnen."], correct: 0,
          evidence: "„in Notunterkünften, die manche Studierendenwerke eigens für den Semesterbeginn einrichten“ – sie wären unnötig, wenn es genug Wohnraum gäbe.",
          distractors: ["Dann bräuchte man keine Notunterkünfte.", "Sie sind eine Notlösung, keine beliebte Wohnform.", "Eine solche Vorschrift steht nicht im Text."] }
      ]
    },
    {
      id: "x_b2_wasser",
      title: "Wenn das Wasser knapp wird: Trockenheit in Deutschland",
      level: "B2",
      lexile: 1040,
      topic: "Umwelt & Ressourcen",
      paragraphs: [
        "Lange galt Deutschland als wasserreiches Land, in dem man sich über Trinkwasser keine Gedanken machen musste. Die trockenen Sommer der letzten Jahre haben dieses Selbstverständnis erschüttert. In Teilen Brandenburgs und Niedersachsens sanken die Grundwasserstände so stark, dass einzelne Gemeinden ihre Bürgerinnen und Bürger aufforderten, an heißen Tagen weder den Rasen zu sprengen noch private Pools zu befüllen. In manchen Dörfern sank zeitweise sogar der Wasserdruck in den Leitungen.",
        "Das Problem ist weniger die gesamte Regenmenge eines Jahres als ihre Verteilung. Immer häufiger fällt viel Niederschlag in kurzer Zeit, etwa bei Starkregen. Der ausgetrocknete Boden kann das Wasser dann kaum aufnehmen; es fließt oberirdisch ab, statt das Grundwasser aufzufüllen. Gleichzeitig steigt im Sommer der Verbrauch – durch Haushalte, vor allem aber durch die Landwirtschaft, die ihre Felder zunehmend künstlich bewässern muss.",
        "Um gegenzusteuern, setzen Fachleute auf das Konzept der „Schwammstadt“. Gemeint sind Städte, die Regenwasser wie ein Schwamm speichern, anstatt es möglichst schnell in die Kanalisation zu leiten: durch begrünte Dächer, entsiegelte Flächen und unterirdische Speicher. Das gespeicherte Wasser kühlt an heißen Tagen die Umgebung und kann zum Bewässern von Parks genutzt werden. Mehrere deutsche Städte, etwa Berlin und Hamburg, erproben solche Ansätze bereits in neuen Stadtvierteln.",
        "Ob solche Maßnahmen ausreichen, ist umstritten. Kritiker bemängeln, dass Behörden Wasserentnahmen durch Industriebetriebe oft nur unzureichend kontrollieren, und fordern, dass bei knappen Vorräten die Versorgung der Bevölkerung klaren Vorrang erhält. Klar ist jedoch: Wasser wird auch hierzulande zu einer Ressource, über deren Verteilung politisch gestritten werden wird."
      ],
      vocab: {
        "Selbstverständnis": { pos: "Substantiv (n)", en: "self-image / taken-for-granted belief", ar: "التصوّر الراسخ (عن الذات)", ex: "Die Krise hat unser Selbstverständnis erschüttert." },
        "Niederschlag": { pos: "Substantiv (m)", en: "precipitation (rain, snow)", ar: "هطول (الأمطار)", ex: "Im Juli fiel kaum Niederschlag." },
        "bewässern": { pos: "Verb", en: "to irrigate / to water", ar: "يروي / يسقي", ex: "Die Bauern müssen ihre Felder bewässern." },
        "gegenzusteuern": { pos: "Verb (gegensteuern)", en: "to counteract", ar: "للتصدّي / لمواجهة الأمر", ex: "Die Stadt versucht gegenzusteuern." },
        "entsiegelte": { pos: "Partizip / Adjektiv", en: "unsealed (freed from asphalt or concrete)", ar: "مُزالٌ عنها الإسفلت / غير مغطّاة بالخرسانة", ex: "Entsiegelte Flächen lassen Regen versickern." },
        "umstritten": { pos: "Adjektiv", en: "controversial / disputed", ar: "مثير للجدل", ex: "Der Plan ist politisch umstritten." },
        "bemängeln": { pos: "Verb", en: "to criticize / to find fault with", ar: "ينتقد / يعيب", ex: "Viele bemängeln die hohen Preise." }
      },
      questions: [
        { id: "x_ws_1", skill: "Hauptgedanke", stem: "Was ist die zentrale Aussage des Textes?", stemEn: "What is the central message of the text?", stemAr: "ما الرسالة المحورية للنص؟",
          options: ["Auch in Deutschland wird Wasser knapper; Gegenmaßnahmen wie die Schwammstadt helfen, ihre Wirkung ist aber umstritten.", "Dank häufigerem Starkregen hat Deutschland künftig mehr als genug Wasser.", "Private Pools sind die Hauptursache der Wasserknappheit.", "Die Landwirtschaft hat das Wasserproblem bereits gelöst."], correct: 0,
          evidence: "„Wasser wird auch hierzulande zu einer Ressource, über deren Verteilung politisch gestritten werden wird.“",
          distractors: ["Starkregen füllt das Grundwasser gerade kaum auf.", "Pools werden nur als Beispiel für Sparappelle genannt; Hauptverbraucher ist die Landwirtschaft.", "Die Landwirtschaft muss zunehmend bewässern – sie verschärft das Problem eher."] },
        { id: "x_ws_2", skill: "Detailverständnis", stem: "Warum füllt Starkregen das Grundwasser kaum auf?", stemEn: "Why does heavy rain hardly replenish the groundwater?", stemAr: "لماذا لا تكاد الأمطار الغزيرة تعيد ملء المياه الجوفية؟",
          options: ["Weil der ausgetrocknete Boden das Wasser kaum aufnehmen kann und es oberirdisch abfließt.", "Weil Starkregen fast nur im Winter fällt.", "Weil das Regenwasser zu stark verschmutzt ist.", "Weil das Wasser verdunstet, bevor es den Boden erreicht."], correct: 0,
          evidence: "„Der ausgetrocknete Boden kann das Wasser dann kaum aufnehmen; es fließt oberirdisch ab, statt das Grundwasser aufzufüllen.“",
          distractors: ["Eine Jahreszeit wird für Starkregen nicht genannt.", "Verschmutzung ist kein Thema des Textes.", "Klingt plausibel, der Text nennt aber das Abfließen als Grund."] },
        { id: "x_ws_3", skill: "Detailverständnis", stem: "Wer verbraucht laut Text im Sommer vor allem viel Wasser?", stemEn: "According to the text, who above all uses a lot of water in summer?", stemAr: "مَن يستهلك الكثير من المياه في الصيف بشكل خاص حسب النص؟",
          options: ["Die Landwirtschaft.", "Private Haushalte mit Pools.", "Die Parks in Schwammstädten.", "Industriebetriebe."], correct: 0,
          evidence: "„durch Haushalte, vor allem aber durch die Landwirtschaft, die ihre Felder zunehmend künstlich bewässern muss“",
          distractors: ["Haushalte werden genannt, aber „vor allem“ bezieht sich auf die Landwirtschaft.", "Parks sollen mit gespeichertem Regenwasser bewässert werden – sie sind kein Hauptverbraucher.", "Industriebetriebe erscheinen erst in Abs. 4 wegen mangelnder Kontrolle, nicht als Hauptverbraucher im Sommer."] },
        { id: "x_ws_4", skill: "Wortschatz im Kontext", stem: "Was ist mit „Schwammstadt“ gemeint?", stemEn: "What is meant by 'Schwammstadt' (sponge city)?", stemAr: "ما المقصود بـ «Schwammstadt» (المدينة الإسفنجية)؟",
          options: ["Eine Stadt, die Regenwasser speichert, statt es schnell abzuleiten.", "Eine Stadt mit besonders vielen Schwimmbädern.", "Eine Stadt, die regelmäßig überschwemmt wird.", "Eine Stadt, die Wasser aus anderen Regionen kauft."], correct: 0,
          evidence: "„Städte, die Regenwasser wie ein Schwamm speichern, anstatt es möglichst schnell in die Kanalisation zu leiten“",
          distractors: ["Schwimmbäder haben mit dem Begriff nichts zu tun.", "Ziel ist gerade, Wasser kontrolliert aufzunehmen.", "Von Wasserkauf ist keine Rede."] },
        { id: "x_ws_5", skill: "Schlussfolgerung", stem: "Was lässt sich aus Absatz 1 schließen?", stemEn: "What can be inferred from paragraph 1?", stemAr: "ماذا يمكن أن نستنتج من الفقرة الأولى؟",
          options: ["Viele hielten Wasserknappheit lange für kein deutsches Problem.", "In ganz Deutschland ist das Rasensprengen verboten.", "Brandenburg leidet schon seit Jahrhunderten unter Wassermangel.", "Die Bürger haben die Aufrufe ihrer Gemeinden ignoriert."], correct: 0,
          evidence: "„Lange galt Deutschland als wasserreiches Land, in dem man sich über Trinkwasser keine Gedanken machen musste.“",
          distractors: ["Nur „einzelne Gemeinden“ riefen zum Verzicht auf – ein landesweites Verbot gibt es nicht.", "Die Probleme werden mit den Sommern „der letzten Jahre“ verbunden.", "Wie die Bürger reagiert haben, sagt der Text nicht."] },
        { id: "x_ws_6", skill: "Wortschatz im Kontext", stem: "Was bedeutet „bemängeln“ in Absatz 4?", stemEn: "What does 'bemängeln' mean in paragraph 4?", stemAr: "ماذا تعني كلمة «bemängeln» في الفقرة الرابعة؟",
          options: ["kritisieren", "loben", "genau messen", "verbieten"], correct: 0,
          evidence: "„Kritiker bemängeln, dass Behörden Wasserentnahmen durch Industriebetriebe oft nur unzureichend kontrollieren“ – sie sehen also einen Mangel.",
          distractors: ["Kritiker loben nicht – sie sehen einen Mangel.", "Es geht um eine Bewertung, nicht um Messungen.", "Kritiker können nichts verbieten; sie äußern Kritik."] },
        { id: "x_ws_7", skill: "Textstruktur & Ton", stem: "Wie ist der Schluss des Textes gehalten?", stemEn: "What is the tone of the text's conclusion?", stemAr: "ما طابع خاتمة النص؟",
          options: ["Abwägend: Der Nutzen der Maßnahmen ist offen, das Problem selbst aber eindeutig.", "Euphorisch: Das Problem gilt als gelöst.", "Ironisch: Der Autor macht sich über die Kritiker lustig.", "Rein statistisch: Es werden nur Zahlen aufgezählt."], correct: 0,
          evidence: "„Ob solche Maßnahmen ausreichen, ist umstritten.“ – und danach: „Klar ist jedoch“",
          distractors: ["Es heißt ausdrücklich, die Wirksamkeit sei umstritten.", "Es gibt keine Ironie; die Kritik wird sachlich wiedergegeben.", "Im Schluss stehen keine Zahlen."] }
      ]
    },
    {
      id: "x_c1_fachkraefte",
      title: "Fachkräfteeinwanderung: Zwischen Anwerbung und Ankommen",
      level: "C1",
      lexile: 1190,
      topic: "Migration & Arbeitsmarkt",
      paragraphs: [
        "Kaum ein wirtschaftspolitisches Thema wird in Deutschland derzeit so einmütig beschworen wie der Fachkräftemangel. Ob in der Pflege, im Handwerk oder in der Softwareentwicklung – vielerorts bleiben Stellen monatelang unbesetzt, und mit dem Renteneintritt der geburtenstarken Jahrgänge dürfte sich die Lücke weiter vergrößern. Die Politik hat darauf mit einer Reform des Einwanderungsrechts reagiert, die es Menschen aus Drittstaaten erleichtern soll, für eine Beschäftigung nach Deutschland zu kommen. Erleichtert wurden unter anderem die Bedingungen für Menschen mit Berufserfahrung, deren Abschluss in Deutschland noch nicht vollständig anerkannt ist.",
        "Allerdings entscheidet nicht allein die Gesetzeslage darüber, ob ein Land für qualifizierte Zuwanderer attraktiv ist. Wer Erfahrungsberichte von Pflegekräften aus Indien oder Ingenieurinnen aus Jordanien liest, stößt immer wieder auf dieselben Hindernisse: langwierige Verfahren zur Anerkennung ausländischer Abschlüsse, monatelange Wartezeiten auf einen Termin bei der Ausländerbehörde und eine Verwaltung, die vielfach noch auf Papierformulare angewiesen ist. Selbst wer alle Unterlagen vollständig einreicht, wartet nicht selten ein halbes Jahr auf eine Entscheidung. Nicht wenige Bewerberinnen und Bewerber entscheiden sich unter diesen Umständen für Kanada oder Australien, deren Verfahren als transparenter gelten. Für ein Land, das sich gern als Hochtechnologiestandort präsentiert, ist das ein bemerkenswerter Befund.",
        "Hinzu kommt ein Aspekt, der in der Debatte bisweilen ausgeblendet wird: Einwanderung erschöpft sich nicht in der Besetzung offener Stellen. Wer dauerhaft bleiben soll, braucht bezahlbaren Wohnraum, Kitaplätze für die eigenen Kinder und nicht zuletzt das Gefühl, in der Nachbarschaft willkommen zu sein. Erfahrungen mit Diskriminierung bei der Wohnungssuche oder im Alltag wirken dem entgegen. Studien zur Bleibeabsicht deuten darauf hin, dass gerade soziale Kontakte und Sprachkenntnisse darüber mitentscheiden, ob Zugewanderte sich langfristig niederlassen.",
        "Daraus folgt nicht, dass Gesetzesreformen überflüssig wären. Fachkräfteeinwanderung ist demnach jedoch weniger ein arbeitsmarktpolitisches Instrument, das sich nach Belieben dosieren ließe, als eine gesamtgesellschaftliche Aufgabe. Ob Deutschland im internationalen Wettbewerb um Talente bestehen kann, wird sich folglich nicht nur in den Amtsstuben entscheiden, sondern auch in Schulen, Betrieben und Vereinen."
      ],
      vocab: {
        "einmütig": { pos: "Adjektiv", en: "unanimous(ly) / with one voice", ar: "بالإجماع", ex: "Der Vorschlag wurde einmütig angenommen." },
        "beschworen": { pos: "Partizip (beschwören)", en: "invoked / emphatically evoked", ar: "يُستحضَر بإلحاح", ex: "Der gesellschaftliche Zusammenhalt wird oft beschworen." },
        "langwierige": { pos: "Adjektiv", en: "protracted / lengthy", ar: "مطوَّلة / تستغرق وقتًا طويلًا", ex: "Das war eine langwierige Prozedur." },
        "Anerkennung": { pos: "Substantiv (f)", en: "recognition (e.g. of foreign degrees)", ar: "الاعتراف / معادلة الشهادات", ex: "Die Anerkennung meines Diploms dauerte ein Jahr." },
        "ausgeblendet": { pos: "Partizip (ausblenden)", en: "left out / ignored", ar: "مُغفَل / مُتجاهَل", ex: "Dieses Problem wird oft ausgeblendet." },
        "erschöpft": { pos: "Verb (sich erschöpfen in)", en: "is limited to / consists only of", ar: "يقتصر على", ex: "Bildung erschöpft sich nicht in Prüfungen." },
        "Bleibeabsicht": { pos: "Substantiv (f)", en: "intention to stay", ar: "نيّة البقاء", ex: "Ihre Bleibeabsicht ist mit der Zeit gewachsen." }
      },
      questions: [
        { id: "x_fk_1", skill: "Hauptgedanke", stem: "Welche These vertritt der Autor?", stemEn: "What thesis does the author put forward?", stemAr: "ما الأطروحة التي يتبنّاها الكاتب؟",
          options: ["Erfolgreiche Fachkräfteeinwanderung hängt nicht nur von Gesetzen ab, sondern auch von Verwaltung und gesellschaftlicher Aufnahme.", "Das reformierte Einwanderungsrecht hat den Fachkräftemangel bereits behoben.", "Deutschland sollte das kanadische Einwanderungssystem vollständig übernehmen.", "Fachkräfteeinwanderung lässt sich wie ein Instrument je nach Bedarf dosieren."], correct: 0,
          evidence: "„Fachkräfteeinwanderung ist demnach jedoch weniger ein arbeitsmarktpolitisches Instrument, das sich nach Belieben dosieren ließe, als eine gesamtgesellschaftliche Aufgabe.“",
          distractors: ["Der Text erwartet im Gegenteil, dass sich die Lücke weiter vergrößert.", "Kanada wird nur als Ziel mancher Bewerber genannt, nicht als Vorbild empfohlen.", "Genau diese Vorstellung weist der Autor im letzten Absatz zurück."] },
        { id: "x_fk_2", skill: "Detailverständnis", stem: "Welche Hindernisse tauchen in den Erfahrungsberichten immer wieder auf?", stemEn: "Which obstacles keep appearing in the personal accounts?", stemAr: "ما العقبات التي تتكرّر في تقارير التجارب الشخصية؟",
          options: ["Langwierige Anerkennungsverfahren, lange Wartezeiten bei der Ausländerbehörde und eine papierlastige Verwaltung.", "Zu niedrige Gehälter in der Pflege und im Handwerk.", "Ein Mangel an offenen Stellen in der Softwareentwicklung.", "Hohe Gebühren für Visa und Sprachprüfungen."], correct: 0,
          evidence: "„langwierige Verfahren zur Anerkennung ausländischer Abschlüsse, monatelange Wartezeiten auf einen Termin bei der Ausländerbehörde und eine Verwaltung, die vielfach noch auf Papierformulare angewiesen ist“",
          distractors: ["Gehälter werden im Text nicht thematisiert.", "Im Gegenteil: Stellen bleiben „monatelang unbesetzt“.", "Gebühren werden nicht erwähnt – plausibel, aber nicht im Text."] },
        { id: "x_fk_3", skill: "Schlussfolgerung", stem: "Warum entscheiden sich manche Bewerber für Kanada oder Australien?", stemEn: "Why do some applicants choose Canada or Australia?", stemAr: "لماذا يختار بعض المتقدّمين كندا أو أستراليا؟",
          options: ["Weil sie die dortigen Verfahren als nachvollziehbarer wahrnehmen.", "Weil dort höhere Löhne garantiert sind.", "Weil dort ausländische Abschlüsse gar nicht anerkannt werden müssen.", "Weil Deutschland ihnen die Einreise verweigert."], correct: 0,
          evidence: "„Nicht wenige Bewerberinnen und Bewerber entscheiden sich unter diesen Umständen für Kanada oder Australien, deren Verfahren als transparenter gelten.“",
          distractors: ["Löhne werden nicht verglichen.", "Der Text sagt nur, die Verfahren gälten als transparenter – nicht, dass es keine gäbe.", "Von einer verweigerten Einreise ist keine Rede."] },
        { id: "x_fk_4", skill: "Wortschatz im Kontext", stem: "Was bedeutet „erschöpft sich nicht in“ in Absatz 3?", stemEn: "What does 'erschöpft sich nicht in' mean in paragraph 3?", stemAr: "ماذا تعني عبارة «erschöpft sich nicht in» في الفقرة الثالثة؟",
          options: ["beschränkt sich nicht auf", "ermüdet nicht durch", "scheitert nicht an", "beginnt nicht mit"], correct: 0,
          evidence: "„Einwanderung erschöpft sich nicht in der Besetzung offener Stellen.“ – danach folgen weitere Bedingungen wie Wohnraum und Kitaplätze.",
          distractors: ["Das ist die wörtliche Bedeutung von „erschöpft“ (müde) – sie passt hier nicht.", "Es geht nicht um Misserfolg, sondern um den Umfang.", "Eine zeitliche Reihenfolge ist nicht gemeint."] },
        { id: "x_fk_5", skill: "Detailverständnis", stem: "Was entscheidet laut Studien besonders darüber, ob Zugewanderte bleiben?", stemEn: "According to studies, what particularly determines whether immigrants stay?", stemAr: "ما الذي يحدّد بشكل خاص، حسب الدراسات، ما إذا كان المهاجرون سيبقون؟",
          options: ["Soziale Kontakte und Sprachkenntnisse.", "Vor allem die Höhe des Einstiegsgehalts.", "Ausschließlich die Dauer des Visumverfahrens.", "Die Größe der Wohnung."], correct: 0,
          evidence: "„dass gerade soziale Kontakte und Sprachkenntnisse darüber mitentscheiden, ob Zugewanderte sich langfristig niederlassen“",
          distractors: ["Gehälter werden nicht genannt.", "„Ausschließlich“ ist zu absolut; Verfahren erscheinen als Hindernis, nicht als Bleibefaktor.", "Bezahlbarer Wohnraum wird als Bedarf genannt, die Studien heben aber Kontakte und Sprache hervor."] },
        { id: "x_fk_6", skill: "Textstruktur & Ton", stem: "Welche Funktion hat „Allerdings“ zu Beginn von Absatz 2?", stemEn: "What function does 'Allerdings' have at the beginning of paragraph 2?", stemAr: "ما وظيفة كلمة «Allerdings» في بداية الفقرة الثانية؟",
          options: ["Es schränkt die Bedeutung der zuvor genannten Gesetzesreform ein.", "Es leitet ein Beispiel für den Erfolg der Reform ein.", "Es markiert eine zeitliche Abfolge.", "Es fasst den gesamten Text zusammen."], correct: 0,
          evidence: "„Allerdings entscheidet nicht allein die Gesetzeslage darüber, ob ein Land für qualifizierte Zuwanderer attraktiv ist.“",
          distractors: ["Es folgen Hindernisse, keine Erfolge.", "„Allerdings“ ist hier einschränkend, nicht temporal.", "Die Zusammenfassung folgt erst in Absatz 4."] },
        { id: "x_fk_7", skill: "Schlussfolgerung", stem: "Was impliziert der letzte Satz des Textes?", stemEn: "What does the last sentence of the text imply?", stemAr: "ماذا تتضمّن الجملة الأخيرة من النص ضمنيًا؟",
          options: ["Auch Akteure außerhalb der Verwaltung tragen Verantwortung für das Gelingen.", "Allein die Behörden sind für den Erfolg verantwortlich.", "Der Wettbewerb um Talente ist für Deutschland bereits verloren.", "Schulen und Vereine sollten sich aus der Integration heraushalten."], correct: 0,
          evidence: "„nicht nur in den Amtsstuben entscheiden, sondern auch in Schulen, Betrieben und Vereinen“",
          distractors: ["„nicht nur in den Amtsstuben“ widerspricht dem.", "Der Ausgang wird als offen dargestellt („Ob …“).", "Gerade diese Orte werden als mitentscheidend genannt."] }
      ]
    },
    {
      id: "x_c1_hochschullehre",
      title: "Hörsaal oder Bildschirm? Digitale Hochschullehre nach dem Ausnahmezustand",
      level: "C1",
      lexile: 1220,
      topic: "Bildung & Digitalisierung",
      paragraphs: [
        "Als die Hochschulen im Frühjahr 2020 nahezu über Nacht in den Fernbetrieb wechseln mussten, war von einer didaktischen Strategie wenig zu spüren. Vorlesungen wurden abgefilmt, Seminare in Videokonferenzen verlegt, Prüfungen improvisiert. Was damals als Notbehelf begann, hat die Hochschullehre allerdings nachhaltiger verändert, als viele Beteiligte zunächst angenommen hatten. Manche Lehrende, die digitale Formate zuvor abgelehnt hatten, gehören heute zu ihren überzeugtesten Fürsprechern.",
        "Befürworter digitaler Formate verweisen vor allem auf deren Flexibilität. Aufgezeichnete Vorlesungen lassen sich pausieren, wiederholen und zeitversetzt abrufen – ein Vorteil, von dem insbesondere Studierende profitieren, die neben dem Studium arbeiten, Angehörige pflegen oder eine Behinderung haben. Auch für internationale Studierende, die einem Vortrag in der Fremdsprache nicht auf Anhieb folgen können, erweist sich die Möglichkeit des Nachhörens als erhebliche Entlastung. Zudem entfallen für Pendelnde lange Anfahrtswege, was gerade an Hochschulen im ländlichen Raum ins Gewicht fällt.",
        "Dem steht jedoch eine ernüchternde Beobachtung gegenüber: Das Angebot, jederzeit lernen zu können, verleitet manche dazu, das Lernen auf unbestimmte Zeit zu vertagen. Lehrende berichten von Kursen, in denen ein beträchtlicher Teil der Aufzeichnungen erst in der Woche vor der Klausur aufgerufen wird. Hinzu kommt, dass gerade Studienanfängerinnen und -anfänger, die noch keine sozialen Netzwerke an der Hochschule geknüpft haben, im digitalen Raum leicht vereinsamen. Wer nie gemeinsam mit anderen in einem Seminarraum gesessen hat, findet schwerer Anschluss an Lerngruppen und bricht das Studium womöglich eher ab.",
        "Inzwischen zeichnet sich an vielen Hochschulen ein Mittelweg ab, der unter dem Schlagwort „Blended Learning“ firmiert: Wissen wird teilweise digital vermittelt, während die gemeinsame Präsenzzeit für Diskussion, Übung und Betreuung reserviert bleibt. Grundlagen werden etwa vorab als Video bereitgestellt, sodass die Sitzung selbst der Vertiefung dient. Ob dieses Modell hält, was es verspricht, wird sich freilich erst zeigen, wenn Lehrende ausreichend Zeit erhalten, ihre Veranstaltungen grundlegend neu zu konzipieren; bloß eine Vorlesung aufzuzeichnen, macht noch kein didaktisches Konzept."
      ],
      vocab: {
        "Notbehelf": { pos: "Substantiv (m)", en: "makeshift / stopgap", ar: "حلّ مؤقت / بديل اضطراري", ex: "Die Videokonferenz war zunächst nur ein Notbehelf." },
        "zeitversetzt": { pos: "Adverb", en: "time-shifted / at a later time", ar: "في وقت لاحق (بشكل غير متزامن)", ex: "Die Vorlesung kann zeitversetzt angesehen werden." },
        "Entlastung": { pos: "Substantiv (f)", en: "relief (from a burden)", ar: "تخفيف العبء", ex: "Die Aufzeichnung ist eine große Entlastung." },
        "ernüchternde": { pos: "Adjektiv", en: "sobering", ar: "مُخيِّبة للآمال / تعيد إلى أرض الواقع", ex: "Die Umfrage brachte ernüchternde Ergebnisse." },
        "verleitet": { pos: "Verb (verleiten)", en: "tempts / leads (someone) into", ar: "يُغري / يدفع إلى", ex: "Das schöne Wetter verleitet mich zum Faulenzen." },
        "vertagen": { pos: "Verb", en: "to postpone / adjourn", ar: "يؤجّل", ex: "Die Sitzung wurde auf nächste Woche vertagt." },
        "vereinsamen": { pos: "Verb", en: "to become lonely / isolated", ar: "يعاني من العزلة / يصبح وحيدًا", ex: "Ohne Kontakte kann man schnell vereinsamen." }
      },
      questions: [
        { id: "x_hl_1", skill: "Hauptgedanke", stem: "Welche Gesamtaussage trifft der Text?", stemEn: "What is the overall message of the text?", stemAr: "ما الرسالة العامة للنص؟",
          options: ["Digitale Lehre bietet echte Vorteile, birgt aber Risiken; ein didaktisch durchdachtes Mischmodell erscheint als Ausweg.", "Digitale Lehre war ein reiner Notbehelf und ist inzwischen wieder verschwunden.", "Aufzeichnungen machen Präsenzveranstaltungen überflüssig.", "Die Probleme digitaler Lehre lassen sich allein durch bessere Technik lösen."], correct: 0,
          evidence: "„Inzwischen zeichnet sich an vielen Hochschulen ein Mittelweg ab“ – nach den Vorteilen (Abs. 2) und Nachteilen (Abs. 3).",
          distractors: ["Der Text betont, dass die Veränderung nachhaltiger war als erwartet.", "Präsenzzeit bleibt für Diskussion, Übung und Betreuung reserviert.", "Der letzte Satz betont gerade, dass Aufzeichnen allein kein Konzept ist."] },
        { id: "x_hl_2", skill: "Detailverständnis", stem: "Für wen sind Aufzeichnungen laut Text besonders hilfreich?", stemEn: "According to the text, for whom are recordings particularly helpful?", stemAr: "لمن تكون التسجيلات مفيدة بشكل خاص حسب النص؟",
          options: ["Für Studierende mit Job, Pflegeaufgaben oder Behinderung sowie für internationale Studierende.", "Vor allem für Lehrende, die weniger unterrichten möchten.", "Für Studienanfänger, die noch keine Kontakte geknüpft haben.", "Ausschließlich für Studierende technischer Fächer."], correct: 0,
          evidence: "„insbesondere Studierende profitieren, die neben dem Studium arbeiten, Angehörige pflegen oder eine Behinderung haben“",
          distractors: ["Lehrende werden nicht als Nutznießer genannt.", "Für sie betont der Text gerade das Risiko der Vereinsamung.", "Fachrichtungen werden nicht erwähnt."] },
        { id: "x_hl_3", skill: "Detailverständnis", stem: "Welche Beobachtung schildern Lehrende in Absatz 3?", stemEn: "What observation do lecturers describe in paragraph 3?", stemAr: "ما الملاحظة التي يرويها المحاضرون في الفقرة الثالثة؟",
          options: ["Ein beträchtlicher Teil der Aufzeichnungen wird erst kurz vor der Klausur abgerufen.", "Die meisten Studierenden sehen die Aufzeichnungen nie an.", "Aufzeichnungen werden häufiger genutzt als Live-Vorlesungen besucht.", "Studierende beschweren sich über die schlechte Tonqualität."], correct: 0,
          evidence: "„in denen ein beträchtlicher Teil der Aufzeichnungen erst in der Woche vor der Klausur aufgerufen wird“",
          distractors: ["Sie werden angesehen – nur spät; „die meisten … nie“ steht nicht im Text.", "Ein solcher Vergleich wird nicht gezogen.", "Technische Mängel werden nicht genannt."] },
        { id: "x_hl_4", skill: "Wortschatz im Kontext", stem: "Was bedeutet „verleitet manche dazu“ in Absatz 3?", stemEn: "What does 'verleitet manche dazu' mean in paragraph 3?", stemAr: "ماذا تعني عبارة «verleitet manche dazu» في الفقرة الثالثة؟",
          options: ["bringt manche dazu, etwas Ungünstiges zu tun", "verpflichtet manche dazu", "hindert manche daran", "erklärt manchen genau"], correct: 0,
          evidence: "„Das Angebot, jederzeit lernen zu können, verleitet manche dazu, das Lernen auf unbestimmte Zeit zu vertagen.“",
          distractors: ["Es gibt keinen Zwang – nur eine Versuchung.", "Das Gegenteil: Das Angebot fördert das Aufschieben.", "Es geht nicht um Erklärung, sondern um Verführung."] },
        { id: "x_hl_5", skill: "Schlussfolgerung", stem: "Warum sind gerade Studienanfänger im digitalen Raum gefährdet?", stemEn: "Why are first-year students in particular at risk in the digital space?", stemAr: "لماذا يكون الطلاب المستجدّون بالذات معرّضين للخطر في الفضاء الرقمي؟",
          options: ["Weil ihnen noch soziale Kontakte an der Hochschule fehlen.", "Weil sie die Technik schlechter beherrschen als ältere Studierende.", "Weil sie keinen Zugang zu den Aufzeichnungen haben.", "Weil sie häufiger neben dem Studium arbeiten."], correct: 0,
          evidence: "„die noch keine sozialen Netzwerke an der Hochschule geknüpft haben, im digitalen Raum leicht vereinsamen“",
          distractors: ["Klingt plausibel, wird aber nicht gesagt.", "Ein fehlender Zugang wird nicht erwähnt.", "Erwerbstätigkeit wird in Abs. 2 genannt, nicht in Bezug auf Studienanfänger."] },
        { id: "x_hl_6", skill: "Textstruktur & Ton", stem: "Wie ist der Text aufgebaut?", stemEn: "How is the text structured?", stemAr: "كيف بُني النص؟",
          options: ["Rückblick – Vorteile – Nachteile – Ausblick auf einen Mittelweg.", "These – Gegenthese – Widerlegung – Forderung nach Abschaffung digitaler Lehre.", "Chronologischer Bericht über eine einzelne Universität.", "Interview mit Lehrenden und Studierenden."], correct: 0,
          evidence: "„Dem steht jedoch eine ernüchternde Beobachtung gegenüber“ markiert den Wechsel von den Vorteilen zu den Nachteilen.",
          distractors: ["Eine Abschaffung wird nicht gefordert.", "Es geht um „viele Hochschulen“, nicht um eine einzelne.", "Es gibt keine Interviewform; Lehrende werden nur indirekt wiedergegeben."] },
        { id: "x_hl_7", skill: "Schlussfolgerung", stem: "Welche Haltung drückt der letzte Satz aus?", stemEn: "What attitude does the last sentence express?", stemAr: "ما الموقف الذي تعبّر عنه الجملة الأخيرة؟",
          options: ["Skepsis gegenüber der Annahme, Technik allein mache schon gute Lehre.", "Begeisterung über die vorhandene technische Ausstattung.", "Resignation: Gute digitale Lehre sei unmöglich.", "Gleichgültigkeit gegenüber didaktischen Fragen."], correct: 0,
          evidence: "„bloß eine Vorlesung aufzuzeichnen, macht noch kein didaktisches Konzept“",
          distractors: ["Die Ausstattung wird gar nicht gelobt.", "Der Autor hält ein Mischmodell für möglich, wenn Zeit für die Neukonzeption besteht.", "Im Gegenteil: Didaktik ist ihm zentral."] }
      ]
    }
  ];
  NEW_PASSAGES.forEach((p) => {
    p.wordCount = words(p.paragraphs);
    addById(X.passages, p);
    Object.entries(p.vocab).forEach(([k, v]) => { if (v.ar && !X.arWords[k]) X.arWords[k] = v.ar; });
  });

  /* ================================================================ 3. LISTENING */
  const NEW_TRACKS = {
    B2: [
      {
        id: "h_b2_3",
        title: "Uni-Durchsage: Neue Regeln in der Bibliothek",
        category: "Studium & Campus (B2 • 960L)",
        transcript: "Liebe Studierende, aufgrund der hohen Nachfrage während der Prüfungsphase gelten in der Universitätsbibliothek ab dem 1. Februar geänderte Regeln. Arbeitsplätze im Lesesaal müssen künftig vorab online gebucht werden und dürfen höchstens vier Stunden am Stück genutzt werden. Wer seinen Platz länger als dreißig Minuten verlässt, verliert die Reservierung. Gleichzeitig ist die Bibliothek an Wochenenden bis Mitternacht geöffnet. Gruppenräume stehen weiterhin ohne Buchung zur Verfügung, allerdings nur für Gruppen ab drei Personen.",
        dictationSentence: "Arbeitsplätze im Lesesaal müssen künftig vorab online gebucht werden.",
        clozeBefore: "Wer seinen Platz länger als dreißig Minuten verlässt, verliert die ",
        clozeTarget: "Reservierung",
        clozeAfter: ".",
        clozeOptions: ["Reservierung", "Berechtigung", "Bestellung", "Anmeldung"],
        questions: [
          { stem: "Was müssen Studierende ab Februar tun, um im Lesesaal zu arbeiten?", stemEn: "What do students have to do from February on to work in the reading room?", options: ["Einen Arbeitsplatz vorab online buchen.", "Einen Gruppenraum für mindestens drei Personen reservieren.", "Sich persönlich an der Information anmelden.", "Einen neuen Bibliotheksausweis beantragen."], correct: 0, explanation: "„Arbeitsplätze im Lesesaal müssen künftig vorab online gebucht werden …“" },
          { stem: "Was passiert, wenn man seinen Platz länger als eine halbe Stunde verlässt?", stemEn: "What happens if you leave your seat for more than half an hour?", options: ["Man verliert die Reservierung.", "Man muss eine Gebühr zahlen.", "Man darf am Wochenende nicht mehr kommen.", "Die Bibliothek verkürzt die Nutzung auf zwei Stunden."], correct: 0, explanation: "„Wer seinen Platz länger als dreißig Minuten verlässt, verliert die Reservierung.“" },
          { stem: "Was gilt für die Gruppenräume?", stemEn: "What applies to the group study rooms?", options: ["Man kann sie ohne Buchung nutzen, aber nur ab drei Personen.", "Sie müssen ebenfalls online gebucht werden.", "Sie sind an Wochenenden geschlossen.", "Sie dürfen höchstens vier Stunden genutzt werden."], correct: 0, explanation: "„Gruppenräume stehen weiterhin ohne Buchung zur Verfügung, allerdings nur für Gruppen ab drei Personen.“ Die Vier-Stunden-Grenze gilt für den Lesesaal." }
        ]
      },
      {
        id: "h_b2_4",
        title: "Radiobeitrag: Weniger Lebensmittel im Müll der Mensa",
        category: "Umwelt & Ernährung (B2 • 1000L)",
        transcript: "In deutschen Hochschulmensen landet nach Schätzungen noch immer ein erheblicher Teil der zubereiteten Speisen im Müll. Das Studierendenwerk in unserer Stadt will das nun ändern. Seit diesem Semester können Studierende über eine App sehen, welche Gerichte am Nachmittag übrig sind, und diese zum halben Preis kaufen. Außerdem werden die Portionen kleiner ausgegeben; wer mehr möchte, bekommt kostenlos einen Nachschlag. Nach den ersten zwei Monaten zieht die Leitung eine positive Bilanz: Die Abfallmenge sei um etwa ein Viertel gesunken.",
        dictationSentence: "Wer mehr möchte, bekommt kostenlos einen Nachschlag.",
        clozeBefore: "Außerdem werden die Portionen kleiner ausgegeben; wer mehr möchte, bekommt kostenlos einen ",
        clozeTarget: "Nachschlag",
        clozeAfter: ".",
        clozeOptions: ["Nachschlag", "Nachtisch", "Gutschein", "Rabatt"],
        questions: [
          { stem: "Wie können Studierende übrig gebliebene Gerichte kaufen?", stemEn: "How can students buy leftover dishes?", options: ["Über eine App, nachmittags zum halben Preis.", "Nur abends zum vollen Preis.", "Mit einem Gutschein, den man an der Kasse bekommt.", "Gar nicht – die Reste werden gespendet."], correct: 0, explanation: "„… über eine App sehen, welche Gerichte am Nachmittag übrig sind, und diese zum halben Preis kaufen.“" },
          { stem: "Welche Bilanz zieht die Leitung nach zwei Monaten?", stemEn: "What results does the management report after two months?", options: ["Die Abfallmenge ist um etwa ein Viertel gesunken.", "Die Abfallmenge hat sich halbiert.", "Es gibt noch keine Ergebnisse.", "Die Studierenden essen seltener in der Mensa."], correct: 0, explanation: "„Die Abfallmenge sei um etwa ein Viertel gesunken.“ – ‚halber Preis‘ bezieht sich auf die Reste, nicht auf den Müll." }
        ]
      }
    ],
    C1: [
      {
        id: "h_c1_3",
        title: "Vorlesungsausschnitt: Die Replikationskrise in der Psychologie",
        category: "Wissenschaftstheorie & Methodik (C1 • 1160L)",
        transcript: "Meine Damen und Herren, in den vergangenen fünfzehn Jahren ist die Psychologie in eine Debatte geraten, die unter dem Begriff Replikationskrise bekannt geworden ist. Als Forschungsteams versuchten, bekannte Studien unter vergleichbaren Bedingungen zu wiederholen, ließ sich ein beträchtlicher Teil der ursprünglichen Befunde nicht oder nur in deutlich abgeschwächter Form bestätigen. Daraus zu schließen, die gesamte Disziplin sei unseriös, wäre allerdings voreilig. Vielmehr hat die Krise eine Reihe methodischer Reformen angestoßen: Hypothesen werden heute häufig vor der Datenerhebung öffentlich registriert, und Rohdaten werden zunehmend für andere Forschende zugänglich gemacht.",
        dictationSentence: "Daraus zu schließen, die gesamte Disziplin sei unseriös, wäre allerdings voreilig.",
        clozeBefore: "Vielmehr hat die Krise eine Reihe methodischer Reformen ",
        clozeTarget: "angestoßen",
        clozeAfter: ": Hypothesen werden heute häufig vor der Datenerhebung öffentlich registriert, und Rohdaten werden zunehmend für andere Forschende zugänglich gemacht.",
        clozeOptions: ["angestoßen", "verhindert", "abgeschlossen", "ausgeschlossen"],
        questions: [
          { stem: "Was versteht man laut Vortrag unter der Replikationskrise?", stemEn: "According to the lecture, what is meant by the replication crisis?", options: ["Viele bekannte Befunde ließen sich bei Wiederholungsstudien nicht oder nur abgeschwächt bestätigen.", "Psychologische Studien wurden kaum noch veröffentlicht.", "Forschungsteams weigerten sich, ihre Studien wiederholen zu lassen.", "Sämtliche früheren Befunde der Psychologie erwiesen sich als gefälscht."], correct: 0, explanation: "„… ließ sich ein beträchtlicher Teil der ursprünglichen Befunde nicht oder nur in deutlich abgeschwächter Form bestätigen.“ – ein Teil, nicht alle; von Fälschung ist keine Rede." },
          { stem: "Welche Schlussfolgerung weist der Vortrag ausdrücklich zurück?", stemEn: "Which conclusion does the lecture explicitly reject?", options: ["Dass die Psychologie insgesamt unseriös sei.", "Dass methodische Reformen nötig waren.", "Dass Hypothesen vorab registriert werden sollten.", "Dass Rohdaten geteilt werden sollten."], correct: 0, explanation: "„Daraus zu schließen, die gesamte Disziplin sei unseriös, wäre allerdings voreilig.“" },
          { stem: "Welche methodische Reform wird genannt?", stemEn: "Which methodological reform is mentioned?", options: ["Die öffentliche Registrierung von Hypothesen vor der Datenerhebung.", "Der Verzicht auf Laborexperimente.", "Eine staatliche Zulassung für Forschende.", "Die Begrenzung auf kleine Stichproben."], correct: 0, explanation: "„Hypothesen werden heute häufig vor der Datenerhebung öffentlich registriert …“" }
        ]
      },
      {
        id: "h_c1_4",
        title: "Podcast-Interview: Hitzeschutz in der Stadt",
        category: "Stadtentwicklung & Gesundheit (C1 • 1200L)",
        transcript: "Moderatorin: Frau Dr. Albers, Sie fordern kommunale Hitzeaktionspläne. Ist das nicht übertrieben? – Albers: Keineswegs. Hitze ist hierzulande inzwischen eines der am meisten unterschätzten Gesundheitsrisiken; in besonders heißen Sommern sterben Schätzungen zufolge mehrere tausend Menschen an ihren Folgen, vor allem Ältere und Vorerkrankte. Begrünte Fassaden und Trinkbrunnen sind sinnvoll, greifen aber zu kurz, solange niemand weiß, wer allein lebende Seniorinnen und Senioren an Hitzetagen überhaupt erreicht. Worauf es ankommt, ist daher die Koordination zwischen Gesundheitsamt, Pflegediensten und Nachbarschaft.",
        dictationSentence: "Hitze ist eines der am meisten unterschätzten Gesundheitsrisiken.",
        clozeBefore: "Begrünte Fassaden und Trinkbrunnen sind sinnvoll, greifen aber zu ",
        clozeTarget: "kurz",
        clozeAfter: ", solange niemand weiß, wer allein lebende Seniorinnen und Senioren an Hitzetagen überhaupt erreicht.",
        clozeOptions: ["kurz", "schnell", "spät", "selten"],
        questions: [
          { stem: "Wie begründet Dr. Albers ihre Forderung nach Hitzeaktionsplänen?", stemEn: "How does Dr. Albers justify her call for heat action plans?", options: ["Hitze werde als Gesundheitsrisiko unterschätzt und fordere in heißen Sommern tausende Todesopfer.", "Hitzeaktionspläne seien billiger als begrünte Fassaden.", "Die Bevölkerung verlange seit Jahren mehr Trinkbrunnen.", "Die Gesundheitsämter hätten zu wenig Aufgaben."], correct: 0, explanation: "„… eines der am meisten unterschätzten Gesundheitsrisiken; in besonders heißen Sommern sterben … mehrere tausend Menschen …“" },
          { stem: "Warum reichen begrünte Fassaden und Trinkbrunnen laut Albers nicht aus?", stemEn: "Why, according to Albers, are green facades and drinking fountains not enough?", options: ["Weil unklar ist, wer allein lebende ältere Menschen an Hitzetagen erreicht.", "Weil sie im Winter keinen Nutzen haben.", "Weil sie die Luftqualität verschlechtern.", "Weil Pflegedienste sie ablehnen."], correct: 0, explanation: "„… greifen aber zu kurz, solange niemand weiß, wer allein lebende Seniorinnen und Senioren an Hitzetagen überhaupt erreicht.“" },
          { stem: "Was hält Albers für ausschlaggebend?", stemEn: "What does Albers consider decisive?", options: ["Die Koordination zwischen Gesundheitsamt, Pflegediensten und Nachbarschaft.", "Möglichst viele Einzelmaßnahmen gleichzeitig.", "Ein generelles Verbot von Arbeit im Freien.", "Mehr Klimaanlagen in Privatwohnungen."], correct: 0, explanation: "„Worauf es ankommt, ist daher die Koordination zwischen Gesundheitsamt, Pflegediensten und Nachbarschaft.“" }
        ]
      }
    ]
  };
  Object.keys(NEW_TRACKS).forEach((lv) => {
    C.listening[lv] = C.listening[lv] || [];
    NEW_TRACKS[lv].forEach((t) => addById(C.listening[lv], t));
  });

  /* ================================================================ 4. ARABIC */
  setIfMissing(X.arStems, {
    /* new listening tracks */
    h_b2_3_0: "ماذا يجب على الطلاب فعله ابتداءً من فبراير للعمل في قاعة المطالعة؟",
    h_b2_3_1: "ماذا يحدث إذا ترك المرء مكانه لأكثر من نصف ساعة؟",
    h_b2_3_2: "ما القاعدة التي تسري على غرف العمل الجماعي؟",
    h_b2_4_0: "كيف يمكن للطلاب شراء الوجبات المتبقية؟",
    h_b2_4_1: "ما الحصيلة التي تعلنها الإدارة بعد شهرين؟",
    h_c1_3_0: "ماذا يُقصد بأزمة إعادة إنتاج النتائج (Replikationskrise) حسب المحاضرة؟",
    h_c1_3_1: "ما الاستنتاج الذي ترفضه المحاضرة صراحةً؟",
    h_c1_3_2: "ما الإصلاح المنهجي المذكور؟",
    h_c1_4_0: "كيف تبرّر الدكتورة ألبرس مطالبتها بخطط عمل لمواجهة موجات الحرّ؟",
    h_c1_4_1: "لماذا لا تكفي الواجهات الخضراء ونوافير مياه الشرب حسب ألبرس؟",
    h_c1_4_2: "ما الذي تعتبره ألبرس حاسمًا؟",
    /* existing listening tracks B1–C1 */
    h_b1_1_0: "ما الأثران الإيجابيان اللذان تؤكدهما التقييمات الأولى؟",
    h_b1_1_1: "ما الهدف الرئيسي للبلديات بالنسبة للموظفين المتنقّلين إلى العمل؟",
    h_b1_2_0: "ما الذي ساعد الطالبة أكثر من غيره على تحسين لغتها الألمانية بسرعة؟",
    h_b1_3_0: "في أي عام ابتكرت هيرتا هويفر صلصة الكاري فورست الشهيرة؟",
    h_b2_1_0: "ما السبب الرئيسي الذي تذكره الشركات لاستقرار الإنتاجية؟",
    h_b2_2_0: "ما التحوّل الذي تطالب به منظمات حماية البيئة في جبال الألب؟",
    h_c1_1_0: "ما النتيجة المجتمعية التي تنتج عن إعطاء الخوارزميات الأولوية للمحتوى المثير للعواطف؟",
    h_c1_2_0: "ما الحدّ الذي يرسمه النص بين العلاج الجيني الجسدي والتدخّل في الخط الجرثومي؟",
    /* existing reading questions B1–C1 (content.js) */
    p3_q1: "ما الفكرة الرئيسية للنص كاملًا؟",
    p3_q2: "لماذا يجب بناء آلاف الكيلومترات من خطوط الجهد العالي الجديدة؟",
    p3_q3: "ماذا يمكن أن نستنتج من عبارة «الطبيعة المتذبذبة لطاقة الرياح والطاقة الشمسية» بالنسبة لشبكة الكهرباء؟",
    p3_q4: "ما معنى كلمة «erheblichen» في عبارة «vor erheblichen logistischen Herausforderungen» في الفقرة الثالثة؟",
    p3_q5: "ما مقدار حاجة ألمانيا من الكهرباء الذي تستطيع منشآت الرياح والطاقة الشمسية تغطيته في الأيام المواتية؟",
    p3_q6: "ما الوظيفة البلاغية لكلمة «Gleichzeitig» في بداية الفقرة الثالثة؟",
    p3_q7: "ما تضارب المصالح الأساسي الذي يتّضح من مثال المبادرات المدنية في الفقرة الثالثة؟",
    p4_q1: "ماذا يصف هذا النص التاريخي في جوهره؟",
    p4_q2: "بماذا أجاب غونتر شابوفسكي عن سؤال: متى يسري نظام السفر الجديد؟",
    p4_q3: "لماذا فتح حرّاس الحدود في شارع بورنهولمر الحواجز في النهاية؟",
    p4_q4: "ماذا تعني العبارة «انتشرت كالنار في الهشيم» في الفقرة الثالثة؟",
    p4_q5: "عند أي معبر حدودي فتح الجنود الحواجز أولًا في الساعة 23:30 يوم 9 نوفمبر 1989؟",
    p4_q6: "ما الجوّ السائد في الجملة الأخيرة من الفقرة الثالثة؟",
    p5_q1: "فيمَ تكمن القيمة الحقيقية لثقافة المقاهي الفيينية برأي الكاتب؟",
    p5_q2: "كيف يبني الكاتب المقارنة المتضادّة في الفقرة الثالثة؟",
    p5_q3: "ماذا قصد ستيفان تسفايغ على الأرجح بوصف «واحة ديمقراطية» في الفقرة الأولى؟",
    p5_q4: "ما وظيفة كلمة «fungierten» في الفقرة الثانية وما معناها؟",
    p5_q5: "في أي عام اعترفت اليونسكو بثقافة المقاهي الفيينية تراثًا ثقافيًا؟",
    p5_q6: "أيّ المفكرين والكتّاب يُذكرون بالاسم في الفقرة الثانية؟",
    p5_q7: "ما الوظيفة الرمزية لكأس الماء التقليدي على الصينية الفضية؟",
    p6_q1: "ما الفرق النوعي الذي يحلّله النص بين ثورة الذكاء الاصطناعي الحالية وموجات الأتمتة السابقة؟",
    p6_q2: "ما النتيجة التي يستخلصها الكاتب في الفقرة الثالثة بالنسبة للتعليم؟",
    p6_q3: "ماذا يعني الاسم «Flankierung» في عبارة «eine proaktive arbeitsmarkt- und bildungspolitische Flankierung» في الفقرة الثالثة؟",
    p6_q4: "ما الموقف الذي يتخذه الكاتب من النقاش حول الذكاء الاصطناعي؟",
    p6_q5: "ما المهام المتقدّمة المحدّدة التي يذكرها النص في الفقرة الأولى ويتدخّل فيها الذكاء الاصطناعي اليوم؟",
    p6_q6: "ماذا يعني مصطلح «epistemische Urteilsfähigkeit» (القدرة على الحكم المعرفي) في الفقرة الثالثة؟",
    p6_q7: "ما الخطر الاجتماعي الاقتصادي الذي يراه باحثو سوق العمل في الفقرة الثانية في حال تطوّر غير منظَّم؟"
  });

  setIfMissing(X.arWords, {
    /* vocab of existing passages (content.js) */
    "erneuerbare": "متجدّدة",
    "Transformationsprojekt": "مشروع تحوّل",
    "Hochspannungsleitungen": "خطوط الجهد العالي",
    "Bürgerinitiativen": "مبادرات مدنية / لجان مواطنين",
    "schwankende": "متذبذبة / متقلّبة",
    "Spaltung": "انقسام",
    "beiläufig": "عَرَضًا / بشكل عابر",
    "unverzüglich": "فورًا / دون تأخير",
    "Lauffeuer": "النار في الهشيم (انتشار سريع)",
    "Schlagbäume": "حواجز الطرق (عند الحدود)",
    "immateriellen": "غير المادّي",
    "verweilen": "يمكث / يطيل البقاء",
    "obligatorischen": "المعتاد / الإلزامي",
    "Nährboden": "أرض خصبة / بيئة حاضنة",
    "Entschleunigung": "إبطاء الإيقاع / التمهّل",
    "substituierten": "استبدلت / حلّت محلّ",
    "unveräußerliches": "غير قابل للتصرّف / لا يُنتزَع",
    "divergierende": "متباينة / متعارضة",
    "Halbwertszeit": "عمر النصف (مدة الصلاحية)",
    /* C.words without Arabic */
    "Hochspannungsleitung": "خط كهرباء عالي الجهد",
    "Bürgerinitiative": "مبادرة مدنية / لجنة مواطنين",
    "Schlagbaum": "حاجز (عند الحدود)",
    "Photovoltaik": "الطاقة الكهروضوئية (الألواح الشمسية)",
    "Ersparnis": "توفير / وَفْر",
    "Lohnausgleich": "تعويض الأجر (دون خفض الراتب)",
    "Zeitdiktat": "سطوة الوقت / ضغط الوقت",
    "Refugium": "ملاذ",
    "Wertschöpfung": "خلق القيمة (القيمة المضافة)",
    "Monopol": "احتكار",
    "Flankierung": "إجراءات مرافِقة داعمة",
    "Disruption": "اضطراب جذري / تحوّل مُزعزِع",
    "Epistemologie": "نظرية المعرفة (الإبستمولوجيا)",
    /* vocab key fixed below (p0_a1_hallo_325) */
    "heißt": "اسمه / يُدعى"
  });

  /* ================================================================ 5. EXAM PREP */
  X.examPrep = X.examPrep || { rf: [], jnt: [] };
  X.examPrep.rf = X.examPrep.rf || [];
  X.examPrep.jnt = X.examPrep.jnt || [];
  const RF = [
    {
      id: "rf_a2_1", level: "A2", exam: "Goethe", title: "E-Mail: Mein neues Leben in Leipzig", minutes: 5,
      text: "Liebe Sara,\nendlich habe ich Zeit, dir zu schreiben! Seit drei Wochen wohne ich jetzt in Leipzig. Meine Wohnung ist klein, aber hell, und sie liegt nur zehn Minuten zu Fuß von der Uni entfernt. Mit dem Fahrrad brauche ich sogar nur vier Minuten. Meine Mitbewohnerin heißt Jana, sie kommt aus Dresden und studiert Medizin. Am Wochenende kochen wir oft zusammen. Leider ist die Küche sehr klein, deshalb essen wir meistens im Wohnzimmer. Im Dezember habe ich zwei Wochen Ferien. Möchtest du mich dann besuchen? Du kannst bei mir auf dem Sofa schlafen, es ist sehr bequem!\nViele Grüße\nLina",
      items: [
        { s: "Lina wohnt seit drei Wochen in Leipzig.", a: "R", ev: "Seit drei Wochen wohne ich jetzt in Leipzig.", en: "Lina has been living in Leipzig for three weeks.", ar: "تسكن لينا في لايبزيغ منذ ثلاثة أسابيع." },
        { s: "Lina braucht zu Fuß zwanzig Minuten zur Uni.", a: "F", ev: "nur zehn Minuten zu Fuß von der Uni entfernt", en: "Lina needs twenty minutes on foot to get to university.", ar: "تحتاج لينا عشرين دقيقة سيرًا على الأقدام للوصول إلى الجامعة." },
        { s: "Linas Mitbewohnerin kommt aus Dresden.", a: "R", ev: "sie kommt aus Dresden", en: "Lina's flatmate is from Dresden.", ar: "زميلة لينا في السكن من مدينة دريسدن." },
        { s: "Lina und Jana essen meistens in der Küche.", a: "F", ev: "deshalb essen wir meistens im Wohnzimmer", en: "Lina and Jana usually eat in the kitchen.", ar: "تأكل لينا ويانا غالبًا في المطبخ." },
        { s: "Lina hat im Dezember zwei Wochen frei.", a: "R", ev: "Im Dezember habe ich zwei Wochen Ferien.", en: "Lina has two weeks off in December.", ar: "لدى لينا عطلة لمدة أسبوعين في ديسمبر." },
        { s: "Sara soll bei ihrem Besuch im Hotel schlafen.", a: "F", ev: "Du kannst bei mir auf dem Sofa schlafen", en: "Sara is supposed to sleep in a hotel during her visit.", ar: "من المفترض أن تنام سارة في فندق أثناء زيارتها." }
      ]
    },
    {
      id: "rf_a2_2", level: "A2", exam: "Goethe", title: "Aushang: Sommerfest im Studentenwohnheim", minutes: 5,
      text: "Sommerfest im Wohnheim Am Lindenpark!\nAm Samstag, den 14. Juni, feiern wir ab 16 Uhr im Garten hinter Haus B. Für Getränke sorgt der Wohnheimrat, das Essen bringen alle selbst mit: Bitte bringt einen Salat, einen Kuchen oder etwas zum Grillen mit. Der Grill ist ab 18 Uhr heiß. Um 20 Uhr spielt die Band „Die Nachbarn“, danach legt ein DJ auf. Wichtig: Ab 22 Uhr müssen wir draußen leise sein, dann geht die Party im Gemeinschaftsraum im Keller weiter. Bei Regen feiern wir dort von Anfang an. Gäste sind herzlich willkommen! Fragen? Schreibt an Tobias, Zimmer 112.",
      items: [
        { s: "Das Fest beginnt am Nachmittag.", a: "R", ev: "feiern wir ab 16 Uhr im Garten hinter Haus B", en: "The party starts in the afternoon.", ar: "يبدأ الحفل بعد الظهر." },
        { s: "Die Bewohner müssen die Getränke selbst mitbringen.", a: "F", ev: "Für Getränke sorgt der Wohnheimrat", en: "Residents have to bring their own drinks.", ar: "يجب على السكان إحضار المشروبات بأنفسهم." },
        { s: "Ab 18 Uhr kann man grillen.", a: "R", ev: "Der Grill ist ab 18 Uhr heiß.", en: "You can barbecue from 6 p.m.", ar: "يمكن الشواء ابتداءً من الساعة السادسة مساءً." },
        { s: "Um 22 Uhr ist das Fest zu Ende.", a: "F", ev: "dann geht die Party im Gemeinschaftsraum im Keller weiter", en: "The party is over at 10 p.m.", ar: "ينتهي الحفل في الساعة العاشرة مساءً." },
        { s: "Wenn es regnet, feiert man im Keller.", a: "R", ev: "Bei Regen feiern wir dort von Anfang an.", en: "If it rains, the party takes place in the basement.", ar: "إذا أمطرت، يُقام الحفل في القبو." },
        { s: "Nur Bewohner des Wohnheims dürfen kommen.", a: "F", ev: "Gäste sind herzlich willkommen!", en: "Only residents of the hall may come.", ar: "يُسمح فقط لسكان السكن الطلابي بالحضور." }
      ]
    },
    {
      id: "rf_b1_1", level: "B1", exam: "Goethe", title: "Blogeintrag: Mein Jahr als Au-pair", minutes: 6,
      text: "Vor einem Jahr bin ich aus Amman nach Freiburg gekommen, um als Au-pair bei Familie Hofmann zu arbeiten. Ehrlich gesagt hatte ich am Anfang große Angst, denn mein Deutsch war damals noch ziemlich schlecht. Die beiden Kinder, Paul und Emma, haben mir aber sehr geholfen: Sie korrigieren mich bis heute, wenn ich einen Fehler mache – manchmal etwas zu oft! Morgens bringe ich die Kinder zur Schule, nachmittags mache ich mit ihnen Hausaufgaben oder wir gehen auf den Spielplatz. Zweimal pro Woche besuche ich abends einen Sprachkurs an der Volkshochschule. Dort habe ich auch meine beste Freundin kennengelernt, eine Spanierin aus Valencia. Im Herbst möchte ich in Deutschland studieren, am liebsten Architektur. Die Zusage der Universität habe ich noch nicht, aber ich bin optimistisch. Familie Hofmann hat schon gesagt, dass ich am Wochenende jederzeit zu Besuch kommen darf.",
      items: [
        { s: "Die Autorin hatte am Anfang kaum Angst.", a: "F", ev: "Ehrlich gesagt hatte ich am Anfang große Angst", en: "At the beginning the author was hardly afraid.", ar: "لم تكن الكاتبة خائفة تقريبًا في البداية." },
        { s: "Die Kinder korrigieren noch heute ihr Deutsch.", a: "R", ev: "Sie korrigieren mich bis heute, wenn ich einen Fehler mache", en: "The children still correct her German today.", ar: "ما زال الطفلان يصحّحان لغتها الألمانية حتى اليوم." },
        { s: "Sie besucht jeden Abend einen Sprachkurs.", a: "F", ev: "Zweimal pro Woche besuche ich abends einen Sprachkurs", en: "She attends a language course every evening.", ar: "تحضر دورة لغة كل مساء." },
        { s: "Ihre beste Freundin hat sie im Sprachkurs kennengelernt.", a: "R", ev: "Dort habe ich auch meine beste Freundin kennengelernt", en: "She met her best friend in the language course.", ar: "تعرّفت على أعزّ صديقاتها في دورة اللغة." },
        { s: "Sie hat schon einen Studienplatz für Architektur.", a: "F", ev: "Die Zusage der Universität habe ich noch nicht", en: "She already has a place to study architecture.", ar: "لديها بالفعل مقعد دراسي في الهندسة المعمارية." },
        { s: "Sie darf Familie Hofmann auch später besuchen.", a: "R", ev: "dass ich am Wochenende jederzeit zu Besuch kommen darf", en: "She may visit the Hofmann family later on, too.", ar: "يُسمح لها بزيارة عائلة هوفمان لاحقًا أيضًا." }
      ]
    },
    {
      id: "rf_b1_2", level: "B1", exam: "telc", title: "Zeitungsmeldung: Neue Fahrradstraße zum Campus", minutes: 6,
      text: "Seit Montag ist die Goethestraße offiziell eine Fahrradstraße. Radfahrerinnen und Radfahrer dürfen dort jetzt nebeneinander fahren, Autos sind nur noch für Anwohner erlaubt und dürfen höchstens 30 Kilometer pro Stunde fahren. Die Stadt reagiert damit auf einen Antrag des Studierendenparlaments, denn die Straße verbindet den Hauptbahnhof mit dem Campus. Nach Zählungen der Verwaltung nutzen dort an Werktagen etwa 4.000 Menschen das Fahrrad. Nicht alle sind zufrieden: Einige Geschäftsleute befürchten, dass ihre Kundschaft keine Parkplätze mehr findet. Die Stadt hat deshalb versprochen, in einer Seitenstraße zwanzig neue Kurzzeitparkplätze einzurichten. Nach einem Jahr soll geprüft werden, ob sich die Regelung bewährt hat.",
      items: [
        { s: "In der Goethestraße dürfen gar keine Autos mehr fahren.", a: "F", ev: "Autos sind nur noch für Anwohner erlaubt", en: "No cars at all are allowed on Goethestraße any more.", ar: "لم يعد يُسمح لأي سيارة بالسير في شارع غوته." },
        { s: "Die Idee für die Fahrradstraße kam von Studierenden.", a: "R", ev: "Die Stadt reagiert damit auf einen Antrag des Studierendenparlaments", en: "The idea for the cycle street came from students.", ar: "جاءت فكرة شارع الدراجات من الطلاب." },
        { s: "An Werktagen fahren dort etwa 4.000 Menschen Rad.", a: "R", ev: "nutzen dort an Werktagen etwa 4.000 Menschen das Fahrrad", en: "About 4,000 people cycle there on weekdays.", ar: "يركب نحو 4000 شخص الدراجة هناك في أيام العمل." },
        { s: "Alle Geschäftsleute sind mit der neuen Regelung zufrieden.", a: "F", ev: "Einige Geschäftsleute befürchten, dass ihre Kundschaft keine Parkplätze mehr findet.", en: "All shop owners are happy with the new rule.", ar: "جميع أصحاب المحلات راضون عن القاعدة الجديدة." },
        { s: "Die neuen Parkplätze entstehen direkt in der Goethestraße.", a: "F", ev: "in einer Seitenstraße zwanzig neue Kurzzeitparkplätze einzurichten", en: "The new parking spaces will be created directly on Goethestraße.", ar: "ستُنشأ مواقف السيارات الجديدة في شارع غوته مباشرةً." },
        { s: "Die Regelung soll nach einiger Zeit überprüft werden.", a: "R", ev: "Nach einem Jahr soll geprüft werden, ob sich die Regelung bewährt hat.", en: "The rule is to be reviewed after some time.", ar: "من المقرّر مراجعة القاعدة بعد فترة." }
      ]
    },
    {
      id: "rf_b2_1", level: "B2", exam: "telc", title: "Studie: Nebenjobs im Studium", minutes: 7,
      text: "Mehr als die Hälfte der Studierenden in Deutschland arbeitet neben dem Studium. Das geht aus einer aktuellen Befragung hervor, an der rund 12.000 Studierende teilgenommen haben. Während früher vor allem Kellnern und Nachhilfe typische Nebenjobs waren, arbeitet inzwischen ein wachsender Anteil als studentische Hilfskraft an der eigenen Hochschule oder als Werkstudent in Unternehmen. Gerade Letzteres bietet den Vorteil, dass sich erste Berufserfahrungen sammeln lassen, die später den Einstieg ins Arbeitsleben erleichtern. Die Befragung zeigt jedoch auch eine Kehrseite: Wer mehr als fünfzehn Stunden pro Woche arbeitet, gibt deutlich häufiger an, mit dem Studium in Verzug zu sein. Die Autorinnen der Studie betonen allerdings, dass daraus nicht zwangsläufig folge, dass der Job die Ursache sei; möglicherweise arbeiteten gerade jene Studierenden viel, die ohnehin wenig finanzielle Unterstützung von zu Hause erhielten und auch andere Belastungen trügen. Sie empfehlen, die staatliche Ausbildungsförderung so zu gestalten, dass niemand aus reiner Not mehr als ein Drittel seiner Woche mit Erwerbsarbeit verbringen muss.",
      items: [
        { s: "An der Befragung haben rund 12.000 Studierende teilgenommen.", a: "R", ev: "an der rund 12.000 Studierende teilgenommen haben", en: "Around 12,000 students took part in the survey.", ar: "شارك في الاستطلاع نحو 12000 طالب." },
        { s: "Ein wachsender Teil der Studierenden arbeitet an der Hochschule oder als Werkstudent.", a: "R", ev: "arbeitet inzwischen ein wachsender Anteil als studentische Hilfskraft an der eigenen Hochschule oder als Werkstudent in Unternehmen", en: "A growing share of students works at the university or as a working student.", ar: "تعمل نسبة متزايدة من الطلاب في الجامعة أو كطلاب عاملين في الشركات." },
        { s: "Werkstudentenjobs können den späteren Berufseinstieg erleichtern.", a: "R", ev: "die später den Einstieg ins Arbeitsleben erleichtern", en: "Working-student jobs can make it easier to start a career later.", ar: "يمكن لوظائف الطالب العامل أن تسهّل دخول سوق العمل لاحقًا." },
        { s: "Die Studie beweist, dass viel Arbeit das Studium verlängert.", a: "F", ev: "dass daraus nicht zwangsläufig folge, dass der Job die Ursache sei", en: "The study proves that a lot of work makes studies take longer.", ar: "تُثبت الدراسة أن العمل الكثير يطيل مدة الدراسة." },
        { s: "Wer mehr als fünfzehn Stunden arbeitet, ist seltener mit dem Studium im Verzug.", a: "F", ev: "gibt deutlich häufiger an, mit dem Studium in Verzug zu sein", en: "Those who work more than fifteen hours are less often behind in their studies.", ar: "مَن يعمل أكثر من خمس عشرة ساعة يتأخر في دراسته بشكل أقل." },
        { s: "Die Autorinnen fordern ein Verbot von Nebenjobs während des Studiums.", a: "F", ev: "Sie empfehlen, die staatliche Ausbildungsförderung so zu gestalten", en: "The authors call for a ban on part-time jobs during studies.", ar: "تطالب الباحثات بحظر الوظائف الجانبية أثناء الدراسة." }
      ]
    },
    {
      id: "rf_b2_2", level: "B2", exam: "telc", title: "Kommentar: Die Bibliothek als dritter Ort", minutes: 7,
      text: "Totgesagte leben länger: Obwohl Fachliteratur heute zu großen Teilen digital verfügbar ist, sind die Lesesäle vieler Universitätsbibliotheken in der Prüfungszeit überfüllter denn je. Das liegt nicht daran, dass Studierende wieder häufiger gedruckte Bücher ausleihen – die Ausleihzahlen sinken seit Jahren. Gesucht wird vielmehr ein Ort, an dem man konzentriert arbeiten kann, ohne von Mitbewohnern, vom Kühlschrank oder vom eigenen Bett abgelenkt zu werden. Soziologen sprechen von einem „dritten Ort“ zwischen Zuhause und Arbeitsplatz. Einige Hochschulen haben darauf reagiert, indem sie Öffnungszeiten verlängert und Gruppenarbeitsräume eingerichtet haben. Andere tun sich schwer, weil zusätzliches Personal fehlt. Dabei wäre es ein Fehler, Bibliotheken nur noch als Buchlager zu betrachten, deren Etat man angesichts der Digitalisierung kürzen kann. Wer an ihnen spart, spart am Lernort selbst.",
      items: [
        { s: "In der Prüfungszeit sind viele Lesesäle besonders voll.", a: "R", ev: "sind die Lesesäle vieler Universitätsbibliotheken in der Prüfungszeit überfüllter denn je", en: "During exam time many reading rooms are especially full.", ar: "تكون قاعات مطالعة كثيرة مزدحمة بشكل خاص في فترة الامتحانات." },
        { s: "Studierende leihen heute wieder mehr gedruckte Bücher aus.", a: "F", ev: "die Ausleihzahlen sinken seit Jahren", en: "Students are borrowing more printed books again today.", ar: "يستعير الطلاب اليوم كتبًا مطبوعة أكثر من جديد." },
        { s: "Viele suchen in der Bibliothek vor allem einen ruhigen Arbeitsplatz.", a: "R", ev: "Gesucht wird vielmehr ein Ort, an dem man konzentriert arbeiten kann", en: "Many people look above all for a quiet place to work in the library.", ar: "يبحث كثيرون في المكتبة قبل كل شيء عن مكان هادئ للعمل." },
        { s: "Ein „dritter Ort“ liegt zwischen Zuhause und Arbeitsplatz.", a: "R", ev: "Soziologen sprechen von einem „dritten Ort“ zwischen Zuhause und Arbeitsplatz.", en: "A 'third place' lies between home and the workplace.", ar: "«المكان الثالث» يقع بين البيت ومكان العمل." },
        { s: "Alle Hochschulen haben ihre Öffnungszeiten verlängert.", a: "F", ev: "Andere tun sich schwer, weil zusätzliches Personal fehlt.", en: "All universities have extended their opening hours.", ar: "مدّدت جميع الجامعات ساعات عمل مكتباتها." },
        { s: "Der Autor hält Kürzungen bei den Bibliotheken für vertretbar.", a: "F", ev: "Wer an ihnen spart, spart am Lernort selbst.", en: "The author considers cuts to libraries justifiable.", ar: "يرى الكاتب أن تقليص ميزانيات المكتبات أمر مقبول." }
      ]
    }
  ];
  const JNT = [
    {
      id: "jnt_b2_1", level: "B2", title: "Schlaf und Lernerfolg", minutes: 10,
      text: "Dass ausreichender Schlaf für das Lernen wichtig ist, gehört zu den am besten belegten Erkenntnissen der Gedächtnisforschung. Während des Tiefschlafs werden neu aufgenommene Informationen offenbar vom Hippocampus, einer Art Zwischenspeicher, in langfristige Gedächtnisnetzwerke der Großhirnrinde übertragen. Versuchspersonen, die nach dem Lernen einer Wortliste schlafen durften, erinnerten sich in Experimenten am nächsten Tag an deutlich mehr Begriffe als jene, die wach bleiben mussten.\nFür Studierende ist diese Erkenntnis von unmittelbarer Bedeutung. Befragungen zeigen, dass viele von ihnen in der Prüfungsphase ihre Schlafdauer reduzieren, um mehr Zeit zum Lernen zu gewinnen. Eine Untersuchung an einer US-amerikanischen Universität ergab zudem, dass Studierende mit unregelmäßigen Schlafzeiten im Durchschnitt schlechtere Noten erzielten als ihre Kommilitonen mit festem Rhythmus. Die Forschenden weisen jedoch darauf hin, dass dieser Zusammenhang nicht zwingend auf eine direkte Wirkung des Schlafs zurückgehen muss: Auch Nebenjobs oder psychische Belastungen könnten sowohl den Schlaf als auch die Leistungen beeinträchtigen.\nUnbestritten ist hingegen, dass sogenannte Nachtschichten vor Prüfungen kontraproduktiv sind. Wer die Nacht vor einer Klausur durcharbeitet, kann zwar kurzfristig Fakten wiederholen, ruft aber komplexe Zusammenhänge am nächsten Tag schlechter ab. Schlafforscher empfehlen daher, das Lernpensum über mehrere Wochen zu verteilen und die letzte Nacht vor der Prüfung bewusst zum Schlafen zu nutzen.",
      items: [
        { s: "Dass Schlaf für das Lernen wichtig ist, ist wissenschaftlich gut belegt.", a: "J", ev: "gehört zu den am besten belegten Erkenntnissen der Gedächtnisforschung", en: "That sleep is important for learning is well supported by research.", ar: "أهمية النوم للتعلّم مثبتة علميًا بشكل جيد." },
        { s: "In den Experimenten erinnerten sich die wach gebliebenen Personen an mehr Wörter.", a: "N", ev: "erinnerten sich in Experimenten am nächsten Tag an deutlich mehr Begriffe als jene, die wach bleiben mussten", en: "In the experiments, the people who stayed awake remembered more words.", ar: "في التجارب تذكّر الأشخاص الذين بقوا مستيقظين كلمات أكثر." },
        { s: "Die meisten Studierenden schlafen in der Prüfungsphase weniger als sechs Stunden.", a: "T", ev: "Der Text sagt nur, dass „viele“ ihre Schlafdauer reduzieren; weder eine Mehrheit noch eine Stundenzahl wird genannt.", en: "Most students sleep less than six hours during the exam period.", ar: "ينام معظم الطلاب أقل من ست ساعات في فترة الامتحانات." },
        { s: "Unregelmäßiger Schlaf ist nachweislich die Ursache schlechterer Noten.", a: "N", ev: "dass dieser Zusammenhang nicht zwingend auf eine direkte Wirkung des Schlafs zurückgehen muss", en: "Irregular sleep has been proven to cause lower grades.", ar: "ثبت أن النوم غير المنتظم هو سبب الدرجات الأسوأ." },
        { s: "Auch Nebenjobs könnten Schlaf und Leistungen zugleich beeinträchtigen.", a: "J", ev: "Auch Nebenjobs oder psychische Belastungen könnten sowohl den Schlaf als auch die Leistungen beeinträchtigen.", en: "Part-time jobs could also impair both sleep and performance.", ar: "قد تؤثر الوظائف الجانبية أيضًا سلبًا على النوم والأداء معًا." },
        { s: "Die Teilnehmenden der US-Untersuchung studierten überwiegend Naturwissenschaften.", a: "T", ev: "Über die Studienfächer der Teilnehmenden macht der Text keine Angaben.", en: "The participants in the US study mainly studied natural sciences.", ar: "كان المشاركون في الدراسة الأمريكية يدرسون العلوم الطبيعية في الغالب." },
        { s: "Wer die Nacht vor einer Klausur durcharbeitet, ruft komplexe Zusammenhänge schlechter ab.", a: "J", ev: "ruft aber komplexe Zusammenhänge am nächsten Tag schlechter ab", en: "Those who work through the night before an exam recall complex connections less well.", ar: "مَن يسهر الليل كلّه قبل الامتحان يسترجع العلاقات المعقّدة بشكل أسوأ." },
        { s: "Schlafforscher raten, am Prüfungstag auf Kaffee zu verzichten.", a: "T", ev: "Kaffee oder andere Genussmittel erwähnt der Text nicht; empfohlen werden nur verteiltes Lernen und Schlaf.", en: "Sleep researchers advise avoiding coffee on the day of the exam.", ar: "ينصح باحثو النوم بالامتناع عن القهوة يوم الامتحان." }
      ]
    },
    {
      id: "jnt_b2_2", level: "B2", title: "Secondhand-Mode: Nachhaltig oder nur ein gutes Gewissen?", minutes: 10,
      text: "Gebrauchte Kleidung hat ihr verstaubtes Image weitgehend abgelegt. Was früher vor allem aus Geldnot im Secondhandladen gekauft wurde, gilt heute gerade unter jungen Erwachsenen als Ausdruck eines bewussten Lebensstils. Besonders gefragt sind Vintage-Stücke aus den Neunzigerjahren. Online-Plattformen, auf denen Privatpersonen ihre Kleidung weiterverkaufen, verzeichnen seit Jahren steigende Nutzerzahlen.\nAus ökologischer Sicht ist diese Entwicklung grundsätzlich zu begrüßen. Die Herstellung von Textilien verbraucht große Mengen Wasser und Energie; jedes Kleidungsstück, das länger getragen wird, verringert den Bedarf an Neuware. Ob der Boom tatsächlich zu weniger Neukäufen führt, ist allerdings fraglich. Eine Umfrage unter Plattformnutzern ergab, dass ein Teil von ihnen die Einnahmen aus dem Weiterverkauf unmittelbar in neue Kleidung investiert. Kritiker sprechen deshalb von einem „Rebound-Effekt“: Das gute Gewissen beim Verkauf rechtfertige den nächsten Einkauf.\nHinzu kommt der Versand, der in der Debatte oft übersehen wird. Wird ein Pullover mehrfach zwischen Käufern hin- und hergeschickt, weil er nicht passt, schrumpft sein ökologischer Vorteil; zudem fällt jedes Mal Verpackungsmaterial an. Fachleute raten daher, beim Kauf auf genaue Maßangaben zu achten und, wo möglich, lokale Tauschbörsen zu nutzen. Den größten Effekt habe jedoch nach wie vor eine einfache Maßnahme: Kleidung so lange wie möglich selbst zu tragen.",
      items: [
        { s: "Secondhandkleidung kaufen heute fast nur Menschen mit wenig Geld.", a: "N", ev: "gilt heute gerade unter jungen Erwachsenen als Ausdruck eines bewussten Lebensstils", en: "Today second-hand clothing is bought almost only by people with little money.", ar: "لا يشتري الملابس المستعملة اليوم إلا ذوو الدخل المحدود تقريبًا." },
        { s: "Plattformen für den Weiterverkauf haben seit Jahren immer mehr Nutzer.", a: "J", ev: "verzeichnen seit Jahren steigende Nutzerzahlen", en: "Resale platforms have been gaining more and more users for years.", ar: "تشهد منصّات إعادة البيع تزايدًا في عدد المستخدمين منذ سنوات." },
        { s: "Die Plattformen erzielen inzwischen höhere Umsätze als klassische Modegeschäfte.", a: "T", ev: "Umsätze oder einen Vergleich mit Modegeschäften nennt der Text nicht.", en: "The platforms now generate higher sales than traditional fashion shops.", ar: "تحقق المنصّات الآن مبيعات أعلى من متاجر الأزياء التقليدية." },
        { s: "Alle Nutzer investieren ihre Einnahmen sofort in neue Kleidung.", a: "N", ev: "dass ein Teil von ihnen die Einnahmen aus dem Weiterverkauf unmittelbar in neue Kleidung investiert", en: "All users immediately spend their earnings on new clothes.", ar: "ينفق جميع المستخدمين أرباحهم فورًا على ملابس جديدة." },
        { s: "Ob der Boom die Zahl der Neukäufe verringert, ist unsicher.", a: "J", ev: "Ob der Boom tatsächlich zu weniger Neukäufen führt, ist allerdings fraglich.", en: "Whether the boom reduces the number of new purchases is uncertain.", ar: "من غير المؤكد ما إذا كانت هذه الطفرة تقلّل عدد المشتريات الجديدة." },
        { s: "Häufiges Hin- und Herschicken kann den ökologischen Vorteil verkleinern.", a: "J", ev: "schrumpft sein ökologischer Vorteil", en: "Frequently sending items back and forth can reduce the ecological advantage.", ar: "قد يقلّل الإرسال المتكرّر ذهابًا وإيابًا من الميزة البيئية." },
        { s: "Die meisten Plattformnutzer sind jünger als 25 Jahre.", a: "T", ev: "Der Text sagt nur, dass Secondhand bei jungen Erwachsenen beliebt ist; Altersangaben zu den Nutzern macht er nicht.", en: "Most platform users are younger than 25.", ar: "معظم مستخدمي المنصّات تقلّ أعمارهم عن 25 عامًا." },
        { s: "Am wirksamsten ist es laut Fachleuten, gebrauchte Kleidung online zu kaufen.", a: "N", ev: "Den größten Effekt habe jedoch nach wie vor eine einfache Maßnahme: Kleidung so lange wie möglich selbst zu tragen.", en: "According to experts, the most effective thing is to buy used clothes online.", ar: "حسب الخبراء، فإن الأكثر فاعلية هو شراء الملابس المستعملة عبر الإنترنت." }
      ]
    },
    {
      id: "jnt_c1_1", level: "C1", title: "Open Access: Freier Zugang zur Wissenschaft", minutes: 12,
      text: "Seit einigen Jahren drängen Forschungsförderer und Wissenschaftsministerien darauf, dass öffentlich finanzierte Forschungsergebnisse frei zugänglich publiziert werden. Das Argument erscheint zunächst bestechend: Wenn Steuerzahler die Forschung bereits finanziert haben, sollten sie nicht ein zweites Mal bezahlen müssen, um deren Ergebnisse lesen zu können. Tatsächlich ist der Anteil frei zugänglicher Fachartikel in den vergangenen zwei Jahrzehnten erheblich gestiegen.\nDie Umstellung hat das Geschäftsmodell vieler Verlage jedoch nicht etwa abgeschafft, sondern lediglich verlagert. Statt Abonnements zahlen nun häufig die Autorinnen und Autoren beziehungsweise ihre Institutionen sogenannte Publikationsgebühren, die bei renommierten Zeitschriften mehrere tausend Euro pro Artikel betragen können. Für Forschende an finanzstarken Universitäten ist das meist unproblematisch; an Einrichtungen mit kleinem Budget, insbesondere in Ländern des globalen Südens, kann es dagegen dazu führen, dass Ergebnisse in weniger sichtbaren Zeitschriften erscheinen.\nKritisch beobachtet wird zudem die Zunahme sogenannter Raubverlage, die gegen Gebühr nahezu jeden eingereichten Text veröffentlichen, ohne eine ernsthafte Begutachtung durchzuführen. Dass solche Anbieter existieren, ist allerdings kein Argument gegen den freien Zugang an sich, sondern gegen mangelnde Qualitätskontrolle.\nAls Alternative gewinnt der sogenannte Diamond Open Access an Bedeutung: Zeitschriften, die weder Lesenden noch Publizierenden Gebühren berechnen und stattdessen von Fachgesellschaften oder Bibliotheken getragen werden. Ob sich dieses Modell in der Breite finanzieren lässt, ist bislang offen.",
      items: [
        { s: "Der Anteil frei zugänglicher Fachartikel ist in den letzten zwanzig Jahren deutlich gewachsen.", a: "J", ev: "Tatsächlich ist der Anteil frei zugänglicher Fachartikel in den vergangenen zwei Jahrzehnten erheblich gestiegen.", en: "The share of freely accessible articles has grown considerably over the last twenty years.", ar: "ازدادت نسبة المقالات العلمية المتاحة مجانًا بشكل ملحوظ خلال العشرين عامًا الماضية." },
        { s: "Mit Open Access verdienen Verlage kein Geld mehr.", a: "N", ev: "nicht etwa abgeschafft, sondern lediglich verlagert", en: "With open access, publishers no longer earn any money.", ar: "لم تعد دور النشر تجني أي أموال في ظل الوصول المفتوح." },
        { s: "Bei angesehenen Zeitschriften können die Gebühren pro Artikel mehrere tausend Euro betragen.", a: "J", ev: "die bei renommierten Zeitschriften mehrere tausend Euro pro Artikel betragen können", en: "At prestigious journals, fees can amount to several thousand euros per article.", ar: "قد تبلغ الرسوم في المجلات المرموقة عدة آلاف من اليوروهات للمقال الواحد." },
        { s: "Für Forschende an reichen Universitäten sind die Gebühren meist ein großes Problem.", a: "N", ev: "Für Forschende an finanzstarken Universitäten ist das meist unproblematisch", en: "For researchers at wealthy universities, the fees are usually a big problem.", ar: "تُشكّل الرسوم في الغالب مشكلة كبيرة للباحثين في الجامعات الغنية." },
        { s: "Die Zahl der Raubverlage hat sich in den letzten zehn Jahren verdreifacht.", a: "T", ev: "Der Text spricht nur allgemein von einer „Zunahme“; Zahlen oder Zeiträume nennt er nicht.", en: "The number of predatory publishers has tripled in the last ten years.", ar: "تضاعف عدد دور النشر الاحتيالية ثلاث مرات خلال السنوات العشر الماضية." },
        { s: "Raubverlage beweisen laut Autor, dass freier Zugang grundsätzlich der falsche Weg ist.", a: "N", ev: "ist allerdings kein Argument gegen den freien Zugang an sich, sondern gegen mangelnde Qualitätskontrolle", en: "According to the author, predatory publishers prove that open access is fundamentally the wrong path.", ar: "حسب الكاتب، تُثبت دور النشر الاحتيالية أن الوصول المفتوح طريق خاطئ من الأساس." },
        { s: "Beim Diamond Open Access zahlen weder Lesende noch Publizierende Gebühren.", a: "J", ev: "die weder Lesenden noch Publizierenden Gebühren berechnen", en: "With diamond open access, neither readers nor authors pay fees.", ar: "في نموذج الوصول المفتوح «الماسي» لا يدفع القرّاء ولا المؤلفون أي رسوم." },
        { s: "Frei zugängliche Artikel werden häufiger zitiert als Artikel hinter einer Bezahlschranke.", a: "T", ev: "Zur Zitierhäufigkeit von Artikeln äußert sich der Text nicht.", en: "Open-access articles are cited more often than paywalled articles.", ar: "يُستشهد بالمقالات المتاحة مجانًا أكثر من المقالات المحجوبة خلف جدار الدفع." }
      ]
    },
    {
      id: "jnt_c1_2", level: "C1", title: "Moore als Klimaschützer", minutes: 12,
      text: "Moore bedecken nur rund drei Prozent der Landfläche der Erde, speichern aber etwa doppelt so viel Kohlenstoff wie alle Wälder zusammen. In Deutschland wurden sie über Jahrhunderte entwässert, um Torf abzubauen oder die Flächen landwirtschaftlich zu nutzen. Die Folgen sind erheblich: Sobald der Torf mit Luft in Berührung kommt, zersetzt er sich und setzt Kohlendioxid frei. Entwässerte Moorböden sind hierzulande für einen spürbaren Anteil der gesamten Treibhausgasemissionen verantwortlich, obwohl sie nur einen kleinen Teil der Agrarfläche ausmachen.\nNaheliegend erscheint daher, die Flächen wieder zu vernässen. Fachleute geben jedoch zu bedenken, dass ein wiedervernässtes Moor seine ursprüngliche Speicherfunktion erst nach langer Zeit zurückgewinnt; zunächst geht es vor allem darum, weitere Emissionen zu stoppen. Zudem kann in den ersten Jahren nach der Vernässung vermehrt Methan entstehen, ein Gas mit stärkerer Klimawirkung als Kohlendioxid. Nach derzeitigem Kenntnisstand überwiegt der Klimanutzen dennoch deutlich.\nDie größte Hürde ist weniger naturwissenschaftlicher als sozialer Natur. Für viele Landwirtinnen und Landwirte bedeutet Wiedervernässung, dass sie ihre Flächen nicht mehr wie gewohnt als Weide oder Acker nutzen können. Als Ausweg wird die sogenannte Paludikultur diskutiert, also der Anbau von Pflanzen wie Schilf oder Rohrkolben auf nassen Böden, die sich etwa als Baustoff verwenden lassen. Ob sich dafür stabile Absatzmärkte entwickeln, wird maßgeblich über die Akzeptanz in den betroffenen Regionen entscheiden.",
      items: [
        { s: "Moore binden mehr Kohlenstoff als sämtliche Wälder der Erde.", a: "J", ev: "speichern aber etwa doppelt so viel Kohlenstoff wie alle Wälder zusammen", en: "Peatlands store more carbon than all the world's forests.", ar: "تخزّن المستنقعات الخثّية كربونًا أكثر من جميع غابات الأرض." },
        { s: "Der Abbau von Torf ist in Deutschland inzwischen verboten.", a: "T", ev: "Der Text erwähnt nur, dass Moore früher für den Torfabbau entwässert wurden; über ein heutiges Verbot sagt er nichts.", en: "Peat extraction is now banned in Germany.", ar: "استخراج الخثّ محظور الآن في ألمانيا." },
        { s: "Kommt Torf mit Luft in Kontakt, wird Kohlendioxid freigesetzt.", a: "J", ev: "Sobald der Torf mit Luft in Berührung kommt, zersetzt er sich und setzt Kohlendioxid frei.", en: "When peat comes into contact with air, carbon dioxide is released.", ar: "عندما يلامس الخثّ الهواء ينطلق ثاني أكسيد الكربون." },
        { s: "Ein wiedervernässtes Moor speichert sofort wieder so viel Kohlenstoff wie früher.", a: "N", ev: "dass ein wiedervernässtes Moor seine ursprüngliche Speicherfunktion erst nach langer Zeit zurückgewinnt", en: "A rewetted peatland immediately stores as much carbon as it used to.", ar: "يعود المستنقع المُعاد ترطيبه فورًا إلى تخزين الكمية نفسها من الكربون كما في السابق." },
        { s: "Wegen der Methanbildung raten Fachleute von der Wiedervernässung ab.", a: "N", ev: "Nach derzeitigem Kenntnisstand überwiegt der Klimanutzen dennoch deutlich.", en: "Because of methane formation, experts advise against rewetting.", ar: "ينصح الخبراء بعدم إعادة الترطيب بسبب تكوّن غاز الميثان." },
        { s: "In Deutschland ist bereits rund die Hälfte der entwässerten Moore wiedervernässt worden.", a: "T", ev: "Wie viele Moore bereits wiedervernässt wurden, sagt der Text nicht.", en: "About half of the drained peatlands in Germany have already been rewetted.", ar: "أُعيد ترطيب نحو نصف المستنقعات المجفّفة في ألمانيا بالفعل." },
        { s: "Unter Paludikultur versteht man den Anbau geeigneter Pflanzen auf nassen Böden.", a: "J", ev: "also der Anbau von Pflanzen wie Schilf oder Rohrkolben auf nassen Böden", en: "Paludiculture means growing suitable plants on wet soils.", ar: "يُقصد بالزراعة الرطبة (Paludikultur) زراعة نباتات مناسبة في التربة المبتلّة." },
        { s: "Landwirte erhalten für die Wiedervernässung eine staatliche Entschädigung.", a: "T", ev: "Ob Landwirte für die Wiedervernässung entschädigt werden, sagt der Text nicht.", en: "Farmers receive state compensation for rewetting.", ar: "يحصل المزارعون على تعويض حكومي مقابل إعادة الترطيب." }
      ]
    }
  ];
  RF.forEach((s) => addById(X.examPrep.rf, s));
  JNT.forEach((s) => addById(X.examPrep.jnt, s));

  /* ================================================================ 6. SAFE FIXES (existing content) */
  const findTrack = (id) => { for (const l in C.listening) { const t = (C.listening[l] || []).find((x) => x.id === id); if (t) return t; } return null; };
  const findQ = (qid) => { for (const p of [...C.passages, ...X.passages]) { const q = (p.questions || []).find((x) => x.id === qid); if (q) return q; } return null; };
  /* (a) make cloze sentences contiguous with the transcript; replace implausible cloze options */
  const fixCloze = (id, before, after, options) => {
    const t = findTrack(id); if (!t) return;
    if (t.transcript.includes(before + t.clozeTarget + after)) { t.clozeBefore = before; t.clozeAfter = after; }
    if (options && options.includes(t.clozeTarget) && options.length === 4) t.clozeOptions = options;
  };
  fixCloze("h_a2_1", "Der Intercity-Express nach Hamburg über Nürnberg und Hannover hat heute wegen dringender Bauarbeiten etwa fünfzehn Minuten ", ".", ["Verspätung", "Aufenthalt", "Pause", "Fahrzeit"]);
  fixCloze("h_a2_2", "Bitte bringen Sie Ihre ", " und einen Lichtbildausweis mit.", ["Versichertenkarte", "Krankmeldung", "Fahrkarte", "Bankkarte"]);
  fixCloze("h_a2_3", "Auf den Gipfeln über zweitausend Metern weht jedoch ein kühler ", " mit gelegentlichen Regenschauern.", ["Wind", "Sturm", "Nebel", "Regen"]);
  fixCloze("h_b1_1", "Erste Auswertungen zeigen, dass nicht nur die Feinstaubbelastung messbar sinkt, sondern auch der chronische ", " in Wohngebieten spürbar abnimmt.", ["Lärm", "Verkehr", "Stau", "Stress"]);
  fixCloze("h_b1_2", "Mein Austauschsemester an der Universität Freiburg war eine ", " Erfahrung.");
  fixCloze("h_b1_3", "Ihre scharfe Soße patentierte sie später unter dem Namen ", ".");
  fixCloze("h_b2_1", "In zahlreichen Pilotprojekten testen mittelständische Unternehmen derzeit die Vier-Tage-Woche bei vollem ", ".", ["Lohnausgleich", "Lohnverzicht", "Personalausgleich", "Kündigungsschutz"]);
  fixCloze("h_b2_2", "Der alpine Tourismus steht an einem Scheideweg: Während der schneearme Winter die Abhängigkeit von kostenintensiver künstlicher Beschneiung vergrößert, fordern Umweltschutzverbände eine Abkehr vom reinen ", " hin zu nachhaltigen Ganzjahresangeboten wie Winterwandern und Wellness.", ["Massenskitourismus", "Sommertourismus", "Wandertourismus", "Wellnesstourismus"]);
  fixCloze("h_c1_1", "Algorithmen sozialer Netzwerke privilegieren nachweislich affektive und emotionalisierende Inhalte, wodurch der ", " systematisch verstärkt wird.", ["Bestätigungsfehler", "Ankereffekt", "Rückschaufehler", "Mitläufereffekt"]);
  fixCloze("h_c1_2", "Während somatische Gentherapien zur Heilung monogener Erbkrankheiten breite Akzeptanz finden, stößt die modifizierende Keimbahnintervention auf den berechtigten Vorwurf einer schleichenden ", ".", ["Eugenik", "Euthanasie", "Epigenetik", "Eskalation"]);
  /* (b) listening answers/distractors: keep the key in line with the transcript, replace absurd distractors */
  const replaceOpt = (id, qi, oi, from, to) => { const t = findTrack(id); const q = t && t.questions[qi]; if (q && q.options[oi] === from) q.options[oi] = to; };
  replaceOpt("h_c1_1", 0, 0, "Eine zunehmende Polarisierung und Fragmentierung des demokratischen Diskurses.", "Eine zunehmende Fragmentierung des gesellschaftlichen Diskurses.");
  replaceOpt("h_b1_1", 0, 3, "Fahrräder fahren automatisch mit Solarenergie.", "Die Zahl der Verkehrsunfälle in Wohngebieten halbiert sich.");
  replaceOpt("h_b2_2", 0, 3, "Die künstliche Verlegung der Alpen nach Norden.", "Ein Ausbau der künstlichen Beschneiung in allen Skigebieten.");
  /* (c) reading: identical distractor explanations / evidence mentioning a day the text never names */
  const hh2 = findQ("x_hh_2");
  if (hh2 && hh2.distractors && hh2.distractors.every((d) => d === "Das stimmt nicht.")) hh2.distractors = ["Die Fahrt hat nur eineinhalb Stunden gedauert, keinen ganzen Tag.", "Zwanzig Minuten ist viel zu kurz – es waren eineinhalb Stunden.", "Drei Stunden ist doppelt so lang wie im Text angegeben."];
  const hh1 = findQ("x_hh_1");
  if (hh1 && /Freitag/.test(hh1.evidence || "")) hh1.evidence = "Der ganze Text beschreibt das Wochenende von Lea und Mia in Hamburg (Samstag: Hafenrundfahrt, Sonntag: Fischmarkt).";
  /* (d) vocab key that does not occur in its passage: "heiße" → "heißt" (p0_a1_hallo_325) */
  const hallo = C.passages.find((p) => p.id === "p0_a1_hallo_325");
  if (hallo && hallo.vocab && hallo.vocab["heiße"] && !hallo.paragraphs.join(" ").includes("heiße") && hallo.paragraphs.join(" ").includes("heißt")) {
    hallo.vocab["heißt"] = Object.assign({}, hallo.vocab["heiße"], { en: "is called / his name is", ar: "اسمه / يُدعى", ex: "Mein Hund heißt Bello." });
    delete hallo.vocab["heiße"];
  }
})();
