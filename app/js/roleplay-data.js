/* Lesan – role-play conversations for speaking practice (original content).
   Each scenario is a short dialogue: the partner says a line, the learner answers aloud (or types), and the app checks
   which ideas the answer contains (keywords, not exact words) and lets the partner react. Written for Lesan; nothing is copied from any book.
   Turn = { say: partner's line, task: [en, ar, de], goals: [[[en, ar, de], [keyword, ...]], ...], model: [answers], phrases: [...], ok, miss }
   A goal is covered when ANY of its keywords is in the answer (a keyword is matched at the start of a word, with a small tolerance for
   recognition errors; several words must stand together). window.LT_ROLEPLAY.match(goals, text) does the check; tools/check-roleplay.cjs tests it. */
(function () {
  "use strict";
  const R = (window.LT_ROLEPLAY = { scenarios: [] });

  /* ---------------------------------------------------------------- matching */
  const norm = (s) => String(s).toLowerCase().replace(/[„“”"'‚‘’.,!?;:()\[\]–—-]/g, " ").replace(/\s+/g, " ").trim()
    .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");
  const lev = (a, b) => { const m = a.length, n = b.length; if (!m) return n; if (!n) return m; let p = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; };
  const hit = (H, words, kw) => {
    const k = norm(kw); if (!k) return false;
    if (k.includes(" ")) return (" " + H + " ").includes(" " + k);
    return words.some((w) => w === k || (k.length > 3 && w.startsWith(k)) || (k.length >= 7 && Math.abs(w.length - k.length) <= 1 && lev(w, k) <= 1));
  };
  /* -> { covered: [bool per goal], frac } */
  R.match = (goals, text) => {
    const H = norm(text), words = H ? H.split(" ") : [];
    const covered = goals.map((g) => g[1].some((kw) => hit(H, words, kw)));
    return { covered, frac: goals.length ? covered.filter(Boolean).length / goals.length : 1 };
  };

  /* ---------------------------------------------------------------- scenarios */
  const T = (say, task, goals, model, phrases, ok, miss) => ({ say, task, goals, model, phrases, ok, miss });
  const TE = (...a) => Object.assign(T(...a), { echoOk: true }); // the partner's own line may already contain some of the keywords
  const add = (id, lv, icon, title, setting, partner, turns) => R.scenarios.push({ id, lv, icon, title: { en: title[0], ar: title[1], de: title[2] }, setting: { en: setting[0], ar: setting[1], de: setting[2] }, partner, turns });
  const polite = [["Polite: ich möchte / bitte", "بأدب: ich möchte / bitte", "Höflich: ich möchte / bitte"], ["möchte", "hätte gern", "bitte", "würde gern", "nehme"]];

  /* ================================================================ A1 */
  add("cafe", "A1", "☕", ["In the café", "في المقهى", "Im Café"], ["You are a guest in a café. Order something to drink and eat, ask the price and pay.", "أنت زبون في مقهى. اطلب مشروبًا وطعامًا، واسأل عن السعر ثم ادفع.", "Du bist Gast in einem Café. Bestelle etwas zu trinken und zu essen, frag nach dem Preis und bezahle."], "Herr Berger", [
    T("Guten Tag! Was möchten Sie trinken?", ["Order a drink politely.", "اطلب مشروبًا بأدب.", "Bestelle höflich ein Getränk."],
      [[["a drink: coffee, tea, water …", "مشروب: قهوة أو شاي أو ماء …", "ein Getränk: Kaffee, Tee, Wasser …"], ["kaffee", "tee", "wasser", "saft", "cola", "milch", "limonade", "apfelschorle"]], polite],
      ["Ich möchte einen Kaffee, bitte.", "Einen Tee, bitte."], ["Ich möchte …", "Einen … bitte.", "Ich nehme …"],
      "Gern! Einen Moment, bitte.", "Entschuldigung, was möchten Sie trinken? Kaffee, Tee oder Wasser?"),
    T("Und möchten Sie auch etwas essen? Wir haben heute frischen Apfelkuchen.", ["Say what you would like to eat, or say no thanks.", "قل ماذا تريد أن تأكل، أو اعتذر بلطف.", "Sag, was du essen möchtest, oder lehne höflich ab."],
      [[["cake / sandwich / nothing", "كعكة أو ساندويتش أو لا شيء", "Kuchen / Sandwich / nichts"], ["kuchen", "apfelkuchen", "sandwich", "brot", "nichts", "nein", "stück", "brötchen"]]],
      ["Ja, ein Stück Apfelkuchen, bitte.", "Nein, danke. Nur einen Kaffee."], ["Ein Stück … bitte.", "Nein, danke.", "Nur …"],
      "Sehr gut, der Kuchen ist ganz frisch.", "Möchten Sie Kuchen, ein Sandwich oder nichts?"),
    T("Bitte sehr. Sonst noch etwas?", ["Ask how much it costs altogether.", "اسأل كم يكلّف كل شيء.", "Frag, was alles zusammen kostet."],
      [[["ask the price", "السؤال عن السعر", "nach dem Preis fragen"], ["was kostet", "wie viel", "kostet", "preis", "zusammen"]]],
      ["Was kostet das zusammen?", "Wie viel kostet das?"], ["Was kostet das?", "Wie viel macht das?", "Das ist alles."],
      "Das macht vier Euro fünfzig, bitte.", "Möchten Sie zahlen? Das macht vier Euro fünfzig."),
    T("Das macht vier Euro fünfzig, bitte.", ["Pay and say thank you.", "ادفع وقل شكرًا.", "Bezahle und bedanke dich."],
      [[["say thank you", "قل شكرًا", "Danke sagen"], ["danke", "dankeschön", "vielen dank"]], [["hand over money / ‘keep the change’", "سلّم المال أو قل «stimmt so»", "Geld geben / „Stimmt so“"], ["hier", "bitte", "stimmt so", "euro", "fünf", "5", "zahlen", "bezahle"]]],
      ["Hier sind fünf Euro. Stimmt so, danke!", "Bitte sehr, danke schön."], ["Hier sind …", "Stimmt so.", "Vielen Dank!"],
      "Vielen Dank! Schönen Tag noch!", "Bitte sehr, vielen Dank!"),
  ]);

  add("vorstellen", "A1", "👋", ["Introduce yourself", "عرّف بنفسك", "Sich vorstellen"], ["On the first day of your German course you talk to Lena, another student.", "في أول يوم من دورة الألمانية تتحدث مع لينا، طالبة أخرى.", "Am ersten Kurstag sprichst du mit Lena, einer anderen Teilnehmerin."], "Lena", [
    TE("Hallo! Ich bin Lena. Wie heißt du?", ["Greet her and say your name.", "حيِّها وقل اسمك.", "Begrüße sie und nenne deinen Namen."],
      [[["greeting", "تحية", "Gruß"], ["hallo", "hi", "guten tag", "guten morgen", "servus", "grüß"]], [["your name: ich heiße … / ich bin …", "اسمك: ich heiße … / ich bin …", "dein Name: ich heiße … / ich bin …"], ["heiße", "ich bin", "mein name", "name ist"]]],
      ["Hallo Lena! Ich heiße Sami.", "Hallo, ich bin Sami."], ["Hallo!", "Ich heiße …", "Mein Name ist …"],
      "Freut mich! Ich finde den Namen schön.", "Entschuldigung, wie heißt du?"),
    T("Woher kommst du?", ["Say which country you come from.", "قل من أي بلد أنت.", "Sag, aus welchem Land du kommst."],
      [[["ich komme aus …", "قل: ich komme aus …", "Ich komme aus …"], ["komme aus", "aus jordanien", "aus syrien", "aus ägypten", "aus palästina", "aus dem", "aus der", "aus dem irak"]]],
      ["Ich komme aus Jordanien.", "Ich komme aus Syrien."], ["Ich komme aus …", "Ich bin aus …"],
      "Ah, das ist ein interessantes Land!", "Woher kommst du? Aus welchem Land?"),
    T("Und wo wohnst du jetzt?", ["Say where you live.", "قل أين تسكن.", "Sag, wo du wohnst."],
      [[["ich wohne in …", "قل: ich wohne in …", "Ich wohne in …"], ["wohne in", "wohne", "lebe in", "zu hause in"]]],
      ["Ich wohne in Amman.", "Ich wohne in einer kleinen Wohnung in Irbid."], ["Ich wohne in …", "Ich lebe in …"],
      "Schön! Ist es weit von hier?", "Wo wohnst du? In welcher Stadt?"),
    T("Was machst du beruflich? Oder studierst du?", ["Say your job or what you study.", "قل ما مهنتك أو ماذا تدرس.", "Sag, was du beruflich machst oder studierst."],
      [[["job or subject", "المهنة أو التخصص", "Beruf oder Fach"], ["studiere", "arbeite", "ich bin", "student", "studentin", "lehrer", "lehrerin", "ingenieur", "arzt", "ärztin", "schüler", "fahrer"]]],
      ["Ich studiere Maschinenbau.", "Ich bin Lehrer und arbeite in einer Schule."], ["Ich studiere …", "Ich arbeite als …", "Ich bin …"],
      "Das ist interessant!", "Arbeitest du oder studierst du?"),
    T("Hast du Geschwister?", ["Say if you have brothers or sisters.", "قل إن كان لديك إخوة أو أخوات.", "Sag, ob du Geschwister hast."],
      [[["yes or no", "نعم أو لا", "ja oder nein"], ["ja", "nein", "keine", "habe"]], [["brother / sister", "أخ أو أخت", "Bruder / Schwester"], ["bruder", "schwester", "geschwister", "brüder", "schwestern", "einzelkind"]]],
      ["Ja, ich habe einen Bruder und eine Schwester.", "Nein, ich habe keine Geschwister."], ["Ich habe einen Bruder.", "Ich habe keine Geschwister."],
      "Toll! Ich habe auch eine Schwester.", "Hast du Brüder oder Schwestern?"),
  ]);

  add("markt", "A1", "🍎", ["At the market", "في السوق", "Auf dem Markt"], ["You buy fruit and vegetables from a market stall.", "تشتري فواكه وخضارًا من كشك في السوق.", "Du kaufst Obst und Gemüse an einem Marktstand."], "Frau Keller", [
    T("Guten Morgen! Was darf es sein?", ["Say what you would like to buy.", "قل ماذا تريد أن تشتري.", "Sag, was du kaufen möchtest."],
      [[["a fruit or vegetable", "فاكهة أو خضار", "Obst oder Gemüse"], ["äpfel", "apfel", "birnen", "bananen", "orangen", "tomaten", "salat", "gurke", "kartoffeln", "trauben", "erdbeeren"]], polite],
      ["Ich möchte Äpfel, bitte.", "Ich hätte gern Tomaten."], ["Ich möchte …", "Ich hätte gern …", "Haben Sie …?"],
      "Sehr gern! Die Äpfel sind ganz frisch.", "Entschuldigung, was möchten Sie? Äpfel, Birnen, Tomaten?"),
    T("Wie viel möchten Sie? Ein Kilo?", ["Say how much you want.", "قل كم تريد.", "Sag, wie viel du möchtest."],
      [[["an amount: a kilo, 500 grams …", "كمية: كيلو أو 500 غرام …", "eine Menge: ein Kilo, 500 Gramm …"], ["kilo", "pfund", "gramm", "ein kilo", "zwei kilo", "halbes", "stück", "500", "1", "2"]]],
      ["Ein Kilo, bitte.", "Zwei Kilo, bitte."], ["Ein Kilo, bitte.", "500 Gramm, bitte.", "Zwei Stück."],
      "Bitte sehr, ein Kilo.", "Wie viel möchten Sie? Ein Kilo oder ein halbes Kilo?"),
    T("Sonst noch etwas?", ["Order one more thing, or say that is all.", "اطلب شيئًا آخر أو قل إن هذا كل شيء.", "Bestelle noch etwas oder sag, dass das alles ist."],
      [[["one more thing, or ‘that’s all’", "شيء آخر أو «das ist alles»", "noch etwas oder „das ist alles“"], ["noch", "auch", "und", "nein", "das ist alles", "danke", "salat", "brot"]]],
      ["Ja, noch einen Salat, bitte.", "Nein, danke. Das ist alles."], ["Noch … bitte.", "Das ist alles.", "Nein, danke."],
      "Gut, das macht drei Euro zwanzig.", "Ist das alles? Dann macht das drei Euro zwanzig."),
    T("Das macht drei Euro zwanzig, bitte.", ["Thank her and say goodbye.", "اشكرها وودّعها.", "Bedanke dich und verabschiede dich."],
      [[["thank you", "شكرًا", "Danke"], ["danke", "dankeschön", "vielen dank"]], [["goodbye", "وداع", "Verabschiedung"], ["tschüss", "auf wiedersehen", "schönen tag", "bis bald", "bis morgen", "wiedersehen"]]],
      ["Danke schön! Auf Wiedersehen!", "Hier bitte. Danke, tschüss!"], ["Danke schön!", "Auf Wiedersehen!", "Schönen Tag noch!"],
      "Vielen Dank, bis zum nächsten Mal!", "Bitte sehr! Einen schönen Tag noch!"),
  ]);

  add("verabredung", "A1", "🎬", ["Make a date", "تحديد موعد", "Sich verabreden"], ["Your friend Tim calls you and asks you to go out.", "يتصل بك صديقك تيم ويدعوك للخروج.", "Dein Freund Tim ruft an und lädt dich ein."], "Tim", [
    T("Hallo, hier ist Tim. Hast du am Samstag Zeit?", ["Say yes and ask what you will do.", "قل نعم واسأل ماذا ستفعلان.", "Sag ja und frag, was ihr macht."],
      [[["answer: yes (or no)", "الجواب: نعم (أو لا)", "Antwort: ja (oder nein)"], ["ja", "klar", "gern", "leider", "nein", "habe zeit", "ich habe zeit"]], [["a question: what / where / when", "سؤال: ماذا أو أين أو متى", "eine Frage: was / wohin / wann"], ["was", "wohin", "wann", "wo", "machen wir", "was machen"]]],
      ["Ja, ich habe Zeit. Was machen wir?", "Klar! Was hast du vor?"], ["Ja, ich habe Zeit.", "Was machen wir?", "Was hast du vor?"],
      "Super! Ich habe eine Idee.", "Hast du am Samstag Zeit? Ja oder nein?"),
    T("Wir gehen ins Kino. Der Film beginnt um acht Uhr.", ["Say you like the idea and ask where to meet.", "قل إن الفكرة تعجبك واسأل أين تلتقيان.", "Sag, dass du die Idee gut findest, und frag, wo ihr euch trefft."],
      [[["a positive reaction", "رد فعل إيجابي", "eine positive Reaktion"], ["gern", "gute idee", "prima", "super", "toll", "gut", "klasse", "schön"]], [["ask where to meet", "اسأل أين تلتقيان", "fragen, wo ihr euch trefft"], ["wo", "treffen wir", "treffpunkt"]]],
      ["Gute Idee! Wo treffen wir uns?", "Super! Wo sehen wir uns?"], ["Gute Idee!", "Wo treffen wir uns?", "Gern!"],
      "Wir treffen uns vor dem Kino.", "Wo wollen wir uns treffen? Du kannst es fragen."),
    T("Wir treffen uns vor dem Kino. Passt dir halb acht?", ["Say if half past seven suits you.", "قل إن كانت السابعة والنصف مناسبة لك.", "Sag, ob halb acht für dich passt."],
      [[["answer about the time", "جواب عن الوقت", "Antwort zur Uhrzeit"], ["ja", "passt", "halb acht", "sieben", "acht", "nein", "erst", "um", "uhr"]]],
      ["Ja, halb acht passt gut.", "Nein, ich kann erst um acht."], ["Ja, das passt.", "Halb acht ist gut.", "Ich kann erst um …"],
      "Prima, dann bis halb acht!", "Passt dir halb acht, oder lieber später?"),
    T("Super! Dann bis Samstag!", ["Say goodbye.", "ودّعه.", "Verabschiede dich."],
      [[["goodbye", "وداع", "Verabschiedung"], ["tschüss", "bis samstag", "bis dann", "bis bald", "auf wiedersehen", "bis morgen"]]],
      ["Tschüss, bis Samstag!", "Bis dann, tschüss!"], ["Tschüss!", "Bis Samstag!", "Bis dann!"],
      "Tschüss! Ich freue mich!", "Tschüss, bis Samstag!"),
  ]);

  /* ================================================================ A2 */
  add("arzt", "A2", "🩺", ["At the doctor", "عند الطبيبة", "Beim Arzt"], ["You are ill. You talk to Dr. Weber in her practice.", "أنت مريض وتتحدث مع الدكتورة فيبر في عيادتها.", "Du bist krank und sprichst in der Praxis mit Frau Dr. Weber."], "Frau Dr. Weber", [
    T("Guten Tag, was fehlt Ihnen?", ["Say what is wrong with you.", "قل ما الذي يؤلمك.", "Sag, was dir fehlt."],
      [[["a symptom: headache, cough, fever …", "عرَض: صداع أو سعال أو حمّى …", "ein Symptom: Kopfschmerzen, Husten, Fieber …"], ["kopfschmerzen", "halsschmerzen", "husten", "fieber", "bauchschmerzen", "erkältet", "schmerzen", "krank", "schnupfen", "übel"]], [["ich habe … / mir tut … weh", "قل: ich habe … / mir tut … weh", "ich habe … / mir tut … weh"], ["ich habe", "mir tut", "tut weh", "tun weh", "mir ist"]]],
      ["Ich habe seit drei Tagen Kopfschmerzen und Fieber.", "Mir tut der Hals weh, und ich habe Husten."], ["Ich habe …", "Mir tut … weh.", "Ich fühle mich nicht gut."],
      "Das klingt nicht gut. Ich stelle Ihnen ein paar Fragen.", "Entschuldigung, wo haben Sie Beschwerden? Haben Sie Schmerzen oder Fieber?"),
    T("Seit wann haben Sie die Beschwerden?", ["Say how long you have been ill.", "قل منذ متى وأنت مريض.", "Sag, seit wann du krank bist."],
      [[["a time: since … days / since Monday", "مدة: منذ … أيام أو منذ الاثنين", "eine Zeit: seit … Tagen / seit Montag"], ["seit", "tagen", "gestern", "woche", "montag", "dienstag", "mittwoch", "donnerstag", "freitag", "heute", "morgen", "stunden"]]],
      ["Seit drei Tagen.", "Seit Montag habe ich Husten."], ["Seit … Tagen.", "Seit gestern.", "Seit einer Woche."],
      "Verstehe, das ist schon eine Weile.", "Seit wann? Seit gestern, seit drei Tagen …?"),
    T("Haben Sie schon etwas genommen?", ["Say yes or no, and what you took.", "قل نعم أو لا وماذا تناولت.", "Sag ja oder nein und was du genommen hast."],
      [[["yes / no / not yet", "نعم أو لا أو ليس بعد", "ja / nein / noch nicht"], ["ja", "nein", "noch nicht", "nichts", "habe"]], [["what: tablets, tea, medicine", "ماذا: أقراص أو شاي أو دواء", "was: Tabletten, Tee, Medikament"], ["tabletten", "tablette", "tee", "medikament", "schmerzmittel", "nichts", "saft", "hustensaft"]]],
      ["Nein, ich habe noch nichts genommen.", "Ja, ich habe Tabletten und Tee genommen."], ["Ich habe … genommen.", "Noch nichts.", "Nur …"],
      "Gut. Ich untersuche Sie jetzt.", "Haben Sie Tabletten genommen? Ja oder nein?"),
    T("Sie haben eine Erkältung. Bleiben Sie drei Tage zu Hause und trinken Sie viel Tee.", ["Ask for a sick note for your work.", "اطلب شهادة مرضية لعملك.", "Frag nach einer Krankmeldung für die Arbeit."],
      [[["ask for a sick note / certificate", "اطلب شهادة مرضية", "nach einer Krankmeldung fragen"], ["krankmeldung", "krankschreibung", "bescheinigung", "attest", "krankenschein", "zettel"]], [["a question: can I / do I need", "سؤال: هل يمكنني أو هل أحتاج", "eine Frage: kann ich / brauche ich"], ["brauche", "kann ich", "können sie", "könnten sie", "bekomme", "geben sie", "darf ich"]]],
      ["Brauche ich eine Krankmeldung für die Arbeit?", "Können Sie mir bitte eine Krankschreibung geben?"], ["Brauche ich …?", "Können Sie mir … geben?", "Für die Arbeit."],
      "Natürlich, die schreibe ich Ihnen gleich. Gute Besserung!", "Meinen Sie eine Krankmeldung für Ihre Arbeit? Fragen Sie danach."),
  ]);

  add("hotel", "A2", "🏨", ["Book a hotel room", "حجز غرفة فندق", "Hotelzimmer reservieren"], ["You call a hotel to reserve a room for a short trip.", "تتصل بفندق لحجز غرفة لرحلة قصيرة.", "Du rufst in einem Hotel an und reservierst ein Zimmer für eine kurze Reise."], "Rezeptionistin", [
    T("Hotel Sonne, guten Tag. Wie kann ich Ihnen helfen?", ["Say you would like to reserve a room.", "قل إنك تريد حجز غرفة.", "Sag, dass du ein Zimmer reservieren möchtest."],
      [[["reserve a room", "حجز غرفة", "ein Zimmer reservieren"], ["reservieren", "buchen", "zimmer", "doppelzimmer", "einzelzimmer", "reservierung", "buchung"]], [["polite: ich möchte / ich hätte gern", "بأدب: ich möchte / ich hätte gern", "höflich: ich möchte / ich hätte gern"], ["möchte", "hätte gern", "würde gern", "will", "suche"]]],
      ["Guten Tag, ich möchte ein Zimmer reservieren.", "Ich hätte gern ein Doppelzimmer."], ["Ich möchte … reservieren.", "Ich hätte gern …", "Haben Sie noch ein Zimmer frei?"],
      "Sehr gern, dabei helfe ich Ihnen.", "Möchten Sie ein Zimmer reservieren? Dann sagen Sie es bitte."),
    TE("Für welche Nächte und für wie viele Personen?", ["Say the dates and how many people.", "قل التواريخ وعدد الأشخاص.", "Nenne die Nächte und die Personenzahl."],
      [[["the number of people", "عدد الأشخاص", "die Personenzahl"], ["person", "personen", "allein", "zu zweit", "doppelzimmer", "einzelzimmer", "zwei", "ein", "erwachsene"]], [["the dates", "التواريخ", "die Daten"], ["vom", "bis", "nächte", "nacht", "wochenende", "mai", "juni", "juli", "august", "september", "oktober", "april", "märz", "tage", "ab", "am"]]],
      ["Für zwei Personen, vom zwölften bis zum fünfzehnten Mai.", "Für eine Person, drei Nächte, ab Freitag."], ["Für … Personen.", "Vom … bis zum …", "Drei Nächte."],
      "Gut, ich schaue nach … Ja, da haben wir noch etwas frei.", "Für wie viele Personen und für welche Nächte? Bitte nennen Sie beides."),
    T("Wir haben ein Doppelzimmer mit Frühstück für neunzig Euro pro Nacht.", ["Ask whether there is parking or WLAN.", "اسأل هل يوجد موقف سيارات أو واي فاي.", "Frag, ob es einen Parkplatz oder WLAN gibt."],
      [[["parking / WLAN / lift", "موقف أو واي فاي أو مصعد", "Parkplatz / WLAN / Aufzug"], ["parkplatz", "wlan", "internet", "aufzug", "garage", "parken", "lift"]], [["ask: is there …? / do you have …?", "اسأل: gibt es …? / haben Sie …?", "frage: gibt es …? / haben Sie …?"], ["gibt es", "haben sie", "ist", "kann man", "gibt", "auch"]]],
      ["Gibt es auch einen Parkplatz?", "Haben Sie WLAN im Zimmer?"], ["Gibt es …?", "Haben Sie …?", "Ist … im Preis?"],
      "Ja, der Parkplatz kostet zehn Euro extra.", "Möchten Sie noch etwas wissen, zum Beispiel über einen Parkplatz oder WLAN?"),
    T("Der Parkplatz kostet zehn Euro extra. Auf welchen Namen darf ich reservieren?", ["Say you take the room and give your name.", "قل إنك تقبل الغرفة وأعطِ اسمك.", "Sag, dass du das Zimmer nimmst, und nenne deinen Namen."],
      [[["accept: yes / OK / I'll take it", "القبول: نعم أو حسنًا", "zustimmen: ja / okay / ich nehme es"], ["ja", "gut", "nehme", "okay", "einverstanden", "in ordnung", "passt", "prima"]], [["your name", "اسمك", "dein Name"], ["heiße", "name", "ich bin", "mein name"]]],
      ["Das ist in Ordnung. Mein Name ist Rami Odeh.", "Ja, ich nehme das Zimmer. Ich heiße Dana Haddad."], ["Das ist in Ordnung.", "Ich nehme das Zimmer.", "Mein Name ist …"],
      "Vielen Dank, die Reservierung ist fertig. Bis bald!", "Ich brauche noch Ihren Namen. Auf welchen Namen reserviere ich?"),
  ]);

  add("weg", "A2", "🧭", ["Asking the way", "السؤال عن الطريق", "Nach dem Weg fragen"], ["You are in a city and need to get to the station. You ask a passer-by.", "أنت في مدينة وتريد الوصول إلى المحطة. تسأل أحد المارّة.", "Du bist in einer Stadt und willst zum Bahnhof. Du fragst einen Passanten."], "Passant", [
    T("Ja, bitte? Kann ich Ihnen helfen?", ["Politely ask how to get to the station.", "اسأل بأدب كيف تصل إلى المحطة.", "Frag höflich, wie du zum Bahnhof kommst."],
      [[["excuse me", "المعذرة", "Entschuldigung"], ["entschuldigung", "entschuldigen sie", "verzeihung", "bitte"]], [["ask the way: how do I get to … / where is …", "اسأل عن الطريق", "nach dem Weg fragen"], ["wie komme ich", "wo ist", "weg zum", "den weg", "wie finde ich", "kommen"]], [["the station", "المحطة", "der Bahnhof"], ["bahnhof", "hauptbahnhof", "station"]]],
      ["Entschuldigung, wie komme ich zum Bahnhof?", "Verzeihung, wo ist der Bahnhof?"], ["Entschuldigung, …", "Wie komme ich zum …?", "Wo ist der …?"],
      "Ja, gern. Der Bahnhof ist nicht weit.", "Wohin möchten Sie denn? Fragen Sie bitte noch einmal."),
    TE("Gehen Sie hier geradeaus bis zur Ampel, dann links. Dann sehen Sie den Bahnhof.", ["Repeat the directions to check them.", "أعد التعليمات للتأكد منها.", "Wiederhole den Weg zur Kontrolle."],
      [[["straight on / traffic light / left", "مستقيمًا / إشارة المرور / يسارًا", "geradeaus / Ampel / links"], ["geradeaus", "ampel", "links"]], [["check: so … / right?", "تأكّد: also … / richtig؟", "nachfragen: also … / richtig?"], ["also", "richtig", "stimmt", "verstanden", "dann"]]],
      ["Also geradeaus bis zur Ampel und dann links. Richtig?", "Dann links an der Ampel, stimmt das?"], ["Also …", "Geradeaus bis zur …", "Habe ich das richtig verstanden?"],
      "Ja, genau. Das dauert zu Fuß etwa zehn Minuten.", "Möchten Sie den Weg wiederholen? Sagen Sie: geradeaus, Ampel, links."),
    T("Ja, genau. Das dauert zu Fuß etwa zehn Minuten.", ["Ask whether there is a bus.", "اسأل هل توجد حافلة.", "Frag, ob es einen Bus gibt."],
      [[["a bus or tram", "حافلة أو ترام", "ein Bus oder eine Bahn"], ["bus", "straßenbahn", "bahn", "tram", "fährt", "fahren"]], [["a question: is there … / can I", "سؤال: gibt es … / kann man", "eine Frage: gibt es … / kann man"], ["gibt es", "gibt", "fährt", "kann man", "kann ich", "ist da"]]],
      ["Gibt es auch einen Bus?", "Fährt ein Bus zum Bahnhof?"], ["Gibt es …?", "Fährt ein …?", "Kann man auch … nehmen?"],
      "Ja, die Linie fünf fährt alle zehn Minuten. Die Haltestelle ist da vorn.", "Möchten Sie lieber fahren? Fragen Sie nach dem Bus."),
    T("Die Haltestelle ist da vorn. Die Linie fünf fährt alle zehn Minuten.", ["Thank him and say what you will do.", "اشكره وقل ماذا ستفعل.", "Bedanke dich und sag, was du machst."],
      [[["thank you", "شكرًا", "Danke"], ["danke", "vielen dank", "dankeschön"]], [["a decision: I take the bus / I walk", "قرار: سأركب الحافلة أو سأمشي", "eine Entscheidung: ich nehme den Bus / ich gehe zu Fuß"], ["ich nehme", "ich gehe", "zu fuß", "bus", "laufe", "fahre"]]],
      ["Vielen Dank! Ich nehme den Bus.", "Danke schön, dann gehe ich zu Fuß."], ["Vielen Dank!", "Ich nehme den Bus.", "Dann gehe ich zu Fuß."],
      "Gern geschehen. Gute Reise!", "Gern geschehen! Was machen Sie jetzt: Bus oder zu Fuß?"),
  ]);

  add("wohnung", "A2", "🏠", ["Viewing a flat", "معاينة سكن", "Wohnungsbesichtigung"], ["You look at a room in a shared flat. Ask the landlady the important questions.", "تعاين غرفة في سكن مشترك. اطرح الأسئلة المهمة على صاحبة البيت.", "Du besichtigst ein WG-Zimmer. Stelle der Vermieterin die wichtigen Fragen."], "Frau Schmidt", [
    T("Guten Tag! Kommen Sie herein. Das ist das Zimmer.", ["Greet her, say what you think of the room and ask how big it is.", "حيِّها وقل رأيك بالغرفة واسأل عن مساحتها.", "Begrüße sie, sag, wie dir das Zimmer gefällt, und frag nach der Größe."],
      [[["an opinion: nice, bright, big, small", "رأي: جميلة أو مشرقة أو كبيرة أو صغيرة", "eine Meinung: schön, hell, groß, klein"], ["schön", "gefällt", "gut", "hell", "groß", "klein", "toll", "nett", "gemütlich"]], [["ask about the size", "اسأل عن المساحة", "nach der Größe fragen"], ["wie groß", "quadratmeter", "größe", "wie viele"]]],
      ["Guten Tag! Das Zimmer gefällt mir. Wie groß ist es?", "Das Zimmer ist schön und hell. Wie viele Quadratmeter hat es?"], ["Das Zimmer gefällt mir.", "Wie groß ist es?", "Wie viele Quadratmeter hat es?"],
      "Es hat vierzehn Quadratmeter.", "Gefällt Ihnen das Zimmer? Und wie groß ist es? Fragen Sie bitte."),
    T("Es hat vierzehn Quadratmeter. Haben Sie noch Fragen?", ["Ask about the rent.", "اسأل عن الإيجار.", "Frag nach der Miete."],
      [[["the rent", "الإيجار", "die Miete"], ["miete", "kostet", "wie viel", "preis", "monat"]], [["warm or cold / extra costs", "شاملة أم لا / التكاليف الإضافية", "warm oder kalt / Nebenkosten"], ["warm", "kalt", "nebenkosten", "inklusive", "strom", "heizung"]]],
      ["Wie hoch ist die Miete? Ist sie warm oder kalt?", "Was kostet das Zimmer im Monat? Sind die Nebenkosten dabei?"], ["Wie hoch ist die Miete?", "Ist das warm oder kalt?", "Sind die Nebenkosten dabei?"],
      "Die Miete ist dreihundertzwanzig Euro warm.", "Möchten Sie etwas zur Miete wissen? Dann fragen Sie bitte."),
    T("Die Miete ist dreihundertzwanzig Euro warm. Wir sind drei Personen in der WG.", ["Ask when you could move in.", "اسأل متى يمكنك الانتقال.", "Frag, wann du einziehen könntest."],
      [[["move in", "الانتقال إلى السكن", "einziehen"], ["einziehen", "einzug", "ab wann", "wann", "umziehen"]], [["polite: could I / can I", "بأدب: könnte ich / kann ich", "höflich: könnte ich / kann ich"], ["könnte", "kann ich", "darf ich", "möchte", "würde"]]],
      ["Ab wann könnte ich einziehen?", "Wann kann ich einziehen?"], ["Ab wann könnte ich einziehen?", "Wann kann ich …?"],
      "Ab dem ersten des Monats, wenn Sie möchten.", "Wann möchten Sie einziehen? Fragen Sie nach dem Termin."),
    T("Ab dem ersten des Monats. Wollen Sie das Zimmer nehmen?", ["Say you would like to take it and ask about the deposit.", "قل إنك تريد الغرفة واسأل عن التأمين.", "Sag, dass du es nimmst, und frag nach der Kaution."],
      [[["take the room", "قبول الغرفة", "das Zimmer nehmen"], ["nehmen", "nehme", "möchte", "gern", "ja", "würde gern"]], [["the deposit (Kaution)", "التأمين (Kaution)", "die Kaution"], ["kaution", "deposit", "zahlen"]]],
      ["Ja, ich möchte das Zimmer nehmen. Muss ich eine Kaution zahlen?", "Gern, ich nehme es. Wie hoch ist die Kaution?"], ["Ich nehme das Zimmer.", "Muss ich eine Kaution zahlen?", "Wie hoch ist die Kaution?"],
      "Wunderbar! Die Kaution beträgt zwei Monatsmieten.", "Möchten Sie das Zimmer? Und wissen Sie schon etwas über die Kaution?"),
  ]);

  /* ================================================================ B1 */
  add("bewerbung", "B1", "💼", ["Job interview", "مقابلة عمل", "Vorstellungsgespräch"], ["You are in an interview with Mr Albrecht, head of personnel, for a job in a software company.", "أنت في مقابلة عمل مع السيد ألبريشت، مدير الموارد البشرية، لوظيفة في شركة برمجيات.", "Du bist im Vorstellungsgespräch bei Herrn Albrecht, Personalleiter einer Softwarefirma."], "Herr Albrecht", [
    T("Guten Tag und herzlich willkommen. Erzählen Sie uns bitte etwas über sich.", ["Introduce yourself: your studies and your experience.", "قدّم نفسك: دراستك وخبرتك.", "Stell dich vor: dein Studium und deine Erfahrung."],
      [[["your studies or training", "دراستك أو تدريبك", "dein Studium oder deine Ausbildung"], ["studiert", "studium", "ausbildung", "abschluss", "bachelor", "master", "informatik", "student"]], [["experience: internship, job", "الخبرة: تدريب أو عمل", "Erfahrung: Praktikum, Job"], ["erfahrung", "praktikum", "gearbeitet", "arbeite", "werkstudent", "projekt", "jahre"]], [["your name", "اسمك", "dein Name"], ["heiße", "ich bin", "mein name"]]],
      ["Guten Tag, ich heiße Rami Odeh. Ich habe Informatik studiert und habe ein Praktikum in einer Softwarefirma gemacht.", "Mein Name ist Dana Haddad. Ich arbeite seit zwei Jahren als Entwicklerin und habe Informatik studiert."], ["Ich habe … studiert.", "Ich habe Erfahrung in …", "Ich habe ein Praktikum gemacht."],
      "Vielen Dank, das klingt interessant.", "Das war ein Anfang. Erzählen Sie bitte noch etwas mehr über Ihr Studium und Ihre Erfahrung."),
    T("Warum interessieren Sie sich für diese Stelle?", ["Give at least one reason, with ‘weil’.", "اذكر سببًا واحدًا على الأقل باستخدام «weil».", "Nenne mindestens einen Grund mit „weil“."],
      [[["a reason with weil / denn", "سبب بـ weil أو denn", "ein Grund mit weil / denn"], ["weil", "denn", "da", "deshalb", "deswegen"]], [["what interests you", "ما الذي يهمّك", "was dich interessiert"], ["interessiert", "interessant", "herausforderung", "lernen", "team", "technologie", "entwickeln", "projekt", "weiterentwickeln"]]],
      ["Ich interessiere mich für die Stelle, weil ich gern im Team arbeite und neue Technologien lernen möchte.", "Die Stelle ist eine große Herausforderung, deshalb bewerbe ich mich."], ["Ich interessiere mich für …, weil …", "Ich möchte … lernen.", "Das ist eine Herausforderung."],
      "Das ist eine gute Begründung.", "Können Sie das begründen? Benutzen Sie zum Beispiel „weil“."),
    T("Was sind Ihre größten Stärken?", ["Name two strengths and give an example.", "اذكر نقطتي قوة ومثالًا.", "Nenne zwei Stärken und gib ein Beispiel."],
      [[["strengths: reliable, flexible, teamwork …", "نقاط القوة: موثوق ومرن وعمل جماعي …", "Stärken: zuverlässig, flexibel, teamfähig …"], ["zuverlässig", "teamfähig", "flexibel", "pünktlich", "gründlich", "sorgfältig", "motiviert", "stärke", "lernbereit", "kreativ"]], [["an example", "مثال", "ein Beispiel"], ["zum beispiel", "beispielsweise", "beispiel", "letzten", "projekt", "praktikum", "habe ich"]]],
      ["Meine Stärken sind, dass ich zuverlässig und teamfähig bin. Zum Beispiel habe ich im Praktikum ein Projekt pünktlich beendet.", "Ich bin flexibel und sehr sorgfältig. Beispielsweise habe ich im letzten Projekt alle Fehler gefunden."], ["Meine Stärken sind …", "Zum Beispiel …", "Ich bin … und …"],
      "Das passt gut zu unserem Team.", "Gibt es zwei Dinge, die Sie besonders gut können? Nennen Sie auch ein Beispiel."),
    TE("Wann könnten Sie bei uns anfangen?", ["Say when you could start.", "قل متى يمكنك أن تبدأ.", "Sag, wann du anfangen könntest."],
      [[["a starting time", "موعد البدء", "ein Starttermin"], ["ab", "anfangen", "kündigungsfrist", "monat", "sofort", "ersten", "wochen", "märz", "april", "mai", "juni", "juli", "september", "oktober", "januar", "februar", "beginnen", "starten"]], [["polite: I could / I would", "بأدب: ich könnte / ich würde", "höflich: ich könnte / ich würde"], ["könnte", "kann", "würde", "möglich"]]],
      ["Ich könnte in zwei Monaten anfangen, weil ich eine Kündigungsfrist habe.", "Ich könnte ab dem ersten Mai bei Ihnen beginnen."], ["Ich könnte ab … anfangen.", "Meine Kündigungsfrist beträgt …", "Ich kann sofort anfangen."],
      "Das lässt sich gut einplanen.", "Wann ungefähr könnten Sie beginnen? Nennen Sie einen Monat."),
    T("Haben Sie noch Fragen an uns?", ["Ask one question about the job.", "اطرح سؤالًا واحدًا عن الوظيفة.", "Stell eine Frage zur Stelle."],
      [[["a question word or ‘is there’", "أداة سؤال أو gibt es", "ein Fragewort oder „gibt es“"], ["wie", "was", "welche", "gibt es", "wie viele", "wann", "können", "darf"]], [["a topic: team, tasks, working hours, training", "موضوع: الفريق أو المهام أو ساعات العمل أو التدريب", "ein Thema: Team, Aufgaben, Arbeitszeit, Weiterbildung"], ["team", "aufgaben", "arbeitszeit", "homeoffice", "gehalt", "weiterbildung", "kollegen", "urlaub", "einarbeitung"]]],
      ["Gibt es bei Ihnen Möglichkeiten zur Weiterbildung?", "Wie sieht die Einarbeitung im Team aus?"], ["Gibt es …?", "Wie sieht … aus?", "Welche Aufgaben …?"],
      "Gern beantworte ich das. Wir melden uns nächste Woche bei Ihnen.", "Möchten Sie etwas zur Stelle wissen, etwa zum Team oder zur Weiterbildung?"),
  ]);

  add("reklamation", "B1", "📱", ["Making a complaint", "تقديم شكوى", "Reklamation im Geschäft"], ["The phone you bought a week ago has a problem. You complain to the shop assistant.", "الهاتف الذي اشتريته قبل أسبوع فيه مشكلة. تقدّم شكوى للبائع.", "Das Handy, das du vor einer Woche gekauft hast, hat ein Problem. Du reklamierst beim Verkäufer."], "Verkäufer", [
    T("Guten Tag, kann ich Ihnen helfen?", ["Say what you bought and what the problem is.", "قل ماذا اشتريت وما المشكلة.", "Sag, was du gekauft hast und was das Problem ist."],
      [[["what and when you bought", "ماذا ومتى اشتريت", "was und wann du gekauft hast"], ["gekauft", "vor einer woche", "vor", "tagen", "handy", "smartphone", "gerät"]], [["the problem: it does not work / battery", "المشكلة: لا يعمل أو البطارية", "das Problem: funktioniert nicht / Akku"], ["funktioniert nicht", "kaputt", "defekt", "akku", "problem", "geht nicht", "hält nur", "schalter"]]],
      ["Guten Tag, ich habe vor einer Woche dieses Handy gekauft, aber der Akku hält nur drei Stunden.", "Ich habe das Gerät vor drei Tagen gekauft, und es funktioniert nicht richtig."], ["Ich habe … gekauft.", "… funktioniert nicht.", "Der Akku hält nur …"],
      "Das tut mir leid. Das sehen wir uns gleich an.", "Was ist denn kaputt? Und wann haben Sie das Gerät gekauft?"),
    T("Haben Sie den Kassenbon dabei?", ["Say you have the receipt and ask about the guarantee.", "قل إن لديك الإيصال واسأل عن الضمان.", "Sag, dass du den Bon hast, und frag nach der Garantie."],
      [[["the receipt: ‘here is the receipt’", "الإيصال: «hier ist der Bon»", "der Bon: „hier ist der Kassenbon“"], ["kassenbon", "bon", "quittung", "rechnung", "hier", "dabei"]], [["the guarantee", "الضمان", "die Garantie"], ["garantie", "gewährleistung", "umtausch", "umtauschen", "reparatur"]]],
      ["Ja, hier ist der Kassenbon. Habe ich noch Garantie?", "Ja, ich habe die Rechnung dabei. Gilt die Garantie noch?"], ["Hier ist der Kassenbon.", "Habe ich noch Garantie?", "Kann ich es umtauschen?"],
      "Ja, die Garantie gilt noch zwei Jahre.", "Ich brauche den Bon. Und wollen Sie nach der Garantie fragen?"),
    T("Wir können das Gerät einschicken, das dauert etwa zwei Wochen. Oder Sie bekommen ein neues Gerät.", ["Say which you prefer and why.", "قل أيهما تفضّل ولماذا.", "Sag, was du lieber möchtest, und warum."],
      [[["a preference", "تفضيل", "eine Vorliebe"], ["lieber", "neues", "einschicken", "möchte", "hätte gern", "wäre", "ziehe"]], [["a reason with weil / denn", "سبب بـ weil أو denn", "ein Grund mit weil / denn"], ["weil", "denn", "da", "brauche", "täglich", "schnell"]]],
      ["Ich hätte lieber ein neues Gerät, weil ich mein Handy jeden Tag brauche.", "Ich möchte das Gerät nicht einschicken, denn zwei Wochen sind zu lang."], ["Ich hätte lieber …", "…, weil ich …", "Zwei Wochen sind zu lang."],
      "Das verstehe ich gut. Ich hole Ihnen ein neues Gerät.", "Welche Lösung möchten Sie? Sagen Sie auch warum."),
    T("Dann brauche ich noch Ihre Unterschrift hier.", ["Ask for a written confirmation and say thank you.", "اطلب تأكيدًا مكتوبًا واشكره.", "Bitte um eine schriftliche Bestätigung und bedanke dich."],
      [[["ask for a confirmation / receipt", "اطلب تأكيدًا أو إيصالًا", "um eine Bestätigung / einen Beleg bitten"], ["bestätigung", "beleg", "schriftlich", "quittung", "kopie", "bescheinigung"]], [["thank you", "شكرًا", "Danke"], ["danke", "vielen dank", "dankeschön"]]],
      ["Können Sie mir bitte eine schriftliche Bestätigung geben? Vielen Dank!", "Kann ich einen Beleg für den Umtausch bekommen? Danke!"], ["Können Sie mir … geben?", "Kann ich … bekommen?", "Vielen Dank für Ihre Hilfe."],
      "Natürlich, hier ist Ihr Beleg. Einen schönen Tag noch!", "Vergessen Sie nicht den Beleg und das Danke."),
  ]);

  add("homeoffice", "B1", "🏡", ["Discussing home office", "نقاش عن العمل من المنزل", "Meinung: Homeoffice"], ["You talk with your colleague Anna about working from home.", "تتحدث مع زميلتك آنا عن العمل من المنزل.", "Du sprichst mit deiner Kollegin Anna über das Arbeiten von zu Hause."], "Anna", [
    T("Sag mal, was hältst du eigentlich vom Homeoffice?", ["Give your opinion.", "قدّم رأيك.", "Sag deine Meinung."],
      [[["an opinion phrase", "عبارة رأي", "eine Meinungsformel"], ["ich finde", "meiner meinung", "ich denke", "ich glaube", "ich halte", "meiner ansicht"]], [["good or bad: advantage / disadvantage", "جيد أو سيئ: ميزة أو عيب", "gut oder schlecht: Vorteil / Nachteil"], ["gut", "schlecht", "vorteil", "nachteil", "praktisch", "sinnvoll", "super", "anstrengend", "gar nicht"]]],
      ["Ich finde Homeoffice sehr praktisch.", "Meiner Meinung nach hat Homeoffice Vor- und Nachteile."], ["Ich finde …", "Meiner Meinung nach …", "Ich denke, dass …"],
      "Interessant, das sehe ich ähnlich.", "Was denkst du? Ist Homeoffice für dich gut oder schlecht?"),
    T("Warum denkst du das?", ["Give a reason or an example.", "اذكر سببًا أو مثالًا.", "Nenne einen Grund oder ein Beispiel."],
      [[["a reason: weil / denn / da", "سبب: weil أو denn أو da", "ein Grund: weil / denn / da"], ["weil", "denn", "da", "deshalb", "zum beispiel"]], [["content: time, way to work, money, quiet", "المضمون: الوقت أو الطريق أو المال أو الهدوء", "Inhalt: Zeit, Weg, Geld, Ruhe"], ["zeit", "weg", "geld", "ruhe", "ruhig", "laut", "lärm", "konzentr", "familie", "kontakt", "fahrt", "spare", "stau"]]],
      ["Ich finde es praktisch, weil ich keine Zeit für den Weg zur Arbeit verliere.", "Zum Beispiel kann ich zu Hause ruhiger arbeiten, denn im Büro ist es oft laut."], ["…, weil …", "Zum Beispiel …", "Ich spare Zeit und Geld."],
      "Ja, das stimmt, der Weg kostet viel Zeit.", "Kannst du das mit „weil“ oder einem Beispiel begründen?"),
    T("Aber viele sagen, dass man den Kontakt zu den Kollegen verliert.", ["Partly agree and then add a ‘but’.", "وافق جزئيًا ثم أضف «aber».", "Stimme teilweise zu und füge ein „aber“ hinzu."],
      [[["agree partly", "موافقة جزئية", "teilweise zustimmen"], ["stimmt", "da hast du recht", "einerseits", "natürlich", "das ist richtig", "ja", "du hast recht"]], [["a counter: but / on the other hand", "اعتراض: aber أو andererseits", "ein Gegenargument: aber / andererseits"], ["aber", "andererseits", "trotzdem", "dennoch", "jedoch", "allerdings"]]],
      ["Da hast du recht, aber man kann sich ja trotzdem online sehen.", "Das stimmt einerseits, andererseits habe ich im Büro auch nicht mehr Kontakt."], ["Da hast du recht, aber …", "Einerseits …, andererseits …", "Das stimmt, trotzdem …"],
      "Gutes Argument. Beides hat seine Gründe.", "Findest du das auch? Antworte mit „Das stimmt, aber …“."),
    T("Und wie würde dein idealer Arbeitsplan aussehen?", ["Describe your ideal week.", "صِف أسبوعك المثالي.", "Beschreibe deine ideale Woche."],
      [[["would: ich würde …", "بصيغة الاحتمال: ich würde …", "mit würde: ich würde …"], ["würde", "wäre", "ideal", "am besten", "hätte"]], [["days at the office / at home", "أيام في المكتب أو في المنزل", "Tage im Büro / zu Hause"], ["tage", "tag", "woche", "zwei", "drei", "büro", "zu hause", "wochenweise"]]],
      ["Ich würde drei Tage pro Woche im Büro und zwei Tage zu Hause arbeiten.", "Ideal wäre es, zwei Tage im Büro zu arbeiten und den Rest zu Hause."], ["Ich würde … arbeiten.", "Ideal wäre …", "Drei Tage im Büro, zwei zu Hause."],
      "Das klingt nach einem guten Plan!", "Wie viele Tage im Büro und wie viele zu Hause? Beginne mit „Ich würde …“."),
  ]);

  add("beratung", "B1", "🎓", ["Study abroad advice", "استشارة عن الدراسة بالخارج", "Studienberatung"], ["You visit Dr. Krüger in the international office to ask about a semester abroad.", "تزور الدكتور كروغر في المكتب الدولي لتسأل عن فصل دراسي في الخارج.", "Du besuchst Herrn Dr. Krüger im International Office und fragst nach einem Auslandssemester."], "Dr. Krüger", [
    T("Guten Tag. Sie interessieren sich für ein Auslandssemester?", ["Say yes and where you would like to go.", "قل نعم وأين تريد أن تذهب.", "Sag ja und wohin du gern möchtest."],
      [[["yes / that's right", "نعم أو هذا صحيح", "ja / genau"], ["ja", "genau", "richtig", "stimmt", "gern"]], [["a country or university", "بلد أو جامعة", "ein Land oder eine Universität"], ["deutschland", "österreich", "schweiz", "universität", "uni", "ausland", "land", "stadt", "wien", "berlin", "münchen", "partner"]]],
      ["Ja, genau. Ich möchte gern ein Semester an einer Universität in Deutschland verbringen.", "Richtig, ich würde gern nach Wien gehen."], ["Ja, genau.", "Ich möchte gern nach … gehen.", "Ich interessiere mich für …"],
      "Das ist eine gute Entscheidung.", "Sagen Sie bitte, ob Sie sich dafür interessieren und wohin Sie möchten."),
    T("Das ist eine gute Idee. Wann möchten Sie fahren?", ["Say in which semester or when.", "قل في أي فصل أو متى.", "Sag, in welchem Semester oder wann."],
      [[["a time: winter / summer semester, next year", "وقت: فصل الشتاء أو الصيف أو العام القادم", "eine Zeit: Winter- / Sommersemester, nächstes Jahr"], ["wintersemester", "sommersemester", "nächstes", "im herbst", "im frühling", "im winter", "im sommer", "jahr", "semester", "oktober", "april", "monat"]]],
      ["Ich möchte im nächsten Wintersemester fahren.", "Am liebsten im Sommersemester, im April."], ["Im nächsten Wintersemester.", "Am liebsten im …", "Nächstes Jahr."],
      "Gut, dann sollten wir bald mit der Planung beginnen.", "Wann ungefähr? Zum Beispiel Wintersemester oder Sommersemester?"),
    TE("Sie brauchen einen Sprachnachweis auf B2-Niveau und einen guten Notendurchschnitt.", ["Ask which documents you need for the application.", "اسأل عن الأوراق المطلوبة للتقديم.", "Frag, welche Unterlagen du für die Bewerbung brauchst."],
      [[["documents / certificate / application", "الأوراق أو الشهادة أو التقديم", "Unterlagen / Zertifikat / Bewerbung"], ["unterlagen", "dokumente", "nachweis", "zertifikat", "sprachzertifikat", "sprachnachweis", "einreichen", "bewerbung", "formular", "notendurchschnitt", "zeugnis"]], [["a question word", "أداة سؤال", "ein Fragewort"], ["welche", "was", "wie", "brauche", "muss"]]],
      ["Welche Unterlagen brauche ich für die Bewerbung?", "Was muss ich zusammen mit dem Sprachzertifikat einreichen?"], ["Welche Unterlagen …?", "Was muss ich einreichen?", "Brauche ich auch …?"],
      "Sie brauchen Lebenslauf, Zeugnisse und ein Motivationsschreiben.", "Möchten Sie wissen, welche Unterlagen Sie brauchen? Dann fragen Sie so."),
    T("Die Bewerbungsfrist ist der 15. Januar.", ["Ask about a scholarship and thank him.", "اسأل عن المنحة واشكره.", "Frag nach einem Stipendium und bedanke dich."],
      [[["the scholarship / funding", "المنحة أو التمويل", "das Stipendium / die Finanzierung"], ["stipendium", "finanzierung", "kosten", "förderung", "geld", "erasmus", "daad"]], [["thank you", "شكرًا", "Danke"], ["danke", "vielen dank", "dankeschön"]]],
      ["Gibt es ein Stipendium für das Auslandssemester? Vielen Dank für die Beratung!", "Kann ich eine Förderung bekommen? Danke Ihnen!"], ["Gibt es ein Stipendium?", "Kann ich … bekommen?", "Vielen Dank für die Beratung."],
      "Ja, dafür gibt es ein Informationsblatt. Viel Erfolg bei der Bewerbung!", "Haben Sie auch an Geld gedacht? Fragen Sie nach einem Stipendium und bedanken Sie sich."),
  ]);

  /* ================================================================ B2 */
  add("gehalt", "B2", "💶", ["Salary negotiation", "التفاوض على الراتب", "Gehaltsverhandlung"], ["You have received a job offer. You talk to the head of personnel about salary and conditions.", "تلقّيتَ عرض عمل وتتحدث مع مديرة الموارد البشرية عن الراتب والشروط.", "Du hast ein Stellenangebot bekommen und sprichst mit der Personalleiterin über Gehalt und Bedingungen."], "Frau Neumann", [
    T("Wir freuen uns, Ihnen die Stelle anzubieten. Das Anfangsgehalt liegt bei 3.200 Euro brutto. Wie finden Sie das?", ["Thank her, say you expected a little more and give a reason.", "اشكرها وقل إنك توقّعت أكثر قليلًا مع ذكر السبب.", "Bedanke dich, sag, dass du etwas mehr erwartet hast, und nenne einen Grund."],
      [[["thanks", "شكر", "Dank"], ["danke", "vielen dank", "freue mich", "freue"]], [["your expectation: a bit more", "توقّعك: أكثر قليلًا", "deine Erwartung: etwas mehr"], ["vorgestellt", "erwartet", "höher", "mehr", "3.500", "3500", "erwarte"]], [["a reason (weil, da, denn …)", "سبب (weil، da، denn …)", "ein Grund (weil, da, denn …)"], ["weil", "da", "denn", "aufgrund", "erfahrung", "qualifikation"]]],
      ["Vielen Dank für das Angebot. Ich hatte mir ein etwas höheres Gehalt vorgestellt, weil ich mehrjährige Erfahrung mitbringe.", "Ich freue mich sehr über das Angebot, erwarte aber eher 3.500 Euro, da ich eine Zusatzqualifikation habe."], ["Ich hatte mir … vorgestellt.", "…, weil ich … mitbringe.", "Ich würde mir … wünschen."],
      "Das lässt sich besprechen. Ihre Erfahrung ist uns wichtig.", "Welche Summe haben Sie sich vorgestellt? Nennen Sie bitte auch einen Grund."),
    T("Wir können leider nicht mehr zahlen, aber wir bieten dafür flexible Arbeitszeiten und Weiterbildungen an.", ["Ask what exactly is included and whether the salary can be reviewed after six months.", "اسأل ماذا يشمل ذلك تحديدًا وهل يمكن مراجعة الراتب بعد ستة أشهر.", "Frag, was genau dazugehört und ob das Gehalt nach sechs Monaten überprüft werden kann."],
      [[["ask for details", "اسأل عن التفاصيل", "nach Details fragen"], ["was genau", "welche", "umfasst", "enthalten", "inklusive", "gehört"]], [["a salary review after six months", "مراجعة الراتب بعد ستة أشهر", "Gehaltsüberprüfung nach sechs Monaten"], ["überprüf", "gehaltserhöhung", "erhöhen", "nach sechs monaten", "überdenken", "anpassen"]]],
      ["Was genau umfassen die Weiterbildungen? Und wäre es möglich, mein Gehalt nach sechs Monaten zu überprüfen?", "Welche Weiterbildungen sind enthalten, und kann man nach einem halben Jahr über eine Gehaltserhöhung sprechen?"], ["Was genau umfasst …?", "Wäre es möglich, … zu überprüfen?", "Könnten wir nach … Monaten darüber sprechen?"],
      "Nach sechs Monaten gibt es ein Gespräch, bei dem wir die Leistung bewerten.", "Möchten Sie etwas zu den Weiterbildungen wissen? Und wie steht es mit einer späteren Gehaltsüberprüfung?"),
    T("Nach sechs Monaten gibt es ein Gespräch, bei dem wir die Leistung bewerten. Wie sieht es mit Ihrem Starttermin aus?", ["Say when you could start and mention your notice period.", "قل متى يمكنك البدء واذكر مدة الإنذار المسبق.", "Sag, wann du anfangen könntest, und nenne deine Kündigungsfrist."],
      [[["a start date", "موعد البدء", "ein Starttermin"], ["ab", "anfangen", "starten", "beginnen", "frühestens", "ersten"]], [["your notice period", "مدة الإنذار المسبق", "deine Kündigungsfrist"], ["kündigungsfrist", "kündigungszeit", "monate", "wochen", "kündigen"]]],
      ["Ich könnte frühestens in zwei Monaten anfangen, weil meine Kündigungsfrist so lange dauert.", "Ab dem ersten Juli wäre es möglich; meine Kündigungsfrist beträgt sechs Wochen."], ["Ich könnte frühestens … anfangen.", "Meine Kündigungsfrist beträgt …", "Ab dem … wäre es möglich."],
      "Das passt gut in unsere Planung.", "Wann könnten Sie frühestens anfangen? Erwähnen Sie auch Ihre Kündigungsfrist."),
    T("Dann bereite ich den Vertrag vor. Haben Sie noch offene Fragen?", ["Ask one more question (holiday, probation, home office) and thank her.", "اطرح سؤالًا آخر (إجازة، فترة تجريبية، عمل من المنزل) واشكرها.", "Stell eine weitere Frage (Urlaub, Probezeit, Homeoffice) und bedanke dich."],
      [[["a question about conditions", "سؤال عن الشروط", "eine Frage zu den Bedingungen"], ["urlaub", "probezeit", "homeoffice", "überstunden", "arbeitszeit", "urlaubstage", "tage"]], [["thanks", "شكر", "Dank"], ["danke", "vielen dank", "dankeschön"]]],
      ["Wie viele Urlaubstage gibt es im Jahr? Vielen Dank für das Gespräch!", "Gibt es eine Probezeit, und wie lange dauert sie? Danke für Ihre Zeit."], ["Wie viele … gibt es?", "Gibt es die Möglichkeit, … ?", "Vielen Dank für das Gespräch."],
      "Sie bekommen 30 Urlaubstage. Ich schicke Ihnen den Vertrag morgen.", "Haben Sie noch eine Frage, zum Beispiel zu Urlaub oder Probezeit? Bedanken Sie sich bitte auch."),
  ]);

  add("beschwerde", "B2", "🏨", ["Complaint at a hotel", "شكوى في فندق", "Beschwerde im Hotel"], ["The hotel room is not what you booked. You complain to the hotel manager.", "غرفة الفندق ليست ما حجزته. تقدّم شكوى لمدير الفندق.", "Das Hotelzimmer ist nicht das, was du gebucht hast. Du beschwerst dich beim Hotelmanager."], "Herr Vogel", [
    T("Guten Tag, was kann ich für Sie tun?", ["Explain politely that the room is not as booked and that it is noisy.", "اشرح بأدب أن الغرفة ليست كما حجزتَ وأنها صاخبة.", "Erkläre höflich, dass das Zimmer nicht wie gebucht ist und dass es laut ist."],
      [[["what you booked vs. what you got", "ما حجزتَه مقابل ما حصلتَ عليه", "gebucht vs. bekommen"], ["gebucht", "versprochen", "anders", "statt", "meerblick", "aussicht"]], [["the problem: noise", "المشكلة: الضجيج", "das Problem: Lärm"], ["lärm", "laut", "baustelle", "straße", "geräusch"]], [["a polite formula", "صيغة مهذّبة", "eine höfliche Formel"], ["leider", "entschuldigung", "möchte", "bedauere", "bitte", "würde"]]],
      ["Guten Tag, leider ist mein Zimmer nicht so, wie ich es gebucht habe: Ich wollte Meerblick, aber das Zimmer geht zur Straße und es ist sehr laut.", "Entschuldigung, ich möchte mich beschweren. Statt der gebuchten Aussicht habe ich eine Baustelle vor dem Fenster, und der Lärm ist kaum auszuhalten."], ["Leider ist mein Zimmer nicht so, wie …", "Ich hatte … gebucht, aber …", "Ich möchte mich beschweren."],
      "Das tut mir sehr leid. Das sollte natürlich nicht passieren.", "Was genau ist das Problem? Sagen Sie bitte, was Sie gebucht haben und was nicht stimmt."),
    T("Das tut mir leid. Ich kann Ihnen morgen ein anderes Zimmer anbieten. Wäre das in Ordnung?", ["Say you would prefer a change today and ask for compensation.", "قل إنك تفضّل التغيير اليوم واطلب تعويضًا.", "Sag, dass du lieber heute wechseln möchtest, und frag nach einer Entschädigung."],
      [[["today / immediately", "اليوم / فورًا", "heute / sofort"], ["heute", "sofort", "noch heute", "gleich", "jetzt"]], [["ask for compensation", "اطلب تعويضًا", "eine Entschädigung fordern"], ["entschädigung", "rabatt", "preisnachlass", "erstattung", "gutschrift", "ermäßigung", "geld zurück"]]],
      ["Ich würde lieber noch heute wechseln. Außerdem hätte ich gern eine Entschädigung für die Unannehmlichkeiten.", "Morgen ist zu spät. Könnten Sie mir bitte sofort ein Zimmer geben und mir einen Preisnachlass anbieten?"], ["Ich würde lieber noch heute …", "Außerdem hätte ich gern …", "Könnten Sie mir … anbieten?"],
      "Heute ist leider alles belegt. Aber über einen Preisnachlass können wir sprechen.", "Möchten Sie lieber heute oder morgen wechseln? Und erwarten Sie eine Entschädigung?"),
    T("Heute ist leider alles belegt. Wir könnten Ihnen zehn Prozent Rabatt auf den Preis geben.", ["Accept partly, ask for more (20 % or a free breakfast) and give a reason.", "اقبل جزئيًا واطلب المزيد (20% أو فطورًا مجانيًا) مع ذكر السبب.", "Stimme teilweise zu, bitte um mehr (20 % oder ein Frühstück) und nenne einen Grund."],
      [[["a counter-offer", "عرض مضاد", "ein Gegenvorschlag"], ["aber", "allerdings", "jedoch", "mehr", "zwanzig", "20", "frühstück", "besser"]], [["a reason", "سبب", "ein Grund"], ["weil", "da", "denn", "schließlich", "immerhin", "wegen"]]],
      ["Das ist ein Anfang, aber ich fände zwanzig Prozent angemessener, weil ich zwei schlaflose Nächte hatte.", "Zehn Prozent sind mir allerdings zu wenig; ein kostenloses Frühstück wäre fair, da ich schlecht geschlafen habe."], ["Das ist ein Anfang, aber …", "Ich fände … angemessener, weil …", "Zehn Prozent sind mir zu wenig."],
      "Gut, ich verstehe Ihr Argument.", "Reichen Ihnen zehn Prozent? Sagen Sie, was Sie stattdessen möchten, und warum."),
    T("Gut, wir einigen uns auf zwanzig Prozent. Ich schicke Ihnen die Bestätigung per E-Mail.", ["Agree, thank him and ask for the confirmation in writing.", "وافق واشكره واطلب التأكيد كتابيًا.", "Stimme zu, bedanke dich und bitte um die schriftliche Bestätigung."],
      [[["agree / thanks", "موافقة / شكر", "Zustimmung / Dank"], ["einverstanden", "danke", "vielen dank", "in ordnung", "abgemacht"]], [["in writing / confirmation", "كتابيًا / تأكيد", "schriftlich / Bestätigung"], ["schriftlich", "beleg", "rechnung", "dokument", "mail"]]],
      ["Einverstanden, vielen Dank. Bitte schicken Sie mir die Bestätigung schriftlich per E-Mail.", "Das ist in Ordnung, danke. Ich möchte die Vereinbarung gern schriftlich bestätigt bekommen."], ["Einverstanden, vielen Dank.", "Bitte schicken Sie mir …", "…, schriftlich bestätigt bekommen."],
      "Selbstverständlich, die E-Mail kommt noch heute. Einen angenehmen Aufenthalt!", "Sind Sie einverstanden? Und möchten Sie die Bestätigung schriftlich haben?"),
  ]);

  add("praesentation", "B2", "📊", ["Presentation and questions", "عرض تقديمي وأسئلة", "Präsentation und Fragen"], ["You give a short presentation on electric mobility and answer the lecturer's questions.", "تقدّم عرضًا قصيرًا عن التنقّل الكهربائي وتجيب عن أسئلة المحاضر.", "Du hältst ein kurzes Referat über Elektromobilität und beantwortest die Fragen des Dozenten."], "Prof. Lange", [
    T("Bitte beginnen Sie mit Ihrer Präsentation zum Thema Elektromobilität.", ["Open: greet, name the topic and give the structure (first, then, finally).", "ابدأ: حيِّ، اذكر الموضوع وبنية العرض (أولًا، ثم، أخيرًا).", "Eröffne: Begrüße, nenne das Thema und die Gliederung (zuerst, dann, schließlich)."],
      [[["greeting and topic", "تحية والموضوع", "Begrüßung und Thema"], ["thema", "heute", "präsentiere", "stelle vor", "möchte", "guten tag", "guten morgen"]], [["structure words", "كلمات البنية", "Gliederungswörter"], ["zuerst", "zunächst", "danach", "anschließend", "schließlich", "gliederung", "drei punkte", "erstens"]]],
      ["Guten Tag, heute möchte ich Ihnen das Thema Elektromobilität vorstellen. Zunächst erkläre ich die Technik, danach nenne ich Vor- und Nachteile, und schließlich gebe ich einen Ausblick.", "Guten Morgen, mein Thema ist die Elektromobilität. Meine Präsentation hat drei Punkte: erstens die Technik, zweitens die Kosten und drittens die Zukunft."], ["Heute möchte ich Ihnen … vorstellen.", "Zunächst …, danach …, schließlich …", "Meine Präsentation hat drei Punkte."],
      "Gut, ich bin gespannt.", "Nennen Sie bitte Ihr Thema und die Gliederung: zuerst, danach, schließlich."),
    T("Sie haben von Vorteilen gesprochen. Gibt es auch Nachteile?", ["Name two disadvantages and link them (firstly, secondly, in addition).", "اذكر عيبين واربطهما (أولًا، ثانيًا، بالإضافة).", "Nenne zwei Nachteile und verbinde sie (erstens, zweitens, außerdem)."],
      [[["disadvantages", "عيوب", "Nachteile"], ["nachteil", "problem", "kosten", "reichweite", "ladestationen", "teuer", "akku", "preis"]], [["linking words", "كلمات ربط", "Verknüpfungswörter"], ["erstens", "zweitens", "außerdem", "zudem", "einerseits", "andererseits", "ein weiterer", "darüber hinaus"]]],
      ["Ja, es gibt Nachteile: Erstens sind die Autos noch teuer, und zweitens fehlen vielerorts Ladestationen.", "Einerseits ist die Reichweite begrenzt, andererseits dauert das Laden des Akkus lange."], ["Erstens …, zweitens …", "Außerdem …", "Einerseits …, andererseits …"],
      "Das sind wichtige Punkte.", "Welche Nachteile sehen Sie? Nennen Sie zwei und verbinden Sie sie mit „erstens“ und „zweitens“."),
    T("Interessant. Wie sehen Sie die Zukunft dieser Technologie?", ["Make a prediction and soften it (probably, I assume).", "قدّم توقّعًا وخفّف حدّته (على الأرجح، أفترض).", "Mach eine Prognose und schwäche sie ab (wahrscheinlich, ich gehe davon aus)."],
      [[["the future", "المستقبل", "die Zukunft"], ["zukunft", "künftig", "in zehn jahren", "wird", "werden", "bald"]], [["a hedge", "تخفيف", "eine Abschwächung"], ["wahrscheinlich", "vermutlich", "ich gehe davon aus", "ich nehme an", "möglicherweise", "vielleicht"]]],
      ["Ich gehe davon aus, dass Elektroautos in zehn Jahren normal sein werden.", "Vermutlich wird sich die Technik weiter verbessern, sodass die Autos günstiger werden."], ["Ich gehe davon aus, dass …", "Vermutlich wird …", "In zehn Jahren werden …"],
      "Das ist eine nachvollziehbare Einschätzung.", "Was erwarten Sie für die Zukunft? Sagen Sie es vorsichtig, zum Beispiel mit „vermutlich“."),
    TE("Danke für den Vortrag. Haben Sie noch eine abschließende Aussage?", ["Summarise in one sentence and thank the audience.", "لخّص في جملة واحدة واشكر الحضور.", "Fasse in einem Satz zusammen und bedanke dich beim Publikum."],
      [[["a summary", "خلاصة", "eine Zusammenfassung"], ["zusammenfassend", "insgesamt", "fazit", "abschließend", "kurz gesagt", "lässt sich sagen"]], [["thanks", "شكر", "Dank"], ["danke", "vielen dank", "aufmerksamkeit"]]],
      ["Zusammenfassend lässt sich sagen, dass die Elektromobilität viele Chancen bietet. Vielen Dank für Ihre Aufmerksamkeit!", "Abschließend möchte ich betonen, dass sich die Technik lohnt. Danke fürs Zuhören!"], ["Zusammenfassend lässt sich sagen, dass …", "Abschließend möchte ich betonen, dass …", "Vielen Dank für Ihre Aufmerksamkeit."],
      "Vielen Dank, das war ein klarer Vortrag.", "Beginnen Sie Ihr Fazit mit „Zusammenfassend …“ und bedanken Sie sich."),
  ]);

  add("klima", "B2", "🌍", ["Debate on climate protection", "نقاش حول حماية المناخ", "Diskussion zum Klimaschutz"], ["You take part in a radio discussion: should the state ban domestic flights?", "تشارك في نقاش إذاعي: هل يجب أن تمنع الدولة الرحلات الجوية الداخلية؟", "Du nimmst an einer Radiodiskussion teil: Soll der Staat Inlandsflüge verbieten?"], "Herr Berger", [
    T("Unser Thema heute: Sollte der Staat Inlandsflüge verbieten? Wie sehen Sie das?", ["State your position and give one argument.", "اذكر موقفك وحجّة واحدة.", "Nenne deine Position und ein Argument."],
      [[["an opinion phrase", "عبارة رأي", "eine Meinungsformel"], ["ich bin dafür", "ich bin dagegen", "meiner meinung", "ich finde", "ich denke", "ich halte", "ich glaube"]], [["an argument", "حجّة", "ein Argument"], ["weil", "denn", "da", "zum beispiel", "umwelt", "bahn", "emissionen", "klima"]]],
      ["Ich bin dafür, weil Flüge auf kurzen Strecken die Umwelt stark belasten und die Bahn eine gute Alternative ist.", "Meiner Meinung nach wäre ein Verbot übertrieben, denn viele Menschen sind auf schnelle Verbindungen angewiesen."], ["Ich bin dafür / dagegen, weil …", "Meiner Meinung nach …", "Ein wichtiges Argument ist …"],
      "Danke, das ist eine klare Position.", "Wie stehen Sie dazu? Nennen Sie Ihre Meinung und einen Grund."),
    T("Aber viele Menschen sind auf Flüge angewiesen, zum Beispiel für den Beruf. Was sagen Sie dazu?", ["Concede part of the point and suggest an alternative (train, video call).", "سلّم بجزء من الكلام واقترح بديلًا (قطار، مكالمة فيديو).", "Gib teilweise recht und schlage eine Alternative vor (Zug, Videokonferenz)."],
      [[["conceding", "إقرار جزئي", "Zugeständnis"], ["das stimmt", "natürlich", "einerseits", "verständlich", "da haben sie recht", "da haben sie recht", "richtig"]], [["an alternative", "بديل", "eine Alternative"], ["bahn", "zug", "videokonferenz", "online", "alternativ", "stattdessen"]]],
      ["Das stimmt, aber für viele Termine könnte man stattdessen den Zug nehmen oder eine Videokonferenz machen.", "Da haben Sie recht, einerseits. Andererseits gibt es Alternativen wie die Bahn."], ["Das stimmt, aber …", "Einerseits …, andererseits …", "Stattdessen könnte man …"],
      "Ein berechtigter Einwand von beiden Seiten.", "Geben Sie teilweise recht und nennen Sie eine Alternative, zum Beispiel Zug oder Videokonferenz."),
    T("Und wer soll das bezahlen? Bahnfahren ist oft teurer.", ["Suggest a solution (cheaper tickets, tax on flights) with ‘sollte’ or ‘müsste’.", "اقترح حلًّا (تذاكر أرخص، ضريبة على الطيران) باستخدام ‘sollte’ أو ‘müsste’.", "Schlage eine Lösung vor (günstigere Tickets, Steuer auf Flüge) mit „sollte“ oder „müsste“."],
      [[["a solution", "حلّ", "eine Lösung"], ["steuer", "günstiger", "ticket", "preis", "förder", "subvention", "investieren", "billiger"]], [["a modal form", "صيغة الفعل المساعد", "eine Modalform"], ["sollte", "müsste", "könnte", "würde", "dürfte"]]],
      ["Der Staat sollte die Steuer auf Flüge erhöhen und damit günstigere Bahntickets finanzieren.", "Man müsste mehr in die Bahn investieren, damit die Preise sinken."], ["Der Staat sollte …", "Man müsste …", "Damit könnte man … finanzieren."],
      "Das wäre ein möglicher Weg.", "Wie könnte man das lösen? Machen Sie einen Vorschlag mit „sollte“ oder „müsste“."),
    T("Zum Schluss: Was wünschen Sie sich von der Politik?", ["Say your main wish clearly in one or two sentences.", "اذكر أمنيتك الأساسية بوضوح في جملة أو جملتين.", "Sag deinen wichtigsten Wunsch klar in ein bis zwei Sätzen."],
      [[["a wish formula", "صيغة أمنية", "eine Wunschformel"], ["wünsche", "wünsch", "ich würde mir", "erwarte", "fordere", "sollte", "hoffe"]], [["the content: climate, rail, investment", "المضمون: المناخ، القطار، الاستثمار", "der Inhalt: Klima, Bahn, Investition"], ["klimaschutz", "bahn", "investition", "gesetz", "regel", "mehr", "umwelt", "klima"]]],
      ["Ich wünsche mir mehr Investitionen in die Bahn und klare Regeln für den Klimaschutz.", "Ich würde mir wünschen, dass die Politik mutiger handelt, damit wir die Klimaziele erreichen."], ["Ich wünsche mir …", "Ich würde mir wünschen, dass …", "Die Politik sollte …"],
      "Vielen Dank für das Gespräch und Ihre Offenheit.", "Was ist Ihr wichtigster Wunsch an die Politik? Sagen Sie es mit „Ich wünsche mir …“."),
  ]);
})();
