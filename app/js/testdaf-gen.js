/* Phase 4 – generated academic-exam speaking prompts (tasks 2, 4, 5, 7).
   Original content in the academic exam task format. Topics: Campus, Jordanien, Umwelt, digitales Leben.
   Each prompt = a situation frame × a topic entry. Generated prompts have no model answer. */
(function () {
  "use strict";
  // people the learner talks to: [name, er/sie, ihm/ihr, Freund/Freundin]
  var P = [["Anna", "sie", "ihr", "Ihre Kommilitonin"], ["Jonas", "er", "ihm", "Ihr Kommilitone"], ["Lea", "sie", "ihr", "Ihre Freundin"],
    ["Paul", "er", "ihm", "Ihr Freund"], ["Sophie", "sie", "ihr", "Ihre Mitbewohnerin"], ["Felix", "er", "ihm", "Ihr Mitbewohner"]];

  // Task 2 – Informationen geben: "wie man …" (infinitive clause) + topic
  var t2 = [
    ["Campus", "sich für einen Sprachkurs am Sprachenzentrum anmeldet"],
    ["Campus", "in der Mensa bezahlt und was man dort essen kann"],
    ["Campus", "einen Termin bei der Studienberatung bekommt"],
    ["Campus", "an der Universität einen Studierendenausweis beantragt"],
    ["Jordanien", "in Amman am besten mit öffentlichen Verkehrsmitteln zur Universität kommt"],
    ["Jordanien", "einen Ausflug nach Petra plant"],
    ["Jordanien", "in Amman eine SIM-Karte für das Handy bekommt"],
    ["Jordanien", "auf einem jordanischen Markt einkauft und worauf man beim Handeln achtet"],
    ["Umwelt", "auf dem Campus Müll richtig trennt"],
    ["Umwelt", "im Studentenwohnheim Wasser und Strom spart"],
    ["Umwelt", "in der Stadt ein Fahrrad leiht"],
    ["Digitales Leben", "sich auf der Lernplattform der Universität anmeldet"],
    ["Digitales Leben", "das WLAN der Universität auf dem Laptop einrichtet"],
    ["Digitales Leben", "Hausarbeiten online einreicht"],
    ["Digitales Leben", "eine Online-Sprechstunde bei einer Dozentin vereinbart"]
  ];

  // Task 4 – Stellung nehmen: "Die Universitätsleitung plant, …" + context sentence
  var t4 = [
    ["Campus", "die Anwesenheitspflicht in allen Vorlesungen abzuschaffen", "Stattdessen sollen alle Vorlesungen aufgezeichnet werden."],
    ["Campus", "die Prüfungen am Semesterende durch mehrere kleine Tests während des Semesters zu ersetzen", "Die Tests sollen zusammen die Endnote ergeben."],
    ["Campus", "für alle Studierenden im ersten Semester ein Pflichtpraktikum einzuführen", "Dafür sollen die Semesterferien um zwei Wochen verkürzt werden."],
    ["Campus", "die Mensa abends zu schließen", "Mit dem gesparten Geld sollen mittags günstigere Gerichte angeboten werden."],
    ["Jordanien", "alle Studiengänge ab dem dritten Semester nur noch auf Englisch anzubieten", "So sollen die Absolventinnen und Absolventen bessere Chancen auf dem internationalen Arbeitsmarkt haben."],
    ["Jordanien", "einen kostenlosen Busservice zwischen der Universität und dem Stadtzentrum von Amman einzurichten", "Dafür sollen die Parkgebühren auf dem Campus steigen."],
    ["Umwelt", "auf dem Campus alle Plastikflaschen zu verbieten", "Stattdessen sollen überall Trinkwasserspender aufgestellt werden."],
    ["Umwelt", "auf allen Universitätsgebäuden Solaranlagen zu installieren", "Die Kosten sollen über eine kleine Erhöhung der Semestergebühren finanziert werden."],
    ["Umwelt", "die Klimaanlagen in den Hörsälen nur noch ab 30 Grad einzuschalten", "Auf diese Weise sollen Energie und Kosten gespart werden."],
    ["Digitales Leben", "die Nutzung von Smartphones in Vorlesungen zu verbieten", "Die Dozierenden klagen, dass viele Studierende abgelenkt sind."],
    ["Digitales Leben", "gedruckte Bücher in der Bibliothek weitgehend durch E-Books zu ersetzen", "Die frei werdenden Räume sollen als Lernplätze genutzt werden."],
    ["Digitales Leben", "die Nutzung von KI-Programmen bei Hausarbeiten offiziell zu erlauben", "Die Studierenden sollen aber genau angeben, wofür sie die Programme benutzt haben."],
    ["Digitales Leben", "die Hälfte aller Seminare dauerhaft online anzubieten", "So sollen Studierende Zeit für den Weg zur Universität sparen."]
  ];

  // Task 5 – Rat geben: person can "A" or "B" (infinitive phrases)
  var t5 = [
    ["Campus", "im nächsten Semester in ein Studentenwohnheim ziehen", "weiter bei der Familie wohnen und täglich eine Stunde pendeln"],
    ["Campus", "das Studienfach wechseln, weil das jetzige Fach wenig Spaß macht,", "das Studium wie geplant beenden und danach etwas Neues anfangen"],
    ["Campus", "neben dem Studium zwanzig Stunden pro Woche in einem Café arbeiten", "einen Studienkredit aufnehmen und sich ganz auf das Studium konzentrieren"],
    ["Jordanien", "nach dem Studium in Amman bleiben und dort eine Stelle suchen", "für einige Jahre in die Golfregion gehen, wo die Gehälter höher sind"],
    ["Jordanien", "das Praktikum bei einem großen Unternehmen in Amman machen", "das Praktikum bei einer kleinen Firma in Deutschland machen"],
    ["Umwelt", "für den Weg zur Universität ein gebrauchtes Auto kaufen", "weiter mit Bus und Fahrrad fahren"],
    ["Umwelt", "die Abschlussarbeit über erneuerbare Energien schreiben, obwohl das Thema sehr schwierig ist,", "ein einfacheres Thema wählen und schneller fertig werden"],
    ["Digitales Leben", "einen teuren neuen Laptop für das Studium kaufen", "ein gebrauchtes Gerät kaufen und das gesparte Geld für einen Sprachkurs ausgeben"],
    ["Digitales Leben", "den Deutschkurs online belegen", "einen Präsenzkurs an einer Sprachschule besuchen, der deutlich mehr kostet"],
    ["Digitales Leben", "alle sozialen Netzwerke während der Prüfungszeit löschen", "die Apps behalten und die Nutzungszeit nur begrenzen"],
    ["Campus", "ein Auslandssemester in Deutschland machen", "das Geld sparen und dafür später einen Master im Ausland beginnen"],
    ["Jordanien", "ein eigenes kleines Start-up gründen", "eine sichere Stelle bei einer Behörde annehmen"]
  ];

  // Task 7 – Eigene Entscheidung begründen: a dilemma situation (Sie-form)
  var t7 = [
    ["Campus", "Ihnen wird angeboten, als Tutorin oder Tutor für Erstsemester zu arbeiten. Das bringt etwas Geld und Erfahrung, kostet aber acht Stunden pro Woche. Gleichzeitig schreiben Sie in diesem Semester Ihre Abschlussarbeit."],
    ["Campus", "Eine Gruppe von Kommilitonen möchte für die Prüfung zusammen lernen und fragt Sie, ob Sie mitmachen. Sie lernen eigentlich lieber allein, haben aber bei einem Thema große Schwierigkeiten."],
    ["Campus", "Sie können an einer Konferenz in Berlin teilnehmen und dort ein kurzes Referat halten. Die Konferenz findet aber genau in der Woche vor Ihrer wichtigsten Prüfung statt."],
    ["Jordanien", "Eine Firma in Aqaba bietet Ihnen nach dem Studium eine gut bezahlte Stelle an. Ihre Familie wohnt aber in Irbid und möchte, dass Sie in der Nähe bleiben."],
    ["Jordanien", "Sie können im Sommer entweder einen Intensivsprachkurs in Deutschland besuchen oder ein bezahltes Praktikum bei einem jordanischen Ingenieurbüro machen."],
    ["Umwelt", "Ihre Universität sucht Freiwillige für ein Projekt, das Bäume auf dem Campus pflanzt und bewässert. Das Projekt läuft jeden Samstag – dem einzigen Tag, an dem Sie zurzeit Geld verdienen."],
    ["Umwelt", "Für eine Exkursion zu einem Solarkraftwerk können Sie entweder einen günstigen Flug nehmen oder mit dem Bus fahren, was einen ganzen Tag länger dauert."],
    ["Digitales Leben", "Ein Start-up bietet Ihnen an, als Werkstudent oder Werkstudentin eine App zu entwickeln. Die Arbeit ist komplett online und flexibel, wird aber nur gering bezahlt."],
    ["Digitales Leben", "Sie haben die Wahl, Ihre Abschlussarbeit über ein theoretisches Thema mit viel Literatur oder über ein praktisches Software-Projekt zu schreiben, für das Sie erst eine neue Programmiersprache lernen müssen."],
    ["Digitales Leben", "Ein Professor bittet Sie, seine Vorlesungen aufzunehmen und online zu stellen. Dafür bekommen Sie eine kleine Bezahlung, müssen aber bei jeder Vorlesung anwesend sein – auch bei denen, die Sie selbst nicht besuchen müssten."],
    ["Campus", "Sie werden gefragt, ob Sie für die Studierendenvertretung kandidieren möchten. Das Amt ist interessant und gut für den Lebenslauf, nimmt aber viel Zeit in Anspruch."],
    ["Jordanien", "Ein deutscher Austauschstudent möchte eine Woche bei Ihrer Familie wohnen, um das Leben in Jordanien kennenzulernen. In dieser Woche haben Sie allerdings zwei Klausuren."]
  ];

  function build(n, i, pi) {
    var p = P[pi % P.length];
    if (n === 2) { var a = t2[i]; return { topic: a[0],
      situation: p[3] + " " + p[0] + " ist neu an Ihrer Universität und fragt Sie, wie man " + a[1] + ".",
      prompt: "Erklären Sie " + p[0] + " Schritt für Schritt, wie das funktioniert und worauf " + p[1] + " achten muss." }; }
    if (n === 4) { var b = t4[i]; return { topic: b[0],
      situation: "Die Universitätsleitung plant, " + b[1] + ". " + b[2] + " In einer Sitzung der Studierendenvertretung werden Sie nach Ihrer Meinung gefragt.",
      prompt: "Nehmen Sie Stellung zu diesem Plan. Wägen Sie Vor- und Nachteile ab und begründen Sie Ihre Meinung." }; }
    if (n === 5) { var c = t5[i]; var fr = p[1] === "er" ? "Ihr Freund" : "Ihre Freundin"; return { topic: c[0],
      situation: fr + " " + p[0] + " kann sich nicht entscheiden: " + (p[1] === "er" ? "Er" : "Sie") + " könnte " + c[1] + " oder " + c[2] + ".",
      prompt: "Wägen Sie die Vor- und Nachteile beider Möglichkeiten ab und sagen Sie " + p[0] + ", was Sie an " + (p[1] === "er" ? "seiner" : "ihrer") + " Stelle tun würden." }; }
    if (n === 7) { var d = t7[i]; return { topic: d[0], situation: d[1],
      prompt: "Was würden Sie in dieser Situation tun? Begründen Sie Ihre Entscheidung." }; }
    return null;
  }
  var LISTS = { 2: t2, 4: t4, 5: t5, 7: t7 };
  window.LT_TDGEN = {
    tasks: [2, 4, 5, 7],
    // raw wording lists, exposed so the native-speaker review sheets cover them (tools/review.cjs)
    lists: { people: P, t2: t2, t4: t4, t5: t5, t7: t7 },
    count: function (n) { return (LISTS[n] || []).length; },
    // all candidate prompts for a task: { key, topic, situation, prompt }
    all: function (n) { return (LISTS[n] || []).map(function (_, i) { var x = build(n, i, i * 5 + n); x.key = "td:ma:" + n + ":" + i; return x; }); }
  };
})();
