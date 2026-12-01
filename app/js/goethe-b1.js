/* Certificate exam practice B1 – practice set 1 (original texts, official module structure:
   Lesen 5 Teile/30 items/65 min · Hören 4 Teile/30 items/40 min · Schreiben 3 Aufgaben/60 min · Sprechen 3 Aufgaben/15 min).
   Item formats: [statement, answerIndex] with shared opts, [question, [a,b,c], answerIndex], or [text, "letter"] with a shared list. */
(function () {
  "use strict";
  const G = (window.LT_GOETHE = window.LT_GOETHE || { sets: {} });
  const RF = ["Richtig", "Falsch"];
  (G.sets.B1 = G.sets.B1 || []).push({ no: 1,
    level: "B1", title: "Zertifikatstraining B1 · Übungssatz 1",
    lesen: { min: 65, teile: [
      { n: 1, min: 10, title: "Blogeintrag", instr: "Lesen Sie den Text und die Aufgaben 1 bis 6 dazu. Sind die Aussagen richtig oder falsch?", opts: RF,
        blocks: [{ head: "Mein erstes Semester in Leipzig – ein Blog von Samira", text:
          "Hallo zusammen! Seit drei Monaten wohne ich jetzt in Leipzig und studiere Informatik. Viele von euch haben gefragt, wie es mir geht, deshalb schreibe ich heute endlich meinen ersten Blogeintrag.\n\nDie ersten Wochen waren nicht leicht. Ich hatte zuerst kein Zimmer und habe bei einer Freundin auf dem Sofa geschlafen. Nach drei Wochen habe ich dann ein kleines Zimmer in einer Wohngemeinschaft gefunden. Meine Mitbewohner sind sehr nett: Jonas kommt aus Dresden und studiert Medizin, Clara kommt aus Österreich und macht eine Ausbildung als Köchin. Am Wochenende kocht Clara oft für uns alle – das ist natürlich super!\n\nAn der Uni war am Anfang alles sehr groß und ein bisschen chaotisch. In den Vorlesungen sitzen manchmal 300 Studenten, und die Professoren sprechen ziemlich schnell. Inzwischen verstehe ich aber fast alles. Ich habe auch eine Lerngruppe gefunden. Wir treffen uns jeden Dienstag in der Bibliothek.\n\nWas ich wirklich vermisse, ist das Essen von meiner Mutter. Und die Sonne! Hier ist es im November oft grau und es regnet viel. Trotzdem bin ich froh, dass ich hier bin. Im Dezember fliege ich für zwei Wochen nach Hause – ich freue mich schon sehr darauf!",
          items: [
            ["Samira hat am Anfang bei einer Bekannten gewohnt.", 0],
            ["Jonas und Clara studieren an derselben Universität wie Samira.", 1],
            ["Am Wochenende kochen die Mitbewohner abwechselnd.", 1],
            ["Samira versteht die Professoren inzwischen gut.", 0],
            ["Die Lerngruppe trifft sich einmal pro Woche.", 0],
            ["Samira bleibt über Weihnachten in Leipzig.", 1]] }] },
      { n: 2, min: 20, title: "Presseartikel", instr: "Lesen Sie die Texte aus der Presse und die Aufgaben 7 bis 12 dazu. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.",
        blocks: [
          { head: "Bibliothek der Dinge: Bohrmaschine statt Buch", text:
            "In der Stadtbibliothek Bremen kann man seit einem Jahr nicht nur Bücher ausleihen, sondern auch Dinge für den Alltag: Bohrmaschinen, Zelte, Nähmaschinen oder sogar ein Fondue-Set. Die Idee kommt von einer Gruppe junger Leute, die weniger kaufen und mehr teilen wollen. „Eine Bohrmaschine benutzt man im ganzen Leben vielleicht zwanzig Minuten“, erklärt Projektleiterin Maren Holt. „Warum soll dann jeder eine eigene kaufen?“\n\nDas Angebot ist kostenlos, man braucht nur einen Bibliotheksausweis. Die Dinge darf man zwei Wochen behalten. Besonders beliebt sind die Campingsachen: Im Sommer muss man oft lange warten. Kaputt geht übrigens selten etwas. „Die Leute sind sehr vorsichtig“, sagt Holt. Im nächsten Jahr möchte die Bibliothek das Angebot vergrößern und auch Spiele und Musikinstrumente verleihen.",
            items: [
              ["In der Bibliothek der Dinge …", ["kann man gebrauchte Geräte kaufen.", "kann man Alltagsgegenstände leihen.", "lernt man, Geräte zu reparieren."], 1],
              ["Maren Holt findet, dass …", ["man manche Dinge nur selten braucht.", "Bohrmaschinen zu teuer sind.", "jeder Haushalt Werkzeug haben sollte."], 0],
              ["Im Sommer …", ["ist die Bibliothek geschlossen.", "gehen viele Zelte kaputt.", "sind Campingsachen oft ausgeliehen."], 2]] },
          { head: "Ohne Auto in die Stadt", text:
            "Seit März ist die Innenstadt von Freiburg samstags für Autos gesperrt. Stattdessen fahren kostenlose Busse vom Stadtrand ins Zentrum, und auf den großen Parkplätzen gibt es Fahrräder zum Ausleihen. Viele Geschäftsleute hatten Angst, dass weniger Kunden kommen. Doch nach den ersten sechs Monaten zeigt eine Umfrage: Die Zahl der Besucher ist sogar leicht gestiegen. „Die Leute bleiben länger, trinken einen Kaffee und gehen danach noch in ein zweites Geschäft“, sagt Buchhändler Peter Grimm.\n\nNicht alle sind zufrieden. Ältere Menschen und Familien mit kleinen Kindern finden den Weg mit dem Bus manchmal anstrengend. Die Stadt will deshalb ab Herbst einen kleinen Elektrobus anbieten, der direkt vor die Geschäfte fährt.",
            items: [
              ["Am Samstag …", ["dürfen keine Autos in die Innenstadt fahren.", "kostet der Bus doppelt so viel.", "sind die Geschäfte in der Innenstadt geschlossen."], 0],
              ["Die Umfrage zeigt, dass …", ["weniger Kunden in die Stadt kommen.", "etwas mehr Menschen in die Innenstadt kommen.", "die Geschäftsleute Angst haben."], 1],
              ["Für ältere Menschen …", ["gibt es schon einen Elektrobus.", "ist der Bus kostenlos.", "soll es bald ein zusätzliches Angebot geben."], 2]] }] },
      { n: 3, min: 10, title: "Anzeigen", instr: "Lesen Sie die Situationen 13 bis 19 und die Anzeigen a bis j. Welche Anzeige passt zu welcher Situation? Sie können jede Anzeige nur einmal wählen. Für eine Situation gibt es keine passende Anzeige. In diesem Fall wählen Sie 0.",
        list: [
          ["a", "Sprachcafé international: Jeden Donnerstag ab 19 Uhr im Café Mondo. Deutsch, Englisch, Spanisch – sprechen Sie mit Muttersprachlern. Eintritt frei, ein Getränk bitte bestellen."],
          ["b", "Gitarrenunterricht für Anfänger und Fortgeschrittene. Einzelstunden bei Ihnen zu Hause, auch am Wochenende. 25 € pro Stunde."],
          ["c", "Fahrradwerkstatt zum Selbermachen: Werkzeug und Tipps gratis, Ersatzteile zum Einkaufspreis. Samstags 10–16 Uhr, Hinterhof Gartenstraße 8."],
          ["d", "Wir suchen Aushilfen für unser Eiscafé am See, Juni bis September, auch für Schüler ab 16 Jahren. Bewerbung bitte persönlich."],
          ["e", "Kochkurs „Schnell und gesund“: vier Abende, jeweils Mittwoch 18–21 Uhr, für Berufstätige mit wenig Zeit. Kursgebühr 80 € inkl. Lebensmittel."],
          ["f", "Second-Hand-Markt für Kinderkleidung und Spielzeug, Sonntag 9–14 Uhr in der Turnhalle der Lindenschule."],
          ["g", "Nachhilfe in Mathematik und Physik durch Lehramtsstudentin. Klassen 5 bis 10, online oder bei uns im Lernzentrum."],
          ["h", "Wanderclub Schwarzwald: geführte Touren für Senioren, langsames Tempo, Rückfahrt mit dem Bus. Anmeldung im Rathaus."],
          ["i", "Computer-Grundkurs für Menschen über 60: E-Mails schreiben, im Internet suchen, Fotos verschicken. Kleine Gruppen, viel Geduld."],
          ["j", "Möbel abzugeben: gut erhaltenes Sofa und Schreibtisch, nur Selbstabholung, gegen eine kleine Spende für das Tierheim."]],
        blocks: [{ items: [
          ["Ihre Großmutter möchte lernen, wie man Fotos per E-Mail schickt.", "i"],
          ["Ein Kollege möchte nach der Arbeit lernen, wie man einfache Gerichte kocht.", "e"],
          ["Ihr Fahrrad hat einen Platten und Sie möchten es selbst reparieren.", "c"],
          ["Ihre Nichte (17) sucht einen Ferienjob.", "d"],
          ["Sie möchten Ihr Spanisch verbessern, aber nicht viel Geld ausgeben.", "a"],
          ["Ihr Sohn hat Probleme in Chemie und braucht Hilfe.", "0"],
          ["Sie ziehen in Ihre erste Wohnung und haben wenig Geld für Möbel.", "j"]] }] },
      { n: 4, min: 15, title: "Leserbriefe", instr: "Lesen Sie die Texte 20 bis 26. Wählen Sie: Ist die Person für ein Handyverbot an Schulen?", opts: ["Ja", "Nein"],
        blocks: [{ head: "In einer Zeitschrift lesen Sie Kommentare zu einem Artikel über ein Handyverbot an Schulen.", items: [
          ["20 · Lena, 34: Mein Sohn schaut auch in der Pause nur auf sein Handy. Früher haben die Kinder auf dem Schulhof gespielt und miteinander geredet. Ein Verbot würde ihnen helfen, wieder Kontakt zu anderen zu haben.", 0],
          ["21 · Mehmet, 41: Verbote bringen nichts. Die Schüler müssen lernen, vernünftig mit dem Handy umzugehen, und das lernen sie nicht, wenn man es einfach wegnimmt.", 1],
          ["22 · Ines, 52, Lehrerin: Im Unterricht ist das Handy ein Problem, weil die Schüler ständig Nachrichten lesen. Ich habe sehr gute Erfahrungen gemacht, seit an unserer Schule die Handys morgens in einer Box bleiben.", 0],
          ["23 · Tom, 16: Ich brauche mein Handy für den Busplan und um meinen Eltern zu sagen, wann ich nach Hause komme. Außerdem benutzen wir es oft im Unterricht für Recherchen. Ein Verbot wäre total unpraktisch.", 1],
          ["24 · Brigitte, 67: Als Oma mache ich mir Sorgen. Die Kinder können sich kaum noch konzentrieren. Ich finde, in der Schule sollte man lernen und nicht chatten. Deshalb: Handys aus, zumindest bis zum Schulschluss.", 0],
          ["25 · Karim, 29: Natürlich gibt es Probleme, aber die Lösung ist mehr Medienunterricht, nicht ein Verbot. Wer soll das überhaupt kontrollieren?", 1],
          ["26 · Sabine, 45: Seit unsere Tochter in der Schule kein Handy mehr benutzen darf, sind ihre Noten besser geworden und sie ist viel entspannter. Ich kann es allen Schulen nur empfehlen.", 0]] }] },
      { n: 5, min: 10, title: "Hausordnung", instr: "Lesen Sie die Aufgaben 27 bis 30 und den Text dazu. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.",
        blocks: [{ head: "Sie wohnen im Studentenwohnheim „Am Park“ und lesen die Hausordnung.", text:
          "1. Ruhezeiten: Von 22 bis 7 Uhr sowie sonntags ganztägig bitte keine laute Musik. Partys in den Gemeinschaftsräumen sind bis 24 Uhr erlaubt, wenn sie eine Woche vorher beim Hausmeister angemeldet werden.\n2. Küche: Jede Etage hat eine Gemeinschaftsküche. Bitte räumen Sie Ihr Geschirr sofort nach dem Essen weg. Lebensmittel im Kühlschrank müssen mit Namen und Zimmernummer beschriftet sein. Unbeschriftete Lebensmittel werden jeden Freitag entsorgt.\n3. Müll: Papier, Plastik und Restmüll werden getrennt. Die Container stehen hinter dem Haus. Glas bringen Sie bitte zum Container an der Bushaltestelle.\n4. Gäste: Gäste dürfen höchstens drei Nächte bleiben. Für längere Besuche brauchen Sie eine Erlaubnis der Verwaltung.\n5. Fahrräder: Fahrräder dürfen nicht im Treppenhaus oder in den Zimmern abgestellt werden. Nutzen Sie den Fahrradkeller (Schlüssel beim Hausmeister).",
          items: [
            ["Wenn Sie im Gemeinschaftsraum feiern möchten, …", ["müssen Sie die Party vorher anmelden.", "darf die Musik nicht laut sein.", "muss die Party um 22 Uhr enden."], 0],
            ["Lebensmittel ohne Namen …", ["darf jeder benutzen.", "werden einmal pro Woche weggeworfen.", "müssen in Ihrem Zimmer bleiben."], 1],
            ["Leere Flaschen …", ["kommen in den Container hinter dem Haus.", "bringt man zur Bushaltestelle.", "gibt man beim Hausmeister ab."], 1],
            ["Ihre Schwester möchte Sie eine Woche besuchen. Sie …", ["müssen das bei der Verwaltung erlauben lassen.", "müssen nichts tun.", "müssen den Hausmeister informieren."], 0]] }] }] },

    hoeren: { min: 40, teile: [
      { n: 1, title: "Kurze Texte", instr: "Sie hören fünf kurze Texte. Sie hören jeden Text zweimal. Zu jedem Text lösen Sie zwei Aufgaben.", plays: 2, opts: RF,
        blocks: [
          { head: "Text 1 · Nachricht auf dem Anrufbeantworter", text: "Hallo Frau Becker, hier ist die Praxis Dr. Lorenz. Sie haben morgen um zehn Uhr einen Termin bei uns. Leider ist Dr. Lorenz krank. Wir können Ihnen einen neuen Termin am Donnerstag um halb neun oder am Freitag um vierzehn Uhr anbieten. Bitte rufen Sie uns bis heute Abend zurück. Vielen Dank!",
            items: [["Frau Becker soll morgen nicht in die Praxis kommen.", 0], ["Welcher Termin ist möglich?", ["Donnerstag, 8:30 Uhr", "Freitag, 10 Uhr", "Donnerstag, 14 Uhr"], 0]] },
          { head: "Text 2 · Durchsage am Bahnhof", text: "Achtung, eine Information zum Regionalexpress nach Hannover, planmäßige Abfahrt 15 Uhr 12. Wegen einer Störung am Gleis fährt der Zug heute nicht von Gleis 4, sondern von Gleis 7 ab. Die Abfahrt verzögert sich um circa zehn Minuten. Wir bitten um Entschuldigung.",
            items: [["Der Zug nach Hannover fällt aus.", 1], ["Von welchem Gleis fährt der Zug?", ["Gleis 4", "Gleis 7", "Gleis 12"], 1]] },
          { head: "Text 3 · Radio: Veranstaltungstipp", text: "Und hier noch unser Tipp fürs Wochenende: Im Stadtpark findet am Samstag das Fest der Kulturen statt. Ab elf Uhr gibt es Musik, Tanz und Essen aus über zwanzig Ländern. Der Eintritt ist frei. Für Kinder gibt es ein eigenes Programm mit Theater und Malaktionen. Bei Regen findet das Fest in der Stadthalle statt.",
            items: [["Man muss für das Fest bezahlen.", 1], ["Was passiert bei schlechtem Wetter?", ["Das Fest fällt aus.", "Das Fest wird verschoben.", "Das Fest findet in einem Gebäude statt."], 2]] },
          { head: "Text 4 · Information für eine Reisegruppe", text: "So, liebe Gäste, wir sind gleich in Heidelberg. Sie haben jetzt drei Stunden Freizeit. Um vierzehn Uhr treffen wir uns alle wieder hier am Bus. Bitte seien Sie pünktlich, denn um fünfzehn Uhr beginnt unsere Führung im Schloss. Wenn Sie etwas essen möchten: In der Hauptstraße gibt es viele Restaurants. Und vergessen Sie Ihren Regenschirm nicht!",
            items: [["Die Gäste haben am Vormittag freie Zeit.", 0], ["Wann beginnt die Führung?", ["um 14 Uhr", "um 15 Uhr", "in drei Stunden"], 1]] },
          { head: "Text 5 · Wetterbericht", text: "Und nun das Wetter für morgen: Im Norden bleibt es den ganzen Tag bewölkt, aber trocken. Im Süden scheint am Vormittag die Sonne, am Nachmittag kommen dann Gewitter. Die Temperaturen liegen zwischen achtzehn Grad an der Küste und sechsundzwanzig Grad in Bayern.",
            items: [["Im Norden regnet es morgen.", 1], ["Wie wird das Wetter im Süden am Nachmittag?", ["sonnig", "bewölkt und trocken", "Es gibt Gewitter."], 2]] }] },
      { n: 2, title: "Führung", instr: "Sie hören einen Text. Sie hören den Text einmal. Dazu lösen Sie fünf Aufgaben.", plays: 1,
        blocks: [{ head: "Sie nehmen an einer Führung durch eine Schokoladenfabrik teil.", text: "Herzlich willkommen in der Schokoladenfabrik Brandt! Ich bin Frau Vogel und begleite Sie heute durch unser Haus. Die Führung dauert ungefähr eine Stunde. Zuerst gehen wir in unser kleines Museum. Dort sehen Sie, wie man vor hundert Jahren Schokolade gemacht hat. Danach besuchen wir die Produktion. Bitte ziehen Sie dort die weißen Mäntel an, die am Eingang hängen, und fotografieren Sie nicht – das ist leider aus hygienischen Gründen verboten. Im Moment ist eine Maschine kaputt, deshalb können wir heute nur zwei von drei Hallen besichtigen. Zum Schluss kommen wir in unseren Laden. Dort dürfen Sie alle Sorten probieren, und mit Ihrer Eintrittskarte bekommen Sie zehn Prozent Rabatt. Haben Sie noch Fragen? Nein? Dann gehen wir los!",
          items: [
            ["Was sehen die Besucher zuerst?", ["den Laden", "ein Museum", "die Produktion"], 1],
            ["In der Produktion …", ["muss man spezielle Kleidung tragen.", "darf man Fotos machen.", "bekommt man Schokolade."], 0],
            ["Heute …", ["ist die Fabrik geschlossen.", "kann man nicht alle Hallen besichtigen.", "dauert die Führung länger."], 1],
            ["Im Laden …", ["muss man die Eintrittskarte zeigen, um hineinzukommen.", "kann man Schokolade probieren.", "gibt es heute keine Schokolade."], 1],
            ["Mit der Eintrittskarte …", ["ist die Schokolade billiger.", "bekommt man ein Geschenk.", "kann man noch einmal kommen."], 0]] }] },
      { n: 3, title: "Gespräch", instr: "Sie hören ein Gespräch. Sie hören das Gespräch einmal. Dazu lösen Sie sieben Aufgaben. Sind die Aussagen richtig oder falsch?", plays: 1, opts: RF,
        blocks: [{ head: "Sie sind im Bus und hören, wie sich zwei Freunde unterhalten.", text: "Mia: Hey Lukas, wie war dein Umzug? Lukas: Anstrengend! Wir waren am Samstag von acht bis zwanzig Uhr beschäftigt. Aber meine Brüder haben geholfen, sonst hätte ich das nie geschafft. Mia: Und wie ist die neue Wohnung? Lukas: Super. Sie ist größer als die alte und hat einen Balkon. Nur die Küche ist ziemlich klein. Mia: Ist sie weit von der Arbeit weg? Lukas: Nein, im Gegenteil. Früher bin ich vierzig Minuten mit der U-Bahn gefahren, jetzt fahre ich zehn Minuten mit dem Fahrrad. Mia: Toll! Und die Miete? Lukas: Die ist leider etwas höher. Aber ich spare ja das Geld für die Monatskarte. Mia: Stimmt. Machst du eine Einweihungsparty? Lukas: Ja, aber erst im nächsten Monat. Im Moment stehen überall noch Kartons. Ich schicke dir eine Einladung.",
          items: [
            ["Lukas ist allein umgezogen.", 1],
            ["Die neue Wohnung hat einen Balkon.", 0],
            ["Die Küche ist größer als in der alten Wohnung.", 1],
            ["Lukas wohnt jetzt näher an seiner Arbeit.", 0],
            ["Lukas fährt jetzt mit der U-Bahn zur Arbeit.", 1],
            ["Die neue Wohnung ist teurer.", 0],
            ["Die Party ist am nächsten Wochenende.", 1]] }] },
      { n: 4, title: "Diskussion", instr: "Sie hören eine Diskussion. Sie hören die Diskussion zweimal. Dazu lösen Sie acht Aufgaben. Wer sagt was?", plays: 2, opts: ["Moderatorin", "Herr Klein", "Frau Aydin"],
        blocks: [{ head: "Die Moderatorin der Sendung „Kontrovers“ diskutiert mit Herrn Klein, Busfahrer, und Frau Aydin, Studentin, über das Thema: Soll der öffentliche Nahverkehr kostenlos sein?", text: "Moderatorin: Willkommen bei „Kontrovers“! Heute geht es um die Frage, ob Busse und Bahnen kostenlos sein sollen. Viele Städte denken darüber nach. Herr Klein, Sie sind Busfahrer. Was meinen Sie? Herr Klein: Ich finde die Idee auf den ersten Blick schön, aber wer soll das bezahlen? Wenn die Fahrgäste nichts mehr zahlen, fehlt sehr viel Geld. Dann wird am Ende bei den Fahrern und bei der Technik gespart. Frau Aydin: Das sehe ich anders. Das Geld kann man über Steuern bekommen. Wenn weniger Menschen mit dem Auto fahren, spart die Stadt auch Geld, zum Beispiel für Straßen und Parkplätze. Moderatorin: Aber würden die Leute wirklich ihr Auto stehen lassen? Frau Aydin: Ich glaube schon. Viele junge Leute haben kein Auto mehr. Für sie ist der Preis das wichtigste Argument. Herr Klein: Ich bin nicht sicher. Viele fahren Auto, weil der Bus zu selten kommt, nicht weil er zu teuer ist. Man sollte zuerst mehr Busse anbieten. Moderatorin: Also lieber ein besseres Angebot als ein kostenloses? Herr Klein: Genau. Und schon jetzt sind die Busse morgens total voll. Wenn sie kostenlos sind, wird es noch schlimmer. Frau Aydin: Das stimmt, aber dann muss man eben beides machen: mehr Busse und günstigere Tickets. Moderatorin: Vielen Dank Ihnen beiden.",
          items: [
            ["Viele Städte überlegen, ob Busse kostenlos sein sollen.", 0],
            ["Es ist unklar, woher das Geld kommen soll.", 1],
            ["Man könnte das Angebot über Steuern finanzieren.", 2],
            ["Die Stadt spart Geld, wenn weniger Autos fahren.", 2],
            ["Für junge Menschen ist der Preis entscheidend.", 2],
            ["Viele fahren mit dem Auto, weil die Busse nicht oft genug fahren.", 1],
            ["Am Morgen gibt es schon jetzt zu wenig Platz in den Bussen.", 1],
            ["Man sollte das Angebot verbessern und die Preise senken.", 2]] }] }] },

    schreiben: { min: 60, aufgaben: [
      { n: 1, min: 20, words: 80, register: "informell", title: "E-Mail an einen Freund",
        prompt: "Sie haben am Wochenende ein Konzert in einer anderen Stadt besucht. Ihr Freund Felix konnte nicht mitkommen.",
        points: ["Beschreiben Sie: Wie war das Konzert?", "Begründen Sie: Warum sind Sie erst spät nach Hause gekommen?", "Machen Sie einen Vorschlag für ein Treffen."],
        check: ["Anrede und Gruß passen (Lieber Felix, … Viele Grüße)", "alle drei Punkte bearbeitet", "Sätze verbunden (weil, deshalb, dann, aber)", "circa 80 Wörter"] },
      { n: 2, min: 25, words: 80, register: "neutral", title: "Diskussionsbeitrag",
        prompt: "Sie haben im Fernsehen eine Sendung zum Thema „Sollen Kinder schon in der Grundschule ein Smartphone haben?“ gesehen. Im Online-Gästebuch der Sendung lesen Sie folgende Meinung: „Ein eigenes Handy gibt Kindern Sicherheit. Die Eltern können sie immer erreichen.“ (Martin)",
        points: ["Schreiben Sie nun Ihre Meinung (circa 80 Wörter)."],
        check: ["eigene Meinung klar formuliert (Ich finde / Meiner Meinung nach …)", "auf Martins Meinung reagiert", "mindestens ein Grund oder Beispiel", "circa 80 Wörter"] },
      { n: 3, min: 15, words: 40, register: "formell", title: "E-Mail an eine Person, die Sie nicht gut kennen",
        prompt: "Ihr Deutschkurs bei Frau Schulz beginnt nächste Woche. Sie können zur ersten Stunde nicht kommen.",
        points: ["Schreiben Sie Frau Schulz eine E-Mail. Entschuldigen Sie sich höflich und berichten Sie, warum Sie nicht kommen können."],
        check: ["höfliche Anrede und Gruß (Sehr geehrte Frau Schulz, … Mit freundlichen Grüßen)", "Entschuldigung und Grund genannt", "Sie-Form", "circa 40 Wörter"] }] },

    sprechen: { min: 15, prep: 15, aufgaben: [
      { n: 1, speak: 180, title: "Gemeinsam etwas planen", partner: true,
        prompt: "Eine Freundin aus Ihrem Deutschkurs hat bald Geburtstag. Sie möchten mit Ihrem Gesprächspartner / Ihrer Gesprächspartnerin eine Überraschung planen.",
        points: ["Wann feiern?", "Wo feiern?", "Wen einladen?", "Geschenk?", "Essen und Getränke?", "Wer macht was?"],
        check: ["Vorschläge gemacht (Wir könnten … / Wie wäre es mit …?)", "auf Vorschläge reagiert (Gute Idee! / Ich weiß nicht, …)", "gemeinsam entschieden"] },
      { n: 2, speak: 180, title: "Ein Thema präsentieren", partner: false,
        prompt: "Sie sollen Ihren Zuhörern ein Thema präsentieren: „Arbeiten im Homeoffice?“ Ihre Präsentation hat fünf Teile (Folien).",
        points: ["Folie 1: Stellen Sie Ihr Thema vor. Erklären Sie den Inhalt und die Struktur Ihrer Präsentation.", "Folie 2: Berichten Sie von Ihrer Situation oder einem Erlebnis im Zusammenhang mit dem Thema.", "Folie 3: Berichten Sie von der Situation in Ihrem Heimatland und geben Sie Beispiele.", "Folie 4: Nennen Sie die Vor- und Nachteile und sagen Sie dazu Ihre Meinung. Geben Sie auch Beispiele.", "Folie 5: Beenden Sie Ihre Präsentation und bedanken Sie sich bei den Zuhörern."],
        check: ["alle fünf Folien bearbeitet", "Einleitung und Schluss (Mein Thema ist … / Vielen Dank fürs Zuhören)", "Vor- und Nachteile mit Beispielen", "frei gesprochen"] },
      { n: 3, speak: 120, title: "Über ein Thema sprechen", partner: true,
        prompt: "Nach Ihrer Präsentation: Reagieren Sie auf die Rückmeldung und Fragen der Prüfer/-innen und des Gesprächspartners. Nach der Präsentation Ihres Partners: Geben Sie eine Rückmeldung (z. B. wie Ihnen die Präsentation gefallen hat, was für Sie neu war) und stellen Sie eine Frage.",
        points: ["Rückmeldung geben", "eine passende Frage stellen", "Fragen zur eigenen Präsentation beantworten"],
        check: ["Rückmeldung zur Präsentation des Partners gegeben", "eine Frage gestellt", "auf Fragen reagiert"] }] }
  });
})();
