/* LeseTheorie Deutsch – TestDaF preparation layer (content only).
   All task texts, graphs and model answers are original practice material.
   Source of truth for formats/timers/scoring: docs/testdaf_research.md (19 Nov 2026).
   Mock exams are added separately by js/testdaf-mocks.js (window.LT_TESTDAF.mocks). */
(function () {
  "use strict";
  function T(en, ar, de) { return { en: en, ar: ar, de: de }; }
  function P() { return Array.prototype.slice.call(arguments).join("\n\n"); }
  function L() { return Array.prototype.slice.call(arguments).join("\n"); }

  /* ------------------------------------------------------------------ META */
  var meta = {
    disclaimer: T(
      "This is an independent practice tool. It is not affiliated with, endorsed by or connected to the TestDaF-Institut or g.a.s.t. All tasks are original. Every TDN shown in the app is an unofficial estimate, because the official conversion from raw scores is not published.",
      "هذا تطبيق تدريبي مستقل، ولا يرتبط بمعهد TestDaF أو بمؤسسة g.a.s.t. ولا يحظى باعتمادهما. جميع المهام مكتوبة خصيصًا للتطبيق. وكل مستوى TDN يظهر في التطبيق هو تقدير غير رسمي، لأن طريقة التحويل الرسمية من الدرجات الخام غير منشورة.",
      "Dies ist ein unabhängiges Übungsprogramm. Es steht in keiner Verbindung zum TestDaF-Institut oder zur g.a.s.t. und wird von diesen nicht empfohlen. Alle Aufgaben sind eigens erstellt. Jede angezeigte TDN ist eine inoffizielle Schätzung, da die offizielle Umrechnung der Rohpunkte nicht veröffentlicht ist."
    ),
    formats: {
      classic: {
        title: T("Classic paper TestDaF (also the basis of GJUDaF)", "اختبار TestDaF الورقي التقليدي (وهو أيضًا أساس امتحان GJUDaF)", "Papierbasierter TestDaF (klassisches Format, Grundlage des GJUDaF)"),
        parts: [
          { tile: "LV", minutes: 60, items: 30, desc: T(
            "Reading: 3 texts (short texts, a journalistic text, an academic text). 10 matching, 10 multiple-choice and 10 'Ja / Nein / Text sagt dazu nichts' items. 50 min work plus 10 min to transfer answers.",
            "القراءة: ثلاثة نصوص (نصوص قصيرة، ونص صحفي، ونص من مجلة متخصصة). 10 أسئلة مطابقة و10 أسئلة اختيار من متعدد و10 أسئلة «نعم / لا / النص لا يذكر ذلك». 50 دقيقة للعمل و10 دقائق لنقل الإجابات.",
            "Leseverstehen: 3 Texte (Kurztexte, journalistischer Text, Fachtext). 10 Zuordnungs-, 10 Multiple-Choice- und 10 „Ja / Nein / Text sagt dazu nichts“-Aufgaben. 50 Minuten Bearbeitung plus 10 Minuten Übertragung.") },
          { tile: "HV", minutes: 40, items: 25, desc: T(
            "Listening: 3 texts (dialogue, interview, lecture or interview). Texts 1 and 2 are played once, text 3 twice. Short answers and true/false items, then 10 min to transfer answers.",
            "الاستماع: ثلاثة نصوص (حوار، مقابلة، محاضرة أو مقابلة). يُسمع النصان الأول والثاني مرة واحدة، والنص الثالث مرتين. إجابات قصيرة وأسئلة صح/خطأ، ثم 10 دقائق لنقل الإجابات.",
            "Hörverstehen: 3 Texte (Dialog, Interview, Vorlesung oder Interview). Text 1 und 2 hören Sie einmal, Text 3 zweimal. Kurzantworten und Richtig/Falsch-Aufgaben, danach 10 Minuten Übertragung.") },
          { tile: "SA", minutes: 60, items: 1, desc: T(
            "Writing: one handwritten task. First describe the graph(s) (recommended max. 20 min), then discuss the question and give your opinion (max. 40 min). You must also refer to the situation in your home country. No fixed word count.",
            "الكتابة: مهمة واحدة بخط اليد. صِف الرسم البياني أولًا (يُنصح بـ20 دقيقة كحد أقصى)، ثم ناقش السؤال وعبّر عن رأيك (40 دقيقة كحد أقصى). يجب أيضًا أن تتناول الوضع في بلدك. لا يوجد عدد كلمات محدد.",
            "Schriftlicher Ausdruck: eine handschriftliche Aufgabe. Zuerst die Grafik(en) beschreiben (empfohlen höchstens 20 Minuten), dann das Thema erörtern und Stellung nehmen (höchstens 40 Minuten). Gehen Sie auch auf Ihr Heimatland ein. Keine feste Wortzahl.") },
          { tile: "MA", minutes: 30, items: 7, desc: T(
            "Speaking: 7 tasks with a recorded conversation partner, about 30 min plus about 5 min of instructions. Preparation 0:30–3:00, speaking 0:30–2:00 per task.",
            "المحادثة: 7 مهام مع شريك محادثة مسجَّل، نحو 30 دقيقة إضافة إلى نحو 5 دقائق للتعليمات. التحضير من 0:30 إلى 3:00، والكلام من 0:30 إلى 2:00 لكل مهمة.",
            "Mündlicher Ausdruck: 7 Aufgaben mit einem fiktiven Gesprächspartner, ca. 30 Minuten plus ca. 5 Minuten Anleitung. Vorbereitung 0:30–3:00, Sprechzeit 0:30–2:00 pro Aufgabe.") }
        ]
      },
      digital: {
        title: T("Digital TestDaF (current main format)", "اختبار TestDaF الرقمي (الصيغة الرئيسية الحالية)", "Digitaler TestDaF (aktuelles Hauptformat)"),
        parts: [
          { tile: "LV", minutes: 55, items: 34, desc: T(
            "Reading: 7 tasks, 34 items, about 55 min, fixed order, no going back. Gap text, ordering, multiple choice, speech acts, categories, term pairs, errors in a summary.",
            "القراءة: 7 مهام و34 سؤالًا، نحو 55 دقيقة، بترتيب ثابت ودون إمكانية الرجوع. نص بفراغات، ترتيب أجزاء، اختيار من متعدد، أفعال كلامية، تصنيف، أزواج مفاهيم، أخطاء في ملخص.",
            "Lesen: 7 Aufgaben, 34 Items, ca. 55 Minuten, feste Reihenfolge, kein Zurück. Lückentext, Textteile ordnen, Multiple Choice, Sprachhandlungen, Kategorien, Begriffspaare, Fehler in einer Zusammenfassung.") },
          { tile: "HV", minutes: 40, items: 30, desc: T(
            "Listening: 7 tasks, 30 items, about 40 min, audio and video. Every text is played only once. Short answers are typed.",
            "الاستماع: 7 مهام و30 سؤالًا، نحو 40 دقيقة، تسجيلات صوتية ومقاطع فيديو. يُسمع كل نص مرة واحدة فقط، وتُكتب الإجابات القصيرة على الحاسوب.",
            "Hören: 7 Aufgaben, 30 Items, ca. 40 Minuten, Audio und Video. Jeder Text wird nur einmal abgespielt. Kurzantworten werden getippt.") },
          { tile: "SA", minutes: 60, items: 2, desc: T(
            "Writing: 2 typed tasks, about 30 min each: (1) an argumentative text of at least 200 words; (2) a summary of a reading text and a graph in about 100–150 words.",
            "الكتابة: مهمتان تُكتبان على الحاسوب، نحو 30 دقيقة لكل منهما: (1) نص حِجاجي لا يقل عن 200 كلمة؛ (2) تلخيص معلومات من نص قرائي ورسم بياني في نحو 100–150 كلمة.",
            "Schreiben: 2 getippte Aufgaben, je ca. 30 Minuten: (1) argumentativer Text mit mindestens 200 Wörtern; (2) Zusammenfassung eines Lesetextes und einer Grafik in ca. 100–150 Wörtern.") },
          { tile: "MA", minutes: 35, items: 7, desc: T(
            "Speaking: 7 tasks, about 35 min, at a computer with a headset. Speaking time 0:45–2:30 per task: advice, weighing options, summarising, comparing information, presenting, reporting arguments, criticising a measure.",
            "المحادثة: 7 مهام، نحو 35 دقيقة، أمام الحاسوب مع سماعة. مدة الكلام من 0:45 إلى 2:30 لكل مهمة: تقديم نصيحة، موازنة خيارات، تلخيص نص، مقارنة معلومات، عرض موضوع، نقل حجج، انتقاد إجراء.",
            "Sprechen: 7 Aufgaben, ca. 35 Minuten, am Computer mit Headset. Sprechzeit 0:45–2:30 pro Aufgabe: Rat geben, Optionen abwägen, Text zusammenfassen, Informationen abgleichen, Thema präsentieren, Argumente wiedergeben, Maßnahmen kritisieren.") }
        ],
        note: T(
          "The digital test may include unscored trial tasks, and you may get two tasks of the same type, so the real exam can differ slightly from our mocks. Demo timers may differ slightly from the live exam. There is no 'Ja / Nein / Text sagt dazu nichts' item type in the digital format.",
          "قد يتضمن الاختبار الرقمي مهامًّا تجريبية لا تُحتسب، وقد تحصل على مهمتين من النوع نفسه، لذا قد يختلف الامتحان الحقيقي قليلًا عن الاختبارات التجريبية في التطبيق. وقد تختلف الأوقات في النسخة التجريبية الرسمية قليلًا عن الامتحان الفعلي. ولا يوجد في الصيغة الرقمية نوع الأسئلة «نعم / لا / النص لا يذكر ذلك».",
          "Der digitale Test kann unbewertete Erprobungsaufgaben enthalten, und Sie können zwei Aufgaben desselben Typs bekommen. Die echte Prüfung kann daher leicht von unseren Modelltests abweichen. Auch die Zeiten der Demo-Version können leicht abweichen. Den Aufgabentyp „Ja / Nein / Text sagt dazu nichts“ gibt es im digitalen Format nicht."
        )
      }
    },
    scoring: T(
      "Each part is reported separately as TDN 5, TDN 4, TDN 3 or 'unter TDN 3'. In the digital test every part is converted to 0–20 points with the same official bands in all four parts: 0–4 = below TDN 3, 5–9 = TDN 3, 10–15 = TDN 4, 16–20 = TDN 5. How raw answers become 0–20 points is not published. For the paper test, the cut-offs are set anew for every test version and are not public. This app converts your raw score to 0–20 with a simple formula (round(20 × correct ÷ total)) and applies the official bands, so every result is only an estimate. The usual admission target is TDN 4 in all four parts.",
      "تُعلَن نتيجة كل جزء على حدة بمستوى TDN 5 أو TDN 4 أو TDN 3 أو «دون TDN 3». في الاختبار الرقمي يُحوَّل كل جزء إلى مقياس من 0 إلى 20 نقطة، مع الحدود الرسمية نفسها في الأجزاء الأربعة: 0–4 = دون TDN 3، و5–9 = TDN 3، و10–15 = TDN 4، و16–20 = TDN 5. أما طريقة تحويل الإجابات الخام إلى هذه النقاط فغير منشورة. وفي الاختبار الورقي تُحدَّد الحدود من جديد لكل نسخة من الاختبار ولا تُنشر. يحوِّل هذا التطبيق نتيجتك الخام إلى مقياس 0–20 بمعادلة بسيطة (تقريب 20 × الإجابات الصحيحة ÷ مجموع الأسئلة) ثم يطبّق الحدود الرسمية، لذلك فكل نتيجة هي تقدير فقط. الهدف المعتاد للقبول الجامعي هو TDN 4 في الأجزاء الأربعة كلها.",
      "Jeder Prüfungsteil wird einzeln als TDN 5, TDN 4, TDN 3 oder „unter TDN 3“ ausgewiesen. Im digitalen Test wird jeder Teil in 0–20 Punkte umgerechnet, mit denselben offiziellen Grenzen in allen vier Teilen: 0–4 = unter TDN 3, 5–9 = TDN 3, 10–15 = TDN 4, 16–20 = TDN 5. Wie Rohpunkte in diese Punkte umgerechnet werden, ist nicht veröffentlicht. Beim papierbasierten Test werden die Grenzwerte für jeden Testsatz neu festgelegt und nicht veröffentlicht. Diese App rechnet Ihr Ergebnis mit einer einfachen Formel (gerundet 20 × richtige ÷ alle Items) in 0–20 Punkte um und wendet die offiziellen Grenzen an. Jedes Ergebnis ist daher nur eine Schätzung. Das übliche Zulassungsziel ist TDN 4 in allen vier Teilen."
    ),
    gju: T(
      "Verified facts about GJU: All BA students take German I–VI, starting from zero; the courses are aligned with the CEFR. There is a regular B1 track and, since 2020/21, a B2 track (for students with at least 75% in German I). A full official B1 certificate (all four parts) is required to graduate. GJUDaF, the final exam of German V, is a B1-level exam developed and scored by the TestDaF-Institut/g.a.s.t. and built on the classic (non-digital) TestDaF format, so the classic mode in this app also helps with GJUDaF. The German Year is one academic year in Germany: a study semester at a partner university and an internship semester in a German company. GJU is also a TestDaF test centre; whether it runs the paper or the digital format was not verified, so ask the centre. NOT verified: we found no TDN requirement for the GJU BA or for the German Year. TDN 4 in all parts matters mainly if you later apply for a full degree (for example a Master's) at a German university. Always check the current rules with GJU and with your target university.",
      "حقائق موثَّقة عن الجامعة الألمانية الأردنية: يدرس جميع طلبة البكالوريوس مساقات اللغة الألمانية من الأول إلى السادس بدءًا من الصفر، وهي متوافقة مع الإطار الأوروبي المرجعي المشترك. هناك مسار B1 الاعتيادي، ومنذ العام الدراسي 2020/2021 مسار B2 (للطلبة الحاصلين على 75% على الأقل في مساق الألمانية الأول). يُشترط للتخرج الحصول على شهادة B1 رسمية كاملة (الأجزاء الأربعة). امتحان GJUDaF، وهو الامتحان النهائي لمساق الألمانية الخامس، امتحان بمستوى B1 أعدّه ويصحّحه معهد TestDaF / g.a.s.t.، وهو مبني على صيغة TestDaF التقليدية غير الرقمية، لذا تفيدك الصيغة التقليدية في هذا التطبيق أيضًا في التحضير له. سنة ألمانيا هي سنة دراسية كاملة في ألمانيا: فصل دراسي في جامعة شريكة وفصل تدريب عملي في شركة ألمانية. والجامعة أيضًا مركز لامتحان TestDaF، لكننا لم نتحقق مما إذا كان يعتمد الصيغة الورقية أو الرقمية، فاسأل المركز مباشرة. غير موثَّق: لم نجد أي شرط لمستوى TDN لدرجة البكالوريوس في الجامعة أو لسنة ألمانيا. يكتسب مستوى TDN 4 في جميع الأجزاء أهميته أساسًا إذا تقدّمت لاحقًا لدراسة كاملة (مثل الماجستير) في جامعة ألمانية. تحقّق دائمًا من الأنظمة الحالية لدى الجامعة ولدى الجامعة التي تريد الالتحاق بها.",
      "Geprüfte Fakten zur GJU: Alle BA-Studierenden belegen Deutsch I–VI ab null; die Kurse orientieren sich am GER. Es gibt den regulären B1-Track und seit 2020/21 einen B2-Track (für Studierende mit mindestens 75 % in Deutsch I). Für den Studienabschluss ist ein vollständiges offizielles B1-Zertifikat (alle vier Teile) nötig. Der GJUDaF, die Abschlussprüfung von Deutsch V, ist eine B1-Prüfung, die vom TestDaF-Institut/g.a.s.t. entwickelt und bewertet wird und auf dem klassischen (nicht digitalen) TestDaF-Format beruht. Der klassische Modus dieser App hilft also auch bei der GJUDaF-Vorbereitung. Das Deutschlandjahr ist ein akademisches Jahr in Deutschland: ein Studiensemester an einer Partnerhochschule und ein Praxissemester in einem deutschen Unternehmen. Die GJU ist außerdem TestDaF-Testzentrum; ob dort papierbasiert oder digital geprüft wird, ist nicht geprüft – fragen Sie im Testzentrum nach. NICHT bestätigt: Wir haben keine TDN-Anforderung für den GJU-Bachelor oder das Deutschlandjahr gefunden. TDN 4 in allen Teilen ist vor allem wichtig, wenn Sie sich später für ein ganzes Studium (z. B. einen Master) an einer deutschen Hochschule bewerben. Prüfen Sie die aktuellen Regeln immer bei der GJU und an Ihrer Zielhochschule."
    ),
    arabicTips: [
      { title: T("Indefinite article and gender", "أداة النكرة وجنس الاسم", "Unbestimmter Artikel und Genus"),
        tip: T(
          "Arabic has no indefinite article, so 'ein/eine' is easily dropped ('Ich habe Buch'). In SA and MA every missing article is a visible error. Learn every noun with its article and check each noun phrase in your final proofreading.",
          "لا توجد في العربية أداة نكرة، لذلك يسهل إسقاط ein/eine (مثل: Ich habe Buch). في الكتابة والمحادثة يُعدّ كل حذف للأداة خطأً واضحًا. احفظ كل اسم مع أداته، وراجع كل عبارة اسمية في التدقيق الأخير.",
          "Im Arabischen gibt es keinen unbestimmten Artikel, deshalb fällt „ein/eine“ leicht weg („Ich habe Buch“). Im SA und MA ist jeder fehlende Artikel ein sichtbarer Fehler. Lernen Sie jedes Nomen mit Artikel und prüfen Sie beim Korrekturlesen jede Nominalgruppe.") },
      { title: T("Cases after prepositions", "الحالات الإعرابية بعد حروف الجر", "Kasus nach Präpositionen"),
        tip: T(
          "Errors like 'Ich sehe der Mann' are typical, because many dialects have no case endings. In graph descriptions you need dative and genitive all the time: 'im Vergleich zu dem Vorjahr', 'aufgrund des Anstiegs'. Practise the fixed graph phrases with their cases.",
          "أخطاء مثل Ich sehe der Mann شائعة، لأن كثيرًا من اللهجات لا تعرف علامات الإعراب. وعند وصف الرسوم البيانية تحتاج باستمرار إلى حالتي الجر (Dativ) والإضافة (Genitiv)، مثل: im Vergleich zu dem Vorjahr و aufgrund des Anstiegs. تدرّب على العبارات الثابتة لوصف الرسوم مع حالاتها الإعرابية.",
          "Fehler wie „Ich sehe der Mann“ sind typisch, weil viele Dialekte keine Kasusendungen haben. Bei der Grafikbeschreibung brauchen Sie ständig Dativ und Genitiv: „im Vergleich zum Vorjahr“, „aufgrund des Anstiegs“. Üben Sie die festen Grafik-Redemittel mit ihrem Kasus.") },
      { title: T("Verb second vs. verb at the end", "الفعل في المرتبة الثانية أو في آخر الجملة", "Verbzweitstellung und Verbendstellung"),
        tip: T(
          "In Arabic the verb often comes first and keeps its position in subordinate clauses. In German the verb is in position 2 in main clauses but goes to the end after 'weil', 'dass', 'obwohl'. In SA, use one 'weil/dass' clause per argument and check where the verb is.",
          "في العربية يأتي الفعل غالبًا في البداية ويبقى في مكانه في الجمل الفرعية. أما في الألمانية فيأتي الفعل في المرتبة الثانية في الجملة الرئيسية، وينتقل إلى آخر الجملة بعد weil و dass و obwohl. في الكتابة استخدم جملة weil/dass واحدة على الأقل لكل حجة وتحقّق من موضع الفعل.",
          "Im Arabischen steht das Verb oft am Anfang und behält seine Position im Nebensatz. Im Deutschen steht es im Hauptsatz an Position 2, nach „weil“, „dass“, „obwohl“ aber am Ende. Bauen Sie im SA pro Argument einen weil- oder dass-Satz ein und kontrollieren Sie die Verbposition.") },
      { title: T("Separable verbs", "الأفعال المنفصلة", "Trennbare Verben"),
        tip: T(
          "Learners often keep separable verbs together ('Ich aufstehe'). Graph verbs are often separable: 'Der Anteil nimmt zu', 'Die Zahl geht zurück', 'Der Wert steigt an'. Practise them in the present and perfect tense.",
          "يميل المتعلمون إلى إبقاء الأفعال المنفصلة متصلة (Ich aufstehe). وكثير من أفعال وصف الرسوم منفصلة: Der Anteil nimmt zu و Die Zahl geht zurück و Der Wert steigt an. تدرّب عليها في المضارع وفي الماضي التام.",
          "Lernende lassen trennbare Verben oft zusammen („Ich aufstehe“). Viele Grafikverben sind trennbar: „Der Anteil nimmt zu“, „Die Zahl geht zurück“, „Der Wert steigt an“. Üben Sie sie im Präsens und im Perfekt.") },
      { title: T("p and b", "صوتا p و b", "p und b"),
        tip: T(
          "/p/ does not exist in Arabic, so 'Prüfung' can sound like 'Brüfung' and 'Pause' like 'Bause'. In MA this can change meaning ('packen/backen'). Practise minimal pairs and add a small puff of air on p.",
          "لا يوجد صوت /p/ في العربية، لذا قد تُنطق Prüfung مثل Brüfung و Pause مثل Bause. وفي امتحان المحادثة قد يغيّر ذلك المعنى (packen/backen). تدرّب على الأزواج الصوتية المتقاربة، وأخرج نفَسًا خفيفًا مع صوت p.",
          "/p/ gibt es im Arabischen nicht; „Prüfung“ klingt dann wie „Brüfung“, „Pause“ wie „Bause“. Im MA kann das die Bedeutung ändern („packen/backen“). Üben Sie Minimalpaare und sprechen Sie das p mit einem kleinen Lufthauch.") },
      { title: T("ü, ö and ä", "أصوات ü و ö و ä", "ü, ö und ä"),
        tip: T(
          "Rounded front vowels are new for Arabic speakers ('Bücher' becomes 'Bucher'). In HV you must hear the difference ('schon/schön', 'fordern/fördern'); in SA, umlauts change grammar ('Studenten wurden/würden'). Train listening and spelling together.",
          "حروف العلة الأمامية المدوّرة جديدة على متحدثي العربية (فتصبح Bücher مثل Bucher). في الاستماع يجب أن تميّز الفرق (schon/schön و fordern/fördern)، وفي الكتابة يغيّر الـUmlaut القواعد (wurden/würden). درّب السمع والإملاء معًا.",
          "Gerundete Vorderzungenvokale sind für Arabischsprachige neu („Bücher“ wird zu „Bucher“). Im HV müssen Sie den Unterschied hören („schon/schön“, „fordern/fördern“), im SA verändern Umlaute die Grammatik („wurden/würden“). Trainieren Sie Hören und Schreiben zusammen.") },
      { title: T("The ich-sound", "صوت ch في كلمة ich", "Der ich-Laut"),
        tip: T(
          "'ich' often becomes 'isch'. In MA, this is frequent in very common words (ich, nicht, wichtig, möglich). Keep the tongue tip down behind the lower teeth and whisper a long 'j' sound.",
          "كثيرًا ما تتحوّل ich إلى isch. وفي امتحان المحادثة يتكرر هذا الصوت في كلمات شائعة جدًا (ich و nicht و wichtig و möglich). أبقِ طرف اللسان خلف الأسنان السفلية وانطق صوت «ي» طويلًا همسًا.",
          "„ich“ wird oft zu „isch“. Im MA kommt der Laut in sehr häufigen Wörtern vor (ich, nicht, wichtig, möglich). Lassen Sie die Zungenspitze unten hinter den Zähnen und flüstern Sie ein langes „j“.") },
      { title: T("Capital letters and short vowels in writing", "الحروف الكبيرة وأحرف العلة القصيرة في الكتابة", "Großschreibung und kurze Vokale beim Schreiben"),
        tip: T(
          "Arabic script has no capital letters and usually does not write short vowels. In the handwritten SA, check noun capitalisation and double consonants ('Stadt', 'kommen', 'Wasser') at the end. Reserve 3 minutes for this check.",
          "لا توجد حروف كبيرة في الكتابة العربية، وعادةً لا تُكتب الحركات القصيرة. في امتحان الكتابة اليدوي راجع في النهاية الحرف الكبير في بداية الأسماء والحروف الساكنة المضاعفة (Stadt و kommen و Wasser). خصّص 3 دقائق لهذه المراجعة.",
          "Die arabische Schrift kennt keine Großbuchstaben und schreibt kurze Vokale meist nicht. Prüfen Sie im handschriftlichen SA am Ende die Großschreibung der Nomen und Doppelkonsonanten („Stadt“, „kommen“, „Wasser“). Planen Sie dafür 3 Minuten ein.") }
    ],
    sources: [
      { label: "TestDaF – Aufbau des digitalen TestDaF", url: "https://www.testdaf.de/de/teilnehmende/der-digitale-testdaf/aufbau-des-digitalen-testdaf/" },
      { label: "TestDaF – Auswertung des digitalen TestDaF", url: "https://www.testdaf.de/de/teilnehmende/der-digitale-testdaf/auswertung-des-digitalen-testdaf/" },
      { label: "TestDaF – Beispielaufgaben zum digitalen TestDaF", url: "https://www.testdaf.de/de/teilnehmende/der-digitale-testdaf/vorbereitung-auf-den-digitalen-testdaf/beispielaufgaben-zum-digitalen-testdaf/" },
      { label: "TestDaF – Demo-Version digitaler TestDaF (PDF)", url: "https://www.testdaf.de/fileadmin/testdaf/downloads/Demo_Version_digitaler_TestDaF/Beispielaufgaben_Demo-Version_digitaler_TestDaF.pdf" },
      { label: "TestDaF – Vorbereitung auf den digitalen TestDaF", url: "https://www.testdaf.de/de/teilnehmende/der-digitale-testdaf/vorbereitung-auf-den-digitalen-testdaf/" },
      { label: "TestDaF – Fit für den TestDaF?", url: "https://www.testdaf.de/fit-fuer-testdaf/" },
      { label: "g.a.s.t. – Vorbereitungstermine", url: "https://www.gast.de/portal/center-search/search-flexible-events" },
      { label: "TestDaF – Aufbau des papierbasierten TestDaF", url: "https://www.testdaf.de/de/teilnehmende/der-papierbasierte-testdaf/aufbau-des-papierbasierten-testdaf/" },
      { label: "TestDaF – Auswertung des papierbasierten TestDaF", url: "https://www.testdaf.de/de/teilnehmende/der-papierbasierte-testdaf/auswertung-des-papierbasierten-testdaf/" },
      { label: "TestDaF – Modelltests (papierbasiert)", url: "https://www.testdaf.de/de/teilnehmende/der-papierbasierte-testdaf/vorbereitung-auf-den-papierbasierten-testdaf/modelltests/" },
      { label: "TestDaF – Hinweise und Tipps zu Modelltest 01 (PDF)", url: "https://www.testdaf.de/fileadmin/testdaf/downloads/Modelltests_papierbasierter_TestDaF/HinweiseTipps/Hinweise-und-Tipps_zu-Modelltest-01.pdf" },
      { label: "TestDaF – TDN-Niveaus", url: "https://www.testdaf.de/de/teilnehmende/warum-testdaf/testdaf-niveaus-tdn/" },
      { label: "TestDaF – Prüfungsordnung (PDF)", url: "https://www.testdaf.de/fileadmin/testdaf/downloads/Dokumente/TestDaF-Pruefungsordnung_10-2020.pdf" },
      { label: "TestDaF – Regeln für den Prüfungstag 2026 (PDF)", url: "https://www.testdaf.de/fileadmin/testdaf/downloads/Dokumente/8.6_Regeln_fuer_den_Pruefungstag_2026.pdf" },
      { label: "HRK/KMK – Rahmenordnung RO-DT (PDF)", url: "https://www.hrk.de/fileadmin/redaktion/hrk/02-Dokumente/02-07-Internationales/20191014_RO-DT_mit_MPO_neu_final.pdf" },
      { label: "GJU – German courses (GLC)", url: "https://www.gju.edu.jo/content/german-courses-glc-16166" },
      { label: "GJU – GJUDaF exam news", url: "https://www.gju.edu.jo/news/gju-successfully-implements-gjudaf-exam-17220" },
      { label: "GJU – German language regulations / German Year", url: "https://www.gju.edu.jo/content/german-language-regulations-german-year-12359" },
      { label: "GJU – TestDaF Center", url: "https://www.gju.edu.jo/content/testdaf-center-gju-11620" }
    ]
  };

  /* --------------------------------------------------------------- ROADMAP */
  var roadmap = [
    { id: "rm-a0", stage: "A0",
      title: T("Start from zero", "البداية من الصفر", "Start bei null"),
      goal: T("Read and understand simple German sentences and build the core grammar.", "قراءة جمل ألمانية بسيطة وفهمها وبناء القواعد الأساسية.", "Einfache deutsche Sätze lesen und verstehen, Grundgrammatik aufbauen."),
      steps: [
        T("Learn every noun with its article (der/die/das) and its plural.", "احفظ كل اسم مع أداته (der/die/das) وجمعه.", "Jedes Nomen mit Artikel (der/die/das) und Plural lernen."),
        T("Master verb position 2 and simple questions.", "أتقن وضع الفعل في المرتبة الثانية والأسئلة البسيطة.", "Verbposition 2 und einfache Fragen sicher beherrschen."),
        T("Practise p/b, ü/ö and the ich-sound for 5 minutes a day.", "تدرّب على p/b و ü/ö وصوت ich خمس دقائق يوميًا.", "Täglich 5 Minuten p/b, ü/ö und den ich-Laut üben."),
        T("Read one short text per day in the A0 learning path.", "اقرأ نصًا قصيرًا واحدًا يوميًا في مسار A0.", "Jeden Tag einen kurzen Text im A0-Lernpfad lesen.")
      ],
      route: "#/learn/A0" },
    { id: "rm-b1", stage: "B1",
      title: T("B1 – graduation level at GJU", "B1 – مستوى التخرج في الجامعة الألمانية الأردنية", "B1 – Abschlussniveau an der GJU"),
      goal: T("Pass all four parts at B1 (GJUDaF or another official B1 exam).", "النجاح في الأجزاء الأربعة بمستوى B1 (امتحان GJUDaF أو امتحان B1 رسمي آخر).", "Alle vier Teile auf B1 bestehen (GJUDaF oder eine andere offizielle B1-Prüfung)."),
      steps: [
        T("Use weil/dass/obwohl with the verb at the end in every writing task.", "استخدم weil/dass/obwohl مع الفعل في آخر الجملة في كل مهمة كتابية.", "In jeder Schreibaufgabe weil/dass/obwohl mit Verbendstellung verwenden."),
        T("Get used to the classic format: LV, HV, SA and MA in the same order as GJUDaF.", "تعوّد على الصيغة التقليدية: القراءة والاستماع والكتابة والمحادثة بالترتيب نفسه كما في GJUDaF.", "Sich an das klassische Format gewöhnen: LV, HV, SA, MA in der Reihenfolge des GJUDaF."),
        T("Listen to short campus announcements once only and write key words.", "استمع إلى إعلانات قصيرة في الحرم الجامعي مرة واحدة فقط واكتب الكلمات المفتاحية.", "Kurze Campus-Durchsagen nur einmal hören und Stichwörter notieren."),
        T("Finish the B1 learning path in the app.", "أكمل مسار B1 في التطبيق.", "Den B1-Lernpfad in der App abschließen.")
      ],
      route: "#/learn/B1" },
    { id: "rm-tdn3", stage: "TDN3",
      title: T("TDN 3 – understand the exam", "TDN 3 – فهم الامتحان", "TDN 3 – die Prüfung verstehen"),
      goal: T("Know every task type and avoid the classic reading traps.", "معرفة كل أنواع المهام وتجنّب فخاخ القراءة المعروفة.", "Alle Aufgabentypen kennen und die typischen Lesefallen vermeiden."),
      steps: [
        T("Solve the Trap Detective sets: always find the evidence sentence first.", "حلّ مجموعات «محقّق الفخاخ»: ابحث دائمًا عن جملة الدليل أولًا.", "Die Fallen-Detektiv-Sets lösen: immer zuerst den Belegsatz suchen."),
        T("Learn the difference between 'Nein' (the text says the opposite) and 'Text sagt dazu nichts'.", "تعلّم الفرق بين «لا» (النص يقول العكس) و«النص لا يذكر ذلك».", "Den Unterschied zwischen „Nein“ (Text sagt das Gegenteil) und „Text sagt dazu nichts“ lernen."),
        T("Learn 20 listening signal words (erstens, allerdings, deshalb …).", "احفظ 20 كلمة إشارية للاستماع (erstens و allerdings و deshalb …).", "20 Signalwörter fürs Hören lernen (erstens, allerdings, deshalb …)."),
        T("Time yourself: 10–12 minutes per reading text.", "قِس وقتك: 10–12 دقيقة لكل نص قرائي.", "Mit Zeitlimit üben: 10–12 Minuten pro Lesetext.")
      ],
      route: "#/testdaf/lv" },
    { id: "rm-tdn4", stage: "TDN4",
      title: T("TDN 4 – admission level", "TDN 4 – مستوى القبول الجامعي", "TDN 4 – Zulassungsniveau"),
      goal: T("Reach TDN 4 in all four parts: structured texts, clear speech, reliable note-taking.", "الوصول إلى TDN 4 في الأجزاء الأربعة: نصوص منظّمة، وكلام واضح، وتدوين ملاحظات موثوق.", "TDN 4 in allen vier Teilen: strukturierte Texte, klares Sprechen, sichere Notizen."),
      steps: [
        T("Write SA texts with all 7 sections and correct numbers from the graph.", "اكتب نصوص الكتابة بالأقسام السبعة كلها وبأرقام صحيحة من الرسم البياني.", "SA-Texte mit allen 7 Abschnitten und korrekten Zahlen aus der Grafik schreiben."),
        T("Take notes with abbreviations and arrows during lecture drills.", "دوّن الملاحظات بالاختصارات والأسهم أثناء تمارين المحاضرات.", "Bei Vorlesungsübungen mit Abkürzungen und Pfeilen mitschreiben."),
        T("Record all 7 speaking tasks with the real timers.", "سجّل مهام المحادثة السبع كلها بالمؤقتات الحقيقية.", "Alle 7 Sprechaufgaben mit den echten Zeiten aufnehmen."),
        T("Always include a paragraph about Jordan (Heimatland).", "أضف دائمًا فقرة عن الأردن (البلد الأم).", "Immer einen Absatz zu Jordanien (Heimatland) einbauen.")
      ],
      route: "#/testdaf/sa" },
    { id: "rm-tdn5", stage: "TDN5",
      title: T("TDN 5 – top level", "TDN 5 – المستوى الأعلى", "TDN 5 – Spitzenniveau"),
      goal: T("Use academic style: nominal style, precise connectors and full mock exams under time pressure.", "استخدام الأسلوب الأكاديمي: الأسلوب الاسمي، وأدوات الربط الدقيقة، واختبارات تجريبية كاملة تحت ضغط الوقت.", "Wissenschaftssprache nutzen: Nominalstil, präzise Konnektoren, komplette Modelltests unter Zeitdruck."),
      steps: [
        T("Turn weil/dass clauses into nominal phrases (aufgrund des …, infolge der …).", "حوّل جمل weil/dass إلى عبارات اسمية (aufgrund des … و infolge der …).", "weil-/dass-Sätze in Nominalphrasen umformen (aufgrund des …, infolge der …)."),
        T("Use at least 8 different high-register connectors in each SA text.", "استخدم 8 أدوات ربط مختلفة على الأقل من المستوى الرفيع في كل نص كتابي.", "In jedem SA-Text mindestens 8 verschiedene gehobene Konnektoren verwenden."),
        T("Do a full mock exam every two weeks and compare your estimated TDN.", "أجرِ اختبارًا تجريبيًا كاملًا كل أسبوعين وقارن مستوى TDN المقدَّر.", "Alle zwei Wochen einen kompletten Modelltest machen und die geschätzte TDN vergleichen."),
        T("Use the official free sample tests as a final check.", "استخدم نماذج الاختبار الرسمية المجانية كاختبار أخير.", "Die offiziellen kostenlosen Modelltests als letzten Check nutzen.")
      ],
      route: "#/testdaf/mock" }
  ];

  /* ------------------------------------------------------------------ TRAP */
  var trap = [
    { id: "trap-wasser", level: "B2", title: "Wasser als knappe Ressource in Jordanien", minutes: 10,
      text: P(
        "Jordanien gehört zu den wasserärmsten Ländern der Welt. Die jährlichen Niederschläge sind in weiten Teilen des Landes gering, und große Flüsse gibt es kaum. Ein Großteil des Trinkwassers stammt daher aus Grundwasserleitern, die sich nur sehr langsam wieder auffüllen. Fachleute warnen seit Jahren, dass diesen Reserven mehr Wasser entnommen wird, als auf natürlichem Weg nachfließen kann.",
        "Hinzu kommt, dass die Bevölkerung in den vergangenen Jahrzehnten deutlich gewachsen ist. Vor allem in Amman und Zarqa ist der Bedarf an Wasser für Haushalte gestiegen. In vielen Wohnvierteln wird Wasser nicht ununterbrochen geliefert, sondern an bestimmten Tagen der Woche. Die Familien speichern es in Tanks auf den Dächern, um die übrigen Tage zu überbrücken.",
        "Die Landwirtschaft verbraucht nach wie vor einen erheblichen Teil des verfügbaren Wassers, obwohl sie wirtschaftlich eine geringere Rolle spielt als der Dienstleistungssektor. Moderne Tropfbewässerung kann den Verbrauch senken, sie ist jedoch mit hohen Anfangskosten verbunden. Nicht alle Landwirte können sich eine solche Umstellung leisten.",
        "Als langfristige Lösung gilt die Meerwasserentsalzung am Golf von Akaba. Das gewonnene Wasser müsste allerdings über mehrere hundert Kilometer in die höher gelegenen Städte im Norden gepumpt werden, was viel Energie erfordert. Kritiker geben zu bedenken, dass die Entsalzung allein das Problem nicht lösen kann, solange Leitungsnetze undicht sind und Wasser auf dem Weg zum Verbraucher verloren geht.",
        "Auch an Hochschulen wird das Thema intensiv erforscht. Studierende der Ingenieurwissenschaften entwickeln beispielsweise Systeme, mit denen Grauwasser aus Waschbecken für die Bewässerung von Grünflächen genutzt werden kann."
      ),
      items: [
        { s: "In Jordanien gibt es nur wenige große Flüsse.", a: "J", ev: "große Flüsse gibt es kaum", trap: "Paraphrase",
          why: T("'kaum' (hardly any) means the same as 'nur wenige' (only a few).", "كلمة kaum (بالكاد) تعني الشيء نفسه الذي تعنيه nur wenige (قليل فقط).", "„kaum“ bedeutet dasselbe wie „nur wenige“.") },
        { s: "Die Grundwasservorräte füllen sich schnell wieder auf.", a: "N", ev: "die sich nur sehr langsam wieder auffüllen", trap: "Negation",
          why: T("The text says 'very slowly', which is the opposite of 'quickly'.", "يقول النص «ببطء شديد»، وهذا عكس «بسرعة».", "Der Text sagt „sehr langsam“ – das Gegenteil von „schnell“.") },
        { s: "In allen Wohnvierteln Ammans steht täglich Wasser zur Verfügung.", a: "N", ev: "In vielen Wohnvierteln wird Wasser nicht ununterbrochen geliefert, sondern an bestimmten Tagen der Woche.", trap: "Quantor",
          why: T("The text says water comes only on certain days in many districts, so 'every day in all districts' is wrong.", "يقول النص إن الماء يصل في أيام محددة فقط في كثير من الأحياء، لذا فعبارة «يوميًا في جميع الأحياء» خاطئة.", "Laut Text kommt das Wasser in vielen Vierteln nur an bestimmten Tagen – „täglich in allen“ ist also falsch.") },
        { s: "Die Landwirtschaft ist der wichtigste Wirtschaftszweig Jordaniens.", a: "N", ev: "obwohl sie wirtschaftlich eine geringere Rolle spielt als der Dienstleistungssektor", trap: "Vergleich",
          why: T("Agriculture uses a lot of water, but economically it is less important than services.", "تستهلك الزراعة كثيرًا من الماء، لكنها اقتصاديًا أقل أهمية من قطاع الخدمات.", "Die Landwirtschaft verbraucht viel Wasser, ist wirtschaftlich aber weniger wichtig als der Dienstleistungssektor.") },
        { s: "Tropfbewässerung kann den Wasserverbrauch reduzieren.", a: "J", ev: "Moderne Tropfbewässerung kann den Verbrauch senken", trap: "Paraphrase",
          why: T("'senken' and 'reduzieren' are synonyms, and both sentences use 'kann'.", "الفعلان senken و reduzieren مترادفان، والجملتان تستخدمان kann.", "„senken“ und „reduzieren“ sind Synonyme, beide Sätze verwenden „kann“.") },
        { s: "Der Staat finanziert den Landwirten die Umstellung auf Tropfbewässerung.", a: "T", ev: "Der Text sagt nicht, ob der Staat die Umstellung finanziell unterstützt.", trap: "plausibel, aber nicht genannt",
          why: T("The text mentions high costs, but says nothing about state support.", "يذكر النص التكاليف العالية، لكنه لا يقول شيئًا عن دعم الدولة.", "Der Text nennt hohe Kosten, sagt aber nichts über staatliche Hilfe.") },
        { s: "Der Transport des entsalzten Wassers in den Norden ist energieintensiv.", a: "J", ev: "was viel Energie erfordert", trap: "Paraphrase",
          why: T("'energieintensiv' is a compact paraphrase of 'requires a lot of energy'.", "كلمة energieintensiv صياغة مختصرة لعبارة «يحتاج إلى طاقة كبيرة».", "„energieintensiv“ ist eine Kurzform von „erfordert viel Energie“.") },
        { s: "Das Grauwasser-System der Studierenden wird bereits in ganz Amman eingesetzt.", a: "T", ev: "Der Text sagt nicht, ob die Systeme schon außerhalb der Hochschule genutzt werden.", trap: "Übergeneralisierung",
          why: T("The text only says students are developing such systems; their use in the city is not mentioned.", "يقول النص فقط إن الطلبة يطوّرون مثل هذه الأنظمة، ولا يذكر استخدامها في المدينة.", "Der Text sagt nur, dass Studierende solche Systeme entwickeln; ein Einsatz in der Stadt wird nicht erwähnt.") }
      ] },

    { id: "trap-lernplattform", level: "B2", title: "Digitale Lernplattformen im Studium", minutes: 10,
      text: P(
        "Seit einigen Jahren nutzen fast alle Hochschulen digitale Lernplattformen. Lehrende stellen dort Folien, Literaturlisten und Übungsaufgaben bereit, und Studierende können ihre Hausarbeiten online einreichen. Viele Universitäten haben diese Systeme bereits vor der Pandemie eingeführt, haben ihre Nutzung aber in dieser Zeit stark ausgeweitet.",
        "Eine Befragung an einer mittelgroßen Universität ergab, dass die meisten Studierenden die Plattform mehrmals pro Woche aufrufen. Besonders geschätzt wird die Möglichkeit, Vorlesungsaufzeichnungen anzusehen. Wer eine Sitzung verpasst hat, kann den Stoff auf diese Weise nachholen. Einige Befragte gaben allerdings an, dass sie seltener in die Vorlesung gehen, seit die Aufzeichnungen verfügbar sind.",
        "Ob die Aufzeichnungen zu schlechteren Prüfungsergebnissen führen, ist umstritten. Zwar schneiden Studierende, die häufig fehlen, im Durchschnitt schlechter ab. Daraus lässt sich jedoch nicht ohne Weiteres schließen, dass das Fehlen die Ursache ist. Möglicherweise arbeiten diese Studierenden neben dem Studium mehr oder haben andere Verpflichtungen.",
        "Lehrende sehen die Plattformen überwiegend positiv, beklagen aber den zusätzlichen Aufwand. Materialien müssen digital aufbereitet, Foren betreut und Fragen per Nachricht beantwortet werden. Mehrere Hochschulen bieten deshalb Schulungen an, in denen Lehrende lernen, Online-Aufgaben effizient zu gestalten.",
        "Für internationale Studierende haben die Plattformen einen besonderen Vorteil: Sie können Fachbegriffe in Ruhe nachschlagen und schwierige Passagen einer Vorlesung mehrfach anhören. Gerade in den ersten Semestern erleichtert dies den Einstieg in ein Studium in einer Fremdsprache. Den direkten Austausch im Hörsaal ersetzen die Aufzeichnungen nach Ansicht vieler Lehrender jedoch nicht."
      ),
      items: [
        { s: "Die meisten Hochschulen haben ihre Lernplattformen erst während der Pandemie eingeführt.", a: "N", ev: "Viele Universitäten haben diese Systeme bereits vor der Pandemie eingeführt", trap: "Zeitangabe",
          why: T("The systems existed before the pandemic; only their use grew during it.", "كانت الأنظمة موجودة قبل الجائحة، وإنما توسّع استخدامها خلالها.", "Die Systeme gab es schon vor der Pandemie; nur ihre Nutzung wuchs in dieser Zeit.") },
        { s: "Studierende können über die Plattform Hausarbeiten abgeben.", a: "J", ev: "Studierende können ihre Hausarbeiten online einreichen", trap: "Paraphrase",
          why: T("'abgeben' and 'einreichen' mean the same here.", "الفعلان abgeben و einreichen بالمعنى نفسه هنا.", "„abgeben“ und „einreichen“ bedeuten hier dasselbe.") },
        { s: "Alle befragten Studierenden besuchen die Vorlesung seltener, seit es Aufzeichnungen gibt.", a: "N", ev: "Einige Befragte gaben allerdings an, dass sie seltener in die Vorlesung gehen", trap: "Quantor",
          why: T("The text says 'some', not 'all'.", "يقول النص «بعض» وليس «جميع».", "Im Text steht „einige“, nicht „alle“.") },
        { s: "Häufiges Fehlen ist nachweislich die Ursache für schlechtere Noten.", a: "N", ev: "Daraus lässt sich jedoch nicht ohne Weiteres schließen, dass das Fehlen die Ursache ist.", trap: "Kausalität vs. Korrelation",
          why: T("The text shows a correlation and explicitly warns against concluding a cause.", "يبيّن النص وجود ارتباط، ويحذّر صراحةً من استنتاج علاقة سببية.", "Der Text zeigt einen Zusammenhang und warnt ausdrücklich davor, daraus eine Ursache abzuleiten.") },
        { s: "Studierende, die oft fehlen, erzielen durchschnittlich schwächere Ergebnisse.", a: "J", ev: "Zwar schneiden Studierende, die häufig fehlen, im Durchschnitt schlechter ab.", trap: "Paraphrase",
          why: T("This is only the correlation, which the text does confirm.", "هذا هو الارتباط فقط، والنص يؤكده فعلًا.", "Das ist nur der Zusammenhang, und den bestätigt der Text.") },
        { s: "Lehrende erhalten für die Betreuung der Foren eine zusätzliche Bezahlung.", a: "T", ev: "Der Text sagt nicht, ob Lehrende für den Mehraufwand bezahlt werden.", trap: "plausibel, aber nicht genannt",
          why: T("Extra work is mentioned, extra pay is not.", "يُذكر العمل الإضافي، أما الأجر الإضافي فلا يُذكر.", "Mehrarbeit wird erwähnt, zusätzliche Bezahlung nicht.") },
        { s: "Internationale Studierende können schwierige Vorlesungsteile wiederholt anhören.", a: "J", ev: "schwierige Passagen einer Vorlesung mehrfach anhören", trap: "Paraphrase",
          why: T("'wiederholt' = 'mehrfach', 'Vorlesungsteile' = 'Passagen einer Vorlesung'.", "wiederholt تعني mehrfach، و Vorlesungsteile تعني Passagen einer Vorlesung.", "„wiederholt“ = „mehrfach“, „Vorlesungsteile“ = „Passagen einer Vorlesung“.") },
        { s: "Die Teilnahme an den Schulungen ist für Lehrende verpflichtend.", a: "T", ev: "Der Text sagt nicht, ob die Schulungen freiwillig oder verpflichtend sind.", trap: "Modalität",
          why: T("The text says universities offer training; it does not say teachers must attend.", "يقول النص إن الجامعات تقدّم دورات تدريبية، ولا يقول إن الحضور إلزامي.", "Der Text sagt, dass Schulungen angeboten werden – nicht, dass man teilnehmen muss.") }
      ] },

    { id: "trap-mobilitaet", level: "C1", title: "Akademische Mobilität: Was bringt ein Auslandsaufenthalt?", minutes: 12,
      text: P(
        "Ein Studienaufenthalt im Ausland gilt heute vielfach als Bestandteil einer zeitgemäßen akademischen Ausbildung. Hochschulen werben mit Partnerschaften auf allen Kontinenten, und Förderorganisationen vergeben Stipendien, um möglichst vielen Studierenden einen solchen Aufenthalt zu ermöglichen. Einige Hochschulen im Nahen Osten haben ein Auslandsjahr sogar fest in ihre Studienpläne integriert, sodass es nicht mehr als freiwillige Zusatzleistung, sondern als regulärer Studienabschnitt gilt.",
        "Die Erwartungen an solche Programme sind hoch. Neben fachlichen Kenntnissen sollen die Teilnehmenden interkulturelle Kompetenzen erwerben und ihre Sprachkenntnisse verbessern. Empirische Untersuchungen bestätigen diese Erwartungen allerdings nur zum Teil. So verbessert sich die Sprachkompetenz vor allem dann deutlich, wenn die Studierenden außerhalb der Lehrveranstaltungen regelmäßig Kontakt zu Muttersprachlern haben. Wer seine Freizeit überwiegend mit Landsleuten verbringt, macht hingegen oft nur geringe Fortschritte.",
        "Umstritten ist auch der Einfluss auf die spätere Berufslaufbahn. Absolventinnen und Absolventen mit Auslandserfahrung finden zwar häufig schneller eine Stelle. Ob dies tatsächlich auf den Aufenthalt zurückzuführen ist, lässt sich jedoch schwer beurteilen, denn gerade besonders motivierte und leistungsstarke Studierende bewerben sich überdurchschnittlich oft um einen Platz im Ausland.",
        "Nicht zu unterschätzen sind schließlich die Herausforderungen. Viele Studierende berichten in den ersten Wochen von Orientierungsschwierigkeiten, etwa bei der Wohnungssuche oder im Umgang mit Behörden. Hochschulen, die ihre Austauschstudierenden durch Tutorenprogramme begleiten, verzeichnen nach eigenen Angaben deutlich weniger Studienabbrüche. Fachleute empfehlen daher, Betreuungsangebote nicht als Luxus, sondern als notwendige Investition zu betrachten."
      ),
      items: [
        { s: "An manchen Hochschulen im Nahen Osten ist das Auslandsjahr ein fester Teil des Studiums.", a: "J", ev: "Einige Hochschulen im Nahen Osten haben ein Auslandsjahr sogar fest in ihre Studienpläne integriert", trap: "Paraphrase",
          why: T("'manche' = 'einige', and 'fester Teil' = 'fest integriert'.", "manche تعني einige، و fester Teil تعني fest integriert.", "„manche“ = „einige“, „fester Teil“ = „fest integriert“.") },
        { s: "Untersuchungen belegen, dass Auslandsprogramme alle Erwartungen erfüllen.", a: "N", ev: "Empirische Untersuchungen bestätigen diese Erwartungen allerdings nur zum Teil.", trap: "Quantor",
          why: T("'only partly' contradicts 'all expectations'.", "عبارة «جزئيًا فقط» تناقض «جميع التوقعات».", "„nur zum Teil“ widerspricht „alle Erwartungen“.") },
        { s: "Regelmäßiger Kontakt zu Muttersprachlern begünstigt den Spracherwerb.", a: "J", ev: "So verbessert sich die Sprachkompetenz vor allem dann deutlich, wenn die Studierenden außerhalb der Lehrveranstaltungen regelmäßig Kontakt zu Muttersprachlern haben.", trap: "Paraphrase",
          why: T("The condition 'wenn … Kontakt' is turned into a general statement with the same meaning.", "تحوّل الشرط wenn … Kontakt إلى عبارة عامة بالمعنى نفسه.", "Die Bedingung „wenn … Kontakt“ wird als allgemeine Aussage mit gleicher Bedeutung formuliert.") },
        { s: "Der Auslandsaufenthalt ist erwiesenermaßen der Grund für den schnelleren Berufseinstieg.", a: "N", ev: "Ob dies tatsächlich auf den Aufenthalt zurückzuführen ist, lässt sich jedoch schwer beurteilen", trap: "Kausalität vs. Korrelation",
          why: T("The text says the cause is hard to judge, so 'proven' is wrong.", "يقول النص إن السبب يصعب الحكم عليه، لذا فكلمة «ثابت» خاطئة.", "Laut Text ist die Ursache schwer zu beurteilen – „erwiesenermaßen“ ist also falsch.") },
        { s: "Wer im Ausland vor allem mit Landsleuten zusammen ist, macht sprachlich keinerlei Fortschritte.", a: "N", ev: "macht hingegen oft nur geringe Fortschritte", trap: "Übergeneralisierung",
          why: T("'small progress' is not 'no progress at all'.", "«تقدّم ضئيل» ليس «لا تقدّم على الإطلاق».", "„geringe Fortschritte“ sind nicht „keinerlei Fortschritte“.") },
        { s: "Stipendien für Auslandsaufenthalte werden vor allem nach Noten vergeben.", a: "T", ev: "Der Text sagt nicht, nach welchen Kriterien Stipendien vergeben werden.", trap: "plausibel, aber nicht genannt",
          why: T("Scholarships are mentioned, but not how they are awarded.", "تُذكر المنح الدراسية، لكن لا يُذكر كيف تُمنح.", "Stipendien werden erwähnt, aber nicht ihre Vergabekriterien.") },
        { s: "Hochschulen mit Tutorenprogrammen melden weniger Studienabbrüche.", a: "J", ev: "verzeichnen nach eigenen Angaben deutlich weniger Studienabbrüche", trap: "Paraphrase",
          why: T("'melden' matches 'nach eigenen Angaben verzeichnen'.", "الفعل melden يطابق nach eigenen Angaben verzeichnen.", "„melden“ entspricht „nach eigenen Angaben verzeichnen“.") },
        { s: "Die Wohnungssuche ist in Deutschland schwieriger als in anderen Ländern.", a: "T", ev: "Der Text nennt kein bestimmtes Land und vergleicht keine Länder.", trap: "Zusatzinformation (Ort)",
          why: T("Housing problems are mentioned in general; Germany and a comparison are not mentioned.", "تُذكر مشكلات السكن بشكل عام، ولا تُذكر ألمانيا ولا أي مقارنة.", "Wohnungsprobleme werden allgemein genannt; Deutschland und ein Vergleich kommen nicht vor.") }
      ] },

    { id: "trap-schlaf", level: "C1", title: "Schlaf und Gedächtnis", minutes: 12,
      text: P(
        "Dass Schlaf für die Gesundheit wichtig ist, bestreitet heute kaum jemand. Weniger bekannt ist, welche Rolle er für das Lernen spielt. In der Gedächtnisforschung hat sich in den letzten Jahrzehnten die Auffassung durchgesetzt, dass das Gehirn während des Schlafs neu erworbene Informationen nicht einfach speichert, sondern aktiv verarbeitet. Inhalte, die tagsüber aufgenommen wurden, werden dabei gewissermaßen erneut abgespielt und in bestehende Wissensnetze eingeordnet.",
        "In typischen Experimenten lernen Versuchspersonen am Abend Wortpaare oder Bewegungsabläufe. Eine Gruppe schläft anschließend, eine andere bleibt wach. Am folgenden Tag erinnert sich die ausgeschlafene Gruppe in der Regel an mehr Inhalte. Allerdings fällt der Effekt je nach Art des Lernstoffs unterschiedlich stark aus: Bei Faktenwissen ist er gut belegt, bei komplexen Problemlöseaufgaben sind die Befunde weniger eindeutig.",
        "Für Studierende ergibt sich daraus eine unbequeme Konsequenz. Die verbreitete Strategie, vor einer Prüfung die ganze Nacht durchzulernen, kann kontraproduktiv sein, weil gerade jene Phase ausfällt, in der das Gelernte gefestigt würde. Wer dagegen über mehrere Tage verteilt lernt und ausreichend schläft, behält den Stoff Studien zufolge länger.",
        "Manche Forschende gehen noch weiter und untersuchen, ob sich die Gedächtnisbildung im Schlaf gezielt verstärken lässt, etwa durch leise Töne, die mit dem Lernstoff verknüpft wurden. Solche Verfahren befinden sich jedoch noch im experimentellen Stadium. Vor übertriebenen Erwartungen wird ausdrücklich gewarnt: Ein Ersatz für eigenständiges Lernen sei der Schlaf keineswegs.",
        "Offen bleibt auch, wie viel Schlaf der Einzelne benötigt. Der Bedarf schwankt von Mensch zu Mensch erheblich und verändert sich zudem im Laufe des Lebens."
      ),
      items: [
        { s: "Nach heutiger Auffassung verarbeitet das Gehirn im Schlaf neue Informationen aktiv.", a: "J", ev: "dass das Gehirn während des Schlafs neu erworbene Informationen nicht einfach speichert, sondern aktiv verarbeitet", trap: "Paraphrase",
          why: T("This is the view that 'has become accepted' in memory research.", "هذا هو الرأي الذي «ساد» في أبحاث الذاكرة.", "Das ist die Auffassung, die sich in der Gedächtnisforschung „durchgesetzt“ hat.") },
        { s: "Der positive Effekt des Schlafs ist für alle Arten von Lernstoff gleich gut nachgewiesen.", a: "N", ev: "Allerdings fällt der Effekt je nach Art des Lernstoffs unterschiedlich stark aus", trap: "Übergeneralisierung",
          why: T("The effect differs: clear for facts, less clear for complex problem solving.", "يختلف التأثير: واضح في المعارف الحقائقية، وأقل وضوحًا في حل المشكلات المعقدة.", "Der Effekt ist unterschiedlich: klar bei Fakten, weniger klar bei komplexen Aufgaben.") },
        { s: "In den Experimenten werden die Versuchspersonen am frühen Morgen getestet.", a: "T", ev: "Der Text sagt nur „am folgenden Tag“, aber nicht, zu welcher Uhrzeit getestet wird.", trap: "Zeitangabe",
          why: T("'the next day' does not tell us the time of day.", "عبارة «في اليوم التالي» لا تحدد وقت الاختبار في اليوم.", "„am folgenden Tag“ nennt keine Uhrzeit.") },
        { s: "Die ganze Nacht vor einer Prüfung zu lernen, kann schaden.", a: "J", ev: "kann kontraproduktiv sein", trap: "Modalität",
          why: T("Both sentences use 'kann' (possibility), not 'always'.", "الجملتان تستخدمان kann (الإمكان)، وليس «دائمًا».", "Beide Sätze verwenden „kann“ (Möglichkeit), nicht „immer“.") },
        { s: "Wer verteilt lernt und genug schläft, behält den Stoff laut Studien länger.", a: "J", ev: "Wer dagegen über mehrere Tage verteilt lernt und ausreichend schläft, behält den Stoff Studien zufolge länger.", trap: "Paraphrase",
          why: T("'laut Studien' = 'Studien zufolge', 'genug' = 'ausreichend'.", "laut Studien تعني Studien zufolge، و genug تعني ausreichend.", "„laut Studien“ = „Studien zufolge“, „genug“ = „ausreichend“.") },
        { s: "Verfahren mit leisen Tönen werden bereits routinemäßig zur Prüfungsvorbereitung eingesetzt.", a: "N", ev: "Solche Verfahren befinden sich jedoch noch im experimentellen Stadium.", trap: "Zeitangabe",
          why: T("'still experimental' contradicts 'already routine'.", "عبارة «لا تزال تجريبية» تناقض «تُستخدم بشكل روتيني».", "„noch im experimentellen Stadium“ widerspricht „bereits routinemäßig“.") },
        { s: "Forschende halten Schlaf für einen Ersatz für eigenständiges Lernen.", a: "N", ev: "Ein Ersatz für eigenständiges Lernen sei der Schlaf keineswegs.", trap: "Negation",
          why: T("'keineswegs' (by no means) is a strong negation.", "كلمة keineswegs (بأي حال من الأحوال) نفي قوي.", "„keineswegs“ ist eine starke Verneinung.") },
        { s: "Ältere Menschen brauchen weniger Schlaf als junge.", a: "T", ev: "Der Text sagt nur, dass sich der Schlafbedarf im Laufe des Lebens verändert, aber nicht, in welche Richtung.", trap: "plausibel, aber nicht genannt",
          why: T("The need changes over life, but the text does not say whether it increases or decreases.", "تتغيّر الحاجة إلى النوم مع العمر، لكن النص لا يقول إن كانت تزيد أو تنقص.", "Der Bedarf verändert sich, aber der Text sagt nicht, ob er steigt oder sinkt.") }
      ] },

    { id: "trap-hitzeinsel", level: "C1", title: "Städtische Wärmeinseln", minutes: 12,
      text: P(
        "In dicht bebauten Städten ist es im Sommer oft spürbar wärmer als im ländlichen Umland. Dieses Phänomen wird als städtische Wärmeinsel bezeichnet. Verantwortlich dafür sind vor allem versiegelte Flächen wie Asphalt und Beton, die tagsüber Sonnenenergie aufnehmen und sie nachts nur langsam wieder abgeben. Hinzu kommen Abwärme aus Verkehr und Klimaanlagen sowie eine eingeschränkte Luftzirkulation zwischen hohen Gebäuden.",
        "Besonders ausgeprägt ist der Unterschied in den Nachtstunden. Während sich das Umland nach Sonnenuntergang rasch abkühlt, bleibt die Temperatur in den Innenstädten hoch. Für die Gesundheit ist das problematisch, denn der Körper kann sich in warmen Nächten schlechter erholen. Als besonders gefährdet gelten ältere Menschen, Kleinkinder sowie Personen mit Herz-Kreislauf-Erkrankungen.",
        "Stadtplanerinnen und Stadtplaner setzen inzwischen auf eine Reihe von Gegenmaßnahmen. Begrünte Dächer und Fassaden, zusätzliche Bäume und Wasserflächen können die Umgebungstemperatur senken. Helle Baumaterialien reflektieren mehr Sonnenlicht als dunkle und heizen sich deshalb weniger auf. Auch sogenannte Frischluftschneisen, also unbebaute Korridore, durch die kühlere Luft aus dem Umland in die Stadt strömt, gewinnen an Bedeutung.",
        "In Regionen mit Wassermangel stoßen manche dieser Maßnahmen allerdings an Grenzen. Bäume und Grünflächen müssen bewässert werden, was in trockenen Städten wie Amman sorgfältig abgewogen werden muss. Dort wird deshalb verstärkt mit Pflanzen experimentiert, die mit wenig Wasser auskommen, sowie mit traditionellen Bauweisen, etwa dicken Mauern und schattigen Innenhöfen.",
        "Ob sich die Maßnahmen langfristig auszahlen, hängt nicht zuletzt davon ab, wie konsequent sie umgesetzt werden. Einzelne Projekte zeigen Wirkung, doch für eine spürbare Abkühlung ganzer Stadtteile sind koordinierte Konzepte erforderlich."
      ),
      items: [
        { s: "Versiegelte Flächen nehmen tagsüber Wärme auf und geben sie nachts langsam ab.", a: "J", ev: "die tagsüber Sonnenenergie aufnehmen und sie nachts nur langsam wieder abgeben", trap: "Paraphrase",
          why: T("'Wärme' paraphrases 'Sonnenenergie'; the rest is the same.", "كلمة Wärme صياغة أخرى لـ Sonnenenergie، والباقي متطابق.", "„Wärme“ umschreibt „Sonnenenergie“, der Rest ist gleich.") },
        { s: "Der Temperaturunterschied zwischen Stadt und Umland ist mittags am größten.", a: "N", ev: "Besonders ausgeprägt ist der Unterschied in den Nachtstunden.", trap: "Zeitangabe",
          why: T("The difference is largest at night, not at midday.", "الفرق يكون أكبر في الليل، لا عند الظهيرة.", "Der Unterschied ist nachts am größten, nicht mittags.") },
        { s: "Die Zahl der hitzebedingten Todesfälle in Großstädten steigt jedes Jahr.", a: "T", ev: "Der Text nennt Risikogruppen, aber keine Zahlen oder Entwicklungen zu Todesfällen.", trap: "plausibel, aber nicht genannt",
          why: T("Health risks are mentioned, but no data about deaths.", "تُذكر المخاطر الصحية، لكن لا توجد بيانات عن الوفيات.", "Gesundheitsrisiken werden genannt, aber keine Daten zu Todesfällen.") },
        { s: "Dunkle Baumaterialien erwärmen sich stärker als helle.", a: "J", ev: "Helle Baumaterialien reflektieren mehr Sonnenlicht als dunkle und heizen sich deshalb weniger auf.", trap: "Umkehrung (Paraphrase)",
          why: T("If light materials heat up less, dark ones heat up more: same fact, reversed comparison.", "إذا كانت المواد الفاتحة تسخن أقل، فالمواد الداكنة تسخن أكثر: المعلومة نفسها بمقارنة معكوسة.", "Wenn helle Materialien sich weniger aufheizen, heizen dunkle sich stärker auf – gleiche Aussage, umgekehrter Vergleich.") },
        { s: "In wasserarmen Regionen lassen sich alle Begrünungsmaßnahmen problemlos umsetzen.", a: "N", ev: "In Regionen mit Wassermangel stoßen manche dieser Maßnahmen allerdings an Grenzen.", trap: "Negation",
          why: T("The text says some measures reach their limits there.", "يقول النص إن بعض الإجراءات تصل هناك إلى حدودها.", "Laut Text stoßen manche Maßnahmen dort an Grenzen.") },
        { s: "Traditionelle Bauweisen sind in Amman gesetzlich vorgeschrieben.", a: "T", ev: "Der Text sagt nur, dass mit traditionellen Bauweisen experimentiert wird, nicht, dass sie vorgeschrieben sind.", trap: "Modalität",
          why: T("'experimenting' is not 'required by law'.", "«التجريب» ليس «إلزامًا قانونيًا».", "„experimentieren“ ist nicht „gesetzlich vorschreiben“.") },
        { s: "Einzelne Projekte reichen aus, um ganze Stadtteile spürbar abzukühlen.", a: "N", ev: "doch für eine spürbare Abkühlung ganzer Stadtteile sind koordinierte Konzepte erforderlich", trap: "Übergeneralisierung",
          why: T("Single projects help, but whole districts need coordinated concepts.", "المشروعات المنفردة مفيدة، لكن الأحياء الكاملة تحتاج إلى خطط منسّقة.", "Einzelprojekte wirken, aber ganze Stadtteile brauchen koordinierte Konzepte.") },
        { s: "Über unbebaute Korridore kann kühlere Luft aus dem Umland in die Stadt gelangen.", a: "J", ev: "unbebaute Korridore, durch die kühlere Luft aus dem Umland in die Stadt strömt", trap: "Paraphrase",
          why: T("'gelangen' paraphrases 'strömen'.", "الفعل gelangen صياغة أخرى لـ strömen.", "„gelangen“ umschreibt „strömen“.") }
      ] }
  ];

  /* -------------------------------------------------------------------- HV */
  var hv = {
    signals: [
      { de: "erstens", fn: T("introduces the first point of a list", "يقدّم النقطة الأولى في قائمة", "leitet den ersten Punkt einer Aufzählung ein"), cat: "Struktur" },
      { de: "zunächst", fn: T("introduces the first step or topic", "يقدّم الخطوة أو الموضوع الأول", "leitet den ersten Schritt oder das erste Thema ein"), cat: "Struktur" },
      { de: "anschließend", fn: T("introduces the next step", "يقدّم الخطوة التالية", "leitet den nächsten Schritt ein"), cat: "Struktur" },
      { de: "im Folgenden", fn: T("announces what comes next in the talk", "يعلن ما سيأتي لاحقًا في المحاضرة", "kündigt an, was im Vortrag folgt"), cat: "Struktur" },
      { de: "ich komme nun zu", fn: T("marks a change to a new point", "يشير إلى الانتقال إلى نقطة جديدة", "markiert den Wechsel zu einem neuen Punkt"), cat: "Struktur" },
      { de: "ein weiterer Aspekt ist", fn: T("adds another point", "يضيف نقطة أخرى", "fügt einen weiteren Punkt hinzu"), cat: "Struktur" },
      { de: "ich gliedere meinen Vortrag in", fn: T("gives the structure of the lecture – note the number of parts", "يعرض بنية المحاضرة – دوّن عدد الأجزاء", "nennt die Gliederung – Anzahl der Teile notieren"), cat: "Struktur" },
      { de: "im Gegensatz dazu", fn: T("introduces a contrast", "يقدّم تناقضًا أو مقابلة", "leitet einen Gegensatz ein"), cat: "Kontrast" },
      { de: "allerdings", fn: T("introduces a restriction or objection", "يقدّم استدراكًا أو اعتراضًا", "leitet eine Einschränkung ein"), cat: "Kontrast" },
      { de: "dagegen", fn: T("introduces the opposite side", "يقدّم الجانب المقابل", "leitet die Gegenseite ein"), cat: "Kontrast" },
      { de: "jedoch", fn: T("introduces a contrast (formal 'but')", "يقدّم مقابلة (بمعنى «لكن» بصيغة رسمية)", "leitet einen Gegensatz ein (formell für „aber“)"), cat: "Kontrast" },
      { de: "zwar … aber", fn: T("concedes a point, then contradicts it – the important part follows 'aber'", "يعترف بنقطة ثم يستدرك عليها – المهم يأتي بعد aber", "räumt etwas ein und widerspricht dann – das Wichtige folgt nach „aber“"), cat: "Kontrast" },
      { de: "einerseits … andererseits", fn: T("presents two sides of an issue", "يعرض جانبين لقضية واحدة", "stellt zwei Seiten eines Themas dar"), cat: "Kontrast" },
      { de: "deshalb", fn: T("introduces a consequence", "يقدّم نتيجة", "leitet eine Folge ein"), cat: "Grund/Folge" },
      { de: "das liegt daran, dass", fn: T("introduces a reason", "يقدّم سببًا", "leitet einen Grund ein"), cat: "Grund/Folge" },
      { de: "infolgedessen", fn: T("introduces a result (formal)", "يقدّم نتيجة (بصيغة رسمية)", "leitet eine Folge ein (formell)"), cat: "Grund/Folge" },
      { de: "das führt dazu, dass", fn: T("describes an effect", "يصف أثرًا", "beschreibt eine Wirkung"), cat: "Grund/Folge" },
      { de: "aus diesem Grund", fn: T("refers back to a reason and gives the consequence", "يعود إلى سبب سابق ويذكر النتيجة", "verweist auf einen Grund und nennt die Folge"), cat: "Grund/Folge" },
      { de: "zum Beispiel", fn: T("introduces an example", "يقدّم مثالًا", "leitet ein Beispiel ein"), cat: "Beispiel" },
      { de: "etwa", fn: T("introduces an example (= for instance)", "يقدّم مثالًا (بمعنى «مثلًا»)", "leitet ein Beispiel ein (= zum Beispiel)"), cat: "Beispiel" },
      { de: "beispielsweise", fn: T("introduces an example", "يقدّم مثالًا", "leitet ein Beispiel ein"), cat: "Beispiel" },
      { de: "das heißt", fn: T("explains or defines what was just said", "يشرح أو يعرّف ما قيل للتوّ", "erklärt oder definiert das Gesagte"), cat: "Beispiel" },
      { de: "also", fn: T("explains in other words or draws a conclusion", "يشرح بكلمات أخرى أو يستخلص نتيجة", "erklärt mit anderen Worten oder zieht einen Schluss"), cat: "Beispiel" },
      { de: "zusammenfassend", fn: T("introduces the summary – often the answer to a question", "يقدّم الخلاصة – وغالبًا ما تكون فيها إجابة سؤال", "leitet die Zusammenfassung ein – oft steckt hier eine Antwort"), cat: "Zusammenfassung" },
      { de: "kurz gesagt", fn: T("gives the main idea in one sentence", "يقدّم الفكرة الرئيسة في جملة واحدة", "nennt die Hauptaussage in einem Satz"), cat: "Zusammenfassung" },
      { de: "insgesamt", fn: T("gives an overall result", "يقدّم نتيجة إجمالية", "nennt ein Gesamtergebnis"), cat: "Zusammenfassung" },
      { de: "abschließend", fn: T("introduces the last point or the conclusion", "يقدّم النقطة الأخيرة أو الخاتمة", "leitet den letzten Punkt oder den Schluss ein"), cat: "Zusammenfassung" },
      { de: "zum Schluss", fn: T("marks the final part of the talk", "يشير إلى الجزء الأخير من المحاضرة", "markiert den letzten Teil des Vortrags"), cat: "Zusammenfassung" },
      { de: "entscheidend ist", fn: T("marks the most important point", "يشير إلى النقطة الأهم", "markiert den wichtigsten Punkt"), cat: "Wichtig" },
      { de: "ich möchte betonen, dass", fn: T("stresses a point – likely to be tested", "يؤكد نقطة – من المرجّح أن يُسأل عنها", "betont einen Punkt – wird oft abgefragt"), cat: "Wichtig" },
      { de: "vor allem", fn: T("highlights the main item", "يبرز العنصر الأساسي", "hebt das Wichtigste hervor"), cat: "Wichtig" },
      { de: "merken Sie sich", fn: T("tells you directly what to remember", "يخبرك مباشرةً بما يجب تذكّره", "sagt direkt, was man behalten soll"), cat: "Wichtig" },
      { de: "das wird oft übersehen", fn: T("introduces a surprising, important fact", "يقدّم حقيقة مهمة ومفاجئة", "leitet eine überraschende, wichtige Tatsache ein"), cat: "Wichtig" }
    ],
    shorthand: [
      { full: "zum Beispiel", short: "z. B.", en: "for example" },
      { full: "das heißt", short: "d. h.", en: "that is" },
      { full: "und so weiter", short: "usw.", en: "and so on" },
      { full: "ungefähr / circa", short: "ca.", en: "about, approximately" },
      { full: "Universität", short: "Uni", en: "university" },
      { full: "Studierende", short: "Stud.", en: "students" },
      { full: "Professor / Professorin", short: "Prof.", en: "professor" },
      { full: "Prozent", short: "%", en: "per cent" },
      { full: "Wintersemester", short: "WS", en: "winter semester" },
      { full: "Sommersemester", short: "SoSe", en: "summer semester" },
      { full: "führt zu / daraus folgt", short: "→", en: "leads to" },
      { full: "steigt / nimmt zu", short: "↑", en: "rises" },
      { full: "sinkt / nimmt ab", short: "↓", en: "falls" },
      { full: "mehr als", short: ">", en: "more than" },
      { full: "weniger als", short: "<", en: "less than" },
      { full: "gleich / entspricht", short: "=", en: "equals" },
      { full: "im Vergleich zu / gegenüber", short: "vs.", en: "compared with" },
      { full: "zwischen", short: "zw.", en: "between" },
      { full: "Jahrhundert", short: "Jh.", en: "century" },
      { full: "Entwicklung", short: "Entw.", en: "development" },
      { full: "Problem", short: "Probl.", en: "problem" },
      { full: "Information(en)", short: "Info(s)", en: "information" },
      { full: "Deutschland", short: "D", en: "Germany" },
      { full: "Jordanien", short: "JO", en: "Jordan" },
      { full: "wichtig", short: "!", en: "important" },
      { full: "Erdgeschoss", short: "EG", en: "ground floor" },
      { full: "Montag bis Freitag", short: "Mo–Fr", en: "Monday to Friday" },
      { full: "ohne", short: "o.", en: "without" }
    ],
    drills: [
      { id: "hv-bibliothek", title: "Durchsage: Änderungen in der Universitätsbibliothek", plays: 1, level: "B2", kind: "notes",
        transcript: "Liebe Studierende, hier eine wichtige Information Ihrer Universitätsbibliothek. Wegen Bauarbeiten im Erdgeschoss bleibt der Lesesaal vom 3. bis zum 14. März geschlossen. In dieser Zeit können Sie im ersten Stock arbeiten; dort stehen zusätzlich sechzig Arbeitsplätze zur Verfügung. Bitte beachten Sie außerdem, dass sich die Öffnungszeiten ändern: Montag bis Donnerstag ist die Bibliothek von 8 bis 20 Uhr geöffnet, am Freitag nur bis 14 Uhr. Am Wochenende bleibt sie geschlossen. Bücher, die Sie zurückgeben möchten, werfen Sie bitte in den Rückgabekasten am Haupteingang. Die Ausleihfrist für alle Medien wird automatisch um zwei Wochen verlängert, Sie müssen also nichts tun. Wer während der Bauarbeiten Fragen hat, wendet sich bitte an die Information im ersten Stock oder schreibt eine E-Mail an das Bibliotheksteam. Vielen Dank für Ihr Verständnis.",
        items: [
          { q: "Warum ist der Lesesaal geschlossen?", keys: ["bauarbeit", "umbau", "baustelle"], model: "Bauarbeiten im EG" },
          { q: "Bis wann bleibt der Lesesaal geschlossen?", keys: ["14. märz", "14.3", "14.03", "14 märz", "14. maerz"], model: "3.–14. März" },
          { q: "Wo kann man in dieser Zeit arbeiten?", keys: ["erste stock", "ersten stock", "1. stock", "1. og", "obergeschoss"], model: "1. Stock (+ 60 Plätze)" },
          { q: "Bis wie viel Uhr ist die Bibliothek freitags geöffnet?", keys: ["14 uhr", "14:00", "14.00", "14h", "bis 14"], model: "Fr bis 14 Uhr" },
          { q: "Was passiert mit der Ausleihfrist?", keys: ["verlänger", "zwei wochen", "2 wochen", "2 wo"], model: "autom. + 2 Wochen verlängert" }
        ] },
      { id: "hv-wohnheim", title: "Gespräch im International Office: Ein Zimmer für das Deutschlandjahr", plays: 1, level: "B2", kind: "notes",
        transcript: L(
          "A: Guten Tag, ich heiße Lina Haddad und komme im Rahmen des Deutschlandjahres aus Amman. Ich suche ein Zimmer für das Wintersemester.",
          "B: Herzlich willkommen! Haben Sie sich schon online für einen Wohnheimplatz beworben?",
          "A: Nein, noch nicht. Ich wusste nicht, dass das nötig ist.",
          "B: Das ist leider die Voraussetzung. Die Bewerbung läuft über das Portal des Studierendenwerks. Die Frist endet am 15. Juli.",
          "A: Oh, dann muss ich mich beeilen. Was kostet ein Zimmer ungefähr?",
          "B: Ein Einzelzimmer mit eigenem Bad kostet etwa 350 Euro im Monat, ein Zimmer in einer Wohngemeinschaft ist etwas günstiger, ungefähr 290 Euro. Nebenkosten und Internet sind bereits enthalten.",
          "A: Und muss ich eine Kaution bezahlen?",
          "B: Ja, zwei Monatsmieten. Die bekommen Sie beim Auszug zurück, wenn das Zimmer in Ordnung ist.",
          "A: Verstehe. Was mache ich, wenn ich keinen Platz bekomme?",
          "B: Dann empfehle ich Ihnen unsere Zimmerbörse. Dort bieten auch Privatpersonen Zimmer an. Außerdem gibt es in der ersten Woche eine Sprechstunde speziell für internationale Studierende, immer dienstags um zehn Uhr in Raum 104.",
          "A: Wunderbar, vielen Dank für die Hilfe!"
        ),
        items: [
          { q: "Was sucht Lina?", keys: ["zimmer", "wohnheim", "unterkunft", "wohnung"], model: "Zimmer / Wohnheimplatz fürs WS" },
          { q: "Bis wann muss sie sich bewerben?", keys: ["15. juli", "15.7", "15.07", "15 juli"], model: "bis 15. Juli (online, Studierendenwerk)" },
          { q: "Wie viel kostet ein Zimmer in einer WG?", keys: ["290"], model: "ca. 290 € inkl. NK" },
          { q: "Wie hoch ist die Kaution?", keys: ["zwei monatsmieten", "2 monatsmieten", "zwei mieten", "2 mieten", "2 monatsm"], model: "2 Monatsmieten" },
          { q: "Was kann Lina tun, wenn sie keinen Wohnheimplatz bekommt?", keys: ["zimmerbörse", "zimmerboerse", "börse", "privat"], model: "Zimmerbörse (auch privat)" },
          { q: "Wann ist die Sprechstunde für internationale Studierende?", keys: ["dienstag", "di 10", "di. 10", "di, 10"], model: "Di 10 Uhr, R. 104" }
        ] },
      { id: "hv-tourismus-jordanien", title: "Vorlesung: Tourismus in Jordanien – Petra und Wadi Rum", plays: 2, level: "C1", kind: "notes",
        transcript: "Guten Morgen, meine Damen und Herren. In der heutigen Sitzung unseres Seminars zur Tourismusgeographie beschäftigen wir uns mit Jordanien, genauer gesagt mit zwei Orten: Petra und dem Wadi Rum. Ich gliedere meinen Vortrag in drei Teile. Zunächst gehe ich auf die Bedeutung des Tourismus für die jordanische Wirtschaft ein, anschließend auf die Probleme, die der Massentourismus mit sich bringt, und zum Schluss stelle ich einige Lösungsansätze vor. Erstens: Der Tourismus ist für Jordanien eine der wichtigsten Devisenquellen. Petra, die Felsenstadt der Nabatäer, wurde 1985 in die Liste des UNESCO-Welterbes aufgenommen und zieht Besucher aus aller Welt an. Das Wadi Rum mit seinen roten Sandsteinbergen ist seit 2011 ebenfalls Welterbe. Viele Beduinenfamilien leben heute von Führungen, Jeeptouren und Übernachtungen in Zeltcamps. Zweitens, und das ist der entscheidende Punkt: Die hohe Besucherzahl belastet die empfindlichen Sandsteinfassaden in Petra. Wind, Berührungen und Feuchtigkeit beschleunigen die Erosion. Im Wadi Rum führt der Jeepverkehr dazu, dass Pflanzen zerstört und Böden verdichtet werden. Drittens zu den Lösungen. Man könnte zum Beispiel die Zahl der Tagesbesucher begrenzen oder feste Routen für Fahrzeuge festlegen. Außerdem wird diskutiert, die Einnahmen stärker in den Denkmalschutz zu investieren. Zusammenfassend lässt sich sagen: Nachhaltiger Tourismus ist für Jordanien keine Option, sondern eine Notwendigkeit.",
        items: [
          { q: "In wie viele Teile gliedert die Dozentin ihren Vortrag?", keys: ["drei", "3"], model: "3 Teile: Bedeutung – Probleme – Lösungen" },
          { q: "Seit wann gehört Petra zum UNESCO-Welterbe?", keys: ["1985"], model: "seit 1985" },
          { q: "Wovon leben viele Beduinenfamilien im Wadi Rum? (ein Beispiel)", keys: ["führung", "fuehrung", "jeep", "zelt", "tourismus", "touren"], model: "Führungen, Jeeptouren, Zeltcamps" },
          { q: "Was beschleunigt die Erosion in Petra? (ein Faktor)", keys: ["wind", "berühr", "beruehr", "feucht", "besucher"], model: "Wind, Berührungen, Feuchtigkeit" },
          { q: "Welche Folge hat der Jeepverkehr im Wadi Rum?", keys: ["pflanzen", "boden", "böden", "boeden", "verdicht"], model: "Pflanzen zerstört, Böden verdichtet" },
          { q: "Nennen Sie einen Lösungsvorschlag.", keys: ["begrenz", "route", "denkmalschutz", "einnahmen"], model: "Tagesbesucher begrenzen / feste Routen / Einnahmen → Denkmalschutz" }
        ] },
      { id: "hv-solar", title: "Vorlesung: Solarenergie in sonnenreichen Regionen", plays: 2, level: "C1", kind: "notes",
        transcript: "Meine Damen und Herren, heute geht es um die Frage, warum gerade sonnenreiche Länder bei der Solarenergie eine Vorreiterrolle übernehmen könnten. Zunächst ein paar Grundlagen. Man unterscheidet im Wesentlichen zwei Technologien: Photovoltaik, also die direkte Umwandlung von Sonnenlicht in Strom, und solarthermische Kraftwerke, die mit gebündeltem Sonnenlicht Wasser erhitzen und über Dampf Turbinen antreiben. Der große Vorteil von Wüstenregionen liegt auf der Hand: Die Sonneneinstrahlung ist dort deutlich stärker als in Mitteleuropa, und es gibt viel ungenutzte Fläche. Allerdings – und das wird oft übersehen – sinkt der Wirkungsgrad von Solarmodulen bei sehr hohen Temperaturen. Hinzu kommt der Staub. Verschmutzte Module liefern weniger Strom und müssen regelmäßig gereinigt werden, was in trockenen Gebieten wiederum Wasser kostet. Deshalb werden inzwischen Reinigungsroboter getestet, die ohne Wasser auskommen. Ein weiteres Problem ist die Speicherung. Die Sonne scheint nur tagsüber, der Strombedarf ist aber abends oft am höchsten. Batteriespeicher werden zwar günstiger, sind aber nach wie vor teuer. Solarthermische Kraftwerke haben hier einen Vorteil, weil sie Wärme speichern und auch nachts Strom erzeugen können. Kurz gesagt: Die Voraussetzungen sind hervorragend, doch Hitze, Staub und Speicherung bleiben die zentralen Herausforderungen.",
        items: [
          { q: "Welche zwei Technologien werden unterschieden? (eine nennen)", keys: ["photovoltaik", "pv", "solartherm"], model: "Photovoltaik / Solarthermie" },
          { q: "Was passiert mit dem Wirkungsgrad bei sehr hohen Temperaturen?", keys: ["sinkt", "geringer", "nimmt ab", "schlechter", "niedriger", "↓"], model: "Wirkungsgrad ↓" },
          { q: "Warum ist die Reinigung der Module in Wüsten ein Problem?", keys: ["wasser"], model: "kostet Wasser" },
          { q: "Was wird zur Reinigung getestet?", keys: ["roboter"], model: "Reinigungsroboter o. Wasser" },
          { q: "Wann ist der Strombedarf oft am höchsten?", keys: ["abend"], model: "abends" },
          { q: "Welchen Vorteil haben solarthermische Kraftwerke?", keys: ["wärme speicher", "waerme speicher", "speicher", "nachts"], model: "speichern Wärme → auch nachts Strom" }
        ] },
      { id: "hv-mehrsprachigkeit", title: "Vorlesung: Mehrsprachigkeit aus Sicht der Kognitionswissenschaft", plays: 2, level: "C1", kind: "notes",
        transcript: "Guten Tag zusammen. Mein Thema heute ist die Mehrsprachigkeit, und zwar aus der Perspektive der Kognitionswissenschaft. Lange Zeit galt die Annahme, dass Kinder, die mit zwei Sprachen aufwachsen, verwirrt würden und langsamer lernten. Diese Sorge ist inzwischen weitgehend widerlegt. Zwar haben mehrsprachige Kinder in jeder einzelnen Sprache anfangs manchmal einen etwas kleineren Wortschatz, zählt man aber beide Sprachen zusammen, ist ihr Wortschatz mindestens genauso groß. Im Gegensatz zu früheren Annahmen geht man heute davon aus, dass das ständige Wechseln zwischen Sprachen bestimmte Fähigkeiten trainieren kann, etwa die Steuerung der Aufmerksamkeit. Ich möchte allerdings betonen, dass die Befunde hier nicht einheitlich sind; einige neuere Studien finden keinen solchen Vorteil. Was bedeutet das für erwachsene Lernende, also auch für viele von Ihnen? Erstens: Es ist nie zu spät, eine neue Sprache zu lernen, auch wenn Erwachsene beim Akzent selten das Niveau von Muttersprachlern erreichen. Zweitens: Die Erstsprache ist kein Hindernis, sondern eine Ressource. Wer etwa Arabisch spricht, bringt bereits Erfahrung mit einem komplexen Grammatiksystem mit. Zusammenfassend: Mehrsprachigkeit ist weltweit eher der Normalfall als die Ausnahme.",
        items: [
          { q: "Welche frühere Annahme gilt heute als weitgehend widerlegt?", keys: ["verwirrt", "langsamer"], model: "2 Sprachen → Kinder verwirrt / lernen langsamer" },
          { q: "Wie groß ist der Wortschatz mehrsprachiger Kinder, wenn man beide Sprachen zusammenzählt?", keys: ["genauso groß", "gleich groß", "mindestens", "nicht kleiner", "gleich"], model: "mind. genauso groß" },
          { q: "Welche Fähigkeit kann der Sprachwechsel möglicherweise trainieren?", keys: ["aufmerksamkeit"], model: "Aufmerksamkeitssteuerung (Befunde uneinheitlich!)" },
          { q: "Wobei erreichen Erwachsene selten das Niveau von Muttersprachlern?", keys: ["akzent", "aussprache"], model: "beim Akzent" },
          { q: "Als was bezeichnet die Dozentin die Erstsprache?", keys: ["ressource"], model: "Ressource, kein Hindernis" }
        ] }
    ]
  };

  /* -------------------------------------------------------------------- SA */
  var sa = {
    sections: [
      { id: "intro", title: T("Introduction", "المقدمة", "Einleitung"),
        hint: T("Introduce the topic in 1–2 sentences and say what you will do (graph, then discussion).", "قدّم الموضوع في جملة أو جملتين وبيّن ما ستفعله (الرسم البياني ثم المناقشة).", "Führen Sie in 1–2 Sätzen zum Thema hin und kündigen Sie den Aufbau an (Grafik, dann Erörterung)."),
        minWords: 25,
        redemittel: ["In der heutigen Zeit wird immer häufiger über … diskutiert.", "Die Frage, ob …, ist umstritten.", "Vor diesem Hintergrund stellt sich die Frage, ob …", "Im Folgenden möchte ich zunächst … beschreiben und anschließend …", "Dieses Thema betrifft vor allem …", "… gewinnt zunehmend an Bedeutung.", "Zunächst möchte ich eine Grafik zu diesem Thema beschreiben.", "Anschließend werde ich Pro und Contra erörtern."] },
      { id: "graph", title: T("Graph description", "وصف الرسم البياني", "Grafikbeschreibung"),
        hint: T("Type, topic, source, unit; then the highest and lowest values, comparisons and the main trend. Use exact numbers. Max. 20 minutes.", "نوع الرسم وموضوعه ومصدره ووحدة القياس؛ ثم أعلى القيم وأدناها والمقارنات والاتجاه العام. استخدم الأرقام بدقة. 20 دقيقة كحد أقصى.", "Art, Thema, Quelle, Einheit; dann höchster und niedrigster Wert, Vergleiche und Haupttendenz. Zahlen genau übernehmen. Höchstens 20 Minuten."),
        minWords: 70,
        redemittel: ["Die Grafik zeigt / stellt … dar.", "Das Schaubild gibt Auskunft über …", "Die Daten stammen aus …", "Die Angaben werden in Prozent gemacht.", "An erster Stelle steht … mit …", "Danach folgt … mit …", "Das Schlusslicht bildet …", "Im Vergleich zu … ist der Anteil … deutlich höher.", "Der Anteil … ist doppelt so hoch wie …", "Zwischen … und … ist die Zahl … von … auf … gestiegen.", "… ist leicht zurückgegangen / konstant geblieben.", "Es fällt auf, dass …"] },
      { id: "pro", title: T("Arguments for", "الحجج المؤيدة", "Pro-Argumente"),
        hint: T("Give 2 arguments with a reason or an example each. Connect them with high-register connectors.", "اذكر حجتين مع سبب أو مثال لكل منهما، واربط بينهما بأدوات ربط من المستوى الرفيع.", "Nennen Sie 2 Argumente mit je einer Begründung oder einem Beispiel und verbinden Sie sie mit gehobenen Konnektoren."),
        minWords: 45,
        redemittel: ["Für … spricht vor allem, dass …", "Ein wichtiges Argument dafür ist …", "Befürworter argumentieren, dass …", "Hinzu kommt, dass …", "Darüber hinaus …", "Nicht zuletzt …", "Dies zeigt sich zum Beispiel daran, dass …", "Das beste Beispiel hierfür ist …", "Dies liegt daran, dass …"] },
      { id: "contra", title: T("Arguments against", "الحجج المعارضة", "Contra-Argumente"),
        hint: T("Give 2 counter-arguments. Show the contrast clearly at the start of the paragraph.", "اذكر حجتين معارضتين، وأظهر التقابل بوضوح في بداية الفقرة.", "Nennen Sie 2 Gegenargumente und zeigen Sie den Gegensatz gleich am Absatzanfang."),
        minWords: 45,
        redemittel: ["Dagegen lässt sich einwenden, dass …", "Kritiker hingegen betonen, dass …", "Demgegenüber steht …", "Andererseits darf man nicht übersehen, dass …", "Gegen … spricht, dass …", "Ein weiteres Gegenargument ist …", "Zudem besteht die Gefahr, dass …", "Infolgedessen …"] },
      { id: "opinion", title: T("Your opinion", "رأيك الشخصي", "Eigene Meinung"),
        hint: T("Take a clear position, weigh the arguments and justify your view. A 'middle way' with conditions is fine.", "اتخذ موقفًا واضحًا، ووازن بين الحجج، وعلّل رأيك. ولا بأس بحلّ وسط مشروط.", "Beziehen Sie klar Stellung, wägen Sie die Argumente ab und begründen Sie Ihre Meinung. Ein Mittelweg mit Bedingungen ist möglich."),
        minWords: 45,
        redemittel: ["Meines Erachtens …", "Meiner Meinung nach …", "Nach meiner Auffassung …", "Ich spreche mich daher für / gegen … aus.", "Ich halte … für sinnvoll, vorausgesetzt, dass …", "Wägt man die Argumente ab, so überwiegen …", "Entscheidend ist für mich, dass …", "Allerdings nur unter der Bedingung, dass …"] },
      { id: "home", title: T("Home country (Jordan)", "البلد الأم (الأردن)", "Heimatland (Jordanien)"),
        hint: T("Compare with the situation in Jordan. Give a concrete example (Amman, GJU, German Year …). Do not invent statistics.", "قارن بالوضع في الأردن، وقدّم مثالًا ملموسًا (عمّان، الجامعة الألمانية الأردنية، سنة ألمانيا …). لا تخترع إحصاءات.", "Vergleichen Sie mit der Situation in Jordanien und nennen Sie ein konkretes Beispiel (Amman, GJU, Deutschlandjahr …). Erfinden Sie keine Statistiken."),
        minWords: 40,
        redemittel: ["In meinem Heimatland Jordanien ist die Situation ähnlich / ganz anders.", "Anders als in Deutschland …", "Bei uns in Jordanien …", "Vergleicht man das mit Jordanien, so …", "Ein Beispiel aus meinem Heimatland ist …", "In Jordanien spielt … eine wichtige Rolle.", "Dies hängt vor allem mit … zusammen.", "Auch an jordanischen Universitäten …"] },
      { id: "end", title: T("Conclusion", "الخاتمة", "Schluss"),
        hint: T("Summarise your position in 1–2 sentences. Do not add new arguments.", "لخّص موقفك في جملة أو جملتين، ولا تضف حججًا جديدة.", "Fassen Sie Ihre Position in 1–2 Sätzen zusammen. Keine neuen Argumente."),
        minWords: 20,
        redemittel: ["Abschließend lässt sich festhalten, dass …", "Zusammenfassend lässt sich sagen, dass …", "Insgesamt bin ich der Meinung, dass …", "Alles in allem …", "Daraus folgt, dass …", "Es bleibt zu hoffen, dass …", "Letztlich kommt es darauf an, dass …", "Aus diesen Gründen …"] }
    ],
    nominal: [
      { verbal: "weil die Mieten steigen", nominal: "aufgrund des Mietanstiegs", en: "because rents are rising" },
      { verbal: "weil die Preise stark gestiegen sind", nominal: "infolge des starken Preisanstiegs", en: "as a result of the sharp price increase" },
      { verbal: "wenn man das Studium abbricht", nominal: "bei einem Studienabbruch", en: "if one drops out" },
      { verbal: "nachdem das Gesetz eingeführt wurde", nominal: "nach der Einführung des Gesetzes", en: "after the law was introduced" },
      { verbal: "während man studiert", nominal: "während des Studiums", en: "while studying" },
      { verbal: "obwohl die Kosten hoch sind", nominal: "trotz der hohen Kosten", en: "despite the high costs" },
      { verbal: "damit der Verbrauch sinkt", nominal: "zur Senkung des Verbrauchs", en: "in order to reduce consumption" },
      { verbal: "um die Umwelt zu schützen", nominal: "zum Schutz der Umwelt", en: "to protect the environment" },
      { verbal: "weil Wasser knapp ist", nominal: "wegen der Wasserknappheit", en: "because water is scarce" },
      { verbal: "wenn die Nachfrage zunimmt", nominal: "bei steigender Nachfrage", en: "when demand increases" },
      { verbal: "die Zahl der Studierenden ist gestiegen", nominal: "der Anstieg der Studierendenzahl", en: "the number of students has risen" },
      { verbal: "der Anteil ist zurückgegangen", nominal: "der Rückgang des Anteils", en: "the share has fallen" },
      { verbal: "wie die Ergebnisse zeigen", nominal: "laut den Ergebnissen", en: "as the results show" },
      { verbal: "ohne dass der Staat hilft", nominal: "ohne staatliche Unterstützung", en: "without state support" },
      { verbal: "bevor man ins Ausland geht", nominal: "vor dem Auslandsaufenthalt", en: "before going abroad" },
      { verbal: "weil sich die Technik schnell entwickelt", nominal: "aufgrund der rasanten technischen Entwicklung", en: "because technology develops quickly" },
      { verbal: "indem man Leitungen saniert", nominal: "durch die Sanierung der Leitungen", en: "by repairing the pipes" },
      { verbal: "wenn man die Daten vergleicht", nominal: "beim Vergleich der Daten", en: "when comparing the data" },
      { verbal: "dass Studierende arbeiten müssen", nominal: "die Erwerbstätigkeit von Studierenden", en: "that students have to work" },
      { verbal: "falls die Leistungen nicht anerkannt werden", nominal: "bei fehlender Anerkennung der Leistungen", en: "if credits are not recognised" },
      { verbal: "weil die Bevölkerung wächst", nominal: "aufgrund des Bevölkerungswachstums", en: "because the population is growing" },
      { verbal: "seitdem die Pandemie begonnen hat", nominal: "seit Beginn der Pandemie", en: "since the pandemic began" },
      { verbal: "wenn man digitale Medien nutzt", nominal: "bei der Nutzung digitaler Medien", en: "when using digital media" },
      { verbal: "um Energie zu sparen", nominal: "zur Einsparung von Energie", en: "to save energy" },
      { verbal: "wer sich für ein Stipendium bewirbt", nominal: "bei der Bewerbung um ein Stipendium", en: "when applying for a scholarship" },
      { verbal: "weil viele Touristen kommen", nominal: "aufgrund der hohen Besucherzahlen", en: "because many tourists come" }
    ],
    connectors: [
      "einerseits", "andererseits", "darüber hinaus", "außerdem", "zudem", "ferner", "hinzu kommt", "nicht zuletzt",
      "infolgedessen", "folglich", "demzufolge", "daher", "deshalb", "somit",
      "demgegenüber", "hingegen", "dagegen", "jedoch", "allerdings", "zwar", "dennoch", "trotzdem", "nichtsdestotrotz",
      "während", "wohingegen", "obwohl", "obgleich", "sofern", "vorausgesetzt", "insbesondere", "beispielsweise",
      "zusammenfassend", "abschließend", "insgesamt", "letztlich", "im Gegensatz dazu", "aufgrund", "infolge", "angesichts", "sowohl", "weder"
    ],
    prompts: [
      { id: "sa-ausland", title: "Auslandsaufenthalt als Pflicht?", topic: "Studium im Ausland",
        question: "Sollte ein Auslandsaufenthalt ein verpflichtender Bestandteil jedes Studiums sein?",
        task: "In vielen Ländern wird diskutiert, ob alle Studierenden während ihres Studiums eine Zeit lang im Ausland studieren oder arbeiten sollten. Beschreiben Sie zunächst die Grafik. Erörtern Sie anschließend Argumente für und gegen einen verpflichtenden Auslandsaufenthalt und nehmen Sie begründet Stellung. Gehen Sie dabei auch auf die Situation in Ihrem Heimatland ein. Sie haben 60 Minuten Zeit; für die Grafikbeschreibung sollten Sie höchstens 20 Minuten verwenden.",
        graph: { kind: "bar", title: "Studierende mit studienbezogenem Auslandsaufenthalt nach Fächergruppe", unit: "%", source: "Hochschulstatistik (fiktive Daten)",
          labels: ["Sprach- und Kulturwiss.", "Wirtschaftswiss.", "Medizin", "Ingenieurwiss.", "Informatik"],
          series: [{ name: "Anteil der Studierenden", values: [38, 31, 24, 19, 15] }] },
        pro: ["Sprachkenntnisse und Selbstständigkeit verbessern sich deutlich.", "Man lernt andere Lehr- und Arbeitsweisen kennen.", "Die Chancen auf dem internationalen Arbeitsmarkt steigen."],
        contra: ["Ein Auslandsaufenthalt ist teuer und benachteiligt einkommensschwache Studierende.", "Das Studium verlängert sich, wenn Leistungen nicht anerkannt werden.", "Nicht alle Studierenden können ihre Familie oder ihren Job zurücklassen."],
        homeHint: T("Mention the GJU German Year (a study semester and an internship semester in Germany) as a real example of a compulsory stay abroad, and the effort needed to prepare for it.", "اذكر سنة ألمانيا في الجامعة الألمانية الأردنية (فصل دراسي وفصل تدريب عملي في ألمانيا) مثالًا حقيقيًا على إقامة إلزامية في الخارج، والجهد اللازم للتحضير لها.", "Nennen Sie das Deutschlandjahr der GJU (Studiensemester und Praxissemester in Deutschland) als reales Beispiel für einen verpflichtenden Auslandsaufenthalt und den nötigen Vorbereitungsaufwand."),
        model: P(
          "Die Frage, ob ein Auslandsaufenthalt fester Bestandteil jedes Studiums sein sollte, wird an Hochschulen seit Jahren kontrovers diskutiert. Im Folgenden möchte ich zunächst eine Grafik zu diesem Thema beschreiben und anschließend Pro und Contra erörtern.",
          "Das Säulendiagramm gibt Auskunft darüber, wie hoch der Anteil der Studierenden mit einem studienbezogenen Auslandsaufenthalt in fünf Fächergruppen ist. Die Angaben werden in Prozent gemacht und beruhen auf fiktiven Daten einer Hochschulstatistik. An erster Stelle stehen die Sprach- und Kulturwissenschaften mit 38 Prozent. Danach folgen die Wirtschaftswissenschaften mit 31 Prozent und die Medizin mit 24 Prozent. Deutlich seltener gehen angehende Ingenieurinnen und Ingenieure ins Ausland, nämlich 19 Prozent. Das Schlusslicht bildet die Informatik mit lediglich 15 Prozent. Es fällt auf, dass der Anteil in den Sprach- und Kulturwissenschaften mehr als doppelt so hoch ist wie in der Informatik.",
          "Für eine Pflicht spricht vor allem, dass Studierende im Ausland nicht nur ihre Sprachkenntnisse, sondern auch ihre Selbstständigkeit verbessern. Darüber hinaus lernen sie andere Lehr- und Arbeitsweisen kennen, was ihre Chancen auf dem internationalen Arbeitsmarkt erhöht.",
          "Dagegen lässt sich einwenden, dass ein Auslandsjahr mit erheblichen Kosten verbunden ist. Studierende aus einkommensschwachen Familien wären infolgedessen benachteiligt. Zudem verlängert sich das Studium häufig, wenn Studienleistungen nicht vollständig anerkannt werden.",
          "Meines Erachtens überwiegen dennoch die Vorteile, vorausgesetzt, die Hochschulen stellen ausreichende Stipendien bereit und garantieren die Anerkennung der Leistungen. Eine Pflicht ohne finanzielle Unterstützung halte ich hingegen für ungerecht.",
          "In meinem Heimatland Jordanien gibt es bereits ein bekanntes Beispiel: An der Deutsch-Jordanischen Universität verbringen die Studierenden im Rahmen des Deutschlandjahres ein Studien- und ein Praxissemester in Deutschland. Viele von ihnen kehren mit besseren Sprachkenntnissen und ersten Kontakten zu Unternehmen zurück. Allerdings ist die Vorbereitung aufwendig, denn ohne solide Deutschkenntnisse ist ein Semester an einer deutschen Hochschule kaum zu bewältigen.",
          "Zusammenfassend lässt sich festhalten, dass ein verpflichtender Auslandsaufenthalt sinnvoll ist, sofern er sozial gerecht gestaltet wird."
        ) },
      { id: "sa-digital", title: "Digitale Lehre nach der Pandemie", topic: "Hochschule und Digitalisierung",
        question: "Sollten Hochschulen dauerhaft einen großen Teil ihrer Lehre digital anbieten?",
        task: "Seit der Pandemie haben viele Hochschulen Erfahrungen mit digitaler Lehre gesammelt. Beschreiben Sie zunächst die Grafik. Erörtern Sie anschließend, ob Hochschulen dauerhaft einen großen Teil ihrer Lehrveranstaltungen digital anbieten sollten, und nehmen Sie begründet Stellung. Gehen Sie dabei auch auf die Situation in Ihrem Heimatland ein. Sie haben 60 Minuten Zeit; für die Grafikbeschreibung sollten Sie höchstens 20 Minuten verwenden.",
        graph: { kind: "line", title: "Anteil digitaler oder hybrider Lehrveranstaltungen", unit: "%", source: "Bildungsbericht (fiktive Daten)",
          labels: ["2019", "2020", "2021", "2022", "2023", "2024"],
          series: [{ name: "Universitäten", values: [5, 78, 64, 30, 24, 22] }, { name: "Fachhochschulen", values: [3, 70, 55, 21, 18, 17] }] },
        pro: ["Studierende mit Job oder Familie können flexibel lernen.", "Lange Anfahrtswege entfallen.", "Aufzeichnungen erlauben es, schwierige Inhalte zu wiederholen."],
        contra: ["Persönlicher Austausch und Diskussionen gehen verloren.", "Nicht alle haben eine stabile Internetverbindung oder einen ruhigen Arbeitsplatz.", "Laborpraktika und Seminare lassen sich kaum digital ersetzen."],
        homeHint: T("Describe how Jordanian universities moved online during the pandemic and how long commutes (e.g. from Zarqa or Madaba) make digital options attractive.", "صِف كيف انتقلت الجامعات الأردنية إلى التعليم عن بُعد خلال الجائحة، وكيف تجعل المسافات الطويلة (مثلًا من الزرقاء أو مادبا) الخيارات الرقمية جذابة.", "Beschreiben Sie, wie jordanische Universitäten während der Pandemie auf Online-Unterricht umgestellt haben und warum lange Anfahrtswege (z. B. aus Zarqa oder Madaba) digitale Angebote attraktiv machen."),
        model: P(
          "Seit der Pandemie wird intensiv darüber diskutiert, welche Rolle digitale Lehrformate künftig an Hochschulen spielen sollen. Im Folgenden beschreibe ich zunächst eine Grafik zu diesem Thema und erörtere anschließend, ob Hochschulen dauerhaft einen großen Teil ihrer Lehre digital anbieten sollten.",
          "Das Liniendiagramm zeigt den Anteil der Lehrveranstaltungen, die zwischen 2019 und 2024 digital oder hybrid stattfanden. Die Angaben erfolgen in Prozent und beruhen auf fiktiven Daten eines Bildungsberichts. Unterschieden wird zwischen Universitäten und Fachhochschulen. Im Jahr 2019 lag der Anteil noch bei lediglich 5 beziehungsweise 3 Prozent. Infolge der Pandemie stieg er 2020 sprunghaft auf 78 Prozent an den Universitäten und 70 Prozent an den Fachhochschulen. Danach ging er kontinuierlich zurück und erreichte 2024 einen Wert von 22 beziehungsweise 17 Prozent. Es fällt auf, dass das Niveau an beiden Hochschularten immer noch mehr als viermal so hoch ist wie vor der Pandemie.",
          "Für einen hohen Anteil digitaler Lehre spricht vor allem die Flexibilität. Studierende, die arbeiten oder Kinder betreuen, können Inhalte zeitlich unabhängig bearbeiten. Darüber hinaus entfallen lange Anfahrtswege, sodass insbesondere Pendler mehr Zeit für das Lernen gewinnen.",
          "Demgegenüber steht der Verlust an persönlichem Austausch. Diskussionen im Seminarraum lassen sich nur bedingt durch Videokonferenzen ersetzen. Hinzu kommt, dass nicht alle Studierenden über eine stabile Internetverbindung oder einen ruhigen Arbeitsplatz verfügen. Folglich wären gerade sozial benachteiligte Studierende im Nachteil.",
          "Meiner Auffassung nach ist ein Mittelweg am sinnvollsten: Vorlesungen mit vielen Teilnehmenden können aufgezeichnet werden, während Seminare und Laborpraktika in Präsenz stattfinden sollten.",
          "In meinem Heimatland Jordanien haben die Universitäten während der Pandemie ebenfalls vollständig auf Online-Unterricht umgestellt. Inzwischen findet die Lehre wieder überwiegend auf dem Campus statt. Gerade für Studierende, die täglich aus Zarqa oder Madaba anreisen, wären digitale Angebote jedoch eine große Entlastung, da der Weg zur Universität wegen des dichten Verkehrs oft viel Zeit kostet.",
          "Abschließend lässt sich festhalten, dass digitale Lehre die Präsenzlehre sinnvoll ergänzen, aber keineswegs ersetzen sollte."
        ) },
      { id: "sa-wasserpreis", title: "Höhere Wasserpreise gegen Wasserknappheit?", topic: "Wasser und Umwelt",
        question: "Sollte der Staat den Wasserpreis deutlich erhöhen, um den Verbrauch zu senken?",
        task: "Sauberes Wasser wird in vielen Regionen der Welt knapp. Einige Fachleute fordern deshalb deutlich höhere Wasserpreise. Beschreiben Sie zunächst die Grafik. Erörtern Sie anschließend Argumente für und gegen eine deutliche Erhöhung der Wasserpreise und nehmen Sie begründet Stellung. Gehen Sie dabei auch auf die Situation in Ihrem Heimatland ein. Sie haben 60 Minuten Zeit; für die Grafikbeschreibung sollten Sie höchstens 20 Minuten verwenden.",
        graph: { kind: "bar", title: "Täglicher Wasserverbrauch privater Haushalte pro Kopf", unit: "Liter", source: "Internationale Wasserstatistik (fiktive Daten)",
          labels: ["USA", "Spanien", "Deutschland", "Türkei", "Jordanien"],
          series: [{ name: "Liter pro Person und Tag", values: [295, 133, 125, 110, 80] }] },
        pro: ["Höhere Preise führen zu einem bewussteren Umgang mit Wasser.", "Die Einnahmen können in die Sanierung von Leitungen fließen.", "Verschwendung, z. B. für private Pools, wird teurer."],
        contra: ["Wasser ist ein Grundbedürfnis und muss bezahlbar bleiben.", "Einkommensschwache Familien würden besonders belastet.", "Wohlhabende Haushalte ändern ihr Verhalten kaum."],
        homeHint: T("Explain that in many districts of Amman water is delivered only on certain days and stored in roof tanks, so low consumption is mainly a result of scarce supply; mention leaking pipes and desalination in Aqaba.", "اشرح أن الماء يصل في كثير من أحياء عمّان في أيام محددة فقط ويُخزَّن في خزانات على الأسطح، فانخفاض الاستهلاك ناتج أساسًا عن شحّ الإمدادات؛ واذكر تسرّب الأنابيب وتحلية مياه البحر في العقبة.", "Erklären Sie, dass Wasser in vielen Stadtteilen Ammans nur an bestimmten Tagen geliefert und in Dachtanks gespeichert wird – der niedrige Verbrauch ist also vor allem eine Folge des knappen Angebots. Nennen Sie undichte Leitungen und die Meerwasserentsalzung in Akaba."),
        model: P(
          "Wasser ist eine der wertvollsten Ressourcen überhaupt, und in vielen Regionen der Welt wird es zunehmend knapp. Vor diesem Hintergrund stellt sich die Frage, ob der Staat den Wasserpreis deutlich erhöhen sollte, um den Verbrauch zu senken. Zunächst möchte ich jedoch eine Grafik zu diesem Thema beschreiben.",
          "Das Säulendiagramm gibt Auskunft über den täglichen Wasserverbrauch privater Haushalte pro Kopf in fünf Ländern. Die Angaben werden in Litern gemacht und beruhen auf fiktiven Daten einer internationalen Statistik. An der Spitze liegen mit großem Abstand die USA mit 295 Litern. Danach folgen Spanien mit 133 und Deutschland mit 125 Litern. In der Türkei werden 110 Liter verbraucht. Das Schlusslicht bildet Jordanien mit lediglich 80 Litern pro Person und Tag. Damit ist der Verbrauch in den USA mehr als dreimal so hoch wie in Jordanien.",
          "Für eine Preiserhöhung spricht, dass höhere Kosten erfahrungsgemäß zu einem bewussteren Umgang mit Wasser führen. Darüber hinaus könnte der Staat die zusätzlichen Einnahmen in die Sanierung maroder Leitungen investieren.",
          "Dagegen lässt sich einwenden, dass Wasser ein Grundbedürfnis ist. Eine starke Verteuerung würde vor allem einkommensschwache Familien belasten, während wohlhabende Haushalte ihr Verhalten kaum ändern müssten.",
          "Meines Erachtens ist ein gestaffelter Tarif die gerechteste Lösung: Eine Grundmenge pro Person sollte günstig bleiben, wer jedoch darüber hinaus Wasser verbraucht, etwa für einen privaten Pool, sollte deutlich mehr bezahlen.",
          "In meinem Heimatland Jordanien ist Wasserknappheit ein alltägliches Thema. In vielen Stadtteilen von Amman wird Wasser nur an bestimmten Tagen geliefert, sodass die Familien es in Tanks auf den Dächern speichern. Der niedrige Verbrauch in der Grafik ist daher weniger das Ergebnis hoher Preise als vielmehr eine Folge des knappen Angebots. Wichtiger als Preiserhöhungen wären bei uns deshalb Investitionen in dichte Leitungsnetze und in die Meerwasserentsalzung in Akaba.",
          "Zusammenfassend bin ich der Meinung, dass höhere Preise ein sinnvolles Instrument sein können, sofern sie sozial gestaltet werden."
        ) },
      { id: "sa-nebenjob", title: "Arbeiten neben dem Studium", topic: "Studium und Finanzierung",
        question: "Sollten Studierende neben dem Studium arbeiten?",
        task: "Immer mehr Studierende haben neben dem Studium einen Job. Beschreiben Sie zunächst die Grafik. Erörtern Sie anschließend Vor- und Nachteile einer Erwerbstätigkeit während des Studiums und nehmen Sie begründet Stellung. Gehen Sie dabei auch auf die Situation in Ihrem Heimatland ein. Sie haben 60 Minuten Zeit; für die Grafikbeschreibung sollten Sie höchstens 20 Minuten verwenden.",
        graph: { kind: "bar", title: "Wöchentliche Arbeitszeit von Studierenden neben dem Studium", unit: "%", source: "Sozialerhebung Studierende (fiktive Daten)",
          labels: ["kein Job", "bis 10 Std.", "11–20 Std.", "über 20 Std."],
          series: [{ name: "2015", values: [38, 30, 22, 10] }, { name: "2023", values: [31, 29, 26, 14] }] },
        pro: ["Studierende sammeln praktische Erfahrungen und knüpfen Kontakte.", "Sie lernen, ihre Zeit effizient einzuteilen.", "Sie werden finanziell unabhängiger."],
        contra: ["Es bleibt weniger Zeit für Vorlesungen und Prüfungsvorbereitung.", "Das Studium verlängert sich häufig.", "Im schlimmsten Fall droht der Studienabbruch."],
        homeHint: T("Explain that many Jordanian students live with their families during their studies, that side jobs (cafés, tutoring) exist but play a smaller role, and that the German Year internship is often the first real work experience for GJU students.", "اشرح أن كثيرًا من الطلبة الأردنيين يسكنون مع عائلاتهم أثناء الدراسة، وأن الأعمال الجانبية (في المقاهي أو الدروس الخصوصية) موجودة لكن دورها أصغر، وأن التدريب العملي في سنة ألمانيا كثيرًا ما يكون أول خبرة عمل حقيقية لطلبة الجامعة الألمانية الأردنية.", "Erklären Sie, dass viele jordanische Studierende während des Studiums bei ihrer Familie wohnen, dass Nebenjobs (Cafés, Nachhilfe) eine geringere Rolle spielen und dass das Praxissemester im Deutschlandjahr für GJU-Studierende oft die erste echte Berufserfahrung ist."),
        model: P(
          "Viele Studierende finanzieren ihr Studium heute zumindest teilweise selbst. Ob ein Nebenjob dem Studium eher schadet oder nützt, ist jedoch umstritten. Im Folgenden beschreibe ich zunächst eine Grafik und gehe anschließend auf Argumente für und gegen die Erwerbstätigkeit neben dem Studium ein.",
          "Die Grafik stellt dar, wie viele Stunden Studierende pro Woche neben dem Studium arbeiten. Verglichen werden die Jahre 2015 und 2023; die Angaben erfolgen in Prozent und beruhen auf fiktiven Daten einer Sozialerhebung. 2015 hatten 38 Prozent der Studierenden keinen Job, 2023 waren es nur noch 31 Prozent. Der Anteil derjenigen, die bis zu zehn Stunden arbeiten, blieb mit 30 beziehungsweise 29 Prozent nahezu konstant. Deutlich zugenommen hat dagegen die Gruppe mit 11 bis 20 Wochenstunden, nämlich von 22 auf 26 Prozent. Auch der Anteil der Studierenden mit mehr als 20 Wochenstunden ist von 10 auf 14 Prozent gestiegen. Insgesamt lässt sich feststellen, dass Studierende heute häufiger und länger arbeiten.",
          "Für einen Nebenjob spricht, dass Studierende praktische Erfahrungen sammeln und Kontakte zu möglichen Arbeitgebern knüpfen. Außerdem lernen sie, ihre Zeit effizient einzuteilen.",
          "Andererseits bleibt bei einer hohen Arbeitsbelastung weniger Zeit für Vorlesungen und Prüfungsvorbereitung. Infolgedessen verlängert sich das Studium häufig, im schlimmsten Fall wird es sogar abgebrochen.",
          "Meiner Meinung nach ist ein Nebenjob von höchstens zehn Stunden pro Woche sinnvoll, insbesondere wenn er einen Bezug zum Studienfach hat. Auf diese Weise lassen sich Studium und Beruf sinnvoll miteinander verbinden.",
          "In meinem Heimatland Jordanien ist die Lage etwas anders. Viele Studierende wohnen während des Studiums bei ihren Eltern und werden von der Familie unterstützt. Nebenjobs, etwa in Cafés oder als Nachhilfelehrer, gibt es zwar, sie spielen nach meiner Erfahrung aber eine geringere Rolle als in Deutschland. Für Studierende der Deutsch-Jordanischen Universität ist das Praxissemester im Deutschlandjahr deshalb oft die erste umfassende Berufserfahrung.",
          "Abschließend lässt sich festhalten, dass ein Nebenjob bereichernd sein kann, solange das Studium im Vordergrund steht."
        ) }
    ],
    rubric: [
      { id: "structure", area: "Gesamteindruck",
        label: T("Clear structure", "بنية واضحة", "Klarer Aufbau"),
        tip: T("Use all 7 sections with one paragraph each, in a logical order.", "استخدم الأقسام السبعة كلها، بفقرة لكل قسم، وبترتيب منطقي.", "Alle 7 Abschnitte verwenden, je ein Absatz, in logischer Reihenfolge.") },
      { id: "coherence", area: "Gesamteindruck",
        label: T("Coherence and flow", "الترابط وسلاسة النص", "Kohärenz und Lesefluss"),
        tip: T("Link sentences and paragraphs with connectors and references (dies, diese Entwicklung, daher).", "اربط الجمل والفقرات بأدوات الربط وكلمات الإحالة (dies و diese Entwicklung و daher).", "Sätze und Absätze mit Konnektoren und Verweisen verbinden (dies, diese Entwicklung, daher).") },
      { id: "graph", area: "Behandlung der Aufgabe",
        label: T("Accurate graph description", "وصف دقيق للرسم البياني", "Genaue Grafikbeschreibung"),
        tip: T("Name topic, source and unit, and take the most important numbers correctly from the graph.", "اذكر الموضوع والمصدر ووحدة القياس، وانقل أهم الأرقام من الرسم بدقة.", "Thema, Quelle und Einheit nennen und die wichtigsten Zahlen korrekt übernehmen.") },
      { id: "argument", area: "Behandlung der Aufgabe",
        label: T("Pro, contra and your own opinion", "الحجج المؤيدة والمعارضة ورأيك الخاص", "Pro, Contra und eigene Meinung"),
        tip: T("Give at least two arguments on each side and a justified position.", "قدّم حجتين على الأقل لكل جانب، وموقفًا معلّلًا.", "Mindestens zwei Argumente pro Seite und eine begründete Stellungnahme.") },
      { id: "home", area: "Behandlung der Aufgabe",
        label: T("Home country included", "تناول البلد الأم", "Heimatland berücksichtigt"),
        tip: T("Write a separate paragraph about Jordan with a concrete example.", "اكتب فقرة مستقلة عن الأردن مع مثال ملموس.", "Einen eigenen Absatz zu Jordanien mit konkretem Beispiel schreiben.") },
      { id: "connectors", area: "Sprachliche Realisierung",
        label: T("Varied connectors", "تنوّع أدوات الربط", "Abwechslungsreiche Konnektoren"),
        tip: T("Use at least 8 different high-register connectors; avoid repeating 'und' and 'aber'.", "استخدم 8 أدوات ربط مختلفة على الأقل من المستوى الرفيع، وتجنّب تكرار und و aber.", "Mindestens 8 verschiedene gehobene Konnektoren; „und“ und „aber“ nicht ständig wiederholen.") },
      { id: "register", area: "Sprachliche Realisierung",
        label: T("Academic register and nominal style", "الأسلوب الأكاديمي والأسلوب الاسمي", "Wissenschaftlicher Stil und Nominalstil"),
        tip: T("Use some nominal phrases (aufgrund des …, zur Senkung …) and avoid colloquial words.", "استخدم بعض العبارات الاسمية (aufgrund des … و zur Senkung …) وتجنّب الكلمات العامية.", "Einige Nominalphrasen verwenden (aufgrund des …, zur Senkung …) und Umgangssprache vermeiden.") },
      { id: "length", area: "Sprachliche Realisierung",
        label: T("Sufficient length and sentence variety", "طول كافٍ وتنوّع في الجمل", "Ausreichende Länge und Satzvielfalt"),
        tip: T("Aim for about 300 words and mix main clauses with weil/dass/obwohl clauses.", "استهدف نحو 300 كلمة، ونوّع بين الجمل الرئيسية وجمل weil/dass/obwohl.", "Etwa 300 Wörter anstreben und Hauptsätze mit weil-/dass-/obwohl-Sätzen mischen.") }
    ]
  };

  /* -------------------------------------------------------------------- MA */
  var CHK_TASK = T("I did everything the task asked for.", "نفّذتُ كل ما طلبته المهمة.", "Ich habe alle Teile der Aufgabe bearbeitet.");
  var CHK_TIME = T("I used most of the speaking time without long pauses.", "استخدمتُ معظم وقت الكلام دون توقفات طويلة.", "Ich habe die Sprechzeit gut genutzt, ohne lange Pausen.");
  var CHK_VERB = T("Verb position was correct (position 2; end after weil/dass).", "كان موضع الفعل صحيحًا (المرتبة الثانية؛ وفي آخر الجملة بعد weil/dass).", "Die Verbstellung war korrekt (Position 2, Ende nach weil/dass).");
  var CHK_PRON = T("I pronounced p/b, ü/ö and the ich-sound clearly.", "نطقتُ p/b و ü/ö وصوت ich بوضوح.", "Ich habe p/b, ü/ö und den ich-Laut deutlich ausgesprochen.");

  var ma = {
    classic: [
      { n: 1, title: "Anruf beim Sprachenzentrum", type: "Informationen einholen", prepSec: 30, speakSec: 30,
        situation: "Sie studieren an der Deutsch-Jordanischen Universität und möchten im Sommer an einem Intensivsprachkurs an einer deutschen Universität teilnehmen. Sie rufen beim Sprachenzentrum an.",
        prompt: "Stellen Sie sich vor, sagen Sie, warum Sie anrufen, und erfragen Sie Informationen zu Kursbeginn, Kosten und Unterkunft.",
        model: "Guten Tag, mein Name ist Omar Khalil. Ich studiere Maschinenbau an der Deutsch-Jordanischen Universität in Amman und rufe an, weil ich mich für Ihren Sommersprachkurs interessiere. Könnten Sie mir bitte sagen, wann der Kurs beginnt und wie viel er kostet? Außerdem würde ich gern wissen, ob Sie bei der Suche nach einer Unterkunft helfen. Vielen Dank!",
        redemittel: ["Guten Tag, mein Name ist …", "Ich rufe an, weil …", "Ich interessiere mich für …", "Könnten Sie mir bitte sagen, …?", "Außerdem würde ich gern wissen, ob …", "Vielen Dank im Voraus."],
        check: [T("I introduced myself and gave the reason for my call.", "قدّمتُ نفسي وذكرتُ سبب الاتصال.", "Ich habe mich vorgestellt und den Grund des Anrufs genannt."), T("I asked about start date, costs and accommodation.", "سألتُ عن موعد البدء والتكاليف والسكن.", "Ich habe nach Kursbeginn, Kosten und Unterkunft gefragt."), T("I used polite forms (Könnten Sie …, ich würde gern …).", "استخدمتُ صيغ التأدب (Könnten Sie … و ich würde gern …).", "Ich habe höfliche Formen benutzt (Könnten Sie …, ich würde gern …)."), CHK_TIME] },

      { n: 2, title: "Ein Buch in der Bibliothek ausleihen", type: "Informationen geben / beschreiben", prepSec: 60, speakSec: 60,
        situation: "Eine Austauschstudentin aus Deutschland, Anna, ist neu an Ihrer Universität. Sie fragt Sie, wie man in der Universitätsbibliothek ein Buch ausleiht.",
        prompt: "Erklären Sie Anna Schritt für Schritt, wie das funktioniert und worauf sie achten muss.",
        model: "Hallo Anna, das ist ganz einfach. Zuerst brauchst du deinen Studierendenausweis, denn er gilt gleichzeitig als Bibliotheksausweis. Dann suchst du das Buch im Online-Katalog. Dort siehst du die Signatur, also eine Nummer, die dir zeigt, in welchem Regal das Buch steht. Die meisten Fachbücher findest du im ersten Stock. Wenn du das Buch gefunden hast, gehst du damit zur Ausleihtheke am Eingang oder du benutzt den Automaten daneben. Normalerweise kannst du ein Buch vier Wochen behalten und die Frist online verlängern, falls niemand anderes es vorgemerkt hat. Pass aber auf: Wenn du es zu spät zurückgibst, musst du eine kleine Gebühr bezahlen. Wenn du möchtest, zeige ich dir morgen alles vor Ort.",
        redemittel: ["Das ist ganz einfach.", "Zuerst …, dann …, danach …", "Wenn du … hast, …", "Das heißt, …", "Pass aber auf: …", "Am besten …", "Wenn du möchtest, zeige ich dir …"],
        check: [T("I explained the steps in a clear order.", "شرحتُ الخطوات بترتيب واضح.", "Ich habe die Schritte in einer klaren Reihenfolge erklärt."), T("I used informal 'du' consistently.", "استخدمتُ صيغة المخاطبة غير الرسمية du بشكل متّسق.", "Ich habe durchgehend „du“ verwendet."), T("I mentioned at least one thing to watch out for.", "ذكرتُ أمرًا واحدًا على الأقل يجب الانتباه إليه.", "Ich habe mindestens einen wichtigen Hinweis gegeben."), CHK_VERB] },

      { n: 3, title: "Wie Studierende zur Universität kommen", type: "Grafik beschreiben", prepSec: 60, speakSec: 90,
        situation: "In einem Seminar über Mobilität in Städten sollen Sie Ihren Kommilitoninnen und Kommilitonen eine Grafik vorstellen.",
        prompt: "Beschreiben Sie zuerst den Aufbau der Grafik und fassen Sie dann die wichtigsten Informationen zusammen.",
        graph: { kind: "bar", title: "Wie Studierende zur Universität kommen", unit: "%", source: "Befragung an einer Universität (fiktive Daten)",
          labels: ["Bus / Shuttle", "eigenes Auto", "Mitfahrgelegenheit", "Taxi / App-Dienst", "zu Fuß / Fahrrad"],
          series: [{ name: "Anteil der Befragten", values: [41, 23, 17, 12, 7] }] },
        model: "Die Grafik, die ich Ihnen vorstellen möchte, trägt den Titel „Wie Studierende zur Universität kommen“. Es handelt sich um ein Säulendiagramm mit fiktiven Daten aus einer Befragung an einer Universität. Auf der waagerechten Achse sind fünf Verkehrsmittel aufgeführt, auf der senkrechten Achse ist der Anteil der Befragten in Prozent angegeben. Nun zu den Ergebnissen. An erster Stelle steht mit 41 Prozent der Bus beziehungsweise der Shuttle der Universität. Mit deutlichem Abstand folgt das eigene Auto mit 23 Prozent. 17 Prozent der Befragten fahren bei anderen mit, und 12 Prozent nutzen ein Taxi oder einen App-Dienst. Das Schlusslicht bildet die Gruppe derjenigen, die zu Fuß gehen oder mit dem Fahrrad fahren: Sie macht nur 7 Prozent aus. Zusammenfassend lässt sich sagen, dass Bus und Shuttle das wichtigste Verkehrsmittel sind. Zählt man eigenes Auto, Mitfahrgelegenheit und Taxi zusammen, ist allerdings mehr als die Hälfte der Studierenden, nämlich 52 Prozent, auf ein Auto angewiesen. Umweltfreundliche Alternativen wie das Fahrrad spielen dagegen kaum eine Rolle.",
        redemittel: ["Die Grafik trägt den Titel …", "Es handelt sich um ein Säulendiagramm.", "Auf der waagerechten / senkrechten Achse …", "Die Angaben erfolgen in Prozent.", "An erster Stelle steht …", "Mit deutlichem Abstand folgt …", "Das Schlusslicht bildet …", "Zusammenfassend lässt sich sagen, dass …"],
        check: [T("I described the structure first (title, type, axes, unit, source).", "وصفتُ البنية أولًا (العنوان والنوع والمحاور والوحدة والمصدر).", "Ich habe zuerst den Aufbau beschrieben (Titel, Art, Achsen, Einheit, Quelle)."), T("I gave the numbers correctly.", "ذكرتُ الأرقام بشكل صحيح.", "Ich habe die Zahlen korrekt genannt."), T("I ended with a summary of the main trend.", "ختمتُ بتلخيص الاتجاه الرئيسي.", "Ich habe mit einer Zusammenfassung der Haupttendenz geendet."), CHK_TIME] },

      { n: 4, title: "Bibliothek rund um die Uhr", type: "Stellung nehmen", prepSec: 180, speakSec: 120,
        situation: "Die Universitätsleitung plant, die Bibliothek während der Prüfungszeit rund um die Uhr zu öffnen. Damit die Kosten nicht steigen, soll die Bibliothek dafür im restlichen Semester am Wochenende geschlossen bleiben. In einer Sitzung der Studierendenvertretung werden Sie nach Ihrer Meinung gefragt.",
        prompt: "Nehmen Sie Stellung zu diesem Plan. Wägen Sie Vor- und Nachteile ab und begründen Sie Ihre Meinung.",
        model: "Vielen Dank für die Frage. Ich finde den Plan auf den ersten Blick attraktiv, sehe aber auch einige Probleme. Zunächst zu den Vorteilen: In der Prüfungszeit sind die Arbeitsplätze in der Bibliothek oft schon am Vormittag besetzt. Wenn die Bibliothek rund um die Uhr geöffnet ist, verteilen sich die Studierenden besser über den Tag. Außerdem gibt es viele Kommilitonen, die zu Hause keinen ruhigen Platz zum Lernen haben, zum Beispiel weil sie mit mehreren Geschwistern in einer kleinen Wohnung leben. Für sie wäre das eine große Hilfe. Andererseits halte ich es für problematisch, die Bibliothek im restlichen Semester am Wochenende zu schließen. Gerade am Wochenende schreiben viele Studierende ihre Hausarbeiten, und wer unter der Woche arbeitet, hat oft nur dann Zeit. Hinzu kommt, dass nächtliches Lernen nicht unbedingt sinnvoll ist, denn man braucht ausreichend Schlaf, um sich das Gelernte zu merken. Außerdem frage ich mich, ob nachts genügend Personal und Sicherheitskräfte vorhanden wären, denn auch das kostet Geld. Meiner Meinung nach wäre deshalb ein Kompromiss besser: Die Bibliothek könnte in der Prüfungszeit bis Mitternacht geöffnet sein, und am Wochenende sollte sie wenigstens am Samstag geöffnet bleiben. So würden möglichst viele Studierende profitieren, ohne dass die Kosten zu stark steigen. Vielleicht könnte man zunächst ein Semester lang testen, wie viele Studierende das Angebot tatsächlich nutzen.",
        redemittel: ["Ich finde den Plan …, sehe aber auch …", "Zunächst zu den Vorteilen: …", "Außerdem …", "Andererseits halte ich es für problematisch, dass …", "Hinzu kommt, dass …", "Meiner Meinung nach wäre … besser.", "Ein Kompromiss könnte so aussehen: …", "So würden …"],
        check: [T("I named advantages and disadvantages.", "ذكرتُ المزايا والعيوب.", "Ich habe Vor- und Nachteile genannt."), T("I gave a clear opinion with reasons.", "عبّرتُ عن رأي واضح مع أسباب.", "Ich habe klar Stellung bezogen und begründet."), CHK_VERB, CHK_TIME] },

      { n: 5, title: "Master sofort oder erst arbeiten?", type: "Rat geben / Vor- und Nachteile abwägen", prepSec: 120, speakSec: 90,
        situation: "Ihr Freund Karim hat gerade seinen Bachelor in Elektrotechnik an der GJU abgeschlossen. Er kann sofort ein Masterstudium in Deutschland beginnen oder zuerst zwei Jahre bei einer Ingenieurfirma in Amman arbeiten.",
        prompt: "Wägen Sie die Vor- und Nachteile beider Möglichkeiten ab und sagen Sie Karim, was Sie an seiner Stelle tun würden.",
        model: "Karim, das ist wirklich eine schwierige Entscheidung. Wenn du sofort mit dem Master anfängst, ist der Vorteil, dass du noch im Lernrhythmus bist und deine Deutschkenntnisse aus dem Deutschlandjahr frisch sind. Außerdem bist du früher fertig und kannst früher in deinem Beruf Geld verdienen. Ein Nachteil ist allerdings, dass du ohne Berufserfahrung vielleicht nicht genau weißt, auf welches Fachgebiet du dich spezialisieren möchtest. Wenn du dagegen zuerst zwei Jahre in Amman arbeitest, sammelst du praktische Erfahrung und kannst Geld für das Studium in Deutschland sparen. Das Risiko ist aber, dass dein Deutsch schlechter wird und du dich nach zwei Jahren nicht mehr so leicht an das Studium gewöhnst. Außerdem weiß man nicht, ob du später noch dieselben Stipendienmöglichkeiten hast. An deiner Stelle würde ich sofort mit dem Master beginnen, weil die Sprache für mich das Wichtigste ist. Ich würde dir aber raten, in Deutschland als Werkstudent zu arbeiten. Viele deutsche Firmen bieten solche Stellen gerade für Ingenieurstudierende an. So bekommst du trotzdem Berufserfahrung und lernst gleichzeitig die deutsche Arbeitswelt kennen.",
        redemittel: ["Das ist wirklich eine schwierige Entscheidung.", "Wenn du …, ist der Vorteil, dass …", "Ein Nachteil ist allerdings, dass …", "Wenn du dagegen …", "Das Risiko ist aber, dass …", "An deiner Stelle würde ich …", "Ich würde dir raten, …", "So bekommst du trotzdem …"],
        check: [T("I discussed both options with advantages and disadvantages.", "ناقشتُ الخيارين بمزاياهما وعيوبهما.", "Ich habe beide Optionen mit Vor- und Nachteilen besprochen."), T("I gave clear advice with 'An deiner Stelle würde ich …'.", "قدّمتُ نصيحة واضحة باستخدام An deiner Stelle würde ich ….", "Ich habe einen klaren Rat gegeben („An deiner Stelle würde ich …“)."), T("I used Konjunktiv II correctly (würde, wäre, könnte).", "استخدمتُ صيغة Konjunktiv II بشكل صحيح (würde و wäre و könnte).", "Ich habe den Konjunktiv II korrekt verwendet (würde, wäre, könnte)."), CHK_PRON] },

      { n: 6, title: "Bewerbungen für ein Masterstudium in Deutschland", type: "Hypothesen formulieren", prepSec: 180, speakSec: 120,
        situation: "In einem Seminar zum Thema Bildungsmigration wird die folgende Grafik besprochen. Die Dozentin bittet Sie um Ihre Einschätzung.",
        prompt: "Beschreiben Sie kurz die Entwicklung. Nennen Sie dann mögliche Gründe dafür und mögliche Folgen für Jordanien und für Deutschland.",
        graph: { kind: "line", title: "Bewerbungen jordanischer Studierender für Masterstudiengänge in Deutschland", unit: "Anzahl", source: "Hochschulverband (fiktive Daten)",
          labels: ["2018", "2019", "2020", "2021", "2022", "2023", "2024"],
          series: [{ name: "Bewerbungen", values: [420, 380, 310, 450, 560, 640, 700] }] },
        model: "Die Grafik zeigt, wie sich die Zahl der Bewerbungen jordanischer Studierender für Masterstudiengänge in Deutschland zwischen 2018 und 2024 entwickelt hat. Es handelt sich um fiktive Daten. Zunächst ging die Zahl von 420 auf 310 im Jahr 2020 zurück. Danach stieg sie kontinuierlich an und erreichte 2024 mit 700 Bewerbungen ihren Höchstwert. Das ist mehr als doppelt so viel wie im Jahr 2020. Für den Rückgang bis 2020 gibt es meiner Meinung nach einen naheliegenden Grund: Wegen der Pandemie waren Reisen und Visa schwierig, und viele haben ihre Pläne verschoben. Den späteren Anstieg könnte man damit erklären, dass diese Studierenden ihre Bewerbung nachgeholt haben. Außerdem nehme ich an, dass mehr Programme auf Englisch und Deutsch angeboten werden und dass deutsche Firmen Fachkräfte suchen. Auch Stipendien spielen vermutlich eine Rolle. Möglicherweise hat sich auch herumgesprochen, dass an vielen deutschen Universitäten keine oder nur geringe Studiengebühren erhoben werden. Welche Folgen könnte das haben? Für Deutschland ist die Entwicklung wahrscheinlich positiv, weil gut ausgebildete Ingenieurinnen und Ingenieure ins Land kommen. Für Jordanien besteht dagegen die Gefahr, dass qualifizierte junge Menschen nicht zurückkehren. Andererseits können Rückkehrer neues Wissen und Kontakte mitbringen, was der jordanischen Wirtschaft nützen würde. Für die Hochschulen in Deutschland bedeutet die Entwicklung zudem, dass sie mehr Beratungsangebote und Deutschkurse für internationale Studierende bereitstellen müssen.",
        redemittel: ["Die Grafik zeigt, wie sich … entwickelt hat.", "Zunächst ging die Zahl … zurück.", "Danach stieg sie kontinuierlich an.", "Ich nehme an / vermute, dass …", "Das könnte man damit erklären, dass …", "Erklären lassen sich diese Zahlen möglicherweise mit …", "Für … besteht die Gefahr, dass …", "Das hätte zur Folge, dass …"],
        check: [T("I described the trend briefly with correct numbers.", "وصفتُ الاتجاه باختصار وبأرقام صحيحة.", "Ich habe die Entwicklung kurz mit korrekten Zahlen beschrieben."), T("I gave at least two possible reasons as hypotheses (vermutlich, ich nehme an …).", "ذكرتُ سببين محتملين على الأقل في صورة فرضيات (vermutlich و ich nehme an …).", "Ich habe mindestens zwei Gründe als Vermutung formuliert (vermutlich, ich nehme an …)."), T("I named consequences for both Jordan and Germany.", "ذكرتُ النتائج بالنسبة إلى الأردن وألمانيا كليهما.", "Ich habe Folgen für Jordanien und für Deutschland genannt."), CHK_TIME] },

      { n: 7, title: "Hilfskraftstelle oder TestDaF-Vorbereitung?", type: "Eigene Entscheidung begründen", prepSec: 90, speakSec: 90,
        situation: "Ein Professor bietet Ihnen an, als studentische Hilfskraft in seinem Forschungsprojekt zu Wasserwirtschaft zu arbeiten. Das Projekt ist sehr interessant, würde Sie aber zehn Stunden pro Woche kosten. Gleichzeitig bereiten Sie sich in drei Monaten auf den TestDaF vor.",
        prompt: "Was würden Sie in dieser Situation tun? Begründen Sie Ihre Entscheidung.",
        model: "In dieser Situation würde ich das Angebot annehmen, allerdings unter einer Bedingung. Zunächst einmal ist eine Stelle als Hilfskraft eine große Chance. Man lernt, wie wissenschaftliche Projekte funktionieren, und bekommt Kontakt zu Forschenden. Vielleicht ergibt sich daraus sogar die Möglichkeit, später eine Abschlussarbeit in diesem Bereich zu schreiben. Gerade das Thema Wasserwirtschaft ist für Jordanien sehr wichtig, deshalb könnte mir die Erfahrung später bei der Jobsuche helfen. Außerdem würde ich wahrscheinlich viele Fachtexte lesen, und das ist auch eine gute Übung für das Leseverstehen im TestDaF. Andererseits ist mir bewusst, dass zehn Stunden pro Woche viel Zeit sind. Der TestDaF ist für mein späteres Masterstudium in Deutschland entscheidend, und ich möchte in allen Teilen mindestens TDN 4 erreichen. Deshalb würde ich mit dem Professor sprechen und ihn fragen, ob ich in den ersten drei Monaten nur sechs Stunden arbeiten kann. Wenn das nicht möglich wäre, würde ich ihn bitten, erst nach der Prüfung anzufangen. Ich glaube, die meisten Professoren verstehen das, denn gute Deutschkenntnisse sind auch für das Projekt wichtig.",
        redemittel: ["In dieser Situation würde ich …", "allerdings unter einer Bedingung", "Zunächst einmal …", "Gerade … ist wichtig, deshalb …", "Andererseits ist mir bewusst, dass …", "Deshalb würde ich …", "Wenn das nicht möglich wäre, würde ich …", "Ich glaube, …"],
        check: [T("I made a clear decision at the beginning.", "اتخذتُ قرارًا واضحًا في البداية.", "Ich habe am Anfang eine klare Entscheidung genannt."), T("I justified it with at least two reasons.", "علّلتُ قراري بسببين على الأقل.", "Ich habe sie mit mindestens zwei Gründen begründet."), T("I considered the other side and offered a solution.", "أخذتُ الجانب الآخر في الحسبان واقترحتُ حلًّا.", "Ich habe die Gegenseite bedacht und eine Lösung vorgeschlagen."), CHK_VERB] }
    ],
    digitalSpeakSec: [45, 90, 120, 90, 150, 120, 90]
  };

  /* ------------------------------------------------------------------- TDN */
  var tdn = {
    bands: [{ tdn: "u3", min: 0 }, { tdn: 3, min: 5 }, { tdn: 4, min: 10 }, { tdn: 5, min: 16 }],
    labels: {
      u3: T("below TDN 3 – below the TestDaF range (roughly below B2; approximate)", "دون TDN 3 – أدنى من نطاق TestDaF (تقريبًا دون B2؛ تقديري)", "unter TDN 3 – unterhalb des TestDaF-Bereichs (etwa unter B2; ungefähr)"),
      3: T("TDN 3 – roughly B2 (approximate; the TestDaF covers B2–C1)", "TDN 3 – يعادل تقريبًا B2 (تقديري؛ يغطي TestDaF المستويين B2–C1)", "TDN 3 – etwa B2 (ungefähr; der TestDaF deckt B2–C1 ab)"),
      4: T("TDN 4 – roughly B2 to C1 (approximate); standard target for university admission", "TDN 4 – يعادل تقريبًا B2 إلى C1 (تقديري)؛ الهدف المعتاد للقبول الجامعي", "TDN 4 – etwa B2 bis C1 (ungefähr); übliches Ziel für die Hochschulzulassung"),
      5: T("TDN 5 – roughly C1 (approximate); above the level needed for admission", "TDN 5 – يعادل تقريبًا C1 (تقديري)؛ أعلى من المستوى المطلوب للقبول", "TDN 5 – etwa C1 (ungefähr); über dem für die Zulassung nötigen Niveau")
    }
  };

  window.LT_TESTDAF = {
    meta: meta,
    roadmap: roadmap,
    trap: trap,
    hv: hv,
    sa: sa,
    ma: ma,
    tdn: tdn,
    /* filled by js/testdaf-mocks.js; kept if that file happened to load first */
    mocks: (window.LT_TESTDAF && Array.isArray(window.LT_TESTDAF.mocks)) ? window.LT_TESTDAF.mocks : []
  };
})();
