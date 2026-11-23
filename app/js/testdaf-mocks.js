/* LeseTheorie Deutsch – TestDaF Modelltests (klassisches Papierformat)
 * Original practice material written for this app. Format modelled on the
 * classic paper TestDaF (LV 60/30, HV 40/25, SA 60, MA 7 tasks); no text is
 * taken from official Modellsaetze. All statistics are fictitious.
 * Loads after js/testdaf.js.
 */
(function () {
  const T = window.LT_TESTDAF = window.LT_TESTDAF || {};

  const NOTE = {
    en: "Original practice test in the classic (paper-based) TestDaF format, written for this app. It is not an official TestDaF test or Modellsatz.",
    ar: "اختبار تدريبي أصلي بالصيغة الكلاسيكية (الورقية) لامتحان TestDaF، أُعِدّ خصيصًا لهذا التطبيق. وهو ليس اختبارًا رسميًا ولا نموذجًا رسميًا من TestDaF.",
    de: "Originaler Übungstest im klassischen (papierbasierten) TestDaF-Format, eigens für diese App geschrieben. Kein offizieller TestDaF und kein offizieller Modellsatz."
  };

  const LV1_INSTR = "Sie suchen für verschiedene Personen passende Angebote. Lesen Sie zuerst die Aufgaben 1–10 und dann die Texte A–H. Welcher Text passt zu welcher Person? Jeder Text kann nur einmal gewählt werden. Es ist möglich, dass es für eine Person keinen passenden Text gibt. Schreiben Sie in diesem Fall „0“.";
  const LV2_INSTR = "Lesen Sie den folgenden Text und lösen Sie anschließend die Aufgaben 11–20. Wählen Sie bei jeder Aufgabe die passende Antwort. Es gibt jeweils nur eine richtige Lösung.";
  const LV3_INSTR = "Lesen Sie den folgenden Text. Entscheiden Sie bei den Aufgaben 21–30, ob die Aussage mit dem Text übereinstimmt (Ja), ob sie dem Text widerspricht (Nein) oder ob der Text dazu nichts sagt (Text sagt dazu nichts).";
  const HV1_INSTR = "Sie hören ein Gespräch. Sie hören dieses Gespräch einmal. Lesen Sie jetzt die Aufgaben 1–8. Notieren Sie beim Hören Stichwörter. Ganze Sätze sind nicht nötig.";
  const HV2_INSTR = "Sie hören ein Gespräch aus dem Radio. Sie hören dieses Gespräch einmal. Lesen Sie jetzt die Aussagen 9–18. Entscheiden Sie beim Hören: Ist die Aussage richtig oder falsch?";
  const HV3_INSTR = "Sie hören einen Text aus dem Bereich Wissenschaft. Sie hören diesen Text zweimal. Lesen Sie jetzt die Aufgaben 19–25. Notieren Sie beim ersten und zweiten Hören Stichwörter.";
  const SA_TASK_INTRO = "Sie haben insgesamt 60 Minuten Zeit. Beschreiben Sie zuerst die Grafik. Verwenden Sie dafür höchstens 20 Minuten. Nehmen Sie danach zur Frage Stellung: Geben Sie die Argumente wieder, die dafür und dagegen sprechen, und gewichten Sie sie. Begründen Sie Ihre eigene Meinung. Gehen Sie auch auf die Situation in Ihrem Heimatland (zum Beispiel Jordanien) ein. Schreiben Sie einen zusammenhängenden, gut gegliederten Text.";

  /* ================================================================== */
  /* MODELLTEST A                                                         */
  /* ================================================================== */
  const MOCK_A = {
    id: "A",
    title: "Modelltest A (klassisches Format)",
    note: NOTE,

    lv: {
      minutes: 60,
      parts: [
        {
          id: "LV1",
          kind: "match",
          title: "Lesetext 1: Angebote für Studierende im Wintersemester",
          instructions: LV1_INSTR,
          minutes: 10,
          options: [
            { key: "A", title: "Schreibwerkstatt: Die erste Hausarbeit",
              text: `Wie finde ich eine Fragestellung? Wie gliedere ich meinen Text, und wie zitiere ich richtig? In unserer Schreibwerkstatt arbeiten Sie an Ihrem eigenen Projekt. Bringen Sie einen Entwurf oder eine Gliederung mit: Erfahrene Tutorinnen und Tutoren geben Ihnen in Kleingruppen ein ausführliches Feedback. Termine: jeden Donnerstag von 17 bis 19 Uhr im Schreibzentrum, Raum 2.014. Bitte melden Sie sich spätestens eine Woche vorher per E-Mail an.` },
            { key: "B", title: "Sprachtandem – voneinander lernen",
              text: `Sie möchten Ihre Sprachkenntnisse im Alltag verbessern? Das Tandem-Programm des Sprachenzentrums bringt Studierende mit unterschiedlichen Muttersprachen zusammen. Sie treffen sich regelmäßig mit Ihrer Partnerin oder Ihrem Partner, sprechen die Hälfte der Zeit Deutsch und die andere Hälfte in Ihrer eigenen Sprache. Besonders gesucht werden zurzeit Partnerinnen und Partner für Arabisch, Türkisch und Spanisch. Das Angebot ist kostenlos; die Vermittlung erfolgt über ein Online-Formular.` },
            { key: "C", title: "Datenanalyse für Einsteiger",
              text: `Viele Abschlussarbeiten beruhen auf Fragebögen oder Messreihen – doch wie wertet man die Daten aus? In diesem Kompaktkurs lernen Sie die Grundlagen der Statistiksoftware R kennen: Daten einlesen, Tabellen und Diagramme erstellen, einfache Tests durchführen. Vorkenntnisse sind nicht nötig, ein eigener Laptop dagegen schon. Der Kurs findet an drei Samstagen im November statt und richtet sich vor allem an Studierende der Sozial- und Wirtschaftswissenschaften.` },
            { key: "D", title: "Sicher auftreten im Seminar",
              text: `Ihr Herz klopft, sobald Sie vor einer Gruppe sprechen sollen? Im Workshop „Referate überzeugend halten“ üben Sie, einen Vortrag klar aufzubauen, frei zu sprechen und mit Fragen aus dem Publikum umzugehen. Alle Teilnehmenden halten eine kurze Präsentation, die auf Video aufgenommen und anschließend gemeinsam besprochen wird. Die Gruppen sind auf zwölf Personen begrenzt, die Teilnahmegebühr beträgt 10 Euro.` },
            { key: "E", title: "Career Service: Unterlagen-Check",
              text: `Sie bewerben sich um ein Praktikum oder um Ihre erste Stelle? Lassen Sie Ihren Lebenslauf und Ihr Anschreiben von unseren Beraterinnen prüfen. In einem dreißigminütigen Einzelgespräch erhalten Sie Hinweise zu Aufbau, Formulierungen und typischen Fehlern. Auch englischsprachige Bewerbungen werden besprochen. Bitte buchen Sie einen Termin über unser Online-Portal und senden Sie Ihre Unterlagen spätestens zwei Tage vor dem Gespräch.` },
            { key: "F", title: "Gelassen durch die Prüfungszeit",
              text: `Lernstoff ohne Ende, zu wenig Zeit und schlaflose Nächte vor der Klausur? Die Psychologische Beratungsstelle bietet eine Gruppe für Studierende an, die unter Prüfungsdruck leiden. An vier Abenden erarbeiten Sie einen realistischen Lernplan, lernen Entspannungstechniken kennen und tauschen sich mit anderen Betroffenen aus. Alle Gespräche sind vertraulich. Eine Anmeldung im Sekretariat der Beratungsstelle ist erforderlich.` },
            { key: "G", title: "Fit in der Literaturrecherche",
              text: `Die Universitätsbibliothek lädt zu einer neunzigminütigen Schulung ein. Sie erfahren, wie Sie im Katalog und in den wichtigsten Fachdatenbanken gezielt nach Büchern und Zeitschriftenaufsätzen suchen, wie Sie Volltexte auch von zu Hause aus abrufen und wie Sie Ihre Quellen mit einem Literaturverwaltungsprogramm ordnen. Treffpunkt ist die Information im Erdgeschoss. Eine Anmeldung ist nicht nötig.` },
            { key: "H", title: "Buddy-Programm für Neuankömmlinge",
              text: `Neu in der Stadt und noch ohne Kontakte? Das International Office vermittelt internationalen Studierenden für die ersten Wochen eine erfahrene Studentin oder einen erfahrenen Studenten als „Buddy“. Ihr Buddy hilft bei den ersten Schritten an der Universität und zeigt Ihnen die Stadt. Außerdem gibt es monatliche Ausflüge und einen Stammtisch, bei dem Sie Studierende aus aller Welt kennenlernen.` }
          ],
          items: [
            { id: "A-LV1-1", text: "Ein Austauschstudent der German Jordanian University möchte sein Alltagsdeutsch mit einer Muttersprachlerin üben und ihr dafür Arabisch beibringen.", answer: "B" },
            { id: "A-LV1-2", text: "Eine Masterstudentin hat für ihre Abschlussarbeit 300 Fragebögen gesammelt, weiß aber nicht, wie sie die Ergebnisse auswerten soll.", answer: "C" },
            { id: "A-LV1-3", text: "Ein Student sucht einen bezahlten Nebenjob, bei dem er im Labor eines Instituts mitarbeiten kann.", answer: "0" },
            { id: "A-LV1-4", text: "Eine Erstsemesterstudentin hat bereits eine Gliederung für ihre erste Hausarbeit und möchte wissen, ob diese sinnvoll ist.", answer: "A" },
            { id: "A-LV1-5", text: "Ein Student muss nächsten Monat ein Referat halten und wird schon bei dem Gedanken daran nervös.", answer: "D" },
            { id: "A-LV1-6", text: "Eine Studentin möchte Fachaufsätze für ihr Seminar finden und sie auch abends am eigenen Schreibtisch lesen können.", answer: "G" },
            { id: "A-LV1-7", text: "Ein Doktorand möchte sein Anschreiben für eine Stelle in einem Unternehmen überprüfen lassen.", answer: "E" },
            { id: "A-LV1-8", text: "Eine Studentin möchte zweimal pro Woche abends Sport treiben, am liebsten in einer Mannschaft.", answer: "0" },
            { id: "A-LV1-9", text: "Ein Student kann sich vor den Klausuren kaum konzentrieren und schläft seit Wochen schlecht.", answer: "F" },
            { id: "A-LV1-10", text: "Eine Studentin aus Brasilien ist gerade angekommen und kennt in der Stadt noch niemanden.", answer: "H" }
          ]
        },
        {
          id: "LV2",
          kind: "mc",
          title: "Lesetext 2: Ein Zimmer gegen Hilfe im Alltag",
          instructions: LV2_INSTR,
          minutes: 20,
          text: `Als Lukas Brenner im vergangenen Herbst sein Studium der Elektrotechnik begann, hatte er ein Problem, das viele Erstsemester kennen: Er fand kein bezahlbares Zimmer. Wochenlang schrieb er Nachrichten an Wohngemeinschaften, ging zu Besichtigungen mit dreißig anderen Bewerberinnen und Bewerbern und erhielt am Ende doch nur Absagen. Heute wohnt der 20-Jährige in einer hellen Altbauwohnung nahe der Innenstadt – zusammen mit der 81-jährigen Gertrud Haas. Miete zahlt er dafür kaum, nur einen kleinen Anteil an den Nebenkosten. Stattdessen trägt er die Einkäufe in den dritten Stock, kümmert sich um den kleinen Garten hinter dem Haus und erklärt seiner Mitbewohnerin, wie man Fotos auf dem Tablet verschickt.

Das Prinzip, nach dem die beiden zusammenleben, heißt „Wohnen für Hilfe“. Die Regel ist einfach: Für jeden Quadratmeter Wohnraum leisten die Studierenden etwa eine Stunde Unterstützung im Monat. Wer ein Zimmer von 15 Quadratmetern bewohnt, hilft also rund 15 Stunden im Monat im Haushalt mit. Pflegeleistungen sind ausdrücklich ausgeschlossen; es geht um Gesellschaft und um Tätigkeiten des Alltags. Vermittelt werden die Wohnpartnerschaften in vielen Städten von Studierendenwerken oder sozialen Vereinen, die beide Seiten vorher ausführlich beraten.

Die Idee ist keineswegs neu, doch lange war sie kaum bekannt. Erst seit die Mieten in vielen Universitätsstädten deutlich gestiegen sind, wächst das Interesse – vor allem auf Seiten der Studierenden. „Wir haben inzwischen viel mehr Anfragen von jungen Leuten als Angebote von Seniorinnen und Senioren“, berichtet Miriam Kofler, die das Projekt bei einem Studierendenwerk betreut. Viele ältere Menschen hätten zwar ein leeres Zimmer, scheuten aber den Schritt, eine fremde Person in ihre Wohnung zu lassen. „Manche fürchten, ihre Ruhe zu verlieren, andere haben Angst vor Konflikten, aus denen sie nicht mehr herauskommen.“

Um solche Befürchtungen abzubauen, legen die Vermittlungsstellen großen Wert auf das Kennenlernen. Bevor ein Vertrag unterschrieben wird, treffen sich die künftigen Wohnpartner mehrmals, oft zunächst in den Räumen des Studierendenwerks, später in der Wohnung selbst. In einer schriftlichen Vereinbarung wird genau festgehalten, welche Aufgaben übernommen werden und wann. „Gerade diese Klarheit ist entscheidend“, sagt Kofler. „Wenn nur vereinbart wird, dass man sich gegenseitig ein bisschen hilft, sind Enttäuschungen fast programmiert.“ Außerdem gibt es eine Probezeit von einem Monat, in der beide Seiten die Partnerschaft ohne Begründung beenden können.

Für Gertrud Haas war der Entschluss dennoch nicht leicht. Nach dem Tod ihres Mannes lebte sie mehrere Jahre allein; ihre Kinder wohnen weit entfernt. „Am Anfang habe ich mich gefragt, ob ich mich an einen jungen Mann im Haus gewöhnen kann, der abends Musik hört und morgens lange schläft“, erzählt sie und lacht. Inzwischen frühstücken die beiden am Wochenende gemeinsam, und Lukas hat ihr beigebracht, mit ihrer Enkelin in Kanada per Video zu telefonieren. „Ich fühle mich sicherer, seit jemand im Haus ist“, sagt sie. „Und ich lerne jeden Tag etwas Neues.“

Auch Lukas möchte die Erfahrung nicht missen, obwohl sie nicht immer einfach ist. Während der Prüfungszeit fiel es ihm schwer, die vereinbarten Stunden einzuhalten. „Da mussten wir neu verhandeln“, erzählt er. Die beiden einigten sich darauf, dass er die fehlenden Stunden in den Semesterferien nachholt. Solche Lösungen seien typisch, meint Miriam Kofler: Erfolgreiche Wohnpartnerschaften zeichneten sich nicht dadurch aus, dass es keine Probleme gebe, sondern dadurch, dass offen darüber gesprochen werde.

Fachleute sehen in dem Modell dennoch keine Lösung für die Wohnungsknappheit insgesamt. Dafür sei die Zahl der Partnerschaften zu gering, sagt der Stadtsoziologe Bernd Aurich. Gleichwohl hält er das Konzept für wertvoll: „Es nutzt Wohnraum, der sonst leer stehen würde, und es bringt Menschen zusammen, die sich im Alltag kaum begegnen.“ Damit mehr ältere Menschen mitmachen, schlägt Aurich vor, das Angebot gezielter bekannt zu machen – etwa über Hausarztpraxen, Kirchengemeinden und Seniorentreffs. Gerade dort erreiche man jene, die von einer Wohnpartnerschaft am meisten profitieren könnten, aber nie davon gehört hätten.`,
          items: [
            { q: "Lukas hatte zu Beginn seines Studiums Schwierigkeiten, weil …",
              options: ["er trotz vieler Bewerbungen kein Zimmer bekam.", "er nicht in einer Wohngemeinschaft leben wollte.", "die freien Zimmer zu weit von der Universität entfernt lagen."],
              correct: 0, ev: "erhielt am Ende doch nur Absagen" },
            { q: "Für sein Zimmer bei Frau Haas bezahlt Lukas …",
              options: ["die übliche Miete, aber keine Nebenkosten.", "überhaupt nichts.", "nur einen Teil der Nebenkosten."],
              correct: 2, ev: "nur einen kleinen Anteil an den Nebenkosten" },
            { q: "Nach dem Prinzip „Wohnen für Hilfe“ …",
              options: ["übernehmen die Studierenden die Pflege der älteren Menschen.", "hängt der Umfang der Hilfe von der Größe des Zimmers ab.", "bestimmen die Vermieter frei, wie viele Stunden geholfen wird."],
              correct: 1, ev: "Für jeden Quadratmeter Wohnraum leisten die Studierenden etwa eine Stunde Unterstützung im Monat." },
            { q: "Laut Miriam Kofler gibt es zurzeit …",
              options: ["mehr interessierte Studierende als angebotene Zimmer.", "zu wenige Studierende, die mitmachen wollen.", "ungefähr gleich viele Anfragen von beiden Seiten."],
              correct: 0, ev: "Wir haben inzwischen viel mehr Anfragen von jungen Leuten als Angebote von Seniorinnen und Senioren" },
            { q: "Viele ältere Menschen zögern, weil sie …",
              options: ["das freie Zimmer selbst noch brauchen.", "Bedenken haben, mit einer fremden Person zusammenzuwohnen.", "die Kosten der Vermittlung scheuen."],
              correct: 1, ev: "scheuten aber den Schritt, eine fremde Person in ihre Wohnung zu lassen" },
            { q: "Bevor die Wohnpartnerschaft beginnt, …",
              options: ["wird schriftlich geregelt, welche Aufgaben anfallen.", "wohnen die Studierenden einen Monat lang kostenlos zur Probe.", "kontrolliert eine Beraterin den Zustand der Wohnung."],
              correct: 0, ev: "In einer schriftlichen Vereinbarung wird genau festgehalten, welche Aufgaben übernommen werden und wann." },
            { q: "Während der Probezeit …",
              options: ["muss man einen Grund nennen, wenn man die Partnerschaft beenden will.", "zahlen die Studierenden eine höhere Miete.", "können beide Seiten die Partnerschaft ohne Begründung beenden."],
              correct: 2, ev: "in der beide Seiten die Partnerschaft ohne Begründung beenden können" },
            { q: "Gertrud Haas …",
              options: ["wurde von ihren Kindern zu diesem Schritt überredet.", "hatte zunächst Zweifel, ob das Zusammenleben funktionieren würde.", "wollte ursprünglich lieber eine Studentin aufnehmen."],
              correct: 1, ev: "Am Anfang habe ich mich gefragt, ob ich mich an einen jungen Mann im Haus gewöhnen kann" },
            { q: "Als Lukas in der Prüfungszeit weniger helfen konnte, …",
              options: ["beendete Frau Haas die Partnerschaft.", "zahlte er für diese Zeit eine Miete.", "vereinbarten die beiden, die Stunden später nachzuholen."],
              correct: 2, ev: "Die beiden einigten sich darauf, dass er die fehlenden Stunden in den Semesterferien nachholt." },
            { q: "Der Stadtsoziologe Bernd Aurich meint, das Modell …",
              options: ["könne die Wohnungsnot in den Städten beseitigen.", "solle dort bekannt gemacht werden, wo ältere Menschen erreichbar sind.", "sei für ältere Menschen eher ungeeignet."],
              correct: 1, ev: "schlägt Aurich vor, das Angebot gezielter bekannt zu machen" }
          ]
        },
        {
          id: "LV3",
          kind: "jnt",
          title: "Lesetext 3: Schlaf als Lernphase",
          instructions: LV3_INSTR,
          minutes: 20,
          text: `Dass ausreichender Schlaf für die geistige Leistungsfähigkeit wichtig ist, gehört zum Alltagswissen. Weniger bekannt ist, dass Schlaf nicht nur der Erholung dient, sondern aktiv an der Bildung von Erinnerungen beteiligt ist. In der Gedächtnisforschung spricht man in diesem Zusammenhang von Konsolidierung: Neu aufgenommene Informationen, die zunächst leicht störanfällig sind, werden in eine stabilere Form überführt. Zahlreiche Untersuchungen der vergangenen Jahrzehnte deuten darauf hin, dass dieser Prozess im Schlaf besonders wirksam abläuft. Wie er im Einzelnen funktioniert, beschäftigt Psychologie, Medizin und Neurowissenschaften gleichermaßen.

Ein häufig verwendetes Versuchsdesign sieht folgendermaßen aus: Versuchspersonen lernen am Abend eine Liste von Wortpaaren und werden am nächsten Morgen abgefragt. Eine Vergleichsgruppe lernt dieselbe Liste am Morgen und wird nach zwölf Stunden Wachsein am Abend getestet. In solchen Studien schneidet die Gruppe, die zwischen Lernen und Abfrage geschlafen hat, in der Regel besser ab. Kritiker haben allerdings eingewandt, dass sich die beiden Gruppen nicht nur im Schlaf unterscheiden, sondern auch in der Tageszeit, zu der gelernt und getestet wird. Neuere Untersuchungen versuchen deshalb, solche Störfaktoren durch zusätzliche Kontrollbedingungen auszuschließen, etwa durch einen kurzen Mittagsschlaf.

Besonders gut untersucht ist die Rolle des sogenannten Tiefschlafs, der vor allem in der ersten Nachthälfte auftritt. Nach einem verbreiteten Modell werden in dieser Phase Gedächtnisinhalte, die tagsüber im Hippocampus zwischengespeichert wurden, wiederholt aktiviert und schrittweise in die Großhirnrinde übertragen. Man kann sich diesen Vorgang vereinfacht als nächtliches Wiederholen des Gelernten vorstellen. Messungen der Hirnaktivität bei Tieren und Menschen haben Muster gezeigt, die mit dieser Annahme vereinbar sind. Ob alle Arten von Gedächtnisinhalten auf diese Weise verarbeitet werden, ist jedoch umstritten.

Denn nicht jedes Wissen ist gleich. Die Forschung unterscheidet unter anderem zwischen dem deklarativen Gedächtnis, also dem Wissen über Fakten und Ereignisse, und dem prozeduralen Gedächtnis, zu dem motorische Fertigkeiten wie das Spielen eines Instruments gehören. Für das prozedurale Lernen scheinen andere Schlafphasen eine größere Rolle zu spielen als für das Faktenwissen. Die Befundlage ist hier allerdings weniger einheitlich, und manche Ergebnisse ließen sich in Folgestudien nicht wiederholen.

Bemerkenswert ist, dass der Schlaf Informationen offenbar nicht wahllos festigt. Mehrere Experimente legen nahe, dass Inhalte, von denen die Versuchspersonen wissen, dass sie später abgefragt werden, stärker vom Schlaf profitieren als andere. Das Gehirn scheint also eine Auswahl zu treffen und bevorzugt das zu stabilisieren, was für die Zukunft als bedeutsam eingeschätzt wird. Auch emotional bewegende Erlebnisse werden im Schlaf offenbar bevorzugt verarbeitet.

Umgekehrt beeinträchtigt Schlafmangel nicht nur das Behalten, sondern bereits die Aufnahme neuer Informationen. Wer eine Nacht nicht oder nur sehr wenig geschlafen hat, lernt am folgenden Tag deutlich schlechter. Dieser Effekt lässt sich durch nachträglichen Schlaf nur teilweise ausgleichen. Für Studierende, die vor Prüfungen häufig die Nacht durcharbeiten, ist das eine ernüchternde Erkenntnis: Die zusätzlichen Lernstunden werden durch die verminderte Leistungsfähigkeit oft mehr als aufgehoben.

Auch kurze Schlafphasen am Tag können offenbar zur Festigung beitragen. In mehreren Laborstudien erinnerten sich Versuchspersonen, die nach einer Lerneinheit eine Stunde schlafen durften, besser an das Gelernte als Personen, die in derselben Zeit wach blieben und einen Film ansahen. Wie lang ein solcher Mittagsschlaf idealerweise sein sollte, ist allerdings noch nicht geklärt. Zudem lassen sich Ergebnisse aus dem Labor nicht ohne Weiteres auf den Alltag übertragen, in dem Lärm, Zeitdruck und unregelmäßige Tagesabläufe den Schlaf beeinflussen. Fachleute warnen deshalb davor, aus einzelnen Experimenten allgemeine Empfehlungen abzuleiten.

Welche praktischen Folgerungen lassen sich aus diesen Befunden ziehen? Zunächst spricht vieles dafür, Lernphasen über mehrere Tage zu verteilen, damit zwischen den Einheiten jeweils Schlafphasen liegen. Dagegen ist die Hoffnung, man könne im Schlaf gänzlich neue Inhalte lernen, etwa durch das Abspielen von Vokabeln über Kopfhörer, wissenschaftlich nicht gedeckt. Hier gilt es, sorgfältig zwischen der Festigung bereits gelernter Inhalte und dem Erwerb neuen Wissens zu unterscheiden. Schließlich betonen Fachleute, dass die Schlafforschung zwar wichtige Hinweise liefert, aber keine einfachen Rezepte: Wie viel Schlaf ein Mensch benötigt, ist individuell verschieden.`,
          items: [
            { s: "Nach heutigem Wissen dient Schlaf ausschließlich der Erholung.", a: "N",
              ev: "dass Schlaf nicht nur der Erholung dient, sondern aktiv an der Bildung von Erinnerungen beteiligt ist" },
            { s: "Neu gelernte Informationen sind zunächst weniger stabil als später.", a: "J",
              ev: "Neu aufgenommene Informationen, die zunächst leicht störanfällig sind, werden in eine stabilere Form überführt." },
            { s: "In typischen Experimenten schneiden Personen, die nach dem Lernen geschlafen haben, meist besser ab.", a: "J",
              ev: "In solchen Studien schneidet die Gruppe, die zwischen Lernen und Abfrage geschlafen hat, in der Regel besser ab." },
            { s: "Frauen behalten Wortpaare im Allgemeinen besser als Männer.", a: "T",
              ev: "Der Text vergleicht keine Geschlechter. Über Unterschiede zwischen Frauen und Männern wird nichts gesagt." },
            { s: "Der Tiefschlaf tritt hauptsächlich in der zweiten Hälfte der Nacht auf.", a: "N",
              ev: "der vor allem in der ersten Nachthälfte auftritt" },
            { s: "Es ist unter Fachleuten unbestritten, dass alle Gedächtnisinhalte im Tiefschlaf verarbeitet werden.", a: "N",
              ev: "Ob alle Arten von Gedächtnisinhalten auf diese Weise verarbeitet werden, ist jedoch umstritten." },
            { s: "Musikerinnen und Musiker brauchen mehr Schlaf als andere Menschen.", a: "T",
              ev: "Das Instrument wird nur als Beispiel für das prozedurale Gedächtnis genannt. Über den Schlafbedarf von Musikern sagt der Text nichts." },
            { s: "Informationen, die man für wichtig hält, werden im Schlaf offenbar bevorzugt gefestigt.", a: "J",
              ev: "bevorzugt das zu stabilisieren, was für die Zukunft als bedeutsam eingeschätzt wird" },
            { s: "Nach einer schlaflosen Nacht fällt das Lernen am nächsten Tag schwerer.", a: "J",
              ev: "Wer eine Nacht nicht oder nur sehr wenig geschlafen hat, lernt am folgenden Tag deutlich schlechter." },
            { s: "Kurze Pausen von zehn Minuten innerhalb einer Lerneinheit verbessern die Konzentration am stärksten.", a: "T",
              ev: "Der Text empfiehlt nur, Lernphasen über mehrere Tage zu verteilen. Zu kurzen Pausen innerhalb einer Lerneinheit macht er keine Aussage." }
          ]
        }
      ]
    },

    hv: {
      minutes: 40,
      parts: [
        {
          id: "HV1",
          kind: "notes",
          plays: 1,
          title: "Hörtext 1: Gespräch über eine Exkursion",
          instructions: HV1_INSTR,
          transcript: `Karim: Hallo Jana, hast du kurz Zeit? Ich habe die Rundmail zur Exkursion bekommen, aber ehrlich gesagt habe ich sie nur überflogen.
Jana: Klar, kein Problem. Ich habe sie gestern genau gelesen. Also, die geologische Exkursion in den Harz findet am Samstag, dem 14. Juni, statt. Ursprünglich war ja der 7. Juni geplant, aber der Termin wurde verschoben.
Karim: Gut, dass du das sagst. Und wo treffen wir uns? Wieder vor der Mensa?
Jana: Nein, diesmal nicht. Treffpunkt ist der Parkplatz hinter dem Geologie-Institut, weil der Bus dort besser halten kann.
Karim: Und wann geht es los?
Jana: Der Bus fährt um 7:30 Uhr ab. Wir sollen aber eine Viertelstunde früher da sein, damit Frau Dr. Weber die Teilnehmerliste kontrollieren kann.
Karim: Puh, so früh am Samstag! Was muss ich denn mitnehmen?
Jana: Feste Schuhe und Regenkleidung, das Wetter im Gebirge kann schnell umschlagen. Hämmer und Lupen stellt das Institut zur Verfügung. Nur eine Schutzbrille muss jeder selbst mitbringen.
Karim: Die habe ich noch vom Laborpraktikum. Und was kostet die Exkursion?
Jana: Den Bus bezahlt der Fachbereich. Wir müssen nur das Mittagessen in einer Gaststätte selbst bezahlen, das sind ungefähr 12 Euro.
Karim: Das ist in Ordnung. Muss man sich vorher anmelden?
Jana: Ja, und zwar bis nächsten Mittwoch. Danach werden die freien Plätze an Leute von der Warteliste vergeben.
Karim: Schicke ich Frau Weber dann einfach eine Mail?
Jana: Nein, eben nicht. Die Anmeldung läuft nur über die Lernplattform. Dort gibt es im Kurs eine Liste, in die man sich einträgt.
Karim: Alles klar. Und muss man danach noch etwas abgeben?
Jana: Ja, jeder schreibt ein Protokoll von etwa fünf Seiten. Das muss man zwei Wochen nach der Exkursion abgeben. Es zählt übrigens zur Note des Seminars.
Karim: Okay. Danke, Jana, jetzt weiß ich Bescheid. Dann sehen wir uns am Samstag am Parkplatz!
Jana: Genau, bis dann!`,
          items: [
            { q: "Datum der Exkursion:", keys: ["14 juni", "vierzehnten juni", "vierzehnter juni", "14ten juni"], model: "Samstag, 14. Juni" },
            { q: "Treffpunkt:", keys: ["parkplatz"], model: "Parkplatz hinter dem Geologie-Institut" },
            { q: "Abfahrt des Busses:", keys: ["730", "halb acht", "sieben uhr dreissig", "sieben dreissig"], model: "7:30 Uhr" },
            { q: "Das muss jeder selbst mitbringen (Ausrüstung):", keys: ["schutzbrille", "brille"], model: "eine Schutzbrille" },
            { q: "Kosten für die Teilnehmenden:", keys: ["12 euro", "zwoelf euro", "12euro"], model: "ca. 12 Euro (Mittagessen)" },
            { q: "Anmeldeschluss:", keys: ["mittwoch"], model: "nächster Mittwoch" },
            { q: "Anmeldung über:", keys: ["lernplattform", "plattform"], model: "die Lernplattform (Liste im Kurs)" },
            { q: "Nach der Exkursion abzugeben:", keys: ["protokoll"], model: "ein Protokoll (ca. 5 Seiten)" }
          ]
        },
        {
          id: "HV2",
          kind: "rf",
          plays: 1,
          title: "Hörtext 2: Campusradio – Mit dem Rad zur Uni",
          instructions: HV2_INSTR,
          transcript: `Moderatorin: Willkommen zu „Campus aktuell“. Unser Thema heute ist das Fahrrad. In unserer Stadt fahren immer mehr Studierende mit dem Rad zur Uni – und trotzdem gibt es viel Ärger. Bei mir im Studio sind Dr. Sabine Roth, Verkehrsplanerin bei der Stadt, und Tim Okafor vom Allgemeinen Studierendenausschuss. Herr Okafor, wo liegt das Problem?
Tim Okafor: Das größte Problem sind die Abstellplätze. Vor der Hauptbibliothek stehen morgens Hunderte Räder auf dem Gehweg, weil die Fahrradständer längst voll sind. Fußgänger kommen kaum durch, und Menschen im Rollstuhl schon gar nicht.
Moderatorin: Frau Roth, ist der Stadt das bekannt?
Sabine Roth: Ja, natürlich. Wir haben im letzten Jahr gezählt und festgestellt, dass es an der Bibliothek etwa doppelt so viele Räder wie Stellplätze gibt. Deshalb bauen wir im kommenden Frühjahr ein Fahrradparkhaus direkt am Bahnhof.
Tim Okafor: Am Bahnhof hilft das aber nur denen, die mit dem Zug pendeln. Die meisten von uns wohnen in der Stadt.
Sabine Roth: Das stimmt, und deshalb verhandeln wir mit der Universität über zusätzliche Flächen auf dem Campus. Der Campus gehört ja nicht der Stadt, wir können dort nicht einfach bauen.
Moderatorin: Ein zweites Thema ist die Sicherheit. Herr Okafor, Sie haben dazu eine Umfrage gemacht.
Tim Okafor: Ja, wir haben im Sommer Studierende online befragt. Viele fühlen sich vor allem auf der Ringstraße unsicher, weil dort der Radweg plötzlich endet und man zwischen Autos und Bussen fahren muss. Einige haben uns geschrieben, dass sie deshalb lieber den Bus nehmen, obwohl sie eigentlich gern Rad fahren würden.
Sabine Roth: Die Ringstraße ist tatsächlich unser Sorgenkind. Ein durchgehender Radweg ist geplant, aber dafür müssten Parkplätze wegfallen, und darüber wird im Stadtrat heftig gestritten. Eine Entscheidung erwarte ich frühestens im Herbst.
Moderatorin: Kritiker sagen, die Radfahrerinnen und Radfahrer seien selbst schuld, weil viele abends ohne Licht fahren.
Tim Okafor: Das will ich gar nicht schönreden, das ist ein echtes Problem. Wir verteilen deshalb zu Semesterbeginn kostenlose Fahrradlampen. Aber das schlechte Verhalten Einzelner rechtfertigt keine gefährlichen Straßen.
Sabine Roth: Da stimme ich Herrn Okafor zu. Die Polizei kontrolliert übrigens regelmäßig – nicht nur Radfahrer, sondern auch Autofahrer, die auf dem Radweg parken.
Moderatorin: Zum Schluss: Was wünschen Sie sich für die Zukunft?
Tim Okafor: Ein Mietradsystem mit Stationen an allen Instituten, das man mit dem Studierendenausweis nutzen kann. Viele internationale Studierende haben am Anfang kein eigenes Rad.
Sabine Roth: Die Idee finden wir gut. Wir prüfen gerade, ob sich die Kosten mit der Universität teilen lassen. Versprechen kann ich aber noch nichts.
Moderatorin: Vielen Dank Ihnen beiden.`,
          items: [
            { s: "Vor der Hauptbibliothek gibt es zu wenige Fahrradständer.", a: "R" },
            { s: "Das neue Fahrradparkhaus wird auf dem Campus gebaut.", a: "F" },
            { s: "Die Stadt kann auf dem Gelände der Universität nicht ohne Weiteres bauen.", a: "R" },
            { s: "Die Umfrage des Studierendenausschusses wurde in der Mensa durchgeführt.", a: "F" },
            { s: "Manche Studierende fahren wegen der Ringstraße lieber mit dem Bus.", a: "R" },
            { s: "Der Stadtrat hat den durchgehenden Radweg auf der Ringstraße bereits beschlossen.", a: "F" },
            { s: "Tim Okafor bestreitet, dass viele Radfahrer ohne Licht fahren.", a: "F" },
            { s: "Zu Semesterbeginn bekommen Studierende kostenlos Fahrradlampen.", a: "R" },
            { s: "Die Polizei kontrolliert ausschließlich Radfahrerinnen und Radfahrer.", a: "F" },
            { s: "Das gewünschte Mietradsystem soll mit dem Studierendenausweis funktionieren.", a: "R" }
          ]
        },
        {
          id: "HV3",
          kind: "notes",
          plays: 2,
          title: "Hörtext 3: Interview – Wasserknappheit in Jordanien",
          instructions: HV3_INSTR,
          transcript: `Moderator: Herzlich willkommen zu unserer Reihe „Wissenschaft im Gespräch“. Mein Gast ist heute Professorin Lina Haddad. Sie ist Hydrologin an einer Universität in Amman und forscht in diesem Semester als Gastprofessorin bei uns. Frau Haddad, Jordanien gilt als eines der wasserärmsten Länder der Welt. Woran liegt das?
Prof. Haddad: Zunächst einmal am Klima. Große Teile des Landes sind Wüste, und es regnet nur in wenigen Monaten des Jahres – und selbst dann oft nicht genug. Dazu kommt, dass die Bevölkerung in den letzten Jahrzehnten stark gewachsen ist, auch weil Jordanien viele Geflüchtete aus den Nachbarländern aufgenommen hat. Die verfügbare Wassermenge ist aber gleich geblieben oder sogar zurückgegangen.
Moderator: Wer verbraucht denn das meiste Wasser?
Prof. Haddad: Das überrascht viele: Es sind nicht die Haushalte und auch nicht die Industrie, sondern die Landwirtschaft. Ein großer Teil des Wassers fließt in die Bewässerung von Feldern, etwa im Jordantal.
Moderator: Und woher kommt dieses Wasser?
Prof. Haddad: Zu einem großen Teil aus dem Grundwasser. Und hier liegt das eigentliche Problem. Seit Jahren wird mehr Grundwasser entnommen, als auf natürlichem Weg nachfließen kann. Die Grundwasserspiegel sinken. Ein Teil der Vorkommen ist außerdem fossiles Grundwasser, das vor Tausenden von Jahren entstanden ist. Es erneuert sich praktisch nicht. Was wir davon verbrauchen, ist für immer weg.
Moderator: Wie merken die Menschen in Amman den Wassermangel im Alltag?
Prof. Haddad: In vielen Stadtteilen kommt das Wasser nicht ständig aus der Leitung, sondern wird nur an bestimmten Tagen geliefert. Deshalb hat fast jedes Haus Wassertanks auf dem Dach, in denen man das Wasser für mehrere Tage speichert. Die meisten Familien gehen sehr sparsam damit um – das lernt man schon als Kind.
Moderator: Welche Lösungen gibt es?
Prof. Haddad: Eine große Hoffnung ist die Entsalzung von Meerwasser. Jordanien hat ja einen kleinen Zugang zum Roten Meer bei Akaba. Das Problem: Akaba liegt im Süden, die meisten Menschen leben aber im Norden, und das Wasser müsste über Hunderte Kilometer bergauf gepumpt werden. Vor allem aber verbraucht die Entsalzung selbst enorm viel Energie. Deshalb ist es wichtig, die Anlagen mit Solarenergie zu betreiben. Sonne gibt es bei uns ja genug.
Moderator: Gibt es auch Ansätze, die weniger aufwendig sind?
Prof. Haddad: Ja, zum Beispiel die Wiederverwendung von Abwasser. Abwasser aus den Städten wird in Kläranlagen gereinigt und dann für die Bewässerung in der Landwirtschaft genutzt. Das entlastet das Grundwasser. Natürlich muss man dabei die Wasserqualität sehr genau kontrollieren.
Moderator: Sie arbeiten auch mit deutschen Hochschulen zusammen. Woran forschen Sie gemeinsam?
Prof. Haddad: Ein Projekt beschäftigt sich mit den Verlusten im Leitungsnetz. Viel Wasser geht auf dem Weg zu den Verbrauchern verloren, durch alte, undichte Rohre. Jordanische und deutsche Studierende messen gemeinsam, an welchen Stellen die Verluste besonders hoch sind. Wenn man diese Lecks repariert, gewinnt man Wasser, ohne einen einzigen neuen Brunnen zu bohren.
Moderator: Frau Haddad, vielen Dank für das Gespräch.`,
          items: [
            { q: "Größter Wasserverbraucher in Jordanien:", keys: ["landwirtschaft", "bewaesserung"], model: "die Landwirtschaft (Bewässerung)" },
            { q: "Besonderheit eines Teils des Grundwassers:", keys: ["fossil", "erneuert sich nicht", "nicht erneuerbar", "erneuert sich praktisch nicht"], model: "fossiles Grundwasser, das sich nicht erneuert" },
            { q: "So speichern Haushalte in Amman Wasser:", keys: ["tank", "auf dem dach"], model: "in Wassertanks auf dem Dach" },
            { q: "Hauptnachteil der Meerwasserentsalzung:", keys: ["energie", "strom"], model: "sehr hoher Energieverbrauch" },
            { q: "Womit sollen die Entsalzungsanlagen betrieben werden?", keys: ["solar", "sonne", "photovoltaik"], model: "mit Solarenergie" },
            { q: "Wofür wird gereinigtes Abwasser genutzt?", keys: ["bewaesserung", "landwirtschaft", "felder"], model: "für die Bewässerung in der Landwirtschaft" },
            { q: "Was messen die Studierenden im gemeinsamen Projekt?", keys: ["verlust", "leck", "undicht", "rohr"], model: "Wasserverluste im Leitungsnetz (undichte Rohre)" }
          ]
        }
      ]
    },

    sa: {
      minutes: 60,
      title: "Schriftlicher Ausdruck: Lehre im Hörsaal oder online?",
      task: SA_TASK_INTRO + " Die Grafik zeigt, welche Form von Lehrveranstaltungen Studierende in verschiedenen Jahren bevorzugt haben. Beschreiben Sie die Grafik. Nehmen Sie anschließend Stellung zu der Frage, ob Universitäten in Zukunft mehr Lehrveranstaltungen online anbieten sollten. Berücksichtigen Sie dabei die Argumente unten und vergleichen Sie mit der Situation in Jordanien oder in Ihrem Heimatland.",
      question: "Sollten Universitäten in Zukunft mehr Lehrveranstaltungen online anbieten?",
      graph: {
        kind: "bar",
        title: "Bevorzugte Form von Lehrveranstaltungen (fiktive Daten)",
        unit: "%",
        source: "Befragung von Studierenden an fünf Hochschulen (fiktive Daten)",
        labels: ["Präsenz", "Hybrid", "Nur online"],
        series: [
          { name: "2019", values: [68, 22, 10] },
          { name: "2022", values: [41, 37, 22] },
          { name: "2026", values: [46, 40, 14] }
        ]
      },
      pro: [
        "Mehr Flexibilität für Studierende, die arbeiten oder Kinder betreuen.",
        "Aufzeichnungen kann man mehrmals ansehen – hilfreich für internationale Studierende.",
        "Weniger Fahrtzeit und geringere Wohnkosten in Uni-Nähe."
      ],
      contra: [
        "Diskussionen, Labore und persönliche Kontakte lassen sich kaum ersetzen.",
        "Vor dem Bildschirm sinken Konzentration und Motivation; viele fühlen sich isoliert.",
        "Nicht alle haben eine stabile Internetverbindung und geeignete Geräte."
      ],
      model: `Die vorliegende Grafik zeigt, welche Form von Lehrveranstaltungen Studierende bevorzugen. Die Daten stammen aus einer Befragung an fünf Hochschulen in den Jahren 2019, 2022 und 2026; es handelt sich um fiktive Daten, die Angaben erfolgen in Prozent.

Im Jahr 2019 bevorzugte eine klare Mehrheit von 68 Prozent den Unterricht in Präsenz. Nur 22 Prozent wünschten sich hybride Formen und lediglich 10 Prozent eine reine Online-Lehre. 2022 hatte sich das Bild deutlich verändert: Der Anteil der Präsenzbefürworter fiel auf 41 Prozent, während Hybrid mit 37 Prozent und Online mit 22 Prozent stark zulegten. 2026 stieg die Präsenz wieder leicht auf 46 Prozent, die reine Online-Lehre ging auf 14 Prozent zurück, und hybride Veranstaltungen erreichten mit 40 Prozent ihren Höchstwert. Als Haupttendenz lässt sich feststellen, dass die Kombination beider Formen immer beliebter wird.

Sollten Universitäten also mehr online anbieten? Für mehr Online-Lehre spricht vor allem die Flexibilität. Studierende, die arbeiten oder Kinder betreuen, können Vorlesungen dann ansehen, wann es ihnen passt. Aufzeichnungen sind außerdem für internationale Studierende hilfreich, weil sie schwierige Passagen mehrmals hören können. Hinzu kommt, dass lange Fahrtwege und teure Wohnungen in Uni-Nähe an Bedeutung verlieren.

Dagegen lässt sich einwenden, dass ein Studium mehr ist als die Aufnahme von Informationen. Diskussionen, Laborarbeit und spontane Gespräche mit Kommilitonen lassen sich kaum ersetzen. Viele Studierende fühlen sich vor dem Bildschirm zudem einsam und verlieren die Motivation.

In meinem Heimatland Jordanien war die Situation ähnlich. Während der Pandemie fand der Unterricht an den Universitäten online statt, doch in manchen Regionen war die Internetverbindung instabil, und nicht jede Familie hatte genug Geräte. Heute sind die meisten Studierenden froh, wieder auf dem Campus zu sein, nutzen aber gern digitale Materialien.

Meiner Meinung nach sollten Universitäten daher nicht einfach mehr Online-Veranstaltungen anbieten, sondern gezielt hybride Modelle entwickeln: Vorlesungen können aufgezeichnet werden, Seminare und Praktika sollten dagegen in Präsenz stattfinden. So verbindet man die Vorteile beider Formen.`
    },

    ma: {
      tasks: [
        {
          n: 1, title: "Aufgabe 1: Telefonische Anfrage", type: "Sich informieren", prepSec: 30, speakSec: 30,
          situation: "Sie kommen im nächsten Semester als Austauschstudentin bzw. Austauschstudent an eine deutsche Universität und möchten in einem Studentenwohnheim wohnen. Sie rufen beim Studierendenwerk an.",
          prompt: "Stellen Sie sich vor, sagen Sie, warum Sie anrufen, und bitten Sie um die wichtigsten Informationen.",
          model: "Guten Tag, mein Name ist Samer Khalil. Ich studiere Maschinenbau und komme im nächsten Semester als Austauschstudent aus Jordanien an Ihre Universität. Ich rufe an, weil ich mich für ein Zimmer im Studentenwohnheim interessiere. Könnten Sie mir bitte sagen, ob noch Zimmer frei sind und wie hoch die Miete ist? Außerdem würde ich gern wissen, bis wann ich mich bewerben muss.",
          redemittel: ["Guten Tag, mein Name ist …", "Ich rufe an, weil …", "Ich interessiere mich für …", "Könnten Sie mir bitte sagen, …?", "Außerdem würde ich gern wissen, …", "Vielen Dank für Ihre Hilfe."]
        },
        {
          n: 2, title: "Aufgabe 2: Etwas erklären – das Deutschlandjahr", type: "Beschreiben / Erklären", prepSec: 60, speakSec: 60,
          situation: "Eine deutsche Kommilitonin hat gehört, dass Studierende der German Jordanian University (GJU) ein „Deutschlandjahr“ machen. Sie fragt Sie in der Mensa, wie das funktioniert.",
          prompt: "Erklären Sie ihr, wie das Deutschlandjahr aufgebaut ist und welche Voraussetzungen man dafür erfüllen muss.",
          model: "Gern erkläre ich dir das. An der German Jordanian University ist das Deutschlandjahr ein fester Teil des Bachelorstudiums. Man verbringt ein ganzes akademisches Jahr in Deutschland. Im ersten Semester studiert man an einer deutschen Partnerhochschule und besucht dort Lehrveranstaltungen in seinem Fach. Im zweiten Semester macht man ein Praktikum in einem deutschen Unternehmen. So lernt man nicht nur das Studium, sondern auch die Arbeitswelt in Deutschland kennen. Bevor man fahren darf, muss man allerdings einige Voraussetzungen erfüllen: Man braucht genug Credit Points, und man muss die Deutschkurse bis German VI absolviert haben. Manche Partnerhochschulen verlangen außerdem ein vollständiges B1- oder B2-Zertifikat. Deshalb bereiten sich viele schon früh intensiv auf die Sprachprüfungen vor.",
          redemittel: ["Gern erkläre ich dir das.", "Das ist so aufgebaut: …", "Zuerst …, danach …", "Im ersten / zweiten Semester …", "Eine wichtige Voraussetzung ist, dass …", "Man muss allerdings …", "Deshalb …"]
        },
        {
          n: 3, title: "Aufgabe 3: Eine Grafik beschreiben", type: "Grafik beschreiben", prepSec: 60, speakSec: 90,
          situation: "In einem Seminar zum Thema „Internationale Mobilität“ sollen Sie Ihren Kommilitoninnen und Kommilitonen eine Grafik vorstellen.",
          prompt: "Beschreiben Sie zuerst, wie die Grafik aufgebaut ist. Fassen Sie dann die wichtigsten Informationen zusammen.",
          graph: {
            kind: "bar",
            title: "Gründe für einen Studienaufenthalt im Ausland (Mehrfachnennungen, fiktive Daten)",
            unit: "%",
            source: "Befragung von Studierenden (fiktive Daten)",
            labels: ["Sprache verbessern", "Berufliche Chancen", "Neue Kultur kennenlernen", "Bessere Studienbedingungen", "Familie / Freunde im Ausland"],
            series: [{ name: "Anteil der Befragten", values: [78, 65, 59, 31, 12] }]
          },
          model: "Die Grafik zeigt, aus welchen Gründen Studierende einen Studienaufenthalt im Ausland machen. Die Daten stammen aus einer Befragung, es handelt sich um fiktive Daten, und Mehrfachnennungen waren möglich. Die Angaben werden in Prozent gemacht. An erster Stelle steht der Wunsch, die Sprache zu verbessern: 78 Prozent der Befragten nennen diesen Grund. Danach folgen die beruflichen Chancen mit 65 Prozent. Knapp sechzig Prozent, genauer gesagt 59 Prozent, möchten eine neue Kultur kennenlernen. Deutlich seltener werden bessere Studienbedingungen genannt, nämlich nur von 31 Prozent. Das Schlusslicht bilden Familie und Freunde im Ausland mit lediglich 12 Prozent. Es fällt auf, dass persönliche und sprachliche Gründe eine größere Rolle spielen als die Qualität des Studiums selbst. Der Anteil derjenigen, die wegen der Sprache ins Ausland gehen, ist mehr als doppelt so hoch wie der Anteil derjenigen, die bessere Studienbedingungen suchen. Zusammenfassend lässt sich sagen, dass ein Auslandsaufenthalt für die meisten Studierenden vor allem eine Investition in Sprache und Karriere ist.",
          redemittel: ["Die Grafik zeigt …", "Die Angaben werden in Prozent gemacht.", "An erster Stelle steht …", "Danach folgt … mit … Prozent.", "Das Schlusslicht bildet …", "Es fällt auf, dass …", "Zusammenfassend lässt sich sagen, dass …"]
        },
        {
          n: 4, title: "Aufgabe 4: Stellung nehmen – Anwesenheitspflicht", type: "Stellung nehmen", prepSec: 180, speakSec: 120,
          situation: "In einer Sitzung des Fachschaftsrats wird über einen Plan der Universitätsleitung diskutiert: Ab dem nächsten Semester soll in allen Vorlesungen Anwesenheitspflicht gelten.",
          prompt: "Nehmen Sie Stellung zu diesem Plan. Wägen Sie Vor- und Nachteile ab und begründen Sie Ihre Meinung.",
          model: "Ich möchte gern etwas zu dem Plan der Universitätsleitung sagen. Auf den ersten Blick klingt eine Anwesenheitspflicht vernünftig. Für den Plan spricht vor allem, dass Studierende, die regelmäßig in die Vorlesung kommen, den Stoff besser verstehen und weniger Gefahr laufen, den Anschluss zu verlieren. Außerdem können sie direkt Fragen stellen, und in den Hörsälen entsteht eher ein Austausch zwischen Lehrenden und Studierenden. Gerade im ersten Semester kann eine feste Struktur hilfreich sein. Dagegen lässt sich jedoch einiges einwenden. Viele Studierende müssen neben dem Studium arbeiten, um ihre Miete zu bezahlen. Andere haben Kinder oder pflegen Angehörige. Für diese Gruppen wäre eine strenge Anwesenheitspflicht eine große Belastung, und im schlimmsten Fall müssten sie ihr Studium sogar abbrechen. Hinzu kommt, dass erwachsene Menschen selbst entscheiden sollten, wie sie am besten lernen. Manche lernen mit einem guten Lehrbuch oder einer Aufzeichnung effektiver als in einem vollen Hörsaal mit fünfhundert Personen. Schließlich bedeutet Anwesenheit noch lange nicht, dass man auch aufmerksam ist. Meiner Meinung nach ist eine allgemeine Anwesenheitspflicht in allen Vorlesungen deshalb nicht sinnvoll. Ich halte es für besser, sie nur dort einzuführen, wo die Mitarbeit wirklich nötig ist, zum Beispiel in Laborpraktika, Sprachkursen oder kleinen Seminaren. Gleichzeitig sollte die Universität die Vorlesungen attraktiver machen, etwa durch Übungsaufgaben oder kurze Diskussionen. Wenn die Veranstaltungen einen echten Mehrwert bieten, kommen die Studierenden auch ohne Pflicht.",
          redemittel: ["Für den Plan spricht vor allem, dass …", "Dagegen lässt sich einwenden, dass …", "Hinzu kommt, dass …", "Einerseits …, andererseits …", "Meiner Meinung nach …", "Ich halte es für besser, …", "Ich spreche mich daher gegen / für … aus."]
        },
        {
          n: 5, title: "Aufgabe 5: Einen Rat geben – Wohnheim oder WG?", type: "Optionen abwägen und raten", prepSec: 120, speakSec: 90,
          situation: "Ihre Freundin Dana beginnt im Oktober ihr Studium in Deutschland. Sie hat zwei Angebote: ein Zimmer im Studentenwohnheim am Stadtrand (250 Euro, 40 Minuten bis zur Uni) oder ein Zimmer in einer Wohngemeinschaft mit drei Deutschen in der Innenstadt (420 Euro, 10 Minuten zu Fuß). Sie bittet Sie um Rat.",
          prompt: "Wägen Sie die beiden Möglichkeiten ab. Sagen Sie, was Sie an Danas Stelle tun würden, und begründen Sie Ihre Entscheidung.",
          model: "Liebe Dana, das ist wirklich keine leichte Entscheidung, denn beide Angebote haben Vor- und Nachteile. Das Zimmer im Wohnheim ist mit 250 Euro deutlich günstiger. Du sparst also jeden Monat 170 Euro, und das ist für eine Studentin viel Geld. Außerdem leben im Wohnheim viele internationale Studierende, sodass man schnell Kontakte findet. Ein Nachteil ist allerdings der lange Weg: Vierzig Minuten pro Strecke bedeuten fast eineinhalb Stunden am Tag in Bus und Bahn. Die Wohngemeinschaft ist zwar teurer, aber du wärst in zehn Minuten an der Uni und mitten in der Stadt. Der größte Vorteil ist für mich aber ein anderer: Du würdest jeden Tag mit drei Deutschen zusammenleben und automatisch viel Deutsch sprechen. Das hilft enorm, gerade am Anfang des Studiums. An deiner Stelle würde ich deshalb die Wohngemeinschaft nehmen, vorausgesetzt, du kannst dir die Miete leisten. Vielleicht findest du einen kleinen Nebenjob, um den Unterschied auszugleichen. Die Zeit und die Sprachpraxis, die du gewinnst, sind meiner Meinung nach mehr wert als das gesparte Geld.",
          redemittel: ["Beide Möglichkeiten haben Vor- und Nachteile.", "Für … spricht, dass …", "Ein Nachteil ist allerdings …", "… ist zwar …, aber …", "An deiner Stelle würde ich …", "vorausgesetzt, dass …", "Ich würde dir raten, …"]
        },
        {
          n: 6, title: "Aufgabe 6: Hypothesen zu einer Grafik – Studienabbruch", type: "Gründe und Folgen nennen", prepSec: 180, speakSec: 120,
          situation: "In einem Seminar zur Hochschulpolitik zeigt die Dozentin eine Grafik zur Entwicklung der Studienabbrüche im ersten Studienjahr.",
          prompt: "Nennen Sie mögliche Gründe für diese Entwicklung und beschreiben Sie, welche Folgen sie haben könnte.",
          graph: {
            kind: "line",
            title: "Anteil der Studierenden, die ihr Studium im ersten Jahr abbrechen (fiktive Daten)",
            unit: "%",
            source: "Hochschulstatistik (fiktive Daten)",
            labels: ["2010", "2014", "2018", "2022", "2026"],
            series: [{ name: "Studienabbruch im 1. Jahr", values: [18, 20, 23, 27, 29] }]
          },
          model: "Die Grafik zeigt, dass der Anteil der Studierenden, die ihr Studium im ersten Jahr abbrechen, seit 2010 kontinuierlich gestiegen ist, und zwar von 18 auf 29 Prozent. Für diese Entwicklung gibt es meiner Meinung nach mehrere mögliche Gründe. Erstens vermute ich, dass heute mehr junge Menschen ein Studium beginnen als früher, darunter auch viele, die unsicher sind, ob ein Studium das Richtige für sie ist. Zweitens könnte die finanzielle Situation eine Rolle spielen. Wenn die Mieten steigen, müssen Studierende mehr arbeiten und haben weniger Zeit zum Lernen. Drittens ist es möglich, dass die Schulen nicht ausreichend auf die Anforderungen an der Universität vorbereiten, zum Beispiel auf das selbstständige Arbeiten oder auf Mathematik in technischen Fächern. Und schließlich nehme ich an, dass manche Studierende zu wenig über ihr Fach wussten und nach einigen Monaten merken, dass es nicht ihren Erwartungen entspricht. Die Folgen dieser Entwicklung können erheblich sein. Für die Betroffenen bedeutet ein Abbruch oft Frustration und verlorene Zeit. Allerdings muss ein Studienabbruch nicht immer negativ sein: Wer früh merkt, dass eine Ausbildung besser zu ihm passt, trifft vielleicht eine kluge Entscheidung. Für die Hochschulen und den Staat entstehen dagegen Kosten, denn Studienplätze werden finanziert, ohne dass ein Abschluss erreicht wird. Langfristig könnte außerdem ein Mangel an Fachkräften entstehen, etwa im Ingenieurwesen. Deshalb sollten die Universitäten mehr Beratung vor dem Studium und eine bessere Betreuung im ersten Semester anbieten.",
          redemittel: ["Die Grafik zeigt, dass …", "Ich vermute, dass …", "Erklären lässt sich das möglicherweise mit …", "Ein weiterer Grund könnte sein, dass …", "Das könnte zur Folge haben, dass …", "Langfristig …", "Deshalb sollte man …"]
        },
        {
          n: 7, title: "Aufgabe 7: Was würden Sie tun? – Ein Budget für Studierende", type: "Entscheiden und begründen", prepSec: 90, speakSec: 90,
          situation: "Sie sind Mitglied der Studierendenvertretung. Die Universität stellt 50.000 Euro zur Verfügung, um die Situation der Studierenden zu verbessern. Zur Wahl stehen: längere Öffnungszeiten der Bibliothek, ein kostenloses Frühstück in der Mensa während der Prüfungszeit oder mehr Beratungsangebote für internationale Studierende.",
          prompt: "Wofür würden Sie das Geld ausgeben? Begründen Sie Ihre Entscheidung.",
          model: "Wenn ich in der Studierendenvertretung über das Geld entscheiden dürfte, würde ich es in mehr Beratungsangebote für internationale Studierende investieren. Ich möchte das kurz begründen. Internationale Studierende stehen am Anfang vor besonders vielen Herausforderungen. Sie müssen sich nicht nur an ein neues Studiensystem gewöhnen, sondern auch eine Wohnung finden, Behördengänge erledigen und oft in einer Fremdsprache studieren. Ich habe selbst erlebt, wie schwierig das sein kann. Eine gute Beratung kann verhindern, dass jemand aus Überforderung das Studium abbricht. Davon profitiert am Ende die ganze Universität. Die beiden anderen Vorschläge finde ich zwar auch sympathisch, aber sie haben eine geringere Wirkung. Längere Öffnungszeiten der Bibliothek sind angenehm, doch viele Studierende lernen ohnehin zu Hause oder mit digitalen Medien. Und ein kostenloses Frühstück in der Prüfungszeit ist eine nette Geste, hilft aber nur für wenige Wochen. Deshalb würde ich mich klar für die Beratung entscheiden, denn sie unterstützt die Studierenden dauerhaft und dort, wo die Probleme am größten sind.",
          redemittel: ["Wenn ich entscheiden dürfte, würde ich …", "Ich möchte das kurz begründen.", "Der wichtigste Grund ist, dass …", "… finde ich zwar …, aber …", "Davon würden vor allem … profitieren.", "Deshalb würde ich mich für … entscheiden."]
        }
      ]
    }
  };

  /* ================================================================== */
  /* MODELLTEST B                                                         */
  /* ================================================================== */
  const MOCK_B = {
    id: "B",
    title: "Modelltest B (klassisches Format)",
    note: NOTE,

    lv: {
      minutes: 60,
      parts: [
        {
          id: "LV1",
          kind: "match",
          title: "Lesetext 1: Anzeigen am Schwarzen Brett",
          instructions: LV1_INSTR,
          minutes: 10,
          options: [
            { key: "A", title: "Studentische Hilfskraft gesucht",
              text: `Das Institut für Informatik sucht ab sofort eine studentische Hilfskraft für zehn Stunden pro Woche. Sie unterstützen unser Team bei der Entwicklung einer Datenbank für ein Forschungsprojekt zur Verkehrsplanung. Voraussetzungen: gute Kenntnisse in Python, Zuverlässigkeit und Freude an der Arbeit im Team. Gute Deutschkenntnisse sind erwünscht, die Arbeitssprache im Team ist aber auch Englisch. Bewerbungen mit kurzem Lebenslauf bitte per E-Mail an das Sekretariat.` },
            { key: "B", title: "Nachhilfe in Mathe und Physik",
              text: `Lehramtsstudentin im siebten Semester gibt Nachhilfe in Mathematik und Physik für Schülerinnen und Schüler der Klassen 5 bis 10. Ich habe bereits zwei Jahre Erfahrung in einem Nachhilfeinstitut und erkläre geduldig und mit vielen Beispielen. Der Unterricht findet bei Ihnen zu Hause oder in der Stadtbibliothek statt. Eine Probestunde ist kostenlos, danach berechne ich 18 Euro für 60 Minuten.` },
            { key: "C", title: "WG-Zimmer zur Zwischenmiete",
              text: `Wegen meines Auslandssemesters vermiete ich mein möbliertes Zimmer in einer freundlichen Dreier-WG von Februar bis Ende April. Das Zimmer ist 14 Quadratmeter groß, hell und liegt nur fünf Minuten von der Straßenbahnhaltestelle entfernt. Die Miete beträgt 350 Euro warm, Internet ist inklusive. Meine Mitbewohnerinnen studieren Medizin und Biologie und freuen sich auf nette Gesellschaft für drei Monate.` },
            { key: "D", title: "Fahrradwerkstatt zum Selbermachen",
              text: `Platter Reifen, quietschende Kette oder lockere Bremsen? In unserer Selbsthilfewerkstatt im Keller des Studierendenhauses reparieren Sie Ihr Fahrrad selbst. Werkzeug und Ersatzteile zum Einkaufspreis sind vorhanden, und ehrenamtliche Helferinnen und Helfer zeigen Ihnen, wie es geht. Geöffnet ist dienstags und donnerstags von 16 bis 20 Uhr. Die Nutzung ist kostenlos, über eine kleine Spende freuen wir uns.` },
            { key: "E", title: "Unichor sucht Verstärkung",
              text: `Der Universitätschor sucht für das Sommersemester neue Stimmen, besonders im Tenor und im Bass. Wir proben jeden Mittwoch von 19 bis 21 Uhr in der Aula und geben im Juli ein großes Konzert mit Werken aus drei Jahrhunderten. Notenkenntnisse sind hilfreich, aber keine Voraussetzung. Kommen Sie einfach zu einer unserer ersten Proben im April vorbei und singen Sie mit.` },
            { key: "F", title: "Verkaufe Fachbücher Maschinenbau",
              text: `Ich habe mein Maschinenbaustudium abgeschlossen und verkaufe meine Lehrbücher aus dem ersten bis vierten Semester, darunter Bände zu Technischer Mechanik, Werkstoffkunde und Mathematik für Ingenieure. Die Bücher sind gut erhalten, manche enthalten einige Notizen mit Bleistift. Preis: jeweils die Hälfte des Neupreises oder alle zusammen für 120 Euro. Abholung in der Nähe des Campus.` },
            { key: "G", title: "Umzugshelfer gesucht",
              text: `Für unseren Umzug am Samstag, dem 12. Oktober, suchen wir zwei kräftige und zuverlässige Helferinnen oder Helfer. Wir ziehen aus einer Wohnung im vierten Stock ohne Aufzug in ein Haus am Stadtrand. Einen Transporter haben wir bereits gemietet, ein Führerschein ist also nicht nötig. Wir zahlen 15 Euro pro Stunde und sorgen für Getränke und ein Mittagessen.` },
            { key: "H", title: "Betreuung für zwei Kinder gesucht",
              text: `Familie in der Weststadt sucht eine zuverlässige und fröhliche Person, die zweimal pro Woche nachmittags unsere beiden Kinder (fünf und acht Jahre alt) betreut. Zu den Aufgaben gehören das Abholen von der Schule, Hilfe bei den Hausaufgaben und gemeinsames Spielen. Erfahrung mit Kindern ist uns wichtig. Wir bieten eine faire Bezahlung und flexible Absprachen in der Prüfungszeit.` }
          ],
          items: [
            { id: "B-LV1-1", text: "Ein Informatikstudent aus Jordanien verbringt sein Deutschlandjahr an der Universität und sucht dort einen Nebenjob, bei dem er programmieren kann.", answer: "A" },
            { id: "B-LV1-2", text: "Eine Studentin kommt nur für ein dreimonatiges Forschungspraktikum im Frühjahr in die Stadt und braucht eine Unterkunft.", answer: "C" },
            { id: "B-LV1-3", text: "Ein Student möchte Gitarrenunterricht nehmen.", answer: "0" },
            { id: "B-LV1-4", text: "Ein Student möchte die Bremsen seines Fahrrads selbst einstellen, hat aber kein Werkzeug.", answer: "D" },
            { id: "B-LV1-5", text: "Eine Mutter sucht für ihren Sohn in der achten Klasse Unterstützung in Mathematik.", answer: "B" },
            { id: "B-LV1-6", text: "Ein Student möchte sein altes Fahrrad verkaufen.", answer: "0" },
            { id: "B-LV1-7", text: "Ein Student singt gern und sucht eine Gruppe, mit der er regelmäßig proben kann.", answer: "E" },
            { id: "B-LV1-8", text: "Eine Studentin möchte am Wochenende schnell etwas Geld verdienen und kann gut körperlich arbeiten.", answer: "G" },
            { id: "B-LV1-9", text: "Ein Student sucht für sich, seine Frau und sein Kind eine unbefristete Wohnung.", answer: "0" },
            { id: "B-LV1-10", text: "Ein Erstsemester im Maschinenbau möchte beim Kauf seiner Lehrbücher Geld sparen.", answer: "F" }
          ]
        },
        {
          id: "LV2",
          kind: "mc",
          title: "Lesetext 2: Forschen ohne Doktortitel",
          instructions: LV2_INSTR,
          minutes: 20,
          text: `Jeden Morgen um halb sieben steht Petra Lindner mit einem Fernglas auf ihrem Balkon. Die pensionierte Lehrerin zählt Vögel – nicht aus reinem Vergnügen, sondern für die Wissenschaft. Ihre Beobachtungen trägt sie in eine App ein, mit der ein Forschungsinstitut die Verbreitung von Singvögeln in Städten untersucht. „Ich hätte nie gedacht, dass meine Notizen einmal in einer Fachzeitschrift landen“, sagt sie. Genau das ist passiert: Die Daten von mehreren tausend Freiwilligen bildeten die Grundlage für eine Studie über die Folgen heißer Sommer für die Vogelwelt.

Petra Lindner ist eine von vielen Menschen, die sich an sogenannten Citizen-Science-Projekten beteiligen. Der Begriff, im Deutschen oft mit „Bürgerwissenschaft“ übersetzt, bezeichnet Forschung, an der Laien aktiv mitwirken. Die Themen reichen von der Messung der Luftqualität über die Suche nach Mikroplastik an Flussufern bis zur Entzifferung alter Handschriften. Organisiert werden die Projekte häufig von Universitäten, Museen oder Naturschutzverbänden. Manche Projekte laufen vollständig im Internet, bei anderen sind die Teilnehmenden draußen unterwegs.

Für die Wissenschaft liegt der Nutzen vor allem in der Menge der Daten. „Kein Forschungsteam der Welt könnte gleichzeitig an Hunderten Orten messen“, erklärt die Biologin Dr. Hannah Seidel, die ein solches Projekt leitet. Freiwillige können zudem Orte erreichen, die Forschenden sonst verborgen blieben, etwa private Gärten oder Hinterhöfe. Hinzu kommt ein Vorteil, der sich schwerer messen lässt: Wer selbst forscht, versteht besser, wie Wissenschaft funktioniert – und vertraut ihr möglicherweise eher.

Doch es gibt auch Skepsis. Kritikerinnen und Kritiker bezweifeln, dass Laien zuverlässig genug arbeiten. Eine Amsel kann man mit etwas Übung leicht erkennen, bei seltenen Arten sieht das anders aus. Seidel kennt diese Einwände. Ihr Team setzt deshalb auf mehrere Sicherungen: Neue Teilnehmende absolvieren zunächst eine kurze Online-Schulung, ungewöhnliche Meldungen werden von Fachleuten überprüft, und ein Computerprogramm sortiert offensichtlich fehlerhafte Einträge aus. „Unsere Auswertungen zeigen, dass die Qualität der Daten mit der Zeit deutlich besser wird“, sagt sie. „Die Leute lernen dazu.“

Warum machen Menschen überhaupt mit? Befragungen unter Teilnehmenden deuten darauf hin, dass die meisten nicht in erster Linie Anerkennung suchen, sondern aus Neugier handeln und etwas Sinnvolles tun möchten. Viele schätzen außerdem den Kontakt zu Gleichgesinnten. In manchen Projekten sind regelrechte Gemeinschaften entstanden, deren Mitglieder sich regelmäßig online austauschen oder gemeinsam auf Exkursion gehen. Für die Projektleitungen ist das ein wichtiger Faktor: Wer sich als Teil einer Gruppe fühlt, bleibt länger dabei.

Eine andere Frage betrifft die Rolle der Freiwilligen. In vielen Projekten sammeln sie lediglich Daten, während Fragestellung und Auswertung allein bei den Forschenden liegen. Das reicht manchen nicht. Der Wissenschaftssoziologe Prof. Martin Gerlach fordert, Bürgerinnen und Bürger stärker einzubeziehen – schon bei der Frage, was überhaupt erforscht werden soll. „Wer nur Daten liefern darf, wird zum unbezahlten Messgerät“, sagt er. Gute Beispiele gebe es bereits: In einem Projekt zur Lärmbelastung haben Anwohnerinnen und Anwohner selbst vorgeschlagen, welche Straßen untersucht werden sollen.

Auch die Frage der Anerkennung wird diskutiert. Während die beteiligten Wissenschaftlerinnen und Wissenschaftler mit Veröffentlichungen ihre Karriere voranbringen, bleiben die Freiwilligen oft unsichtbar. Einige Fachzeitschriften nennen sie inzwischen in einer Danksagung, und manche Projekte laden die Teilnehmenden zu Abschlussveranstaltungen ein, auf denen die Ergebnisse vorgestellt werden. Petra Lindner war bei einem solchen Treffen. „Es war schön zu sehen, was aus unseren Zählungen geworden ist“, erzählt sie.

Für die Zukunft rechnen Fachleute damit, dass Bürgerwissenschaft weiter an Bedeutung gewinnt, nicht zuletzt durch Smartphones, die mit Kamera, Mikrofon und Ortungsfunktion bereits vieles mitbringen, was zum Forschen nötig ist. Hannah Seidel warnt allerdings vor zu hohen Erwartungen. Citizen Science könne die klassische Forschung ergänzen, aber nicht ersetzen. „Für viele Fragen braucht man teure Geräte, Labore und eine jahrelange Ausbildung“, sagt sie. „Aber wo es auf viele Augen und Ohren ankommt, sind die Freiwilligen unschlagbar.“`,
          items: [
            { q: "Petra Lindner zählt Vögel, …",
              options: ["weil sie früheren Schülern davon erzählen möchte.", "um mit ihren Beobachtungen die Forschung zu unterstützen.", "weil sie dafür von einem Institut bezahlt wird."],
              correct: 1, ev: "nicht aus reinem Vergnügen, sondern für die Wissenschaft" },
            { q: "Die Daten der Freiwilligen …",
              options: ["wurden für eine wissenschaftliche Studie genutzt.", "wurden nur innerhalb der App veröffentlicht.", "waren für eine Veröffentlichung zu ungenau."],
              correct: 0, ev: "Die Daten von mehreren tausend Freiwilligen bildeten die Grundlage für eine Studie" },
            { q: "Citizen-Science-Projekte …",
              options: ["finden ausschließlich im Internet statt.", "beschäftigen sich nur mit Tieren und Pflanzen.", "behandeln sehr unterschiedliche Themen."],
              correct: 2, ev: "Die Themen reichen von der Messung der Luftqualität über die Suche nach Mikroplastik an Flussufern bis zur Entzifferung alter Handschriften." },
            { q: "Ein Vorteil für die Forschung besteht laut Dr. Seidel darin, dass …",
              options: ["an vielen Orten gleichzeitig Daten gesammelt werden können.", "die Forschung dadurch deutlich billiger wird.", "Freiwillige genauer messen als Fachleute."],
              correct: 0, ev: "Kein Forschungsteam der Welt könnte gleichzeitig an Hunderten Orten messen" },
            { q: "Kritikerinnen und Kritiker befürchten, dass …",
              options: ["Freiwillige ihre Daten absichtlich fälschen.", "die Arbeit von Laien nicht zuverlässig genug ist.", "die Projekte zu viel Geld kosten."],
              correct: 1, ev: "Kritikerinnen und Kritiker bezweifeln, dass Laien zuverlässig genug arbeiten." },
            { q: "Um die Qualität der Daten zu sichern, …",
              options: ["dürfen nur ausgebildete Biologen seltene Arten melden.", "werden sämtliche Einträge von Fachleuten geprüft.", "werden ungewöhnliche Meldungen kontrolliert."],
              correct: 2, ev: "ungewöhnliche Meldungen werden von Fachleuten überprüft" },
            { q: "Prof. Gerlach kritisiert, dass Freiwillige …",
              options: ["oft nur als Datenlieferanten eingesetzt werden.", "zu viel Einfluss auf die Forschung haben.", "für ihre Arbeit Geld verlangen."],
              correct: 0, ev: "Wer nur Daten liefern darf, wird zum unbezahlten Messgerät" },
            { q: "Im Projekt zur Lärmbelastung …",
              options: ["haben Anwohner eigene Messgeräte gebaut.", "durften Anwohner mitbestimmen, welche Straßen untersucht werden.", "wurden die Freiwilligen für ihre Arbeit bezahlt."],
              correct: 1, ev: "haben Anwohnerinnen und Anwohner selbst vorgeschlagen, welche Straßen untersucht werden sollen" },
            { q: "Die Freiwilligen werden heute …",
              options: ["in allen Fachzeitschriften als Mitautoren genannt.", "teilweise durch Danksagungen und Veranstaltungen gewürdigt.", "in der Regel gar nicht über die Ergebnisse informiert."],
              correct: 1, ev: "Einige Fachzeitschriften nennen sie inzwischen in einer Danksagung" },
            { q: "Hannah Seidel meint, Citizen Science …",
              options: ["werde die klassische Forschung bald ersetzen.", "sei ohne Smartphones nicht möglich.", "sei eine sinnvolle Ergänzung der klassischen Forschung."],
              correct: 2, ev: "Citizen Science könne die klassische Forschung ergänzen, aber nicht ersetzen." }
          ]
        },
        {
          id: "LV3",
          kind: "jnt",
          title: "Lesetext 3: Macht Mehrsprachigkeit das Denken flexibler?",
          instructions: LV3_INSTR,
          minutes: 20,
          text: `Lange Zeit galt Mehrsprachigkeit in der Kindheit als mögliches Risiko. Bis weit ins 20. Jahrhundert hinein warnten manche Pädagogen davor, Kinder mit zwei Sprachen gleichzeitig aufwachsen zu lassen, weil dies zu Verwirrung und schlechteren Schulleistungen führe. Diese Sichtweise gilt heute als überholt. Spätere Untersuchungen zeigten, dass viele der frühen Studien methodisch fragwürdig waren: Häufig wurden mehrsprachige Kinder aus ärmeren Familien mit einsprachigen Kindern aus wohlhabenderen Verhältnissen verglichen, ohne diesen Unterschied zu berücksichtigen.

In den letzten Jahrzehnten hat sich die Debatte geradezu umgekehrt. Nun steht die Frage im Mittelpunkt, ob Mehrsprachigkeit kognitive Vorteile mit sich bringt, die über die Sprache hinausgehen. Die Grundidee lautet: Wer zwei oder mehr Sprachen beherrscht, muss ständig eine davon unterdrücken, um nicht versehentlich die falsche zu benutzen. Diese tägliche Übung, so die Annahme, stärke die sogenannten exekutiven Funktionen, also die Fähigkeit, die Aufmerksamkeit zu steuern, störende Reize auszublenden und flexibel zwischen Aufgaben zu wechseln.

Untersucht wird diese Hypothese meist mit Reaktionszeitaufgaben am Computer. Ein bekanntes Beispiel ist eine Aufgabe, bei der Versuchspersonen auf die Richtung eines Pfeils in der Bildschirmmitte reagieren sollen, während daneben Pfeile in die gleiche oder in die entgegengesetzte Richtung zeigen. Wer sich von den äußeren Pfeilen weniger ablenken lässt, gilt als besser in der Hemmung störender Informationen. Einige Studien fanden in solchen Aufgaben schnellere Reaktionen bei mehrsprachigen Personen.

Neben solchen Hemmungsaufgaben werden auch sogenannte Wechselaufgaben eingesetzt. Dabei müssen die Versuchspersonen Gegenstände zum Beispiel abwechselnd nach ihrer Farbe und nach ihrer Form sortieren. Gemessen wird, wie viel Zeit sie beim Wechsel der Regel zusätzlich benötigen. Die Überlegung dahinter liegt nahe: Wer im Alltag oft zwischen zwei Sprachen hin- und herwechselt, sollte auch beim Wechsel zwischen anderen Regeln geübter sein. Auch hier berichteten einige frühe Studien von Vorteilen für Mehrsprachige.

Allerdings konnten zahlreiche spätere Untersuchungen diese Ergebnisse nicht bestätigen. Vor allem Studien mit großen Stichproben fanden häufig keine oder nur sehr kleine Unterschiede zwischen ein- und mehrsprachigen Gruppen. Manche Forschende vermuten, dass positive Ergebnisse eher veröffentlicht werden als Studien ohne Effekt, wodurch in der Fachliteratur ein verzerrtes Bild entstehen kann. Dieses Problem ist in vielen Disziplinen bekannt und wird als Publikationsverzerrung bezeichnet.

Hinzu kommt, dass „Mehrsprachigkeit“ kein einheitliches Merkmal ist. Eine Person, die zu Hause Arabisch und in der Schule Deutsch spricht, unterscheidet sich erheblich von jemandem, der als Erwachsener eine Fremdsprache gelernt hat und sie gelegentlich im Urlaub verwendet. Auch wie häufig im Alltag zwischen den Sprachen gewechselt wird, ist sehr verschieden. Neuere Ansätze versuchen deshalb, Mehrsprachigkeit nicht als Entweder-oder zu behandeln, sondern als Kontinuum mit vielen Abstufungen. Erste Ergebnisse legen nahe, dass ein möglicher Vorteil, wenn überhaupt, von der Art der Sprachnutzung abhängt.

Methodisch erschwert wird die Forschung zudem dadurch, dass sich mehrsprachige und einsprachige Gruppen oft auch in anderen Merkmalen unterscheiden, etwa in ihrer Migrationsgeschichte, ihrem Bildungsweg oder dem Einkommen ihrer Familien. Viele dieser Faktoren hängen ihrerseits mit den gemessenen Fähigkeiten zusammen. Selbst wenn ein Unterschied zwischen den Gruppen gefunden wird, ist deshalb nicht sicher, dass er tatsächlich auf die Sprachen zurückgeht.

Ein weiterer Forschungsstrang beschäftigt sich mit dem höheren Lebensalter. Hier wurde die Vermutung geäußert, dass lebenslange Mehrsprachigkeit eine Art geistige Reserve aufbaut, die den Beginn von Demenzsymptomen hinauszögern könnte. Auch diese Befunde sind jedoch nicht eindeutig. Da es sich überwiegend um Beobachtungsstudien handelt, lässt sich nur schwer ausschließen, dass andere Faktoren wie Bildung oder Beruf die Ergebnisse beeinflussen.

Was bedeutet diese Forschungslage für die Praxis? Fachleute betonen, dass sich der Wert der Mehrsprachigkeit nicht an Reaktionszeiten im Labor messen lässt. Mehrere Sprachen zu sprechen, eröffnet den Zugang zu anderen Kulturen, Texten und Menschen, und es verbessert die Chancen auf dem Arbeitsmarkt. Ob darüber hinaus allgemeine kognitive Vorteile bestehen, bleibt eine offene Forschungsfrage. Eltern, die ihre Kinder mehrsprachig erziehen, brauchen sich jedenfalls keine Sorgen zu machen, dass sie ihnen damit schaden. Für Schulen und Hochschulen ergibt sich daraus vor allem eine Aufgabe: Die sprachlichen Fähigkeiten mehrsprachiger Kinder und Jugendlicher sollten als Ressource gesehen und gezielt gefördert werden.`,
          items: [
            { s: "Früher befürchteten manche Pädagogen, dass eine zweisprachige Erziehung Kindern schadet.", a: "J",
              ev: "warnten manche Pädagogen davor, Kinder mit zwei Sprachen gleichzeitig aufwachsen zu lassen" },
            { s: "In den frühen Studien wurde die soziale Herkunft der Kinder sorgfältig berücksichtigt.", a: "N",
              ev: "ohne diesen Unterschied zu berücksichtigen" },
            { s: "Mehrsprachige Kinder lernen schneller lesen als einsprachige.", a: "T",
              ev: "Der Text spricht über Schulleistungen nur im Zusammenhang mit alten Befürchtungen. Zum Lesenlernen macht er keine Aussage." },
            { s: "Nach der Grundidee müssen Mehrsprachige laufend eine ihrer Sprachen unterdrücken.", a: "J",
              ev: "muss ständig eine davon unterdrücken, um nicht versehentlich die falsche zu benutzen" },
            { s: "In der beschriebenen Pfeil-Aufgabe sollen die Versuchspersonen auf die äußeren Pfeile reagieren.", a: "N",
              ev: "auf die Richtung eines Pfeils in der Bildschirmmitte reagieren sollen" },
            { s: "Studien mit großen Stichproben fanden meist deutliche Vorteile für Mehrsprachige.", a: "N",
              ev: "fanden häufig keine oder nur sehr kleine Unterschiede" },
            { s: "Publikationsverzerrung kommt auch in anderen Fachgebieten vor.", a: "J",
              ev: "Dieses Problem ist in vielen Disziplinen bekannt" },
            { s: "Neuere Ansätze betrachten Mehrsprachigkeit als Kontinuum.", a: "J",
              ev: "sondern als Kontinuum mit vielen Abstufungen" },
            { s: "Menschen, die Arabisch und Deutsch sprechen, bekommen im Alter seltener eine Demenz.", a: "T",
              ev: "Arabisch und Deutsch werden nur als Beispiel für Sprachnutzung genannt. Zu bestimmten Sprachkombinationen und Demenz sagt der Text nichts." },
            { s: "Mehrsprachige Personen verdienen im Durchschnitt mehr Geld als einsprachige.", a: "T",
              ev: "Der Text erwähnt nur allgemein bessere Chancen auf dem Arbeitsmarkt. Über das Einkommen sagt er nichts." }
          ]
        }
      ]
    },

    hv: {
      minutes: 40,
      parts: [
        {
          id: "HV1",
          kind: "notes",
          plays: 1,
          title: "Hörtext 1: Anruf im Sprachenzentrum",
          instructions: HV1_INSTR,
          transcript: `Herr Lehmann: Sprachenzentrum der Universität, Lehmann, guten Tag.
Rana: Guten Tag, mein Name ist Rana Al-Masri. Ich bin Austauschstudentin aus Jordanien und möchte im Wintersemester einen Deutschkurs auf C1-Niveau besuchen. Man hat mir gesagt, dass ich vorher einen Einstufungstest machen muss.
Herr Lehmann: Richtig. Ohne den Test können wir Sie leider keinem Kurs zuordnen, auch wenn Sie schon ein Zertifikat haben. Der nächste Termin ist am Dienstag, dem 8. Oktober.
Rana: Und um wie viel Uhr?
Herr Lehmann: Um 9 Uhr. Bitte kommen Sie etwas früher, denn um Punkt neun schließen wir die Tür. Wer zu spät kommt, kann nicht mehr teilnehmen.
Rana: Verstanden. Wo findet der Test statt?
Herr Lehmann: Nicht bei uns im Sprachenzentrum, weil wir zu viele Anmeldungen haben, sondern im Hörsaalgebäude, Raum 104. Das ist gleich neben der Mensa.
Rana: Muss ich etwas mitbringen?
Herr Lehmann: Ihren Studierendenausweis. Wenn Sie den noch nicht haben, reicht auch der Reisepass. Stifte und Papier bekommen Sie von uns.
Rana: Wie lange dauert der Test?
Herr Lehmann: Insgesamt 90 Minuten. Er besteht aus einem schriftlichen Teil mit Lesen, Grammatik und Hören. Ein mündliches Gespräch gibt es nur, wenn das Ergebnis zwischen zwei Niveaus liegt.
Rana: Und was kostet der Test?
Herr Lehmann: Für eingeschriebene Studierende ist er kostenlos. Erst für den Kurs selbst zahlen Sie später eine Gebühr von 60 Euro.
Rana: Wann erfahre ich mein Ergebnis?
Herr Lehmann: Wir schicken es Ihnen spätestens drei Tage nach dem Test per E-Mail. Am Schwarzen Brett hängen wir aus Datenschutzgründen keine Ergebnisse mehr aus.
Rana: Und wann beginnen die Kurse?
Herr Lehmann: In der Woche ab dem 21. Oktober. Die genauen Zeiten stehen dann auch in der Mail.
Rana: Vielen Dank, Herr Lehmann, das hat mir sehr geholfen.
Herr Lehmann: Gern geschehen. Viel Erfolg beim Test!`,
          items: [
            { q: "Termin des Einstufungstests:", keys: ["8 oktober", "achten oktober", "achter oktober", "8ten oktober"], model: "Dienstag, 8. Oktober" },
            { q: "Beginn des Tests:", keys: ["9 uhr", "neun uhr", "900", "punkt neun"], model: "9 Uhr" },
            { q: "Ort:", keys: ["104", "hundertvier"], model: "Hörsaalgebäude, Raum 104" },
            { q: "Mitbringen:", keys: ["studierendenausweis", "studentenausweis", "ausweis", "reisepass"], model: "Studierendenausweis (oder Reisepass)" },
            { q: "Dauer des Tests:", keys: ["90 minuten", "neunzig minuten", "90 min", "eineinhalb stunden", "anderthalb stunden"], model: "90 Minuten" },
            { q: "Kosten des Tests:", keys: ["kostenlos", "gratis", "umsonst", "keine kosten", "0 euro", "nichts"], model: "kostenlos" },
            { q: "So erfährt man das Ergebnis:", keys: ["mail"], model: "per E-Mail" },
            { q: "Beginn der Kurse:", keys: ["21 oktober", "einundzwanzigsten oktober", "einundzwanzigster oktober", "21ten oktober"], model: "Woche ab dem 21. Oktober" }
          ]
        },
        {
          id: "HV2",
          kind: "rf",
          plays: 1,
          title: "Hörtext 2: Radiogespräch – Studieren und Jobben",
          instructions: HV2_INSTR,
          transcript: `Moderator: Guten Abend und willkommen bei „Hochschule im Radio“. Für viele Studierende gehört ein Nebenjob heute selbstverständlich zum Alltag. Doch was bedeutet das für das Studium? Darüber spreche ich mit Lea Krüger, die Soziale Arbeit studiert, und mit Dr. Thomas Behrens, der zur sozialen Lage von Studierenden forscht. Frau Krüger, wie viel arbeiten Sie neben dem Studium?
Lea Krüger: Ich arbeite etwa fünfzehn Stunden pro Woche in einem Café, meistens am Wochenende und an zwei Abenden. Ohne den Job könnte ich mir meine Wohnung nicht leisten. Meine Eltern unterstützen mich zwar, aber das reicht nicht für alles.
Moderator: Herr Behrens, ist das typisch?
Thomas Behrens: Ja, durchaus. Die Mehrheit der Studierenden arbeitet neben dem Studium, und der wichtigste Grund ist nicht etwa, dass man sich Luxus leisten möchte, sondern die Finanzierung des Lebensunterhalts. Vor allem die gestiegenen Mieten spielen eine große Rolle.
Moderator: Schadet das Arbeiten dem Studium?
Thomas Behrens: Das hängt stark vom Umfang ab. Bis zu einer gewissen Stundenzahl sehen wir kaum negative Folgen – im Gegenteil, viele Studierende organisieren sich sogar besser, weil sie ihre Zeit genau planen müssen. Problematisch wird es, wenn der Job so viel Zeit kostet, dass man regelmäßig Lehrveranstaltungen verpasst. Dann verlängert sich das Studium häufig.
Lea Krüger: Das kann ich bestätigen. Im letzten Semester habe ich in der Prüfungszeit zusätzliche Schichten übernommen, weil eine Kollegin krank war. Am Ende musste ich eine Klausur auf das nächste Semester verschieben. Seitdem sage ich in den Prüfungswochen grundsätzlich Nein, wenn mein Chef fragt.
Moderator: Gibt es auch Vorteile, abgesehen vom Geld?
Lea Krüger: Auf jeden Fall. Im Café habe ich gelernt, mit schwierigen Gästen umzugehen und auch unter Stress freundlich zu bleiben. Das hilft mir später im Beruf, glaube ich. Trotzdem hätte ich lieber einen Job, der mit meinem Fach zu tun hat.
Thomas Behrens: Solche fachnahen Jobs, etwa als studentische Hilfskraft an der Universität, sind tatsächlich besonders wertvoll, weil sie Kontakte und Berufserfahrung bringen. Allerdings gibt es davon zu wenige, und sie werden oft schlechter bezahlt als Jobs in der Gastronomie.
Moderator: Frau Krüger, haben Sie manchmal das Gefühl, dass Ihnen durch den Job etwas entgeht?
Lea Krüger: Ja, schon. Für Hochschulgruppen oder Exkursionen am Wochenende habe ich kaum Zeit, und das finde ich schade.
Moderator: Herr Behrens, was müsste sich Ihrer Meinung nach ändern?
Thomas Behrens: Die staatliche Studienfinanzierung müsste so gestaltet sein, dass niemand aus Geldnot dreißig Stunden pro Woche arbeiten muss. Außerdem sollten die Hochschulen ihre Angebote flexibler machen, zum Beispiel indem sie Vorlesungen aufzeichnen.
Lea Krüger: Und mehr günstige Wohnheimplätze! Das würde vielen von uns am meisten helfen.
Moderator: Vielen Dank Ihnen beiden für das Gespräch.`,
          items: [
            { s: "Lea arbeitet vor allem vormittags unter der Woche.", a: "F" },
            { s: "Leas Eltern unterstützen sie finanziell.", a: "R" },
            { s: "Laut Dr. Behrens arbeiten die meisten Studierenden, um sich Luxus leisten zu können.", a: "F" },
            { s: "Ein Nebenjob mit wenigen Stunden hat nach Dr. Behrens kaum negative Folgen.", a: "R" },
            { s: "Wer wegen des Jobs oft Lehrveranstaltungen verpasst, studiert häufig länger.", a: "R" },
            { s: "Lea ist im letzten Semester durch eine Klausur gefallen.", a: "F" },
            { s: "In den Prüfungswochen übernimmt Lea inzwischen keine zusätzlichen Schichten mehr.", a: "R" },
            { s: "Lea ist mit ihrem Job völlig zufrieden und möchte keine andere Stelle.", a: "F" },
            { s: "Jobs als studentische Hilfskraft werden meist besser bezahlt als Jobs in der Gastronomie.", a: "F" },
            { s: "Dr. Behrens schlägt vor, Vorlesungen aufzuzeichnen.", a: "R" }
          ]
        },
        {
          id: "HV3",
          kind: "notes",
          plays: 2,
          title: "Hörtext 3: Vorlesung – Bionik: Lernen von der Natur",
          instructions: HV3_INSTR,
          transcript: `Prof. Vogel: Guten Morgen, meine Damen und Herren. In der heutigen Sitzung unserer Ringvorlesung „Natur und Technik“ geht es um die Bionik. Der Begriff setzt sich aus den Wörtern Biologie und Technik zusammen. Die Bionik untersucht Lösungen, die die Natur im Laufe der Evolution hervorgebracht hat, und fragt, ob sich diese auf technische Probleme übertragen lassen.
Prof. Vogel: Lassen Sie mich gleich zu Beginn ein Missverständnis ausräumen. Bionik bedeutet nicht, die Natur einfach zu kopieren. Ein Flugzeug schlägt ja auch nicht mit den Flügeln wie ein Vogel. Entscheidend ist, das Prinzip zu verstehen, das hinter einer biologischen Lösung steckt, und dieses Prinzip dann mit technischen Mitteln umzusetzen. Das erfordert eine enge Zusammenarbeit zwischen Biologinnen, Ingenieuren und Materialwissenschaftlern.
Prof. Vogel: Ein klassisches Beispiel ist der sogenannte Lotuseffekt. Die Blätter der Lotuspflanze bleiben erstaunlich sauber, obwohl die Pflanze oft in schlammigem Wasser wächst. Unter dem Mikroskop sieht man den Grund: Die Oberfläche ist nicht glatt, wie man vermuten könnte, sondern mit winzigen Noppen bedeckt, die zusätzlich von einer wachsartigen Schicht überzogen sind. Wassertropfen können sich daher kaum an der Oberfläche festhalten. Sie rollen ab und nehmen dabei Schmutzteilchen mit. Dieses Prinzip wird heute zum Beispiel bei Fassadenfarben genutzt: Hauswände, die damit gestrichen sind, werden beim Regen gewissermaßen von selbst gereinigt.
Prof. Vogel: Ein zweites Beispiel kennen Sie alle aus dem Alltag, auch wenn Sie es vielleicht nicht mit Biologie verbinden: den Klettverschluss. Die Idee dazu soll ein Ingenieur nach einem Spaziergang gehabt haben, als er die Früchte der Klette aus dem Fell seines Hundes entfernen musste. Unter dem Mikroskop entdeckte er feine Häkchen, die sich in Schlaufen verhaken. Genau dieses Prinzip aus Haken und Schlaufen findet sich im Klettverschluss wieder.
Prof. Vogel: Mein drittes Beispiel stammt aus dem Meer. Die Haut von Haien ist mit kleinen, schuppenartigen Strukturen bedeckt, die feine Rillen bilden. Diese Rillen verringern den Strömungswiderstand im Wasser. Ingenieure haben dieses Prinzip auf Folien übertragen, mit denen man Flugzeuge beschichten kann. Dadurch sinkt der Luftwiderstand, und das Flugzeug verbraucht etwas weniger Treibstoff.
Prof. Vogel: Nun könnte man meinen, die Natur sei immer die bessere Ingenieurin. Davor möchte ich Sie warnen. Biologische Lösungen sind an die Bedingungen angepasst, unter denen ein Lebewesen existiert. Sie sind nicht für jede technische Aufgabe optimal. Ein Rad zum Beispiel hat die Natur nie hervorgebracht, und trotzdem ist es eine der wichtigsten Erfindungen der Menschheit. Außerdem ist der Weg von der Beobachtung bis zum fertigen Produkt oft sehr lang, weil sich biologische Strukturen nur schwer in großen Mengen und zu vertretbaren Kosten herstellen lassen.
Prof. Vogel: In der nächsten Woche bleiben wir bei der Bionik, wenden uns aber der Architektur zu. Wir werden sehen, wie Termitenbauten Architekten dazu angeregt haben, Gebäude ohne Klimaanlage zu belüften. Bitte lesen Sie dazu den Text, den ich auf die Lernplattform gestellt habe.`,
          items: [
            { q: "Aus welchen zwei Wörtern setzt sich „Bionik“ zusammen?", keys: ["biologie und technik", "technik"], model: "Biologie und Technik" },
            { q: "Was bedeutet Bionik ausdrücklich nicht?", keys: ["kopier", "kopie", "nachbau", "nachahm"], model: "die Natur einfach zu kopieren" },
            { q: "Womit ist die Oberfläche der Lotusblätter bedeckt?", keys: ["noppen", "wachs"], model: "mit winzigen Noppen (und einer Wachsschicht)" },
            { q: "Wo wird der Lotuseffekt heute genutzt?", keys: ["fassade", "farbe", "hauswand", "anstrich"], model: "bei Fassadenfarben" },
            { q: "Wo entdeckte der Ingenieur das Vorbild für den Klettverschluss?", keys: ["klette", "fell", "hund"], model: "Kletten im Fell seines Hundes" },
            { q: "Wofür wird das Prinzip der Haifischhaut genutzt?", keys: ["flugzeug", "folie"], model: "Folien zur Beschichtung von Flugzeugen" },
            { q: "Thema der nächsten Sitzung:", keys: ["architektur", "termite", "belueftung", "lueftung", "gebaeude"], model: "Bionik in der Architektur (Termitenbauten, Belüftung)" }
          ]
        }
      ]
    },

    sa: {
      minutes: 60,
      title: "Schriftlicher Ausdruck: Auslandsaufenthalt für alle?",
      task: SA_TASK_INTRO + " Die Grafik zeigt, wie viele Studierende in drei Fächergruppen einen studienbezogenen Auslandsaufenthalt gemacht haben. Beschreiben Sie die Grafik. Nehmen Sie anschließend Stellung zu der Frage, ob ein Studienaufenthalt im Ausland für alle Studierenden Pflicht sein sollte. Berücksichtigen Sie dabei die Argumente unten und gehen Sie auf die Situation in Jordanien oder in Ihrem Heimatland ein (zum Beispiel auf das Deutschlandjahr an der GJU).",
      question: "Sollte ein Studienaufenthalt im Ausland für alle Studierenden Pflicht sein?",
      graph: {
        kind: "line",
        title: "Studierende mit studienbezogenem Auslandsaufenthalt nach Fächergruppen (fiktive Daten)",
        unit: "%",
        source: "Absolventenbefragung (fiktive Daten)",
        labels: ["2010", "2014", "2018", "2022", "2026"],
        series: [
          { name: "Sprach- und Kulturwissenschaften", values: [38, 41, 44, 36, 45] },
          { name: "Wirtschaftswissenschaften", values: [30, 34, 37, 29, 39] },
          { name: "Ingenieurwissenschaften", values: [16, 18, 21, 17, 24] }
        ]
      },
      pro: [
        "Man verbessert Fremdsprachenkenntnisse schneller als im Heimatland.",
        "Man wird selbstständiger und lernt, mit anderen Kulturen umzugehen.",
        "Arbeitgeber erwarten zunehmend internationale Erfahrung."
      ],
      contra: [
        "Ein Auslandsaufenthalt ist teuer und benachteiligt Studierende aus ärmeren Familien.",
        "Das Studium kann sich verlängern.",
        "Manche Studierende haben familiäre oder berufliche Verpflichtungen."
      ],
      model: `Die Grafik informiert darüber, wie hoch der Anteil der Studierenden mit einem studienbezogenen Auslandsaufenthalt in drei Fächergruppen zwischen 2010 und 2026 war. Es handelt sich um fiktive Daten, die Angaben werden in Prozent gemacht.

An erster Stelle stehen die Sprach- und Kulturwissenschaften. Hier stieg der Anteil von 38 Prozent im Jahr 2010 auf 44 Prozent im Jahr 2018, fiel 2022 auf 36 Prozent und erreichte 2026 mit 45 Prozent einen Höchstwert. Bei den Wirtschaftswissenschaften zeigt sich ein ähnlicher Verlauf auf etwas niedrigerem Niveau: von 30 über 37 und 29 auf 39 Prozent. Das Schlusslicht bilden die Ingenieurwissenschaften, deren Anteil 2010 nur 16 Prozent betrug und 2026 bei 24 Prozent lag. Es fällt auf, dass alle drei Gruppen im Jahr 2022 einen Rückgang verzeichnen, der danach wieder ausgeglichen wurde. Insgesamt ist der Anteil in den Sprach- und Kulturwissenschaften fast doppelt so hoch wie in den Ingenieurwissenschaften.

Sollte ein Auslandsaufenthalt also für alle Pflicht sein? Dafür spricht, dass man im Ausland nicht nur eine Sprache lernt, sondern auch selbstständiger wird und lernt, mit anderen Kulturen umzugehen. Diese Fähigkeiten werden von Arbeitgebern zunehmend erwartet.

Dagegen lässt sich einwenden, dass ein Auslandsaufenthalt teuer ist. Eine Pflicht würde Studierende aus ärmeren Familien benachteiligen, wenn es keine ausreichenden Stipendien gibt. Außerdem kann sich das Studium verlängern, und manche Studierende haben familiäre Verpflichtungen.

In meinem Heimatland Jordanien gibt es dafür ein interessantes Beispiel: An der German Jordanian University ist das Deutschlandjahr für die Bachelorstudierenden fest vorgesehen. Sie studieren ein Semester an einer deutschen Partnerhochschule und machen danach ein Praktikum in einem deutschen Unternehmen. Viele Studierende, die ich kenne, berichten, dass ihnen diese Erfahrung sehr geholfen hat. An anderen jordanischen Universitäten ist ein Auslandsaufenthalt dagegen eher die Ausnahme.

Meiner Ansicht nach ist eine allgemeine Pflicht nur dann sinnvoll, wenn sie wie an der GJU fest in das Studium eingeplant und finanziell unterstützt wird. Ansonsten sollten die Hochschulen Auslandsaufenthalte vor allem fördern, aber nicht erzwingen.`
    },

    ma: {
      tasks: [
        {
          n: 1, title: "Aufgabe 1: Telefonische Anfrage", type: "Sich informieren", prepSec: 30, speakSec: 30,
          situation: "Sie möchten an einem Schwimmkurs des Hochschulsports teilnehmen. Sie rufen im Büro des Hochschulsports an.",
          prompt: "Stellen Sie sich vor, sagen Sie, warum Sie anrufen, und erfragen Sie die wichtigsten Informationen.",
          model: "Guten Tag, hier spricht Yazan Odeh. Ich studiere Informatik im dritten Semester. Ich rufe an, weil ich gern an einem Schwimmkurs für Anfänger teilnehmen möchte. Ich habe gesehen, dass der Hochschulsport solche Kurse anbietet. Könnten Sie mir bitte sagen, wann der nächste Kurs beginnt, was er kostet und wie ich mich anmelden kann? Vielen Dank im Voraus.",
          redemittel: ["Guten Tag, hier spricht …", "Ich rufe an, weil …", "Ich habe gesehen / gelesen, dass …", "Könnten Sie mir bitte sagen, …?", "Ich würde gern wissen, …", "Vielen Dank im Voraus."]
        },
        {
          n: 2, title: "Aufgabe 2: Etwas erklären – Studienplatz in Jordanien", type: "Beschreiben / Erklären", prepSec: 60, speakSec: 60,
          situation: "Ein deutscher Kommilitone möchte wissen, wie man in Ihrem Heimatland einen Studienplatz an einer Universität bekommt.",
          prompt: "Erklären Sie ihm, wie das Verfahren in Ihrem Heimatland (zum Beispiel Jordanien) abläuft.",
          model: "In Jordanien läuft das etwas anders als in Deutschland. Am Ende der Schulzeit legen alle Schülerinnen und Schüler eine zentrale Abschlussprüfung ab, die man Tawjihi nennt. Diese Prüfung ist sehr wichtig, denn für die Zulassung an den staatlichen Universitäten zählt vor allem der Notendurchschnitt. Für beliebte Fächer wie Medizin oder Ingenieurwesen braucht man einen sehr hohen Durchschnitt. Nach den Prüfungen bewirbt man sich und gibt dabei mehrere Wunschfächer in einer bestimmten Reihenfolge an. Dann wird entschieden, welchen Studienplatz man bekommt. An privaten Universitäten sind die Anforderungen oft etwas niedriger, aber man muss deutlich höhere Studiengebühren bezahlen. Deshalb ist die Zeit vor dem Tawjihi für viele Familien sehr stressig.",
          redemittel: ["Bei uns läuft das etwas anders als in Deutschland.", "Zuerst …, danach …, schließlich …", "Das Wichtigste ist …", "Dabei kommt es vor allem auf … an.", "Im Unterschied zu Deutschland …", "Deshalb …"]
        },
        {
          n: 3, title: "Aufgabe 3: Eine Grafik beschreiben", type: "Grafik beschreiben", prepSec: 60, speakSec: 90,
          situation: "In einem Tutorium zum Thema „Lernstrategien“ sollen Sie eine Grafik vorstellen.",
          prompt: "Beschreiben Sie zuerst, wie die Grafik aufgebaut ist. Fassen Sie dann die wichtigsten Informationen zusammen.",
          graph: {
            kind: "bar",
            title: "So bereiten sich Studierende auf Prüfungen vor (Mehrfachnennungen, fiktive Daten)",
            unit: "%",
            source: "Befragung von Studierenden (fiktive Daten)",
            labels: ["Allein mit Skript", "Lerngruppe", "Videos im Internet", "KI-Werkzeuge", "Tutorium"],
            series: [
              { name: "2020", values: [72, 45, 38, 5, 30] },
              { name: "2026", values: [65, 40, 52, 41, 27] }
            ]
          },
          model: "Die Grafik zeigt, wie sich Studierende auf Prüfungen vorbereiten, und vergleicht dabei die Jahre 2020 und 2026. Es handelt sich um fiktive Daten, die Angaben erfolgen in Prozent, und Mehrfachnennungen waren möglich. In beiden Jahren steht das Lernen allein mit dem Skript an erster Stelle, allerdings ist der Anteil von 72 auf 65 Prozent leicht zurückgegangen. Auch Lerngruppen werden etwas seltener genutzt: 2020 waren es 45 Prozent, 2026 nur noch 40 Prozent. Videos im Internet haben dagegen an Bedeutung gewonnen, ihr Anteil ist von 38 auf 52 Prozent gestiegen. Die auffälligste Veränderung zeigt sich bei KI-Werkzeugen. 2020 nutzten sie nur 5 Prozent der Befragten, 2026 sind es bereits 41 Prozent. Der Wert hat sich also mehr als verachtfacht. Tutorien bleiben dagegen fast konstant bei knapp 30 Prozent. Zusammenfassend lässt sich sagen, dass klassische Methoden zwar weiterhin wichtig sind, digitale Hilfsmittel aber deutlich häufiger eingesetzt werden als noch vor wenigen Jahren.",
          redemittel: ["Die Grafik vergleicht …", "Die Angaben erfolgen in Prozent.", "In beiden Jahren steht … an erster Stelle.", "Der Anteil ist von … auf … gestiegen / gesunken.", "Die auffälligste Veränderung zeigt sich bei …", "… ist fast konstant geblieben.", "Zusammenfassend lässt sich sagen, dass …"]
        },
        {
          n: 4, title: "Aufgabe 4: Stellung nehmen – Autofreier Campus", type: "Stellung nehmen", prepSec: 180, speakSec: 120,
          situation: "Die Universitätsleitung plant, den Campus autofrei zu machen. Die 800 Parkplätze sollen in Grünflächen, Sitzplätze und Fahrradstationen umgewandelt werden. Auf einer Informationsveranstaltung werden die Studierenden nach ihrer Meinung gefragt.",
          prompt: "Nehmen Sie Stellung zu diesem Plan. Wägen Sie Vor- und Nachteile ab und begründen Sie Ihre Meinung.",
          model: "Vielen Dank, dass wir unsere Meinung sagen dürfen. Ich finde den Plan grundsätzlich interessant, sehe aber auch einige Probleme. Zunächst zu den Vorteilen. Ein autofreier Campus wäre ruhiger, sicherer und sauberer. Statt grauer Parkplätze gäbe es Grünflächen, auf denen man sich im Sommer zum Lernen oder in den Pausen treffen kann. Das würde die Atmosphäre auf dem Campus deutlich verbessern. Außerdem passt der Plan gut zu den Klimazielen, die sich viele Universitäten gesetzt haben. Wenn weniger Menschen mit dem Auto kommen, sinken die Emissionen, und die Universität wäre ein gutes Vorbild für die Stadt. Auf der anderen Seite darf man nicht vergessen, dass nicht alle Studierenden und Beschäftigten einfach auf das Fahrrad umsteigen können. Wer auf dem Land wohnt, wo kaum Busse fahren, ist oft auf das Auto angewiesen. Auch Menschen mit einer Behinderung oder Eltern, die ihre Kinder vorher in die Kita bringen, hätten große Schwierigkeiten. Meiner Meinung nach sollte die Universität den Plan deshalb nicht sofort und vollständig umsetzen. Ich schlage vor, die Zahl der Parkplätze schrittweise zu verringern und gleichzeitig die Alternativen zu verbessern, zum Beispiel durch häufigere Busverbindungen, ein günstiges Ticket und sichere Fahrradabstellplätze. Einige Parkplätze für Menschen mit Behinderung und für Notfälle müssen auf jeden Fall erhalten bleiben. Wenn die Alternativen wirklich gut sind, werden viele freiwillig auf das Auto verzichten.",
          redemittel: ["Ich finde den Plan grundsätzlich …, sehe aber …", "Zunächst zu den Vorteilen: …", "Auf der anderen Seite darf man nicht vergessen, dass …", "Wer …, ist oft auf … angewiesen.", "Meiner Meinung nach sollte …", "Ich schlage vor, …", "Wenn …, dann …"]
        },
        {
          n: 5, title: "Aufgabe 5: Einen Rat geben – Welches Praktikum?", type: "Optionen abwägen und raten", prepSec: 120, speakSec: 90,
          situation: "Ihr Freund Ahmad macht sein Deutschlandjahr und muss sich zwischen zwei Praktikumsplätzen entscheiden: bei einem großen Automobilkonzern in München (gutes Gehalt, aber genau festgelegte Aufgaben) oder bei einem kleinen Start-up in Leipzig (geringere Bezahlung, aber viel Verantwortung).",
          prompt: "Wägen Sie die beiden Möglichkeiten ab. Sagen Sie, was Sie an Ahmads Stelle tun würden, und begründen Sie Ihre Entscheidung.",
          model: "Lieber Ahmad, ich verstehe gut, dass dir die Entscheidung schwerfällt. Beide Angebote haben ihre Stärken. Für den Konzern in München spricht zunächst das gute Gehalt. München ist zwar teuer, aber mit dieser Bezahlung kommst du gut zurecht. Außerdem macht sich der Name eines bekannten Unternehmens im Lebenslauf sehr gut, besonders wenn du dich später in Jordanien oder in Deutschland bewirbst. Ein Nachteil ist allerdings, dass deine Aufgaben schon festgelegt sind und du vielleicht nur einen kleinen Teil eines großen Projekts siehst. Im Start-up in Leipzig würdest du weniger verdienen, dafür aber viel Verantwortung übernehmen und verschiedene Bereiche kennenlernen. Leipzig ist außerdem günstiger als München, sodass der Unterschied beim Gehalt teilweise ausgeglichen wird. An deiner Stelle würde ich mich für das Start-up entscheiden. In einem kleinen Team lernst du in kurzer Zeit sehr viel, und du kannst eigene Ideen einbringen. Das ist für dein späteres Berufsleben mindestens so wertvoll wie ein großer Name. Wenn dir aber finanzielle Sicherheit besonders wichtig ist, wäre München die vernünftigere Wahl.",
          redemittel: ["Beide Angebote haben ihre Stärken.", "Für … spricht zunächst …", "Ein Nachteil ist allerdings, dass …", "Dafür …", "An deiner Stelle würde ich mich für … entscheiden.", "Wenn dir aber … wichtig ist, …"]
        },
        {
          n: 6, title: "Aufgabe 6: Hypothesen zu einer Grafik – Internationale Studierende", type: "Gründe und Folgen nennen", prepSec: 180, speakSec: 120,
          situation: "In einer Sitzung des Senats wird eine Grafik zur Zahl der internationalen Studierenden an Ihrer Universität gezeigt. Sie sollen die Entwicklung kommentieren.",
          prompt: "Nennen Sie mögliche Gründe für diese Entwicklung und beschreiben Sie, welche Folgen sie haben könnte.",
          graph: {
            kind: "line",
            title: "Internationale Studierende an einer deutschen Universität (fiktive Daten)",
            unit: "Personen",
            source: "Studierendenstatistik der Universität (fiktive Daten)",
            labels: ["2014", "2017", "2020", "2023", "2026"],
            series: [{ name: "Internationale Studierende", values: [2100, 2500, 2600, 3600, 4700] }]
          },
          model: "Die Grafik zeigt die Entwicklung der Zahl internationaler Studierender an einer deutschen Universität zwischen 2014 und 2026. Die Zahl ist von 2100 auf 4700 gestiegen und hat sich damit mehr als verdoppelt. Nur zwischen 2017 und 2020 blieb sie fast gleich. Für diesen Anstieg gibt es meiner Meinung nach mehrere Gründe. Erstens bieten deutsche Universitäten immer mehr Studiengänge auf Englisch an. Dadurch können auch Studierende ohne Deutschkenntnisse ein Studium beginnen. Zweitens sind die Studiengebühren an staatlichen Hochschulen in Deutschland im internationalen Vergleich niedrig. Drittens vermute ich, dass Austauschprogramme ausgebaut wurden, zum Beispiel Kooperationen wie die mit der German Jordanian University. Den kurzen Stillstand um 2020 erkläre ich mir mit der Pandemie, als Reisen kaum möglich waren. Diese Entwicklung hat verschiedene Folgen. Positiv ist, dass die Universität internationaler wird. Deutsche und ausländische Studierende lernen voneinander, und die Forschung profitiert von unterschiedlichen Perspektiven. Langfristig könnten einige Absolventinnen und Absolventen in Deutschland bleiben und dem Fachkräftemangel entgegenwirken. Gleichzeitig entstehen aber auch Herausforderungen. Die Nachfrage nach Wohnheimplätzen steigt, und die Beratungsstellen sind oft überlastet. Außerdem brauchen viele internationale Studierende Unterstützung beim Deutschlernen, wenn sie später in Deutschland arbeiten möchten. Die Universitäten sollten deshalb mehr Sprachkurse, Wohnraum und Beratung anbieten, damit der Anstieg für alle Beteiligten ein Gewinn wird.",
          redemittel: ["Die Zahl hat sich mehr als verdoppelt.", "Für diesen Anstieg gibt es mehrere Gründe.", "Erstens …, zweitens …, drittens …", "Ich erkläre mir das mit …", "Positiv ist, dass …", "Gleichzeitig entstehen aber auch Herausforderungen.", "Langfristig könnte …"]
        },
        {
          n: 7, title: "Aufgabe 7: Was würden Sie tun? – Kopierte Abschnitte im Referat", type: "Entscheiden und begründen", prepSec: 90, speakSec: 90,
          situation: "Ihr Freund Jonas bereitet mit drei Kommilitoninnen und Kommilitonen ein Gruppenreferat vor. Er hat bemerkt, dass ein Gruppenmitglied ganze Abschnitte aus einem Internetartikel kopiert hat, ohne die Quelle anzugeben. Das Referat soll in einer Woche gehalten werden.",
          prompt: "Was würden Sie an Jonas' Stelle tun? Begründen Sie Ihre Antwort.",
          model: "Das ist eine unangenehme Situation, aber ich finde, Jonas darf sie nicht einfach ignorieren. An seiner Stelle würde ich zuerst in Ruhe mit dem Gruppenmitglied sprechen, und zwar allein, nicht vor der ganzen Gruppe. Vielleicht weiß die Person gar nicht genau, wie man in Deutschland richtig zitiert. Das kommt besonders am Anfang des Studiums häufiger vor, als man denkt. Ich würde ihr erklären, dass ein Plagiat ernste Folgen haben kann, und zwar nicht nur für sie, sondern für die ganze Gruppe. Wenn der Dozent die kopierten Stellen entdeckt, könnte das Referat als nicht bestanden gewertet werden. Dann würde ich vorschlagen, die Abschnitte gemeinsam umzuschreiben und die Quelle korrekt anzugeben. Eine Woche ist dafür genug Zeit. Erst wenn die Person sich weigert, würde ich mit den anderen Gruppenmitgliedern und notfalls mit dem Dozenten sprechen. Das wäre zwar unangenehm, aber ich möchte nicht für einen Betrug verantwortlich gemacht werden. Ehrlichkeit ist im Studium einfach eine Grundregel.",
          redemittel: ["An seiner Stelle würde ich zuerst …", "Vielleicht …", "Ich würde … erklären, dass …", "Das könnte zur Folge haben, dass …", "Erst wenn …, würde ich …", "Das wäre zwar …, aber …"]
        }
      ]
    }
  };

  T.mocks = [MOCK_A, MOCK_B];
})();
