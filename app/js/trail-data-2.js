/* Lesan – "Themenpfad" (mixed trail) content, part 2 (original content). Load AFTER js/trail-data.js and BEFORE js/trail.js.
   1. a second text for every theme and level A1–B1 (ids "<theme>-<level>-2"), so a repeated trail is a new text;
   2. a text for every theme at B2 (ids "<theme>-B2").
   Same fields as trail-data.js: add(theme, level, lexile, title, paragraphs, reading [[question, [right, wrong, wrong], skill, why]],
   listening [[statement, true?, why]], fix [flawed, corrected, hint], order "sentence without final punctuation", write [title, task, [connectors], sample]) */
(function () {
  "use strict";
  const D = window.LT_TRAIL; if (!D) return;
  const add = (th, lv, lex, title, paras, rq, lq, fix, order, wr, id) => { const x = id || th + "-" + lv; if (!D.texts.some((t) => t.id === x)) D.texts.push({ id: x, theme: th, lv, lex, title, paras, rq, lq, fix, order, wr }); };
  const two = (th, lv, ...a) => add(th, lv, ...a, th + "-" + lv + "-2");

  /* ============================================================ A1 – second texts */
  two("wohnen", "A1", 345, "Bei Familie Haddad", [
    "Familie Haddad wohnt in einem Haus in Wien. Das Haus hat einen kleinen Garten. Im Garten stehen ein Tisch und vier Stühle. Die Kinder spielen oft draußen. Am Abend essen alle auf der Terrasse. Das gefällt der Familie sehr."], [
    ["Worum geht es in dem Text?", ["Um das Haus der Familie Haddad", "Um eine Reise nach Wien", "Um die Arbeit der Eltern"], "Hauptgedanke", "Der Text beschreibt Haus und Garten der Familie."],
    ["Wo wohnt die Familie?", ["In Wien", "In Köln", "In Berlin"], "Detailverständnis", "„Familie Haddad wohnt in einem Haus in Wien.“"],
    ["Was steht im Garten?", ["Ein Tisch und vier Stühle", "Ein Sofa", "Ein Auto"], "Detailverständnis", "„Im Garten stehen ein Tisch und vier Stühle.“"],
    ["Was ist richtig?", ["Die Familie isst abends auf der Terrasse.", "Die Kinder sind immer im Haus.", "Das Haus hat keinen Garten."], "Detailverständnis", "„Am Abend essen alle auf der Terrasse.“"]], [
    ["Das Haus hat einen Garten.", true, "„Das Haus hat einen kleinen Garten.“"],
    ["Die Familie wohnt in Berlin.", false, "Sie wohnt in Wien."]],
    ["Die Kinder spielt oft draußen.", "Die Kinder spielen oft draußen.", "die Kinder = sie (Plural) → spielen"],
    "Am Abend essen alle auf der Terrasse",
    ["Dein Haus", "Write 2–3 sentences about a house or a garden you like.", ["und", "oder"], "Ich mag Häuser mit einem Garten. Im Garten stehen Blumen und ein Baum. Ich sitze gern draußen."]);

  two("arbeit", "A1", 350, "Im Büro", [
    "Karim arbeitet in einem Büro. Er beginnt um neun Uhr. Am Computer schreibt er E-Mails. Um zwölf Uhr isst er mit Kollegen in der Kantine. Am Nachmittag hat er eine Besprechung. Um 17 Uhr geht er nach Hause."], [
    ["Worum geht es in dem Text?", ["Um Karims Arbeitstag", "Um Karims Urlaub", "Um Karims Wohnung"], "Hauptgedanke", "Der Text beschreibt Karims Tag im Büro."],
    ["Wann beginnt Karim?", ["Um neun Uhr", "Um zwölf Uhr", "Um 17 Uhr"], "Detailverständnis", "„Er beginnt um neun Uhr.“"],
    ["Was macht Karim am Computer?", ["Er schreibt E-Mails.", "Er spielt.", "Er kocht."], "Detailverständnis", "„Am Computer schreibt er E-Mails.“"],
    ["Wo isst Karim zu Mittag?", ["In der Kantine", "Zu Hause", "Im Restaurant"], "Detailverständnis", "„… isst er mit Kollegen in der Kantine.“"]], [
    ["Karim arbeitet in einem Büro.", true, "„Karim arbeitet in einem Büro.“"],
    ["Karim geht um zwölf Uhr nach Hause.", false, "Er geht um 17 Uhr nach Hause."]],
    ["Karim beginnen um neun Uhr.", "Karim beginnt um neun Uhr.", "er → beginnt"],
    "Um zwölf Uhr isst er in der Kantine",
    ["Dein Arbeitstag", "Write 2–3 sentences about your day (work or school).", ["um … Uhr", "dann"], "Ich stehe um sieben Uhr auf. Um acht Uhr beginnt der Kurs. Am Nachmittag lerne ich Deutsch."]);

  two("essen", "A1", 340, "Frühstück in der Familie", [
    "Zum Frühstück esse ich ein Brötchen mit Käse. Dazu trinke ich einen Tee mit Milch. Mein Bruder isst lieber Müsli. Meine Mutter trinkt nur Kaffee. Am Sonntag frühstücken wir alle zusammen. Dann gibt es auch Eier. Das schmeckt allen gut."], [
    ["Worum geht es in dem Text?", ["Um das Frühstück in der Familie", "Um das Abendessen", "Um einen Supermarkt"], "Hauptgedanke", "Der Sprecher beschreibt, was die Familie zum Frühstück isst."],
    ["Was trinkt die Mutter?", ["Kaffee", "Tee", "Milch"], "Detailverständnis", "„Meine Mutter trinkt nur Kaffee.“"],
    ["Was isst der Bruder?", ["Müsli", "Käse", "Eier"], "Detailverständnis", "„Mein Bruder isst lieber Müsli.“"],
    ["Wann frühstücken alle zusammen?", ["Am Sonntag", "Am Montag", "Jeden Tag"], "Detailverständnis", "„Am Sonntag frühstücken wir alle zusammen.“"]], [
    ["Der Sprecher trinkt Tee mit Milch.", true, "„Dazu trinke ich einen Tee mit Milch.“"],
    ["Die Mutter isst Müsli.", false, "Sie trinkt nur Kaffee."]],
    ["Mein Bruder esse lieber Müsli.", "Mein Bruder isst lieber Müsli.", "er → isst (e → i)"],
    "Am Sonntag frühstücken wir alle zusammen",
    ["Dein Frühstück", "Write 2–3 sentences about your breakfast.", ["und", "gern"], "Zum Frühstück esse ich Brot mit Käse. Ich trinke gern Tee. Am Wochenende esse ich auch Eier."]);

  two("reisen", "A1", 350, "Am Bahnhof", [
    "Lena steht am Bahnhof. Sie fährt nach Hamburg. Der Zug fährt um 10:15 Uhr ab. Die Fahrkarte kostet 25 Euro. Lena kauft eine Zeitung und einen Tee. Dann steigt sie in den Zug und sucht einen Platz am Fenster."], [
    ["Worum geht es in dem Text?", ["Um Lenas Zugfahrt nach Hamburg", "Um einen Flug nach Berlin", "Um ein Hotel"], "Hauptgedanke", "Lena wartet am Bahnhof und fährt mit dem Zug."],
    ["Wann fährt der Zug?", ["Um 10:15 Uhr", "Um 11:15 Uhr", "Um 10:50 Uhr"], "Detailverständnis", "„Der Zug fährt um 10:15 Uhr ab.“"],
    ["Was kostet die Fahrkarte?", ["25 Euro", "15 Euro", "52 Euro"], "Detailverständnis", "„Die Fahrkarte kostet 25 Euro.“"],
    ["Wo sucht Lena einen Platz?", ["Am Fenster", "An der Tür", "Im Gang"], "Detailverständnis", "„… sucht einen Platz am Fenster.“"]], [
    ["Lena fährt nach Hamburg.", true, "„Sie fährt nach Hamburg.“"],
    ["Lena fliegt nach Hamburg.", false, "Sie fährt mit dem Zug."]],
    ["Lena steigt in den Zug und suche einen Platz.", "Lena steigt in den Zug und sucht einen Platz.", "Lena = sie → sucht"],
    "Lena kauft eine Zeitung und einen Tee",
    ["Deine Reise", "Write 2–3 sentences about a trip you made or want to make.", ["mit dem", "nach"], "Ich fahre im Sommer nach Aqaba. Ich fahre mit dem Bus. Die Fahrt dauert vier Stunden."]);

  two("gesundheit", "A1", 345, "Sami ist krank", [
    "Sami ist krank. Er hat Kopfschmerzen und Fieber. Er geht zum Arzt. Der Arzt sagt: „Du musst im Bett bleiben und viel Tee trinken.“ Sami bekommt auch Tabletten. Die Apotheke ist neben der Praxis. Nach drei Tagen geht es ihm besser."], [
    ["Worum geht es in dem Text?", ["Um Samis Krankheit", "Um Samis Schule", "Um Samis Urlaub"], "Hauptgedanke", "Sami ist krank und geht zum Arzt."],
    ["Was hat Sami?", ["Kopfschmerzen und Fieber", "Husten", "Bauchschmerzen"], "Detailverständnis", "„Er hat Kopfschmerzen und Fieber.“"],
    ["Was soll Sami trinken?", ["Viel Tee", "Viel Cola", "Viel Kaffee"], "Detailverständnis", "„… viel Tee trinken.“"],
    ["Wie geht es Sami nach drei Tagen?", ["Besser", "Schlechter", "Gleich"], "Detailverständnis", "„Nach drei Tagen geht es ihm besser.“"]], [
    ["Sami geht zum Arzt.", true, "„Er geht zum Arzt.“"],
    ["Sami hat Hunger.", false, "Er hat Kopfschmerzen und Fieber."]],
    ["Sami haben Fieber.", "Sami hat Fieber.", "er → hat"],
    "Sami bekommt auch Tabletten vom Arzt",
    ["Wenn du krank bist", "Write 2–3 sentences: What do you do when you are ill?", ["dann", "ich"], "Wenn ich krank bin, bleibe ich im Bett. Ich trinke viel Tee. Dann gehe ich zum Arzt."]);

  two("uni", "A1", 345, "In der Bibliothek", [
    "Mona geht in die Bibliothek. Dort kann sie in Ruhe lernen. Sie braucht ein Buch über Geschichte. Eine Mitarbeiterin zeigt ihr das Regal. Mona leiht das Buch für vier Wochen aus. Danach trinkt sie einen Kaffee in der Cafeteria."], [
    ["Worum geht es in dem Text?", ["Um Monas Besuch in der Bibliothek", "Um Monas Urlaub", "Um Monas Familie"], "Hauptgedanke", "Mona leiht in der Bibliothek ein Buch aus."],
    ["Was braucht Mona?", ["Ein Buch über Geschichte", "Einen Computer", "Einen Kaffee"], "Detailverständnis", "„Sie braucht ein Buch über Geschichte.“"],
    ["Wie lange kann Mona das Buch ausleihen?", ["Vier Wochen", "Zwei Wochen", "Einen Tag"], "Detailverständnis", "„… für vier Wochen aus.“"],
    ["Wo trinkt Mona Kaffee?", ["In der Cafeteria", "Zu Hause", "Im Park"], "Detailverständnis", "„… einen Kaffee in der Cafeteria.“"]], [
    ["Mona leiht ein Buch aus.", true, "„Mona leiht das Buch für vier Wochen aus.“"],
    ["Mona kauft das Buch.", false, "Sie leiht es aus."]],
    ["Mona geht in die Bibliothek und lernen dort.", "Mona geht in die Bibliothek und lernt dort.", "Mona = sie → lernt"],
    "Mona leiht das Buch für vier Wochen aus",
    ["Wo du lernst", "Write 2–3 sentences: Where do you study? Why?", ["weil", "gern"], "Ich lerne gern zu Hause. Dort ist es ruhig. Manchmal gehe ich in die Bibliothek."]);

  two("freizeit", "A1", 345, "Mein Hobby: Fotografieren", [
    "Ich fotografiere gern. Am Wochenende gehe ich in den Park und mache Fotos von Blumen und Vögeln. Meine Kamera ist nicht neu, aber sie ist gut. Zu Hause sehe ich die Bilder am Computer an. Die besten schicke ich meiner Oma."], [
    ["Worum geht es in dem Text?", ["Um das Hobby Fotografieren", "Um eine Reise", "Um eine Arbeit"], "Hauptgedanke", "Der Sprecher erzählt von seinem Hobby."],
    ["Wohin geht die Person am Wochenende?", ["In den Park", "Ins Kino", "In die Schule"], "Detailverständnis", "„Am Wochenende gehe ich in den Park …“"],
    ["Wie ist die Kamera?", ["Nicht neu, aber gut", "Sehr teuer", "Kaputt"], "Detailverständnis", "„Meine Kamera ist nicht neu, aber sie ist gut.“"],
    ["Wem schickt die Person die besten Bilder?", ["Der Oma", "Dem Bruder", "Dem Lehrer"], "Detailverständnis", "„Die besten schicke ich meiner Oma.“"]], [
    ["Die Person fotografiert gern.", true, "„Ich fotografiere gern.“"],
    ["Die Kamera ist neu.", false, "Sie ist nicht neu."]],
    ["Am Wochenende ich gehe in den Park.", "Am Wochenende gehe ich in den Park.", "Position 2: Das Verb steht vor dem Subjekt"],
    "Zu Hause sehe ich die Bilder am Computer an",
    ["Dein Hobby", "Write 2–3 sentences about your hobby.", ["gern", "am Wochenende"], "Mein Hobby ist Fußball. Am Wochenende spiele ich mit meinen Freunden. Das macht mir Spaß."]);

  /* ============================================================ A2 – second texts */
  two("wohnen", "A2", 590, "Umzug am Samstag", [
    "Am Samstag zieht Hanna in eine neue Wohnung. Ihr Bruder und zwei Freunde helfen ihr beim Umzug. Zuerst tragen sie die Kartons ins Auto, dann die Möbel. Die Treppe ist eng, deshalb dauert das Tragen sehr lange. Das Sofa ist so schwer, dass sie es zu dritt tragen müssen. In der neuen Wohnung brauchen sie noch zwei Stunden, um alles aufzustellen. Am Abend bestellen sie Pizza und sind sehr müde, aber glücklich. Hanna bedankt sich bei allen."], [
    ["Worum geht es in dem Text?", ["Hanna zieht um und bekommt Hilfe.", "Hanna kauft neue Möbel.", "Hanna sucht eine Wohnung."], "Hauptgedanke", "Hanna zieht um, und Bruder und Freunde helfen."],
    ["Wer hilft Hanna?", ["Ihr Bruder und zwei Freunde", "Ihre Eltern", "Eine Umzugsfirma"], "Detailverständnis", "„Ihr Bruder und zwei Freunde helfen ihr beim Umzug.“"],
    ["Warum tragen sie das Sofa zu dritt?", ["Es ist sehr schwer.", "Es ist sehr teuer.", "Es ist neu."], "Detailverständnis", "„Das Sofa ist so schwer, dass sie es zu dritt tragen müssen.“"],
    ["Wie fühlen sich alle am Ende?", ["Müde, aber glücklich", "Wütend und traurig", "Gelangweilt"], "Schlussfolgerung", "„… sind sehr müde, aber glücklich.“"]], [
    ["Hanna zieht am Samstag um.", true, "„Am Samstag zieht Hanna in eine neue Wohnung.“"],
    ["Nach dem Umzug bestellen sie Sushi.", false, "Sie bestellen Pizza."]],
    ["Am Samstag ziehen Hanna in eine neue Wohnung.", "Am Samstag zieht Hanna in eine neue Wohnung.", "Hanna = sie (Singular) → zieht"],
    "Am Abend bestellen sie Pizza",
    ["Ein Umzug", "Describe a moving day or a day when friends helped you (3–4 sentences).", ["zuerst", "dann", "am Ende"], "Letztes Jahr bin ich umgezogen. Zuerst haben meine Freunde die Kartons getragen, dann haben wir die Möbel aufgebaut. Am Ende waren wir müde, aber glücklich."]);

  two("arbeit", "A2", 600, "Ein Vorstellungsgespräch", [
    "Nora hat sich bei einer Buchhandlung beworben. Heute hat sie ein Vorstellungsgespräch. Sie ist früh aufgestanden und hat eine schöne Bluse angezogen. Sie hat sich gut vorbereitet und die Firma im Internet gelesen. Sie ist trotzdem ein bisschen nervös. Der Chef, Herr Maier, stellt ihr viele Fragen. Wo hat sie früher gearbeitet? Warum möchte sie bei ihm arbeiten? Nora antwortet ruhig und freundlich. Am Ende sagt Herr Maier, dass sie nächsten Montag anfangen kann. Nora freut sich sehr."], [
    ["Worum geht es in dem Text?", ["Nora hat ein Vorstellungsgespräch und bekommt die Stelle.", "Nora kauft ein Buch.", "Nora arbeitet schon lange dort."], "Hauptgedanke", "Nora wird gefragt und bekommt am Ende die Stelle."],
    ["Was fragt der Chef?", ["Wo sie früher gearbeitet hat", "Wie alt sie ist", "Wie viel sie verdienen möchte"], "Detailverständnis", "„Wo hat sie früher gearbeitet?“"],
    ["Wie antwortet Nora?", ["Ruhig und freundlich", "Nervös und laut", "Gar nicht"], "Detailverständnis", "„Nora antwortet ruhig und freundlich.“"],
    ["Wie war das Gespräch insgesamt?", ["Erfolgreich", "Schlecht", "Sehr kurz"], "Schlussfolgerung", "Sie kann anfangen und freut sich sehr."]], [
    ["Nora hat sich bei einer Buchhandlung beworben.", true, "„Nora hat sich bei einer Buchhandlung beworben.“"],
    ["Nora fängt schon morgen an.", false, "Sie kann nächsten Montag anfangen."]],
    ["Sie hat früh aufgestanden.", "Sie ist früh aufgestanden.", "aufstehen bildet das Perfekt mit sein"],
    "Der Chef stellt ihr viele Fragen",
    ["Ein Vorstellungsgespräch", "Write what you would say about yourself in an interview (3–4 sentences).", ["ich habe", "weil", "gern"], "Ich habe zwei Jahre in einem Café gearbeitet. Ich arbeite gern mit Menschen, weil das Spaß macht. Ich bin pünktlich und freundlich."]);

  two("essen", "A2", 600, "Ein Rezept aus Jordanien", [
    "Dana möchte für ihre deutschen Freunde Mansaf kochen. Das ist ein typisches Gericht aus Jordanien mit Reis, Fleisch und einer Joghurtsauce. Sie hat alle Zutaten auf dem Markt gekauft, nur den besonderen Joghurt musste sie im Internet bestellen. Das Kochen dauert fast drei Stunden. Als die Gäste kommen, riecht die ganze Wohnung gut. Den Freunden schmeckt das Essen so gut, dass alle um das Rezept bitten. Dana ist sehr stolz. Es war ein schöner Abend."], [
    ["Worum geht es in dem Text?", ["Dana kocht ein jordanisches Gericht für Freunde.", "Dana geht in ein Restaurant.", "Dana lernt kochen."], "Hauptgedanke", "Dana kocht Mansaf für ihre Freunde."],
    ["Was musste Dana im Internet bestellen?", ["Den besonderen Joghurt", "Das Fleisch", "Den Reis"], "Detailverständnis", "„… nur den besonderen Joghurt musste sie im Internet bestellen.“"],
    ["Wie lange dauert das Kochen?", ["Fast drei Stunden", "Eine halbe Stunde", "Einen Tag"], "Detailverständnis", "„Das Kochen dauert fast drei Stunden.“"],
    ["Woran sieht man, dass das Essen gut ist?", ["Alle bitten um das Rezept.", "Die Gäste gehen früh.", "Niemand isst etwas."], "Schlussfolgerung", "„… dass alle um das Rezept bitten.“"]], [
    ["Mansaf kommt aus Jordanien.", true, "„… ein typisches Gericht aus Jordanien …“"],
    ["Dana kauft alles im Internet.", false, "Fast alles kauft sie auf dem Markt."]],
    ["Sie hat alle Zutaten auf dem Markt gekaufen.", "Sie hat alle Zutaten auf dem Markt gekauft.", "Partizip II von kaufen: gekauft"],
    "Das Kochen dauert fast drei Stunden",
    ["Dein Lieblingsgericht", "Describe a dish you like and how it is made (3–4 sentences).", ["zuerst", "dann", "weil"], "Mein Lieblingsgericht ist Falafel. Zuerst kocht man Kichererbsen, dann macht man kleine Bällchen. Ich esse sie gern, weil sie lecker sind."]);

  two("reisen", "A2", 610, "Eine Panne auf der Autobahn", [
    "Familie Kern fährt mit dem Auto in den Urlaub nach Italien. Nach zwei Stunden fängt das Auto an zu qualmen. Der Vater hält an der nächsten Raststätte an und ruft den Pannendienst. Es dauert fast eine Stunde, bis der Mechaniker kommt. In der Zwischenzeit essen die Kinder Eis und spielen auf dem Parkplatz. Der Mechaniker findet das Problem schnell: Das Kühlwasser war leer. Nach einer halben Stunde können sie weiterfahren und kommen am Abend gut an."], [
    ["Worum geht es in dem Text?", ["Das Auto der Familie hat eine Panne.", "Die Familie fährt mit dem Zug.", "Die Familie kauft ein neues Auto."], "Hauptgedanke", "Das Auto qualmt, und der Pannendienst hilft."],
    ["Was macht der Vater zuerst?", ["Er hält an und ruft den Pannendienst.", "Er repariert das Auto selbst.", "Er fährt weiter."], "Detailverständnis", "„Der Vater hält … an und ruft den Pannendienst.“"],
    ["Was war das Problem?", ["Das Kühlwasser war leer.", "Der Motor war zu alt.", "Das Benzin war leer."], "Detailverständnis", "„Das Kühlwasser war leer.“"],
    ["Wie endet der Tag?", ["Die Familie kommt am Abend gut an.", "Die Familie fährt nach Hause.", "Die Familie bleibt auf der Raststätte."], "Schlussfolgerung", "„… kommen am Abend gut an.“"]], [
    ["Die Familie fährt nach Italien.", true, "„… in den Urlaub nach Italien.“"],
    ["Der Mechaniker braucht zwei Tage.", false, "Nach einer halben Stunde können sie weiterfahren."]],
    ["Der Mechaniker finden das Problem schnell.", "Der Mechaniker findet das Problem schnell.", "der Mechaniker = er → findet"],
    "Die Kinder spielen auf dem Parkplatz",
    ["Eine Panne", "Tell about a time something went wrong on a trip (3–4 sentences).", ["leider", "dann", "zum Glück"], "Leider hatte unser Zug Verspätung. Dann haben wir den Anschluss verpasst. Zum Glück gab es einen Bus, sodass wir doch ankamen."]);

  two("gesundheit", "A2", 590, "Schlecht geschlafen", [
    "Seit einigen Wochen schläft Paul schlecht. Abends liegt er lange wach und denkt an die Arbeit. Morgens ist er so müde, dass er kaum aufstehen kann. Seine Ärztin gibt ihm einen Rat: Er soll abends nicht mehr auf das Handy schauen und keinen Kaffee mehr nach 16 Uhr trinken. Außerdem soll er jeden Tag eine halbe Stunde spazieren gehen. Nach zwei Wochen schläft Paul wieder besser und fühlt sich fitter."], [
    ["Worum geht es in dem Text?", ["Paul schläft schlecht und bekommt Tipps von der Ärztin.", "Paul hat einen Unfall.", "Paul wechselt seine Arbeit."], "Hauptgedanke", "Paul schläft schlecht, die Ärztin gibt Rat."],
    ["Wann ist Paul besonders müde?", ["Morgens", "Abends", "Am Wochenende"], "Detailverständnis", "„Morgens ist er so müde …“"],
    ["Welchen Rat gibt die Ärztin?", ["Abends nicht auf das Handy schauen", "Mehr Kaffee trinken", "Länger arbeiten"], "Detailverständnis", "„… abends nicht mehr auf das Handy schauen …“"],
    ["Warum geht es Paul nach zwei Wochen besser?", ["Er hat die Tipps der Ärztin befolgt.", "Er hat Urlaub gemacht.", "Er trinkt mehr Kaffee."], "Schlussfolgerung", "Nach den Tipps schläft er wieder besser."]], [
    ["Paul soll jeden Tag spazieren gehen.", true, "„… jeden Tag eine halbe Stunde spazieren gehen.“"],
    ["Paul soll abends Kaffee trinken.", false, "Er soll nach 16 Uhr keinen Kaffee mehr trinken."]],
    ["Seit einigen Wochen schlafe Paul schlecht.", "Seit einigen Wochen schläft Paul schlecht.", "er → schläft (a → ä)"],
    "Seine Ärztin gibt ihm einen Rat",
    ["Gut schlafen", "What helps you sleep well? Give 2–3 tips (3–4 sentences).", ["man sollte", "weil", "nicht"], "Man sollte abends nicht zu viel essen. Ich trinke keinen Kaffee mehr nach vier Uhr, weil ich sonst nicht einschlafen kann. Außerdem lese ich vor dem Schlafen."]);

  two("uni", "A2", 600, "Eine Gruppenarbeit", [
    "Im Kurs Wirtschaft müssen Ali, Eva und Jonas zusammen eine Präsentation machen. Zuerst treffen sie sich in der Bibliothek und sammeln Ideen. Ali kümmert sich um die Zahlen, Eva schreibt den Text und Jonas macht die Folien. Leider kommt Jonas zum zweiten Treffen nicht, weil er krank ist. Die anderen beiden machen seinen Teil mit, damit sie rechtzeitig fertig werden. Am Ende bekommen sie eine gute Note und danken Jonas trotzdem für seine Arbeit."], [
    ["Worum geht es in dem Text?", ["Drei Studierende machen eine Gruppenarbeit.", "Drei Studierende schreiben eine Prüfung.", "Drei Studierende suchen ein Zimmer."], "Hauptgedanke", "Die drei bereiten gemeinsam eine Präsentation vor."],
    ["Wer macht die Folien?", ["Jonas", "Ali", "Eva"], "Detailverständnis", "„… Jonas macht die Folien.“"],
    ["Warum kommt Jonas nicht zum zweiten Treffen?", ["Er ist krank.", "Er hat keine Zeit.", "Er vergisst es."], "Detailverständnis", "„… weil er krank ist.“"],
    ["Wie arbeitet die Gruppe zusammen?", ["Sie helfen sich, wenn jemand ausfällt.", "Sie streiten viel.", "Jeder arbeitet allein."], "Schlussfolgerung", "Die anderen übernehmen Jonas’ Teil."]], [
    ["Eva schreibt den Text.", true, "„… Eva schreibt den Text …“"],
    ["Die Gruppe bekommt eine schlechte Note.", false, "Sie bekommen eine gute Note."]],
    ["Ali kümmern sich um die Zahlen.", "Ali kümmert sich um die Zahlen.", "Ali = er → kümmert"],
    "Eva schreibt den Text für die Präsentation",
    ["Gruppenarbeit", "Do you like working in a group? Explain (3–4 sentences).", ["weil", "deshalb", "aber"], "Ich arbeite gern in einer Gruppe, weil man Ideen teilen kann. Allerdings dauert es oft länger. Deshalb ist eine gute Planung wichtig."]);

  two("freizeit", "A2", 610, "Ein Abend im Kino", [
    "Am Freitagabend wollten Sara und Rami ins Kino gehen. Sie hatten schon im Internet zwei Karten gekauft, aber als sie ankamen, war der Film ausverkauft. Der Mann an der Kasse erklärte, dass es einen Fehler im System gegeben hatte. Er gab ihnen zwei Karten für den nächsten Tag und zwei Getränke gratis. Sara und Rami waren zuerst enttäuscht, gingen dann aber in ein Café und redeten stundenlang. Am Samstag sahen sie den Film, und er war wirklich gut."], [
    ["Worum geht es in dem Text?", ["Sara und Rami haben ein Problem mit dem Kinobesuch.", "Sara und Rami gehen nie ins Kino.", "Sara und Rami arbeiten im Kino."], "Hauptgedanke", "Der Film war ausverkauft; sie bekommen Ersatz."],
    ["Warum konnten sie den Film nicht sehen?", ["Er war ausverkauft.", "Das Kino war geschlossen.", "Sie kamen zu spät."], "Detailverständnis", "„… war der Film ausverkauft.“"],
    ["Was bekamen sie vom Mann an der Kasse?", ["Karten für den nächsten Tag und Getränke", "Ihr Geld zurück", "Nichts"], "Detailverständnis", "„Er gab ihnen zwei Karten für den nächsten Tag und zwei Getränke gratis.“"],
    ["Wie war der Abend am Ende?", ["Trotz des Problems schön", "Nur schlecht", "Sehr kurz"], "Schlussfolgerung", "Sie gingen in ein Café und redeten stundenlang."]], [
    ["Sie hatten die Karten im Internet gekauft.", true, "„Sie hatten schon im Internet zwei Karten gekauft …“"],
    ["Sie sahen den Film am Freitag.", false, "Sie sahen ihn am Samstag."]],
    ["Sie haben in ein Café gegangen.", "Sie sind in ein Café gegangen.", "gehen bildet das Perfekt mit sein"],
    "Der Mann an der Kasse erklärte den Fehler",
    ["Ein Abend mit Freunden", "Tell about an evening with friends (3–4 sentences, past tense).", ["zuerst", "dann", "am Ende"], "Gestern Abend habe ich mich mit Freunden getroffen. Zuerst sind wir essen gegangen, dann haben wir einen Film gesehen. Am Ende waren wir müde, aber glücklich."]);

  /* ============================================================ B1 – second texts */
  two("wohnen", "B1", 810, "Wohnen auf dem Land oder in der Stadt?", [
    "Immer mehr junge Menschen fragen sich, wo sie in Zukunft wohnen möchten. In der Stadt gibt es viele Arbeitsplätze, Kinos und gute Verbindungen, aber die Mieten sind hoch, und es ist oft laut. Auf dem Land ist es ruhiger, und die Wohnungen sind günstiger. Dafür muss man für fast alles das Auto benutzen, weil Busse selten fahren. Seit einigen Jahren, in denen viele von zu Hause arbeiten, ziehen deshalb manche Familien aufs Land. Ob das für alle eine gute Lösung ist, hängt aber vom Beruf ab."], [
    ["Worum geht es in dem Text?", ["Um Vor- und Nachteile von Stadt und Land", "Um den Bau neuer Häuser", "Um die Geschichte der Dörfer"], "Hauptgedanke", "Der Text vergleicht Wohnen in der Stadt und auf dem Land."],
    ["Was ist ein Vorteil des Landlebens?", ["Die Wohnungen sind günstiger.", "Es gibt viele Kinos.", "Die Busse fahren oft."], "Detailverständnis", "„Auf dem Land ist es ruhiger, und die Wohnungen sind günstiger.“"],
    ["Warum braucht man auf dem Land oft ein Auto?", ["Weil Busse selten fahren.", "Weil die Wohnungen groß sind.", "Weil es keine Geschäfte gibt."], "Detailverständnis", "„… weil Busse selten fahren.“"],
    ["Warum ziehen manche Familien aufs Land?", ["Sie können von zu Hause aus arbeiten.", "Sie bekommen Geld vom Staat.", "Sie mögen keine Kinos."], "Schlussfolgerung", "Viele arbeiten von zu Hause, deshalb ziehen manche aufs Land."]], [
    ["In der Stadt sind die Mieten hoch.", true, "„… aber die Mieten sind hoch …“"],
    ["Auf dem Land fahren sehr oft Busse.", false, "Busse fahren selten."]],
    ["Auf dem Land ist es ruhiger, außerdem die Wohnungen sind günstiger.", "Auf dem Land ist es ruhiger, außerdem sind die Wohnungen günstiger.", "Nach „außerdem“ steht das Verb vor dem Subjekt"],
    "Dafür muss man für fast alles das Auto benutzen",
    ["Stadt oder Land?", "Where would you like to live – in the city or in the country? Give two reasons (4–5 sentences).", ["einerseits", "andererseits", "deshalb"], "Ich würde lieber in der Stadt wohnen, weil es dort viele Arbeitsplätze gibt. Außerdem kann man alles ohne Auto erreichen. Andererseits sind die Mieten hoch. Deshalb wohne ich jetzt in einer WG."]);

  two("arbeit", "B1", 815, "Flexible Arbeitszeiten", [
    "Immer mehr Firmen bieten ihren Mitarbeitern flexible Arbeitszeiten an. Wer früh anfängt, kann früher nach Hause gehen, und wer lieber länger schläft, beginnt später. Für Eltern ist das besonders praktisch, weil sie ihre Kinder zur Schule bringen können. Auch die Firmen profitieren: Die Mitarbeiter sind zufriedener und seltener krank. Es gibt aber auch Probleme. Wenn alle zu verschiedenen Zeiten arbeiten, ist es schwierig, Besprechungen zu planen. Deshalb gibt es oft eine Kernzeit, in der alle anwesend sein müssen. Auch für Mitarbeiter ohne Kinder kann das ein Gewinn sein."], [
    ["Worum geht es in dem Text?", ["Um Chancen und Probleme flexibler Arbeitszeiten", "Um den Bau neuer Büros", "Um den Streik der Mitarbeiter"], "Hauptgedanke", "Der Text nennt Vorteile und Probleme."],
    ["Für wen ist die Regelung besonders praktisch?", ["Für Eltern", "Für Chefs", "Für Studierende"], "Detailverständnis", "„Für Eltern ist das besonders praktisch …“"],
    ["Was ist ein Vorteil für die Firmen?", ["Die Mitarbeiter sind zufriedener und seltener krank.", "Die Firmen zahlen weniger Gehalt.", "Die Büros brauchen weniger Platz."], "Detailverständnis", "„Die Mitarbeiter sind zufriedener und seltener krank.“"],
    ["Wozu dient die Kernzeit?", ["Damit Besprechungen möglich sind", "Damit alle früher gehen", "Damit niemand Pausen macht"], "Schlussfolgerung", "In der Kernzeit müssen alle anwesend sein, so lassen sich Besprechungen planen."]], [
    ["Wer früh anfängt, kann früher nach Hause gehen.", true, "„Wer früh anfängt, kann früher nach Hause gehen …“"],
    ["Flexible Arbeitszeiten haben keine Nachteile.", false, "Es gibt auch Probleme."]],
    ["Wenn alle zu verschiedenen Zeiten arbeiten, es ist schwierig, Besprechungen zu planen.", "Wenn alle zu verschiedenen Zeiten arbeiten, ist es schwierig, Besprechungen zu planen.", "Nach dem Nebensatz steht das Verb im Hauptsatz an erster Stelle"],
    "Für Eltern ist das besonders praktisch",
    ["Flexible Arbeitszeiten", "Would you like flexible working hours? Give reasons (4–5 sentences).", ["einerseits", "andererseits", "deshalb"], "Ich hätte gern flexible Arbeitszeiten, weil ich abends am besten arbeite. Außerdem kann ich morgens Termine erledigen. Andererseits brauche ich klare Regeln, damit das Team gut zusammenarbeitet."]);

  two("essen", "B1", 820, "Regional und saisonal einkaufen", [
    "Auf dem Wochenmarkt kaufen immer mehr Menschen Obst und Gemüse direkt von den Bauern aus der Region. Die Produkte sind frischer, und die Wege sind kurz, sodass weniger Abgase entstehen. Allerdings ist regionales Essen oft teurer als das Angebot im Supermarkt. Viele Kunden sind trotzdem bereit, mehr zu zahlen, weil sie wissen möchten, woher ihr Essen kommt. Experten empfehlen, sich an der Saison zu orientieren: Erdbeeren im Sommer, Kohl im Winter. So schmeckt das Essen besser, und man spart Energie für Treibhäuser."], [
    ["Worum geht es in dem Text?", ["Um den Einkauf regionaler und saisonaler Lebensmittel", "Um die Arbeit der Bauern", "Um die Preise im Supermarkt"], "Hauptgedanke", "Es geht um regionales und saisonales Einkaufen."],
    ["Warum entstehen bei regionalen Produkten weniger Abgase?", ["Weil die Wege kurz sind.", "Weil sie langsamer wachsen.", "Weil sie nicht verpackt sind."], "Detailverständnis", "„… die Wege sind kurz, sodass weniger Abgase entstehen.“"],
    ["Was ist ein Nachteil regionaler Produkte?", ["Sie sind oft teurer.", "Sie sind nicht frisch.", "Es gibt sie nur im Winter."], "Detailverständnis", "„Allerdings ist regionales Essen oft teurer …“"],
    ["Was bedeutet „saisonal einkaufen“?", ["Obst und Gemüse passend zur Jahreszeit kaufen", "Nur im Sommer einkaufen", "Nur im Supermarkt einkaufen"], "Wortschatz im Kontext", "Beispiele: Erdbeeren im Sommer, Kohl im Winter."]], [
    ["Auf dem Wochenmarkt gibt es Produkte aus der Region.", true, "„… direkt von den Bauern aus der Region.“"],
    ["Regionales Essen ist immer billiger.", false, "Es ist oft teurer."]],
    ["Viele Kunden zahlen mehr, weil sie wissen möchten, woher kommt ihr Essen.", "Viele Kunden zahlen mehr, weil sie wissen möchten, woher ihr Essen kommt.", "Indirekte Frage: Das Verb steht am Ende"],
    "Erdbeeren gibt es im Sommer",
    ["Einkaufen", "Where do you buy food and why? (4–5 sentences)", ["weil", "allerdings", "deshalb"], "Ich kaufe meistens im Supermarkt ein, weil das schnell geht. Allerdings gehe ich am Samstag auf den Markt. Dort ist das Obst frischer, deshalb schmeckt es besser."]);

  two("reisen", "B1", 825, "Nachhaltig reisen", [
    "Reisen ist beliebt, aber es belastet die Umwelt. Ein Flug in den Urlaub verursacht oft mehr Abgase als alle anderen Aktivitäten eines ganzen Monats. Deshalb entscheiden sich manche Reisende für die Bahn oder machen Urlaub in der Nähe. Andere fliegen weiter, gleichen die Abgase aber mit einer Spende aus. Kritiker sagen, dass das nur ein gutes Gewissen kauft. Sinnvoller sei es, seltener, aber länger zu reisen. Wer vor Ort Fahrrad fährt und lokal isst, verbessert die Bilanz zusätzlich. Das zeigt, dass jeder Einzelne etwas ändern kann."], [
    ["Worum geht es in dem Text?", ["Um Möglichkeiten, umweltfreundlicher zu reisen", "Um die Preise für Flüge", "Um die Geschichte der Eisenbahn"], "Hauptgedanke", "Es geht um nachhaltiges Reisen."],
    ["Was machen manche Reisende statt zu fliegen?", ["Sie nehmen die Bahn oder bleiben in der Nähe.", "Sie fahren mit dem Schiff.", "Sie reisen gar nicht."], "Detailverständnis", "„… für die Bahn oder machen Urlaub in der Nähe.“"],
    ["Was ist die Kritik an der Spende?", ["Sie kauft nur ein gutes Gewissen.", "Sie ist zu teuer.", "Sie hilft den Bauern."], "Detailverständnis", "„Kritiker sagen, dass das nur ein gutes Gewissen kauft.“"],
    ["Welcher Rat wird gegeben?", ["Seltener, aber länger reisen", "Nur im Winter reisen", "Immer fliegen"], "Schlussfolgerung", "„Sinnvoller sei es, seltener, aber länger zu reisen.“"]], [
    ["Flüge belasten die Umwelt stark.", true, "„Ein Flug … verursacht oft mehr Abgase …“"],
    ["Alle Kritiker finden Spenden sinnvoll.", false, "Kritiker sagen, es kaufe nur ein gutes Gewissen."]],
    ["Wer vor Ort Fahrrad fährt, verbessern die Bilanz.", "Wer vor Ort Fahrrad fährt, verbessert die Bilanz.", "wer = er → verbessert"],
    "Manche Reisende entscheiden sich für die Bahn",
    ["Umweltfreundlich reisen", "How could you travel in a more eco-friendly way? (4–5 sentences)", ["zum Beispiel", "deshalb", "allerdings"], "Ich könnte öfter mit dem Zug fahren, zum Beispiel nach Aqaba oder Amman. Allerdings dauert das länger. Deshalb würde ich weniger, aber längere Reisen machen."]);

  two("gesundheit", "B1", 830, "Stress im Alltag", [
    "Viele Menschen fühlen sich im Alltag gestresst. Zu viele Termine, ständige Erreichbarkeit und wenig Pausen führen zu Schlafproblemen und Kopfschmerzen. Wer dauerhaft unter Druck steht, wird häufiger krank. Experten raten deshalb, feste Zeiten für Erholung einzuplanen, zum Beispiel einen Spaziergang oder ein Hobby. Auch Sport hilft, weil der Körper dabei Stresshormone abbaut. Wichtig ist außerdem, Nein zu sagen, wenn man schon zu viel zu tun hat. Wer das lernt, schützt seine Gesundheit besser. Das klingt einfach, ist im Alltag aber oft schwer umzusetzen."], [
    ["Worum geht es in dem Text?", ["Um Ursachen und Gegenmittel bei Stress", "Um die Arbeit von Ärzten", "Um neue Sportarten"], "Hauptgedanke", "Der Text beschreibt Stress und Tipps dagegen."],
    ["Was kann Stress verursachen?", ["Schlafprobleme und Kopfschmerzen", "Mehr Freizeit", "Besseres Essen"], "Detailverständnis", "„… führen zu Schlafproblemen und Kopfschmerzen.“"],
    ["Warum hilft Sport?", ["Der Körper baut dabei Stresshormone ab.", "Man verdient dabei Geld.", "Man hat weniger Termine."], "Detailverständnis", "„… weil der Körper dabei Stresshormone abbaut.“"],
    ["Was bedeutet „Nein sagen“ im Text?", ["Zusätzliche Aufgaben ablehnen", "Nicht antworten", "Immer widersprechen"], "Wortschatz im Kontext", "Gemeint ist: bei zu viel Arbeit Aufgaben ablehnen."]], [
    ["Wer dauerhaft unter Druck steht, wird häufiger krank.", true, "„Wer dauerhaft unter Druck steht, wird häufiger krank.“"],
    ["Experten raten, mehr Termine zu machen.", false, "Sie raten zu festen Zeiten für Erholung."]],
    ["Auch Sport hilft, weil der Körper dabei Stresshormone abbauen.", "Auch Sport hilft, weil der Körper dabei Stresshormone abbaut.", "weil-Satz: Das Verb steht am Ende und passt zu „der Körper“"],
    "Experten raten zu festen Zeiten für Erholung",
    ["Stress abbauen", "What helps you relax after a stressful day? (4–5 sentences)", ["zum Beispiel", "weil", "deshalb"], "Wenn ich gestresst bin, gehe ich spazieren, weil ich dabei den Kopf frei bekomme. Zum Beispiel höre ich dabei Musik. Deshalb fühle ich mich danach viel ruhiger."]);

  two("uni", "B1", 835, "Prüfungsstress und Lernstrategien", [
    "Vor Prüfungen fühlen sich viele Studierende überfordert. Sie lernen bis spät in die Nacht und schlafen zu wenig. Dabei zeigen Studien, dass kurze, regelmäßige Lernphasen effektiver sind als ein langes Lernen am Vorabend. Hilfreich ist es, den Stoff in kleine Teile zu zerlegen und sich selbst zu testen, statt den Text nur mehrmals zu lesen. Wer sich Fragen aus alten Klausuren ansieht, erkennt außerdem, worauf die Dozenten Wert legen. Und wer genug schläft, merkt sich Gelerntes besser. Das gilt für fast alle Fächer."], [
    ["Worum geht es in dem Text?", ["Um wirksame Lernstrategien vor Prüfungen", "Um die Geschichte von Prüfungen", "Um die Arbeit der Dozenten"], "Hauptgedanke", "Der Text gibt Tipps zum Lernen vor Prüfungen."],
    ["Was ist effektiver als langes Lernen am Vorabend?", ["Kurze, regelmäßige Lernphasen", "Nur Texte lesen", "Die ganze Nacht lernen"], "Detailverständnis", "„… kurze, regelmäßige Lernphasen effektiver sind …“"],
    ["Was bedeutet „sich selbst testen“?", ["Sich Fragen stellen und beantworten", "Einen Arzt besuchen", "Die Prüfung früher schreiben"], "Wortschatz im Kontext", "Gemeint ist: den Stoff selbst abfragen."],
    ["Warum helfen alte Klausuren?", ["Man sieht, was den Dozenten wichtig ist.", "Man bekommt die Lösungen.", "Man muss weniger lernen."], "Schlussfolgerung", "„… erkennt außerdem, worauf die Dozenten Wert legen.“"]], [
    ["Wer genug schläft, merkt sich Gelerntes besser.", true, "„Und wer genug schläft, merkt sich Gelerntes besser.“"],
    ["Lange Lernnächte sind am effektivsten.", false, "Kurze, regelmäßige Lernphasen sind effektiver."]],
    ["Dabei zeigen Studien, dass kurze Lernphasen effektiver ist.", "Dabei zeigen Studien, dass kurze Lernphasen effektiver sind.", "Plural (Lernphasen) → sind"],
    "Wer genug schläft, merkt sich Gelerntes besser",
    ["Dein Lernplan", "How do you prepare for an exam? Describe your plan (4–5 sentences).", ["zuerst", "danach", "außerdem"], "Zuerst mache ich einen Plan für die Woche. Danach lerne ich jeden Tag eine Stunde. Außerdem teste ich mich mit alten Aufgaben. Am Abend vor der Prüfung gehe ich früh schlafen."]);

  two("freizeit", "B1", 825, "Serien streamen", [
    "Streamingdienste haben das Fernsehen verändert. Statt auf eine Sendung zu warten, sucht man sich seine Lieblingsserie aus und sieht mehrere Folgen hintereinander an. Das ist bequem, hat aber Nachteile: Viele Zuschauer bleiben länger wach, als sie geplant hatten, und haben am nächsten Tag Schwierigkeiten, sich zu konzentrieren. Außerdem sinkt die Zeit für Hobbys und Treffen mit Freunden. Medienexperten empfehlen deshalb, vorher festzulegen, wie viele Folgen man ansehen möchte. Wer sich daran hält, kann die Serie genießen, ohne dass der Schlaf leidet."], [
    ["Worum geht es in dem Text?", ["Um Vor- und Nachteile von Streaming", "Um die Geschichte des Fernsehens", "Um die Preise von Serien"], "Hauptgedanke", "Der Text vergleicht Nutzen und Nachteile."],
    ["Was ist ein Vorteil des Streamens?", ["Man ist nicht an Sendezeiten gebunden.", "Man spart Geld.", "Man hat mehr Schlaf."], "Detailverständnis", "Statt auf eine Sendung zu warten, wählt man selbst."],
    ["Welches Problem wird genannt?", ["Viele bleiben zu lange wach.", "Die Serien sind zu kurz.", "Die Serien sind alle schlecht."], "Detailverständnis", "„Viele Zuschauer bleiben länger wach, als sie geplant hatten …“"],
    ["Was raten Experten?", ["Vorher festzulegen, wie viele Folgen man ansieht", "Gar nicht mehr zu streamen", "Nur am Wochenende zu schlafen"], "Schlussfolgerung", "„… vorher festzulegen, wie viele Folgen man ansehen möchte.“"]], [
    ["Beim Streamen sieht man oft mehrere Folgen hintereinander.", true, "„… sieht mehrere Folgen hintereinander an.“"],
    ["Streaming hat nur Vorteile.", false, "Der Text nennt auch Nachteile."]],
    ["Experten empfehlen, vorher festzulegen, wie viele Folgen ansehen man möchte.", "Experten empfehlen, vorher festzulegen, wie viele Folgen man ansehen möchte.", "Indirekte Frage: Subjekt vor dem Verb, Modalverb am Ende"],
    "Das ist bequem, hat aber Nachteile",
    ["Dein Medienalltag", "How much time do you spend on series or videos, and is that a problem? (4–5 sentences)", ["manchmal", "allerdings", "deshalb"], "Ich sehe fast jeden Abend eine Folge, manchmal auch zwei. Allerdings bleibe ich dann oft zu lange wach. Deshalb habe ich mir vorgenommen, nur noch eine Folge pro Abend zu sehen."]);

  /* ============================================================ B2 – one text per theme */
  add("wohnen", "B2", 950, "Mieten und Wohnungsnot", [
    "In vielen deutschen Großstädten steigen die Mieten seit Jahren schneller als die Einkommen. Besonders Studierende, junge Familien und Rentner mit kleiner Rente finden kaum noch bezahlbaren Wohnraum. Die Politik versucht gegenzusteuern, etwa mit der Mietpreisbremse, die den Anstieg bei Neuvermietungen begrenzen soll. Kritiker bemängeln jedoch, dass die Regelung viele Ausnahmen kennt und selten kontrolliert wird. Andere fordern, mehr Wohnungen zu bauen, statt nur Preise zu deckeln. Doch Bauland ist knapp, Genehmigungen dauern lange, und die Baukosten sind stark gestiegen. Einige Städte setzen deshalb zusätzlich auf Genossenschaften, die Wohnungen dauerhaft günstig vermieten. Ob diese Ansätze ausreichen, wird die Politik in den kommenden Jahren zeigen müssen. Für viele Betroffene kommt jede Hilfe jedoch zu spät."], [
    ["Worum geht es in dem Text?", ["Um steigende Mieten und mögliche politische Antworten", "Um den Bau von Hochhäusern", "Um die Geschichte der Genossenschaften"], "Hauptgedanke", "Der Text beschreibt Wohnungsnot und Lösungsversuche."],
    ["Wer findet besonders schwer bezahlbaren Wohnraum?", ["Studierende, junge Familien und Rentner mit kleiner Rente", "Nur Touristen", "Nur Besserverdienende"], "Detailverständnis", "Absatz 1: Genannt werden Studierende, junge Familien und Rentner mit kleiner Rente."],
    ["Was kritisieren manche an der Mietpreisbremse?", ["Sie hat viele Ausnahmen und wird selten kontrolliert.", "Sie ist zu streng.", "Sie gilt nur auf dem Land."], "Detailverständnis", "„… viele Ausnahmen kennt und selten kontrolliert wird.“"],
    ["Warum gibt es kein einfaches Patentrezept?", ["Bauland ist knapp, Genehmigungen dauern lange und Bauen ist teuer.", "Niemand möchte bauen.", "Die Mieten sinken schon."], "Schlussfolgerung", "„Doch Bauland ist knapp, Genehmigungen dauern lange …“"]], [
    ["Die Mieten steigen schneller als die Einkommen.", true, "„… steigen die Mieten seit Jahren schneller als die Einkommen.“"],
    ["Die Mietpreisbremse wird streng kontrolliert.", false, "Kritiker sagen, sie werde selten kontrolliert."]],
    ["Andere fordern, mehr Wohnungen bauen, statt nur Preise zu deckeln.", "Andere fordern, mehr Wohnungen zu bauen, statt nur Preise zu deckeln.", "fordern + Infinitiv mit zu"],
    "Bauland ist knapp und Genehmigungen dauern lange",
    ["Wohnungsnot", "What could cities do against rising rents? Give your opinion with reasons (5–6 sentences).", ["einerseits", "andererseits", "meiner Meinung nach"], "Meiner Meinung nach sollten Städte mehr bezahlbare Wohnungen bauen. Einerseits hilft das den Mietern langfristig. Andererseits dauert es lange, bis neue Gebäude fertig sind. Deshalb braucht man zusätzlich Regeln gegen sehr hohe Mieten."]);

  add("arbeit", "B2", 955, "Quereinstieg in einen neuen Beruf", [
    "Früher blieben viele Menschen ihr Leben lang in einem Beruf. Heute wechseln immer mehr Erwachsene ihre Branche, nachdem sie jahrelang in einer anderen Position gearbeitet haben. Gründe dafür sind etwa mangelnde Aufstiegschancen, Interesse an neuen Aufgaben oder Veränderungen auf dem Arbeitsmarkt. Unternehmen, die händeringend nach Fachkräften suchen, öffnen sich für Quereinsteiger und bieten Weiterbildungen an. Wer den Wechsel plant, sollte seine Erfahrungen aus dem bisherigen Beruf nicht unterschätzen: Soziale Kompetenzen oder Projektmanagement sind häufig übertragbar. Dennoch erfordert ein Neustart Geduld, denn zu Beginn ist das Gehalt oft niedriger. Ob sich der Schritt lohnt, zeigt sich meist erst nach einigen Jahren. Für viele ist der Mut zur Veränderung der erste Schritt."], [
    ["Worum geht es in dem Text?", ["Um Menschen, die den Beruf wechseln", "Um die Schließung von Firmen", "Um das Rentensystem"], "Hauptgedanke", "Der Text behandelt den Quereinstieg."],
    ["Warum öffnen sich Firmen für Quereinsteiger?", ["Weil sie dringend Fachkräfte suchen", "Weil sie sparen wollen", "Weil sie weniger Arbeit haben"], "Detailverständnis", "„Unternehmen, die händeringend nach Fachkräften suchen …“"],
    ["Was sollte man laut Text nicht unterschätzen?", ["Seine Erfahrungen aus dem bisherigen Beruf", "Das Gehalt", "Die Arbeitszeit"], "Detailverständnis", "„… seine Erfahrungen aus dem bisherigen Beruf nicht unterschätzen …“"],
    ["Warum braucht ein Neustart Geduld?", ["Das Gehalt ist am Anfang oft niedriger.", "Man muss lange umziehen.", "Man darf nichts lernen."], "Schlussfolgerung", "„… denn zu Beginn ist das Gehalt oft niedriger.“"]], [
    ["Viele Erwachsene wechseln heute die Branche.", true, "„Heute wechseln immer mehr Erwachsene ihre Branche …“"],
    ["Soziale Kompetenzen sind für Quereinsteiger wertlos.", false, "Sie sind häufig übertragbar."]],
    ["Unternehmen, die nach Fachkräften suchen, öffnet sich für Quereinsteiger.", "Unternehmen, die nach Fachkräften suchen, öffnen sich für Quereinsteiger.", "Unternehmen (Plural) → öffnen sich"],
    "Soziale Kompetenzen sind häufig übertragbar",
    ["Berufswechsel", "Would you change your career? Why or why not? (5–6 sentences)", ["einerseits", "andererseits", "deshalb"], "Ich würde meinen Beruf wechseln, wenn ich keine Aufstiegschancen mehr hätte. Einerseits wäre ein Neustart schwer. Andererseits könnte ich neue Fähigkeiten lernen und zufriedener sein."]);

  add("essen", "B2", 960, "Lebensmittelverschwendung", [
    "In Deutschland landen jedes Jahr Millionen Tonnen Lebensmittel im Müll, obwohl vieles davon noch essbar wäre. Ein Großteil entsteht in privaten Haushalten, wo Reste weggeworfen werden oder Produkte nach Ablauf des Mindesthaltbarkeitsdatums im Mülleimer landen. Dabei bedeutet das Datum nicht, dass das Essen verdorben ist, sondern nur, dass der Hersteller die volle Qualität bis dahin garantiert. Initiativen wie Foodsharing verteilen deshalb überschüssige Lebensmittel an Interessierte. Auch Supermärkte spenden zunehmend übrig gebliebene Ware, anstatt sie zu entsorgen. Denn für Herstellung und Transport wurden bereits Energie und Wasser verbraucht. Wer bewusst einkauft und Reste verwertet, kann Geld sparen und die Umwelt entlasten. Schon kleine Veränderungen im Alltag machen einen großen Unterschied."], [
    ["Worum geht es in dem Text?", ["Um die Verschwendung von Lebensmitteln und Gegenmaßnahmen", "Um den Preis von Lebensmitteln", "Um die Arbeit der Hersteller"], "Hauptgedanke", "Der Text beschreibt Verschwendung und Gegenmaßnahmen."],
    ["Was bedeutet das Mindesthaltbarkeitsdatum?", ["Der Hersteller garantiert bis dahin die volle Qualität.", "Das Essen ist dann verdorben.", "Das Essen darf nicht mehr verkauft werden."], "Detailverständnis", "„… dass der Hersteller die volle Qualität bis dahin garantiert.“"],
    ["Was macht Foodsharing?", ["Es verteilt überschüssige Lebensmittel.", "Es verkauft Lebensmittel.", "Es produziert Lebensmittel."], "Detailverständnis", "„Initiativen wie Foodsharing verteilen … überschüssige Lebensmittel …“"],
    ["Warum belastet weggeworfenes Essen die Umwelt?", ["Für Herstellung und Transport wurden Energie und Wasser verbraucht.", "Es verschmutzt die Straßen.", "Es verbraucht Platz im Supermarkt."], "Schlussfolgerung", "„Denn für Herstellung und Transport wurden bereits Energie und Wasser verbraucht.“"]], [
    ["Ein Großteil der Verschwendung entsteht in Haushalten.", true, "„Ein Großteil entsteht in privaten Haushalten …“"],
    ["Nach Ablauf des Datums ist das Essen immer verdorben.", false, "Das Datum bedeutet nur, dass die volle Qualität garantiert ist."]],
    ["Supermärkte spenden zunehmend Ware, anstatt sie entsorgen.", "Supermärkte spenden zunehmend Ware, anstatt sie zu entsorgen.", "anstatt … zu + Infinitiv"],
    "Initiativen verteilen überschüssige Lebensmittel an Interessierte",
    ["Weniger wegwerfen", "What can you do to waste less food? (5–6 sentences)", ["zum Beispiel", "damit", "außerdem"], "Ich plane meine Einkäufe, damit ich weniger wegwerfe. Zum Beispiel koche ich aus Resten eine Suppe. Außerdem schaue ich nicht nur auf das Datum, sondern prüfe, ob das Essen noch gut riecht."]);

  add("reisen", "B2", 965, "Übertourismus", [
    "Beliebte Reiseziele wie Venedig, Barcelona oder Hallstatt leiden unter ihrem Erfolg. Wenn täglich Tausende Besucher durch enge Gassen strömen, steigen die Preise, und Einheimische fühlen sich aus ihrer eigenen Stadt verdrängt. Der Tourismus bringt zwar Einnahmen, doch nicht jeder Bewohner profitiert davon. Manche Orte reagieren mit Eintrittsgeldern, Obergrenzen für Gruppen oder Verboten für Kreuzfahrtschiffe. Kritiker bezweifeln jedoch, dass solche Maßnahmen reichen, solange Billigflüge den Massentourismus anheizen. Reiseexperten empfehlen, außerhalb der Hauptsaison zu reisen und weniger bekannte Regionen zu entdecken. So verteilen sich die Besucher besser, und die Einheimischen profitieren, ohne von der Menge überrollt zu werden. Das setzt allerdings Planung voraus. Auf diese Weise bleibt das Reisen für alle ein Gewinn."], [
    ["Worum geht es in dem Text?", ["Um die Folgen des Massentourismus und mögliche Lösungen", "Um die Geschichte Venedigs", "Um den Preis von Flügen"], "Hauptgedanke", "Der Text beschreibt Probleme und Gegenmaßnahmen."],
    ["Welche Maßnahmen nennt der Text?", ["Eintrittsgelder, Obergrenzen und Verbote für Kreuzfahrtschiffe", "Mehr Hotels", "Billigere Flüge"], "Detailverständnis", "„… Eintrittsgeldern, Obergrenzen für Gruppen oder Verboten für Kreuzfahrtschiffe.“"],
    ["Was empfehlen Reiseexperten?", ["Außerhalb der Hauptsaison und in weniger bekannte Regionen reisen", "Nur im Sommer reisen", "Immer die berühmtesten Orte besuchen"], "Detailverständnis", "„… außerhalb der Hauptsaison zu reisen und weniger bekannte Regionen zu entdecken.“"],
    ["Warum zweifeln Kritiker an den Maßnahmen?", ["Billigflüge heizen den Massentourismus weiter an.", "Die Maßnahmen sind zu teuer.", "Es gibt zu wenige Besucher."], "Schlussfolgerung", "„… solange Billigflüge den Massentourismus anheizen.“"]], [
    ["Manche Orte erheben Eintrittsgelder.", true, "„Manche Orte reagieren mit Eintrittsgeldern …“"],
    ["Alle Einheimischen profitieren vom Tourismus.", false, "Nicht jeder Bewohner profitiert."]],
    ["Wenn Tausende Besucher durch enge Gassen strömen, die Preise steigen.", "Wenn Tausende Besucher durch enge Gassen strömen, steigen die Preise.", "Nach dem Nebensatz steht das Verb im Hauptsatz an erster Stelle"],
    "Reiseexperten empfehlen eine Reise außerhalb der Hauptsaison",
    ["Verantwortungsvoll reisen", "How can tourists protect popular places? (5–6 sentences)", ["zum Beispiel", "damit", "meiner Meinung nach"], "Meiner Meinung nach sollten Touristen außerhalb der Hauptsaison reisen. Zum Beispiel kann man im Frühling oder im Herbst fahren. Damit verteilen sich die Besucher besser, und die Einheimischen werden entlastet."]);

  add("gesundheit", "B2", 970, "Gesundheits-Apps", [
    "Gesundheits-Apps zählen Schritte, messen den Puls oder erinnern an Medikamente. Viele Nutzer schätzen die Möglichkeit, ihre Werte jederzeit im Blick zu haben, und fühlen sich motiviert, aktiver zu leben. Allerdings werfen die Anwendungen Fragen auf: Wer hat Zugriff auf die sensiblen Daten, und wie zuverlässig sind die Messungen? Datenschützer warnen, dass manche Anbieter die Informationen an Werbefirmen weitergeben. Ärzte betonen zudem, dass eine App den Besuch in der Praxis nicht ersetzen kann. Einige Krankenkassen übernehmen sogar die Kosten für zertifizierte Anwendungen, wenn ein Arzt sie empfiehlt. Als Ergänzung kann eine App hilfreich sein, vorausgesetzt, man liest die Datenschutzbestimmungen. Letztlich entscheidet der Nutzer selbst, wie viel er preisgibt."], [
    ["Worum geht es in dem Text?", ["Um Chancen und Risiken von Gesundheits-Apps", "Um die Arbeit von Ärzten", "Um den Verkauf von Handys"], "Hauptgedanke", "Der Text nennt Nutzen und Risiken."],
    ["Was schätzen viele Nutzer?", ["Dass sie ihre Werte jederzeit im Blick haben", "Dass die Apps gratis sind", "Dass sie weniger schlafen"], "Detailverständnis", "„… ihre Werte jederzeit im Blick zu haben …“"],
    ["Wovor warnen Datenschützer?", ["Manche Anbieter geben Daten an Werbefirmen weiter.", "Die Apps sind zu teuer.", "Die Apps brauchen zu viel Strom."], "Detailverständnis", "„… manche Anbieter die Informationen an Werbefirmen weitergeben.“"],
    ["Was bedeutet „Ergänzung“ im Text?", ["Etwas, das zusätzlich hilft, aber nichts ersetzt", "Ein Ersatz für den Arzt", "Ein Medikament"], "Wortschatz im Kontext", "Die App kann den Arztbesuch nicht ersetzen, aber ergänzen."]], [
    ["Ärzte sagen, eine App ersetze den Praxisbesuch nicht.", true, "„Ärzte betonen zudem, dass eine App den Besuch in der Praxis nicht ersetzen kann.“"],
    ["Alle Gesundheits-Apps schützen die Daten perfekt.", false, "Datenschützer warnen vor der Weitergabe an Werbefirmen."]],
    ["Datenschützer warnt, dass manche Anbieter die Informationen weitergeben.", "Datenschützer warnen, dass manche Anbieter die Informationen weitergeben.", "Datenschützer (Plural) → warnen"],
    "Eine App kann den Besuch in der Praxis nicht ersetzen",
    ["Gesundheit und Technik", "Do you use health apps? Would you recommend them? (5–6 sentences)", ["einerseits", "andererseits", "vorausgesetzt"], "Ich nutze eine App, die meine Schritte zählt. Einerseits motiviert sie mich, mehr zu laufen. Andererseits mache ich mir Sorgen um meine Daten. Ich würde sie empfehlen, vorausgesetzt, man liest die Datenschutzbestimmungen."]);

  add("uni", "B2", 975, "Künstliche Intelligenz im Studium", [
    "Seit Textprogramme mit künstlicher Intelligenz Hausarbeiten entwerfen können, diskutieren Hochschulen über neue Regeln. Befürworter betonen, dass solche Werkzeuge beim Recherchieren, Gliedern und Korrigieren helfen und damit Zeit sparen. Kritiker befürchten dagegen, dass Studierende Inhalte ungeprüft übernehmen und das eigenständige Denken verlernen. Einige Universitäten verlangen deshalb, dass der Einsatz solcher Programme offengelegt wird. Andere ändern die Prüfungsformen: Mündliche Prüfungen oder Präsentationen sollen zeigen, ob jemand den Stoff wirklich verstanden hat. Dozentinnen und Dozenten müssen sich dafür selbst weiterbilden. Klar ist, dass der verantwortungsvolle Umgang mit der Technik künftig ebenso zur Ausbildung gehören wird wie das wissenschaftliche Arbeiten. Die Debatte steht noch am Anfang. Hochschulen müssen Orientierung geben."], [
    ["Worum geht es in dem Text?", ["Um den Umgang von Hochschulen mit KI-Werkzeugen", "Um die Entwicklung von Computern", "Um die Kosten des Studiums"], "Hauptgedanke", "Der Text beschreibt die Debatte über KI an Hochschulen."],
    ["Wobei können KI-Werkzeuge laut Befürwortern helfen?", ["Beim Recherchieren, Gliedern und Korrigieren", "Beim Bezahlen der Miete", "Beim Reisen"], "Detailverständnis", "„… beim Recherchieren, Gliedern und Korrigieren helfen …“"],
    ["Was befürchten Kritiker?", ["Dass Studierende das eigenständige Denken verlernen", "Dass Texte zu kurz werden", "Dass Hochschulen schließen"], "Detailverständnis", "„… dass Studierende Inhalte ungeprüft übernehmen und das eigenständige Denken verlernen.“"],
    ["Warum setzen manche Hochschulen auf mündliche Prüfungen?", ["Um zu prüfen, ob der Stoff wirklich verstanden wurde", "Um Geld zu sparen", "Um weniger Studierende zuzulassen"], "Schlussfolgerung", "„… sollen zeigen, ob jemand den Stoff wirklich verstanden hat.“"]], [
    ["Manche Universitäten verlangen, dass der KI-Einsatz offengelegt wird.", true, "„Einige Universitäten verlangen deshalb, dass der Einsatz … offengelegt wird.“"],
    ["Alle Hochschulen verbieten KI-Programme.", false, "Es gibt unterschiedliche Regeln."]],
    ["Kritiker befürchten, dass Studierende Inhalte ungeprüft übernommen.", "Kritiker befürchten, dass Studierende Inhalte ungeprüft übernehmen.", "Nebensatz im Präsens: übernehmen"],
    "Mündliche Prüfungen zeigen, ob jemand den Stoff verstanden hat",
    ["KI im Studium", "Should students be allowed to use AI tools? (5–6 sentences)", ["einerseits", "andererseits", "vorausgesetzt"], "Studierende sollten KI-Werkzeuge nutzen dürfen, vorausgesetzt, sie geben das offen an. Einerseits sparen sie Zeit bei der Recherche. Andererseits darf das eigene Denken nicht verloren gehen. Deshalb sind mündliche Prüfungen sinnvoll."]);

  add("freizeit", "B2", 965, "Der Podcast-Boom", [
    "Podcasts erleben seit einigen Jahren einen enormen Aufschwung. Ob Nachrichten, Comedy oder Wissenschaft: Für fast jedes Interesse gibt es Sendungen, die man unterwegs, beim Sport oder beim Kochen hören kann. Der Reiz liegt in der Flexibilität und in der persönlichen Atmosphäre, denn viele Moderatoren sprechen so, als würden sie sich mit Freunden unterhalten. Medienforscher beobachten, dass vor allem junge Erwachsene regelmäßig zuhören. Gleichzeitig ist der Markt unübersichtlich geworden. Wer neue Angebote entdecken möchte, muss Zeit investieren, um die wirklich lohnenden von den oberflächlichen zu unterscheiden. Für Deutschlernende sind Podcasts besonders nützlich, weil sie das Hörverstehen trainieren und oft mit Transkripten ergänzt werden. Allerdings ersetzen sie das aktive Sprechen nicht."], [
    ["Worum geht es in dem Text?", ["Um die wachsende Beliebtheit von Podcasts", "Um den Bau von Radiostationen", "Um die Arbeit von Journalisten"], "Hauptgedanke", "Der Text beschreibt den Aufschwung der Podcasts."],
    ["Worin liegt der Reiz von Podcasts?", ["In der Flexibilität und der persönlichen Atmosphäre", "Im niedrigen Preis", "In den Bildern"], "Detailverständnis", "„Der Reiz liegt in der Flexibilität und in der persönlichen Atmosphäre …“"],
    ["Was ist laut Text schwierig?", ["Aus vielen Angeboten die lohnenden auszuwählen", "Podcasts zu finden", "Podcasts zu bezahlen"], "Detailverständnis", "„… die wirklich lohnenden von den oberflächlichen zu unterscheiden.“"],
    ["Warum sind Podcasts für Deutschlernende nützlich?", ["Sie trainieren das Hörverstehen und haben oft Transkripte.", "Sie ersetzen jeden Kurs.", "Sie sind immer langsam gesprochen."], "Schlussfolgerung", "„… weil sie das Hörverstehen trainieren und oft mit Transkripten ergänzt werden.“"]], [
    ["Podcasts kann man auch beim Sport hören.", true, "„… unterwegs, beim Sport oder beim Kochen hören kann.“"],
    ["Podcasts ersetzen das Sprechen vollständig.", false, "Sie ersetzen das aktive Sprechen nicht."]],
    ["Für fast jedes Interesse gibt Sendungen, die man unterwegs hören kann.", "Für fast jedes Interesse gibt es Sendungen, die man unterwegs hören kann.", "es gibt + Akkusativ: das Subjekt „es“ fehlt"],
    "Der Reiz liegt in der Flexibilität",
    ["Podcasts", "Do you listen to podcasts? Which ones and why? (5–6 sentences)", ["zum Beispiel", "weil", "außerdem"], "Ich höre gern Podcasts, weil man sie überall hören kann. Zum Beispiel höre ich beim Spazierengehen einen Wissenschaftspodcast. Außerdem lerne ich so neue Wörter auf Deutsch."]);
})();
