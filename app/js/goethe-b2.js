/* Certificate exam practice B2 – practice set 1 (original texts, official module structure:
   Lesen 5 Teile/30 items/65 min · Hören 4 Teile/27 items/~40 min · Schreiben 2 Teile/75 min · Sprechen 2 Teile/15 min). */
(function () {
  "use strict";
  const G = (window.LT_GOETHE = window.LT_GOETHE || { sets: {} });
  (G.sets.B2 = G.sets.B2 || []).push({ no: 1,
    level: "B2", title: "Zertifikatstraining B2 · Übungssatz 1",
    lesen: { min: 65, teile: [
      { n: 1, min: 18, title: "Forum: Meinungen", instr: "Sie lesen in einem Forum, wie Menschen über das Arbeiten in der Freizeit denken. Auf welche der vier Personen treffen die Aussagen 1 bis 9 zu? Die Personen können mehrmals gewählt werden.",
        opts: ["Annika", "Bernd", "Selin", "Dominik"],
        blocks: [
          { head: "Annika", text: "Seit ich in einer Werbeagentur arbeite, ist mein Handy eigentlich nie aus. Kunden schreiben abends um zehn, und wer nicht sofort antwortet, gilt schnell als unzuverlässig. Anfangs empfand ich die ständige Erreichbarkeit sogar als Bestätigung, weil ich mich wichtig gefühlt habe. Inzwischen merke ich jedoch, dass meine Erholung darunter leidet und ich schlechter schlafe. Mein Arbeitgeber erwartet die ständige Erreichbarkeit nicht offiziell, aber alle machen es eben so." },
          { head: "Bernd", text: "Ich bin seit dreißig Jahren Handwerker, und bei uns ist Feierabend Feierabend. Wenn ich die Werkstatt abschließe, denke ich nicht mehr an die Arbeit. Meine jüngeren Kollegen beneiden mich manchmal darum. Allerdings ist mein Einkommen auch deutlich geringer als das meines Schwiegersohns, der in einer Bank arbeitet und dafür abends noch E-Mails liest. Jeder muss selbst wissen, welchen Preis er zahlen will." },
          { head: "Selin", text: "In meinem Unternehmen gibt es seit letztem Jahr eine klare Regel: Nach 19 Uhr und am Wochenende werden keine dienstlichen E-Mails weitergeleitet. Viele reagierten zunächst mit Skepsis, weil sie befürchteten, die Arbeit bleibe dann liegen. Das Gegenteil ist passiert: Die Planung ist besser geworden, und wir beginnen den Tag deutlich erholter. Ich würde mir wünschen, dass der Gesetzgeber solche Regeln für alle Firmen vorschreibt." },
          { head: "Dominik", text: "Als Selbstständiger kann ich mir feste Zeiten nicht leisten. Wenn ein Auftrag kommt, muss ich reagieren, auch sonntags. Ich empfinde das aber nicht als Belastung, denn dafür kann ich mir an einem Dienstagnachmittag frei nehmen und mit meinen Kindern ins Schwimmbad gehen. Für mich bedeutet Unabhängigkeit, meine Zeit selbst einzuteilen – nicht, um 17 Uhr den Computer auszuschalten." }],
        items: [
          ["Die Person hat ihre Einstellung zur Erreichbarkeit im Laufe der Zeit geändert.", 0],
          ["Die Person trennt Arbeit und Freizeit strikt.", 1],
          ["Die Person ist für eine gesetzliche Regelung.", 2],
          ["Die Person schätzt flexible Arbeitszeiten.", 3],
          ["Die Person bemerkt gesundheitliche Folgen.", 0],
          ["Die Person vergleicht ihr Einkommen mit dem eines Verwandten.", 1],
          ["In der Firma der Person wurde eine neue Regel eingeführt.", 2],
          ["Die Person fühlt sich durch einen unausgesprochenen Druck beeinflusst.", 0],
          ["Die Person sieht Erreichbarkeit als Teil ihres Berufs, nicht als Problem.", 3]] },
      { n: 2, min: 12, title: "Zeitschriftenartikel mit Lücken", instr: "Sie lesen in einer Zeitschrift einen Artikel über das Ehrenamt. Welche Sätze a bis h passen in die Lücken 10 bis 15? Zwei Sätze passen nicht.",
        list: [
          ["a", "Doch diese Bereitschaft hat sich in den letzten Jahren verändert."],
          ["b", "Viele Vereine reagieren darauf bereits mit neuen Angeboten."],
          ["c", "Die meisten Vereine wurden erst nach dem Jahr 2010 gegründet."],
          ["d", "Für viele ist das ein entscheidender Grund, sich zu engagieren."],
          ["e", "Dabei geht es nicht nur um Sport oder Kultur."],
          ["f", "Ohne sie würde vieles im Alltag schlicht nicht funktionieren."],
          ["g", "Deshalb verlangen die meisten Organisationen eine lange Ausbildung."],
          ["h", "Gleichzeitig profitieren auch die Engagierten selbst."]],
        blocks: [{ head: "Engagiert – aber anders", text: "Rund ein Drittel der Menschen in Deutschland engagiert sich ehrenamtlich, zum Beispiel in der Feuerwehr, im Sportverein oder in der Nachbarschaftshilfe. ___10___ Sie trainieren Jugendmannschaften, lesen Kindern vor oder begleiten ältere Menschen zum Arzt.\n\nFrüher traten viele Menschen einem Verein bei und blieben dort jahrzehntelang aktiv. ___11___ Heute wollen sich vor allem Jüngere nicht mehr langfristig binden. Sie helfen lieber bei einzelnen Projekten, etwa beim Aufbau eines Stadtfestes oder einer Spendenaktion.\n\n___12___ Sie bieten kurze Einsätze an, die man flexibel über eine App buchen kann. Wer an einem Samstag Zeit hat, kann dann zum Beispiel beim Pflanzen von Bäumen helfen, ohne gleich Mitglied werden zu müssen.\n\n___13___ Ehrenamtliche helfen auch in Schulen, in Krankenhäusern und bei der Integration von Zugewanderten. Gerade in kleinen Gemeinden übernehmen sie Aufgaben, für die es kein Personal gibt.\n\n___14___ Studien zeigen, dass Menschen, die sich engagieren, zufriedener sind und sich weniger einsam fühlen. Außerdem sammeln sie Erfahrungen, die im Beruf nützlich sein können. ___15___ Gerade junge Menschen geben an, dass sie im Ehrenamt neue Fähigkeiten lernen und Kontakte knüpfen wollen.",
          items: [["Lücke 10", "f"], ["Lücke 11", "a"], ["Lücke 12", "b"], ["Lücke 13", "e"], ["Lücke 14", "h"], ["Lücke 15", "d"]] }] },
      { n: 3, min: 12, title: "Zeitungsartikel", instr: "Sie lesen in einer Zeitung einen Artikel über Lärm in Großstädten. Wählen Sie bei den Aufgaben 16 bis 21 die richtige Lösung a, b oder c.",
        blocks: [{ head: "Die unterschätzte Belastung", text: "Wer in einer Großstadt lebt, gewöhnt sich an vieles: an volle Busse, hohe Mieten und an den ständigen Lärm. Doch während man Abgase riechen und Müll sehen kann, nehmen viele Menschen Lärm kaum noch bewusst wahr. Genau darin liegt nach Ansicht von Fachleuten das Problem. Denn auch wenn wir glauben, uns an den Verkehrslärm gewöhnt zu haben, reagiert der Körper weiterhin darauf – vor allem nachts.\n\nUntersuchungen zeigen, dass dauerhafter Lärm den Blutdruck erhöht und das Risiko für Herz-Kreislauf-Erkrankungen steigert. Besonders betroffen sind Menschen, die an Hauptstraßen oder in der Nähe von Flughäfen wohnen. Häufig sind das Haushalte mit geringem Einkommen, da die Mieten in lauten Lagen niedriger sind. Lärm ist damit auch eine soziale Frage.\n\nZur Verringerung der Belastung haben die Städte in den vergangenen Jahren verschiedene Maßnahmen ergriffen. Auf vielen Straßen gilt nachts Tempo 30, und an besonders belasteten Orten wurde sogenannter Flüsterasphalt verlegt, der die Rollgeräusche der Reifen deutlich verringert. Kritiker bemängeln jedoch die schleppende Umsetzung und weisen darauf hin, dass die Maßnahmen vor allem in wohlhabenderen Vierteln stattfänden.\n\nEin Stadtplaner aus Wien plädiert deshalb dafür, Lärmschutz bereits bei der Planung neuer Wohngebiete mitzudenken: Gebäude könnten so gebaut werden, dass Schlafzimmer zum ruhigen Hof hin liegen. Grünflächen und Bäume senkten zwar den Lärm nur geringfügig, wirkten aber auf viele Menschen beruhigend. Entscheidend sei letztlich die Reduzierung des Autoverkehrs insgesamt.",
          items: [
            ["Viele Stadtbewohner …", ["leiden bewusst unter dem Verkehrslärm.", "bemerken den Lärm oft gar nicht mehr.", "ziehen wegen des Lärms aufs Land."], 1],
            ["Der Körper reagiert auf Lärm …", ["nur, wenn man wach ist.", "nicht mehr, wenn man sich daran gewöhnt hat.", "auch während des Schlafs."], 2],
            ["Warum ist Lärm eine soziale Frage?", ["Weil in lauten Gegenden oft Menschen mit wenig Geld wohnen.", "Weil arme Menschen mehr Lärm machen.", "Weil Lärmschutz von den Mietern bezahlt wird."], 0],
            ["Flüsterasphalt …", ["wird nur auf Autobahnen verwendet.", "reduziert den Lärm der Reifen.", "ist überall in den Städten verlegt worden."], 1],
            ["Kritiker meinen, dass …", ["Tempo 30 nicht sinnvoll ist.", "Maßnahmen ungleich verteilt werden.", "die Städte zu viel Geld ausgeben."], 1],
            ["Der Stadtplaner hält es für am wichtigsten, …", ["mehr Bäume zu pflanzen.", "Schlafzimmer zur Straße hin zu bauen.", "weniger Autoverkehr zu haben."], 2]] }] },
      { n: 4, min: 12, title: "Meinungsäußerungen", instr: "Sie lesen in einer Zeitschrift Meinungsäußerungen zum Thema „Vier-Tage-Woche“. Welche Äußerung a bis g passt zu welcher Überschrift 22 bis 27? Eine Äußerung passt nicht.",
        list: [
          ["a", "Ich arbeite seit einem Jahr vier Tage pro Woche, allerdings zehn Stunden am Tag. Am Freitag bin ich so erschöpft, dass ich den freien Tag vor allem zum Schlafen nutze. — Paula, Krankenpflegerin"],
          ["b", "In unserer Firma hat die Produktivität nicht gelitten, im Gegenteil: Die Besprechungen sind kürzer geworden, und es wird konzentrierter gearbeitet. — Martin, Abteilungsleiter"],
          ["c", "Für einen Bäcker oder eine Ärztin ist das doch unrealistisch. Solche Modelle funktionieren nur im Büro. — Gerda, Rentnerin"],
          ["d", "Seit ich freitags frei habe, kümmere ich mich um meine Mutter, die Pflege braucht. Früher hätte ich dafür meine Stelle reduzieren müssen. — Hakan, Ingenieur"],
          ["e", "Viele Bewerberinnen fragen inzwischen gezielt danach. Wer das nicht anbietet, findet kaum noch Fachkräfte. — Jana, Personalchefin"],
          ["f", "Mir ist ein freier Tag egal. Ich hätte lieber mehr Gehalt, denn die Mieten steigen ständig. — Lukas, Verkäufer"],
          ["g", "Ich finde, man sollte erst einmal sauber testen, bevor man es überall einführt. Ergebnisse aus anderen Ländern sind nicht einfach übertragbar. — Dr. Weber, Arbeitsforscher"]],
        blocks: [{ items: [
          ["Mehr Zeit für Angehörige", "d"],
          ["Lange Tage, wenig Erholung", "a"],
          ["Nicht für jeden Beruf geeignet", "c"],
          ["Ein Argument im Wettbewerb um Personal", "e"],
          ["Effizienter statt weniger", "b"],
          ["Geld wäre wichtiger", "f"]] }] },
      { n: 5, min: 6, genre: "Regelwerk", title: "Ordnung / Regelwerk", instr: "Sie möchten in einem Fitnessstudio trainieren und lesen die Nutzungsbedingungen. Welche der Überschriften a bis f passen zu den Paragraphen 28 bis 30? Drei Überschriften werden nicht gebraucht.",
        list: [["a", "Kündigung"], ["b", "Öffnungszeiten"], ["c", "Haftung bei Verlust"], ["d", "Pausieren der Mitgliedschaft"], ["e", "Probetraining"], ["f", "Preisänderungen"]],
        blocks: [{ items: [
          ["§ 28 · Bei Krankheit, Schwangerschaft oder einem längeren Auslandsaufenthalt kann die Mitgliedschaft für maximal drei Monate ruhen. Ein entsprechender Nachweis ist vorzulegen. Die Vertragslaufzeit verlängert sich um den Zeitraum der Unterbrechung.", "d"],
          ["§ 29 · Für Gegenstände, die in den Umkleideräumen oder auf der Trainingsfläche abhandenkommen, übernimmt das Studio keine Verantwortung. Wir empfehlen, Wertsachen in den abschließbaren Fächern am Empfang aufzubewahren.", "c"],
          ["§ 30 · Die Mitgliedschaft kann mit einer Frist von einem Monat zum Ende der Mindestlaufzeit schriftlich beendet werden. Erfolgt keine fristgerechte Mitteilung, verlängert sich der Vertrag automatisch um jeweils sechs Monate.", "a"]] }] }] },

    hoeren: { min: 40, teile: [
      { n: 1, title: "Gespräche und Äußerungen", instr: "Sie hören fünf Gespräche und Äußerungen. Sie hören jeden Text einmal. Zu jedem Text lösen Sie zwei Aufgaben.", plays: 1, opts: ["Richtig", "Falsch"],
        blocks: [
          { head: "Text 1", text: "Frau: Hast du schon gehört? Die Kantine wird ab nächsten Monat renoviert. Mann: Ja, für ganze acht Wochen! Ich weiß gar nicht, wo wir dann essen sollen. Frau: Die Firma stellt einen Imbisswagen auf den Parkplatz. Und wer möchte, bekommt Essensgutscheine für die Restaurants in der Nähe. Mann: Na ja, besser als nichts. Ich bringe mir wahrscheinlich einfach mehr von zu Hause mit.",
            items: [["Die Kantine bleibt zwei Monate geschlossen.", 0], ["Was plant der Mann?", ["Er wird im Imbisswagen essen.", "Er nimmt sich öfter Essen von zu Hause mit.", "Er nutzt die Gutscheine."], 1]] },
          { head: "Text 2", text: "Mann: Ich lese inzwischen fast nur noch auf dem Tablet. Man hat hundert Bücher dabei und kann die Schrift größer machen. Frau: Für Zeitungen mache ich das auch, weil es praktisch ist. Aber einen Roman möchte ich in der Hand halten. Ich mag den Geruch von Papier, und ich kann mir den Inhalt besser merken, wenn ich ein richtiges Buch lese.",
            items: [["Die Frau liest gar nicht digital.", 1], ["Welche Meinung hat die Frau über gedruckte Bücher?", ["Sie sind zu schwer.", "Sie helfen ihr, sich an den Inhalt zu erinnern.", "Sie sind zu teuer."], 1]] },
          { head: "Text 3", text: "Sprecherin: Liebe Fahrgäste, aufgrund eines Notarzteinsatzes in Hamm kommt es auf der Strecke nach Dortmund zu Verspätungen von etwa vierzig Minuten. Reisende nach Münster werden gebeten, in Hamm in den Regionalexpress auf Gleis 3 umzusteigen. Ihre Fahrkarten behalten ihre Gültigkeit. Wir bitten um Ihr Verständnis.",
            items: [["Der Zug nach Dortmund fällt aus.", 1], ["Fahrgäste nach Münster sollen …", ["eine neue Fahrkarte kaufen.", "in Hamm den Zug wechseln.", "auf den nächsten Zug warten."], 1]] },
          { head: "Text 4", text: "Mann: Ich habe mich entschieden, das Jobangebot in München nicht anzunehmen. Frau: Wirklich? Das Gehalt war doch viel höher. Mann: Ja, aber die Wohnungen dort kosten fast das Doppelte, und ich hätte jeden Tag eine Stunde pendeln müssen. Unterm Strich bliebe mir weniger übrig als jetzt. Außerdem wohnen meine Freunde alle hier.",
            items: [["Der Mann nimmt die Stelle in München an.", 1], ["Warum?", ["Das Gehalt ist zu niedrig.", "Die Lebenshaltungskosten wären zu hoch.", "Die Arbeit gefällt ihm nicht."], 1]] },
          { head: "Text 5", text: "Frau: Ich habe beschlossen, ab sofort mit dem Fahrrad zur Arbeit zu fahren, auch im Winter. Es sind nur sechs Kilometer, sodass ich mir das Fitnessstudio sparen kann. Natürlich braucht man gute Kleidung und ein Licht. Aber ehrlich gesagt bin ich viel besser gelaunt, wenn ich morgens an der frischen Luft war.",
            items: [["Die Frau fährt nur im Sommer mit dem Rad.", 1], ["Was sagt die Frau?", ["Radfahren verbessert ihre Stimmung.", "Der Weg ist zu weit.", "Sie geht zusätzlich ins Fitnessstudio."], 0]] }] },
      { n: 2, title: "Interview", instr: "Sie hören im Radio ein Interview mit einer Wissenschaftlerin. Sie hören den Text zweimal. Wählen Sie bei den Aufgaben 11 bis 16 die richtige Lösung a, b oder c.", plays: 2,
        blocks: [{ head: "Interview mit der Schlafforscherin Dr. Katrin Ott", text: "Moderator: Frau Dr. Ott, Sie erforschen seit zwanzig Jahren den Schlaf. Wie sind Sie zu diesem Thema gekommen? Ott: Eigentlich durch Zufall. Während meines Medizinstudiums habe ich in einem Schlaflabor gejobbt, um mein Studium zu finanzieren. Die Nachtschichten waren anstrengend, aber ich fand es faszinierend, was im Körper passiert, während wir schlafen. Moderator: Viele Menschen klagen heute über Schlafprobleme. Schlafen wir schlechter als früher? Ott: Das lässt sich so pauschal nicht sagen. Wir schlafen im Durchschnitt nur etwas kürzer als vor fünfzig Jahren. Was sich aber verändert hat, ist die Art, wie wir den Abend verbringen. Viele schauen bis kurz vor dem Einschlafen auf Bildschirme, und das helle Licht signalisiert dem Gehirn: Es ist noch Tag. Moderator: Was raten Sie also? Ott: Eine Stunde vor dem Schlafengehen sollte man das Handy weglegen. Wichtiger als jede Regel ist aber ein gleichmäßiger Rhythmus. Wer am Wochenende bis mittags schläft, hat am Montag dasselbe Problem wie nach einem Flug über mehrere Zeitzonen. Moderator: Und was halten Sie von Schlaf-Apps, die den Schlaf messen? Ott: Ich sehe ihre Verbreitung kritisch. Die Geräte sind nicht besonders genau, und manche Menschen werden regelrecht nervös, wenn die App ihnen sagt, dass sie schlecht geschlafen haben. Das kann den Schlaf sogar verschlechtern. Moderator: Woran arbeiten Sie gerade? Ott: Wir untersuchen die langfristigen Auswirkungen von Schichtarbeit auf die Gesundheit. Die Ergebnisse erwarten wir im nächsten Jahr.",
          items: [
            ["Frau Ott hat ihr Interesse am Schlaf …", ["in einem Studentenjob entdeckt.", "schon als Kind gehabt.", "durch eigene Schlafprobleme bekommen."], 0],
            ["Im Vergleich zu früher schlafen die Menschen heute …", ["deutlich schlechter.", "etwas kürzer.", "länger."], 1],
            ["Bildschirme am Abend …", ["haben keinen Einfluss auf den Schlaf.", "täuschen dem Gehirn vor, dass es hell ist.", "machen müde."], 1],
            ["Am wichtigsten findet Frau Ott …", ["regelmäßige Schlafzeiten.", "am Wochenende länger zu schlafen.", "kein Handy im Schlafzimmer."], 0],
            ["Schlaf-Apps …", ["helfen den meisten Menschen.", "können Menschen beunruhigen.", "messen den Schlaf sehr genau."], 1],
            ["Frau Ott forscht zurzeit über …", ["Zeitverschiebung bei Flugreisen.", "Schlafprobleme bei Kindern.", "die Folgen von Schichtarbeit."], 2]] }] },
      { n: 3, title: "Radiogespräch: Wer sagt das?", instr: "Sie hören im Radio ein Gespräch mit mehreren Personen über das Thema „Leben auf dem Land“. Sie hören den Text einmal. Wählen Sie bei den Aufgaben 17 bis 22: Wer sagt das?", plays: 1, opts: ["Moderatorin", "Herr Brandt", "Frau Yilmaz"],
        blocks: [{ head: "Gesprächsrunde: Zurück aufs Land?", text: "Moderatorin: Immer mehr junge Familien ziehen von der Stadt aufs Land. Darüber spreche ich heute mit Herrn Brandt, Bürgermeister eines kleinen Dorfes, und mit Frau Yilmaz, die vor zwei Jahren aus Köln in die Eifel gezogen ist. Frau Yilmaz, warum haben Sie die Stadt verlassen? Frau Yilmaz: Ganz ehrlich: wegen der Miete. Für unsere Dreizimmerwohnung in Köln haben wir so viel bezahlt wie jetzt für ein ganzes Haus mit Garten. Herr Brandt: Das hören wir oft. Und wir freuen uns über jede Familie, denn unsere Schule wäre sonst längst geschlossen worden. Moderatorin: Aber fehlt Ihnen nicht etwas, Frau Yilmaz? Frau Yilmaz: Doch, natürlich. Ohne Auto geht hier gar nichts. Der Bus fährt nur zweimal am Tag. Herr Brandt: Da haben Sie recht, das ist unser größtes Problem. Wir testen gerade einen Bus, den man per App bestellen kann. Moderatorin: Und wie sieht es mit der Arbeit aus? Frau Yilmaz: Ich arbeite drei Tage die Woche im Homeoffice. Das funktioniert, seit das Dorf schnelles Internet hat. Ohne das wären wir nie hergezogen. Herr Brandt: Den Ausbau mussten wir übrigens gegen viele Widerstände durchsetzen, weil er sehr teuer war. Moderatorin: Ein Fazit? Herr Brandt: Das Land hat Zukunft – aber nur, wenn die Politik in Verkehr und Internet investiert.",
          items: [
            ["Die Wohnkosten waren der Hauptgrund für den Umzug.", 2],
            ["Neue Familien haben eine Einrichtung im Ort gerettet.", 1],
            ["Der öffentliche Verkehr ist sehr eingeschränkt.", 2],
            ["Ein neues Verkehrsangebot wird gerade ausprobiert.", 1],
            ["Die digitale Infrastruktur war eine Voraussetzung für den Umzug.", 2],
            ["Ein Projekt war wegen der Kosten umstritten.", 1]] }] },
      { n: 4, title: "Vortrag", instr: "Sie hören einen kurzen Vortrag über das Thema „Lernen im Erwachsenenalter“. Sie hören den Text zweimal. Wählen Sie bei den Aufgaben 23 bis 27 die richtige Lösung a, b oder c.", plays: 2,
        blocks: [{ head: "Vortrag: Lernen im Erwachsenenalter", text: "Meine Damen und Herren, „Was Hänschen nicht lernt, lernt Hans nimmermehr“ – dieses Sprichwort kennen Sie sicher. Die Forschung zeigt heute jedoch, dass es so nicht stimmt. Das Gehirn bleibt bis ins hohe Alter veränderbar. Erwachsene lernen allerdings anders als Kinder. Kinder nehmen neue Informationen oft spielerisch und nebenbei auf. Erwachsene dagegen wollen verstehen, wozu sie etwas lernen. Wenn der Nutzen nicht klar ist, sinkt die Motivation schnell. Ein großer Vorteil von Erwachsenen ist ihr Vorwissen: Neue Inhalte können mit bereits Bekanntem verknüpft werden, und genau das erleichtert das Behalten. Ein Nachteil ist dagegen, dass Erwachsene oft weniger Zeit haben und sich durch Beruf und Familie leicht ablenken lassen. Was folgt daraus für die Praxis? Erstens sollte man lieber regelmäßig kurze Lerneinheiten einplanen als selten sehr lange. Zweitens hilft es, das Gelernte möglichst bald anzuwenden, zum Beispiel indem man es jemandem erklärt. Und drittens: Fehler gehören zum Lernen dazu. Viele Erwachsene haben Angst, sich zu blamieren, und vermeiden deshalb neue Herausforderungen. Gerade das sollte man nicht tun.",
          items: [
            ["Der Redner meint, dass das Sprichwort …", ["wissenschaftlich bestätigt ist.", "nicht zutrifft.", "nur für Kinder gilt."], 1],
            ["Erwachsene lernen besser, wenn …", ["sie den Sinn des Lernens erkennen.", "sie spielerisch lernen.", "sie viel Zeit haben."], 0],
            ["Ein Vorteil von Erwachsenen ist, dass …", ["sie sich besser konzentrieren können.", "sie Neues mit Bekanntem verbinden können.", "sie weniger Fehler machen."], 1],
            ["Der Redner empfiehlt, …", ["selten, aber lange zu lernen.", "häufig in kurzen Einheiten zu lernen.", "nur am Wochenende zu lernen."], 1],
            ["Über Fehler sagt der Redner, dass …", ["man sie unbedingt vermeiden sollte.", "sie zum Lernprozess gehören.", "Erwachsene sie seltener machen."], 1]] }] }] },

    schreiben: { min: 75, aufgaben: [
      { n: 1, min: 50, words: 150, register: "neutral", title: "Forumsbeitrag",
        prompt: "Sie schreiben einen Forumsbeitrag für junge Leute zum Thema „Fleisch essen – noch zeitgemäß?“.",
        points: ["Äußern Sie Ihre Meinung dazu, ob man weniger Fleisch essen sollte.", "Nennen Sie Gründe, warum sich viele Menschen für oder gegen Fleisch entscheiden.", "Nennen Sie andere Möglichkeiten, sich umweltfreundlich zu ernähren.", "Nennen Sie Vorteile einer vegetarischen Ernährung."],
        note: "Wählen Sie drei Punkte aus und schreiben Sie circa 150 Wörter. Denken Sie an eine Einleitung und einen Schluss.",
        check: ["Einleitung und Schluss vorhanden", "drei Inhaltspunkte ausführlich bearbeitet", "Meinung begründet (da, deshalb, zum einen … zum anderen)", "Absätze und Konnektoren", "circa 150 Wörter"] },
      { n: 2, min: 25, words: 100, register: "formell", title: "Nachricht an den Vorgesetzten",
        prompt: "Sie arbeiten in der Marketingabteilung einer Firma. Ihr Vorgesetzter, Herr Krämer, hat Sie gebeten, nächste Woche auf einer Messe in Frankfurt den Stand der Firma zu betreuen. Sie haben aber in dieser Woche schon einen wichtigen Kundentermin.",
        points: ["Entschuldigen Sie sich höflich.", "Erklären Sie, warum Sie nicht können.", "Machen Sie einen Vorschlag, wer stattdessen gehen könnte.", "Bieten Sie Ihre Hilfe bei der Vorbereitung an."],
        note: "Schreiben Sie circa 100 Wörter. Achten Sie auf den Textaufbau (Anrede, Einleitung, Reihenfolge der Inhaltspunkte, Schluss).",
        check: ["formelle Anrede und Gruß", "alle vier Punkte bearbeitet", "höfliche Formen (Konjunktiv II: könnte, würde)", "circa 100 Wörter"] }] },

    sprechen: { min: 15, prep: 15, aufgaben: [
      { n: 1, speak: 240, title: "Vortrag halten", partner: false,
        prompt: "Sie nehmen an einem Seminar teil und halten einen kurzen Vortrag. Wählen Sie ein Thema. Ihre Gesprächspartner hören zu und stellen Ihnen anschließend Fragen.",
        choose: ["Thema 1: Ein Jahr im Ausland nach der Schule – sinnvoll?", "Thema 2: Sollten Supermärkte unverkaufte Lebensmittel verschenken müssen?"],
        points: ["Beschreiben Sie verschiedene Möglichkeiten bzw. Situationen.", "Beschreiben Sie eine Möglichkeit genauer.", "Nennen Sie Vor- und Nachteile und bewerten Sie diese.", "Sagen Sie Ihre Meinung und begründen Sie sie."],
        check: ["klare Gliederung (Zuerst … / Im Folgenden … / Abschließend …)", "alle vier Punkte", "Vor- und Nachteile abgewogen", "circa 4 Minuten frei gesprochen"] },
      { n: 2, speak: 300, title: "Diskussion führen", partner: true,
        prompt: "Sie sind Teilnehmende einer Diskussionsrunde und diskutieren über die Frage: „Sollte der Sportunterricht in der Schule benotet werden?“",
        points: ["Motivation", "Gerechtigkeit (unterschiedliche körperliche Voraussetzungen)", "Gesundheit", "Bedeutung von Sport im Vergleich zu anderen Fächern"],
        check: ["eigene Position begründet", "auf Argumente des Partners reagiert (Da stimme ich zu, aber …)", "nachgefragt und widersprochen", "zu einem Ergebnis gekommen"] }] }
  });
})();
