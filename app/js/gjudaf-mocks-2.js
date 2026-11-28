/* Lesan – GJUDaF Übungstest 2. Original practice material written for this app in the format of the GJUDaF
   (German Jordanian University): Leseverstehen 3 Texte / 30 Items / 60 Min., Hörverstehen 3 Texte / 25 Items / ca. 40 Min.,
   Schriftlicher Ausdruck 1 Text / 60 Min., Mündlicher Ausdruck 5 Aufgaben / ca. 30 Min.
   Same format and scoring as Übungstest 1 (js/gjudaf-mocks.js), other topics. No text is taken from any official or
   published training material. All statistics are fictitious. Loads after js/gjudaf-mocks.js. */
(function () {
  const T = window.LT_TESTDAF; if (!T) return;
  const C = (en, ar, de) => ({ en, ar, de });

  T.mocks = T.mocks || [];
  T.mocks.push({
    id: "G2", exam: "gjudaf",
    title: "GJUDaF · Übungstest 2",
    note: C("Original practice test in the GJUDaF format (German Jordanian University), written for Lesan. Not an official GJU exam.",
      "اختبار تدريبي أصلي بصيغة GJUDaF (الجامعة الألمانية الأردنية)، كُتب لِلِسان. ليس امتحانًا رسميًا من الجامعة.",
      "Originaler Übungstest im GJUDaF-Format (German Jordanian University), für Lesan geschrieben. Keine offizielle GJU-Prüfung."),

    /* ------------------------------------------------------------ Leseverstehen */
    lv: { minutes: 60, parts: [
      { id: "LV1", kind: "match", minutes: 10, title: "Lesetext 1: Hilfe und Angebote in der Universitätsstadt",
        instructions: "Lesen Sie zuerst die Aufgaben 1–10 und dann die Anzeigen A–H. Welche Anzeige passt zu welcher Person? Jede Anzeige kann nur einmal gewählt werden. Für zwei Personen gibt es keine passende Anzeige. Schreiben Sie dann „0“.",
        options: [
          { key: "A", title: "Fahrrad-Selbsthilfe", text: "Die Fahrradwerkstatt des Studierendenwerks hat dienstags von 16 bis 19 Uhr geöffnet. Sie bringen Ihr kaputtes Rad mit, Werkzeug und Ersatzteile finden Sie bei uns. Ehrenamtliche Helfer zeigen Ihnen, wie Sie Bremsen, Ketten und Reifen selbst reparieren. Die Teile kosten nur einen kleinen Beitrag." },
          { key: "B", title: "Stadtbibliothek: Ausweis für Studierende", text: "Mit Ihrem Studierendenausweis erhalten Sie bei uns den Leseausweis ein Jahr lang gratis. Sie können Bücher, Filme und E-Books ausleihen. Im ersten Stock stehen ruhige Gruppenräume mit Bildschirm bereit, die Sie online reservieren können – ideal für Referate und Lerngruppen." },
          { key: "C", title: "Kochkurs für Anfänger", text: "Sie haben noch nie selbst gekocht und wollen nicht jeden Tag in die Mensa gehen? In sechs Abenden lernen Sie einfache Gerichte für wenig Geld zuzubereiten. Wir treffen uns mittwochs um 18 Uhr in der Lehrküche und essen am Ende gemeinsam. Kosten: 30 Euro für alle sechs Termine." },
          { key: "D", title: "Zwischenmieter gesucht", text: "In unserer Vierer-WG im Stadtteil Süd ist von Januar bis März ein möbliertes Zimmer frei, weil unser Mitbewohner im Ausland studiert. Die Warmmiete beträgt 280 Euro. Wir sind drei Studierende und freuen uns auf jemanden, der nur kurz bleibt." },
          { key: "E", title: "Beratung zum Aufenthaltsrecht", text: "Das International Office bietet jeden Montag von 10 bis 12 Uhr eine kostenlose Beratung zu Visum und Aufenthaltserlaubnis an. Wir helfen Ihnen bei Fragen zur Verlängerung, zu Fristen und zu den nötigen Unterlagen. Bitte bringen Sie Ihren Pass mit." },
          { key: "F", title: "Unichor sucht Stimmen", text: "Der Chor der Universität probt donnerstags um 19 Uhr in der Aula. Notenkenntnisse sind nicht nötig, Sie brauchen nur Lust am Singen. Im Juli planen wir ein Konzert im Schlosspark. Schnuppern Sie einfach bei einer Probe!" },
          { key: "G", title: "Mathe-Tutorium", text: "Haben Sie Probleme mit den Übungsblättern zur Analysis-Vorlesung? Im Tutorium für Studierende im ersten Semester rechnen ältere Studierende mit Ihnen gemeinsam die Aufgaben. Termin: mittwochs von 12 bis 14 Uhr im Raum 2.14. Anmeldung nicht nötig." },
          { key: "H", title: "Möbel-Flohmarkt", text: "Am letzten Samstag des Semesters verkaufen Studierende im Hof der Mensa ihre gebrauchten Möbel und Küchengeräte. Regale, Stühle, Töpfe und Lampen gibt es oft für wenige Euro. Auch Spenden für den Flohmarkt nehmen wir ab 9 Uhr gern an." },
        ],
        items: [
          { id: "G2-LV1-1", text: "Ein Student kommt für ein Forschungspraktikum nur über die Wintermonate in die Stadt und braucht ein Zimmer für drei Monate.", answer: "D" },
          { id: "G2-LV1-2", text: "Die Aufenthaltserlaubnis einer Studentin läuft bald ab, und sie weiß nicht, welche Papiere sie für die Verlängerung braucht.", answer: "E" },
          { id: "G2-LV1-3", text: "Ein Student möchte lernen, wie man einfache Gerichte selbst kocht, hat aber noch nie am Herd gestanden.", answer: "C" },
          { id: "G2-LV1-4", text: "Bei dem Fahrrad eines Studenten ist die Kette gerissen. Er möchte sie billig und selbst reparieren.", answer: "A" },
          { id: "G2-LV1-5", text: "Eine Studentin im ersten Semester versteht die Aufgaben zur Analysis nicht und möchte sie zusammen mit anderen lösen.", answer: "G" },
          { id: "G2-LV1-6", text: "Drei Studierende wollen für ihr Referat einen ruhigen Raum mit Bildschirm finden.", answer: "B" },
          { id: "G2-LV1-7", text: "Ein Student hat eine leere Wohnung gemietet und hat nur wenig Geld für Möbel.", answer: "H" },
          { id: "G2-LV1-8", text: "Eine Studentin möchte zweimal pro Woche schwimmen gehen.", answer: "0" },
          { id: "G2-LV1-9", text: "Ein Student singt gern und möchte regelmäßig mit anderen proben, auch wenn er keine Noten lesen kann.", answer: "F" },
          { id: "G2-LV1-10", text: "Eine Studentin möchte an der Universität einen Spanischkurs für Anfänger belegen.", answer: "0" },
        ] },

      { id: "LV2", kind: "mc", minutes: 20, title: "Lesetext 2: Digitale Lehre – Lernen am Bildschirm",
        instructions: "Lesen Sie den Text und lösen Sie die Aufgaben 11–20. Wählen Sie bei jeder Aufgabe die passende Antwort. Es gibt jeweils nur eine richtige Lösung.",
        text: "Seit einigen Jahren gehören digitale Lehrformate an deutschen Hochschulen zum Alltag. Vorlesungen werden aufgezeichnet, Seminare finden per Videokonferenz statt, und die Unterlagen liegen auf Online-Plattformen bereit. Eine Befragung unter 2.400 Studierenden einer mittelgroßen Universität hat nun untersucht, wie die Studierenden diese Angebote bewerten.\n\nDie größte Gruppe, nämlich 58 Prozent, wünscht sich eine Mischung aus Präsenz- und Onlineangeboten. Nur 12 Prozent möchten ausschließlich im Hörsaal lernen, und 30 Prozent bevorzugen überwiegend digitale Formate. Als wichtigster Vorteil wird die flexible Zeiteinteilung genannt: Wer nebenbei arbeitet oder einen weiten Weg zur Uni hat, kann Aufzeichnungen dann ansehen, wenn es passt. Auch Studierende mit Kindern profitieren davon.\n\nDoch die Befragung zeigt auch Schwächen. Fast die Hälfte der Studierenden gab an, sich zu Hause schlechter konzentrieren zu können als im Seminarraum. Viele vermissen außerdem den Kontakt zu ihren Kommilitonen. „Im Hörsaal fragt man den Nachbarn, wenn man etwas nicht verstanden hat. Vor dem Bildschirm schreibt man selten in den Chat“, sagt die Studentin Hanna Berger. Die Dozentin Prof. Dr. Maria Lenz erklärt, dass gute digitale Lehre mehr ist als eine abgefilmte Vorlesung. „Wer nur die Kamera anschaltet und neunzig Minuten spricht, verliert die Zuhörer schnell. Kurze Videos von zehn Minuten, dazu Übungen und Fragen, funktionieren viel besser.“\n\nAuch technische Probleme sind ein Thema. Jeder fünfte Befragte hat zu Hause keine stabile Internetverbindung, und manche Studierende teilen sich einen Laptop mit ihren Geschwistern. Die Universität reagiert darauf mit einem Leihsystem für Geräte und mit Lernräumen, in denen man ungestört an Videokonferenzen teilnehmen kann.\n\nFür die Zukunft planen die Verantwortlichen kein Entweder-oder, sondern ein gemeinsames Konzept. Grundlagenvorlesungen mit vielen Teilnehmern sollen weiterhin aufgezeichnet werden, während Seminare, Laborpraktika und Diskussionen in Präsenz stattfinden. „Die Technik ist nur ein Werkzeug“, so Lenz. „Entscheidend ist, was wir pädagogisch damit machen.“",
        items: [
          { q: "Wer wurde für die Untersuchung befragt?", options: ["Etwa 2.400 Studierende einer Universität.", "Lehrende von mehreren Hochschulen.", "Schülerinnen und Schüler aus der Oberstufe."], correct: 0 },
          { q: "Was wünscht sich die Mehrheit der Befragten?", options: ["Eine Kombination aus Präsenz- und Onlinelehre.", "Ausschließlich digitale Lehre.", "Nur Veranstaltungen im Hörsaal."], correct: 0 },
          { q: "Als größter Vorteil digitaler Angebote gilt …", options: ["die flexible Zeiteinteilung.", "der geringere Lernaufwand.", "die Aussicht auf bessere Noten."], correct: 0 },
          { q: "Fast die Hälfte der Befragten …", options: ["kann sich zu Hause schlechter konzentrieren.", "lernt zu Hause konzentrierter als an der Uni.", "besitzt keinen eigenen Laptop."], correct: 0 },
          { q: "Hanna Berger sagt, dass man im Online-Chat …", options: ["nur selten Fragen stellt.", "ständig über den Stoff diskutiert.", "meist nur mit den Lehrenden schreibt."], correct: 0 },
          { q: "Nach Meinung von Prof. Lenz funktioniert digitale Lehre besser, wenn …", options: ["Inhalte in kurzen Videos mit Übungen angeboten werden.", "Vorlesungen in voller Länge aufgezeichnet werden.", "weniger Studierende daran teilnehmen."], correct: 0 },
          { q: "Wie reagiert die Universität auf technische Probleme?", options: ["Sie verleiht Geräte und bietet Lernräume an.", "Sie verbietet Videokonferenzen.", "Sie bezahlt allen Studierenden den Internetvertrag."], correct: 0 },
          { q: "Wie viele Befragte haben zu Hause keine stabile Internetverbindung?", options: ["Etwa 20 Prozent.", "Fast die Hälfte.", "Nur wenige Prozent."], correct: 0 },
          { q: "Welche Veranstaltungen sollen künftig in Präsenz stattfinden?", options: ["Seminare, Laborpraktika und Diskussionen.", "Alle Grundlagenvorlesungen.", "Ausschließlich Prüfungen."], correct: 0 },
          { q: "Was meint Prof. Lenz mit dem Satz „Die Technik ist nur ein Werkzeug“?", options: ["Wie man die Technik pädagogisch einsetzt, ist wichtiger als die Technik selbst.", "Man sollte im Unterricht möglichst wenig Technik benutzen.", "Gute Geräte sind für die Lehre zu teuer."], correct: 0 },
        ] },

      { id: "LV3", kind: "jnt", minutes: 20, title: "Lesetext 3: Schlaf und Lernen",
        instructions: "Lesen Sie den Text. Entscheiden Sie bei den Aufgaben 21–30, ob die Aussage mit dem Text übereinstimmt (Ja), ob sie dem Text widerspricht (Nein) oder ob der Text dazu nichts sagt (Text sagt dazu nichts).",
        text: "Wer vor einer Prüfung die Nacht durchlernt, glaubt oft, seine Zeit sinnvoll genutzt zu haben. Schlafforscher sehen das anders. Während wir schlafen, ist das Gehirn keineswegs ausgeschaltet. Im Gegenteil: Es sortiert die Eindrücke des Tages, verknüpft neue Informationen mit altem Wissen und entscheidet, was gespeichert wird.\n\nBesonders wichtig ist dabei der Tiefschlaf in der ersten Nachthälfte. In einem bekannten Experiment sollten zwei Gruppen von Versuchspersonen Wortpaare lernen. Die eine Gruppe durfte danach acht Stunden schlafen, die andere blieb wach. Beim Test am nächsten Morgen erinnerte sich die Schlafgruppe an deutlich mehr Wortpaare. Dieser Unterschied zeigte sich auch noch eine Woche später.\n\nWeitere Untersuchungen deuten darauf hin, dass schon ein kurzer Mittagsschlaf von 20 bis 30 Minuten die Konzentration verbessert. Länger sollte er aber nicht dauern, denn wer aus dem Tiefschlaf geweckt wird, fühlt sich oft benommen. Ob ein Mittagsschlaf auch beim Behalten von Vokabeln hilft, ist bisher nicht eindeutig geklärt.\n\nStudierende berichten allerdings, dass es ihnen schwerfällt, regelmäßig zu schlafen. Prüfungsstress, Nebenjobs und späte Abende am Bildschirm sind häufige Gründe. Experten empfehlen deshalb feste Zeiten: möglichst jeden Tag zur gleichen Uhrzeit ins Bett gehen und aufstehen. Auch das Handy sollte eine Stunde vor dem Schlafengehen ausgeschaltet werden, weil das helle Licht des Bildschirms die Müdigkeit verzögert. Koffein am Abend verlängert die Einschlafzeit, wobei manche Menschen stärker darauf reagieren als andere.\n\nEine Universität in Süddeutschland hat aus diesen Erkenntnissen Konsequenzen gezogen: Sie bietet in der Prüfungszeit eine Schlafberatung an, und ihre Bibliothek ist an Wochenenden nicht mehr bis Mitternacht, sondern nur noch bis 22 Uhr geöffnet. Die Studierenden sind darüber geteilter Meinung. Für manche ist das eine sinnvolle Hilfe, andere finden es bevormundend.",
        items: [
          { s: "Das Gehirn ist während des Schlafs nicht untätig.", a: "J" },
          { s: "Für das Lernen spielt der Tiefschlaf in der ersten Nachthälfte eine besondere Rolle.", a: "J" },
          { s: "Im Experiment erinnerte sich die wache Gruppe an mehr Wortpaare als die Schlafgruppe.", a: "N" },
          { s: "Nach einer Woche war der Unterschied zwischen den beiden Gruppen verschwunden.", a: "N" },
          { s: "An dem Experiment nahmen mehr als hundert Personen teil.", a: "T" },
          { s: "Ein kurzer Mittagsschlaf kann die Konzentration verbessern.", a: "J" },
          { s: "Es ist bewiesen, dass ein Mittagsschlaf beim Vokabellernen hilft.", a: "N" },
          { s: "Experten raten dazu, jeden Tag ungefähr zur gleichen Zeit schlafen zu gehen.", a: "J" },
          { s: "Koffein am Abend wirkt bei allen Menschen gleich stark.", a: "N" },
          { s: "Die kürzeren Öffnungszeiten der Bibliothek wurden wegen Beschwerden von Anwohnern eingeführt.", a: "T" },
        ] },
    ] },

    /* ------------------------------------------------------------ Hörverstehen */
    hv: { minutes: 40, parts: [
      { id: "HV1", kind: "notes", plays: 1, title: "Hörtext 1: Exkursion nach Hamburg",
        instructions: "Sie hören ein Gespräch zwischen zwei Studierenden. Sie hören das Gespräch einmal. Lesen Sie jetzt die Aufgaben 1–8. Notieren Sie beim Hören Stichwörter.",
        transcript: "Marie: Hallo Karim, gut, dass ich dich treffe! Du hast dich doch für die Exkursion nach Hamburg angemeldet?\nKarim: Ja, klar. Wann fahren wir denn genau?\nMarie: Wir fahren am Freitag, dem 16. Mai. Der Treffpunkt ist vor dem Hauptgebäude, nicht am Bahnhof, wie auf dem ersten Plan stand. Wir treffen uns um Viertel nach sieben.\nKarim: Um Viertel nach sieben? Das ist ziemlich früh.\nMarie: Ja, aber der Bus fährt schon um halb acht ab. Die Fahrt dauert etwa vier Stunden, mit einer Pause an der Raststätte.\nKarim: Und was kostet das?\nMarie: Das Institut bezahlt den Bus und die Führungen. Du musst nur zwölf Euro für das Mittagessen im Hafen mitbringen. Das Geld gibst du im Bus bei Frau Doktor Winkler ab.\nKarim: Okay. Und was soll ich mitbringen?\nMarie: Bequeme Schuhe, weil wir im Hafen viel laufen. Außerdem brauchst du unbedingt deinen Studierendenausweis, sonst kommst du nicht auf das Gelände der Werft.\nKarim: Gut. Und wann sind wir wieder zurück?\nMarie: Gegen einundzwanzig Uhr. Wenn du noch Fragen hast, schreib Herrn Brandt eine E-Mail. Er organisiert alles, und seine Adresse steht im Moodle-Kurs.\nKarim: Prima, danke dir, Marie!",
        items: [
          { q: "Datum der Exkursion:", keys: ["16 mai", "sechzehnten mai", "16ten mai", "16 5", "16 05"], model: "Freitag, 16. Mai" },
          { q: "Treffpunkt:", keys: ["hauptgebaeude"], model: "vor dem Hauptgebäude (nicht am Bahnhof)" },
          { q: "Uhrzeit des Treffens:", keys: ["viertel nach sieben", "7 15", "715", "sieben uhr fuenfzehn", "19 15"], model: "Viertel nach sieben (7:15 Uhr)" },
          { q: "Abfahrt des Busses:", keys: ["halb acht", "7 30", "730", "sieben uhr dreissig", "19 30"], model: "halb acht (7:30 Uhr)" },
          { q: "Dauer der Fahrt:", keys: ["vier stunden", "4 stunden", "4 std"], model: "etwa vier Stunden" },
          { q: "Kosten für die Studierenden:", keys: ["12 euro", "zwoelf euro", "12 €", "zwoelf", "12"], model: "12 Euro (Mittagessen)" },
          { q: "Was man unbedingt mitbringen muss:", keys: ["ausweis", "studierendenausweis"], model: "den Studierendenausweis (außerdem bequeme Schuhe)" },
          { q: "Ansprechpartner für Fragen:", keys: ["brandt"], model: "Herr Brandt (per E-Mail)" },
        ] },

      { id: "HV2", kind: "rf", plays: 1, title: "Hörtext 2: Campusradio – Der neue Radweg",
        instructions: "Sie hören ein Interview aus dem Campusradio. Sie hören das Interview einmal. Lesen Sie jetzt die Aussagen 9–18. Entscheiden Sie beim Hören: Ist die Aussage richtig oder falsch?",
        transcript: "Moderatorin: Herzlich willkommen bei „Campus am Mittag“. Heute sprechen wir über den neuen Radweg zwischen dem Hauptbahnhof und der Universität. Zu Gast sind Herr Peters vom Stadtplanungsamt und die Studentin Yara Khalil vom Fahrradclub. Herr Peters, der Weg wurde im Oktober eröffnet. Warum hat die Stadt ihn gebaut?\nHerr Peters: Bisher mussten die Radfahrer auf der Hauptstraße fahren, und dort gab es im letzten Jahr elf Unfälle. Der neue Weg ist drei Meter breit und liegt neben der Straße, getrennt durch einen Grünstreifen. Er ist knapp vier Kilometer lang und hat 1,2 Millionen Euro gekostet.\nModeratorin: Frau Khalil, wie fahren Sie jetzt zur Uni?\nFrau Khalil: Ich brauche statt 25 nur noch 15 Minuten, weil ich keine Umwege mehr fahren muss. Es ist auch viel sicherer. Außerdem hat der Radweg eigene Ampeln, die automatisch auf Grün schalten, wenn ein Fahrrad kommt. Ich muss also nicht mehr lange an der Hauptstraße warten.\nModeratorin: Gibt es auch Probleme?\nFrau Khalil: Ja, abends ist der Weg leider schlecht beleuchtet, und im Winter wird er nicht immer vom Schnee befreit. Außerdem parken manchmal Autos auf dem Weg.\nHerr Peters: Das wissen wir. Zusätzliche Lampen sind schon bestellt und werden bis Dezember aufgestellt. Und die Stadt kontrolliert jetzt häufiger, denn Parken auf dem Radweg kostet 55 Euro.\nModeratorin: Fahren denn jetzt mehr Menschen mit dem Rad?\nHerr Peters: Wir haben im November gezählt: Täglich nutzen etwa 1.800 Radfahrer den Weg, vorher waren es rund 1.100. Besonders viele sind Studierende, aber auch Berufstätige fahren hier.\nFrau Khalil: Der Fahrradclub plant außerdem eine Reparaturstation am Eingang der Uni. Pumpe und Werkzeug sind schon da, und die Benutzung ist kostenlos.\nModeratorin: Und wie geht es weiter?\nHerr Peters: Im nächsten Jahr bauen wir die Strecke bis zum Stadtteil Süd weiter. Das sind noch einmal zwei Kilometer.\nModeratorin: Vielen Dank für das Gespräch!",
        items: [
          { s: "Der Radweg wurde im Oktober eröffnet.", a: "R" },
          { s: "Auf der Hauptstraße hat es im letzten Jahr keine Unfälle gegeben.", a: "F" },
          { s: "Der Radweg verläuft direkt auf der Fahrbahn, ohne Trennung zur Straße.", a: "F" },
          { s: "Der Weg ist ungefähr vier Kilometer lang.", a: "R" },
          { s: "Frau Khalil braucht für ihren Weg zur Uni jetzt weniger Zeit als früher.", a: "R" },
          { s: "Die Ampeln am Radweg schalten automatisch auf Grün, wenn ein Fahrrad kommt.", a: "R" },
          { s: "Frau Khalil findet, dass der Weg auch abends gut beleuchtet ist.", a: "F" },
          { s: "Die Stadt hat zusätzliche Lampen bestellt.", a: "R" },
          { s: "Seit der Eröffnung fahren weniger Menschen mit dem Rad zur Uni.", a: "F" },
          { s: "Die Benutzung der geplanten Reparaturstation kostet Geld.", a: "F" },
        ] },

      { id: "HV3", kind: "notes", plays: 2, title: "Hörtext 3: Kurzvortrag – Wie entsteht ein Wörterbuch?",
        instructions: "Sie hören einen kurzen Vortrag. Sie hören den Text zweimal. Lesen Sie jetzt die Aufgaben 19–25. Notieren Sie beim ersten und zweiten Hören Stichwörter.",
        transcript: "Dozent: Guten Tag zusammen. Heute geht es um die Frage, wie eigentlich ein Wörterbuch entsteht. Viele denken, dass Fachleute einfach alle Wörter sammeln und alphabetisch ordnen. Aber so einfach ist es nicht.\nAm Anfang steht ein sogenanntes Korpus. Das ist eine riesige Sammlung von Texten aus Zeitungen, Büchern, Internetseiten und gesprochener Sprache. Das Korpus eines großen Sprachinstituts enthält zum Beispiel mehr als dreißig Milliarden Wörter. Mit einem Computerprogramm zählt man dann, wie oft ein Wort vorkommt. Erst wenn ein Wort in vielen verschiedenen Texten über längere Zeit auftaucht, nimmt man es in das Wörterbuch auf. So wurde das Wort „Selfie“ erst im Jahr 2013 aufgenommen, obwohl es schon einige Jahre früher benutzt wurde.\nIm zweiten Schritt schreiben Redakteure zu jedem Eintrag die Bedeutungen und Beispielsätze. Die Beispiele stammen meistens direkt aus dem Korpus, damit sie echt klingen. Besonders schwierig sind Wörter mit vielen Bedeutungen, zum Beispiel „Bank“ oder „Schloss“. Hier müssen die Redakteure entscheiden, welche Bedeutung zuerst steht, und das ist normalerweise die häufigste.\nUnd nun ein Punkt, der Sie als Lernende besonders interessieren wird: Viele Wörterbücher gibt es heute online, und sie werden regelmäßig aktualisiert, manchmal jedes Vierteljahr. Gedruckte Wörterbücher brauchen dagegen oft fünf bis zehn Jahre bis zur nächsten Auflage. Mein Tipp: Lesen Sie nicht nur die Übersetzung, sondern immer auch die Beispielsätze und die Angaben zu Artikel und Plural. So lernen Sie ein Wort gleich im Zusammenhang.",
        items: [
          { q: "Wie nennt man die große Textsammlung am Anfang?", keys: ["korpus"], model: "Korpus" },
          { q: "Wie viele Wörter enthält das Korpus eines großen Sprachinstituts?", keys: ["30 milliarden", "dreissig milliarden", "30 mrd"], model: "mehr als 30 Milliarden" },
          { q: "Wann nimmt man ein Wort in das Wörterbuch auf? (ein Grund genügt)", keys: ["vielen", "verschiedenen", "texte", "laengere zeit", "haeufig", "oft"], model: "wenn es in vielen verschiedenen Texten über längere Zeit vorkommt" },
          { q: "In welchem Jahr wurde „Selfie“ aufgenommen?", keys: ["2013"], model: "2013" },
          { q: "Woher stammen die Beispielsätze meistens?", keys: ["korpus"], model: "direkt aus dem Korpus" },
          { q: "Wie oft werden manche Online-Wörterbücher aktualisiert?", keys: ["vierteljahr", "quartal", "drei monate", "3 monate"], model: "jedes Vierteljahr" },
          { q: "Tipp des Dozenten für Lernende (ein Tipp genügt):", keys: ["beispielsatz", "beispielsaetze", "beispiel", "artikel", "plural"], model: "auch die Beispielsätze und die Angaben zu Artikel und Plural lesen" },
        ] },
    ] },

    /* ------------------------------------------------------------ Schriftlicher Ausdruck */
    sa: {
      minutes: 60,
      title: "Schriftlicher Ausdruck: Ein Semester im Ausland?",
      task: "Sie haben 60 Minuten Zeit. Schreiben Sie einen zusammenhängenden Text zum Thema „Auslandssemester“.\n\nViele Hochschulen empfehlen ihren Studierenden, ein Semester an einer Partneruniversität im Ausland zu verbringen. Nicht alle Studierende nutzen dieses Angebot.\n\nSchreiben Sie zu allen folgenden Punkten:\n– Beschreiben Sie die Grafik.\n– Nennen Sie Vor- und Nachteile eines Auslandssemesters.\n– Äußern Sie Ihre Meinung zur Aussage „Jede Studentin und jeder Student sollte ein Semester im Ausland verbringen“ und begründen Sie sie.\n– Beschreiben Sie die Situation in Ihrem Heimatland.",
      question: "Jede Studentin und jeder Student sollte ein Semester im Ausland verbringen. Stimmen Sie zu?",
      graph: { kind: "bar", title: "Gründe, warum Studierende kein Auslandssemester machen (fiktive Daten)", unit: "%",
        source: "Befragung von Studierenden, die kein Auslandssemester gemacht haben (fiktive Daten)",
        labels: ["Kosten", "Familie und Freunde", "Sprachkenntnisse", "Zeitverlust im Studium"],
        series: [{ name: "Anteil der Befragten", values: [41, 23, 19, 17] }] },
      pro: ["Man verbessert seine Fremdsprachenkenntnisse im Alltag.", "Man lernt andere Länder und Kulturen kennen und wird selbstständiger.", "Ein Auslandssemester sieht im Lebenslauf gut aus."],
      contra: ["Ein Aufenthalt im Ausland ist teuer, vor allem die Miete.", "Das Studium dauert manchmal länger, wenn Kurse nicht anerkannt werden.", "Man ist weit weg von Familie und Freunden."],
      model: "Die Grafik zeigt, aus welchen Gründen Studierende kein Auslandssemester gemacht haben. Die Angaben sind in Prozent. Am häufigsten, nämlich mit 41 Prozent, werden die Kosten genannt. Danach folgen Familie und Freunde mit 23 Prozent und fehlende Sprachkenntnisse mit 19 Prozent. Am seltensten haben die Befragten den Zeitverlust im Studium als Grund angegeben, nämlich 17 Prozent.\n\nFür ein Auslandssemester spricht, dass man seine Sprachkenntnisse im Alltag verbessert. Außerdem lernt man ein anderes Land und eine andere Kultur kennen und wird selbstständiger. Ein weiterer Vorteil ist, dass ein Auslandsaufenthalt im Lebenslauf gut aussieht. Andererseits ist er teuer, vor allem wegen der Miete, und manchmal werden Kurse nicht anerkannt, sodass das Studium länger dauert. Dazu kommt, dass man weit weg von Familie und Freunden ist.\n\nIch stimme der Aussage nur teilweise zu. Meiner Meinung nach sollte jede Hochschule ein Auslandssemester anbieten, aber niemand sollte dazu gezwungen werden. Für Studierende, die wenig Geld haben, sind Stipendien deshalb sehr wichtig. Wenn die Kosten die Hauptsache sind, wie die Grafik zeigt, muss man dort ansetzen.\n\nIn Jordanien ist die Situation unterschiedlich. An der German Jordanian University gehört ein Aufenthalt in Deutschland zum Studium, und die meisten Studierenden nehmen daran teil. An vielen anderen Universitäten ist ein Auslandssemester dagegen freiwillig und für Familien oft zu teuer. Deshalb halte ich Stipendien und feste Partnerschaften für den besten Weg." },

    /* ------------------------------------------------------------ Mündlicher Ausdruck */
    ma: { tasks: [
      { n: 1, title: "Aufgabe 1: Anruf beim Sprachenzentrum", type: "Sich informieren (formell)", prepSec: 30, speakSec: 30,
        situation: "Sie verbringen Ihr Deutschlandjahr in Leipzig und möchten Ihr Deutsch mit einem Abendkurs verbessern. Sie rufen beim Sprachenzentrum der Universität an.",
        prompt: "Stellen Sie sich vor, nennen Sie den Grund Ihres Anrufs und fragen Sie nach dem Beginn und den Kosten des Kurses.",
        model: "Guten Tag, mein Name ist Dana Haddad. Ich bin Austauschstudentin aus Jordanien und mache mein Deutschlandjahr in Leipzig. Ich rufe an, weil ich einen Deutschkurs am Abend besuchen möchte. Könnten Sie mir bitte sagen, wann der nächste Kurs beginnt? Und was kostet er für Studierende? Vielen Dank für Ihre Hilfe!",
        redemittel: ["Guten Tag, mein Name ist …", "Ich rufe an, weil …", "Könnten Sie mir bitte sagen, …?", "Ich würde gern wissen, wann …", "Was kostet …?", "Vielen Dank für Ihre Hilfe."],
        check: [C("I introduced myself and said why I am calling.", "قدّمتُ نفسي وذكرتُ سبب الاتصال.", "Ich habe mich vorgestellt und den Grund genannt."),
          C("I asked about the start date and the cost.", "سألتُ عن موعد البدء والتكلفة.", "Ich habe nach Beginn und Kosten gefragt."),
          C("I used formal, polite language (Sie, könnten, würde).", "استخدمتُ لغة رسمية مهذبة (Sie وkönnten وwürde).", "Ich habe höflich und formell gesprochen (Sie, könnten, würde)."),
          C("I finished within 30 seconds.", "أنهيتُ خلال 30 ثانية.", "Ich war in 30 Sekunden fertig.")] },
      { n: 2, title: "Aufgabe 2: Eine Hochzeit in Ihrem Heimatland", type: "Berichten / Beschreiben (informell)", prepSec: 60, speakSec: 60,
        situation: "Ein deutscher Kommilitone wurde zu einer Hochzeit in Ihrer Heimat eingeladen. Er fragt Sie, wie so ein Fest abläuft.",
        prompt: "Beschreiben Sie, wie eine Hochzeit in Ihrem Heimatland typischerweise gefeiert wird, und geben Sie ihm einen Tipp, was er beachten soll.",
        model: "Also, bei uns sind Hochzeiten meistens große Feste mit vielen Gästen, oft über hundert Personen. Zuerst gibt es die Zeremonie, danach feiert man mit Essen, Musik und Tanz, manchmal bis spät in die Nacht. Typisch ist, dass die ganze Familie dabei ist, auch die Kinder und die Großeltern. Als Gast bringt man ein kleines Geschenk oder Geld in einem Umschlag mit. Mein Tipp für dich: Zieh dich schön an, aber nicht ganz in Weiß, das ist für die Braut. Und iss vorher nicht zu viel, denn es gibt sehr viel Essen!",
        redemittel: ["Bei uns ist es so, dass …", "Zuerst … danach …", "Typisch ist …", "Man bringt … mit.", "Mein Tipp für dich: …"],
        check: [C("I described what usually happens at the celebration.", "وصفتُ ما يحدث عادةً في الاحتفال.", "Ich habe den typischen Ablauf beschrieben."),
          C("I gave my friend a tip.", "أعطيتُ صديقي نصيحة.", "Ich habe meinem Freund einen Tipp gegeben."),
          C("I spoke informally (du).", "تحدثتُ بأسلوب غير رسمي (du).", "Ich habe geduzt."),
          C("I used most of the minute.", "استخدمتُ معظم الدقيقة.", "Ich habe die Minute gut genutzt.")] },
      { n: 3, title: "Aufgabe 3: Eine Grafik beschreiben", type: "Grafik beschreiben (im Kurs)", prepSec: 90, speakSec: 120,
        situation: "In Ihrem Deutschkurs sprechen Sie über das Leben als Student. Sie sollen eine Grafik vorstellen.",
        prompt: "Beschreiben Sie, wie die Grafik aufgebaut ist, nennen Sie die wichtigsten Ergebnisse und vergleichen Sie sie mit der Situation in Ihrem Heimatland.",
        graph: { kind: "bar", title: "Wofür Studierende in einer deutschen Universitätsstadt ihr Geld ausgeben (fiktive Daten)", unit: "%",
          source: "Befragung von Studierenden (fiktive Daten)", labels: ["Miete", "Essen", "Verkehr", "Freizeit"], series: [{ name: "Anteil an den Ausgaben", values: [38, 25, 17, 12] }] },
        model: "Die Grafik zeigt, wofür Studierende in einer deutschen Universitätsstadt ihr Geld ausgeben. Die Angaben sind in Prozent. Den größten Teil, nämlich 38 Prozent, kostet die Miete. Danach folgt das Essen mit 25 Prozent. Für den Verkehr geben die Befragten 17 Prozent aus, und die Freizeit liegt mit 12 Prozent an letzter Stelle. Auffällig ist also, dass die Miete deutlich mehr kostet als das Essen. In Jordanien ist das teilweise anders: Viele Studierende wohnen bei ihren Eltern und zahlen keine Miete. Dafür geben sie mehr für den Verkehr aus, weil sie lange Wege zur Uni haben.",
        redemittel: ["Die Grafik zeigt, …", "Die Angaben sind in Prozent.", "Den größten Teil …", "Danach folgt …", "Auffällig ist, dass …", "Im Vergleich dazu ist es in … so, dass …"],
        check: [C("I said what the chart shows and in which unit.", "ذكرتُ ما يعرضه الرسم وبأي وحدة.", "Ich habe Thema und Einheit der Grafik genannt."),
          C("I named the highest and the lowest values.", "ذكرتُ أعلى القيم وأدناها.", "Ich habe den höchsten und den niedrigsten Wert genannt."),
          C("I compared with my home country.", "قارنتُ ببلدي.", "Ich habe mit meinem Heimatland verglichen."),
          C("I used chart phrases (den größten Teil, danach folgt, auffällig ist).", "استخدمتُ عبارات وصف الرسوم (den größten Teil وdanach folgt وauffällig ist).", "Ich habe Redemittel zur Grafik benutzt.")] },
      { n: 4, title: "Aufgabe 4: Handyverbot im Hörsaal?", type: "Meinung äußern (Tutorium)", prepSec: 120, speakSec: 90,
        situation: "Im Tutorium wird diskutiert, ob Handys im Hörsaal und im Seminarraum verboten werden sollen.",
        prompt: "Nennen Sie Vor- und Nachteile eines solchen Verbots und sagen Sie, welche Meinung Sie haben. Begründen Sie Ihre Meinung.",
        model: "Ich finde die Frage sehr aktuell. Für ein Verbot spricht, dass viele Studierende im Hörsaal ständig auf das Handy schauen und dadurch abgelenkt sind. Wer nicht aufpasst, versteht den Stoff schlechter, und auch die Sitznachbarn werden gestört. Ein Nachteil ist allerdings, dass man das Handy auch zum Lernen benutzt, zum Beispiel für ein Wörterbuch oder für Fotos von der Tafel. Außerdem ist ein Verbot schwer zu kontrollieren. Ich bin deshalb der Meinung, dass man kein generelles Verbot braucht. Besser wäre es, wenn die Lehrenden klare Regeln machen: Das Handy bleibt in der Tasche, außer man braucht es für die Aufgabe.",
        redemittel: ["Dafür spricht, dass …", "Ein Vorteil ist, dass …", "Ein Nachteil ist allerdings, dass …", "Dagegen spricht, dass …", "Ich bin der Meinung, dass …", "Besser wäre es, wenn …"],
        check: [C("I gave at least one advantage.", "ذكرتُ ميزة واحدة على الأقل.", "Ich habe mindestens einen Vorteil genannt."),
          C("I gave at least one disadvantage.", "ذكرتُ عيبًا واحدًا على الأقل.", "Ich habe mindestens einen Nachteil genannt."),
          C("I stated my opinion clearly and gave a reason.", "عبّرتُ عن رأيي بوضوح وعلّلته.", "Ich habe meine Meinung klar gesagt und begründet."),
          C("I connected my ideas (außerdem, aber, deshalb).", "ربطتُ أفكاري (außerdem وaber وdeshalb).", "Ich habe meine Gedanken verbunden (außerdem, aber, deshalb).")] },
      { n: 5, title: "Aufgabe 5: Probleme beim Deutschlernen", type: "Ratschlag geben (informell)", prepSec: 60, speakSec: 60,
        situation: "Eine Freundin lernt seit einem Jahr Deutsch, versteht aber im Alltag nur wenig, wenn Deutsche schnell sprechen. Sie ist frustriert.",
        prompt: "Geben Sie ihr einen Rat und begründen Sie ihn, wenn möglich mit eigenen Erfahrungen.",
        model: "Ich an deiner Stelle würde jeden Tag eine Viertelstunde Deutsch hören, zum Beispiel Nachrichten für Lernende oder einen Podcast. Das hilft sehr, weil du dich an das Sprechtempo gewöhnst. Außerdem kannst du mit einer Tandempartnerin üben, am besten mit jemandem, der Deutsch als Muttersprache hat. Ich habe das im ersten Jahr auch gemacht, und nach drei Monaten habe ich viel mehr verstanden. Du solltest dich nicht entmutigen lassen, denn Hörverstehen braucht einfach Zeit. Und wenn du etwas nicht verstehst, frag ruhig nach!",
        redemittel: ["Ich an deiner Stelle würde …", "Ich empfehle dir, …", "Das hilft, weil …", "Meine Erfahrung ist, dass …", "Du solltest …"],
        check: [C("I gave clear advice.", "قدّمتُ نصيحة واضحة.", "Ich habe einen klaren Rat gegeben."),
          C("I gave at least one reason.", "ذكرتُ سببًا واحدًا على الأقل.", "Ich habe meinen Rat begründet."),
          C("I used würde / solltest / empfehle.", "استخدمتُ würde / solltest / empfehle.", "Ich habe würde / solltest / empfehle benutzt."),
          C("I spoke informally (du).", "تحدثتُ بأسلوب غير رسمي (du).", "Ich habe geduzt.")] },
    ] },
  });

  /* the right answer was written first in each multiple-choice item; spread it over a, b and c (fixed order, so results stay comparable) */
  const G2 = T.mocks[T.mocks.length - 1], POS = [1, 2, 0, 2, 1, 0, 1, 0, 2, 1];
  G2.lv.parts[1].items.forEach((it, i) => { const o = it.options.slice(), right = o.shift(); o.splice(POS[i], 0, right); it.options = o; it.correct = POS[i]; });
})();
