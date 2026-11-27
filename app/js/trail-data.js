/* Lesan – "Themenpfad" (mixed trail) content. All texts and questions are original, written for Lesan.
   The topics follow common A1–B1 course themes (housing, work, food, travel, health, studying, free time);
   no text, sentence or exercise is taken from any textbook.
   One text per theme and level. From each text the trail builds one mixed session:
   reading questions, listening (true/false after hearing the text, a dictation), writing (fix a sentence,
   put words in order, a short free text) and speaking (repeat sentences from the text).
   add(theme, level, lexile, title, paragraphs,
       reading [[question, [right answer, wrong, wrong], skill, why]] (4; the last one is the challenge),
       listening [[statement, true?, why]] (one true and one false),
       fix [flawed sentence, corrected sentence, hint],
       order "a sentence without final punctuation",
       write [title, English task, [connectors], sample text]) */
(function () {
  "use strict";
  const D = (window.LT_TRAIL = { themes: [], texts: [] });
  const theme = (id, icon, en, ar, de) => D.themes.push({ id, icon, title: { en, ar, de } });
  const add = (th, lv, lex, title, paras, rq, lq, fix, order, wr) => D.texts.push({ id: th + "-" + lv, theme: th, lv, lex, title, paras, rq, lq, fix, order, wr });

  theme("wohnen", "🏠", "Home & neighbours", "السكن والجيران", "Wohnen & Nachbarn");
  theme("arbeit", "💼", "Work & jobs", "العمل والمهن", "Arbeit & Beruf");
  theme("essen", "🛒", "Food & shopping", "الطعام والتسوّق", "Essen & Einkaufen");
  theme("reisen", "🚆", "Travel & transport", "السفر والمواصلات", "Reisen & Verkehr");
  theme("gesundheit", "🩺", "Health & fitness", "الصحة واللياقة", "Gesundheit & Fitness");
  theme("uni", "🎓", "Studying", "الدراسة الجامعية", "Studium & Uni");
  theme("freizeit", "🎬", "Free time & media", "وقت الفراغ والإعلام", "Freizeit & Medien");

  /* ============================================================ wohnen */
  add("wohnen", "A1", 340, "Meine neue Wohnung", [
    "Ich heiße Amina und wohne jetzt in Köln. Meine Wohnung ist klein, aber schön. Sie hat zwei Zimmer, eine Küche und ein Bad. Im Wohnzimmer steht ein Sofa. Mein Schlafzimmer ist ruhig. Die Miete kostet 450 Euro. Ich finde die Wohnung super."], [
    ["Worum geht es in dem Text?", ["Um Aminas neue Wohnung", "Um Aminas Arbeit", "Um Aminas Urlaub"], "Hauptgedanke", "Amina erzählt von ihrer Wohnung in Köln."],
    ["Wie viel kostet die Miete?", ["450 Euro", "540 Euro", "405 Euro"], "Detailverständnis", "„Die Miete kostet 450 Euro.“"],
    ["Wo steht das Sofa?", ["Im Wohnzimmer", "Im Schlafzimmer", "In der Küche"], "Detailverständnis", "„Im Wohnzimmer steht ein Sofa.“"],
    ["Was ist richtig?", ["Das Schlafzimmer ist ruhig.", "Die Wohnung hat drei Zimmer.", "Amina wohnt in einer WG."], "Detailverständnis", "„Mein Schlafzimmer ist ruhig.“ Die Wohnung hat zwei Zimmer."]], [
    ["Amina wohnt in Köln.", true, "„Ich … wohne jetzt in Köln.“"],
    ["Die Wohnung ist groß.", false, "Sie ist „klein, aber schön“."]],
    ["Die Wohnung haben zwei Zimmer.", "Die Wohnung hat zwei Zimmer.", "die Wohnung = sie → hat"],
    "Im Wohnzimmer steht ein Sofa",
    ["Deine Wohnung", "Write 2–3 sentences about your home. How many rooms does it have? Do you like it?", ["und", "aber"], "Meine Wohnung ist klein, aber schön. Sie hat drei Zimmer und einen Balkon. Ich finde sie super."]);

  add("wohnen", "A2", 570, "Wohnungssuche in Leipzig", [
    "Tarek studiert seit einem Jahr in Leipzig. Bis jetzt hat er in einem Zimmer im Studentenwohnheim gewohnt, aber dort ist es laut. Deshalb sucht er eine WG. Gestern hat er sich zwei Zimmer angesehen. Das erste Zimmer war billig, aber es liegt weit von der Uni entfernt. Das zweite Zimmer kostet 380 Euro und ist nur zehn Minuten zu Fuß von der Uni. Die Mitbewohner sind nett. Tarek hat deshalb sofort angerufen und möchte am Samstag einziehen."], [
    ["Worum geht es in dem Text?", ["Tarek sucht ein neues Zimmer in einer WG.", "Tarek beginnt sein Studium in Leipzig.", "Tarek möchte aus Leipzig wegziehen."], "Hauptgedanke", "Tarek wohnt im Wohnheim, es ist laut, und er sucht eine WG."],
    ["Warum sucht Tarek eine neue Wohnung?", ["Im Wohnheim ist es laut.", "Das Wohnheim ist zu teuer.", "Er hat keine Mitbewohner."], "Detailverständnis", "„… dort ist es laut. Deshalb sucht er eine WG.“"],
    ["Was ist am ersten Zimmer ein Nachteil?", ["Es liegt weit von der Uni entfernt.", "Es kostet 380 Euro.", "Die Mitbewohner sind unfreundlich."], "Detailverständnis", "Das erste Zimmer ist billig, liegt aber weit von der Uni."],
    ["Welches Zimmer nimmt Tarek wahrscheinlich?", ["Das zweite Zimmer", "Das erste Zimmer", "Keines der beiden Zimmer"], "Schlussfolgerung", "Das zweite Zimmer ist nah an der Uni und die Mitbewohner sind nett, deshalb ruft er sofort an."]], [
    ["Tarek studiert seit einem Jahr in Leipzig.", true, "„Tarek studiert seit einem Jahr in Leipzig.“"],
    ["Das zweite Zimmer kostet 300 Euro.", false, "Es kostet 380 Euro."]],
    ["Gestern habe ich zwei Zimmer angesehen.", "Gestern habe ich mir zwei Zimmer angesehen.", "sich etwas ansehen → ich habe mir … angesehen"],
    "Das zweite Zimmer liegt nah an der Uni",
    ["Dein Traumzimmer", "Describe the room you would like to rent: price, location, flatmates (3–4 sentences).", ["weil", "deshalb", "aber"], "Ich suche ein Zimmer in einer WG. Es soll nicht mehr als 400 Euro kosten, weil ich wenig Geld habe. Deshalb muss es nah an der Uni sein. Nette Mitbewohner sind mir wichtig."]);

  add("wohnen", "B1", 800, "Zusammenleben im Mietshaus", [
    "In vielen Mietshäusern kennen sich die Nachbarn kaum. Man grüßt im Treppenhaus, aber mehr Kontakt gibt es selten. Eine Hausgemeinschaft in Dortmund wollte das ändern: Einmal im Monat treffen sich die Bewohner im Hof, essen zusammen und besprechen, was im Haus gemacht werden muss. Seitdem gibt es weniger Streit über den Lärm und die Mülltonnen. Außerdem helfen sich die Nachbarn gegenseitig, zum Beispiel beim Einkaufen oder bei der Betreuung von Kindern. Eine ältere Bewohnerin sagt, sie fühle sich im Haus nicht mehr allein. Trotzdem machen nicht alle mit: Manche Mieter haben abends keine Zeit oder möchten lieber ihre Ruhe haben."], [
    ["Worum geht es in dem Text?", ["Um ein Projekt, das die Nachbarschaft im Haus verbessert", "Um die hohen Mieten in Dortmund", "Um Streit wegen der Mülltonnen"], "Hauptgedanke", "Die Hausgemeinschaft trifft sich regelmäßig; dadurch kennen sich die Nachbarn besser."],
    ["Wie oft treffen sich die Bewohner?", ["Einmal im Monat", "Jede Woche", "Nur im Sommer"], "Detailverständnis", "„Einmal im Monat treffen sich die Bewohner im Hof …“"],
    ["Was bedeutet „sich gegenseitig helfen“?", ["Jeder hilft dem anderen.", "Jeder hilft nur sich selbst.", "Alle bitten die Hausverwaltung um Hilfe."], "Wortschatz im Kontext", "gegenseitig: A hilft B und B hilft A."],
    ["Welche Aussage passt zum letzten Satz des Textes?", ["Nicht jeder Mieter will an den Treffen teilnehmen.", "Alle Mieter sind begeistert.", "Die Treffen sind verboten."], "Textstruktur & Ton", "„Trotzdem machen nicht alle mit …“ zeigt ein Gegenargument."]], [
    ["Die Hausgemeinschaft trifft sich im Hof.", true, "„… treffen sich die Bewohner im Hof …“"],
    ["Seit den Treffen gibt es mehr Streit über den Lärm.", false, "Es gibt weniger Streit."]],
    ["Obwohl es regnet, wir treffen uns im Hof.", "Obwohl es regnet, treffen wir uns im Hof.", "Nebensatz zuerst → danach steht das Verb vor dem Subjekt"],
    "Seitdem gibt es weniger Streit im Haus",
    ["Gute Nachbarn", "Write what makes good neighbours for you. Give two reasons (3–5 sentences).", ["weil", "dass", "außerdem"], "Gute Nachbarn grüßen freundlich und sind nicht zu laut. Für mich ist es wichtig, dass man sich im Notfall helfen kann. Außerdem finde ich es schön, wenn man sich manchmal im Hof trifft."]);

  /* ============================================================ arbeit */
  add("arbeit", "A1", 350, "Ein Tag im Café", [
    "Mein Bruder Samir arbeitet in einem Café. Er ist Kellner. Er beginnt um acht Uhr und arbeitet bis vier Uhr. Zuerst macht er Kaffee. Dann bringt er den Gästen das Frühstück. Mittags hat er eine Pause. Er isst einen Salat und trinkt Wasser. Die Arbeit ist nicht leicht, aber sie macht ihm Spaß."], [
    ["Worum geht es in dem Text?", ["Um Samirs Arbeit im Café", "Um Samirs Familie", "Um Samirs Urlaub"], "Hauptgedanke", "Der Text beschreibt Samirs Arbeitstag im Café."],
    ["Wann beginnt Samir mit der Arbeit?", ["Um acht Uhr", "Um vier Uhr", "Um zwölf Uhr"], "Detailverständnis", "„Er beginnt um acht Uhr …“"],
    ["Was macht Samir zuerst?", ["Er macht Kaffee.", "Er bringt das Frühstück.", "Er isst einen Salat."], "Detailverständnis", "„Zuerst macht er Kaffee.“"],
    ["Wie findet Samir seine Arbeit?", ["Sie ist anstrengend, aber sie gefällt ihm.", "Sie ist leicht und langweilig.", "Sie gefällt ihm nicht."], "Schlussfolgerung", "„… nicht leicht, aber sie macht ihm Spaß.“"]], [
    ["Samir ist Kellner.", true, "„Er ist Kellner.“"],
    ["Samir arbeitet in einem Büro.", false, "Er arbeitet in einem Café."]],
    ["Samir arbeitet in ein Café.", "Samir arbeitet in einem Café.", "in + Dativ (wo?): in einem Café"],
    "Mittags hat er eine Pause",
    ["Dein Beruf", "Write 2–3 sentences about a job: who works there, and when does the work start?", ["und", "dann"], "Meine Mutter ist Lehrerin. Sie beginnt um sieben Uhr und arbeitet bis zwei Uhr. Zuerst unterrichtet sie, dann korrigiert sie Hefte."]);

  add("arbeit", "A2", 590, "Mein Praktikum", [
    "Lena macht seit drei Wochen ein Praktikum in einer Werbeagentur. Am Anfang war alles neu: Sie musste die Namen der Kollegen lernen und die Programme am Computer kennenlernen. Jetzt hilft sie schon bei kleinen Projekten. Gestern hat sie zum ersten Mal an einer Besprechung teilgenommen und eine Idee vorgestellt. Der Chef hat gesagt, dass die Idee gut ist. Lena ist stolz, aber auch müde, denn sie steht jeden Tag um sechs Uhr auf. Nach dem Praktikum möchte sie dort vielleicht eine Ausbildung machen."], [
    ["Worum geht es in dem Text?", ["Lena erzählt von ihrem Praktikum.", "Lena sucht eine neue Stelle.", "Lena beginnt ein Studium."], "Hauptgedanke", "Lena macht ein Praktikum und erzählt von ihren ersten Wochen."],
    ["Was hat Lena gestern gemacht?", ["Sie hat an einer Besprechung teilgenommen.", "Sie hat den Chef gewechselt.", "Sie hat ein Programm gekauft."], "Detailverständnis", "„Gestern hat sie … an einer Besprechung teilgenommen …“"],
    ["Was bedeutet „stolz“?", ["Man freut sich über etwas, das man geschafft hat.", "Man ist sehr müde.", "Man hat Angst vor etwas."], "Wortschatz im Kontext", "stolz sein = sich über die eigene Leistung freuen"],
    ["Was möchte Lena nach dem Praktikum vielleicht tun?", ["Eine Ausbildung in der Agentur beginnen", "In eine andere Stadt ziehen", "Eine eigene Agentur eröffnen"], "Schlussfolgerung", "„… möchte sie dort vielleicht eine Ausbildung machen.“"]], [
    ["Lena macht seit drei Wochen ein Praktikum.", true, "„Lena macht seit drei Wochen ein Praktikum …“"],
    ["Der Chef findet Lenas Idee schlecht.", false, "Er hat gesagt, dass die Idee gut ist."]],
    ["Gestern habe ich an einer Besprechung teilnehmen.", "Gestern habe ich an einer Besprechung teilgenommen.", "Perfekt: teilnehmen → teilgenommen"],
    "Lena hilft schon bei kleinen Projekten",
    ["Mein erster Arbeitstag", "Write 3–4 sentences about a first day at work (real or imagined): what did you do, how did you feel?", ["zuerst", "dann", "aber"], "Am ersten Arbeitstag habe ich zuerst die Kollegen kennengelernt. Dann habe ich den Computer eingerichtet. Ich war aufgeregt, aber alle waren sehr nett."]);

  add("arbeit", "B1", 830, "Homeoffice – Fluch oder Segen?", [
    "Seit einigen Jahren arbeiten viele Menschen zumindest an einzelnen Tagen von zu Hause. Der größte Vorteil ist die Zeit, die man spart, weil man nicht zur Arbeit fahren muss. Außerdem können viele Beschäftigte ihren Tag freier planen. Allerdings gibt es auch Probleme. Wer zu Hause arbeitet, trennt Beruf und Privatleben oft nicht mehr klar und kann abends schwerer abschalten. Viele vermissen außerdem den Kontakt zu den Kollegen. Deshalb bieten manche Firmen ein gemischtes Modell an: An zwei oder drei Tagen arbeitet man im Büro, an den anderen zu Hause. Viele Beschäftigte sagen, dass dieses Modell für sie am besten passt."], [
    ["Worum geht es in dem Text?", ["Um Vor- und Nachteile von Homeoffice", "Um die Suche nach einer neuen Stelle", "Um den Weg zur Arbeit"], "Hauptgedanke", "Der Text nennt Vorteile und Probleme der Arbeit von zu Hause."],
    ["Was ist laut Text ein Vorteil von Homeoffice?", ["Man spart Zeit, weil der Arbeitsweg wegfällt.", "Man verdient mehr Geld.", "Man hat mehr Kontakt zu den Kollegen."], "Detailverständnis", "„… die Zeit, die man spart, weil man nicht zur Arbeit fahren muss.“"],
    ["Was bedeutet „abschalten“ hier?", ["Sich entspannen und nicht mehr an die Arbeit denken", "Das Licht ausmachen", "Den Computer reparieren"], "Wortschatz im Kontext", "Gemeint ist: Man kann nach der Arbeit schlecht innerlich Abstand gewinnen."],
    ["Warum bieten manche Firmen ein gemischtes Modell an?", ["Weil es Vorteile von beidem verbindet", "Weil niemand zu Hause arbeiten will", "Weil die Büros zu klein sind"], "Schlussfolgerung", "Im gemischten Modell gibt es Zeit für Büro und Homeoffice; das löst Probleme beider Formen."]], [
    ["Im gemischten Modell arbeitet man auch im Büro.", true, "„An zwei oder drei Tagen arbeitet man im Büro …“"],
    ["Wer im Homeoffice arbeitet, trennt Beruf und Privatleben immer klar.", false, "Das gelingt oft nicht mehr klar."]],
    ["Weil ich zu Hause arbeite, ich spare viel Zeit.", "Weil ich zu Hause arbeite, spare ich viel Zeit.", "Nebensatz zuerst → danach Verb und dann Subjekt"],
    "Viele Beschäftigte vermissen den Kontakt zu den Kollegen",
    ["Homeoffice: ja oder nein?", "Give your opinion on working from home with two reasons (3–5 sentences).", ["einerseits", "andererseits", "deshalb"], "Einerseits finde ich Homeoffice praktisch, weil man keinen Arbeitsweg hat. Andererseits fehlt mir der Kontakt zu den Kollegen. Deshalb wäre ein gemischtes Modell für mich ideal."]);

  /* ============================================================ essen */
  add("essen", "A1", 345, "Auf dem Markt", [
    "Am Samstag gehe ich auf den Markt. Dort kaufe ich Obst und Gemüse. Die Äpfel kosten zwei Euro das Kilo. Ich nehme auch Tomaten und einen Salat. Der Verkäufer ist freundlich. Er fragt: „Sonst noch etwas?“ Ich sage: „Nein, danke.“ Dann bezahle ich und gehe nach Hause."], [
    ["Worum geht es in dem Text?", ["Um den Einkauf auf dem Markt", "Um ein Restaurant", "Um eine Reise"], "Hauptgedanke", "Die Person kauft auf dem Markt ein."],
    ["Wann geht die Person auf den Markt?", ["Am Samstag", "Am Sonntag", "Am Montag"], "Detailverständnis", "„Am Samstag gehe ich auf den Markt.“"],
    ["Was kostet zwei Euro das Kilo?", ["Die Äpfel", "Die Tomaten", "Der Salat"], "Detailverständnis", "„Die Äpfel kosten zwei Euro das Kilo.“"],
    ["Warum sagt die Person „Nein, danke“?", ["Sie braucht nichts mehr.", "Sie mag den Verkäufer nicht.", "Sie hat kein Geld."], "Schlussfolgerung", "Auf „Sonst noch etwas?“ antwortet man „Nein, danke“, wenn man fertig ist."]], [
    ["Die Äpfel kosten zwei Euro das Kilo.", true, "„Die Äpfel kosten zwei Euro das Kilo.“"],
    ["Der Verkäufer ist unfreundlich.", false, "Er ist freundlich."]],
    ["Ich kaufe ein Salat.", "Ich kaufe einen Salat.", "der Salat → Akkusativ: einen Salat"],
    "Am Samstag gehe ich auf den Markt",
    ["Dein Einkauf", "Write 2–3 sentences: what do you buy, and what does it cost?", ["und", "auch"], "Ich kaufe Brot und Käse. Das Brot kostet zwei Euro. Ich nehme auch Orangen."]);

  add("essen", "A2", 570, "Kochen für Gäste", [
    "Am Sonntag kommen Yasmins Eltern zum Essen. Yasmin möchte etwas Besonderes kochen, aber sie hat noch nie für vier Personen gekocht. Deshalb hat sie gestern ein Rezept im Internet gesucht und eine Einkaufsliste geschrieben. Im Supermarkt war es voll, und sie musste lange an der Kasse warten. Zu Hause hat sie dann gemerkt, dass sie die Zitronen vergessen hat. Zum Glück hat die Nachbarin ihr zwei Zitronen gegeben. Jetzt steht das Essen im Ofen, und Yasmin hofft, dass es den Eltern schmeckt."], [
    ["Worum geht es in dem Text?", ["Yasmin bereitet ein Essen für ihre Eltern vor.", "Yasmin geht in ein Restaurant.", "Yasmin lernt Kochen in einer Schule."], "Hauptgedanke", "Yasmin kocht am Sonntag für ihre Eltern."],
    ["Was hat Yasmin im Supermarkt vergessen?", ["Die Zitronen", "Das Rezept", "Die Einkaufsliste"], "Detailverständnis", "„… dass sie die Zitronen vergessen hat.“"],
    ["Was bedeutet „etwas Besonderes“?", ["Etwas, das nicht alltäglich ist", "Etwas, das sehr billig ist", "Etwas, das man schnell macht"], "Wortschatz im Kontext", "besonders = nicht wie sonst, außergewöhnlich"],
    ["Wie fühlt sich Yasmin am Ende wahrscheinlich?", ["Sie ist ein bisschen nervös.", "Sie ist sehr wütend.", "Sie ist völlig sicher."], "Schlussfolgerung", "Sie hat noch nie für vier Personen gekocht und „hofft“, dass es schmeckt."]], [
    ["Die Nachbarin hat Yasmin zwei Zitronen gegeben.", true, "„Zum Glück hat die Nachbarin ihr zwei Zitronen gegeben.“"],
    ["Yasmin hat schon oft für vier Personen gekocht.", false, "Sie hat „noch nie“ für vier Personen gekocht."]],
    ["Gestern bin ich im Supermarkt gegangen.", "Gestern bin ich in den Supermarkt gegangen.", "Wohin? → in + Akkusativ: in den Supermarkt"],
    "Yasmin hat eine Einkaufsliste geschrieben",
    ["Ein Essen für Gäste", "Write 3–4 sentences: who comes to your home, and what do you cook?", ["weil", "deshalb", "aber"], "Am Samstag kommen meine Freunde zum Essen. Ich koche Reis mit Hähnchen, weil alle das gern essen. Deshalb gehe ich heute einkaufen. Das Dessert ist aber noch eine Überraschung."]);

  add("essen", "B1", 810, "Lebensmittel retten", [
    "Jedes Jahr landen in Deutschland Millionen Tonnen Lebensmittel im Müll, obwohl viele davon noch gut sind. Supermärkte werfen zum Beispiel Obst weg, das nur kleine Flecken hat. Dagegen gibt es inzwischen mehrere Initiativen. Manche Läden verkaufen Brot vom Vortag günstiger, und über Apps kann man Essen abholen, das Restaurants am Abend übrig haben. Auch jeder Einzelne kann etwas tun: Wer vor dem Einkaufen plant, was er in der Woche kocht, kauft weniger ein, das später verdirbt. Experten sagen, dass Haushalte einen großen Teil der Abfälle verursachen. Trotzdem bleibt es schwierig, Gewohnheiten zu ändern."], [
    ["Worum geht es in dem Text?", ["Wie man weniger Lebensmittel wegwirft", "Wie man billiger einkauft", "Warum Obst teurer wird"], "Hauptgedanke", "Der Text beschreibt das Problem Lebensmittelverschwendung und mögliche Lösungen."],
    ["Was ermöglichen Apps nach dem Text?", ["Dass man übrig gebliebenes Essen von Restaurants abholt", "Dass man Rezepte bewertet", "Dass man Lebensmittel im Garten anbaut"], "Detailverständnis", "„… über Apps kann man Essen abholen, das Restaurants am Abend übrig haben.“"],
    ["Was bedeutet „verdirbt“?", ["Das Essen wird schlecht und kann nicht mehr gegessen werden.", "Das Essen wird teurer.", "Das Essen wird verschenkt."], "Wortschatz im Kontext", "verderben: Lebensmittel werden ungenießbar."],
    ["Welche Aussage passt zum Text?", ["Auch ohne große Projekte kann jeder weniger wegwerfen.", "Nur Supermärkte können das Problem lösen.", "Das Problem ist inzwischen gelöst."], "Schlussfolgerung", "Der Text nennt, was „jeder Einzelne“ tun kann, und sagt, dass Gewohnheiten schwer zu ändern sind."]], [
    ["Manche Läden verkaufen Brot vom Vortag günstiger.", true, "„Manche Läden verkaufen Brot vom Vortag günstiger …“"],
    ["Es ist leicht, Gewohnheiten zu ändern.", false, "„… bleibt es schwierig, Gewohnheiten zu ändern.“"]],
    ["Ich finde, dass man sollte Lebensmittel nicht wegwerfen.", "Ich finde, dass man Lebensmittel nicht wegwerfen sollte.", "Nebensatz mit dass: Das Verb steht am Ende"],
    "Manche Läden verkaufen Brot vom Vortag günstiger",
    ["Weniger wegwerfen", "Write what you or your family do to waste less food (3–5 sentences).", ["damit", "zum Beispiel", "außerdem"], "Bei uns wird nur gekocht, was wir wirklich essen. Zum Beispiel schreibe ich vor dem Einkaufen eine Liste, damit ich nichts doppelt kaufe. Außerdem frieren wir übrig gebliebenes Brot ein."]);

  /* ============================================================ reisen */
  add("reisen", "A1", 355, "Mit dem Zug nach Hamburg", [
    "Heute fahre ich mit dem Zug nach Hamburg. Der Zug fährt um neun Uhr ab. Ich bin schon um halb neun am Bahnhof. Ich kaufe eine Fahrkarte für zwanzig Euro. Der Zug steht auf Gleis vier. Die Fahrt dauert zwei Stunden. Ich lese ein Buch und höre Musik."], [
    ["Worum geht es in dem Text?", ["Um eine Zugfahrt nach Hamburg", "Um eine Busreise nach Berlin", "Um einen Flug nach Wien"], "Hauptgedanke", "Die Person fährt mit dem Zug nach Hamburg."],
    ["Wann fährt der Zug ab?", ["Um neun Uhr", "Um halb neun", "Um zehn Uhr"], "Detailverständnis", "„Der Zug fährt um neun Uhr ab.“ Um halb neun ist die Person am Bahnhof."],
    ["Auf welchem Gleis steht der Zug?", ["Auf Gleis vier", "Auf Gleis zwei", "Auf Gleis neun"], "Detailverständnis", "„Der Zug steht auf Gleis vier.“"],
    ["Wann kommt der Zug ungefähr in Hamburg an?", ["Gegen elf Uhr", "Gegen neun Uhr", "Gegen dreizehn Uhr"], "Schlussfolgerung", "Abfahrt um neun Uhr plus zwei Stunden Fahrt."]], [
    ["Die Fahrkarte kostet zwanzig Euro.", true, "„Ich kaufe eine Fahrkarte für zwanzig Euro.“"],
    ["Die Person fliegt nach Hamburg.", false, "Sie fährt mit dem Zug."]],
    ["Ich fahre mit die Bahn nach Hamburg.", "Ich fahre mit der Bahn nach Hamburg.", "mit + Dativ: mit der Bahn"],
    "Der Zug fährt um neun Uhr ab",
    ["Deine Reise", "Write 2–3 sentences: where do you travel, and how?", ["und", "dann"], "Am Freitag fahre ich mit dem Bus nach Aqaba. Die Fahrt dauert vier Stunden. Ich höre Musik und schlafe."]);

  add("reisen", "A2", 600, "Verspätung am Bahnhof", [
    "Karim wollte am Freitag seine Schwester in München besuchen. Am Bahnhof hat er aber erfahren, dass sein Zug 40 Minuten Verspätung hat. Durch eine Durchsage hat er gehört, dass wegen eines Problems an den Gleisen mehrere Züge später fahren. Karim hat deshalb seine Schwester angerufen und ihr Bescheid gesagt. Während er gewartet hat, hat er einen Kaffee getrunken und ein bisschen gelesen. Schließlich ist der Zug gekommen, und er hat einen Platz am Fenster gefunden. Die Schwester hat ihn in München am Bahnhof abgeholt."], [
    ["Worum geht es in dem Text?", ["Karims Zug hat Verspätung, aber er kommt trotzdem an.", "Karim verpasst seinen Zug.", "Karim fährt mit dem Auto nach München."], "Hauptgedanke", "Der Zug ist verspätet, Karim wartet, fährt und wird in München abgeholt."],
    ["Wie lange hat der Zug Verspätung?", ["40 Minuten", "14 Minuten", "Vier Stunden"], "Detailverständnis", "„… sein Zug 40 Minuten Verspätung hat.“"],
    ["Was bedeutet „Bescheid sagen“?", ["Jemanden informieren", "Jemanden fragen", "Jemanden einladen"], "Wortschatz im Kontext", "Karim informiert seine Schwester über die Verspätung."],
    ["Warum ruft Karim seine Schwester an?", ["Sie soll wissen, dass er später kommt.", "Er möchte ein Zimmer buchen.", "Er hat seine Fahrkarte verloren."], "Schlussfolgerung", "Wegen der Verspätung sagt er ihr Bescheid."]], [
    ["Karim hat am Bahnhof Kaffee getrunken.", true, "„Während er gewartet hat, hat er einen Kaffee getrunken …“"],
    ["Die Schwester wartet in Hamburg auf ihn.", false, "Sie holt ihn in München ab."]],
    ["Wegen das Problem fahren die Züge später.", "Wegen des Problems fahren die Züge später.", "wegen + Genitiv: des Problems"],
    "Er hat einen Platz am Fenster gefunden",
    ["Eine Reise mit Problemen", "Write 3–4 sentences about a trip where something went wrong.", ["weil", "deshalb", "dann"], "Letzten Sommer ist mein Bus zu spät gekommen. Deshalb habe ich eine Stunde gewartet. Dann habe ich ein Taxi genommen, weil ich nicht zu spät kommen wollte."]);

  add("reisen", "B1", 790, "Autofrei in der Innenstadt", [
    "In immer mehr Städten wird diskutiert, ob Autos aus dem Zentrum verschwinden sollten. Befürworter sagen, dass die Luft besser wird und dass Straßen sicherer für Fußgänger und Radfahrer werden. Außerdem entstehen Plätze, auf denen Menschen sich treffen können. Gegner dagegen befürchten, dass Geschäfte weniger Kunden haben, wenn man nicht mehr direkt vor der Tür parken kann. Auch ältere Menschen oder Kranke, die nicht weit gehen können, brauchen oft ein Auto. Viele Städte versuchen deshalb einen Kompromiss: Sie bauen Parkhäuser am Stadtrand und verbessern Busse und Bahnen, damit der Verzicht auf das Auto leichter fällt."], [
    ["Worum geht es in dem Text?", ["Um die Diskussion über autofreie Innenstädte", "Um die Geschichte des Autos", "Um die Preise für Parkplätze"], "Hauptgedanke", "Der Text stellt Argumente für und gegen autofreie Zentren vor."],
    ["Was befürchten die Gegner?", ["Dass Geschäfte weniger Kunden bekommen", "Dass die Luft schlechter wird", "Dass es mehr Busse gibt"], "Detailverständnis", "„Gegner … befürchten, dass Geschäfte weniger Kunden haben …“"],
    ["Was ist ein „Kompromiss“?", ["Eine Lösung, bei der beide Seiten etwas nachgeben", "Ein Streit zwischen zwei Gruppen", "Ein neues Gesetz"], "Wortschatz im Kontext", "Beide Seiten bekommen einen Teil von dem, was sie wollen."],
    ["Warum bauen Städte Parkhäuser am Stadtrand?", ["Damit man das Auto draußen abstellen und mit Bus oder Bahn weiterfahren kann", "Weil es im Zentrum zu viele Parkplätze gibt", "Weil dort keine Busse fahren"], "Schlussfolgerung", "Zusammen mit besseren Bussen und Bahnen soll der Verzicht auf das Auto im Zentrum leichter fallen."]], [
    ["Befürworter sagen, dass die Luft besser wird.", true, "„Befürworter sagen, dass die Luft besser wird …“"],
    ["Ältere Menschen brauchen nie ein Auto.", false, "Sie brauchen „oft ein Auto“."]],
    ["Wenn man nicht mehr parken kann, viele fahren mit dem Bus.", "Wenn man nicht mehr parken kann, fahren viele mit dem Bus.", "Nebensatz zuerst → danach Verb vor Subjekt"],
    "Viele Städte bauen Parkhäuser am Stadtrand",
    ["Autofreie Stadt?", "Would you like a car-free city centre? Give your opinion and a reason (3–5 sentences).", ["meiner Meinung nach", "weil", "dagegen"], "Meiner Meinung nach wäre ein autofreies Zentrum gut, weil die Luft sauberer wird. Dagegen brauchen manche Menschen ihr Auto, zum Beispiel für Transporte. Ein Kompromiss mit guten Bussen wäre sinnvoll."]);

  /* ============================================================ gesundheit */
  add("gesundheit", "A1", 360, "Beim Arzt", [
    "Ich habe Kopfschmerzen und Fieber. Heute gehe ich zum Arzt. Die Ärztin ist sehr nett. Sie fragt: „Seit wann haben Sie Fieber?“ Ich sage: „Seit gestern.“ Sie untersucht mich und gibt mir eine Tablette. Ich soll viel Tee trinken und im Bett bleiben. Am Freitag soll ich wiederkommen."], [
    ["Worum geht es in dem Text?", ["Um einen Besuch beim Arzt", "Um einen Einkauf", "Um eine Reise"], "Hauptgedanke", "Die Person ist krank und geht zur Ärztin."],
    ["Seit wann hat die Person Fieber?", ["Seit gestern", "Seit Freitag", "Seit einer Woche"], "Detailverständnis", "„Seit gestern.“"],
    ["Was gibt die Ärztin der Person?", ["Eine Tablette", "Eine Salbe", "Eine Brille"], "Detailverständnis", "„… und gibt mir eine Tablette.“"],
    ["Warum soll die Person im Bett bleiben?", ["Sie ist krank.", "Sie ist müde von der Arbeit.", "Sie hat Urlaub."], "Schlussfolgerung", "Kopfschmerzen und Fieber: Die Person ist krank."]], [
    ["Die Ärztin ist nett.", true, "„Die Ärztin ist sehr nett.“"],
    ["Die Person hat Zahnschmerzen.", false, "Sie hat Kopfschmerzen und Fieber."]],
    ["Ich gehe zu Arzt.", "Ich gehe zum Arzt.", "zu + dem = zum"],
    "Ich soll viel Tee trinken",
    ["Ich bin krank", "Write 2–3 sentences: what hurts, and what do you do?", ["und", "dann"], "Ich habe Halsschmerzen und Husten. Ich bleibe zu Hause und trinke Tee. Dann gehe ich zum Arzt."]);

  add("gesundheit", "A2", 580, "Mehr Bewegung im Alltag", [
    "Nadine sitzt den ganzen Tag im Büro und hat abends oft Rückenschmerzen. Ihre Ärztin hat ihr geraten, sich mehr zu bewegen. Deshalb fährt Nadine jetzt mit dem Fahrrad zur Arbeit und nimmt die Treppe statt des Aufzugs. In der Mittagspause geht sie zwanzig Minuten spazieren. Außerdem hat sie sich in einem Yogakurs angemeldet, der zweimal pro Woche stattfindet. Nach einem Monat fühlt sie sich schon besser: Der Rücken tut nicht mehr so weh, und sie schläft besser."], [
    ["Worum geht es in dem Text?", ["Nadine bewegt sich mehr, weil sie Rückenschmerzen hat.", "Nadine wechselt ihren Beruf.", "Nadine fährt in den Urlaub."], "Hauptgedanke", "Wegen der Rückenschmerzen bewegt sich Nadine im Alltag mehr."],
    ["Wie oft findet der Yogakurs statt?", ["Zweimal pro Woche", "Jeden Tag", "Einmal im Monat"], "Detailverständnis", "„… der zweimal pro Woche stattfindet.“"],
    ["Was bedeutet „sich anmelden“?", ["Sich für einen Kurs eintragen", "Einen Kurs verlassen", "Einen Kurs bezahlen"], "Wortschatz im Kontext", "Man trägt sich ein, damit man teilnehmen kann."],
    ["Was ist das Ergebnis nach einem Monat?", ["Nadine fühlt sich besser.", "Nadine hat keine Zeit mehr.", "Nadine wechselt die Ärztin."], "Schlussfolgerung", "„Nach einem Monat fühlt sie sich schon besser …“"]], [
    ["Nadine nimmt die Treppe statt des Aufzugs.", true, "„… nimmt die Treppe statt des Aufzugs.“"],
    ["Nadine fährt mit dem Auto zur Arbeit.", false, "Sie fährt mit dem Fahrrad."]],
    ["Ich habe mich für ein Yogakurs angemeldet.", "Ich habe mich für einen Yogakurs angemeldet.", "der Kurs → Akkusativ: einen Kurs"],
    "In der Mittagspause geht sie spazieren",
    ["Fit bleiben", "Write 3–4 sentences: how do you stay healthy?", ["deshalb", "weil", "manchmal"], "Ich spiele zweimal pro Woche Fußball, weil ich fit bleiben möchte. Manchmal gehe ich auch schwimmen. Deshalb fühle ich mich gesund."]);

  add("gesundheit", "B1", 820, "Schlaf und Gesundheit", [
    "Viele Menschen schlafen zu wenig, obwohl sie wissen, dass Schlaf wichtig für die Gesundheit ist. Das kann Folgen haben. Wer dauerhaft weniger als sechs Stunden pro Nacht schläft, kann sich schlechter konzentrieren und wird leichter krank. Ärzte empfehlen deshalb, jeden Tag zur gleichen Zeit ins Bett zu gehen und abends nicht mehr auf das Handy zu schauen, weil das blaue Licht den Schlaf stören kann. Auch kleine Änderungen helfen. Auch Koffein sollte man spätestens am frühen Nachmittag meiden. Wer trotz dieser Regeln nicht einschlafen kann, sollte mit seinem Arzt sprechen, denn manchmal steckt eine Krankheit dahinter."], [
    ["Worum geht es in dem Text?", ["Warum guter Schlaf wichtig ist und wie man ihn fördert", "Wie man ein Handy kauft", "Welche Krankheiten es gibt"], "Hauptgedanke", "Der Text erklärt die Bedeutung von Schlaf und gibt Tipps."],
    ["Was passiert bei dauerhaft zu wenig Schlaf?", ["Man kann sich schlechter konzentrieren.", "Man wird größer.", "Man braucht kein Koffein mehr."], "Detailverständnis", "„… kann sich schlechter konzentrieren und wird leichter krank.“"],
    ["Was bedeutet „meiden“?", ["Etwas nicht tun oder nicht benutzen", "Etwas oft tun", "Etwas kaufen"], "Wortschatz im Kontext", "Koffein meiden = kein Koffein trinken."],
    ["Warum soll man bei Schlafproblemen zum Arzt gehen?", ["Weil eine Krankheit die Ursache sein kann", "Weil Ärzte Handys verbieten", "Weil Schlaf teuer ist"], "Schlussfolgerung", "„… denn manchmal steckt eine Krankheit dahinter.“"]], [
    ["Ärzte empfehlen, jeden Tag zur gleichen Zeit ins Bett zu gehen.", true, "„… jeden Tag zur gleichen Zeit ins Bett zu gehen …“"],
    ["Koffein ist am späten Abend besonders gut für den Schlaf.", false, "Koffein sollte man spätestens am frühen Nachmittag meiden."]],
    ["Ich schlafe schlecht, weil ich trinke abends viel Kaffee.", "Ich schlafe schlecht, weil ich abends viel Kaffee trinke.", "weil-Satz: Das Verb steht am Ende"],
    "Man sollte abends nicht mehr auf das Handy schauen",
    ["Gesund schlafen", "Write 3–5 sentences about your sleep habits and one change you would like to make.", ["obwohl", "deshalb", "damit"], "Obwohl ich weiß, dass Schlaf wichtig ist, gehe ich oft zu spät ins Bett. Deshalb möchte ich abends das Handy früher weglegen. Damit ich besser einschlafe, trinke ich nachmittags keinen Kaffee mehr."]);

  /* ============================================================ uni */
  add("uni", "A1", 365, "Mein erster Tag an der Uni", [
    "Heute ist mein erster Tag an der Uni. Ich studiere Informatik. Der Kurs beginnt um zehn Uhr. Der Raum ist im zweiten Stock. Der Professor ist freundlich. Ich sitze neben Lara. Sie kommt aus Spanien. In der Pause essen wir zusammen in der Mensa."], [
    ["Worum geht es in dem Text?", ["Um den ersten Tag an der Uni", "Um einen Urlaub", "Um eine Wohnung"], "Hauptgedanke", "Die Person erzählt von ihrem ersten Uni-Tag."],
    ["Was studiert die Person?", ["Informatik", "Medizin", "Kunst"], "Detailverständnis", "„Ich studiere Informatik.“"],
    ["Wo ist der Raum?", ["Im zweiten Stock", "Im Keller", "Im ersten Stock"], "Detailverständnis", "„Der Raum ist im zweiten Stock.“"],
    ["Wer ist Lara wahrscheinlich?", ["Eine Studentin im Kurs", "Die Professorin", "Eine Lehrerin"], "Schlussfolgerung", "Die Person sitzt neben Lara im Kurs; sie isst mit ihr in der Pause."]], [
    ["Der Kurs beginnt um zehn Uhr.", true, "„Der Kurs beginnt um zehn Uhr.“"],
    ["Der Professor ist unfreundlich.", false, "Er ist freundlich."]],
    ["Ich studiere in Informatik.", "Ich studiere Informatik.", "studieren + Akkusativ, ohne Präposition"],
    "Der Kurs beginnt um zehn Uhr",
    ["Mein Studium", "Write 2–3 sentences about your studies (or your dream subject).", ["und", "aber"], "Ich studiere Maschinenbau. Der Kurs ist schwer, aber interessant. Meine Freunde und ich lernen oft zusammen."]);

  add("uni", "A2", 610, "Ein Semester im Ausland", [
    "Hassan hat sich für ein Auslandssemester in Deutschland beworben und eine Zusage bekommen. Jetzt muss er viel organisieren. Er braucht ein Visum, eine Wohnung und eine Krankenversicherung. In der Uni hat er einen Termin bei der Beraterin gemacht, die ihm erklärt hat, welche Dokumente er mitbringen soll. Außerdem lernt er jeden Tag eine Stunde Deutsch, weil er in den Vorlesungen alles verstehen möchte. Er freut sich auf die neue Stadt, aber er hat auch ein bisschen Angst, dass er seine Familie vermissen wird."], [
    ["Worum geht es in dem Text?", ["Hassan bereitet ein Semester in Deutschland vor.", "Hassan beendet sein Studium.", "Hassan sucht einen Job."], "Hauptgedanke", "Hassan organisiert sein Auslandssemester."],
    ["Was braucht Hassan unter anderem?", ["Ein Visum", "Einen Führerschein", "Ein Auto"], "Detailverständnis", "„Er braucht ein Visum, eine Wohnung und eine Krankenversicherung.“"],
    ["Was ist eine „Zusage“?", ["Eine positive Antwort auf eine Bewerbung", "Eine negative Antwort", "Ein Formular"], "Wortschatz im Kontext", "Zusage ↔ Absage"],
    ["Wie fühlt sich Hassan?", ["Er freut sich, aber er ist auch etwas besorgt.", "Er ist nur traurig.", "Er ist völlig gleichgültig."], "Schlussfolgerung", "„Er freut sich … aber er hat auch ein bisschen Angst …“"]], [
    ["Hassan lernt jeden Tag eine Stunde Deutsch.", true, "„… lernt er jeden Tag eine Stunde Deutsch …“"],
    ["Hassan hat eine Absage bekommen.", false, "Er hat eine Zusage bekommen."]],
    ["Er freut sich auf der neuen Stadt.", "Er freut sich auf die neue Stadt.", "sich freuen auf + Akkusativ: auf die neue Stadt"],
    "Er braucht ein Visum und eine Wohnung",
    ["Mein Auslandssemester", "Where would you like to study abroad? Give two reasons (3–4 sentences).", ["weil", "außerdem", "deshalb"], "Ich würde gern in Wien studieren, weil die Stadt schön ist. Außerdem möchte ich mein Deutsch verbessern. Deshalb lerne ich jeden Tag."]);

  add("uni", "B1", 850, "Prüfungsangst", [
    "Vor wichtigen Prüfungen sind viele Studierende nervös, und das ist völlig normal. Ein bisschen Aufregung kann sogar helfen, weil sie die Konzentration erhöht. Problematisch wird es, wenn die Angst so stark ist, dass man nicht mehr klar denken kann. Beratungsstellen an Universitäten empfehlen, den Stoff rechtzeitig in kleine Portionen zu teilen und regelmäßig zu wiederholen, anstatt alles in der letzten Nacht zu lernen. Außerdem hilft es, Prüfungssituationen mit Freunden zu üben. Wer trotzdem sehr unter der Angst leidet, kann dort kostenlos Hilfe bekommen."], [
    ["Worum geht es in dem Text?", ["Wie man mit Prüfungsangst umgehen kann", "Wie man einen Studienplatz findet", "Warum Prüfungen abgeschafft werden"], "Hauptgedanke", "Der Text erklärt, was gegen Prüfungsangst hilft."],
    ["Wann wird Angst problematisch?", ["Wenn man nicht mehr klar denken kann", "Wenn man vor der Prüfung etwas isst", "Wenn man mit Freunden übt"], "Detailverständnis", "„Problematisch wird es, wenn … man nicht mehr klar denken kann.“"],
    ["Was bedeutet „den Stoff in kleine Portionen teilen“?", ["Den Lernstoff in kleine Abschnitte aufteilen", "Das Essen portionieren", "Weniger lernen"], "Wortschatz im Kontext", "Der Lernstoff wird in kleine Lernabschnitte geteilt."],
    ["Was ist laut Text besser als das Lernen in der letzten Nacht?", ["Regelmäßig in kleinen Portionen zu lernen", "Gar nicht zu lernen", "Nur mit Freunden zu essen"], "Schlussfolgerung", "„… regelmäßig zu wiederholen, anstatt alles in der letzten Nacht zu lernen.“"]], [
    ["Ein bisschen Aufregung kann die Konzentration erhöhen.", true, "„Ein bisschen Aufregung kann sogar helfen, weil sie die Konzentration erhöht.“"],
    ["Beratungsstellen verlangen viel Geld.", false, "Man kann dort kostenlos Hilfe bekommen."]],
    ["Anstatt alles in der letzten Nacht lernen, wiederholt sie den Stoff regelmäßig.", "Anstatt alles in der letzten Nacht zu lernen, wiederholt sie den Stoff regelmäßig.", "anstatt … zu + Infinitiv: zu lernen"],
    "Beratungsstellen helfen den Studierenden kostenlos",
    ["Tipps gegen Stress", "Give a friend two tips for the week before an exam (3–5 sentences).", ["damit", "anstatt", "außerdem"], "Ich würde dir raten, den Stoff früh zu teilen, damit du nicht alles auf einmal lernen musst. Anstatt nachts zu lernen, solltest du genug schlafen. Außerdem kannst du mit Freunden üben."]);

  /* ============================================================ freizeit */
  add("freizeit", "A1", 350, "Am Wochenende", [
    "Am Wochenende habe ich frei. Am Samstag spiele ich mit Freunden Fußball im Park. Am Abend sehen wir einen Film. Am Sonntag schlafe ich lange. Dann frühstücke ich mit meiner Familie. Am Nachmittag gehe ich schwimmen. Das Wochenende ist immer schön."], [
    ["Worum geht es in dem Text?", ["Um das Wochenende", "Um die Arbeit", "Um eine Prüfung"], "Hauptgedanke", "Die Person erzählt, was sie am Wochenende macht."],
    ["Was macht die Person am Samstag im Park?", ["Sie spielt Fußball.", "Sie geht schwimmen.", "Sie schläft."], "Detailverständnis", "„Am Samstag spiele ich mit Freunden Fußball im Park.“"],
    ["Wann schläft die Person lange?", ["Am Sonntag", "Am Samstag", "Am Freitag"], "Detailverständnis", "„Am Sonntag schlafe ich lange.“"],
    ["Warum kann die Person am Sonntag lange schlafen?", ["Weil sie frei hat.", "Weil sie krank ist.", "Weil sie arbeitet."], "Schlussfolgerung", "„Am Wochenende habe ich frei.“"]], [
    ["Am Abend sehen die Freunde einen Film.", true, "„Am Abend sehen wir einen Film.“"],
    ["Die Person geht am Samstag schwimmen.", false, "Sie geht am Sonntag Nachmittag schwimmen."]],
    ["Am Samstag ich spiele Fußball.", "Am Samstag spiele ich Fußball.", "Das Verb steht auf Position 2"],
    "Am Sonntag schlafe ich lange",
    ["Dein Wochenende", "Write 2–3 sentences: what do you do at the weekend?", ["und", "dann"], "Am Samstag besuche ich meine Oma. Dann koche ich mit meiner Schwester. Am Sonntag lese ich ein Buch."]);

  add("freizeit", "A2", 590, "Ein Abend im Kino", [
    "Mia und ihre Freundin Jana wollten am Freitag ins Kino gehen. Weil der neue Film sehr beliebt ist, haben sie die Karten schon am Mittwoch online gekauft. Vor dem Kino haben sie sich getroffen und noch schnell etwas gegessen. Der Film hat zweieinhalb Stunden gedauert, aber er war so spannend, dass ihnen die Zeit kurz vorkam. Nach dem Film haben sie lange über das Ende gesprochen. Mia fand es traurig, Jana dagegen fand es richtig gut. Sie wollen bald zusammen einen zweiten Film von dem Regisseur ansehen."], [
    ["Worum geht es in dem Text?", ["Mia und Jana gehen zusammen ins Kino.", "Mia sucht einen Job beim Kino.", "Jana kauft ein neues Handy."], "Hauptgedanke", "Zwei Freundinnen erzählen von einem Kinoabend."],
    ["Wann haben sie die Karten gekauft?", ["Am Mittwoch", "Am Freitag", "Am Sonntag"], "Detailverständnis", "„… haben sie die Karten schon am Mittwoch online gekauft.“"],
    ["Was bedeutet „spannend“?", ["Man will unbedingt wissen, wie es weitergeht.", "Man schläft beim Film ein.", "Der Film ist zu laut."], "Wortschatz im Kontext", "spannend = interessant, voller Spannung"],
    ["Wie finden Mia und Jana das Ende des Films?", ["Sie sind unterschiedlicher Meinung.", "Beide finden es traurig.", "Beide finden es schlecht."], "Schlussfolgerung", "Mia findet es traurig, Jana „dagegen“ richtig gut."]], [
    ["Der Film hat zweieinhalb Stunden gedauert.", true, "„Der Film hat zweieinhalb Stunden gedauert …“"],
    ["Die beiden haben die Karten erst im Kino gekauft.", false, "Sie haben die Karten schon am Mittwoch online gekauft."]],
    ["Wir haben uns vor das Kino getroffen.", "Wir haben uns vor dem Kino getroffen.", "Wo? → Dativ: vor dem Kino"],
    "Nach dem Film haben sie lange gesprochen",
    ["Mein letzter Film", "Write 3–4 sentences about a film you saw: with whom, and what did you think?", ["weil", "aber", "dann"], "Letzte Woche habe ich mit meinem Bruder einen Film gesehen. Er war lustig, aber ein bisschen zu lang. Dann sind wir noch etwas essen gegangen."]);

  add("freizeit", "B1", 800, "Zu viel Bildschirmzeit?", [
    "Smartphones, Streamingdienste und soziale Netzwerke bestimmen heute einen großen Teil unserer Freizeit. Viele Jugendliche verbringen mehrere Stunden täglich vor dem Bildschirm. Kritiker warnen, dass das zulasten von Schlaf, Bewegung und persönlichen Kontakten geht. Allerdings lernen junge Menschen online auch viel, zum Beispiel Sprachen oder Musikinstrumente. Wichtig ist deshalb nicht allein, wie lange man den Bildschirm nutzt, sondern wofür. Familien vereinbaren häufig feste Regeln, etwa dass beim Essen keine Handys auf dem Tisch liegen. So bleibt Zeit für Gespräche, und trotzdem muss niemand auf digitale Angebote verzichten."], [
    ["Worum geht es in dem Text?", ["Um Chancen und Risiken der Bildschirmnutzung", "Um den Kauf eines Smartphones", "Um die Geschichte des Fernsehens"], "Hauptgedanke", "Der Text wägt Nachteile und Vorteile digitaler Medien ab."],
    ["Wovor warnen Kritiker?", ["Dass Schlaf, Bewegung und Kontakte zu kurz kommen", "Dass Handys zu teuer sind", "Dass es zu wenige Apps gibt"], "Detailverständnis", "„… das zulasten von Schlaf, Bewegung und persönlichen Kontakten geht.“"],
    ["Was bedeutet „auf etwas verzichten“?", ["Etwas nicht mehr benutzen oder haben", "Etwas kaufen", "Etwas reparieren"], "Wortschatz im Kontext", "verzichten = etwas freiwillig nicht tun oder nicht haben"],
    ["Was ist laut Text wichtiger als die Dauer allein?", ["Wofür man den Bildschirm nutzt", "Welche Marke das Handy hat", "Wie groß der Bildschirm ist"], "Schlussfolgerung", "„Wichtig ist … nicht allein, wie lange …, sondern wofür.“"]], [
    ["Viele Familien vereinbaren feste Regeln.", true, "„Familien vereinbaren häufig feste Regeln …“"],
    ["Im Internet kann man nichts lernen.", false, "Junge Menschen lernen online auch viel."]],
    ["Das Handy, das ich habe gestern gekauft, ist schon kaputt.", "Das Handy, das ich gestern gekauft habe, ist schon kaputt.", "Relativsatz: Das Verb steht am Ende"],
    "Familien vereinbaren häufig feste Regeln",
    ["Handyregeln", "What phone rules would you set for a family? Give a reason (3–5 sentences).", ["damit", "zum Beispiel", "trotzdem"], "In meiner Familie sollte es feste Regeln geben, zum Beispiel keine Handys beim Essen. Damit alle miteinander sprechen, bleibt das Handy in der Tasche. Trotzdem darf jeder abends eine Stunde online sein."]);
})();
