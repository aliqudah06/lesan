/* Certificate exam practice B1 – practice set 2 (original texts, same official structure as set 1). */
(function () {
  "use strict";
  const G = (window.LT_GOETHE = window.LT_GOETHE || { sets: {} });
  const RF = ["Richtig", "Falsch"];
  (G.sets.B1 = G.sets.B1 || []).push({ no: 2,
    level: "B1", title: "Zertifikatstraining B1 · Übungssatz 2",
    lesen: { min: 65, teile: [
      { n: 1, min: 10, title: "Blogeintrag", instr: "Lesen Sie den Text und die Aufgaben 1 bis 6 dazu. Sind die Aussagen richtig oder falsch?", opts: RF,
        blocks: [{ head: "Zwei Wochen auf dem Bauernhof – Tareks Reiseblog", text:
          "Liebe Leserinnen und Leser, ich bin wieder zu Hause! Viele haben mich gefragt, warum ich in meinem Urlaub ausgerechnet auf einem Bauernhof arbeiten wollte. Die Antwort ist einfach: Ich sitze das ganze Jahr im Büro vor dem Computer und wollte endlich einmal etwas mit meinen Händen machen.\n\nDer Hof liegt in einem kleinen Dorf in Bayern. Er gehört Familie Huber, die dort Kühe, Hühner und ein paar Ziegen hat. Für die Arbeit habe ich kein Geld bekommen, aber dafür ein Zimmer und drei Mahlzeiten am Tag. Mein Tag hat jeden Morgen um sechs Uhr angefangen. Zuerst mussten wir die Tiere füttern, danach habe ich im Garten Gemüse geerntet.\n\nAm Anfang war ich abends so müde, dass ich schon um neun Uhr ins Bett gegangen bin. Nach ein paar Tagen ging es aber besser. Besonders gut hat mir gefallen, dass wir immer alle zusammen gegessen haben. Frau Huber kocht fantastisch, und fast alles kommt direkt vom Hof.\n\nAm letzten Tag haben die Hubers ein kleines Fest für mich gemacht. Ich habe versprochen, dass ich nächstes Jahr wiederkomme – dann aber lieber im Frühling, weil es im August wirklich sehr heiß war.",
          items: [
            ["Tarek wollte im Urlaub einmal körperlich arbeiten.", 0],
            ["Tarek hat für seine Arbeit auf dem Hof Geld bekommen.", 1],
            ["Jeden Morgen hat Tarek zuerst im Garten gearbeitet.", 1],
            ["In den ersten Tagen war Tarek abends sehr müde.", 0],
            ["Die Familie hat die Mahlzeiten gemeinsam eingenommen.", 0],
            ["Tarek möchte im nächsten Jahr wieder im August kommen.", 1]] }] },
      { n: 2, min: 20, title: "Presseartikel", instr: "Lesen Sie die Texte aus der Presse und die Aufgaben 7 bis 12 dazu. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.",
        blocks: [
          { head: "Ein Kühlschrank für alle", text:
            "Auf dem Marktplatz in Göttingen steht seit dem Frühjahr ein ungewöhnlicher Kühlschrank. Jeder darf Lebensmittel hineinlegen, die er selbst nicht mehr braucht, und jeder darf sich etwas herausnehmen – kostenlos. Die Idee stammt von einer Gruppe Studentinnen, die sich über die vielen weggeworfenen Lebensmittel geärgert hat. „Ein Joghurt, der morgen abläuft, ist heute noch völlig in Ordnung“, sagt Mitgründerin Lea Brandt.\n\nDamit alles sauber bleibt, kontrollieren Freiwillige den Kühlschrank jeden Abend. Fleisch, Fisch und selbst gekochtes Essen sind aus hygienischen Gründen nicht erlaubt. Inzwischen machen auch zwei Bäckereien mit: Sie bringen jeden Abend das Brot, das sie nicht verkauft haben.",
            items: [
              ["Den Kühlschrank auf dem Marktplatz …", ["darf jeder benutzen.", "können nur Studenten benutzen.", "gibt es schon seit vielen Jahren."], 0],
              ["Lea Brandt findet, dass …", ["man abgelaufene Lebensmittel essen sollte.", "viele Lebensmittel zu früh weggeworfen werden.", "Joghurt nicht in den Kühlschrank gehört."], 1],
              ["Die Bäckereien …", ["verkaufen ihr Brot billiger.", "kontrollieren den Kühlschrank.", "geben übrig gebliebenes Brot ab."], 2]] },
          { head: "Schule beginnt später", text:
            "Ein Gymnasium in Hamburg probiert in diesem Schuljahr etwas Neues aus: Der Unterricht beginnt nicht mehr um acht, sondern erst um neun Uhr. Der Grund sind Studien, die zeigen, dass Jugendliche abends später müde werden und morgens mehr Schlaf brauchen als Erwachsene.\n\nNach den ersten drei Monaten sind die Lehrer zufrieden. „Die Schüler sind in der ersten Stunde viel wacher und machen besser mit“, sagt Schulleiterin Petra Sommer. Nicht alle Eltern finden die Idee gut. Wer früh zur Arbeit muss, kann seine Kinder nicht mehr zur Schule bringen. Für diese Familien bietet die Schule deshalb ab halb acht eine Betreuung in der Bibliothek an.",
            items: [
              ["Der Unterricht beginnt später, weil …", ["die Lehrer das wollten.", "Jugendliche morgens mehr Schlaf brauchen.", "die Busse später fahren."], 1],
              ["Die Schulleiterin sagt, dass die Schüler …", ["am Morgen aufmerksamer sind.", "länger in der Schule bleiben.", "weniger Hausaufgaben machen."], 0],
              ["Für Kinder von berufstätigen Eltern …", ["gibt es einen Bus.", "beginnt der Unterricht um acht.", "gibt es morgens eine Betreuung."], 2]] }] },
      { n: 3, min: 10, title: "Anzeigen", instr: "Lesen Sie die Situationen 13 bis 19 und die Anzeigen a bis j. Welche Anzeige passt zu welcher Situation? Sie können jede Anzeige nur einmal wählen. Für eine Situation gibt es keine passende Anzeige. In diesem Fall wählen Sie 0.", unused: 4,
        list: [
          ["a", "Schwimmkurs für Erwachsene: Keine Angst mehr vor dem Wasser! Kleine Gruppen, dienstags 19 Uhr im Hallenbad Nord."],
          ["b", "Umzugshilfe: Zwei starke Studenten helfen Ihnen beim Umzug. Mit eigenem Transporter. 30 € pro Stunde."],
          ["c", "Stadtführung auf Englisch und Spanisch, täglich 11 Uhr ab Rathaus. Dauer: 90 Minuten."],
          ["d", "Wir suchen Babysitter für zwei Abende pro Woche, nur mit Erfahrung. Familie Krüger, Tel. 0176 4455120"],
          ["e", "Repair-Café: Bringen Sie Ihre kaputten Toaster, Lampen und Radios mit! Ehrenamtliche helfen beim Reparieren. Jeden ersten Samstag im Monat."],
          ["f", "Theatergruppe sucht neue Mitspieler! Keine Vorkenntnisse nötig, Proben mittwochs 18 Uhr im Jugendhaus."],
          ["g", "Deutschkurs B1 am Wochenende: Samstag und Sonntag 9–13 Uhr, Volkshochschule, Prüfungsvorbereitung inklusive."],
          ["h", "Gebrauchte Fahrräder günstig zu verkaufen, alle mit neuen Bremsen und Licht. Werkstatt Rad & Tat."],
          ["i", "Hundefreunde aufgepasst: Wir suchen Menschen, die mit unseren Tierheim-Hunden spazieren gehen."],
          ["j", "Kochabend „Küche der Welt“: Jeden Monat stellt ein Teilnehmer ein Rezept aus seiner Heimat vor. Gemeindezentrum, Freitag 18 Uhr."]],
        blocks: [{ items: [
          ["Ihr Toaster funktioniert nicht mehr, aber Sie möchten keinen neuen kaufen.", "e"],
          ["Ihre Kollegin möchte endlich schwimmen lernen.", "a"],
          ["Sie arbeiten unter der Woche und möchten sich auf die B1-Prüfung vorbereiten.", "g"],
          ["Ein Freund liebt Tiere, kann aber in seiner Wohnung keinen Hund haben.", "i"],
          ["Sie ziehen nächsten Monat um und haben kein Auto.", "b"],
          ["Ihr Nachbar möchte Gitarre spielen lernen.", "0"],
          ["Sie möchten Leute kennenlernen und gern auf der Bühne stehen.", "f"]] }] },
      { n: 4, min: 15, title: "Leserbriefe", instr: "Lesen Sie die Texte 20 bis 26. Wählen Sie: Ist die Person dafür, dass Geschäfte auch am Sonntag öffnen?", opts: ["Ja", "Nein"],
        blocks: [{ head: "In einer Zeitung lesen Sie Kommentare zu der Frage, ob Geschäfte auch sonntags öffnen sollen.", items: [
          ["20 · Monika, 39: Ich arbeite die ganze Woche bis abends. Samstags sind die Geschäfte total voll. Am Sonntag könnte ich endlich in Ruhe einkaufen. Das wäre für mich eine große Erleichterung.", 0],
          ["21 · Jürgen, 58, Verkäufer: Ich arbeite schon jeden Samstag. Wenn ich auch noch sonntags arbeiten muss, sehe ich meine Familie gar nicht mehr. Der Sonntag sollte ein freier Tag bleiben.", 1],
          ["22 · Aylin, 24: In vielen Ländern ist das ganz normal, und niemand hat ein Problem damit. Ich verstehe nicht, warum das bei uns so streng geregelt ist. Man muss ja nicht hingehen, wenn man nicht will.", 0],
          ["23 · Pfarrer Lehmann, 61: Der Sonntag ist ein Tag für Ruhe, Familie und Gemeinschaft. Wenn alles offen ist, wird er zu einem ganz normalen Arbeitstag. Das wäre ein großer Verlust für unsere Gesellschaft.", 1],
          ["24 · Sven, 33, Ladenbesitzer: Ich verliere viele Kunden an das Internet, wo man rund um die Uhr bestellen kann. Wenn ich sonntags öffnen dürfte, hätte ich eine echte Chance.", 0],
          ["25 · Gabi, 46: Ich glaube nicht, dass die Leute dann mehr Geld ausgeben. Sie verteilen ihre Einkäufe nur anders. Für die Mitarbeiter wäre es aber viel stressiger. Ich bin dagegen.", 1],
          ["26 · Felix, 19, Student: Ich jobbe neben dem Studium im Supermarkt. Am Sonntag würde ich gern arbeiten, weil es dafür mehr Geld gibt. Für Studenten wäre das super.", 0]] }] },
      { n: 5, min: 10, title: "Kursregeln", instr: "Lesen Sie die Aufgaben 27 bis 30 und den Text dazu. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.",
        blocks: [{ head: "Sie besuchen einen Kurs an der Volkshochschule und lesen die Teilnahmebedingungen.", text:
          "1. Anmelden: Sie können sich online, am Telefon oder direkt im Büro anmelden. Sie haben Ihren Platz aber erst sicher, wenn Sie den Kurs bezahlt haben.\n2. Weniger bezahlen: Schüler, Studenten und Rentner zahlen 20 Prozent weniger. Bitte bringen Sie dafür einen Ausweis zur ersten Stunde mit.\n3. Absagen: Bis eine Woche vor dem ersten Kurstag können Sie kostenlos absagen. Danach müssen Sie die Hälfte des Preises bezahlen.\n4. Wenn eine Stunde ausfällt: Wenn eine Kursstunde nicht stattfinden kann, zum Beispiel weil die Lehrkraft krank ist, wird sie am Ende des Kurses nachgeholt. Wir informieren Sie per SMS.\n5. Zertifikat: Wenn Sie mindestens 80 Prozent der Stunden da waren, bekommen Sie am Ende ein Zertifikat.",
          items: [
            ["Die Anmeldung gilt, wenn …", ["Sie das Formular ausgefüllt haben.", "Sie die Gebühr bezahlt haben.", "Sie im Büro waren."], 1],
            ["Wer eine Ermäßigung möchte, …", ["muss einen Nachweis zeigen.", "muss sich online anmelden.", "bekommt die Hälfte zurück."], 0],
            ["Wenn die Lehrerin krank ist, …", ["bekommen Sie Geld zurück.", "findet die Stunde später statt.", "kommt eine andere Lehrerin."], 1],
            ["Eine Bescheinigung bekommen Sie, wenn Sie …", ["die Prüfung bestanden haben.", "fast alle Stunden besucht haben.", "die ganze Gebühr bezahlt haben."], 1]] }] }] },

    hoeren: { min: 40, teile: [
      { n: 1, title: "Kurze Texte", instr: "Sie hören fünf kurze Texte. Sie hören jeden Text zweimal. Zu jedem Text lösen Sie zwei Aufgaben.", plays: 2, opts: RF,
        blocks: [
          { head: "Text 1 · Nachricht auf der Mailbox", text: "Hallo Sara, hier ist Mama. Ich wollte nur sagen, dass Oma am Sonntag Geburtstag hat. Wir treffen uns um zwölf Uhr im Restaurant Adler, nicht bei Oma zu Hause, weil ihre Küche gerade renoviert wird. Kannst du bitte den Kuchen mitbringen? Ruf mich kurz zurück, ja? Tschüss!",
            items: [["Die Feier findet in Omas Wohnung statt.", 1], ["Was soll Sara mitbringen?", ["Blumen", "einen Kuchen", "ein Geschenk"], 1]] },
          { head: "Text 2 · Durchsage im Kaufhaus", text: "Liebe Kundinnen und Kunden, heute ist bei uns Familientag! In der dritten Etage bekommen Sie zehn Prozent auf alle Kinderkleidung. Und für unsere kleinen Gäste gibt es um fünfzehn Uhr ein Kasperletheater im Erdgeschoss. Wir wünschen Ihnen einen schönen Einkauf!",
            items: [["Heute ist Kinderkleidung günstiger.", 0], ["Wo findet das Theater statt?", ["in der dritten Etage", "im Erdgeschoss", "vor dem Kaufhaus"], 1]] },
          { head: "Text 3 · Radio: Verkehrsmeldung", text: "Und jetzt die Verkehrsmeldungen. Auf der A7 zwischen Kassel und Göttingen gibt es nach einem Unfall zwölf Kilometer Stau. Bitte fahren Sie, wenn möglich, über die B3. Die Polizei rechnet damit, dass die Autobahn erst gegen Abend wieder frei ist.",
            items: [["Auf der A7 gibt es einen langen Stau.", 0], ["Was empfiehlt das Radio?", ["eine andere Straße zu nehmen", "zu Hause zu bleiben", "langsam zu fahren"], 0]] },
          { head: "Text 4 · Information im Museum", text: "Liebe Besucherinnen und Besucher, das Museum schließt heute ausnahmsweise schon um sechzehn Uhr, weil am Abend eine Veranstaltung stattfindet. Die Ausstellung „Mode der 80er-Jahre“ können Sie noch bis Ende des Monats sehen. Taschen und Rucksäcke geben Sie bitte an der Garderobe ab.",
            items: [["Das Museum ist heute länger geöffnet.", 1], ["Was muss man mit Rucksäcken machen?", ["Man darf sie mitnehmen.", "Man muss sie abgeben.", "Man muss dafür bezahlen."], 1]] },
          { head: "Text 5 · Anruf beim Kundenservice", text: "Guten Tag, Sie sind mit dem Kundenservice von Telenet verbunden. Leider sind im Moment alle Mitarbeiter im Gespräch. Wenn Sie Fragen zu Ihrer Rechnung haben, drücken Sie die Eins. Bei technischen Problemen drücken Sie die Zwei. Sie können uns auch jederzeit eine E-Mail schreiben.",
            items: [["Man kann sofort mit einem Mitarbeiter sprechen.", 1], ["Welche Taste drückt man bei Fragen zur Rechnung?", ["die Eins", "die Zwei", "die Drei"], 0]] }] },
      { n: 2, title: "Stadtrundfahrt", instr: "Sie hören einen Text. Sie hören den Text einmal. Dazu lösen Sie fünf Aufgaben.", plays: 1,
        blocks: [{ head: "Sie machen eine Stadtrundfahrt mit dem Schiff in Hamburg.", text: "Moin und herzlich willkommen an Bord! Mein Name ist Kapitän Jensen. Unsere Rundfahrt durch den Hamburger Hafen dauert ungefähr eine Stunde. Wir fahren zuerst an den großen Containerschiffen vorbei – einige sind fast vierhundert Meter lang! Danach sehen wir die Elbphilharmonie, das neue Konzerthaus der Stadt. Wer Fotos machen möchte, geht am besten nach oben auf das Deck. Bitte bleiben Sie dort aber sitzen, wenn das Schiff schneller fährt. Getränke und kleine Snacks bekommen Sie unten an der Bar, leider nur gegen Bargeld. Am Ende der Fahrt halten wir an den Landungsbrücken. Von dort fahren Busse und die U-Bahn in die Innenstadt. Und jetzt: Leinen los!",
          items: [
            ["Was sehen die Gäste zuerst?", ["die Elbphilharmonie", "große Schiffe", "die Landungsbrücken"], 1],
            ["Wo kann man gut fotografieren?", ["oben auf dem Deck", "an der Bar", "am Eingang"], 0],
            ["Wenn das Schiff schnell fährt, sollen die Gäste …", ["nach unten gehen.", "sitzen bleiben.", "keine Fotos machen."], 1],
            ["An der Bar …", ["kann man nur bar bezahlen.", "gibt es keine Snacks.", "ist alles kostenlos."], 0],
            ["Nach der Fahrt …", ["fährt das Schiff zurück zum Start.", "kann man mit dem Bus in die Stadt fahren.", "gibt es eine Führung im Konzerthaus."], 1]] }] },
      { n: 3, title: "Gespräch", instr: "Sie hören ein Gespräch. Sie hören das Gespräch einmal. Dazu lösen Sie sieben Aufgaben. Sind die Aussagen richtig oder falsch?", plays: 1, opts: RF,
        blocks: [{ head: "Sie sind in der Mensa und hören, wie sich zwei Studierende unterhalten.", text: "Jana: Hallo Ben, du siehst müde aus! Ben: Bin ich auch. Ich habe gestern bis zwei Uhr nachts für die Statistikprüfung gelernt. Jana: Wann ist die denn? Ben: Übermorgen. Und ich verstehe immer noch nicht alles. Jana: Warum fragst du nicht Herrn Kraus? Er hat doch jeden Donnerstag Sprechstunde. Ben: Ja, aber da ist es immer so voll. Jana: Dann komm doch zu unserer Lerngruppe. Wir treffen uns heute um vier in der Bibliothek. Paul erklärt richtig gut. Ben: Echt? Das wäre super. Muss ich etwas mitbringen? Jana: Nur deine Fragen. Und vielleicht Kekse, Paul isst beim Lernen immer etwas Süßes. Ben: Kein Problem. Danke, Jana! Jana: Gern. Aber heute Nacht schläfst du, okay?",
          items: [
            ["Ben hat in der letzten Nacht wenig geschlafen.", 0],
            ["Die Prüfung ist morgen.", 1],
            ["Herr Kraus hat montags Sprechstunde.", 1],
            ["In der Sprechstunde sind oft viele Studenten.", 0],
            ["Die Lerngruppe trifft sich in der Bibliothek.", 0],
            ["Ben soll Bücher mitbringen.", 1],
            ["Jana rät Ben, heute früh schlafen zu gehen.", 0]] }] },
      { n: 4, title: "Diskussion", instr: "Sie hören eine Diskussion. Sie hören die Diskussion zweimal. Dazu lösen Sie acht Aufgaben. Wer sagt was?", plays: 2, opts: ["Moderator", "Frau Lenz", "Herr Okafor"],
        blocks: [{ head: "Der Moderator der Sendung „Pro und Contra“ diskutiert mit Frau Lenz, Tierärztin, und Herrn Okafor, Vater von zwei Kindern, über das Thema: Sollen Kinder ein Haustier haben?", text: "Moderator: Guten Abend und willkommen zu „Pro und Contra“! Heute sprechen wir über Haustiere für Kinder. Viele Kinder wünschen sich einen Hund oder eine Katze. Herr Okafor, Ihre Kinder auch? Herr Okafor: Oh ja, seit Jahren! Letzten Sommer haben wir dann eine Katze aus dem Tierheim geholt. Und ich muss sagen: Meine Kinder sind viel verantwortungsvoller geworden. Sie füttern die Katze jeden Tag ohne Probleme. Frau Lenz: Das ist schön. Aber ich erlebe in meiner Praxis leider oft das Gegenteil. Nach ein paar Wochen haben die Kinder keine Lust mehr, und die ganze Arbeit bleibt bei den Eltern. Moderator: Was sollten Eltern also vorher überlegen? Frau Lenz: Vor allem, ob sie selbst bereit sind, sich um das Tier zu kümmern. Ein Hund lebt fünfzehn Jahre! Und die Kosten für Futter und Tierarzt sind höher, als viele denken. Herr Okafor: Das stimmt. Wir haben vorher genau gerechnet. Moderator: Und welches Tier ist für Kinder am besten? Frau Lenz: Für kleinere Kinder eignen sich Meerschweinchen oder Kaninchen, aber nie allein, denn sie brauchen andere Tiere. Herr Okafor: Ich finde, Katzen sind ideal, weil sie nicht so viel Arbeit machen wie ein Hund. Moderator: Vielen Dank für das Gespräch!",
          items: [
            ["Viele Kinder möchten gern ein Tier haben.", 0],
            ["Das Tier kommt aus dem Tierheim.", 2],
            ["Die Kinder haben durch das Tier gelernt, Verantwortung zu übernehmen.", 2],
            ["Oft verlieren Kinder schnell das Interesse am Tier.", 1],
            ["Eltern müssen bereit sein, selbst für das Tier zu sorgen.", 1],
            ["Ein Haustier kostet mehr Geld, als man denkt.", 1],
            ["Manche Tiere sollte man nicht allein halten.", 1],
            ["Katzen brauchen weniger Pflege als Hunde.", 2]] }] }] },

    schreiben: { min: 60, aufgaben: [
      { n: 1, min: 20, words: 80, register: "informell", title: "E-Mail an eine Freundin",
        prompt: "Sie sind vor zwei Wochen in eine neue Stadt umgezogen. Ihre Freundin Nina möchte wissen, wie es Ihnen geht.",
        points: ["Beschreiben Sie: Wie gefällt Ihnen die neue Wohnung?", "Begründen Sie: Was ist an der neuen Stadt besser oder schlechter?", "Machen Sie Nina einen Vorschlag für einen Besuch."],
        check: ["Anrede und Gruß passen (Liebe Nina, … Viele Grüße)", "alle drei Punkte bearbeitet", "Sätze verbunden (weil, deshalb, aber, dann)", "circa 80 Wörter"] },
      { n: 2, min: 25, words: 80, register: "neutral", title: "Diskussionsbeitrag",
        prompt: "Sie haben im Radio eine Sendung zum Thema „Sollte man in der Freizeit Sport machen müssen?“ gehört. Im Online-Gästebuch der Sendung lesen Sie folgende Meinung: „Sport ist wichtig für die Gesundheit. Aber jeder soll selbst entscheiden, was er in seiner Freizeit macht.“ (Claudia)",
        points: ["Schreiben Sie nun Ihre Meinung (circa 80 Wörter)."],
        check: ["eigene Meinung klar formuliert", "auf Claudias Meinung reagiert", "mindestens ein Grund oder Beispiel", "circa 80 Wörter"] },
      { n: 3, min: 15, words: 40, register: "formell", title: "E-Mail an Ihren Vermieter",
        prompt: "In Ihrer Wohnung funktioniert die Heizung seit drei Tagen nicht. Ihr Vermieter heißt Herr Wagner.",
        points: ["Schreiben Sie Herrn Wagner eine E-Mail. Beschreiben Sie das Problem höflich und bitten Sie um einen Termin für die Reparatur."],
        check: ["höfliche Anrede und Gruß (Sehr geehrter Herr Wagner, … Mit freundlichen Grüßen)", "Problem beschrieben und um einen Termin gebeten", "Sie-Form", "circa 40 Wörter"] }] },

    sprechen: { min: 15, prep: 15, aufgaben: [
      { n: 1, speak: 180, title: "Gemeinsam etwas planen", partner: true,
        prompt: "Ihr Deutschkurs möchte am Ende des Semesters einen Ausflug machen. Sie sollen mit Ihrem Gesprächspartner / Ihrer Gesprächspartnerin den Ausflug planen.",
        points: ["Wohin fahren?", "Wann losfahren?", "Wie hinkommen?", "Was kostet es?", "Was mitnehmen?", "Wer organisiert was?"],
        check: ["Vorschläge gemacht", "auf Vorschläge reagiert", "gemeinsam entschieden"] },
      { n: 2, speak: 180, title: "Ein Thema präsentieren", partner: false,
        prompt: "Sie sollen Ihren Zuhörern ein Thema präsentieren: „Online-Shopping – praktisch oder problematisch?“ Ihre Präsentation hat fünf Teile (Folien).",
        points: ["Folie 1: Stellen Sie Ihr Thema vor. Erklären Sie den Inhalt und die Struktur Ihrer Präsentation.", "Folie 2: Berichten Sie von Ihrer Situation oder einem Erlebnis im Zusammenhang mit dem Thema.", "Folie 3: Berichten Sie von der Situation in Ihrem Heimatland und geben Sie Beispiele.", "Folie 4: Nennen Sie die Vor- und Nachteile und sagen Sie dazu Ihre Meinung. Geben Sie auch Beispiele.", "Folie 5: Beenden Sie Ihre Präsentation und bedanken Sie sich bei den Zuhörern."],
        check: ["alle fünf Folien bearbeitet", "Einleitung und Schluss", "Vor- und Nachteile mit Beispielen", "frei gesprochen"] },
      { n: 3, speak: 120, title: "Über ein Thema sprechen", partner: true,
        prompt: "Nach Ihrer Präsentation: Reagieren Sie auf die Rückmeldung und Fragen der Prüfer/-innen und des Gesprächspartners. Nach der Präsentation Ihres Partners: Geben Sie eine Rückmeldung und stellen Sie eine Frage.",
        points: ["Rückmeldung geben", "eine passende Frage stellen", "Fragen zur eigenen Präsentation beantworten"],
        check: ["Rückmeldung gegeben", "eine Frage gestellt", "auf Fragen reagiert"] }] }
  });
})();
