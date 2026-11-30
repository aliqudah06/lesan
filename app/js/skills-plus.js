/* Lesan – more listening and writing practice for A1–B1 (original content).
   Load AFTER content-plus.js and BEFORE app.js. Adds to LT_CONTENT in place:
   - 8 listening tracks per level (A1, A2, B1): a short spoken text, 2–3 comprehension questions, a gap word and a dictation.
     Ids start with "hx_"; the Arabic question stems go into LT_EXTRA.arStems ("<track id>_<n>").
   - Writing items per level: word-order items, fix-the-mistake items and short writing tasks (the app groups them into sets of 3 + 2 + 1).
   Topics follow the usual themes of A1–B1 courses (introducing yourself, housing, shopping, health, work, study, media, environment);
   every text, question and sentence is written for Lesan. Idempotent. */
(function () {
  "use strict";
  const C = window.LT_CONTENT, X = window.LT_EXTRA;
  if (!C || !X) return;
  X.arStems = X.arStems || {};
  const addById = (arr, item) => { if (!arr.some((x) => x && x.id === item.id)) arr.push(item); };
  const same = (a, b) => a.some((x) => x && x.title === b.title);

  /* ================================================================ LISTENING */
  let n = 0;
  /* T(level, number, title, topic, lexile, transcript, dictation, [before, gap word, after], [3 wrong gap words], questions)
     question = [German stem, English stem, Arabic stem, [right answer, wrong, wrong, wrong], explanation]
     The right answer is moved to a fixed but changing position (the data is easier to write with it first). */
  const T = (lv, no, title, topic, lex, transcript, dictation, cloze, wrong, qs) => {
    const id = `hx_${lv.toLowerCase()}_${no}`;
    const questions = qs.map(([stem, stemEn, stemAr, opts, explanation], i) => {
      const o = opts.slice(), right = o.shift(), pos = (n + i * 2 + 1) % 4; n++;
      o.splice(pos, 0, right);
      X.arStems[`${id}_${i}`] = stemAr;
      return { stem, stemEn, options: o, correct: pos, explanation };
    });
    const list = (C.listening[lv] = C.listening[lv] || []);
    addById(list, { id, title, category: `${topic} (${lv} • ${lex}L)`, transcript, dictationSentence: dictation,
      clozeBefore: cloze[0], clozeTarget: cloze[1], clozeAfter: cloze[2], clozeOptions: [cloze[1], ...wrong], questions });
  };

  /* ---------------------------------------------------------------- A1 */
  T("A1", 1, "Meine Telefonnummer", "Kennenlernen", 330,
    "Hallo, hier ist Tim. Meine Telefonnummer ist null eins sieben sechs, vier fünf drei, zwei neun acht. Ich bin zwanzig Jahre alt und wohne in der Bahnhofstraße zwölf. Ruf mich bitte heute Abend an.",
    "Ruf mich bitte heute Abend an.", ["Ich bin ", "zwanzig", " Jahre alt und wohne in der Bahnhofstraße zwölf."], ["dreißig", "vierzig", "zehn"],
    [["Wie alt ist Tim?", "How old is Tim?", "كم عمر تيم؟", ["Zwanzig Jahre.", "Zwölf Jahre.", "Dreißig Jahre.", "Vierzig Jahre."], "Tim sagt: „Ich bin zwanzig Jahre alt.“"],
     ["Wann soll man Tim anrufen?", "When should you call Tim?", "متى يجب الاتصال بتيم؟", ["Heute Abend.", "Morgen früh.", "Am Wochenende.", "Am Montag."], "Tim sagt: „Ruf mich bitte heute Abend an.“"]]);

  T("A1", 2, "Eine Wohnung suchen", "Wohnen", 340,
    "Ich suche eine Wohnung. Die Wohnung hat zwei Zimmer, eine Küche und ein Bad. Sie liegt im dritten Stock. Die Miete ist vierhundertfünfzig Euro im Monat. Die Wohnung hat leider keinen Balkon, aber ein großes Fenster im Wohnzimmer.",
    "Die Wohnung hat zwei Zimmer, eine Küche und ein Bad.", ["Die Wohnung hat leider keinen ", "Balkon", ", aber ein großes Fenster im Wohnzimmer."], ["Garten", "Keller", "Aufzug"],
    [["Wie viele Zimmer hat die Wohnung?", "How many rooms does the flat have?", "كم غرفة في الشقة؟", ["Zwei Zimmer.", "Drei Zimmer.", "Vier Zimmer.", "Ein Zimmer."], "„Die Wohnung hat zwei Zimmer, eine Küche und ein Bad.“"],
     ["Wie viel kostet die Miete?", "How much is the rent?", "كم يبلغ الإيجار؟", ["450 Euro im Monat.", "540 Euro im Monat.", "415 Euro im Monat.", "350 Euro im Monat."], "Die Miete ist „vierhundertfünfzig Euro im Monat“."]]);

  T("A1", 3, "Das ist meine Familie", "Familie", 340,
    "Das ist meine Familie. Mein Vater heißt Karim, er ist Lehrer. Meine Mutter arbeitet im Krankenhaus, sie ist Ärztin. Ich habe einen Bruder und zwei Schwestern. Mein Bruder ist fünf Jahre alt.",
    "Meine Mutter arbeitet im Krankenhaus, sie ist Ärztin.", ["Mein Vater heißt Karim, er ist ", "Lehrer", "."], ["Arzt", "Koch", "Fahrer"],
    [["Was ist die Mutter von Beruf?", "What is the mother's job?", "ما مهنة الأم؟", ["Sie ist Ärztin.", "Sie ist Lehrerin.", "Sie ist Köchin.", "Sie ist Verkäuferin."], "„Meine Mutter arbeitet im Krankenhaus, sie ist Ärztin.“"],
     ["Wie viele Geschwister hat die Person?", "How many brothers and sisters does the speaker have?", "كم عدد إخوة المتحدث وأخواته؟", ["Drei.", "Zwei.", "Fünf.", "Eins."], "Ein Bruder und zwei Schwestern sind zusammen drei Geschwister."]]);

  T("A1", 4, "Der Deutschkurs", "Kurs & Zeit", 350,
    "Unser Deutschkurs ist von Montag bis Donnerstag. Der Unterricht beginnt um neun Uhr und endet um zwölf Uhr dreißig. Am Freitag haben wir keinen Kurs. Dann gehe ich schwimmen.",
    "Am Freitag haben wir keinen Kurs.", ["Der Unterricht beginnt um ", "neun", " Uhr und endet um zwölf Uhr dreißig."], ["acht", "zehn", "elf"],
    [["An welchen Tagen ist der Kurs?", "On which days is the course?", "في أي أيام تُعقد الدورة؟", ["Von Montag bis Donnerstag.", "Von Montag bis Freitag.", "Nur am Wochenende.", "Jeden Tag."], "„Unser Deutschkurs ist von Montag bis Donnerstag.“"],
     ["Was macht die Person am Freitag?", "What does the person do on Friday?", "ماذا يفعل المتحدث يوم الجمعة؟", ["Sie geht schwimmen.", "Sie lernt Deutsch.", "Sie arbeitet.", "Sie kocht."], "Am Freitag gibt es keinen Kurs. „Dann gehe ich schwimmen.“"]]);

  T("A1", 5, "Auf dem Markt", "Einkaufen", 350,
    "Auf dem Markt kostet ein Kilo Äpfel zwei Euro zwanzig. Die Birnen sind teurer, sie kosten drei Euro. Ein Salat kostet zwei Euro fünfzig. Ich nehme ein Kilo Äpfel und einen Salat. Das macht vier Euro siebzig, bitte.",
    "Ich nehme ein Kilo Äpfel und einen Salat.", ["Die Birnen sind ", "teurer", ", sie kosten drei Euro."], ["billiger", "größer", "älter"],
    [["Was kostet ein Kilo Äpfel?", "What does a kilo of apples cost?", "كم يبلغ سعر كيلو التفاح؟", ["2,20 Euro.", "3,00 Euro.", "2,50 Euro.", "4,70 Euro."], "„Ein Kilo Äpfel kostet zwei Euro zwanzig.“"],
     ["Wie viel muss die Kundin bezahlen?", "How much does the customer have to pay?", "كم يجب على الزبونة أن تدفع؟", ["4,70 Euro.", "5,20 Euro.", "2,50 Euro.", "3,00 Euro."], "Äpfel (2,20 €) plus Salat (2,50 €) sind 4,70 €."]]);

  T("A1", 6, "Eine Jacke kaufen", "Kleidung", 350,
    "Ich suche eine Jacke für den Winter. Haben Sie diese Jacke auch in Größe M? Ja, in Schwarz und in Blau. Die schwarze Jacke gefällt mir besser. Kann ich sie anprobieren? Natürlich, die Kabine ist da hinten.",
    "Die schwarze Jacke gefällt mir besser.", ["Ich suche eine Jacke für den ", "Winter", "."], ["Sommer", "Urlaub", "Sport"],
    [["Welche Größe sucht der Kunde?", "Which size is the customer looking for?", "أي مقاس يبحث عنه الزبون؟", ["Größe M.", "Größe L.", "Größe S.", "Größe XL."], "Er fragt nach der Jacke „in Größe M“."],
     ["Welche Farbe gefällt dem Kunden?", "Which colour does the customer like?", "أي لون يعجب الزبون؟", ["Schwarz.", "Blau.", "Grau.", "Rot."], "„Die schwarze Jacke gefällt mir besser.“"]]);

  T("A1", 7, "Das Wetter heute", "Wetter", 350,
    "Das Wetter heute: Im Norden regnet es den ganzen Tag, es sind nur zehn Grad. Im Süden scheint die Sonne, und es wird fünfzehn Grad warm. Am Abend kommt Wind. Morgen wird es überall kälter.",
    "Am Abend kommt Wind.", ["Im Norden ", "regnet", " es den ganzen Tag, es sind nur zehn Grad."], ["schneit", "scheint", "friert"],
    [["Wie ist das Wetter im Norden?", "What is the weather like in the north?", "كيف الطقس في الشمال؟", ["Es regnet und ist zehn Grad kalt.", "Die Sonne scheint.", "Es schneit.", "Es ist fünfzehn Grad warm."], "Im Norden „regnet es den ganzen Tag“, es sind „nur zehn Grad“."],
     ["Wie wird das Wetter morgen?", "What will the weather be like tomorrow?", "كيف سيكون الطقس غدًا؟", ["Überall kälter.", "Überall wärmer.", "Nur im Süden kälter.", "Es bleibt gleich."], "„Morgen wird es überall kälter.“"]]);

  T("A1", 8, "Wir gehen ins Kino", "Freizeit", 350,
    "Hallo Mia, hast du am Samstag Zeit? Wir gehen um acht Uhr ins Kino. Der Film beginnt um halb neun. Treffen wir uns vor dem Kino? Ja, gern! Ich bringe auch meine Freundin mit.",
    "Wir gehen um acht Uhr ins Kino.", ["Der Film beginnt um ", "halb", " neun."], ["Viertel", "kurz", "fast"],
    [["Wo treffen sich die beiden?", "Where do the two of them meet?", "أين يلتقي الاثنان؟", ["Vor dem Kino.", "Zu Hause.", "Im Café.", "Am Bahnhof."], "„Treffen wir uns vor dem Kino? Ja, gern!“"],
     ["Wer kommt noch mit?", "Who else is coming?", "من سيأتي أيضًا؟", ["Die Freundin von Mia.", "Der Bruder von Mia.", "Niemand.", "Der Lehrer."], "Mia sagt: „Ich bringe auch meine Freundin mit.“"]]);

  /* ---------------------------------------------------------------- A2 */
  T("A2", 1, "Wie komme ich zum Rathaus?", "Orientierung in der Stadt", 600,
    "Entschuldigung, wie komme ich zum Rathaus? Gehen Sie hier geradeaus bis zur Ampel und dann links. Danach gehen Sie an der Bibliothek vorbei, und das Rathaus ist auf der rechten Seite, gegenüber dem Park. Zu Fuß brauchen Sie ungefähr zehn Minuten. Wenn Sie nicht laufen möchten, nehmen Sie die Straßenbahn Linie drei.",
    "Gehen Sie hier geradeaus bis zur Ampel und dann links.", ["Danach gehen Sie an der Bibliothek vorbei, und das Rathaus ist auf der rechten Seite, gegenüber dem ", "Park", "."], ["Bahnhof", "Museum", "Markt"],
    [["Was muss man an der Ampel tun?", "What do you have to do at the traffic light?", "ماذا يجب أن يفعل المرء عند إشارة المرور؟", ["Nach links gehen.", "Nach rechts gehen.", "Geradeaus weitergehen.", "Die Straßenbahn nehmen."], "„Gehen Sie … bis zur Ampel und dann links.“"],
     ["Wie lange dauert der Weg zu Fuß?", "How long does the walk take?", "كم يستغرق المشي إلى هناك؟", ["Ungefähr zehn Minuten.", "Ungefähr eine Stunde.", "Etwa drei Minuten.", "Etwa zwanzig Minuten."], "„Zu Fuß brauchen Sie ungefähr zehn Minuten.“"],
     ["Was kann man nehmen, wenn man nicht laufen möchte?", "What can you take if you don't want to walk?", "ماذا يمكن أن يستقل المرء إن لم يرغب في المشي؟", ["Die Straßenbahn Linie drei.", "Den Bus Linie zehn.", "Ein Taxi.", "Die U-Bahn."], "„Nehmen Sie die Straßenbahn Linie drei.“"]]);

  T("A2", 2, "Ein Hotelzimmer reservieren", "Reisen", 610,
    "Guten Tag, ich möchte ein Doppelzimmer vom zwölften bis zum fünfzehnten Mai reservieren. Mit Frühstück oder ohne? Mit Frühstück bitte. Dann kostet das Zimmer neunzig Euro pro Nacht. Gibt es einen Parkplatz? Ja, aber der kostet zehn Euro extra. Wir kommen am Abend gegen zwanzig Uhr an. Wie ist Ihr Name?",
    "Dann kostet das Zimmer neunzig Euro pro Nacht.", ["Gibt es einen Parkplatz? Ja, aber der kostet zehn Euro ", "extra", "."], ["weniger", "billiger", "gratis"],
    [["Wie viele Nächte bleibt der Gast?", "How many nights does the guest stay?", "كم ليلة سيبقى الضيف؟", ["Drei Nächte.", "Vier Nächte.", "Zwei Nächte.", "Eine Woche."], "Vom zwölften bis zum fünfzehnten Mai sind es drei Nächte."],
     ["Was kostet das Zimmer pro Nacht?", "What does the room cost per night?", "كم تبلغ تكلفة الغرفة في الليلة؟", ["90 Euro.", "100 Euro.", "19 Euro.", "10 Euro."], "„Dann kostet das Zimmer neunzig Euro pro Nacht.“"],
     ["Was gilt für den Parkplatz?", "What applies to the parking space?", "ماذا ينطبق على موقف السيارات؟", ["Er kostet zehn Euro extra.", "Er ist im Preis enthalten.", "Er ist leider nicht möglich.", "Er kostet neunzig Euro."], "„Ja, aber der kostet zehn Euro extra.“"]]);

  T("A2", 3, "In der Apotheke", "Gesundheit", 620,
    "Guten Tag, ich habe seit drei Tagen Husten und Halsschmerzen. Haben Sie etwas dagegen? Ja, nehmen Sie diese Tabletten, dreimal täglich nach dem Essen. Sie sollen außerdem viel Tee trinken und im Bett bleiben. Wenn es in drei Tagen nicht besser ist, gehen Sie bitte zum Arzt.",
    "Sie sollen außerdem viel Tee trinken und im Bett bleiben.", ["Ja, nehmen Sie diese Tabletten, dreimal täglich nach dem ", "Essen", "."], ["Schlafen", "Sport", "Frühstück"],
    [["Welche Beschwerden hat der Kunde?", "What symptoms does the customer have?", "ما الأعراض التي يعاني منها الزبون؟", ["Husten und Halsschmerzen.", "Kopfschmerzen und Fieber.", "Rückenschmerzen.", "Zahnschmerzen."], "„Ich habe seit drei Tagen Husten und Halsschmerzen.“"],
     ["Wie soll er die Tabletten nehmen?", "How should he take the tablets?", "كيف يجب أن يتناول الأقراص؟", ["Dreimal täglich nach dem Essen.", "Einmal täglich vor dem Essen.", "Nur abends.", "Jede Stunde."], "„… dreimal täglich nach dem Essen.“"],
     ["Wann soll er zum Arzt gehen?", "When should he see a doctor?", "متى يجب أن يذهب إلى الطبيب؟", ["Wenn es in drei Tagen nicht besser ist.", "Sofort.", "Nur am Wochenende.", "Wenn die Tabletten leer sind."], "„Wenn es in drei Tagen nicht besser ist, gehen Sie bitte zum Arzt.“"]]);

  T("A2", 4, "Der neue Handyvertrag", "Medien", 620,
    "Ich habe meinen Handyvertrag gekündigt, weil er zu teuer war. Jetzt zahle ich nur noch fünfzehn Euro im Monat und habe zehn Gigabyte Internet. Das reicht mir, weil ich zu Hause WLAN habe. Ich telefoniere nicht viel, aber ich schreibe oft Nachrichten. Mein Bruder braucht mehr, denn er schaut jeden Tag Videos.",
    "Mein Bruder braucht mehr, denn er schaut jeden Tag Videos.", ["Das reicht mir, weil ich zu Hause ", "WLAN", " habe."], ["Fernsehen", "Radio", "Strom"],
    [["Warum hat der Sprecher den alten Vertrag gekündigt?", "Why did the speaker cancel the old contract?", "لماذا ألغى المتحدث العقد القديم؟", ["Er war zu teuer.", "Das Internet war zu langsam.", "Der Service war schlecht.", "Er brauchte kein Handy."], "„… weil er zu teuer war.“"],
     ["Was zahlt er jetzt im Monat?", "What does he pay per month now?", "كم يدفع الآن شهريًّا؟", ["15 Euro.", "50 Euro.", "10 Euro.", "5 Euro."], "„Jetzt zahle ich nur noch fünfzehn Euro im Monat.“"],
     ["Warum braucht sein Bruder mehr Internet?", "Why does his brother need more data?", "لماذا يحتاج أخوه إلى إنترنت أكثر؟", ["Er schaut jeden Tag Videos.", "Er spielt den ganzen Tag.", "Er arbeitet von zu Hause.", "Er hat kein WLAN."], "„… denn er schaut jeden Tag Videos.“"]]);

  T("A2", 5, "Eine Einladung zum Geburtstag", "Feste", 620,
    "Hallo Lena, ich möchte dich zu meinem Geburtstag einladen. Die Party ist am Samstag, dem achten Juni, um sieben Uhr bei mir zu Hause. Bitte bring etwas zu trinken mit, das Essen mache ich selbst. Es kommen auch einige Kollegen aus dem Deutschkurs. Sag mir bitte bis Mittwoch, ob du kommen kannst.",
    "Bitte bring etwas zu trinken mit, das Essen mache ich selbst.", ["Die Party ist am Samstag, dem achten ", "Juni", ", um sieben Uhr bei mir zu Hause."], ["Mai", "Juli", "März"],
    [["Wann ist die Party?", "When is the party?", "متى الحفلة؟", ["Am Samstag um sieben Uhr.", "Am Sonntag um sieben Uhr.", "Am Samstag um acht Uhr.", "Am Mittwoch um sieben Uhr."], "„Die Party ist am Samstag, dem achten Juni, um sieben Uhr.“"],
     ["Was soll Lena mitbringen?", "What should Lena bring?", "ماذا يجب أن تحضر لينا؟", ["Etwas zu trinken.", "Das Essen.", "Ein Geschenk für alle.", "Nichts."], "„Bitte bring etwas zu trinken mit, das Essen mache ich selbst.“"],
     ["Bis wann soll Lena antworten?", "By when should Lena reply?", "حتى متى يجب أن تردّ لينا؟", ["Bis Mittwoch.", "Bis Samstag.", "Bis Montag.", "Bis zum achten Juni."], "„Sag mir bitte bis Mittwoch, ob du kommen kannst.“"]]);

  T("A2", 6, "Ein Zimmer in der WG", "Wohnen", 630,
    "Das Zimmer ist ungefähr vierzehn Quadratmeter groß und hat ein Fenster zum Garten. Die Miete beträgt dreihundertzwanzig Euro warm. Wir sind zu dritt in der Wohngemeinschaft, und wir teilen uns Küche und Bad. Wichtig ist uns, dass alle sauber sind und nach zweiundzwanzig Uhr leise sind. Wann könntest du einziehen?",
    "Wir sind zu dritt in der Wohngemeinschaft, und wir teilen uns Küche und Bad.", ["Das Zimmer ist ungefähr vierzehn Quadratmeter groß und hat ein Fenster zum ", "Garten", "."], ["Balkon", "Hof", "Park"],
    [["Wie hoch ist die Miete?", "How high is the rent?", "كم يبلغ الإيجار؟", ["320 Euro warm.", "230 Euro kalt.", "420 Euro warm.", "140 Euro warm."], "„Die Miete beträgt dreihundertzwanzig Euro warm.“"],
     ["Wie viele Personen wohnen in der WG?", "How many people live in the shared flat?", "كم شخصًا يسكن في السكن المشترك؟", ["Drei.", "Zwei.", "Vier.", "Fünf."], "„Wir sind zu dritt in der Wohngemeinschaft.“"],
     ["Welche Regel ist den Bewohnern wichtig?", "Which rule matters to the residents?", "ما القاعدة المهمة للمقيمين؟", ["Nach 22 Uhr sind alle leise.", "Es gibt keine Gäste.", "Man darf nicht kochen.", "Man muss früh aufstehen."], "„… alle sauber sind und nach zweiundzwanzig Uhr leise sind.“"]]);

  T("A2", 7, "Einladung zum Vorstellungsgespräch", "Arbeit", 630,
    "Guten Tag, hier ist Firma Brandt. Sie haben sich bei uns als Verkäufer beworben. Wir möchten Sie gern am Dienstag um zehn Uhr zu einem Gespräch einladen. Bitte bringen Sie Ihren Lebenslauf und Ihre Zeugnisse mit. Das Gespräch dauert etwa eine halbe Stunde. Bitte rufen Sie zurück, wenn der Termin nicht passt.",
    "Bitte bringen Sie Ihren Lebenslauf und Ihre Zeugnisse mit.", ["Sie haben sich bei uns als ", "Verkäufer", " beworben."], ["Fahrer", "Koch", "Lehrer"],
    [["Als was hat sich der Mann beworben?", "What did the man apply for?", "على أي وظيفة تقدّم الرجل؟", ["Als Verkäufer.", "Als Fahrer.", "Als Koch.", "Als Lehrer."], "„Sie haben sich bei uns als Verkäufer beworben.“"],
     ["Wann ist das Gespräch?", "When is the interview?", "متى المقابلة؟", ["Am Dienstag um zehn Uhr.", "Am Montag um zehn Uhr.", "Am Dienstag um neun Uhr.", "Am Freitag um zehn Uhr."], "„… am Dienstag um zehn Uhr zu einem Gespräch einladen.“"],
     ["Was soll er mitbringen?", "What should he bring?", "ماذا يجب أن يحضر؟", ["Lebenslauf und Zeugnisse.", "Nur den Pass.", "Ein Foto.", "Nichts."], "„Bitte bringen Sie Ihren Lebenslauf und Ihre Zeugnisse mit.“"]]);

  T("A2", 8, "Müll trennen", "Umwelt", 640,
    "In Deutschland trennt man den Müll. Papier kommt in die blaue Tonne, Plastik in den gelben Sack und Essensreste in die braune Tonne. Glasflaschen bringt man zum Container an der Straße, aber nicht nach zwanzig Uhr, weil das zu laut ist. Das ist für Neuankömmlinge am Anfang nicht einfach.",
    "In Deutschland trennt man den Müll.", ["Papier kommt in die ", "blaue", " Tonne, Plastik in den gelben Sack und Essensreste in die braune Tonne."], ["grüne", "rote", "graue"],
    [["Wohin kommt der Plastikmüll?", "Where does plastic waste go?", "أين يُرمى النفايات البلاستيكية؟", ["In den gelben Sack.", "In die blaue Tonne.", "In die braune Tonne.", "In den Container an der Straße."], "„… Plastik in den gelben Sack …“"],
     ["Warum bringt man Glas nicht nach zwanzig Uhr weg?", "Why do you not take glass away after 8 pm?", "لماذا لا يُحمل الزجاج بعد الثامنة مساءً؟", ["Weil es zu laut ist.", "Weil der Container zu ist.", "Weil es dunkel ist.", "Weil es verboten ist, zu Fuß zu gehen."], "„… aber nicht nach zwanzig Uhr, weil das zu laut ist.“"]]);

  /* ---------------------------------------------------------------- B1 */
  T("B1", 1, "Beratung: Auslandssemester", "Studium", 800,
    "Guten Tag, Sie wollten sich zu einem Auslandssemester beraten lassen? Gern. Zuerst sollten Sie sich ein Jahr im Voraus bewerben, denn die Plätze an unseren Partneruniversitäten sind begrenzt. Sie brauchen einen Notendurchschnitt von mindestens zwei Komma fünf und einen Sprachnachweis auf dem Niveau B2. Ob Ihre Kurse später anerkannt werden, klären Sie am besten vorher mit Ihrem Studiengang. Falls Sie Fragen zum Stipendium haben, bekommen Sie bei uns ein Informationsblatt.",
    "Falls Sie Fragen zum Stipendium haben, bekommen Sie bei uns ein Informationsblatt.", ["Sie brauchen einen Notendurchschnitt von mindestens zwei Komma fünf und einen ", "Sprachnachweis", " auf dem Niveau B2."], ["Lebenslauf", "Mietvertrag", "Studentenausweis"],
    [["Wann sollte man sich bewerben?", "When should you apply?", "متى يجب التقدّم بالطلب؟", ["Ein Jahr im Voraus.", "Kurz vor dem Semester.", "Im letzten Studienjahr.", "Erst nach der Prüfung."], "„… sich ein Jahr im Voraus bewerben, denn die Plätze … sind begrenzt.“"],
     ["Welche Voraussetzungen werden genannt?", "Which requirements are mentioned?", "ما الشروط المذكورة؟", ["Ein Notendurchschnitt von mindestens 2,5 und B2-Deutsch.", "Ein Notendurchschnitt von 1,0 und C1-Deutsch.", "Nur ein Empfehlungsschreiben.", "Ein eigenes Auto."], "„… Notendurchschnitt von mindestens zwei Komma fünf und einen Sprachnachweis auf dem Niveau B2.“"],
     ["Was sollte man vorher mit dem Studiengang klären?", "What should you clarify with your degree programme beforehand?", "ما الذي يجب توضيحه مسبقًا مع القسم الدراسي؟", ["Ob die Kurse später anerkannt werden.", "Wie hoch die Miete ist.", "Wann der Flug geht.", "Wer die Prüfung stellt."], "„Ob Ihre Kurse später anerkannt werden, klären Sie am besten vorher …“"]]);

  T("B1", 2, "Radiobeitrag: Ehrenamt", "Gesellschaft", 810,
    "Jeder dritte Erwachsene in Deutschland engagiert sich ehrenamtlich, zum Beispiel im Sportverein, bei der Feuerwehr oder in der Flüchtlingshilfe. Das ist eine Menge Arbeit, die kein Geld kostet. Ohne diese Helfer gäbe es viele Angebote in den Städten nicht. Doch viele Vereine klagen, dass junge Leute nur noch kurz mitmachen wollen, zum Beispiel für ein einzelnes Projekt. Deshalb bieten manche Organisationen jetzt flexible Aufgaben an, die man in wenigen Stunden erledigen kann.",
    "Das ist eine Menge Arbeit, die kein Geld kostet.", ["Doch viele Vereine klagen, dass junge Leute nur noch ", "kurz", " mitmachen wollen, zum Beispiel für ein einzelnes Projekt."], ["lange", "gern", "oft"],
    [["Wie viele Erwachsene engagieren sich ehrenamtlich?", "How many adults do voluntary work?", "كم من البالغين يتطوّعون؟", ["Etwa ein Drittel.", "Etwa die Hälfte.", "Etwa jeder Zehnte.", "Fast alle."], "„Jeder dritte Erwachsene in Deutschland engagiert sich ehrenamtlich.“"],
     ["Worüber klagen viele Vereine?", "What do many clubs complain about?", "ممّ تشتكي كثير من الجمعيات؟", ["Junge Leute wollen nur kurz mitmachen.", "Es gibt zu wenig Geld vom Staat.", "Es gibt zu viele Mitglieder.", "Die Arbeit ist zu leicht."], "„… dass junge Leute nur noch kurz mitmachen wollen.“"],
     ["Wie reagieren manche Organisationen?", "How do some organisations react?", "كيف تتفاعل بعض المنظمات؟", ["Sie bieten flexible Aufgaben an.", "Sie zahlen mehr Geld.", "Sie schließen ihre Vereine.", "Sie suchen nur ältere Leute."], "„… bieten manche Organisationen jetzt flexible Aufgaben an …“"]]);

  T("B1", 3, "Eine Reklamation im Geschäft", "Alltag & Verbraucher", 810,
    "Guten Tag, ich habe vor zehn Tagen bei Ihnen ein Smartphone gekauft, und der Akku hält nur noch drei Stunden. Ich möchte das Gerät reklamieren. Das Problem hat vor drei Tagen angefangen, vorher war alles in Ordnung. Haben Sie den Kassenbon dabei? Ja, hier. Dann haben Sie noch Garantie. Wir können das Gerät einschicken, das dauert etwa zwei Wochen, oder Sie bekommen sofort ein neues, wenn wir eins auf Lager haben. Ich möchte lieber ein neues Handy.",
    "Ich möchte das Gerät reklamieren.", ["Haben Sie den ", "Kassenbon", " dabei?"], ["Ausweis", "Vertrag", "Prospekt"],
    [["Was ist das Problem mit dem Smartphone?", "What is the problem with the smartphone?", "ما المشكلة في الهاتف؟", ["Der Akku hält nur noch drei Stunden.", "Der Bildschirm ist kaputt.", "Es lässt sich nicht einschalten.", "Es ist zu groß."], "„… der Akku hält nur noch drei Stunden.“"],
     ["Was braucht der Kunde für die Garantie?", "What does the customer need for the guarantee?", "ماذا يحتاج الزبون للضمان؟", ["Den Kassenbon.", "Den Personalausweis.", "Die Verpackung.", "Ein Foto."], "Die Verkäuferin fragt: „Haben Sie den Kassenbon dabei?“"],
     ["Was möchte der Kunde?", "What does the customer want?", "ماذا يريد الزبون؟", ["Ein neues Handy sofort.", "Sein Geld zurück.", "Das Gerät einschicken.", "Einen Gutschein."], "„Ich möchte lieber ein neues Handy.“"]]);

  T("B1", 4, "Im Vorstellungsgespräch", "Beruf", 820,
    "Erzählen Sie uns bitte etwas über sich. – Ich habe Informatik studiert und arbeite seit zwei Jahren als Softwareentwickler. In meinem Team war ich für die Tests verantwortlich. Ich arbeite gern im Team und lerne schnell neue Dinge. Warum möchten Sie wechseln? – Ich suche eine neue Herausforderung, und Ihre Firma arbeitet mit Technologien, die mich interessieren. Außerdem würde ich gern mehr Verantwortung übernehmen. Wann könnten Sie anfangen? – Meine Kündigungsfrist beträgt zwei Monate.",
    "Ich suche eine neue Herausforderung, und Ihre Firma arbeitet mit Technologien, die mich interessieren.", ["In meinem Team war ich für die ", "Tests", " verantwortlich."], ["Rechnungen", "Verträge", "Reisen"],
    [["Was hat die Person gelernt und was macht sie?", "What did the person study and what do they do?", "ماذا درس الشخص وماذا يعمل؟", ["Sie hat Informatik studiert und ist Softwareentwickler.", "Sie hat Wirtschaft studiert und ist Verkäufer.", "Sie hat Medizin studiert und ist Arzt.", "Sie hat keine Ausbildung."], "„Ich habe Informatik studiert und arbeite … als Softwareentwickler.“"],
     ["Warum möchte die Person die Stelle wechseln?", "Why does the person want to change jobs?", "لماذا يرغب الشخص في تغيير وظيفته؟", ["Sie sucht eine neue Herausforderung und mehr Verantwortung.", "Sie verdient zu wenig.", "Sie zieht in eine andere Stadt.", "Die Arbeitszeiten sind zu lang."], "„Ich suche eine neue Herausforderung … mehr Verantwortung übernehmen.“"],
     ["Wann könnte die Person anfangen?", "When could the person start?", "متى يمكن للشخص أن يبدأ؟", ["Nach zwei Monaten Kündigungsfrist.", "Sofort.", "In zwei Wochen.", "Erst nach einem Jahr."], "„Meine Kündigungsfrist beträgt zwei Monate.“"]]);

  T("B1", 5, "Mietvertrag und Nebenkosten", "Wohnen & Recht", 830,
    "Bevor Sie den Mietvertrag unterschreiben, sollten Sie auf die Nebenkosten achten. Die Kaltmiete beträgt sechshundert Euro, dazu kommen Heizung, Wasser und Müll, insgesamt etwa hundertfünfzig Euro im Monat. Außerdem verlangt der Vermieter eine Kaution von drei Monatsmieten. Die bekommen Sie beim Auszug zurück, wenn die Wohnung in Ordnung ist. Fragen Sie auch, ob ein Stellplatz oder ein Keller zur Wohnung gehört. Das gilt besonders in großen Städten, wo Wohnungen knapp sind. Lassen Sie sich alles schriftlich geben.",
    "Lassen Sie sich alles schriftlich geben.", ["Außerdem verlangt der Vermieter eine ", "Kaution", " von drei Monatsmieten."], ["Gebühr", "Strafe", "Versicherung"],
    [["Wie hoch sind die Nebenkosten ungefähr?", "About how high are the extra costs?", "كم تبلغ التكاليف الإضافية تقريبًا؟", ["Etwa 150 Euro im Monat.", "Etwa 600 Euro im Monat.", "Etwa 15 Euro im Monat.", "Etwa 1.800 Euro im Monat."], "„… insgesamt etwa hundertfünfzig Euro im Monat.“"],
     ["Wann bekommt man die Kaution zurück?", "When do you get the deposit back?", "متى يستردّ المرء التأمين؟", ["Beim Auszug, wenn die Wohnung in Ordnung ist.", "Nach einem Jahr.", "Nie.", "Sofort nach der Unterschrift."], "„Die bekommen Sie beim Auszug zurück, wenn die Wohnung in Ordnung ist.“"],
     ["Was rät der Sprecher am Ende?", "What does the speaker advise at the end?", "بماذا ينصح المتحدث في النهاية؟", ["Sich alles schriftlich geben zu lassen.", "Die Wohnung nicht zu mieten.", "Mehr Kaution zu zahlen.", "Einen Anwalt zu bezahlen."], "„Lassen Sie sich alles schriftlich geben.“"]]);

  T("B1", 6, "Reisebericht: Von Wien nach Hallstatt", "Reisen", 820,
    "Letzten Sommer bin ich mit dem Zug von Wien nach Salzburg gefahren und dann weiter nach Hallstatt. Die Landschaft war beeindruckend: Berge, klare Seen und kleine Dörfer. Weil es in der Hauptsaison sehr voll ist, haben wir früh am Morgen die Altstadt besichtigt. Das Essen war ein Erlebnis, vor allem der Kaiserschmarrn, den es in jedem Café gibt. Nächstes Mal würde ich länger bleiben, denn drei Tage waren zu kurz.",
    "Nächstes Mal würde ich länger bleiben, denn drei Tage waren zu kurz.", ["Die Landschaft war ", "beeindruckend", ": Berge, klare Seen und kleine Dörfer."], ["langweilig", "gefährlich", "teuer"],
    [["Wie ist die Person gereist?", "How did the person travel?", "كيف سافر الشخص؟", ["Mit dem Zug.", "Mit dem Auto.", "Mit dem Flugzeug.", "Mit dem Fahrrad."], "„… bin ich mit dem Zug von Wien nach Salzburg gefahren …“"],
     ["Warum haben sie die Altstadt früh am Morgen besichtigt?", "Why did they visit the old town early in the morning?", "لماذا زاروا البلدة القديمة في الصباح الباكر؟", ["Weil es in der Hauptsaison sehr voll ist.", "Weil es dort sehr heiß ist.", "Weil die Läden nur früh öffnen.", "Weil der Zug früh abfährt."], "„Weil es in der Hauptsaison sehr voll ist, haben wir früh am Morgen …“"],
     ["Was würde die Person beim nächsten Mal ändern?", "What would the person change next time?", "ماذا سيغيّر الشخص في المرة القادمة؟", ["Sie würde länger bleiben.", "Sie würde mit dem Auto fahren.", "Sie würde im Winter reisen.", "Sie würde nicht nach Salzburg fahren."], "„Nächstes Mal würde ich länger bleiben, denn drei Tage waren zu kurz.“"]]);

  T("B1", 7, "Radio: Gesund im Büroalltag", "Gesundheit", 830,
    "Viele Menschen sitzen den ganzen Tag am Schreibtisch und bewegen sich zu wenig. Die Folge sind Rückenschmerzen und Müdigkeit. Das gilt auch für junge Menschen, die im Homeoffice arbeiten. Experten empfehlen, jede Stunde kurz aufzustehen und ein paar Schritte zu gehen. Wer dreimal pro Woche eine halbe Stunde Sport macht, fühlt sich nach einigen Wochen deutlich fitter. Wichtig ist, dass man etwas auswählt, das Spaß macht, sonst hört man schnell wieder auf.",
    "Experten empfehlen, jede Stunde kurz aufzustehen und ein paar Schritte zu gehen.", ["Die Folge sind ", "Rückenschmerzen", " und Müdigkeit."], ["Kopfschmerzen", "Zahnschmerzen", "Halsschmerzen"],
    [["Welche Folgen hat langes Sitzen?", "What are the consequences of sitting for a long time?", "ما عواقب الجلوس الطويل؟", ["Rückenschmerzen und Müdigkeit.", "Kopfschmerzen und Hunger.", "Schlafprobleme.", "Zahnschmerzen."], "„Die Folge sind Rückenschmerzen und Müdigkeit.“"],
     ["Wie oft sollte man Sport machen?", "How often should you do sport?", "كم مرة يجب ممارسة الرياضة؟", ["Dreimal pro Woche eine halbe Stunde.", "Jeden Tag zwei Stunden.", "Einmal im Monat.", "Nur am Wochenende."], "„Wer dreimal pro Woche eine halbe Stunde Sport macht, fühlt sich … fitter.“"],
     ["Was ist laut Text wichtig bei der Sportart?", "According to the text, what matters about the type of sport?", "ما المهم في نوع الرياضة حسب النص؟", ["Dass sie Spaß macht.", "Dass sie teuer ist.", "Dass man sie allein macht.", "Dass sie sehr anstrengend ist."], "„Wichtig ist, dass man etwas auswählt, das Spaß macht.“"]]);

  T("B1", 8, "Diskussion: Arbeiten von zu Hause", "Arbeit & Gesellschaft", 840,
    "Seit einigen Jahren arbeiten viele Beschäftigte teilweise von zu Hause. Die Befürworter sagen, man spart Zeit und Geld für den Arbeitsweg und kann sich besser konzentrieren. Kritiker dagegen befürchten, dass der Kontakt im Team verloren geht und dass die Grenze zwischen Arbeit und Freizeit verschwimmt. Eine Lösung ist ein Modell mit festen Bürotagen, an denen alle anwesend sind. So bleibt der persönliche Austausch erhalten, und trotzdem gibt es genug Flexibilität.",
    "Eine Lösung ist ein Modell mit festen Bürotagen, an denen alle anwesend sind.", ["Kritiker dagegen befürchten, dass der ", "Kontakt", " im Team verloren geht und dass die Grenze zwischen Arbeit und Freizeit verschwimmt."], ["Lohn", "Urlaub", "Vertrag"],
    [["Was sagen die Befürworter des Arbeitens von zu Hause?", "What do supporters of working from home say?", "ماذا يقول مؤيدو العمل من المنزل؟", ["Man spart Zeit und Geld und kann sich besser konzentrieren.", "Man verdient mehr.", "Man hat mehr Urlaub.", "Man braucht keinen Computer."], "„… man spart Zeit und Geld für den Arbeitsweg und kann sich besser konzentrieren.“"],
     ["Was befürchten die Kritiker?", "What do the critics fear?", "ممّ يخشى المنتقدون؟", ["Dass der Teamkontakt verloren geht.", "Dass die Firmen zu viel zahlen.", "Dass niemand mehr Zeit hat.", "Dass das Internet ausfällt."], "„… dass der Kontakt im Team verloren geht und dass die Grenze … verschwimmt.“"],
     ["Welche Lösung wird vorgeschlagen?", "Which solution is suggested?", "ما الحل المقترح؟", ["Feste Bürotage für alle.", "Nur noch Arbeit zu Hause.", "Nur noch Arbeit im Büro.", "Kürzere Arbeitszeiten."], "„Eine Lösung ist ein Modell mit festen Bürotagen …“"]]);

  /* ================================================================ WRITING */
  const W = (lv) => (C.writing[lv] = C.writing[lv] || { scrambles: [], prompts: [], errors: [] });
  const S = (en, tokens, note) => ({ promptEn: en, tokens, target: tokens.join(" "), ruleNote: note });
  const E = (flawed, correct, hint) => ({ flawed, correct, hint });
  const Pr = (title, descDe, descEn, connectors, sampleText) => ({ title, descDe, descEn, connectors, sampleText });
  const put = (lv, scr, err, pro) => {
    const w = W(lv);
    scr.forEach((x) => { if (!w.scrambles.some((y) => y.target === x.target)) w.scrambles.push(x); });
    err.forEach((x) => { if (!w.errors.some((y) => y.flawed === x.flawed)) w.errors.push(x); });
    pro.forEach((x) => { if (!same(w.prompts, x)) w.prompts.push(x); });
  };

  put("A1", [
    S("Say where you come from:", ["Ich", "komme", "aus", "Jordanien."], "Aussagesatz: Das Verb steht auf Position 2."),
    S("Say where your brother lives:", ["Mein Bruder", "wohnt", "in", "Amman."], "Position 2: Das konjugierte Verb ‚wohnt‘ folgt direkt auf das Subjekt."),
    S("Ask for your sister's name:", ["Wie", "heißt", "deine", "Schwester?"], "W-Frage: Fragewort + Verb + Subjekt."),
    S("Ask whether someone has a brother:", ["Hast", "du", "einen", "Bruder?"], "Ja/Nein-Frage: Das Verb steht auf Position 1."),
    S("Start the sentence with the day:", ["Am Montag", "habe", "ich", "Deutschkurs."], "Inversion: Steht die Zeitangabe vorn, folgt das Verb, dann das Subjekt."),
    S("Say what you would like to drink:", ["Ich", "möchte", "einen Kaffee", "trinken."], "Modalverb auf Position 2, der Infinitiv ‚trinken‘ am Satzende."),
    S("Say when he gets up:", ["Er", "steht", "um", "sieben Uhr", "auf."], "Trennbares Verb: ‚aufstehen‘ → ‚steht … auf‘."),
    S("Say how you travel to university:", ["Wir", "fahren", "mit dem Bus", "zur Uni."], "‚mit‘ + Dativ: mit dem Bus."),
    S("Describe a room:", ["Das Zimmer", "ist", "klein,", "aber", "schön."], "‚aber‘ verbindet zwei Gegensätze und steht auf Position 0."),
    S("Say what you buy today:", ["Ich", "kaufe", "heute", "Brot", "und", "Milch."], "Aufzählung mit ‚und‘."),
    S("Say what you do after the course:", ["Nach dem Kurs", "gehe", "ich", "nach Hause."], "Inversion: Nach der Zeitangabe steht das Verb vor dem Subjekt."),
    S("Ask politely for help:", ["Kannst", "du", "mir", "bitte", "helfen?"], "Modalverb in Frage: ‚Kannst‘ auf Position 1, Infinitiv am Ende."),
  ], [
    E("Ich wohne in eine kleine Wohnung.", "Ich wohne in einer kleinen Wohnung.", "Auf die Frage ‚Wo?‘ folgt nach ‚in‘ der Dativ: in einer kleinen Wohnung."),
    E("Er haben einen Hund.", "Er hat einen Hund.", "Bei ‚er/sie/es‘ heißt es ‚hat‘."),
    E("Ich esse gern Apfel.", "Ich esse gern Äpfel.", "Allgemein gesprochen steht die Mehrzahl: Äpfel."),
    E("Heute ich gehe ins Kino.", "Heute gehe ich ins Kino.", "Steht ‚Heute‘ vorn, kommt das Verb auf Position 2."),
    E("Wir sind gehen nach Hause.", "Wir gehen nach Hause.", "Im Präsens braucht man nur das konjugierte Verb: wir gehen."),
    E("Ich möchte ein Wasser trinke.", "Ich möchte ein Wasser trinken.", "Nach dem Modalverb steht der Infinitiv: trinken."),
    E("Ich habe nicht Zeit.", "Ich habe keine Zeit.", "Vor einem Nomen ohne Artikel verneint man mit ‚kein‘: keine Zeit."),
    E("Die Kinder spielt im Garten.", "Die Kinder spielen im Garten.", "Das Verb passt zum Subjekt: die Kinder → spielen."),
  ], [
    Pr("A1 Schreibaufgabe: Meine Familie", "Schreibe 4 bis 5 kurze Sätze über deine Familie: Wer gehört dazu, wie alt sind sie und was machen sie?", "Write 4 to 5 short sentences about your family: who is in it, how old they are and what they do.",
      ["Mein Vater", "Meine Mutter", "ist … Jahre alt", "arbeitet als", "und"],
      "Das ist meine Familie. Mein Vater heißt Karim und ist Lehrer. Meine Mutter ist Ärztin und arbeitet im Krankenhaus. Ich habe einen Bruder, er ist fünf Jahre alt."),
    Pr("A1 Schreibaufgabe: Meine Wohnung", "Beschreibe deine Wohnung oder dein Zimmer in 4 bis 5 Sätzen: Wie viele Zimmer gibt es und was gefällt dir?", "Describe your flat or room in 4 to 5 sentences: how many rooms there are and what you like.",
      ["Ich wohne in", "Die Wohnung hat", "Es gibt", "groß / klein", "gern"],
      "Ich wohne in einer kleinen Wohnung in Amman. Sie hat drei Zimmer, eine Küche und ein Bad. Mein Zimmer ist klein, aber schön. Ich sitze gern am Fenster und lerne Deutsch."),
    Pr("A1 Schreibaufgabe: Eine Einladung", "Schreibe eine kurze Nachricht an einen Freund oder eine Freundin und lade sie ins Kino ein.", "Write a short message to a friend and invite them to the cinema.",
      ["Hallo …,", "Hast du Zeit?", "Wir gehen", "um … Uhr", "Bis bald!"],
      "Hallo Mia, hast du am Samstag Zeit? Wir gehen um acht Uhr ins Kino. Kommst du mit? Bis bald! Dein Tim"),
  ]);

  put("A2", [
    S("Tell what you wrote yesterday (Perfekt):", ["Gestern", "habe", "ich", "einen Brief", "geschrieben."], "Perfekt: ‚haben‘ auf Position 2, das Partizip am Satzende."),
    S("Give a reason with ‚weil‘:", ["Ich", "bleibe", "zu Hause,", "weil", "ich", "krank", "bin."], "‚weil‘-Satz: Das konjugierte Verb steht am Ende."),
    S("Report what he says (dass):", ["Er", "sagt,", "dass", "er", "morgen", "kommt."], "‚dass‘-Satz: Das Verb steht am Ende."),
    S("Say what you do when it rains:", ["Wenn", "es", "regnet,", "bleibe", "ich", "zu Hause."], "Nebensatz vorn: Danach beginnt der Hauptsatz mit dem Verb."),
    S("Say what you must do today:", ["Ich", "muss", "heute", "noch", "einkaufen", "gehen."], "Modalverb: Der Infinitiv-Block steht am Ende."),
    S("Ask someone to pass you the book:", ["Kannst", "du", "mir", "das Buch", "geben?"], "Dativ ‚mir‘ vor dem Akkusativ ‚das Buch‘."),
    S("Compare two brothers:", ["Mein Bruder", "ist", "älter", "als", "ich."], "Komparativ + ‚als‘."),
    S("Say where you travelled last summer:", ["Wir", "sind", "letzten Sommer", "nach Wien", "gefahren."], "Bewegung → Perfekt mit ‚sein‘: sind gefahren."),
    S("Say where the picture hangs:", ["Das Bild", "hängt", "an", "der Wand."], "Wechselpräposition + Dativ bei ‚Wo?‘: an der Wand."),
    S("Say where you hang the picture:", ["Ich", "hänge", "das Bild", "an", "die Wand."], "Wechselpräposition + Akkusativ bei ‚Wohin?‘: an die Wand."),
    S("Say she called, but you were out:", ["Sie", "hat", "angerufen,", "aber", "ich", "war", "nicht", "da."], "‚aber‘ verbindet Hauptsätze ohne Veränderung der Wortstellung."),
    S("Say you look forward to the weekend:", ["Ich", "freue", "mich", "auf", "das Wochenende."], "Reflexives Verb: sich freuen auf + Akkusativ."),
    S("Say why you cycle to work:", ["Deshalb", "fahre", "ich", "mit", "dem Fahrrad", "zur Arbeit."], "‚Deshalb‘ auf Position 1: Das Verb folgt sofort."),
  ], [
    E("Ich habe gestern ins Kino gegangen.", "Ich bin gestern ins Kino gegangen.", "‚gehen‘ bildet das Perfekt mit ‚sein‘: bin gegangen."),
    E("Er sagt, dass er hat keine Zeit.", "Er sagt, dass er keine Zeit hat.", "Im ‚dass‘-Satz steht das konjugierte Verb am Ende."),
    E("Weil ich bin müde, gehe ich ins Bett.", "Weil ich müde bin, gehe ich ins Bett.", "‚weil‘ schickt das Verb ans Ende des Nebensatzes."),
    E("Ich warte auf dem Bus.", "Ich warte auf den Bus.", "‚warten auf‘ verlangt den Akkusativ: auf den Bus."),
    E("Wir fahren mit der Auto nach Berlin.", "Wir fahren mit dem Auto nach Berlin.", "‚mit‘ verlangt den Dativ; ‚das Auto‘ → mit dem Auto."),
    E("Das Wetter ist heute besser wie gestern.", "Das Wetter ist heute besser als gestern.", "Nach dem Komparativ steht ‚als‘."),
    E("Ich interessiere mich für der Film.", "Ich interessiere mich für den Film.", "‚für‘ verlangt den Akkusativ: für den Film."),
    E("Morgen ich werde meine Oma besuchen.", "Morgen werde ich meine Oma besuchen.", "Steht ‚Morgen‘ vorn, folgt das Verb direkt danach."),
    E("Sie hat ihrem Freund ein Geschenk kaufen.", "Sie hat ihrem Freund ein Geschenk gekauft.", "Im Perfekt steht das Partizip II: gekauft."),
  ], [
    Pr("A2 Schreibaufgabe: Eine Nachricht an die WG", "Du kommst später nach Hause. Schreibe 5 bis 6 Sätze an deine Mitbewohner: Warum kommst du später, und was sollen sie tun?", "You will come home later. Write 5 to 6 sentences to your flatmates: why you are late and what they should do.",
      ["Leider", "weil", "deshalb", "Könntet ihr bitte …?", "Danke!"],
      "Hallo zusammen, leider komme ich heute später nach Hause, weil mein Kurs länger dauert. Könntet ihr bitte das Abendessen ohne mich anfangen? Ich habe schon eingekauft, die Tüten stehen im Flur. Danke! Bis später, Sara"),
    Pr("A2 Schreibaufgabe: Mein letzter Urlaub", "Schreibe 6 bis 8 Sätze im Perfekt über deinen letzten Urlaub oder Ausflug: Wohin bist du gefahren, was hast du gemacht und wie war es?", "Write 6 to 8 sentences in the perfect tense about your last holiday or trip: where you went, what you did and how it was.",
      ["Letzten Sommer", "bin … gefahren", "habe … besucht", "Dann", "Es war …"],
      "Letzten Sommer bin ich mit meiner Familie nach Aqaba gefahren. Wir haben ein kleines Hotel direkt am Meer gebucht. Am Morgen sind wir geschwommen, und am Nachmittag haben wir die Stadt besucht. Das Essen war sehr lecker. Es war ein wunderbarer Urlaub."),
    Pr("A2 Schreibaufgabe: Stadt oder Land?", "Wo wohnst du lieber, in der Stadt oder auf dem Land? Schreibe 6 bis 8 Sätze und nenne zwei Gründe.", "Where would you rather live, in the city or in the country? Write 6 to 8 sentences and give two reasons.",
      ["Ich wohne lieber", "weil", "Außerdem", "Ein Nachteil ist", "Deshalb"],
      "Ich wohne lieber in der Stadt, weil es dort viele Busse und Geschäfte gibt. Außerdem finde ich dort leichter Arbeit. Ein Nachteil ist, dass es oft laut ist und die Wohnungen teuer sind. Auf dem Land ist es ruhiger, aber ohne Auto ist es schwierig. Deshalb bleibe ich in der Stadt."),
    Pr("A2 Schreibaufgabe: Krank im Deutschkurs", "Du bist krank und kannst nicht zum Kurs kommen. Schreibe eine E-Mail an deine Lehrerin (formell, 5 bis 6 Sätze).", "You are ill and cannot come to class. Write an email to your teacher (formal, 5 to 6 sentences).",
      ["Sehr geehrte Frau …,", "leider", "Ich habe", "Könnten Sie mir bitte …?", "Mit freundlichen Grüßen"],
      "Sehr geehrte Frau Weber, leider kann ich heute nicht zum Deutschkurs kommen, weil ich Fieber habe. Ich war schon beim Arzt und bleibe bis Freitag zu Hause. Könnten Sie mir bitte die Hausaufgaben schicken? Vielen Dank! Mit freundlichen Grüßen, Omar Nasser"),
  ]);

  put("B1", [
    S("Say what you would do with more time (Konjunktiv II):", ["Wenn", "ich", "mehr Zeit", "hätte,", "würde", "ich", "öfter", "reisen."], "Irrealer Wunsch: ‚Wenn … hätte, würde … reisen‘."),
    S("Describe a car with a relative clause:", ["Das Auto,", "das", "ich", "gekauft", "habe,", "ist", "sehr", "sparsam."], "Relativsatz: Das Verb steht am Ende des Nebensatzes."),
    S("Contrast with ‚obwohl‘:", ["Obwohl", "es", "regnete,", "gingen", "wir", "spazieren."], "Nach dem ‚obwohl‘-Satz beginnt der Hauptsatz mit dem Verb."),
    S("Give a purpose with ‚um … zu‘:", ["Ich", "lerne", "jeden Tag", "Deutsch,", "um", "in", "Deutschland", "zu studieren."], "‚um … zu‘ + Infinitiv bei gleichem Subjekt."),
    S("Use the passive in the past:", ["Die Wohnung", "wurde", "letzte Woche", "renoviert."], "Vorgangspassiv Präteritum: wurde + Partizip II."),
    S("Report a decision:", ["Sie", "hat", "sich", "entschieden,", "im Ausland", "zu arbeiten."], "Infinitiv mit ‚zu‘ nach ‚entscheiden‘."),
    S("Report an indirect question:", ["Er", "fragt,", "ob", "der Zug", "pünktlich", "ankommt."], "Indirekte Frage mit ‚ob‘: Verb am Ende."),
    S("Give a purpose with ‚damit‘:", ["Damit", "wir", "nicht", "zu spät", "kommen,", "fahren", "wir", "früh", "los."], "‚damit‘-Satz vorn: Verb am Ende, dann Hauptsatz mit Verb zuerst."),
    S("Ask politely about a procedure:", ["Ich", "würde", "gern", "wissen,", "wie", "das Verfahren", "funktioniert."], "Indirekte Frage: Das Verb steht nach dem Fragewort am Ende."),
    S("Say what happens at the same time:", ["Während", "ich", "arbeite,", "hört", "meine Mitbewohnerin", "Musik."], "‚während‘ drückt Gleichzeitigkeit aus."),
    S("Use a passive with a modal verb:", ["Der Vertrag", "muss", "bis", "Freitag", "unterschrieben", "werden."], "Passiv mit Modalverb: Partizip II + werden am Ende."),
    S("Use ‚trotz‘ with the genitive:", ["Trotz", "des Regens", "fand", "das Fest", "statt."], "‚trotz‘ + Genitiv; ‚stattfinden‘ ist trennbar."),
    S("Express a proportion with je … desto:", ["Je", "mehr", "ich", "übe,", "desto", "besser", "spreche", "ich."], "‚je … desto‘ + Komparativ."),
  ], [
    E("Ich würde gern wissen, wann kommt der Bus.", "Ich würde gern wissen, wann der Bus kommt.", "In der indirekten Frage steht das Verb am Ende."),
    E("Obwohl es regnet, aber wir gehen spazieren.", "Obwohl es regnet, gehen wir spazieren.", "Nach ‚obwohl‘ braucht man kein ‚aber‘; der Hauptsatz beginnt mit dem Verb."),
    E("Das ist der Mann, der ich gestern getroffen habe.", "Das ist der Mann, den ich gestern getroffen habe.", "Das Relativpronomen ist Akkusativ (Objekt von ‚treffen‘): den."),
    E("Die Rechnung wird bis Freitag bezahlen.", "Die Rechnung wird bis Freitag bezahlt.", "Passiv: werden + Partizip II."),
    E("Ich habe vergessen, dir anzurufen.", "Ich habe vergessen, dich anzurufen.", "‚anrufen‘ verlangt den Akkusativ: dich."),
    E("Er arbeitet hart, um dass er Erfolg hat.", "Er arbeitet hart, um Erfolg zu haben.", "Bei gleichem Subjekt: ‚um … zu‘ + Infinitiv."),
    E("Wir haben uns gefreut, weil das Wetter war schön.", "Wir haben uns gefreut, weil das Wetter schön war.", "‚weil‘ schickt das Verb ans Ende."),
    E("Trotz dem Regen sind wir gewandert.", "Trotz des Regens sind wir gewandert.", "‚trotz‘ steht mit dem Genitiv: des Regens."),
    E("Wenn ich Millionär wäre, ich würde ein Haus kaufen.", "Wenn ich Millionär wäre, würde ich ein Haus kaufen.", "Nach dem ‚wenn‘-Satz beginnt der Hauptsatz mit dem Verb."),
  ], [
    Pr("B1 Schreibaufgabe: Leserbrief zum Homeoffice", "Eine Zeitung fragt: „Sollen Beschäftigte öfter von zu Hause arbeiten?“ Schreibe einen Leserbrief (8 bis 10 Sätze) mit deiner Meinung und zwei Argumenten.", "A newspaper asks: “Should employees work from home more often?” Write a letter to the editor (8 to 10 sentences) with your opinion and two arguments.",
      ["Ich bin der Meinung, dass", "Einerseits … andererseits", "Ein wichtiges Argument ist", "Deshalb", "Zusammenfassend"],
      "Ich bin der Meinung, dass Beschäftigte öfter von zu Hause arbeiten sollten. Ein wichtiges Argument ist, dass man Zeit und Geld für den Arbeitsweg spart. Außerdem kann man sich zu Hause oft besser konzentrieren. Andererseits geht der Kontakt zu den Kollegen leicht verloren. Deshalb halte ich ein Modell mit zwei Bürotagen pro Woche für ideal. Zusammenfassend sollte jede Firma flexible Lösungen anbieten."),
    Pr("B1 Schreibaufgabe: Ein Auslandsaufenthalt", "Schreibe einen Text (8 bis 10 Sätze) über Vor- und Nachteile eines Studiums oder Praktikums im Ausland und sage, ob du dich dafür entscheiden würdest.", "Write a text (8 to 10 sentences) about the advantages and disadvantages of studying or doing an internship abroad and say whether you would decide to do it.",
      ["Für … spricht, dass", "Dagegen spricht, dass", "Obwohl", "Ich würde … , weil", "Meiner Meinung nach"],
      "Für einen Auslandsaufenthalt spricht, dass man die Sprache im Alltag lernt und neue Menschen kennenlernt. Außerdem wird man selbstständiger. Dagegen spricht, dass er viel Geld kostet und man weit weg von der Familie ist. Obwohl ich meine Familie vermissen würde, würde ich mich dafür entscheiden, weil die Erfahrung wichtig für den Beruf ist. Meiner Meinung nach lohnt sich ein Semester im Ausland immer."),
    Pr("B1 Schreibaufgabe: Beschwerde an den Vermieter", "In deiner Wohnung funktioniert die Heizung nicht. Schreibe eine formelle E-Mail an den Vermieter (8 bis 10 Sätze): Beschreibe das Problem und bitte um eine Lösung.", "The heating in your flat does not work. Write a formal email to the landlord (8 to 10 sentences): describe the problem and ask for a solution.",
      ["Sehr geehrter Herr …,", "seit … funktioniert … nicht", "Ich bitte Sie, …", "bis spätestens", "Mit freundlichen Grüßen"],
      "Sehr geehrter Herr Krüger, seit einer Woche funktioniert die Heizung in meiner Wohnung nicht mehr. Da es nachts sehr kalt ist, kann ich kaum schlafen. Ich habe schon das Thermostat geprüft, aber das Problem besteht weiter. Ich bitte Sie, so bald wie möglich einen Handwerker zu schicken. Bitte geben Sie mir bis spätestens Freitag Bescheid. Mit freundlichen Grüßen, Rami Odeh"),
    Pr("B1 Schreibaufgabe: Bewerbung um einen Nebenjob", "Du möchtest neben dem Studium in einem Café arbeiten. Schreibe ein kurzes Anschreiben (8 bis 10 Sätze): Wer bist du, was kannst du und wann hast du Zeit?", "You want to work in a café alongside your studies. Write a short cover letter (8 to 10 sentences): who you are, what you can do and when you are available.",
      ["Hiermit bewerbe ich mich als", "Ich studiere", "Ich habe Erfahrung in", "Ich stehe Ihnen … zur Verfügung", "Über eine Einladung freue ich mich"],
      "Sehr geehrte Damen und Herren, hiermit bewerbe ich mich als Servicekraft in Ihrem Café. Ich studiere im dritten Semester Maschinenbau und suche eine Arbeit neben dem Studium. Letzten Sommer habe ich zwei Monate in einem Restaurant gearbeitet und kann daher gut mit Gästen umgehen. Ich stehe Ihnen an drei Nachmittagen pro Woche zur Verfügung. Über eine Einladung zum Gespräch freue ich mich. Mit freundlichen Grüßen, Lina Haddad"),
  ]);

  /* ================================================================ B2 – listening */
  T("B2", 1, "Interview: Fachkräftemangel", "Arbeit & Gesellschaft", 980,
    "In vielen Branchen fehlen derzeit qualifizierte Mitarbeiter. Besonders betroffen sind Pflegeberufe, Handwerk und die Informationstechnologie. Der Verband der Arbeitgeber fordert deshalb, die Zuwanderung von Fachkräften zu erleichtern und Anerkennungsverfahren für ausländische Abschlüsse zu beschleunigen. Gewerkschaften halten dagegen, dass zuerst bessere Arbeitsbedingungen und höhere Löhne nötig seien, damit mehr Menschen in diesen Berufen bleiben. Einig sind sich beide Seiten darin, dass eine Lösung mehrere Maßnahmen gleichzeitig erfordert, etwa Weiterbildung, Kinderbetreuung und gezielte Anwerbung im Ausland.",
    "In vielen Branchen fehlen derzeit qualifizierte Mitarbeiter.", ["Der Verband der Arbeitgeber fordert deshalb, die Zuwanderung von Fachkräften zu erleichtern und Anerkennungsverfahren für ausländische Abschlüsse zu ", "beschleunigen", "."], ["verzögern", "abschaffen", "verteuern"],
    [["Welche Branchen sind besonders betroffen?", "Which sectors are particularly affected?", "ما القطاعات الأكثر تأثرًا؟", ["Pflegeberufe, Handwerk und Informationstechnologie.", "Gastronomie und Tourismus.", "Landwirtschaft und Fischerei.", "Banken und Versicherungen."], "„Besonders betroffen sind Pflegeberufe, Handwerk und die Informationstechnologie.“"],
     ["Was fordern die Arbeitgeber?", "What do the employers demand?", "ماذا يطالب أصحاب العمل؟", ["Die Zuwanderung erleichtern und die Anerkennung beschleunigen.", "Höhere Löhne zahlen.", "Kürzere Arbeitszeiten einführen.", "Mehr Steuern einnehmen."], "Der Verband fordert, „die Zuwanderung von Fachkräften zu erleichtern und Anerkennungsverfahren … zu beschleunigen“."],
     ["Worin sind sich beide Seiten einig?", "What do both sides agree on?", "على ماذا يتفق الطرفان؟", ["Dass mehrere Maßnahmen gleichzeitig nötig sind.", "Dass Löhne sinken müssen.", "Dass Zuwanderung unnötig ist.", "Dass Weiterbildung zu teuer ist."], "„Einig sind sich beide Seiten darin, dass eine Lösung mehrere Maßnahmen gleichzeitig erfordert …“"]]);

  T("B2", 2, "Vortrag: Mikroplastik", "Umwelt & Gesundheit", 990,
    "Mikroplastik bezeichnet Kunststoffteilchen, die kleiner als fünf Millimeter sind. Sie entstehen etwa, wenn Kleidung aus Kunstfasern gewaschen wird oder wenn Autoreifen abgenutzt werden. Über Flüsse gelangen die Teilchen ins Meer, wo Fische sie mit Nahrung verwechseln. Inzwischen wurden Spuren sogar im Trinkwasser und in Lebensmitteln gefunden. Welche Folgen das für die Gesundheit hat, ist wissenschaftlich noch nicht abschließend geklärt. Forscher empfehlen dennoch, Plastikmüll zu vermeiden und Kleidung aus Naturfasern zu bevorzugen, bis neue Filtertechniken verfügbar sind.",
    "Mikroplastik bezeichnet Kunststoffteilchen, die kleiner als fünf Millimeter sind.", ["Über Flüsse gelangen die Teilchen ins Meer, wo Fische sie mit ", "Nahrung", " verwechseln."], ["Sand", "Salz", "Eis"],
    [["Wie entsteht Mikroplastik?", "How does microplastic form?", "كيف ينشأ البلاستيك الدقيق؟", ["Etwa beim Waschen von Kunstfaserkleidung und durch Reifenabrieb.", "Nur durch das Verbrennen von Müll.", "Durch Vulkanausbrüche.", "Durch Regen."], "Es entsteht, „wenn Kleidung aus Kunstfasern gewaschen wird oder wenn Autoreifen abgenutzt werden“."],
     ["Was ist über die Folgen für die Gesundheit bekannt?", "What is known about the health effects?", "ماذا يُعرف عن الآثار الصحية؟", ["Sie sind wissenschaftlich noch nicht abschließend geklärt.", "Sie sind eindeutig harmlos.", "Sie sind eindeutig tödlich.", "Sie betreffen nur Fische."], "„… ist wissenschaftlich noch nicht abschließend geklärt.“"],
     ["Was empfehlen die Forscher?", "What do the researchers recommend?", "بماذا ينصح الباحثون؟", ["Plastikmüll vermeiden und Naturfasern bevorzugen.", "Kein Wasser mehr trinken.", "Nur noch Fisch essen.", "Kleidung seltener waschen."], "„… Plastikmüll zu vermeiden und Kleidung aus Naturfasern zu bevorzugen …“"]]);

  T("B2", 3, "Gespräch: Wohnungsübergabe", "Wohnen", 970,
    "Frau Kaya: Guten Tag, ich möchte die Wohnung zurückgeben. Herr Lenz: Gern, dann gehen wir gemeinsam durch alle Räume und erstellen ein Übergabeprotokoll. Hier im Bad fehlt eine Fliese, das müssen wir notieren. Frau Kaya: Die war schon beim Einzug locker, das steht im ersten Protokoll. Herr Lenz: Stimmt, ich sehe es hier. Dann ist das kein Problem für Sie. Bitte geben Sie mir noch alle Schlüssel, auch den für den Keller. Die Kaution erhalten Sie zurück, sobald die Nebenkostenabrechnung vorliegt, voraussichtlich in drei Monaten.",
    "Bitte geben Sie mir noch alle Schlüssel, auch den für den Keller.", ["Hier im Bad fehlt eine ", "Fliese", ", das müssen wir notieren."], ["Lampe", "Tür", "Tapete"],
    [["Was wird beim Rundgang erstellt?", "What is drawn up during the tour?", "ماذا يُعدّ أثناء الجولة؟", ["Ein Übergabeprotokoll.", "Ein Mietvertrag.", "Eine Rechnung.", "Ein Gutachten."], "„… erstellen ein Übergabeprotokoll.“"],
     ["Warum ist die fehlende Fliese kein Problem?", "Why is the missing tile not a problem?", "لماذا لا تشكّل البلاطة المفقودة مشكلة؟", ["Sie war schon beim Einzug locker, das steht im ersten Protokoll.", "Der Vermieter repariert sie gern.", "Die Mieterin bezahlt sie.", "Sie ist ganz neu."], "Frau Kaya: „Die war schon beim Einzug locker, das steht im ersten Protokoll.“"],
     ["Wann bekommt Frau Kaya die Kaution?", "When does Ms Kaya get her deposit back?", "متى تستردّ السيدة كايا التأمين؟", ["Sobald die Nebenkostenabrechnung vorliegt, voraussichtlich in drei Monaten.", "Sofort.", "Nach einem Jahr.", "Gar nicht."], "„… sobald die Nebenkostenabrechnung vorliegt, voraussichtlich in drei Monaten.“"]]);

  T("B2", 4, "Nachrichten: Warnstreik im Nahverkehr", "Aktuelles", 975,
    "Im Nahverkehr hat die Gewerkschaft für Montag einen Warnstreik angekündigt. Betroffen sind Busse und U-Bahnen in mehreren Großstädten, sodass Pendler mit erheblichen Einschränkungen rechnen müssen. Die Beschäftigten fordern acht Prozent mehr Lohn sowie kürzere Schichten. Die Arbeitgeber nennen die Forderung unrealistisch und verweisen auf knappe Kassen der Kommunen. Eine Einigung ist bisher nicht in Sicht. Taxiunternehmen rechnen mit einer höheren Nachfrage. Fahrgäste sollten sich vor der Fahrt im Internet über Ausfälle informieren und, wenn möglich, im Homeoffice arbeiten.",
    "Im Nahverkehr hat die Gewerkschaft für Montag einen Warnstreik angekündigt.", ["Die Arbeitgeber nennen die Forderung ", "unrealistisch", " und verweisen auf knappe Kassen der Kommunen."], ["berechtigt", "großzügig", "bescheiden"],
    [["Wann soll gestreikt werden?", "When is the strike planned?", "متى يُخطَّط للإضراب؟", ["Am Montag.", "Am Freitag.", "Am Wochenende.", "Ab nächstem Monat."], "„… für Montag einen Warnstreik angekündigt.“"],
     ["Was fordern die Beschäftigten?", "What do the employees demand?", "ماذا يطالب الموظفون؟", ["Acht Prozent mehr Lohn und kürzere Schichten.", "Mehr Urlaub.", "Höhere Fahrpreise.", "Weniger Busse."], "„Die Beschäftigten fordern acht Prozent mehr Lohn sowie kürzere Schichten.“"],
     ["Wie begründen die Arbeitgeber ihre Ablehnung?", "How do the employers justify their rejection?", "كيف يبرّر أصحاب العمل رفضهم؟", ["Die Kassen der Kommunen sind knapp.", "Die Fahrgäste sind dagegen.", "Das Wetter ist schlecht.", "Es gibt zu viele Busse."], "„… verweisen auf knappe Kassen der Kommunen.“"]]);

  T("B2", 5, "Beratung: Praktikum im Ausland", "Studium & Beruf", 985,
    "Ein Praktikum im Ausland bietet die Chance, berufliche Erfahrungen zu sammeln und gleichzeitig die Sprache zu verbessern. Wichtig ist, sich rechtzeitig zu informieren: Viele Unternehmen suchen ihre Praktikanten sechs bis neun Monate im Voraus aus. Außerdem sollte man klären, ob das Praktikum bezahlt wird und ob es für das Studium angerechnet werden kann. Für Studierende gibt es Förderprogramme, die einen Teil der Kosten übernehmen, wenn das Praktikum mindestens zwei Monate dauert. Wer sich bewirbt, braucht neben dem Lebenslauf ein überzeugendes Motivationsschreiben. Nach der Rückkehr empfiehlt es sich, ein Zeugnis zu verlangen.",
    "Wer sich bewirbt, braucht neben dem Lebenslauf ein überzeugendes Motivationsschreiben.", ["Für Studierende gibt es ", "Förderprogramme", ", die einen Teil der Kosten übernehmen, wenn das Praktikum mindestens zwei Monate dauert."], ["Wohnheime", "Sprachtests", "Visa"],
    [["Wie früh suchen viele Unternehmen ihre Praktikanten aus?", "How early do many companies select their interns?", "قبل كم من الوقت تختار الشركات متدرّبيها؟", ["Sechs bis neun Monate im Voraus.", "Zwei Wochen im Voraus.", "Am Tag vorher.", "Ein Jahr danach."], "„… suchen ihre Praktikanten sechs bis neun Monate im Voraus aus.“"],
     ["Was sollte man vorher klären?", "What should you clarify beforehand?", "ما الذي ينبغي توضيحه مسبقًا؟", ["Ob das Praktikum bezahlt und angerechnet wird.", "Welche Farbe das Büro hat.", "Ob es Parkplätze gibt.", "Wie das Wetter ist."], "„… ob das Praktikum bezahlt wird und ob es für das Studium angerechnet werden kann.“"],
     ["Wann übernehmen Förderprogramme einen Teil der Kosten?", "When do funding programmes pay part of the costs?", "متى تتحمّل برامج الدعم جزءًا من التكاليف؟", ["Wenn das Praktikum mindestens zwei Monate dauert.", "Wenn man nur eine Woche bleibt.", "Wenn man schon arbeitet.", "Nur für Doktoranden."], "„… wenn das Praktikum mindestens zwei Monate dauert.“"]]);

  T("B2", 6, "Podcast: Sprachen im Alltag lernen", "Bildung", 995,
    "Wer eine Fremdsprache lernt, macht oft die Erfahrung, dass der Unterricht allein nicht genügt. Entscheidend ist der Kontakt im Alltag: Man liest Nachrichten, hört Podcasts oder spricht mit Muttersprachlern. Dabei ist es normal, Fehler zu machen, denn sie zeigen, woran man noch arbeiten muss. Viele Lernende blockieren sich selbst, weil sie perfekt sprechen wollen. Besser ist es, sich realistische Ziele zu setzen, zum Beispiel jeden Tag zehn Minuten zu sprechen. Wer das durchhält, erlebt schneller Fortschritte. Nach einigen Monaten fällt die Veränderung meist deutlich auf, und die Motivation steigt.",
    "Dabei ist es normal, Fehler zu machen, denn sie zeigen, woran man noch arbeiten muss.", ["Viele Lernende ", "blockieren", " sich selbst, weil sie perfekt sprechen wollen."], ["motivieren", "verbessern", "entlasten"],
    [["Was ist laut dem Beitrag entscheidend?", "According to the report, what is decisive?", "ما الحاسم بحسب الحلقة؟", ["Der Kontakt zur Sprache im Alltag.", "Nur der Unterricht.", "Ein teures Wörterbuch.", "Möglichst perfektes Sprechen."], "„Entscheidend ist der Kontakt im Alltag …“"],
     ["Warum blockieren sich viele Lernende selbst?", "Why do many learners block themselves?", "لماذا يعيق كثير من المتعلّمين أنفسهم؟", ["Sie wollen perfekt sprechen.", "Sie haben keine Zeit.", "Sie hören keine Podcasts.", "Sie mögen Fehler."], "„… weil sie perfekt sprechen wollen.“"],
     ["Welches Ziel wird empfohlen?", "Which goal is recommended?", "ما الهدف الموصى به؟", ["Jeden Tag zehn Minuten sprechen.", "Einmal im Jahr eine Prüfung machen.", "Nur am Wochenende lernen.", "Alle Fehler vermeiden."], "„… zum Beispiel jeden Tag zehn Minuten zu sprechen.“"]]);

  /* ================================================================ B2 – writing */
  put("B2", [
    S("Use ‘wenn’ and start the main clause with the verb:", ["Wenn", "die Mieten", "weiter steigen,", "wird", "das Wohnen", "teurer."], "Nach dem wenn-Satz beginnt der Hauptsatz mit dem Verb: wird."),
    S("Express an unreal past condition:", ["Wenn", "ich", "mehr Zeit", "gehabt", "hätte,", "wäre", "ich", "gekommen."], "Konjunktiv II der Vergangenheit: Wenn ich … gehabt hätte, wäre ich … gekommen."),
    S("Use the passive with a modal verb:", ["Der Antrag", "muss", "bis Freitag", "eingereicht", "werden."], "Passiv mit Modalverb: Modalverb + Partizip II + werden."),
    S("Report what someone said (Konjunktiv I):", ["Er", "sagte,", "er", "habe", "keine Zeit."], "Indirekte Rede: Konjunktiv I (er habe)."),
    S("Use a participle as an adjective:", ["Die steigenden Preise", "machen", "vielen Familien", "Sorgen."], "Partizip I als Adjektiv: steigend + Endung."),
    S("Give a reason with ‘aufgrund’ + genitive:", ["Aufgrund", "des Streiks", "fahren", "heute", "keine Busse."], "aufgrund + Genitiv; danach steht das Verb auf Position 2."),
    S("Use ‘je … desto’:", ["Je", "mehr", "man", "übt,", "desto", "sicherer", "wird", "man."], "je + Komparativ im Nebensatz, desto + Komparativ im Hauptsatz."),
    S("Contrast with ‘obwohl’:", ["Obwohl", "die Aufgabe", "schwierig war,", "hat", "sie", "sie", "ohne Hilfe", "gelöst."], "Nach dem obwohl-Satz beginnt der Hauptsatz mit dem Verb."),
    S("Relative clause with ‘was’:", ["Das ist", "das Beste,", "was", "ich", "je", "gelesen habe."], "Nach einem Superlativ (das Beste) steht das Relativpronomen was."),
  ], [
    E("Wenn ich mehr Geld gehabt hätte, ich hätte ein Haus gekauft.", "Wenn ich mehr Geld gehabt hätte, hätte ich ein Haus gekauft.", "Nach dem wenn-Satz beginnt der Hauptsatz mit dem Verb."),
    E("Er behauptet, er hat nichts gewusst.", "Er behauptet, er habe nichts gewusst.", "Indirekte Rede: Konjunktiv I (habe)."),
    E("Trotz dem schlechten Wetter fand das Fest statt.", "Trotz des schlechten Wetters fand das Fest statt.", "trotz + Genitiv: des schlechten Wetters."),
    E("Das Formular muss ausgefüllt werden müssen.", "Das Formular muss ausgefüllt werden.", "Passiv mit Modalverb: Partizip II + werden, kein zweites Modalverb."),
    E("Ich interessiere mich für der Klimaschutz.", "Ich interessiere mich für den Klimaschutz.", "für + Akkusativ: den Klimaschutz."),
    E("Nachdem er die Prüfung bestanden hat, er feierte mit Freunden.", "Nachdem er die Prüfung bestanden hatte, feierte er mit Freunden.", "nachdem + Plusquamperfekt; der Hauptsatz beginnt mit dem Verb."),
    E("Alles, das du sagst, ist richtig.", "Alles, was du sagst, ist richtig.", "Nach alles steht das Relativpronomen was."),
  ], [
    Pr("B2 Schreibaufgabe: Erörterung zum Homeoffice", "Schreibe eine Erörterung (10–12 Sätze): Soll Homeoffice ein Recht für alle Beschäftigten werden? Nenne Argumente, Gegenargumente und deine Meinung.", "Write a discussion essay (10–12 sentences): should working from home be a right for all employees? Give arguments, counter-arguments and your opinion.",
      ["einerseits … andererseits", "zudem", "dennoch", "meiner Meinung nach", "abschließend"],
      "Ob Homeoffice ein Recht für alle werden sollte, wird kontrovers diskutiert. Einerseits sparen Beschäftigte Zeit und Geld, und viele können sich zu Hause besser konzentrieren. Zudem hilft es Eltern, Beruf und Familie zu vereinbaren. Andererseits geht der persönliche Kontakt im Team leicht verloren, und nicht jeder Beruf lässt sich von zu Hause aus ausüben. Dennoch halte ich ein Recht auf mindestens einen Homeoffice-Tag pro Woche für sinnvoll, sofern die Aufgabe es zulässt. Abschließend lässt sich sagen, dass flexible Lösungen allen Seiten nützen."),
    Pr("B2 Schreibaufgabe: Leserbrief zur Wohnungsnot", "Schreibe einen Leserbrief (10–12 Sätze) zu einem Zeitungsartikel über steigende Mieten. Nimm Stellung und mache einen Vorschlag.", "Write a letter to the editor (10–12 sentences) about an article on rising rents. State your view and make a proposal.",
      ["Sehr geehrte Damen und Herren", "mit Interesse habe ich … gelesen", "meiner Meinung nach", "Ich schlage vor, dass", "Mit freundlichen Grüßen"],
      "Sehr geehrte Damen und Herren, mit Interesse habe ich Ihren Artikel über steigende Mieten gelesen. Als Student erlebe ich das Problem täglich: Für ein kleines Zimmer zahle ich mehr als ein Drittel meines Einkommens. Meiner Meinung nach reicht es nicht, nur die Preise zu begrenzen. Ich schlage vor, dass die Stadt mehr Studentenwohnheime baut und leerstehende Gebäude umnutzt. Außerdem sollten Vermieter dazu verpflichtet werden, Wohnungen nicht jahrelang leer zu lassen. Mit freundlichen Grüßen, Rami Odeh"),
    Pr("B2 Schreibaufgabe: Formelle Beschwerde", "Schreibe eine formelle Beschwerde (10–12 Sätze) an ein Reiseunternehmen: Beschreibe das Problem, nenne die Folgen und fordere eine Entschädigung.", "Write a formal complaint (10–12 sentences) to a travel company: describe the problem, state the consequences and demand compensation.",
      ["Sehr geehrte Damen und Herren", "leider", "aufgrund", "Ich fordere Sie auf", "innerhalb von"],
      "Sehr geehrte Damen und Herren, leider muss ich mich über meine Reise vom 3. bis 10. Mai beschweren. Das gebuchte Hotel lag nicht, wie angekündigt, am Strand, sondern an einer lauten Straße. Aufgrund des Lärms konnte ich kaum schlafen. Zudem war das Frühstück an drei Tagen nicht verfügbar. Ich fordere Sie auf, mir innerhalb von vierzehn Tagen 30 Prozent des Reisepreises zu erstatten. Mit freundlichen Grüßen, Dana Haddad"),
    Pr("B2 Schreibaufgabe: Grafik beschreiben", "Beschreibe eine Grafik (8–10 Sätze) zu dem Thema „Wie Studierende ihr Geld ausgeben“ (Miete 38 %, Essen 25 %, Verkehr 17 %, Freizeit 12 %, Sonstiges 8 %) und vergleiche mit deinem Heimatland.", "Describe a chart (8–10 sentences) on ‘How students spend their money’ (rent 38 %, food 25 %, transport 17 %, leisure 12 %, other 8 %) and compare with your home country.",
      ["Die Grafik zeigt", "den größten Anteil", "im Vergleich dazu", "auffällig ist", "insgesamt"],
      "Die Grafik zeigt, wofür Studierende in Deutschland ihr Geld ausgeben. Den größten Anteil macht mit 38 Prozent die Miete aus, gefolgt vom Essen mit 25 Prozent. Für Verkehr geben die Befragten 17 Prozent aus, für Freizeit nur 12 Prozent. Auffällig ist, dass die Miete deutlich mehr kostet als das Essen. Im Vergleich dazu wohnen in Jordanien viele Studierende bei ihren Eltern und zahlen keine Miete. Insgesamt zeigt sich, dass die Wohnkosten die Hauptbelastung sind."),
  ]);
})();
