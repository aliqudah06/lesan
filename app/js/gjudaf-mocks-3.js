/* Lesan – GJUDaF Übungstest 3. Original practice material written for this app in the format of the GJUDaF
   (German Jordanian University): Leseverstehen 3 Texte / 30 Items / 60 Min., Hörverstehen 3 Texte / 25 Items / ca. 40 Min.,
   Schriftlicher Ausdruck 1 Text / 60 Min., Mündlicher Ausdruck 5 Aufgaben / ca. 30 Min.
   Same format and scoring as Übungstest 1 and 2, other topics. No text is taken from any official or
   published training material. All statistics are fictitious. Loads after js/gjudaf-mocks-2.js. */
(function () {
  const T = window.LT_TESTDAF; if (!T) return;
  const C = (en, ar, de) => ({ en, ar, de });

  T.mocks = T.mocks || [];
  T.mocks.push({
    id: "G3", exam: "gjudaf",
    title: "GJUDaF · Übungstest 3",
    note: C("Original practice test in the GJUDaF format (German Jordanian University), written for Lesan. Not an official GJU exam.",
      "اختبار تدريبي أصلي بصيغة GJUDaF (الجامعة الألمانية الأردنية)، كُتب لِلِسان. ليس امتحانًا رسميًا من الجامعة.",
      "Originaler Übungstest im GJUDaF-Format (German Jordanian University), für Lesan geschrieben. Keine offizielle GJU-Prüfung."),

    /* ------------------------------------------------------------ Leseverstehen */
    lv: { minutes: 60, parts: [
      { id: "LV1", kind: "match", minutes: 10, title: "Lesetext 1: Freizeit und Arbeit in der Stadt",
        instructions: "Lesen Sie zuerst die Aufgaben 1–10 und dann die Anzeigen A–H. Welche Anzeige passt zu welcher Person? Jede Anzeige kann nur einmal gewählt werden. Für zwei Personen gibt es keine passende Anzeige. Schreiben Sie dann „0“.",
        options: [
          { key: "A", title: "Kino im Original", text: "Jeden Mittwoch um 20 Uhr zeigt das Uni-Kino einen Film in der Originalsprache mit deutschen Untertiteln. Studierende zahlen nur fünf Euro. Vor dem Film gibt es eine kurze Einführung, danach kann man im Foyer über den Film sprechen." },
          { key: "B", title: "Stadtführung für Neue", text: "Sie sind neu in der Stadt und möchten wissen, was hinter den alten Mauern steckt? Jeden Samstag um 11 Uhr führen Studierende der Geschichte kostenlos durch die Altstadt. Die Führung dauert zwei Stunden, wird langsam und deutlich gesprochen und endet in einem Café." },
          { key: "C", title: "Improtheater", text: "Spontan reden, ohne Text und ohne Vorbereitung: Unsere Theatergruppe trifft sich dienstags um 20 Uhr im Studierendenhaus. Sie brauchen keine Erfahrung. Wir spielen kleine Szenen und üben, auf unerwartete Situationen schnell zu reagieren." },
          { key: "D", title: "Wandern mit dem Regionalzug", text: "Etwa einmal im Monat fährt unsere Wandergruppe sonntags mit dem Regionalzug in die Umgebung. Die Gruppenkarte kostet 9 Euro, das Mittagessen bringt jeder selbst mit. Die Strecken sind zwischen 10 und 15 Kilometer lang. Anmeldung bis Freitag per E-Mail." },
          { key: "E", title: "Schreibberatung", text: "Das Schreibzentrum hilft Ihnen bei Seminararbeiten. In einem persönlichen Gespräch von 30 Minuten besprechen wir Aufbau und Sprache Ihres Textes. Termine buchen Sie online. Bitte schicken Sie uns Ihren Text einen Tag vorher." },
          { key: "F", title: "Bücherbörse", text: "Zum Semesterbeginn verkaufen ältere Studierende im Foyer der Mensa ihre gebrauchten Lehrbücher, oft für die Hälfte des Neupreises. Die Börse hat montags bis freitags von 10 bis 15 Uhr geöffnet. Eine Bezahlung ist nur in bar möglich." },
          { key: "G", title: "Ferienjob-Messe", text: "Unternehmen aus der Region stellen am 14. Mai im großen Hörsaal ihre Ferienjobs und Praktika vor. Es gibt auch einen Check für Ihren Lebenslauf. Der Eintritt ist frei, eine Anmeldung ist nicht nötig." },
          { key: "H", title: "Schachclub", text: "Sie spielen gern Schach und suchen Partner? Der Schachclub trifft sich montags um 18 Uhr im Café am Campus. Anfänger sind herzlich willkommen, Spielbretter sind vorhanden." },
        ],
        items: [
          { id: "G3-LV1-1", text: "Eine Studentin ist erst seit einer Woche in der Stadt und möchte die Altstadt und ihre Geschichte kennenlernen.", answer: "B" },
          { id: "G3-LV1-2", text: "Ein Student möchte lernen, auf Deutsch frei und ohne Vorbereitung zu sprechen, und hat dafür Spaß an kleinen Rollenspielen.", answer: "C" },
          { id: "G3-LV1-3", text: "Eine Studentin möchte ausländische Filme im Original sehen und anschließend darüber reden.", answer: "A" },
          { id: "G3-LV1-4", text: "Ein Student braucht für das neue Semester mehrere Lehrbücher und hat wenig Geld.", answer: "F" },
          { id: "G3-LV1-5", text: "Eine Studentin ist unsicher, ob die Gliederung und die Sprache ihrer Seminararbeit gut sind.", answer: "E" },
          { id: "G3-LV1-6", text: "Ein Student sucht für die Semesterferien eine Arbeit und möchte seinen Lebenslauf prüfen lassen.", answer: "G" },
          { id: "G3-LV1-7", text: "Eine Studentin wandert gern, hat aber kein Auto.", answer: "D" },
          { id: "G3-LV1-8", text: "Ein Student möchte in seiner Freizeit Tischtennis spielen.", answer: "0" },
          { id: "G3-LV1-9", text: "Ein Student spielt gern Schach und sucht Leute, mit denen er sich regelmäßig treffen kann.", answer: "H" },
          { id: "G3-LV1-10", text: "Eine Studentin möchte Klavierspielen lernen.", answer: "0" },
        ] },

      { id: "LV2", kind: "mc", minutes: 20, title: "Lesetext 2: Pendeln – Wohnen auf dem Land, arbeiten in der Stadt",
        instructions: "Lesen Sie den Text und lösen Sie die Aufgaben 11–20. Wählen Sie bei jeder Aufgabe die passende Antwort. Es gibt jeweils nur eine richtige Lösung.",
        text: "Mehr als die Hälfte der Berufstätigen in Deutschland arbeitet nicht in der Gemeinde, in der sie wohnt. Sie pendeln, manche täglich eine Stunde und länger. Eine Untersuchung unter 1.800 Beschäftigten in einer Region im Westen Deutschlands hat gefragt, wie sie zur Arbeit kommen und wie zufrieden sie damit sind.\n\nDas Auto ist weiterhin das häufigste Verkehrsmittel: 61 Prozent der Befragten fahren damit. Mit Bus und Bahn kommen 22 Prozent, mit dem Fahrrad 11 Prozent, der Rest geht zu Fuß. Wer mit dem Zug fährt, braucht im Durchschnitt 48 Minuten pro Strecke, Autofahrer 35 Minuten. Trotzdem sind die Bahnfahrer insgesamt zufriedener. Der Grund: Im Zug können sie lesen, arbeiten oder sich entspannen, während Autofahrer im Stau stehen und sich konzentrieren müssen. „Ich nutze die Fahrzeit, um E-Mails zu beantworten“, sagt die Grafikerin Nadine Kroll, die jeden Tag 50 Minuten mit der Regionalbahn fährt. „Dann habe ich zu Hause früher Feierabend.“\n\nViele wünschen sich allerdings bessere Verbindungen. In kleinen Orten fährt der Bus oft nur alle zwei Stunden, am Wochenende manchmal gar nicht. Deshalb sind dort 85 Prozent der Haushalte auf ein eigenes Auto angewiesen. Der Verkehrsforscher Dr. Tobias Hahn weist auf die Kosten hin: Ein Auto kostet im Jahr oft mehr als 5.000 Euro, ein Jahresticket für Bus und Bahn dagegen nur einen Bruchteil davon.\n\nImmer mehr Firmen reagieren auf das Problem. Einige bieten ein Jobticket an, bei dem der Arbeitgeber einen Teil der Kosten übernimmt. Andere erlauben ihren Mitarbeitern, ein oder zwei Tage pro Woche von zu Hause zu arbeiten. Hahn hält das für sinnvoll, sieht aber auch Grenzen: „Nicht jeder Beruf lässt sich ins Wohnzimmer verlegen. Eine Krankenschwester kann nicht von zu Hause aus arbeiten.“ Er fordert deshalb vor allem einen Ausbau von Bussen und Bahnen auf dem Land.",
        items: [
          { q: "Was wurde in der Untersuchung gefragt?", options: ["Wie die Beschäftigten zur Arbeit kommen und wie zufrieden sie damit sind.", "Wie viel die Beschäftigten verdienen.", "Warum Menschen vom Land in die Stadt ziehen."], correct: 0 },
          { q: "Wie viele der Befragten fahren mit dem Auto zur Arbeit?", options: ["Etwas mehr als die Hälfte.", "Ungefähr ein Fünftel.", "Fast alle."], correct: 0 },
          { q: "Wie lange braucht ein Bahnfahrer im Durchschnitt für eine Strecke?", options: ["48 Minuten.", "35 Minuten.", "50 Minuten."], correct: 0 },
          { q: "Warum sind die Bahnfahrer zufriedener als die Autofahrer?", options: ["Sie können die Zeit im Zug für sich nutzen.", "Sie kommen schneller zur Arbeit.", "Die Fahrkarte kostet sie nichts."], correct: 0 },
          { q: "Wozu nutzt Nadine Kroll ihre Fahrzeit?", options: ["Sie erledigt Arbeit und hat dann früher Feierabend.", "Sie liest ein Buch zur Entspannung.", "Sie schläft ein wenig."], correct: 0 },
          { q: "Was ist für Menschen in kleinen Orten ein Problem?", options: ["Der Bus fährt nur selten.", "Es gibt dort keine Arbeitsplätze.", "Es gibt zu viele Staus."], correct: 0 },
          { q: "Wie viele Haushalte in kleinen Orten sind auf ein eigenes Auto angewiesen?", options: ["85 Prozent.", "61 Prozent.", "22 Prozent."], correct: 0 },
          { q: "Was sagt Dr. Hahn zu den Kosten?", options: ["Ein Auto ist im Jahr viel teurer als ein Jahresticket.", "Ein Jahresticket kostet mehr als ein Auto.", "Autos sind heute kaum noch teuer."], correct: 0 },
          { q: "Was ist ein Jobticket?", options: ["Eine Fahrkarte, bei der die Firma einen Teil der Kosten zahlt.", "Ein Gutschein für die Tankstelle.", "Ein Dokument für Pendler beim Finanzamt."], correct: 0 },
          { q: "Was fordert Dr. Hahn vor allem?", options: ["Mehr Busse und Bahnen auf dem Land.", "Homeoffice für alle Berufe.", "Höhere Preise für Autos."], correct: 0 },
        ] },

      { id: "LV3", kind: "jnt", minutes: 20, title: "Lesetext 3: Mehrsprachigkeit und das Gehirn",
        instructions: "Lesen Sie den Text. Entscheiden Sie bei den Aufgaben 21–30, ob die Aussage mit dem Text übereinstimmt (Ja), ob sie dem Text widerspricht (Nein) oder ob der Text dazu nichts sagt (Text sagt dazu nichts).",
        text: "Wer mit zwei oder mehr Sprachen aufwächst, hat nach Ansicht vieler Forscher Vorteile, die über die Sprache hinausgehen. Etwa die Hälfte der Weltbevölkerung spricht regelmäßig mehr als eine Sprache. Lange galt Mehrsprachigkeit bei Kindern jedoch als Problem, und Eltern wurde sogar geraten, zu Hause nur eine Sprache zu sprechen. Diese Empfehlung hat die Forschung inzwischen widerlegt.\n\nStudien zeigen, dass mehrsprachige Menschen häufig besser darin sind, zwischen Aufgaben zu wechseln und Störungen auszublenden. Die Erklärung der Forscher: Das Gehirn muss ständig entscheiden, welche Sprache gerade gebraucht wird, und trainiert dadurch die Aufmerksamkeit. Ob dieser Vorteil bei allen Menschen gleich groß ist, wird jedoch diskutiert. Einige Untersuchungen fanden keinen Unterschied zwischen ein- und mehrsprachigen Personen.\n\nAuch im Alter scheint Mehrsprachigkeit zu helfen. In einer Untersuchung an einem Krankenhaus in Kanada zeigten mehrsprachige Patienten die ersten Anzeichen von Demenz im Durchschnitt vier bis fünf Jahre später als einsprachige. Allerdings konnte man nicht klären, ob wirklich die Sprachen die Ursache sind oder ob andere Faktoren, zum Beispiel die Bildung, eine Rolle spielen.\n\nFür Lernende ist nach den bisherigen Erkenntnissen vor allem wichtig, dass sie die Sprache regelmäßig benutzen. Wer eine Sprache nur im Unterricht hört, profitiert weniger. Ob man die zweite Sprache als Kind oder als Erwachsener lernt, scheint für die Vorteile bei der Aufmerksamkeit weniger entscheidend zu sein. Die Sprachforscherin Prof. Elena Vogt rät deshalb, sich Gelegenheiten im Alltag zu suchen, etwa Gespräche mit Muttersprachlern, Filme und Bücher. Zehn Minuten täglich seien besser als zwei Stunden einmal pro Woche.",
        items: [
          { s: "Ungefähr die Hälfte der Weltbevölkerung benutzt regelmäßig mehr als eine Sprache.", a: "J" },
          { s: "Früher wurde Eltern empfohlen, mit ihren Kindern zu Hause nur eine Sprache zu sprechen.", a: "J" },
          { s: "Die Forschung hat diese Empfehlung inzwischen bestätigt.", a: "N" },
          { s: "Das Gehirn mehrsprachiger Menschen trainiert die Aufmerksamkeit, weil es ständig die passende Sprache auswählen muss.", a: "J" },
          { s: "Alle Studien haben bei mehrsprachigen Menschen einen Vorteil gefunden.", a: "N" },
          { s: "Die Untersuchung zu Demenz wurde in einem Krankenhaus in Kanada durchgeführt.", a: "J" },
          { s: "Es ist bewiesen, dass allein die Sprachen für den späteren Beginn der Krankheit verantwortlich sind.", a: "N" },
          { s: "Für die Vorteile ist der regelmäßige Gebrauch der Sprache wichtiger als der Zeitpunkt des Lernens.", a: "J" },
          { s: "Prof. Vogt hat selbst vier Fremdsprachen gelernt.", a: "T" },
          { s: "In Kanada leben mehr mehrsprachige Menschen als in Deutschland.", a: "T" },
        ] },
    ] },

    /* ------------------------------------------------------------ Hörverstehen */
    hv: { minutes: 40, parts: [
      { id: "HV1", kind: "notes", plays: 1, title: "Hörtext 1: Telefonat mit dem Studierendensekretariat",
        instructions: "Sie hören ein Telefongespräch. Sie hören das Gespräch einmal. Lesen Sie jetzt die Aufgaben 1–8. Notieren Sie beim Hören Stichwörter.",
        transcript: "Frau Roth: Studierendensekretariat, Roth, guten Tag.\nSamir: Guten Tag, hier ist Samir Qasem. Ich möchte mich für das Sommersemester zurückmelden und weiß nicht genau, wie das geht.\nFrau Roth: Kein Problem. Sie müssen den Semesterbeitrag überweisen, und zwar bis spätestens zum 15. Februar. Er beträgt 186 Euro.\nSamir: Und was ist in dem Beitrag enthalten?\nFrau Roth: Das Semesterticket für Bus und Bahn und eine Verwaltungsgebühr. Sie überweisen das Geld auf das Konto der Universität und geben als Verwendungszweck Ihre Matrikelnummer an. Haben Sie die Nummer?\nSamir: Ja, die steht auf meinem Studierendenausweis.\nFrau Roth: Gut. Nach der Zahlung dauert es etwa drei Werktage, dann können Sie die Bescheinigung im Portal herunterladen. Wenn Sie nach dem 15. Februar zahlen, kommen 20 Euro Mahngebühr dazu.\nSamir: Verstehe. Und wenn ich ein Urlaubssemester beantragen möchte?\nFrau Roth: Dafür brauchen Sie ein anderes Formular. Das bekommen Sie hier im Büro, im Raum 1.05, oder online. Wir sind von Montag bis Donnerstag zwischen 9 und 12 Uhr erreichbar.\nSamir: Vielen Dank für die Auskunft!\nFrau Roth: Gern geschehen. Auf Wiederhören!",
        items: [
          { q: "Frist für die Zahlung des Semesterbeitrags:", keys: ["15 februar", "fuenfzehnten februar", "15ten februar", "15 2", "15 02"], model: "15. Februar" },
          { q: "Höhe des Semesterbeitrags:", keys: ["186 euro", "186", "einhundertsechsundachtzig"], model: "186 Euro" },
          { q: "Was ist im Beitrag enthalten? (ein Punkt genügt)", keys: ["semesterticket", "ticket", "verwaltungsgebuehr", "gebuehr"], model: "das Semesterticket und eine Verwaltungsgebühr" },
          { q: "Was muss man als Verwendungszweck angeben?", keys: ["matrikelnummer", "matrikel"], model: "die Matrikelnummer" },
          { q: "Wie lange dauert es nach der Zahlung bis zur Bescheinigung?", keys: ["drei werktage", "3 werktage", "drei tage", "3 tage"], model: "etwa drei Werktage" },
          { q: "Mahngebühr bei später Zahlung:", keys: ["20 euro", "zwanzig euro", "20", "zwanzig"], model: "20 Euro" },
          { q: "Raum für das Formular zum Urlaubssemester:", keys: ["1 05", "105", "1 05 raum", "eins null fuenf"], model: "Raum 1.05 (oder online)" },
          { q: "Erreichbarkeit des Sekretariats:", keys: ["montag bis donnerstag", "mo bis do", "mo do", "9 bis 12", "9 12", "neun bis zwoelf"], model: "Montag bis Donnerstag, 9–12 Uhr" },
        ] },

      { id: "HV2", kind: "rf", plays: 1, title: "Hörtext 2: Campusradio – Der Gemeinschaftsgarten",
        instructions: "Sie hören ein Interview aus dem Campusradio. Sie hören das Interview einmal. Lesen Sie jetzt die Aussagen 9–18. Entscheiden Sie beim Hören: Ist die Aussage richtig oder falsch?",
        transcript: "Moderatorin: Willkommen bei „Campus am Mittag“. Heute geht es um den Gemeinschaftsgarten auf dem Campus. Bei mir sind Herr Lindner, Gartenbauingenieur der Universität, und die Studentin Leila Nasr. Herr Lindner, wie ist der Garten entstanden?\nHerr Lindner: Vor zwei Jahren haben wir auf einer Wiese hinter der Mensa angefangen, mit etwa 400 Quadratmetern. Am Anfang gab es nur zehn Hochbeete, inzwischen sind es dreißig.\nFrau Nasr: Ich bin seit dem ersten Semester dabei. Wir bauen Tomaten, Kräuter, Salat und Kürbisse an. Jeder darf mitmachen, man muss sich nur vorher im Internet eintragen.\nModeratorin: Wer bezahlt das alles?\nHerr Lindner: Die Universität stellt Wasser und Werkzeug zur Verfügung. Das Saatgut kommt aus Spenden. Und den Kompost bekommen wir von der Mensa, aus deren Küchenabfällen.\nFrau Nasr: Geerntet wird gemeinsam. Was übrig bleibt, verkaufen wir im Sommer samstags vor der Mensa, und das Geld geht in die Gartenkasse.\nModeratorin: Gab es auch Schwierigkeiten?\nHerr Lindner: Im ersten Sommer war es sehr trocken, wir mussten viel gießen. Heute haben wir einen Regenwassertank, in den 1.000 Liter passen.\nFrau Nasr: Und ein paar Wühlmäuse haben leider unser Gemüse gefressen.\nHerr Lindner: Der Garten wird auch für die Wissenschaft genutzt. Eine Gruppe aus der Biologie untersucht, welche Insekten dorthin kommen.\nModeratorin: Haben Sie Pläne für die Zukunft?\nHerr Lindner: Ja, wir wollen im Frühjahr Bienenstöcke aufstellen. Ein Imker aus dem Nachbardorf hilft uns dabei. Den ersten Honig soll es dann im Herbst geben.\nModeratorin: Danke für das Gespräch!",
        items: [
          { s: "Der Garten liegt hinter der Mensa.", a: "R" },
          { s: "Am Anfang gab es schon dreißig Hochbeete.", a: "F" },
          { s: "Wer mitmachen möchte, muss sich vorher im Internet eintragen.", a: "R" },
          { s: "Das Saatgut bezahlt die Universität.", a: "F" },
          { s: "Den Kompost liefert die Mensa.", a: "R" },
          { s: "Die Ernte wird nie verkauft, sondern nur gemeinsam gegessen.", a: "F" },
          { s: "Im ersten Sommer musste man im Garten viel gießen.", a: "R" },
          { s: "In den Regenwassertank passen 1.000 Liter.", a: "R" },
          { s: "Die Biologen untersuchen die Vögel im Garten.", a: "F" },
          { s: "Die Bienenstöcke sollen im Herbst aufgestellt werden.", a: "F" },
        ] },

      { id: "HV3", kind: "notes", plays: 2, title: "Hörtext 3: Kurzvortrag – Das Pfandsystem",
        instructions: "Sie hören einen kurzen Vortrag. Sie hören den Text zweimal. Lesen Sie jetzt die Aufgaben 19–25. Notieren Sie beim ersten und zweiten Hören Stichwörter.",
        transcript: "Dozentin: Guten Morgen. Heute möchte ich über ein typisch deutsches Thema sprechen: das Pfandsystem. Wer in Deutschland ein Getränk in einer Plastikflasche oder in einer Dose kauft, zahlt zusätzlich Pfand, meistens 25 Cent pro Flasche. Dieses Einwegpfand gibt es seit dem Jahr 2003. Bei Glasflaschen für Bier oder Mineralwasser, die gespült und wieder befüllt werden, ist das Pfand niedriger, oft nur acht Cent.\nDas Geld bekommt man zurück, wenn man die Flasche im Supermarkt in einen Automaten steckt. Der Automat druckt einen Bon, den man an der Kasse einlöst. Die Idee dahinter ist, dass weniger Müll in der Umwelt landet. Und das funktioniert: Mehr als neunzig Prozent der Flaschen werden zurückgegeben.\nManche Menschen sammeln Pfandflaschen sogar, um etwas Geld zu verdienen, zum Beispiel nach Konzerten oder Fußballspielen. Die Stadt Köln hat deshalb an vielen Mülleimern Pfandringe angebracht. Dort können Leute ihre Flaschen hineinstellen, und die Sammler müssen nicht im Müll suchen.\nMein Tipp für Neuankömmlinge: Heben Sie den Bon nicht zu lange auf, denn er ist nur wenige Wochen gültig. Und merken Sie sich: Nicht jede Flasche hat Pfand. Saft in Kartons oder Wein zum Beispiel haben keins.",
        items: [
          { q: "Wie hoch ist das Einwegpfand meistens?", keys: ["25 cent", "25", "fuenfundzwanzig cent", "fuenfundzwanzig"], model: "25 Cent" },
          { q: "Seit wann gibt es das Einwegpfand?", keys: ["2003"], model: "seit 2003" },
          { q: "Wie hoch ist das Pfand oft bei Glasflaschen?", keys: ["8 cent", "acht cent", "8", "acht"], model: "oft nur acht Cent" },
          { q: "Was druckt der Automat?", keys: ["bon", "beleg", "quittung"], model: "einen Bon" },
          { q: "Wie viele Flaschen werden zurückgegeben?", keys: ["90 prozent", "neunzig prozent", "mehr als 90", "mehr als neunzig", "90", "neunzig"], model: "mehr als 90 Prozent" },
          { q: "Wofür sind die Pfandringe gedacht?", keys: ["sammler", "muell", "nicht im muell", "flaschen hineinstellen", "flaschen"], model: "Man stellt Flaschen hinein, und Sammler müssen nicht im Müll suchen." },
          { q: "Wie lange ist der Bon gültig?", keys: ["wenige wochen", "wochen", "begrenzt"], model: "nur wenige Wochen" },
        ] },
    ] },

    /* ------------------------------------------------------------ Schriftlicher Ausdruck */
    sa: {
      minutes: 60,
      title: "Schriftlicher Ausdruck: Soziales Engagement im Studium",
      task: "Sie haben 60 Minuten Zeit. Schreiben Sie einen zusammenhängenden Text zum Thema „Ehrenamt im Studium“.\n\nViele Studierende engagieren sich neben dem Studium ehrenamtlich, zum Beispiel im Sport oder im sozialen Bereich. Einige Hochschulen überlegen, soziales Engagement für alle Studierenden verpflichtend zu machen.\n\nSchreiben Sie zu allen folgenden Punkten:\n– Beschreiben Sie die Grafik.\n– Nennen Sie Vor- und Nachteile eines verpflichtenden Engagements.\n– Äußern Sie Ihre Meinung zur Aussage „Jede Studentin und jeder Student sollte sich während des Studiums ehrenamtlich engagieren“ und begründen Sie sie.\n– Beschreiben Sie die Situation in Ihrem Heimatland.",
      question: "Jede Studentin und jeder Student sollte sich während des Studiums ehrenamtlich engagieren. Stimmen Sie zu?",
      graph: { kind: "bar", title: "Anteil der Studierenden, die sich ehrenamtlich engagieren, nach Bereich (fiktive Daten)", unit: "%",
        source: "Befragung von Studierenden (fiktive Daten)",
        labels: ["Sport", "Soziales", "Umwelt", "Kultur"],
        series: [{ name: "Anteil der Studierenden", values: [14, 11, 8, 6] }] },
      pro: ["Man lernt Verantwortung zu übernehmen und im Team zu arbeiten.", "Man hilft anderen Menschen und lernt neue Leute kennen.", "Ehrenamtliche Erfahrung ist im Lebenslauf ein Pluspunkt."],
      contra: ["Wer nebenbei arbeiten muss, hat dafür oft keine Zeit.", "Freiwilliges Engagement verliert seinen Sinn, wenn man dazu gezwungen wird.", "Es gibt nicht überall genug passende Angebote."],
      model: "Die Grafik zeigt, wie viele Studierende sich in vier Bereichen ehrenamtlich engagieren. Die Angaben sind in Prozent. Am häufigsten engagieren sich die Befragten im Sport, nämlich 14 Prozent. Danach folgt der soziale Bereich mit 11 Prozent und der Umweltschutz mit 8 Prozent. Am seltensten ist das Engagement im Bereich Kultur mit nur 6 Prozent.\n\nFür ein verpflichtendes Engagement spricht, dass man Verantwortung übernehmen und im Team arbeiten lernt. Außerdem hilft man anderen Menschen und lernt neue Leute kennen. Ein weiterer Vorteil ist, dass Erfahrungen im Ehrenamt im Lebenslauf gut aussehen. Andererseits haben Studierende, die nebenbei arbeiten müssen, oft keine Zeit dafür. Zudem verliert freiwilliges Engagement seinen Sinn, wenn man dazu gezwungen wird.\n\nIch stimme der Aussage nicht ganz zu. Meiner Meinung nach sollten die Hochschulen Engagement fördern, zum Beispiel mit Zertifikaten oder Studienpunkten, aber niemand sollte dazu verpflichtet werden. Wer freiwillig hilft, macht es meistens auch besser und mit mehr Freude.\n\nIn Jordanien ist die Situation unterschiedlich. An der German Jordanian University gibt es Projekte, in denen Studierende für die Gemeinschaft arbeiten, und viele machen gern mit. In der Familie und in der Nachbarschaft ist gegenseitige Hilfe außerdem selbstverständlich. Deshalb halte ich Anreize für besser als einen Zwang." },

    /* ------------------------------------------------------------ Mündlicher Ausdruck */
    ma: { tasks: [
      { n: 1, title: "Aufgabe 1: Anruf bei der Hausverwaltung", type: "Sich beschweren / informieren (formell)", prepSec: 30, speakSec: 30,
        situation: "Sie wohnen in Mainz in einer Wohnung. Seit drei Tagen funktioniert die Heizung nicht mehr. Sie rufen bei der Hausverwaltung an.",
        prompt: "Stellen Sie sich vor, beschreiben Sie das Problem und fragen Sie, wann ein Handwerker kommen kann.",
        model: "Guten Tag, mein Name ist Omar Hijazi, ich wohne in der Gartenstraße 12, in der Wohnung 5. Ich rufe an, weil die Heizung seit drei Tagen nicht mehr funktioniert. Es wird in der Wohnung immer kälter. Könnten Sie mir bitte sagen, wann ein Handwerker vorbeikommen kann? Ich bin ab 14 Uhr zu Hause. Vielen Dank!",
        redemittel: ["Guten Tag, mein Name ist …", "Ich rufe an, weil …", "Seit … funktioniert … nicht mehr.", "Könnten Sie mir bitte sagen, …?", "Ich bin ab … zu Hause.", "Vielen Dank für Ihre Hilfe."],
        check: [C("I introduced myself and said where I live.", "قدّمتُ نفسي وذكرتُ مكان سكني.", "Ich habe mich vorgestellt und meine Wohnung genannt."),
          C("I described the problem and how long it has lasted.", "وصفتُ المشكلة ومدتها.", "Ich habe das Problem und die Dauer genannt."),
          C("I used formal, polite language (Sie, könnten).", "استخدمتُ لغة رسمية مهذبة (Sie وkönnten).", "Ich habe höflich und formell gesprochen (Sie, könnten)."),
          C("I finished within 30 seconds.", "أنهيتُ خلال 30 ثانية.", "Ich war in 30 Sekunden fertig.")] },
      { n: 2, title: "Aufgabe 2: Frühstück in Ihrem Heimatland", type: "Berichten / Beschreiben (informell)", prepSec: 60, speakSec: 60,
        situation: "Ihre deutsche Gastfamilie fragt Sie beim Abendessen, was man bei Ihnen zu Hause zum Frühstück isst.",
        prompt: "Beschreiben Sie ein typisches Frühstück in Ihrem Heimatland und sagen Sie, was Sie persönlich am liebsten essen.",
        model: "Also, bei uns in Jordanien frühstückt man oft ziemlich herzhaft. Typisch sind Fladenbrot mit Hummus, Falafel, Ful und Oliven. Dazu trinkt man schwarzen Tee mit Minze. Am Wochenende kommt die ganze Familie zusammen, und es gibt viele kleine Schüsseln auf dem Tisch. Mein Lieblingsessen am Morgen ist Hummus mit etwas Olivenöl. Bei euch gibt es dagegen mehr Brot mit Wurst und Käse, das schmeckt mir inzwischen auch sehr gut!",
        redemittel: ["Bei uns ist es so, dass …", "Typisch sind …", "Dazu trinkt man …", "Am liebsten esse ich …", "Bei euch gibt es dagegen …"],
        check: [C("I described typical dishes and drinks.", "وصفتُ أطباقًا ومشروبات معتادة.", "Ich habe typische Speisen und Getränke beschrieben."),
          C("I said what I like best.", "قلتُ ما أفضّله.", "Ich habe gesagt, was ich am liebsten esse."),
          C("I spoke informally to the family (du / ihr).", "تحدثتُ بأسلوب غير رسمي مع العائلة (du / ihr).", "Ich habe die Familie geduzt (du / ihr)."),
          C("I used most of the minute.", "استخدمتُ معظم الدقيقة.", "Ich habe die Minute gut genutzt.")] },
      { n: 3, title: "Aufgabe 3: Eine Grafik beschreiben", type: "Grafik beschreiben (im Kurs)", prepSec: 90, speakSec: 120,
        situation: "In Ihrem Deutschkurs sprechen Sie über digitale Medien. Sie sollen eine Grafik vorstellen.",
        prompt: "Beschreiben Sie, wie die Grafik aufgebaut ist, nennen Sie die wichtigsten Ergebnisse und vergleichen Sie sie mit der Situation in Ihrem Heimatland.",
        graph: { kind: "bar", title: "Wofür Studierende ihr Smartphone täglich nutzen (fiktive Daten)", unit: "%",
          source: "Befragung von Studierenden (fiktive Daten)", labels: ["Nachrichten schreiben", "Musik und Videos", "Lernen", "Spiele"], series: [{ name: "Anteil der Studierenden", values: [82, 64, 41, 23] }] },
        model: "Die Grafik zeigt, wofür Studierende ihr Smartphone jeden Tag nutzen. Die Angaben sind in Prozent. Am häufigsten, nämlich von 82 Prozent, wird das Handy zum Schreiben von Nachrichten benutzt. Danach folgen Musik und Videos mit 64 Prozent. Zum Lernen verwenden es 41 Prozent, und nur 23 Prozent spielen damit. Auffällig ist, dass das Lernen fast so häufig vorkommt wie die Unterhaltung. In Jordanien ist es ähnlich: Fast alle Studierenden schreiben täglich Nachrichten, zum Beispiel in WhatsApp-Gruppen für den Kurs. Spiele spielen dort aber vermutlich mehr Studierende als in der Grafik.",
        redemittel: ["Die Grafik zeigt, …", "Die Angaben sind in Prozent.", "Am häufigsten …", "Danach folgt …", "Auffällig ist, dass …", "Im Vergleich dazu ist es in … so, dass …"],
        check: [C("I said what the chart shows and in which unit.", "ذكرتُ ما يعرضه الرسم وبأي وحدة.", "Ich habe Thema und Einheit der Grafik genannt."),
          C("I named the highest and the lowest values.", "ذكرتُ أعلى القيم وأدناها.", "Ich habe den höchsten und den niedrigsten Wert genannt."),
          C("I compared with my home country.", "قارنتُ ببلدي.", "Ich habe mit meinem Heimatland verglichen."),
          C("I used chart phrases (am häufigsten, danach folgt, auffällig ist).", "استخدمتُ عبارات وصف الرسوم (am häufigsten وdanach folgt وauffällig ist).", "Ich habe Redemittel zur Grafik benutzt.")] },
      { n: 4, title: "Aufgabe 4: Anwesenheitspflicht in Vorlesungen?", type: "Meinung äußern (Tutorium)", prepSec: 120, speakSec: 90,
        situation: "Im Tutorium wird diskutiert, ob Studierende in Vorlesungen und Seminaren immer anwesend sein müssen.",
        prompt: "Nennen Sie Vor- und Nachteile einer Anwesenheitspflicht und sagen Sie, welche Meinung Sie haben. Begründen Sie Ihre Meinung.",
        model: "Ich finde das Thema wichtig. Ein Vorteil der Anwesenheitspflicht ist, dass die Studierenden regelmäßig lernen und nichts verpassen. Außerdem sind Diskussionen im Seminar besser, wenn alle da sind. Ein Nachteil ist aber, dass manche Studierende krank sind oder arbeiten müssen und dadurch Probleme bekommen. Auch lernen nicht alle am besten im Hörsaal. Ich bin deshalb der Meinung, dass man für Seminare eine Anwesenheitspflicht haben kann, für große Vorlesungen aber nicht. Dort reichen Aufzeichnungen und Übungen, wenn man regelmäßig lernt.",
        redemittel: ["Ein Vorteil ist, dass …", "Dafür spricht, dass …", "Ein Nachteil ist allerdings, dass …", "Dagegen spricht, dass …", "Ich bin der Meinung, dass …", "Deshalb finde ich, …"],
        check: [C("I gave at least one advantage.", "ذكرتُ ميزة واحدة على الأقل.", "Ich habe mindestens einen Vorteil genannt."),
          C("I gave at least one disadvantage.", "ذكرتُ عيبًا واحدًا على الأقل.", "Ich habe mindestens einen Nachteil genannt."),
          C("I stated my opinion clearly and gave a reason.", "عبّرتُ عن رأيي بوضوح وعلّلته.", "Ich habe meine Meinung klar gesagt und begründet."),
          C("I connected my ideas (außerdem, aber, deshalb).", "ربطتُ أفكاري (außerdem وaber وdeshalb).", "Ich habe meine Gedanken verbunden (außerdem, aber, deshalb).")] },
      { n: 5, title: "Aufgabe 5: Das erste Referat auf Deutsch", type: "Ratschlag geben (informell)", prepSec: 60, speakSec: 60,
        situation: "Ein Freund muss nächste Woche sein erstes Referat auf Deutsch halten und ist sehr nervös.",
        prompt: "Geben Sie ihm einen Rat und begründen Sie ihn, wenn möglich mit eigenen Erfahrungen.",
        model: "Ich an deiner Stelle würde das Referat mehrmals laut üben, am besten vor Freunden. Das hilft, weil du dann sicherer wirst und die schwierigen Wörter schon einmal gesagt hast. Schreib dir außerdem nur Stichwörter auf und lies nicht alles ab. Mein erstes Referat war auch schrecklich, aber nach der zweiten Probe ging es viel besser. Du solltest tief durchatmen und langsam sprechen. Und wenn dir ein Wort fehlt, erklär es einfach mit anderen Worten!",
        redemittel: ["Ich an deiner Stelle würde …", "Ich empfehle dir, …", "Das hilft, weil …", "Meine Erfahrung ist, dass …", "Du solltest …"],
        check: [C("I gave clear advice.", "قدّمتُ نصيحة واضحة.", "Ich habe einen klaren Rat gegeben."),
          C("I gave at least one reason.", "ذكرتُ سببًا واحدًا على الأقل.", "Ich habe meinen Rat begründet."),
          C("I used würde / solltest / empfehle.", "استخدمتُ würde / solltest / empfehle.", "Ich habe würde / solltest / empfehle benutzt."),
          C("I spoke informally (du).", "تحدثتُ بأسلوب غير رسمي (du).", "Ich habe geduzt.")] },
    ] },
  });

  /* the right answer was written first in each multiple-choice item; spread it over a, b and c (fixed order, so results stay comparable) */
  const G3 = T.mocks[T.mocks.length - 1], POS = [2, 0, 1, 1, 2, 0, 2, 1, 0, 2];
  G3.lv.parts[1].items.forEach((it, i) => { const o = it.options.slice(), right = o.shift(); o.splice(POS[i], 0, right); it.options = o; it.correct = POS[i]; });
})();
