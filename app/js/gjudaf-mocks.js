/* Lesan – GJUDaF Übungstest 1. Original practice material written for this app in the format of the GJUDaF
   (German Jordanian University): Leseverstehen 3 Texte / 30 Items / 60 Min., Hörverstehen 3 Texte / 25 Items / ca. 40 Min.,
   Schriftlicher Ausdruck 1 Text / 60 Min., Mündlicher Ausdruck 5 Aufgaben / ca. 30 Min.
   No text is taken from any official or published training material. All statistics are fictitious.
   Loads after js/testdaf-mocks.js and uses the same item formats; "exam: gjudaf" switches scoring to the GJUDaF point scale. */
(function () {
  const T = window.LT_TESTDAF; if (!T) return;
  const C = (en, ar, de) => ({ en, ar, de });

  T.mocks = T.mocks || [];
  T.mocks.push({
    id: "G1", exam: "gjudaf",
    title: "GJUDaF · Übungstest 1",
    note: C("Original practice test in the GJUDaF format (German Jordanian University), written for Lesan. Not an official GJU exam.",
      "اختبار تدريبي أصلي بصيغة GJUDaF (الجامعة الألمانية الأردنية)، كُتب لِلِسان. ليس امتحانًا رسميًا من الجامعة.",
      "Originaler Übungstest im GJUDaF-Format (German Jordanian University), für Lesan geschrieben. Keine offizielle GJU-Prüfung."),

    /* ------------------------------------------------------------ Leseverstehen */
    lv: { minutes: 60, parts: [
      { id: "LV1", kind: "match", minutes: 10, title: "Lesetext 1: Angebote auf dem Campus",
        instructions: "Lesen Sie zuerst die Aufgaben 1–10 und dann die Anzeigen A–H. Welche Anzeige passt zu welcher Person? Jede Anzeige kann nur einmal gewählt werden. Für zwei Personen gibt es keine passende Anzeige. Schreiben Sie dann „0“.",
        options: [
          { key: "A", title: "Sprachtandem-Café", text: "Sie möchten Ihr Deutsch im Gespräch verbessern? Jeden Montag ab 18 Uhr treffen sich in der Cafeteria Studierende mit deutschen Austauschstudierenden. Sie sprechen eine halbe Stunde Deutsch und eine halbe Stunde Arabisch. Ohne Anmeldung, einfach vorbeikommen!" },
          { key: "B", title: "Career Center: Fit für das Praktikum", text: "Ihr Praktikum in Deutschland beginnt bald, aber Ihr Lebenslauf ist noch nicht fertig? Wir prüfen Ihre Bewerbungsunterlagen und üben mit Ihnen Vorstellungsgespräche auf Deutsch. Sprechstunde: donnerstags 14–16 Uhr, Termin per E-Mail." },
          { key: "C", title: "Hilfskraft gesucht", text: "Die Universitätsbibliothek sucht ab sofort eine studentische Hilfskraft für 10 Stunden pro Woche. Sie pflegen unsere Ausleihstatistik und erstellen Tabellen. Gute Excel-Kenntnisse sind Voraussetzung. Bezahlung nach Stundenlohn." },
          { key: "D", title: "Schreibwerkstatt Deutschlandjahr", text: "Im Deutschlandjahr müssen Sie Ihre erste Hausarbeit auf Deutsch schreiben? In drei Samstagsterminen lernen Sie, eine Gliederung zu erstellen, Quellen richtig anzugeben und wissenschaftlich zu formulieren." },
          { key: "E", title: "Campus-Shuttle", text: "Neu ab diesem Semester: Ein Shuttlebus fährt von Montag bis Donnerstag dreimal täglich zwischen dem Stadtzentrum von Amman und dem Campus. Das Monatsticket kostet für Studierende 15 Dinar. Fahrplan im Studierendenportal." },
          { key: "F", title: "Fitness für Studentinnen", text: "Abschalten nach den Vorlesungen: Unser Fitnesskurs nur für Frauen findet dienstags und donnerstags von 17 bis 18 Uhr in der Sporthalle statt. Für Anfängerinnen geeignet, Sportkleidung bitte mitbringen." },
          { key: "G", title: "Laptop-Ausleihe", text: "Ihr Laptop ist kaputt oder Sie haben keinen eigenen? Das IT-Servicezentrum verleiht Laptops für bis zu vier Wochen. Bitte bringen Sie Ihren Studierendenausweis mit. Besonders in der Prüfungszeit ist die Nachfrage groß – kommen Sie früh!" },
          { key: "H", title: "Beratung bei Prüfungsstress", text: "Sie können vor Prüfungen nicht schlafen oder haben Angst, alles zu vergessen? Unsere psychologische Beratung hilft Ihnen – kostenlos und vertraulich. Einzelgespräche nach Vereinbarung im Gebäude der Studierendenberatung." },
        ],
        items: [
          { id: "G1-LV1-1", text: "Ein Student möchte mit Muttersprachlern Deutsch sprechen und kann dafür im Gegenzug Arabisch anbieten.", answer: "A" },
          { id: "G1-LV1-2", text: "Eine Studentin sucht einen Job an der Uni für wenige Stunden in der Woche. Sie arbeitet gern mit Tabellen.", answer: "C" },
          { id: "G1-LV1-3", text: "Kurz vor den Prüfungen funktioniert der Computer eines Studenten nicht mehr.", answer: "G" },
          { id: "G1-LV1-4", text: "Eine Studentin ist vor Prüfungen immer so nervös, dass sie kaum schlafen kann.", answer: "H" },
          { id: "G1-LV1-5", text: "Ein Student weiß nicht, wie man an einer deutschen Hochschule eine schriftliche Arbeit aufbaut.", answer: "D" },
          { id: "G1-LV1-6", text: "Ein Student hat einen Praktikumsplatz in Stuttgart und möchte seine Bewerbungsmappe verbessern.", answer: "B" },
          { id: "G1-LV1-7", text: "Eine Studentin wohnt in Amman, hat kein Auto und sucht eine günstige Verbindung zur Uni.", answer: "E" },
          { id: "G1-LV1-8", text: "Ein Student möchte in seiner Freizeit Gitarre spielen lernen.", answer: "0" },
          { id: "G1-LV1-9", text: "Eine Studentin möchte sich nach den Vorlesungen in einer Gruppe sportlich bewegen.", answer: "F" },
          { id: "G1-LV1-10", text: "Ein Student sucht für sein Deutschlandjahr ein Zimmer in einem Wohnheim in Deutschland.", answer: "0" },
        ] },

      { id: "LV2", kind: "mc", minutes: 20, title: "Lesetext 2: Arbeiten neben dem Studium",
        instructions: "Lesen Sie den Text und lösen Sie die Aufgaben 11–20. Wählen Sie bei jeder Aufgabe die passende Antwort. Es gibt jeweils nur eine richtige Lösung.",
        text: "Montags und mittwochs steht Lina Saadeh ab sechs Uhr abends hinter der Theke eines Cafés in Amman. Die 21-jährige Studentin des Wirtschaftsingenieurwesens verdient dort nicht viel, aber genug, um ihre Fahrten zur Universität und ihre Bücher selbst zu bezahlen. „Meine Eltern unterstützen mich, aber ich möchte nicht für jede Kleinigkeit fragen müssen“, sagt sie.\n\nLina ist kein Einzelfall. Nach einer Umfrage einer studentischen Initiative an mehreren jordanischen Hochschulen arbeitet etwa jeder dritte Studierende regelmäßig neben dem Studium. Die meisten tun das nicht nur wegen des Geldes. Viele wollen erste Berufserfahrung sammeln, Kontakte knüpfen oder einfach etwas anderes erleben als Hörsaal und Bibliothek. Besonders beliebt sind Tätigkeiten in der Gastronomie, Nachhilfe und Jobs im Bereich Social Media.\n\nDoch ein Nebenjob hat auch Nachteile. Wer am Abend arbeitet, ist am nächsten Morgen oft müde und unkonzentriert. Lina kennt das: „In der Prüfungszeit habe ich meine Stunden reduziert, sonst hätte ich es nicht geschafft.“ Der Bildungsforscher Dr. Omar Khatib sieht die Entwicklung deshalb mit gemischten Gefühlen. „Bis zu etwa zehn Stunden pro Woche kann ein Job sogar positiv sein“, erklärt er. „Studierende lernen, ihre Zeit besser zu planen. Wird es aber deutlich mehr, leiden die Noten, und das Studium dauert länger.“\n\nEntscheidend sei außerdem, was man arbeite. Ein Job, der mit dem Studienfach zu tun hat, bringe oft mehr als nur Geld. Wer zum Beispiel Informatik studiert und nebenbei Webseiten für kleine Firmen gestaltet, übe genau die Fähigkeiten, die er später brauche. Arbeitgeber schätzten solche Erfahrungen, so Khatib, oft sogar mehr als sehr gute Noten.\n\nAuch die Hochschulen reagieren. Einige bieten inzwischen Stellen als studentische Hilfskräfte an, bei denen die Arbeitszeiten an den Stundenplan angepasst werden. Andere haben Beratungsstellen eingerichtet, die bei der Suche nach passenden Jobs helfen und über Rechte am Arbeitsplatz informieren. Denn nicht jeder Arbeitgeber hält sich an faire Bedingungen: In der Umfrage gab ein Teil der Befragten an, schon einmal keinen Lohn für Überstunden bekommen zu haben.\n\nLina hat inzwischen einen Plan für ihr letztes Studienjahr: Sie möchte das Café verlassen und ein Praktikum in einem Logistikunternehmen machen. „Dann verdiene ich zwar weniger“, sagt sie, „aber ich lerne etwas, das zu meinem Studium passt.“",
        items: [
          { q: "Lina arbeitet im Café vor allem, weil sie …", options: ["einige Ausgaben selbst bezahlen möchte.", "von ihren Eltern kein Geld bekommt.", "später ein eigenes Café eröffnen will."], correct: 0 },
          { q: "Laut der Umfrage …", options: ["arbeitet ungefähr ein Drittel der Studierenden regelmäßig.", "arbeiten die meisten Studierenden nur in den Ferien.", "arbeiten Studierende vor allem in der Industrie."], correct: 0 },
          { q: "Viele Studierende arbeiten neben dem Studium, …", options: ["um Erfahrungen und Kontakte für den Beruf zu sammeln.", "weil die Universität es verlangt.", "weil sie im Hörsaal nichts Neues lernen."], correct: 0 },
          { q: "Was hat Lina in der Prüfungszeit gemacht?", options: ["Sie hat weniger gearbeitet.", "Sie hat ihren Job gekündigt.", "Sie hat nur noch am Wochenende gelernt."], correct: 0 },
          { q: "Dr. Khatib meint, ein Nebenjob …", options: ["kann bis zu einer bestimmten Stundenzahl nützlich sein.", "schadet dem Studium in jedem Fall.", "hat keinen Einfluss auf die Noten."], correct: 0 },
          { q: "Wenn Studierende sehr viel arbeiten, …", options: ["dauert ihr Studium oft länger.", "planen sie ihre Zeit besonders gut.", "bekommen sie leichter einen Studienplatz."], correct: 0 },
          { q: "Ein Job, der zum Studienfach passt, …", options: ["wird von Arbeitgebern oft besonders geschätzt.", "ist meistens schlechter bezahlt als andere Jobs.", "ist nur für Informatikstudierende möglich."], correct: 0 },
          { q: "Was bieten einige Hochschulen an?", options: ["Stellen, deren Arbeitszeiten zum Stundenplan passen.", "Jobs ausschließlich in der Bibliothek.", "Geld für Studierende, die nicht arbeiten."], correct: 0 },
          { q: "Ein Teil der Befragten …", options: ["hat für zusätzliche Arbeitsstunden kein Geld bekommen.", "hat seinen Arbeitgeber angezeigt.", "möchte nach dem Studium nicht arbeiten."], correct: 0 },
          { q: "Was plant Lina für ihr letztes Studienjahr?", options: ["Ein Praktikum, das zu ihrem Studium passt.", "Mehr Stunden im Café, um Geld zu sparen.", "Ein Auslandsjahr in Deutschland."], correct: 0 },
        ] },

      { id: "LV3", kind: "jnt", minutes: 20, title: "Lesetext 3: Lernen mit Pausen",
        instructions: "Lesen Sie den Text. Entscheiden Sie bei den Aufgaben 21–30, ob die Aussage mit dem Text übereinstimmt (Ja), ob sie dem Text widerspricht (Nein) oder ob der Text dazu nichts sagt (Text sagt dazu nichts).",
        text: "Viele Studierende kennen die Situation: Die Prüfung rückt näher, und in den letzten Tagen wird so viel Stoff wie möglich auf einmal gelernt. Dieses sogenannte Massenlernen fühlt sich effektiv an, weil man den Stoff kurz danach gut wiedergeben kann. Die Gedächtnisforschung zeigt jedoch seit langer Zeit, dass dieser Eindruck täuscht.\n\nBereits im 19. Jahrhundert untersuchte der deutsche Psychologe Hermann Ebbinghaus in Selbstversuchen, wie schnell gelernte Inhalte wieder vergessen werden. Er stellte fest, dass ein großer Teil des Gelernten bereits nach kurzer Zeit verloren geht, wenn er nicht wiederholt wird. Spätere Studien bestätigten einen weiteren Befund: Wer denselben Stoff auf mehrere, zeitlich verteilte Lerneinheiten aufteilt, behält ihn deutlich länger als jemand, der dieselbe Zeit an einem Stück lernt. Dieses Phänomen wird als Verteilungseffekt oder Spacing-Effekt bezeichnet.\n\nWarum das so ist, ist noch nicht vollständig geklärt. Eine verbreitete Erklärung lautet, dass das Gehirn bei jeder Wiederholung die Information neu abrufen muss. Gerade dieser kleine Aufwand – das leichte Vergessen und Wiedererinnern – scheint die Gedächtnisspur zu stärken. Beim Massenlernen ist die Information dagegen noch präsent; das Gehirn muss sich kaum anstrengen, und die Spur bleibt schwächer.\n\nWie groß die Abstände zwischen den Wiederholungen sein sollten, hängt davon ab, wie lange man sich an etwas erinnern möchte. Für eine Prüfung in einer Woche genügen kürzere Abstände als für Wissen, das man jahrelang braucht, etwa Vokabeln einer Fremdsprache. Als Faustregel empfehlen Forschende, die Abstände mit der Zeit immer größer werden zu lassen.\n\nBesonders wirksam wird verteiltes Lernen, wenn es mit Selbsttests verbunden wird. Statt Notizen nur noch einmal durchzulesen, sollten Lernende versuchen, die Inhalte aus dem Gedächtnis aufzuschreiben oder Fragen zu beantworten. Digitale Karteikarten-Programme nutzen beide Prinzipien: Sie fragen Inhalte ab und zeigen schwierige Karten häufiger, leichte dagegen in immer größeren Abständen.\n\nTrotz dieser Erkenntnisse lernen viele Studierende weiterhin kurz vor der Prüfung. Ein Grund dafür ist, dass verteiltes Lernen Planung verlangt und sich anfangs mühsamer anfühlt. Lehrende können hier helfen, etwa indem sie regelmäßige kleine Tests über das Semester verteilen, statt nur eine große Abschlussprüfung anzubieten.",
        items: [
          { s: "Massenlernen gibt Lernenden oft das Gefühl, erfolgreich gelernt zu haben.", a: "J" },
          { s: "Ebbinghaus führte seine Untersuchungen an einer großen Gruppe von Studierenden durch.", a: "N" },
          { s: "Nach Ebbinghaus vergisst man Gelerntes ohne Wiederholung zum großen Teil schnell.", a: "J" },
          { s: "Ebbinghaus lehrte später an einer Universität in Berlin.", a: "T" },
          { s: "Die Ursachen des Verteilungseffekts sind vollständig erforscht.", a: "N" },
          { s: "Ein gewisses Vergessen zwischen den Wiederholungen kann das Gedächtnis stärken.", a: "J" },
          { s: "Für alle Lernziele sollte man immer denselben Abstand zwischen den Wiederholungen wählen.", a: "N" },
          { s: "Selbsttests sind wirksamer, wenn man sie in einer Gruppe macht.", a: "T" },
          { s: "Karteikarten-Programme zeigen schwierige Inhalte öfter als leichte.", a: "J" },
          { s: "Verteiltes Lernen erfordert mehr Planung als Massenlernen.", a: "J" },
        ] },
    ] },

    /* ------------------------------------------------------------ Hörverstehen */
    hv: { minutes: 40, parts: [
      { id: "HV1", kind: "notes", plays: 1, title: "Hörtext 1: Infotag zum Deutschlandjahr",
        instructions: "Sie hören ein Gespräch zwischen zwei Studierenden. Sie hören das Gespräch einmal. Lesen Sie jetzt die Aufgaben 1–8. Notieren Sie beim Hören Stichwörter.",
        transcript: "Rania: Hallo Jonas! Hast du kurz Zeit? Ich organisiere doch mit dem International Office den Infotag zum Deutschlandjahr, und du warst ja letztes Jahr in Deutschland.\nJonas: Klar, worum geht’s?\nRania: Wir brauchen jemanden, der von seinen Erfahrungen erzählt. Hättest du Lust?\nJonas: Eigentlich gern. Wann ist der Infotag denn?\nRania: Am Mittwoch, dem 12. März. Wir fangen um zehn Uhr an, und um eins ist Schluss.\nJonas: Mittwochs habe ich bis halb elf eine Übung. Wann wäre ich denn dran?\nRania: Die Erfahrungsberichte sind erst nach der Pause geplant, so gegen halb zwölf. Das passt also.\nJonas: Gut. Und wo findet das Ganze statt?\nRania: Im großen Hörsaal im Gebäude C, also nicht in der Bibliothek wie letztes Jahr. Wir erwarten diesmal über zweihundert Leute.\nJonas: Wow. Wie lange soll ich sprechen?\nRania: Ungefähr zehn Minuten. Am besten erzählst du, wie du dein Zimmer gefunden hast und wie du dich auf das Praktikum vorbereitet hast. Das sind die Fragen, die immer kommen.\nJonas: Das kann ich machen. Soll ich Folien vorbereiten?\nRania: Nicht unbedingt. Aber bring ein paar Fotos mit, auf einem USB-Stick. Einen Laptop haben wir vor Ort.\nJonas: Okay. Müssen sich die Studierenden eigentlich anmelden?\nRania: Ja, über das Studierendenportal, bis spätestens Freitag, den 7. März. Wir wollen genug Stühle und Getränke organisieren.\nJonas: Kostet die Veranstaltung etwas?\nRania: Nein, sie ist kostenlos. Und für die Vortragenden gibt es danach ein gemeinsames Mittagessen mit den Kolleginnen vom International Office.\nJonas: Das klingt gut. Mit wem soll ich mich wegen der Details melden?\nRania: Am besten direkt bei Frau Haddad vom International Office. Ich schicke dir ihre E-Mail-Adresse.\nJonas: Perfekt. Dann bis bald!",
        items: [
          { q: "Datum des Infotags:", keys: ["12 maerz", "zwoelften maerz", "12ten maerz", "12 3", "12 03"], model: "Mittwoch, 12. März" },
          { q: "Uhrzeit von Jonas’ Beitrag:", keys: ["halb zwoelf", "halb 12", "11 30", "1130", "elf uhr dreissig"], model: "gegen halb zwölf (nach der Pause)" },
          { q: "Ort:", keys: ["hoersaal", "gebaeude c"], model: "großer Hörsaal, Gebäude C" },
          { q: "Länge des Beitrags:", keys: ["zehn minuten", "10 minuten", "10 min"], model: "ca. 10 Minuten" },
          { q: "Themen des Beitrags (ein Thema genügt):", keys: ["zimmer", "wohnung", "praktikum"], model: "Zimmersuche, Vorbereitung auf das Praktikum" },
          { q: "Was Jonas mitbringen soll:", keys: ["fotos", "usb", "bilder"], model: "Fotos auf einem USB-Stick" },
          { q: "Anmeldeschluss für Studierende:", keys: ["7 maerz", "siebten maerz", "freitag", "7 3", "07 03"], model: "Freitag, 7. März (Studierendenportal)" },
          { q: "Ansprechpartnerin:", keys: ["haddad"], model: "Frau Haddad (International Office)" },
        ] },

      { id: "HV2", kind: "rf", plays: 1, title: "Hörtext 2: Campusradio – Weniger Essen in der Mülltonne",
        instructions: "Sie hören ein Interview aus dem Campusradio. Sie hören das Interview einmal. Lesen Sie jetzt die Aussagen 9–18. Entscheiden Sie beim Hören: Ist die Aussage richtig oder falsch?",
        transcript: "Moderatorin: Willkommen bei „Campus am Mittag“. Heute geht es um ein Thema, das uns alle betrifft: Essen, das weggeworfen wird. Bei mir im Studio sind Herr Nasser, der Leiter unserer Mensa, und die Studentin Dana Yousef von der Umweltgruppe der Universität. Herr Nasser, wie viel Essen landet in der Mensa im Müll?\nHerr Nasser: Wir haben das im letzten Semester zwei Wochen lang genau gemessen. Pro Tag waren es im Durchschnitt etwa achtzig Kilogramm. Das hat uns selbst überrascht.\nModeratorin: Woher kommt diese Menge?\nHerr Nasser: Zum größten Teil sind es Reste auf den Tellern. Die Portionen waren oft zu groß. Ein kleinerer Teil sind Speisen, die am Ende des Tages übrig bleiben.\nModeratorin: Frau Yousef, Ihre Gruppe hat dann eine Aktion gestartet.\nDana Yousef: Genau. Wir haben zuerst eine Umfrage gemacht. Viele Studierende haben gesagt, dass sie gern kleinere Portionen hätten, aber nicht wussten, dass man danach fragen kann.\nModeratorin: Und was hat sich geändert?\nHerr Nasser: Seit diesem Semester gibt es jedes Hauptgericht in zwei Größen. Die kleine Portion ist etwas günstiger. Wer noch Hunger hat, kann kostenlos Reis oder Salat nachholen.\nModeratorin: Funktioniert das?\nHerr Nasser: Ja, sehr gut. Die Tellerreste sind um fast die Hälfte zurückgegangen. Gleichzeitig sind übrigens nicht weniger Gäste gekommen, eher mehr.\nModeratorin: Was passiert mit den Speisen, die abends übrig bleiben?\nDana Yousef: Da arbeiten wir mit einer Initiative aus der Nachbarschaft zusammen. Freiwillige holen die Reste ab und verteilen sie an Familien, die Unterstützung brauchen. Das läuft im Moment zweimal pro Woche.\nModeratorin: Gab es dabei Schwierigkeiten?\nHerr Nasser: Am Anfang schon. Wir mussten klären, wie man die Speisen sicher transportiert und kühlt. Dafür haben wir spezielle Boxen gekauft. Die Hygieneregeln sind uns sehr wichtig.\nModeratorin: Frau Yousef, was können die Studierenden selbst tun?\nDana Yousef: Ganz einfach: nur so viel nehmen, wie man wirklich isst. Und wer sein eigenes Gefäß mitbringt, kann Reste auch mitnehmen. Ab nächstem Monat bekommt man dafür sogar einen kleinen Rabatt.\nModeratorin: Gibt es weitere Pläne?\nHerr Nasser: Wir möchten im Herbst eine digitale Anzeige einführen, auf der man sieht, wie viel heute weggeworfen wurde. Wir hoffen, dass das die Leute noch mehr zum Nachdenken bringt.\nModeratorin: Vielen Dank Ihnen beiden!",
        items: [
          { s: "Die Mensa hat die Menge der Essensreste über einen Zeitraum von zwei Wochen gemessen.", a: "R" },
          { s: "Das Ergebnis der Messung hat die Mensa nicht überrascht.", a: "F" },
          { s: "Den größten Teil des Abfalls machen Speisen aus, die abends übrig bleiben.", a: "F" },
          { s: "Laut Umfrage wollten viele Studierende größere Portionen.", a: "F" },
          { s: "Für die kleine Portion bezahlt man weniger.", a: "R" },
          { s: "Seit der Änderung essen weniger Gäste in der Mensa.", a: "F" },
          { s: "Übrig gebliebene Speisen werden an Familien in der Nachbarschaft verteilt.", a: "R" },
          { s: "Der Transport der Speisen war von Anfang an problemlos.", a: "F" },
          { s: "Wer ein eigenes Gefäß mitbringt, bekommt bald einen Rabatt.", a: "R" },
          { s: "Im Herbst soll eine Anzeige zeigen, wie viel Essen weggeworfen wurde.", a: "R" },
        ] },

      { id: "HV3", kind: "notes", plays: 2, title: "Hörtext 3: Kurzvortrag – Arabische Wörter im Deutschen",
        instructions: "Sie hören einen kurzen Vortrag. Sie hören den Text zweimal. Lesen Sie jetzt die Aufgaben 19–25. Notieren Sie beim ersten und zweiten Hören Stichwörter.",
        transcript: "Dozentin: Guten Morgen! Heute möchte ich Ihnen zeigen, dass Sie schon mehr Deutsch können, als Sie denken. Im Deutschen gibt es nämlich eine ganze Reihe von Wörtern, die ursprünglich aus dem Arabischen kommen. Man nennt solche Wörter Lehnwörter.\nDie meisten dieser Wörter sind nicht direkt aus dem Arabischen ins Deutsche gekommen. Sie haben einen Umweg genommen, meistens über das Italienische, das Spanische oder das Türkische. Der Grund dafür ist der Handel: Im Mittelalter brachten Kaufleute aus Venedig und Genua nicht nur Waren aus dem arabischen Raum mit, sondern auch deren Namen.\nEin gutes Beispiel ist das Wort „Zucker“. Es geht auf das arabische „sukkar“ zurück und kam über das Italienische zu uns. Ähnlich ist es beim „Magazin“: Das arabische Wort „makhazin“ bedeutet Lager oder Speicher. Im Deutschen bezeichnete „Magazin“ zuerst ein Warenlager, erst später auch eine Zeitschrift.\nAndere Wörter kamen über das Türkische. Das wichtigste Beispiel für viele Studierende ist wohl der „Kaffee“, vom arabischen „qahwa“. Auch das „Sofa“ hat diesen Weg genommen.\nBesonders interessant sind Wörter aus der Wissenschaft. Im Mittelalter waren arabische Gelehrte führend in Mathematik, Astronomie und Medizin, und ihre Texte wurden ins Lateinische übersetzt. So kam zum Beispiel die „Algebra“ nach Europa, von „al-dschabr“. Auch das Wort „Ziffer“ hat einen arabischen Ursprung: „sifr“ bedeutet eigentlich „null“.\nVielleicht ist Ihnen aufgefallen, dass einige dieser Wörter mit „Al“ beginnen. Das ist der arabische Artikel. In „Alkohol“ oder „Algebra“ ist er Teil des deutschen Wortes geworden – Deutsche benutzen ihn, ohne es zu wissen.\nMein Tipp zum Schluss: Legen Sie sich eine Liste mit solchen Wörtern an. Das hilft beim Vokabellernen, weil Sie die Wörter mit etwas verbinden, das Sie schon kennen. Danke für Ihre Aufmerksamkeit!",
        items: [
          { q: "Fachbegriff für Wörter aus anderen Sprachen:", keys: ["lehnwoerter", "lehnwort"], model: "Lehnwörter" },
          { q: "Über welche Sprachen kamen die Wörter meist? (zwei Sprachen)", keys: ["italienisch", "spanisch", "tuerkisch"], model: "Italienisch, Spanisch, Türkisch" },
          { q: "Wer brachte die Wörter im Mittelalter mit?", keys: ["kaufleute", "haendler", "handel"], model: "Kaufleute (Handel), z. B. aus Venedig und Genua" },
          { q: "Ursprüngliche Bedeutung von „Magazin“:", keys: ["lager", "speicher", "warenlager"], model: "Lager / Speicher" },
          { q: "Wort, das über das Türkische kam (ein Beispiel):", keys: ["kaffee", "sofa"], model: "Kaffee, Sofa" },
          { q: "Ursprüngliche Bedeutung von „sifr“:", keys: ["null"], model: "null" },
          { q: "Tipp der Dozentin für das Vokabellernen:", keys: ["liste"], model: "eine Liste mit solchen Wörtern anlegen" },
        ] },
    ] },

    /* ------------------------------------------------------------ Schriftlicher Ausdruck */
    sa: {
      minutes: 60,
      title: "Schriftlicher Ausdruck: Ein Pflichtpraktikum für alle?",
      task: "Sie haben 60 Minuten Zeit. Schreiben Sie einen zusammenhängenden Text zum Thema „Pflichtpraktikum im Studium“.\n\nIn vielen Studiengängen ist ein Praktikum Pflicht, in anderen ist es freiwillig. Einige Hochschulen überlegen, ein Praktikum für alle Studierenden verpflichtend zu machen.\n\nSchreiben Sie zu allen folgenden Punkten:\n– Beschreiben Sie die Grafik.\n– Nennen Sie Vor- und Nachteile eines Pflichtpraktikums.\n– Äußern Sie Ihre Meinung zur Aussage „Jedes Studium sollte ein Pflichtpraktikum enthalten“ und begründen Sie sie.\n– Beschreiben Sie die Situation in Ihrem Heimatland.",
      question: "Jedes Studium sollte ein Pflichtpraktikum enthalten. Stimmen Sie zu?",
      graph: { kind: "bar", title: "Anteil der Studierenden mit Praktikumserfahrung nach Fachrichtung (fiktive Daten)", unit: "%",
        source: "Befragung von Studierenden im letzten Studienjahr (fiktive Daten)",
        labels: ["Ingenieurwiss.", "Wirtschaft", "Informatik", "Geisteswiss."],
        series: [{ name: "Praktikum gemacht", values: [88, 74, 61, 32] }] },
      pro: ["Studierende lernen den Berufsalltag kennen und können ihr Wissen anwenden.", "Kontakte zu Unternehmen erleichtern den Berufseinstieg.", "Man merkt früh, ob das Fach wirklich zu einem passt."],
      contra: ["Nicht in jedem Fach gibt es genug Praktikumsplätze.", "Unbezahlte Praktika sind für viele finanziell schwierig.", "Das Studium kann sich dadurch verlängern."],
      model: "Die Grafik zeigt, wie viele Studierende im letzten Studienjahr bereits ein Praktikum gemacht haben, und zwar getrennt nach vier Fachrichtungen. Am höchsten ist der Anteil in den Ingenieurwissenschaften mit 88 Prozent. Danach folgen die Wirtschaftswissenschaften mit 74 Prozent und die Informatik mit 61 Prozent. In den Geisteswissenschaften hat dagegen nur knapp ein Drittel der Befragten, nämlich 32 Prozent, Praktikumserfahrung.\n\nFür ein Pflichtpraktikum spricht vor allem, dass Studierende den Berufsalltag kennenlernen und ihr theoretisches Wissen anwenden können. Außerdem knüpfen sie Kontakte, die ihnen später bei der Jobsuche helfen. Ein weiterer Vorteil ist, dass man früh merkt, ob das gewählte Fach wirklich zu einem passt. Andererseits gibt es nicht in jedem Fach genug Praktikumsplätze, und unbezahlte Praktika sind für Studierende ohne finanzielle Unterstützung schwierig. Zudem kann sich das Studium verlängern.\n\nIch stimme der Aussage nur teilweise zu. Meiner Meinung nach sollte jedes Studium ein Praktikum enthalten, aber die Hochschulen müssen dafür sorgen, dass es genug Plätze gibt und dass die Praktika angemessen bezahlt werden. Sonst haben nur Studierende aus wohlhabenden Familien wirklich eine Chance.\n\nIn Jordanien ist die Situation unterschiedlich. An der German Jordanian University ist ein Praktikum in Deutschland ein fester Teil des Studiums, und viele Absolventen finden dadurch leichter eine Stelle. An anderen Universitäten ist ein Praktikum dagegen oft freiwillig, und viele Studierende suchen sich erst nach dem Abschluss einen Platz. Ich halte das Modell der GJU deshalb für ein gutes Beispiel." },

    /* ------------------------------------------------------------ Mündlicher Ausdruck */
    ma: { tasks: [
      { n: 1, title: "Aufgabe 1: Anruf beim Studierendenwerk", type: "Sich informieren (formell)", prepSec: 30, speakSec: 30,
        situation: "Sie verbringen Ihr Deutschlandjahr in Mainz und suchen ein Zimmer im Studierendenwohnheim. Sie rufen beim Studierendenwerk an.",
        prompt: "Stellen Sie sich vor, nennen Sie den Grund Ihres Anrufs und fragen Sie nach den Kosten und nach der Bewerbungsfrist.",
        model: "Guten Tag, mein Name ist Rami Odeh. Ich studiere an der German Jordanian University und mache ab Oktober mein Deutschlandjahr in Mainz. Ich rufe an, weil ich ein Zimmer im Wohnheim suche. Könnten Sie mir bitte sagen, wie viel ein Zimmer im Monat kostet? Und bis wann muss ich mich bewerben? Vielen Dank!",
        redemittel: ["Guten Tag, mein Name ist …", "Ich rufe an, weil …", "Könnten Sie mir bitte sagen, …?", "Ich würde gern wissen, …", "Bis wann muss ich …?", "Vielen Dank für die Auskunft."],
        check: [C("I introduced myself and said why I am calling.", "قدّمتُ نفسي وذكرتُ سبب الاتصال.", "Ich habe mich vorgestellt und den Grund genannt."),
          C("I asked about the cost and the deadline.", "سألتُ عن التكلفة والموعد النهائي.", "Ich habe nach den Kosten und der Frist gefragt."),
          C("I used formal, polite language (Sie, könnten, würde).", "استخدمتُ لغة رسمية مهذبة (Sie وkönnten وwürde).", "Ich habe höflich und formell gesprochen (Sie, könnten, würde)."),
          C("I finished within 30 seconds.", "أنهيتُ خلال 30 ثانية.", "Ich war in 30 Sekunden fertig.")] },
      { n: 2, title: "Aufgabe 2: Der Weg zur Uni in Ihrem Heimatland", type: "Berichten / Beschreiben (informell)", prepSec: 60, speakSec: 60,
        situation: "Eine deutsche Freundin möchte ein Semester in Ihrem Heimatland studieren. Sie fragt Sie, wie Studierende dort zur Universität kommen.",
        prompt: "Beschreiben Sie, welche Verkehrsmittel Studierende in Ihrem Heimatland nutzen und was dabei typisch oder schwierig ist.",
        model: "Also, in Jordanien fahren viele Studierende mit dem Bus oder mit Sammeltaxis zur Uni. Die Busse sind günstig, aber oft sehr voll, und es gibt keinen festen Fahrplan. Wer ein Auto hat oder dessen Eltern eins haben, fährt oft selbst – dann bildet man auch Fahrgemeinschaften mit Freunden. Mit dem Fahrrad fährt fast niemand, weil es im Sommer sehr heiß ist und es kaum Radwege gibt. Unsere Uni hat jetzt einen Shuttlebus aus Amman, das ist für dich bestimmt am praktischsten.",
        redemittel: ["Bei uns ist es so, dass …", "Die meisten Studierenden …", "Typisch ist …", "Schwierig ist, dass …", "Für dich wäre … am besten."],
        check: [C("I described the usual means of transport.", "وصفتُ وسائل النقل المعتادة.", "Ich habe die üblichen Verkehrsmittel beschrieben."),
          C("I mentioned something typical or difficult.", "ذكرتُ أمرًا معتادًا أو صعبًا.", "Ich habe etwas Typisches oder Schwieriges genannt."),
          C("I spoke informally to my friend (du).", "تحدثتُ بأسلوب غير رسمي مع صديقتي (du).", "Ich habe meine Freundin geduzt."),
          C("I used most of the minute.", "استخدمتُ معظم الدقيقة.", "Ich habe die Minute gut genutzt.")] },
      { n: 3, title: "Aufgabe 3: Eine Grafik beschreiben", type: "Grafik beschreiben (im Kurs)", prepSec: 90, speakSec: 120,
        situation: "In Ihrem Deutschkurs sprechen Sie über Mobilität. Sie sollen eine Grafik vorstellen.",
        prompt: "Beschreiben Sie, wie die Grafik aufgebaut ist, nennen Sie die wichtigsten Ergebnisse und vergleichen Sie sie mit der Situation in Ihrem Heimatland.",
        graph: { kind: "bar", title: "Wie Studierende in einer deutschen Universitätsstadt zur Uni kommen (fiktive Daten)", unit: "%",
          source: "Befragung von Studierenden (fiktive Daten)", labels: ["Fahrrad", "Bus / Bahn", "zu Fuß", "Auto"], series: [{ name: "Anteil", values: [38, 34, 18, 10] }] },
        model: "Die Grafik zeigt, wie Studierende in einer deutschen Universitätsstadt zur Uni kommen. Die Angaben sind in Prozent. Am häufigsten wird das Fahrrad genutzt, nämlich von 38 Prozent. Knapp dahinter folgen Bus und Bahn mit 34 Prozent. 18 Prozent gehen zu Fuß, und nur 10 Prozent fahren mit dem Auto. Auffällig ist also, dass das Auto die kleinste Rolle spielt. In Jordanien ist das ganz anders: Dort fahren viele mit dem Auto oder mit Sammeltaxis, und das Fahrrad wird kaum genutzt, unter anderem wegen der Hitze und der fehlenden Radwege.",
        redemittel: ["Die Grafik zeigt, …", "Die Angaben sind in Prozent.", "Am häufigsten …", "Danach folgt …", "Auffällig ist, dass …", "Im Vergleich dazu ist es in … so, dass …"],
        check: [C("I said what the chart shows and in which unit.", "ذكرتُ ما يعرضه الرسم وبأي وحدة.", "Ich habe Thema und Einheit der Grafik genannt."),
          C("I named the highest and the lowest values.", "ذكرتُ أعلى القيم وأدناها.", "Ich habe den höchsten und den niedrigsten Wert genannt."),
          C("I compared with my home country.", "قارنتُ ببلدي.", "Ich habe mit meinem Heimatland verglichen."),
          C("I used chart phrases (am häufigsten, danach folgt, auffällig ist).", "استخدمتُ عبارات وصف الرسوم (am häufigsten وdanach folgt وauffällig ist).", "Ich habe Redemittel zur Grafik benutzt.")] },
      { n: 4, title: "Aufgabe 4: Vorlesungen aufzeichnen?", type: "Meinung äußern (Tutorium)", prepSec: 120, speakSec: 90,
        situation: "Im Tutorium wird diskutiert, ob alle Vorlesungen aufgezeichnet und online gestellt werden sollen.",
        prompt: "Nennen Sie Vor- und Nachteile und sagen Sie, welche Meinung Sie haben. Begründen Sie Ihre Meinung.",
        model: "Ich finde die Frage sehr interessant. Ein großer Vorteil von Aufzeichnungen ist, dass man schwierige Stellen mehrmals ansehen kann. Das hilft besonders Studierenden, die nicht in ihrer Muttersprache studieren. Außerdem kann man eine Vorlesung nachholen, wenn man krank ist. Ein Nachteil ist aber, dass vielleicht weniger Studierende in den Hörsaal kommen und die Diskussionen leiden. Manche Lehrende fühlen sich auch unwohl, wenn sie gefilmt werden. Ich bin trotzdem dafür, Vorlesungen aufzuzeichnen, aber nur als Ergänzung. Die Anwesenheit sollte weiterhin wichtig sein, zum Beispiel durch kurze Aufgaben in der Vorlesung.",
        redemittel: ["Ein Vorteil ist, dass …", "Dafür spricht, dass …", "Ein Nachteil ist allerdings, dass …", "Dagegen spricht, dass …", "Ich bin der Meinung, dass …", "Deshalb finde ich, …"],
        check: [C("I gave at least one advantage.", "ذكرتُ ميزة واحدة على الأقل.", "Ich habe mindestens einen Vorteil genannt."),
          C("I gave at least one disadvantage.", "ذكرتُ عيبًا واحدًا على الأقل.", "Ich habe mindestens einen Nachteil genannt."),
          C("I stated my opinion clearly and gave a reason.", "عبّرتُ عن رأيي بوضوح وعلّلته.", "Ich habe meine Meinung klar gesagt und begründet."),
          C("I connected my ideas (außerdem, aber, deshalb).", "ربطتُ أفكاري (außerdem وaber وdeshalb).", "Ich habe meine Gedanken verbunden (außerdem, aber, deshalb).")] },
      { n: 5, title: "Aufgabe 5: Wohnheim oder WG?", type: "Ratschlag geben (informell)", prepSec: 60, speakSec: 60,
        situation: "Ein Freund geht bald nach Deutschland. Er kann nicht entscheiden, ob er in ein Studierendenwohnheim oder in eine Wohngemeinschaft ziehen soll.",
        prompt: "Geben Sie ihm einen Rat und begründen Sie ihn, wenn möglich mit eigenen Erfahrungen.",
        model: "Ich an deiner Stelle würde zuerst ins Wohnheim ziehen. Dort ist die Miete meistens günstiger, und du lernst schnell andere internationale Studierende kennen. Das hilft am Anfang sehr. Eine WG ist zwar gemütlicher, und du sprichst mehr Deutsch, aber die Suche ist schwierig und dauert lange. Mein Cousin hat drei Monate gesucht! Du kannst ja nach dem ersten Semester immer noch in eine WG wechseln, wenn du die Stadt besser kennst.",
        redemittel: ["Ich an deiner Stelle würde …", "Ich empfehle dir, …", "Das hat den Vorteil, dass …", "Meine Erfahrung ist, dass …", "Du könntest auch …"],
        check: [C("I gave clear advice.", "قدّمتُ نصيحة واضحة.", "Ich habe einen klaren Rat gegeben."),
          C("I gave at least one reason.", "ذكرتُ سببًا واحدًا على الأقل.", "Ich habe meinen Rat begründet."),
          C("I used würde / könntest / empfehle.", "استخدمتُ würde / könntest / empfehle.", "Ich habe würde / könntest / empfehle benutzt."),
          C("I spoke informally (du).", "تحدثتُ بأسلوب غير رسمي (du).", "Ich habe geduzt.")] },
    ] },
  });

  /* the right answer was written first in each multiple-choice item; spread it over a, b and c (fixed order, so results stay comparable).
     Shared with js/gjudaf-mocks-2.js and js/gjudaf-mocks-3.js. */
  T.spreadAnswers = (mock, pos) => mock.lv.parts[1].items.forEach((it, i) => { const o = it.options.slice(), right = o.shift(); o.splice(pos[i], 0, right); it.options = o; it.correct = pos[i]; });
  T.spreadAnswers(T.mocks[T.mocks.length - 1], [0, 2, 1, 1, 0, 2, 2, 1, 0, 1]);
})();
