/* Lesan – grammar topics A1–B1. Original explanations and sentences written for this app.
   The order of topics follows the usual A1 → B1 progression of German courses; no text or exercise is taken from any textbook.
   Each topic: id, lv, title (German), en / ar / de explanation, ex (examples), drills: [sentence with ___, options, correct index, why (German)]. */
(function () {
  "use strict";
  const T = (window.LT_GTOPICS = []);
  const add = (lv, id, title, en, ar, de, ex, drills) => T.push({ id, lv, title, text: { en, ar, de }, ex, drills });

  /* ------------------------------------------------------------------ A1 */
  add("A1", "a1-sein-haben", "sein und haben",
    "The two most important verbs are irregular: ich bin, du bist, er ist, wir sind, ihr seid, sie sind – and ich habe, du hast, er hat, wir haben, ihr habt, sie haben.",
    "أهم فعلين في الألمانية غير منتظمين: sein (يكون): ich bin, du bist, er ist, wir sind, ihr seid, sie sind، وhaben (يملك): ich habe, du hast, er hat, wir haben, ihr habt, sie haben.",
    "Die zwei wichtigsten Verben sind unregelmäßig: ich bin, du bist, er ist … und ich habe, du hast, er hat …",
    ["Ich bin Studentin.", "Hast du Zeit?"],
    [["Wir ___ aus Jordanien.", ["sind", "seid", "ist"], 0, "wir → sind"],
     ["___ du heute Zeit?", ["Hast", "Hat", "Habt"], 0, "du → hast"],
     ["Mein Bruder ___ Lehrer.", ["ist", "bist", "sind"], 0, "er/sie/es → ist"],
     ["Ihr ___ sehr nett!", ["seid", "sind", "seit"], 0, "ihr → seid (seit ist eine Präposition)"],
     ["Frau Haddad ___ zwei Kinder.", ["hat", "habt", "hast"], 0, "sie (Singular) → hat"]]);

  add("A1", "a1-wfragen", "W-Fragen und Verbposition",
    "In a W-question the question word comes first and the verb second: Wie heißt du? In a statement the verb is also in position 2.",
    "في السؤال بأداة استفهام (W-Frage) تأتي أداة الاستفهام أولًا ثم الفعل في المكان الثاني: Wie heißt du? وفي الجملة الخبرية يكون الفعل أيضًا في المكان الثاني.",
    "In der W-Frage steht das Fragewort auf Position 1 und das Verb auf Position 2: Wie heißt du?",
    ["Woher kommst du?", "Wo wohnen Sie?"],
    [["___ kommst du? – Aus Amman.", ["Woher", "Wo", "Wohin"], 0, "Herkunft → woher"],
     ["___ wohnt ihr? – In Irbid.", ["Wo", "Woher", "Wie"], 0, "Ort → wo"],
     ["___ alt bist du? – 20.", ["Wie", "Was", "Wer"], 0, "Alter → wie alt"],
     ["___ ist das? – Das ist mein Lehrer.", ["Wer", "Was", "Wie"], 0, "Person → wer"],
     ["Wann ___ der Kurs?", ["beginnt", "beginnen", "beginnst"], 0, "der Kurs = er → beginnt, Verb auf Position 2"]]);

  add("A1", "a1-ja-nein-doch", "Ja, nein und doch",
    "A yes/no question starts with the verb. Answer a negative question with 'doch' when you mean yes: Kommst du nicht? – Doch!",
    "سؤال نعم/لا يبدأ بالفعل. وإذا كان السؤال منفيًا وتريد الإجابة بالإيجاب فقل doch: Kommst du nicht? – Doch!",
    "Ja/Nein-Fragen beginnen mit dem Verb. Auf eine negative Frage antwortet man positiv mit „doch“.",
    ["Sprichst du Arabisch? – Ja.", "Hast du keinen Hunger? – Doch!"],
    [["Sprichst du kein Englisch? – ___, ich spreche ein bisschen Englisch.", ["Doch", "Ja", "Nein"], 0, "negative Frage + positive Antwort → doch"],
     ["Bist du müde? – ___, ich bin nicht müde.", ["Nein", "Doch", "Ja"], 0, "Antwort ist negativ → nein"],
     ["Kommt Lena nicht mit? – ___, sie kommt auch.", ["Doch", "Ja", "Nein"], 0, "negative Frage + positive Antwort → doch"],
     ["___ du Tee? – Ja, gern.", ["Möchtest", "Möchte", "Möchten"], 0, "Ja/Nein-Frage: Verb auf Position 1, du → möchtest"],
     ["Wohnst du in Amman? – ___, ich wohne in Zarqa.", ["Nein", "Doch", "Ja"], 0, "positive Frage, negative Antwort → nein"]]);

  add("A1", "a1-artikel", "der, die, das – ein, eine",
    "Every noun has a gender: der (masculine), die (feminine), das (neuter). The indefinite article is ein (der/das) and eine (die).",
    "لكل اسم جنس: der للمذكر، die للمؤنث، das للمحايد. أداة النكرة هي ein مع der وdas، وeine مع die.",
    "Jedes Nomen hat einen Artikel: der, die oder das. Unbestimmt: ein (der/das), eine (die).",
    ["Das ist ein Stuhl. Der Stuhl ist neu.", "Das ist eine Lampe. Die Lampe ist schön."],
    [["Das ist ___ Tisch. Der Tisch ist groß.", ["ein", "eine", "einen"], 0, "der Tisch → ein (Nominativ)"],
     ["Das ist ___ Tasche. Sie ist rot.", ["eine", "ein", "einer"], 0, "die Tasche → eine"],
     ["___ Buch ist interessant.", ["Das", "Der", "Die"], 0, "das Buch"],
     ["Hier ist ___ Handy. Ist das dein Handy?", ["ein", "eine", "einen"], 0, "das Handy → ein"],
     ["___ Lampe ist neu.", ["Die", "Der", "Das"], 0, "die Lampe"]]);

  add("A1", "a1-nicht-kein", "nicht oder kein?",
    "Use 'kein' to negate a noun with ein or without an article: Ich habe kein Auto. Use 'nicht' for verbs, adjectives and nouns with der/die/das: Das Auto ist nicht neu.",
    "نستخدم kein لنفي اسم يأتي مع ein أو بدون أداة: Ich habe kein Auto. ونستخدم nicht لنفي الفعل أو الصفة أو اسم معرّف بـ der/die/das: Das Auto ist nicht neu.",
    "„kein“ verneint Nomen mit „ein“ oder ohne Artikel. „nicht“ verneint Verben, Adjektive und Nomen mit bestimmtem Artikel.",
    ["Ich habe keine Zeit.", "Ich komme heute nicht."],
    [["Ich habe ___ Auto.", ["kein", "nicht", "keine"], 0, "Nomen mit ein → kein (das Auto)"],
     ["Das Zimmer ist ___ groß.", ["nicht", "kein", "keine"], 0, "Adjektiv → nicht"],
     ["Wir haben heute ___ Unterricht.", ["keinen", "nicht", "kein"], 0, "Nomen ohne Artikel, der Unterricht (Akkusativ) → keinen"],
     ["Er arbeitet am Samstag ___.", ["nicht", "kein", "keinen"], 0, "Verb → nicht"],
     ["Das ist ___ Kaffee, das ist Tee.", ["kein", "nicht", "keine"], 0, "ein Kaffee → kein Kaffee"]]);

  add("A1", "a1-possessiv", "mein, dein, sein, ihr",
    "Possessive articles take the same endings as ein/eine: mein Vater, meine Mutter. sein = his/its, ihr = her/their, Ihr = your (formal).",
    "أدوات الملكية تأخذ نهايات ein/eine نفسها: mein Vater, meine Mutter. sein تعني «له»، وihr تعني «لها/لهم»، وIhr (بحرف كبير) تعني «لحضرتك».",
    "Possessivartikel haben die Endungen von ein/eine: mein Vater, meine Mutter. sein = von ihm, ihr = von ihr/von ihnen.",
    ["Das ist meine Schwester.", "Wie heißt dein Bruder?"],
    [["Das ist Ali. ___ Schwester studiert Medizin.", ["Seine", "Ihre", "Sein"], 0, "Ali → sein, die Schwester → seine"],
     ["Das ist Mona. ___ Vater ist Arzt.", ["Ihr", "Sein", "Ihre"], 0, "Mona → ihr, der Vater → ihr"],
     ["Ist das ___ Handy, Sami?", ["dein", "deine", "sein"], 0, "du → dein, das Handy → dein"],
     ["Herr Nasser, ist das ___ Tasche?", ["Ihre", "Ihr", "ihre"], 0, "Sie (formell) → Ihr, die Tasche → Ihre"],
     ["Wir besuchen heute ___ Großeltern.", ["unsere", "unser", "unseren"], 0, "Plural (Akkusativ) → unsere"]]);

  add("A1", "a1-akkusativ", "Akkusativ: den, einen, keinen",
    "The direct object is in the accusative. Only masculine changes: der → den, ein → einen, kein → keinen. Feminine, neuter and plural stay the same.",
    "المفعول به المباشر يكون في حالة النصب (Akkusativ). يتغيّر المذكر فقط: der ← den، ein ← einen، kein ← keinen. أما المؤنث والمحايد والجمع فلا تتغير.",
    "Das direkte Objekt steht im Akkusativ. Nur maskulin ändert sich: der → den, ein → einen, kein → keinen.",
    ["Ich brauche einen Stift.", "Siehst du den Bus?"],
    [["Ich kaufe ___ Computer.", ["einen", "ein", "einem"], 0, "der Computer, Akkusativ → einen"],
     ["Hast du ___ Kuli für mich?", ["einen", "ein", "eine"], 0, "der Kuli → einen"],
     ["Wir suchen ___ Wohnung.", ["eine", "einen", "ein"], 0, "die Wohnung bleibt eine"],
     ["Er trinkt ___ Kaffee, er trinkt Tee.", ["keinen", "kein", "keine"], 0, "der Kaffee, Akkusativ → keinen"],
     ["Ich sehe ___ Lehrer nicht.", ["den", "der", "dem"], 0, "der Lehrer, Akkusativ → den"]]);

  add("A1", "a1-zeit-praep", "am, um, im, von … bis",
    "Time prepositions: am + day or part of the day (am Montag, am Abend), um + clock time (um 8 Uhr), im + month or season (im Mai, im Winter), von … bis for a period.",
    "حروف الجر الزمنية: am مع الأيام وأجزاء اليوم (am Montag)، um مع الساعة (um 8 Uhr)، im مع الشهور والفصول (im Mai)، وvon … bis للمدة.",
    "am + Tag/Tageszeit, um + Uhrzeit, im + Monat/Jahreszeit, von … bis für einen Zeitraum.",
    ["Der Kurs ist am Dienstag um 10 Uhr.", "Im Sommer ist es heiß."],
    [["Wir treffen uns ___ Freitag.", ["am", "um", "im"], 0, "Tag → am"],
     ["Der Film beginnt ___ 20 Uhr.", ["um", "am", "im"], 0, "Uhrzeit → um"],
     ["___ August habe ich Urlaub.", ["Im", "Am", "Um"], 0, "Monat → im"],
     ["Die Bibliothek ist ___ 9 bis 18 Uhr geöffnet.", ["von", "um", "am"], 0, "Zeitraum → von … bis"],
     ["___ Morgen trinke ich Kaffee.", ["Am", "Im", "Um"], 0, "Tageszeit → am Morgen (aber: in der Nacht)"]]);

  add("A1", "a1-moechte-wollen", "möchte und wollen",
    "Both express wishes. 'möchte' is polite, 'wollen' is direct. The second verb goes to the end in the infinitive: Ich möchte einen Tee trinken.",
    "كلاهما للتعبير عن الرغبة: möchte مهذّبة، وwollen مباشرة. الفعل الثاني يأتي في آخر الجملة بالمصدر: Ich möchte einen Tee trinken.",
    "„möchte“ ist höflich, „wollen“ direkt. Das zweite Verb steht im Infinitiv am Satzende (Satzklammer).",
    ["Ich möchte bitte bezahlen.", "Wir wollen am Wochenende schwimmen."],
    [["Was ___ du trinken?", ["möchtest", "möchte", "möchten"], 0, "du → möchtest"],
     ["Er ___ später Arzt werden.", ["will", "willst", "wollt"], 0, "er → will"],
     ["Ich möchte eine Pizza ___.", ["bestellen", "bestelle", "bestellt"], 0, "Modalverb + Infinitiv am Ende"],
     ["___ ihr mit ins Kino kommen?", ["Wollt", "Will", "Wollen"], 0, "ihr → wollt"],
     ["Wir ___ bitte zahlen.", ["möchten", "möchte", "möchtet"], 0, "wir → möchten"]]);

  add("A1", "a1-perfekt-haben", "Perfekt mit haben",
    "The spoken past: haben + participle at the end. Regular: ge…t (gemacht, gelernt). Many irregular verbs: ge…en (gegessen, gesehen).",
    "الماضي في الكلام: haben + اسم المفعول في آخر الجملة. الأفعال المنتظمة: ge…t (gemacht)، وكثير من غير المنتظمة: ge…en (gegessen).",
    "Perfekt = haben/sein + Partizip II am Satzende. Regelmäßig ge…t, oft unregelmäßig ge…en.",
    ["Ich habe Deutsch gelernt.", "Hast du schon gegessen?"],
    [["Gestern habe ich viel ___.", ["gearbeitet", "arbeitet", "gearbeitet hat"], 0, "Partizip II von arbeiten → gearbeitet"],
     ["___ du den Film gesehen?", ["Hast", "Bist", "Hat"], 0, "sehen → Perfekt mit haben"],
     ["Wir haben Pizza ___.", ["gegessen", "geesst", "gegesst"], 0, "essen → gegessen"],
     ["Sie hat mir eine E-Mail ___.", ["geschrieben", "geschreibt", "schreibt"], 0, "schreiben → geschrieben"],
     ["Was habt ihr am Wochenende ___?", ["gemacht", "macht", "gemachen"], 0, "machen → gemacht"]]);

  add("A1", "a1-perfekt-sein", "Perfekt mit sein",
    "Verbs of movement from A to B and of change (gehen, fahren, kommen, aufstehen, werden) and bleiben, sein form the perfect with sein.",
    "أفعال الحركة من مكان إلى آخر وأفعال التغيّر (gehen, fahren, kommen, aufstehen, werden) وكذلك bleiben وsein تكوّن الماضي التام مع sein.",
    "Verben der Bewegung (von A nach B), der Veränderung sowie bleiben und sein bilden das Perfekt mit „sein“.",
    ["Ich bin nach Berlin geflogen.", "Wann bist du aufgestanden?"],
    [["Wir ___ mit dem Bus gefahren.", ["sind", "haben", "seid"], 0, "fahren (Bewegung) → sein"],
     ["Er ___ um 7 Uhr aufgestanden.", ["ist", "hat", "wird"], 0, "aufstehen → sein"],
     ["Ich ___ gestern zu Hause geblieben.", ["bin", "habe", "werde"], 0, "bleiben → sein"],
     ["___ ihr schon in Petra gewesen?", ["Seid", "Habt", "Sind"], 0, "sein → Perfekt mit sein, ihr → seid"],
     ["Sie ist spät nach Hause ___.", ["gekommen", "gekommt", "kommen"], 0, "kommen → gekommen"]]);

  add("A1", "a1-imperativ", "Imperativ",
    "Requests: Sie-form: Kommen Sie! du-form: verb stem without -st: Komm! / Nimm! ihr-form: Kommt! Add 'bitte' to be polite.",
    "صيغة الأمر: مع Sie: Kommen Sie! ومع du: جذر الفعل بدون ‎-st: Komm! / Nimm! ومع ihr: Kommt! أضف bitte للتهذيب.",
    "Imperativ: Kommen Sie! – Komm! – Kommt! Mit „bitte“ ist er höflicher.",
    ["Öffnen Sie bitte das Fenster.", "Sei leise!"],
    [["(du, warten) ___ bitte einen Moment!", ["Warte", "Wartest", "Wartet"], 0, "du-Imperativ: Stamm + e → Warte"],
     ["(Sie, nehmen) ___ Sie bitte Platz!", ["Nehmen", "Nimm", "Nehmt"], 0, "Sie-Imperativ = Infinitiv + Sie"],
     ["(du, lesen) ___ den Text laut!", ["Lies", "Les", "Liest"], 0, "lesen → du liest → Lies!"],
     ["(ihr, sein) ___ bitte pünktlich!", ["Seid", "Sind", "Sei"], 0, "sein, ihr → Seid!"],
     ["(du, sprechen) ___ bitte langsamer!", ["Sprich", "Sprech", "Sprichst"], 0, "sprechen → du sprichst → Sprich!"]]);

  add("A1", "a1-pronomen", "mich, mir – dich, dir",
    "Personal pronouns change with the case. Accusative: mich, dich, ihn, sie, es, uns, euch. Dative: mir, dir, ihm, ihr, uns, euch, ihnen.",
    "الضمائر الشخصية تتغير بحسب الحالة. النصب (Akkusativ): mich, dich, ihn, sie, es. الجر (Dativ): mir, dir, ihm, ihr, ihnen.",
    "Personalpronomen im Akkusativ: mich, dich, ihn … im Dativ: mir, dir, ihm, ihr …",
    ["Kannst du mir helfen?", "Ich rufe dich morgen an."],
    [["Das Buch gefällt ___. (ich)", ["mir", "mich", "ich"], 0, "gefallen + Dativ → mir"],
     ["Ich besuche ___ morgen. (du)", ["dich", "dir", "du"], 0, "besuchen + Akkusativ → dich"],
     ["Wo ist Ahmad? Ich sehe ___ nicht.", ["ihn", "ihm", "er"], 0, "sehen + Akkusativ, maskulin → ihn"],
     ["Kannst du ___ bitte helfen? (wir)", ["uns", "unser", "wir"], 0, "helfen + Dativ → uns"],
     ["Ich gratuliere ___ zum Geburtstag. (sie, Singular)", ["ihr", "sie", "ihn"], 0, "gratulieren + Dativ, feminin → ihr"]]);

  add("A1", "a1-sollen-duerfen-muessen", "müssen, dürfen, sollen",
    "müssen = it is necessary, dürfen = it is allowed (nicht dürfen = forbidden), sollen = someone else says you should.",
    "müssen = ضروري، dürfen = مسموح (nicht dürfen = ممنوع)، sollen = شخص آخر يطلب منك ذلك.",
    "müssen = notwendig, dürfen = erlaubt (nicht dürfen = verboten), sollen = jemand anderes sagt es.",
    ["Hier darf man nicht rauchen.", "Der Arzt sagt, ich soll viel trinken."],
    [["Hier ___ man nicht parken. Das ist verboten.", ["darf", "muss", "soll"], 0, "verboten → nicht dürfen"],
     ["Ich habe Fieber. Ich ___ zum Arzt gehen.", ["muss", "darf", "will"], 0, "notwendig → müssen"],
     ["Meine Mutter sagt, ich ___ mein Zimmer aufräumen.", ["soll", "darf", "kann"], 0, "jemand anderes sagt es → sollen"],
     ["___ ich das Fenster öffnen? – Ja, das darfst du.", ["Darf", "Muss", "Soll"], 0, "um Erlaubnis bitten → dürfen"],
     ["Du ___ nicht kommen, wenn du keine Zeit hast.", ["musst", "darfst", "sollst"], 0, "nicht müssen = nicht notwendig"]]);

  /* ------------------------------------------------------------------ A2 */
  add("A2", "a2-dat-akk", "Dativ und Akkusativ im Satz",
    "Verbs like geben, schenken, zeigen take a person (dative) and a thing (accusative). Nouns: dative before accusative. Pronoun object first: Ich gebe ihn dem Kind.",
    "أفعال مثل geben وschenken وzeigen تأخذ شخصًا في حالة الجر (Dativ) وشيئًا في حالة النصب (Akkusativ). مع الأسماء: الـDativ قبل الـAkkusativ. ومع الضمير: يأتي ضمير النصب أولًا.",
    "Bei geben, schenken, zeigen: Person im Dativ, Sache im Akkusativ. Zwei Nomen: Dativ vor Akkusativ; Akkusativpronomen steht vorn.",
    ["Ich schenke meiner Mutter Blumen.", "Ich schenke sie ihr."],
    [["Ich zeige ___ die Stadt. (mein Freund)", ["meinem Freund", "meinen Freund", "mein Freund"], 0, "Person → Dativ: meinem"],
     ["Kannst du ___ das Salz geben? (ich)", ["mir", "mich", "meiner"], 0, "Person → Dativ: mir"],
     ["Das Buch? Ich gebe ___ morgen.", ["es dir", "dir es", "dich es"], 0, "Akkusativpronomen vor Dativpronomen"],
     ["Wir schenken ___ einen Gutschein. (die Lehrerin)", ["der Lehrerin", "die Lehrerin", "den Lehrerin"], 0, "die → der im Dativ"],
     ["Erklärst du ___ die Aufgabe? (die Kinder)", ["den Kindern", "die Kinder", "der Kinder"], 0, "Dativ Plural: den Kindern (+n)"]]);

  add("A2", "a2-adj-def", "Adjektive nach der, die, das",
    "After der/die/das the adjective ends in -e (nominative singular, accusative fem./neut.) and in -en everywhere else.",
    "بعد der/die/das تنتهي الصفة بـ ‎-e في حالة الرفع المفرد (ومع المؤنث والمحايد في النصب)، وبـ ‎-en في باقي الحالات.",
    "Nach bestimmtem Artikel: -e im Nominativ Singular (und Akk. feminin/neutral), sonst -en.",
    ["Der neue Kollege ist nett.", "Ich nehme den roten Pullover."],
    [["Der ___ Tisch ist teuer.", ["große", "großen", "großer"], 0, "Nominativ Singular nach der → -e"],
     ["Ich kaufe den ___ Mantel.", ["schwarzen", "schwarze", "schwarzer"], 0, "Akkusativ maskulin → -en"],
     ["Die ___ Wohnung hat einen Balkon.", ["kleine", "kleinen", "kleiner"], 0, "Nominativ feminin → -e"],
     ["Wir wohnen in dem ___ Haus.", ["alten", "alte", "altes"], 0, "Dativ → -en"],
     ["Die ___ Studenten sind sehr motiviert.", ["neuen", "neue", "neuer"], 0, "Plural → -en"]]);

  add("A2", "a2-adj-indef", "Adjektive nach ein, kein, mein",
    "After ein/kein/mein the adjective shows the gender where the article cannot: ein großer Tisch, ein großes Haus, eine große Küche. Dative and plural: -en.",
    "بعد ein/kein/mein تُظهر الصفة جنس الاسم حين لا تظهره الأداة: ein großer Tisch, ein großes Haus, eine große Küche. وفي الجر والجمع: ‎-en.",
    "Nach ein/kein/mein zeigt das Adjektiv das Genus: ein großer Tisch, ein großes Haus. Dativ und Plural: -en.",
    ["Das ist ein schöner Tag.", "Sie hat keine eigene Wohnung."],
    [["Das ist ein ___ Film. (der Film)", ["guter", "gute", "guten"], 0, "ein + maskulin Nominativ → -er"],
     ["Ich habe ein ___ Handy. (das Handy)", ["neues", "neue", "neuen"], 0, "ein + neutral → -es"],
     ["Er wohnt mit seinem ___ Bruder zusammen.", ["älteren", "ältere", "älterer"], 0, "Dativ → -en"],
     ["Wir suchen eine ___ Wohnung.", ["günstige", "günstigen", "günstiger"], 0, "Akkusativ feminin → -e"],
     ["Ich habe keinen ___ Hunger.", ["großen", "großer", "große"], 0, "Akkusativ maskulin → -en"]]);

  add("A2", "a2-reflexiv", "Reflexive Verben",
    "Some verbs need a reflexive pronoun: sich freuen, sich ärgern, sich treffen. mich, dich, sich, uns, euch, sich.",
    "بعض الأفعال تحتاج ضميرًا انعكاسيًا: sich freuen (يفرح)، sich ärgern (ينزعج)، sich treffen (يلتقي). الضمائر: mich, dich, sich, uns, euch, sich.",
    "Reflexive Verben brauchen ein Reflexivpronomen: mich, dich, sich, uns, euch, sich.",
    ["Ich freue mich auf das Wochenende.", "Wir treffen uns um acht."],
    [["Ich ärgere ___ über den Stau.", ["mich", "mir", "sich"], 0, "ich → mich"],
     ["Freust du ___ auf die Reise?", ["dich", "dir", "sich"], 0, "du → dich"],
     ["Die Kinder waschen ___ die Hände.", ["sich", "ihnen", "ihr"], 0, "sie (Plural) → sich"],
     ["Wir treffen ___ vor der Uni.", ["uns", "euch", "sich"], 0, "wir → uns"],
     ["Habt ihr ___ schon angemeldet?", ["euch", "uns", "sich"], 0, "ihr → euch"]]);

  add("A2", "a2-verb-praep", "Verben mit Präposition",
    "Many verbs have a fixed preposition that you learn with them: warten auf + Akk., sich freuen auf/über + Akk., denken an + Akk., sich interessieren für + Akk., träumen von + Dat.",
    "كثير من الأفعال تأتي مع حرف جر ثابت يُحفظ معها: warten auf، sich freuen auf/über، denken an، sich interessieren für، träumen von.",
    "Viele Verben haben eine feste Präposition: warten auf, denken an, sich interessieren für, träumen von …",
    ["Ich warte auf den Bus.", "Sie interessiert sich für Kunst."],
    [["Wir warten ___ den Lehrer.", ["auf", "für", "an"], 0, "warten auf + Akkusativ"],
     ["Ich denke oft ___ meine Familie.", ["an", "von", "über"], 0, "denken an + Akkusativ"],
     ["Er interessiert sich ___ Fußball.", ["für", "an", "auf"], 0, "sich interessieren für"],
     ["Sie träumt ___ einer Reise nach Japan.", ["von", "auf", "für"], 0, "träumen von + Dativ"],
     ["Ich freue mich ___ dein Geschenk. Danke!", ["über", "auf", "an"], 0, "Freude über etwas, das schon da ist → über"]]);

  add("A2", "a2-wo-da", "worauf? – darauf",
    "For things, questions and pronouns combine with the preposition: Worauf wartest du? – Darauf. Add -r- before a vowel: wo-r-auf, da-r-an. For people: Auf wen? – Auf ihn.",
    "مع الأشياء يُدمج السؤال أو الضمير مع حرف الجر: Worauf wartest du? – Darauf. ونضيف ‎-r-‎ قبل حرف علة: wo-r-auf. ومع الأشخاص: Auf wen? – Auf ihn.",
    "Bei Sachen: wo(r)- und da(r)- + Präposition. Bei Personen: Präposition + Pronomen (auf wen? auf ihn).",
    ["Woran denkst du? – An die Prüfung.", "Ich freue mich darauf."],
    [["___ interessierst du dich? – Für Musik.", ["Wofür", "Für wen", "Worauf"], 0, "Sache + für → wofür"],
     ["Die Prüfung? Ich denke oft ___.", ["daran", "an ihn", "dafür"], 0, "Sache + an → daran"],
     ["___ wartest du? – Auf meine Schwester.", ["Auf wen", "Worauf", "Darauf"], 0, "Person → auf wen"],
     ["Das Wochenende? Ich freue mich schon ___!", ["darauf", "worauf", "auf es"], 0, "Sache + auf → darauf"],
     ["___ sprecht ihr? – Über den Film.", ["Worüber", "Über wen", "Darüber"], 0, "Sache + über → worüber"]]);

  add("A2", "a2-deshalb-trotzdem", "deshalb und trotzdem",
    "deshalb (that is why) and trotzdem (nevertheless) take position 1 or 3; the verb stays in position 2: Es regnet, trotzdem gehe ich spazieren.",
    "deshalb (لذلك) وtrotzdem (ومع ذلك) تأتيان في المكان الأول أو الثالث، ويبقى الفعل في المكان الثاني: Es regnet, trotzdem gehe ich spazieren.",
    "deshalb (Folge) und trotzdem (Gegensatz) stehen auf Position 1; das Verb folgt direkt danach.",
    ["Ich bin krank, deshalb bleibe ich zu Hause.", "Er ist müde, trotzdem lernt er weiter."],
    [["Der Bus kommt nicht, ___ nehme ich ein Taxi.", ["deshalb", "trotzdem", "obwohl"], 0, "Folge → deshalb"],
     ["Das Wetter ist schlecht, ___ machen wir das Picknick.", ["trotzdem", "deshalb", "weil"], 0, "Gegensatz → trotzdem"],
     ["Ich habe morgen eine Prüfung, deshalb ___.", ["lerne ich heute", "ich lerne heute", "heute ich lerne"], 0, "nach deshalb: Verb auf Position 2"],
     ["Sie hat wenig Geld, trotzdem ___.", ["reist sie gern", "sie reist gern", "reist gern sie"], 0, "nach trotzdem: Verb direkt danach"],
     ["Es ist spät, ___ gehe ich jetzt schlafen.", ["deshalb", "trotzdem", "denn"], 0, "Folge → deshalb"]]);

  add("A2", "a2-praeteritum", "Präteritum",
    "In written stories the simple past is common. Regular: ich machte, er sagte. Irregular verbs change the stem: ging, kam, sah, fand. Modal verbs: konnte, musste, wollte, durfte.",
    "في القصص المكتوبة يُستخدم الماضي البسيط (Präteritum) كثيرًا. المنتظم: ich machte، وغير المنتظم يغيّر الجذر: ging, kam, sah. وأفعال الكيفية: konnte, musste, wollte.",
    "Präteritum: regelmäßig -te (machte), unregelmäßig mit Stammwechsel (ging, kam). Modalverben: konnte, musste …",
    ["Als Kind wohnte ich in Aqaba.", "Wir konnten nicht kommen."],
    [["Früher ___ er jeden Tag Fußball. (spielen)", ["spielte", "spielt", "gespielt"], 0, "regelmäßig → spielte"],
     ["Gestern ___ ich nicht kommen. (können)", ["konnte", "kann", "könnte"], 0, "können → konnte"],
     ["Sie ___ spät nach Hause. (kommen)", ["kam", "kommte", "kamte"], 0, "kommen → kam"],
     ["Wir ___ lange auf den Zug warten. (müssen)", ["mussten", "müssten", "muss"], 0, "müssen → mussten"],
     ["Plötzlich ___ er seinen alten Freund. (sehen)", ["sah", "sehte", "sieht"], 0, "sehen → sah"]]);

  add("A2", "a2-lassen", "Das Verb lassen",
    "lassen means 'to have something done' (Ich lasse mein Auto reparieren) or 'to let/allow' (Lass mich bitte schlafen). It works like a modal verb: infinitive at the end.",
    "الفعل lassen يعني «أجعل غيري يفعل شيئًا» (Ich lasse mein Auto reparieren) أو «أسمح/أترك» (Lass mich schlafen). يعمل مثل أفعال الكيفية: المصدر في آخر الجملة.",
    "lassen = etwas machen lassen (Auftrag) oder erlauben. Infinitiv am Satzende.",
    ["Ich lasse meine Haare schneiden.", "Lass die Tür bitte offen."],
    [["Mein Handy ist kaputt. Ich ___ es reparieren.", ["lasse", "lässt", "lassen"], 0, "ich → lasse"],
     ["Er ___ seine Kinder abends nicht fernsehen.", ["lässt", "lasst", "lasse"], 0, "er → lässt"],
     ["Wir lassen das Essen ___.", ["liefern", "geliefert", "liefert"], 0, "lassen + Infinitiv"],
     ["___ mich bitte in Ruhe!", ["Lass", "Lässt", "Lasse"], 0, "Imperativ du → Lass!"],
     ["Wo ___ ihr eure Fotos drucken?", ["lasst", "lässt", "lassen"], 0, "ihr → lasst"]]);

  add("A2", "a2-relativ", "Relativsätze (Nominativ, Akkusativ)",
    "A relative clause describes a noun. The relative pronoun has the gender of the noun and the case of its role in the clause; the verb goes to the end: der Mann, der dort steht / den ich kenne.",
    "جملة الصلة تصف اسمًا. الضمير الموصول يأخذ جنس الاسم وحالته بحسب دوره في جملة الصلة، والفعل في آخرها: der Mann, der dort steht / den ich kenne.",
    "Relativpronomen: Genus vom Nomen, Kasus aus dem Relativsatz. Das Verb steht am Ende.",
    ["Das ist die Frau, die neben mir wohnt.", "Der Film, den wir gesehen haben, war super."],
    [["Das ist der Kollege, ___ aus Wien kommt.", ["der", "den", "dem"], 0, "Subjekt, maskulin → der"],
     ["Das ist der Kollege, ___ ich gestern getroffen habe.", ["den", "der", "dem"], 0, "Akkusativobjekt, maskulin → den"],
     ["Wie heißt das Buch, ___ du liest?", ["das", "der", "die"], 0, "Akkusativ neutral → das"],
     ["Die Wohnung, ___ wir gemietet haben, ist hell.", ["die", "der", "den"], 0, "Akkusativ feminin → die"],
     ["Die Studenten, ___ zu spät kommen, warten draußen.", ["die", "der", "denen"], 0, "Nominativ Plural → die"]]);

  add("A2", "a2-passiv", "Passiv Präsens",
    "The passive puts the action in focus: werden + participle. Das Haus wird gebaut. Who does it can be added with von + dative.",
    "المبني للمجهول يركّز على الفعل نفسه: werden + اسم المفعول. Das Haus wird gebaut. ويمكن ذكر الفاعل بـ von + Dativ.",
    "Passiv = werden + Partizip II. Der Täter (optional) mit von + Dativ.",
    ["Hier wird Deutsch gesprochen.", "Die Briefe werden morgen verschickt."],
    [["Die Tür ___ um 8 Uhr geöffnet.", ["wird", "werden", "hat"], 0, "Singular → wird"],
     ["In diesem Restaurant ___ frische Speisen gekocht.", ["werden", "wird", "wurde"], 0, "Plural → werden"],
     ["Das Auto wird morgen ___.", ["repariert", "reparieren", "repariert wird"], 0, "Partizip II am Ende"],
     ["Der Text wird ___ einer Studentin übersetzt.", ["von", "durch", "mit"], 0, "Person → von + Dativ"],
     ["Wo ___ die Prüfung geschrieben?", ["wird", "werden", "würde"], 0, "die Prüfung → wird"]]);

  add("A2", "a2-n-dekl", "n-Deklination",
    "Some masculine nouns add -(e)n in every case except the nominative: der Kollege → den Kollegen, der Student → dem Studenten, der Herr → Herrn.",
    "بعض الأسماء المذكرة تضيف ‎-(e)n في كل الحالات ما عدا الرفع: der Kollege ← den Kollegen، der Student ← dem Studenten.",
    "Einige maskuline Nomen bekommen in allen Fällen außer Nominativ -(e)n: den Kollegen, dem Studenten.",
    ["Ich frage den Nachbarn.", "Das Buch gehört dem Studenten."],
    [["Kennst du den neuen ___? (der Kollege)", ["Kollegen", "Kollege", "Kollegens"], 0, "Akkusativ → Kollegen"],
     ["Ich spreche mit dem ___. (der Student)", ["Studenten", "Student", "Studente"], 0, "Dativ → Studenten"],
     ["Wir besuchen unseren ___. (der Nachbar)", ["Nachbarn", "Nachbar", "Nachbaren"], 0, "Akkusativ → Nachbarn"],
     ["Sehr geehrter ___ Saleh, …", ["Herr", "Herrn", "Herren"], 0, "Nominativ (Anrede) → Herr"],
     ["Der Brief ist für ___ Saleh.", ["Herrn", "Herr", "Herren"], 0, "für + Akkusativ → Herrn"]]);

  add("A2", "a2-lokal", "durch, um … herum, gegenüber",
    "More place prepositions: durch + Akk. (through), um … herum + Akk. (around), an … vorbei + Dat. (past), gegenüber + Dat. (opposite).",
    "حروف جر مكانية أخرى: durch + Akk. (عبر)، um … herum + Akk. (حول)، an … vorbei + Dat. (مرورًا بـ)، gegenüber + Dat. (مقابل).",
    "durch + Akk., um … herum + Akk., an … vorbei + Dat., gegenüber + Dat.",
    ["Wir gehen durch den Park.", "Die Apotheke ist gegenüber dem Bahnhof."],
    [["Wir fahren ___ den Tunnel.", ["durch", "um", "gegenüber"], 0, "durch etwas hindurch"],
     ["Geh einfach am Supermarkt ___.", ["vorbei", "herum", "durch"], 0, "an … vorbei"],
     ["Das Café liegt ___ der Bank.", ["gegenüber", "durch", "um"], 0, "gegenüber + Dativ"],
     ["Die Kinder laufen um den Tisch ___.", ["herum", "vorbei", "durch"], 0, "um … herum"],
     ["Der Weg führt durch ___ Wald.", ["den", "dem", "der"], 0, "durch + Akkusativ → den Wald"]]);

  /* ------------------------------------------------------------------ B1 */
  add("B1", "b1-als-wenn", "als oder wenn?",
    "For the past: 'als' for one event or one period (Als ich Kind war …), 'wenn' for repeated events (Immer wenn …). For the present and future always 'wenn'.",
    "للماضي: als لحدث واحد أو فترة واحدة (Als ich Kind war)، وwenn للأحداث المتكررة (Immer wenn). وفي الحاضر والمستقبل دائمًا wenn.",
    "Vergangenheit, einmalig: als. Vergangenheit, wiederholt: (immer) wenn. Gegenwart/Zukunft: wenn.",
    ["Als ich nach Deutschland kam, sprach ich kaum Deutsch.", "Wenn ich Zeit habe, lese ich."],
    [["___ ich zehn Jahre alt war, zogen wir nach Amman.", ["Als", "Wenn", "Wann"], 0, "einmalig, Vergangenheit → als"],
     ["Immer ___ es regnete, blieben wir zu Hause.", ["wenn", "als", "wann"], 0, "wiederholt → wenn"],
     ["___ du morgen kommst, kochen wir zusammen.", ["Wenn", "Als", "Wann"], 0, "Zukunft → wenn"],
     ["Ich weiß nicht, ___ der Zug kommt.", ["wann", "wenn", "als"], 0, "indirekte Frage nach der Zeit → wann"],
     ["___ ich die Nachricht las, war ich sehr froh.", ["Als", "Wenn", "Wann"], 0, "einmalig, Vergangenheit → als"]]);

  add("B1", "b1-folge", "darum, deswegen, daher",
    "darum, deswegen and daher mean the same as deshalb: they give a consequence. Verb in position 2 after them.",
    "darum وdeswegen وdaher بمعنى deshalb (لذلك)، وتعبّر عن نتيجة. يأتي الفعل بعدها في المكان الثاني.",
    "darum, deswegen, daher = deshalb (Folge). Danach steht das Verb.",
    ["Ich möchte in Deutschland studieren, darum lerne ich Deutsch.", "Es gab einen Unfall, daher kam ich zu spät."],
    [["Die Mieten sind hoch, ___ wohnen viele Studierende in WGs.", ["deswegen", "obwohl", "trotzdem"], 0, "Folge → deswegen"],
     ["Er war krank, daher ___.", ["konnte er nicht kommen", "er konnte nicht kommen", "nicht kommen konnte er"], 0, "Verb direkt nach daher"],
     ["Ich spreche gut Englisch, ___ bekomme ich oft internationale Gäste.", ["darum", "denn", "weil"], 0, "Folge → darum"],
     ["Es ist schon spät, ___ müssen wir los.", ["deswegen", "denn", "weil"], 0, "Folge, und das Verb steht direkt danach → deswegen (denn und weil nennen einen Grund)"],
     ["Der Zug hatte Verspätung, ___ habe ich den Anschluss verpasst.", ["deswegen", "weil", "obwohl"], 0, "Folge + Verb auf Position 2 → deswegen"]]);

  add("B1", "b1-adj-komp", "Komparativ und Superlativ vor dem Nomen",
    "Before a noun, comparatives and superlatives take normal adjective endings: ein schnelleres Auto, der beste Freund, mit dem günstigsten Angebot.",
    "قبل الاسم تأخذ صيغتا المقارنة والتفضيل نهايات الصفة العادية: ein schnelleres Auto، der beste Freund، mit dem günstigsten Angebot.",
    "Vor dem Nomen bekommen Komparativ und Superlativ die normale Adjektivendung.",
    ["Ich suche eine größere Wohnung.", "Das ist der schönste Tag meines Lebens."],
    [["Wir brauchen einen ___ Computer. (schnell, Komparativ)", ["schnelleren", "schneller", "schnellere"], 0, "Akkusativ maskulin nach einen → -en"],
     ["Das ist das ___ Restaurant der Stadt. (gut, Superlativ)", ["beste", "besten", "bestes"], 0, "Nominativ nach das → -e"],
     ["Sie hat die ___ Note bekommen. (hoch, Superlativ)", ["höchste", "höchsten", "hochste"], 0, "Akkusativ feminin nach die → -e"],
     ["Ich wohne jetzt in einer ___ Wohnung. (klein, Komparativ)", ["kleineren", "kleinere", "kleiner"], 0, "Dativ → -en"],
     ["Mit dem ___ Angebot sparen Sie Geld. (günstig, Superlativ)", ["günstigsten", "günstigste", "günstigster"], 0, "Dativ → -en"]]);

  add("B1", "b1-damit-umzu", "damit und um … zu",
    "Both express purpose. Same subject in both parts: um … zu + infinitive. Different subjects: damit + verb at the end.",
    "كلاهما للتعبير عن الهدف. إذا كان الفاعل واحدًا في الجزأين: um … zu + المصدر. وإذا اختلف الفاعل: damit والفعل في آخر الجملة.",
    "Finalsätze: gleiches Subjekt → um … zu; verschiedene Subjekte → damit.",
    ["Ich lerne Deutsch, um in Deutschland zu studieren.", "Ich erkläre es langsam, damit alle es verstehen."],
    [["Ich spare Geld, ___ ein Auto zu kaufen.", ["um", "damit", "dass"], 0, "gleiches Subjekt + zu → um"],
     ["Die Lehrerin spricht laut, ___ alle sie hören.", ["damit", "um", "weil"], 0, "verschiedene Subjekte → damit"],
     ["Er steht früh auf, um pünktlich ___.", ["zu sein", "ist", "sein"], 0, "um … zu + Infinitiv"],
     ["Wir fahren mit dem Zug, ___ wir keinen Parkplatz suchen müssen.", ["damit", "um", "denn"], 0, "Zweck mit neuem Subjekt → damit"],
     ["Sie macht ein Praktikum, um Erfahrungen ___.", ["zu sammeln", "sammeln", "gesammelt"], 0, "um … zu sammeln"]]);

  add("B1", "b1-null-adj", "Adjektive ohne Artikel",
    "Without an article the adjective takes the ending of der/die/das: frischer Kaffee, kalte Milch, mit heißem Wasser. Exception: genitive masc./neut. -en.",
    "بدون أداة تأخذ الصفة نهاية der/die/das: frischer Kaffee، kalte Milch، mit heißem Wasser. الاستثناء: المضاف إليه للمذكر والمحايد ‎-en.",
    "Ohne Artikel trägt das Adjektiv die Artikelendung: frischer Kaffee, mit heißem Wasser.",
    ["Ich trinke gern schwarzen Tee.", "Mit freundlichen Grüßen"],
    [["___ Kaffee schmeckt am besten. (frisch)", ["Frischer", "Frische", "Frischen"], 0, "der Kaffee, Nominativ → -er"],
     ["Wir suchen ___ Mitarbeiter. (erfahren, Plural)", ["erfahrene", "erfahrenen", "erfahrener"], 0, "Plural Akkusativ ohne Artikel → -e"],
     ["Mit ___ Grüßen", ["freundlichen", "freundliche", "freundlicher"], 0, "Dativ Plural → -en"],
     ["Ich wasche das Obst mit ___ Wasser. (kalt)", ["kaltem", "kalten", "kaltes"], 0, "das Wasser, Dativ → -em"],
     ["Sie trinkt gern ___ Milch. (warm)", ["warme", "warmer", "warmen"], 0, "die Milch, Akkusativ → -e"]]);

  add("B1", "b1-inf-zu", "Infinitiv mit zu",
    "After many verbs and expressions the second verb takes 'zu': Ich habe vergessen, dich anzurufen. Es ist wichtig, pünktlich zu sein. With separable verbs zu goes in the middle.",
    "بعد كثير من الأفعال والتعابير يأتي الفعل الثاني مع zu: Ich habe vergessen, dich anzurufen. وفي الأفعال المنفصلة تأتي zu في الوسط: anzurufen.",
    "Nach vielen Verben/Ausdrücken: zu + Infinitiv. Trennbare Verben: an-zu-rufen.",
    ["Ich habe keine Lust, heute zu kochen.", "Vergiss nicht, das Licht auszumachen."],
    [["Es ist schwer, eine Wohnung ___.", ["zu finden", "finden", "gefunden"], 0, "Es ist schwer, … zu + Infinitiv"],
     ["Hast du Zeit, mir ___?", ["zu helfen", "helfen", "hilfst"], 0, "Zeit haben, … zu"],
     ["Ich habe vergessen, dich ___.", ["anzurufen", "zu anrufen", "anrufen"], 0, "trennbar: an-zu-rufen"],
     ["Wir versuchen, jeden Tag Deutsch ___.", ["zu sprechen", "sprechen", "sprechen zu"], 0, "versuchen, … zu"],
     ["Ich kann heute ___.", ["kommen", "zu kommen", "kommt"], 0, "nach Modalverben kein zu!"]]);

  add("B1", "b1-wegen-trotz", "wegen und trotz + Genitiv",
    "wegen (because of) and trotz (despite) take the genitive in written German: wegen des Regens, trotz der Kälte. In speech the dative is also common.",
    "wegen (بسبب) وtrotz (رغم) تأتيان مع المضاف إليه (Genitiv) في اللغة المكتوبة: wegen des Regens، trotz der Kälte. وفي الكلام يُستخدم الـDativ أيضًا.",
    "wegen (Grund) und trotz (Gegengrund) + Genitiv: wegen des Regens, trotz der Kälte.",
    ["Wegen des Streiks fahren keine Busse.", "Trotz des schlechten Wetters gingen wir wandern."],
    [["___ des Regens bleiben wir drinnen.", ["Wegen", "Trotz", "Obwohl"], 0, "Grund → wegen"],
     ["___ der Hitze spielten die Kinder draußen.", ["Trotz", "Wegen", "Weil"], 0, "Gegengrund → trotz"],
     ["Wegen ___ Staus kam ich zu spät.", ["des", "dem", "den"], 0, "der Stau, Genitiv → des Staus"],
     ["Trotz ___ guten Vorbereitung war die Prüfung schwer.", ["der", "die", "den"], 0, "die Vorbereitung, Genitiv → der"],
     ["Der Flug wurde wegen ___ Sturms gestrichen.", ["eines", "einem", "einen"], 0, "Genitiv maskulin → eines Sturms"]]);

  add("B1", "b1-temporal", "bis, seit, bevor, während",
    "Time connectors with verb at the end: bevor (before), während (while), seit (since), bis (until).",
    "أدوات ربط زمنية والفعل في آخر الجملة: bevor (قبل أن)، während (بينما)، seit (منذ أن)، bis (إلى أن).",
    "Temporale Konnektoren (Verb am Ende): bevor, während, seit, bis.",
    ["Bevor ich schlafe, lese ich.", "Seit sie in Berlin wohnt, fährt sie Rad."],
    [["___ ich frühstücke, dusche ich.", ["Bevor", "Während", "Seit"], 0, "zuerst duschen → bevor ich frühstücke"],
     ["___ er kocht, hört er gleichzeitig Musik.", ["Während", "Bevor", "Bis"], 0, "gleichzeitig → während"],
     ["___ ich in Jordanien lebe, esse ich jeden Tag Hummus.", ["Seit", "Bis", "Bevor"], 0, "Beginn in der Vergangenheit bis jetzt → seit"],
     ["Warte hier, ___ ich zurückkomme.", ["bis", "seit", "während"], 0, "Ende eines Zeitraums → bis"],
     ["Ich mache die Hausaufgaben, bevor ich ___.", ["fernsehe", "sehe fern", "fernsehen"], 0, "Nebensatz: trennbares Verb zusammen am Ende"]]);

  add("B1", "b1-relativ-praep", "Relativsätze mit Präposition",
    "If the verb needs a preposition, it stands before the relative pronoun, which takes the preposition's case: der Freund, mit dem ich reise; das Thema, über das wir sprechen.",
    "إذا احتاج الفعل حرف جر، يأتي حرف الجر قبل الضمير الموصول الذي يأخذ حالته: der Freund, mit dem ich reise؛ das Thema, über das wir sprechen.",
    "Präposition + Relativpronomen; der Kasus kommt von der Präposition: mit dem, über das, auf die.",
    ["Das ist die Stadt, in der ich geboren bin.", "Der Kurs, für den ich mich angemeldet habe, beginnt morgen."],
    [["Das ist der Kollege, mit ___ ich das Projekt mache.", ["dem", "den", "der"], 0, "mit + Dativ, maskulin → dem"],
     ["Die Stadt, in ___ ich studiere, ist sehr grün.", ["der", "die", "dem"], 0, "in + Dativ (wo?), feminin → der"],
     ["Das Thema, über ___ wir diskutieren, ist wichtig.", ["das", "dem", "den"], 0, "über + Akkusativ, neutral → das"],
     ["Die Freunde, ___ ich oft telefoniere, wohnen in Kanada.", ["mit denen", "mit den", "mit die"], 0, "Dativ Plural → denen"],
     ["Der Bus, auf ___ ich warte, kommt nicht.", ["den", "dem", "der"], 0, "warten auf + Akkusativ → den"]]);

  add("B1", "b1-sodass", "sodass und so …, dass",
    "sodass / so …, dass express a consequence; verb at the end: Es regnete so stark, dass das Spiel ausfiel.",
    "sodass و so …, dass تعبّران عن النتيجة، والفعل في آخر الجملة: Es regnete so stark, dass das Spiel ausfiel.",
    "Folge: sodass / so …, dass (Verb am Ende).",
    ["Er war so müde, dass er sofort einschlief.", "Der Zug war voll, sodass wir stehen mussten."],
    [["Der Kaffee war ___ heiß, dass ich ihn nicht trinken konnte.", ["so", "sehr", "zu"], 0, "so …, dass"],
     ["Es gab viel Verkehr, ___ wir zu spät kamen.", ["sodass", "damit", "obwohl"], 0, "Folge → sodass"],
     ["Sie sprach so leise, dass niemand sie ___.", ["verstand", "verstehen", "versteht sie"], 0, "Verb am Ende, Präteritum"],
     ["Ich habe viel geübt, sodass ich die Prüfung ___.", ["bestanden habe", "habe bestanden", "bestehe habe"], 0, "Nebensatz: Hilfsverb ganz am Ende"],
     ["Das Zimmer ist so klein, ___ kaum ein Bett hineinpasst.", ["dass", "damit", "weil"], 0, "so …, dass"]]);

  add("B1", "b1-zweiteilig-1", "weder … noch, nicht nur … sondern auch, sowohl … als auch",
    "Two-part connectors: weder … noch (neither … nor), nicht nur … sondern auch (not only … but also), sowohl … als auch (both … and).",
    "أدوات ربط من جزأين: weder … noch (لا … ولا)، nicht nur … sondern auch (ليس فقط … بل أيضًا)، sowohl … als auch (كلٌّ من … و).",
    "Zweiteilige Konnektoren: weder … noch, nicht nur … sondern auch, sowohl … als auch.",
    ["Ich trinke weder Kaffee noch Tee.", "Sie spricht nicht nur Arabisch, sondern auch Deutsch."],
    [["Er hat ___ Zeit noch Geld.", ["weder", "sowohl", "nicht nur"], 0, "weder … noch"],
     ["Sie spielt sowohl Klavier ___ Gitarre.", ["als auch", "noch", "sondern auch"], 0, "sowohl … als auch"],
     ["Das Hotel ist nicht nur billig, ___ sehr sauber.", ["sondern auch", "aber auch", "als auch"], 0, "nicht nur … sondern auch"],
     ["Wir können ___ heute noch morgen kommen.", ["weder", "entweder", "sowohl"], 0, "weder … noch"],
     ["___ Studierende als auch Lehrende nutzen die App.", ["Sowohl", "Weder", "Nicht nur"], 0, "sowohl … als auch"]]);

  add("B1", "b1-zweiteilig-2", "entweder … oder, zwar … aber, je … desto",
    "entweder … oder (either … or), zwar … aber (it is true … but), je + comparative … desto + comparative (the more … the more).",
    "entweder … oder (إمّا … أو)، zwar … aber (صحيح أنّ … لكن)، je + مقارنة … desto + مقارنة (كلّما … كلّما).",
    "entweder … oder (Alternative), zwar … aber (Einschränkung), je … desto + Komparativ.",
    ["Wir fahren entweder mit dem Zug oder mit dem Bus.", "Je mehr ich lese, desto besser verstehe ich."],
    [["Je länger ich in Berlin wohne, ___ besser gefällt es mir.", ["desto", "als", "so"], 0, "je … desto"],
     ["Die Wohnung ist zwar klein, ___ sehr hell.", ["aber", "sondern", "oder"], 0, "zwar … aber"],
     ["Du kannst ___ heute oder morgen bezahlen.", ["entweder", "weder", "zwar"], 0, "entweder … oder"],
     ["Je mehr du übst, desto ___ sprichst du.", ["sicherer", "sicher", "am sichersten"], 0, "desto + Komparativ"],
     ["Je früher wir losfahren, desto ___ kommen wir an.", ["früher", "früh", "frühesten"], 0, "desto + Komparativ, dann Verb"]]);

  add("B1", "b1-indem", "indem",
    "indem answers 'how?' – it names the way or means: Man lernt Wörter, indem man sie oft wiederholt. Verb at the end.",
    "indem تجيب عن «كيف؟» وتبيّن الطريقة أو الوسيلة: Man lernt Wörter, indem man sie oft wiederholt. والفعل في آخر الجملة.",
    "indem (Mittel/Art und Weise, Frage: wie?). Verb am Ende.",
    ["Sie verbessert ihr Deutsch, indem sie Podcasts hört.", "Man spart Energie, indem man das Licht ausmacht."],
    [["Man bleibt fit, ___ man regelmäßig Sport macht.", ["indem", "damit", "sodass"], 0, "Mittel/Weg → indem"],
     ["Er hat Geld gespart, indem er weniger ___.", ["ausgegeben hat", "hat ausgegeben", "ausgeben"], 0, "Nebensatz: Hilfsverb am Ende"],
     ["Wie kann ich Wörter besser lernen? – ___ du sie in Sätzen benutzt.", ["Indem", "Damit", "Um"], 0, "Antwort auf wie? → indem"],
     ["Wir schützen die Umwelt, indem wir weniger Plastik ___.", ["benutzen", "zu benutzen", "benutzt"], 0, "Verb am Ende, wir → benutzen"],
     ["Sie fand die Wohnung, indem sie jeden Tag die Anzeigen ___.", ["las", "lesen", "liest sie"], 0, "Präteritum, Verb am Ende"]]);

  add("B1", "b1-plusquam", "Plusquamperfekt und nachdem",
    "The past perfect (hatte/war + participle) shows what happened before another past event. After 'nachdem' it is typical: Nachdem ich gegessen hatte, ging ich spazieren.",
    "الماضي الأسبق (hatte/war + اسم المفعول) يبيّن ما حدث قبل حدث آخر في الماضي، ويأتي عادة بعد nachdem: Nachdem ich gegessen hatte, ging ich spazieren.",
    "Plusquamperfekt = hatte/war + Partizip II: Vorzeitigkeit in der Vergangenheit, typisch nach „nachdem“.",
    ["Nachdem sie das Studium beendet hatte, fand sie sofort eine Stelle.", "Der Film hatte schon begonnen."],
    [["Nachdem wir ___, gingen wir ins Kino.", ["gegessen hatten", "gegessen haben", "aßen"], 0, "nachdem + Plusquamperfekt"],
     ["Als ich ankam, ___ der Zug schon abgefahren.", ["war", "hatte", "ist"], 0, "abfahren → sein → war"],
     ["Nachdem sie die Prüfung bestanden ___, feierte sie.", ["hatte", "war", "hat"], 0, "bestehen → haben → hatte"],
     ["Er war müde, weil er schlecht ___ hatte.", ["geschlafen", "schlief", "schlafen"], 0, "Plusquamperfekt: hatte + Partizip II"],
     ["Nachdem der Regen ___ hatte, gingen wir raus.", ["aufgehört", "aufhören", "hörte auf"], 0, "aufhören → aufgehört"]]);

  add("B1", "b1-passiv-praet", "Passiv Präteritum und Perfekt",
    "Past passive: wurde + participle (Das Haus wurde 1990 gebaut). Perfect passive: ist + participle + worden (Das Haus ist renoviert worden).",
    "المبني للمجهول في الماضي: wurde + اسم المفعول (Das Haus wurde 1990 gebaut). وفي الماضي التام: ist + اسم المفعول + worden.",
    "Passiv Präteritum: wurde + Partizip II. Passiv Perfekt: ist + Partizip II + worden.",
    ["Die Brücke wurde 2010 eröffnet.", "Mein Zeugnis ist anerkannt worden."],
    [["Die Universität ___ 2005 gegründet.", ["wurde", "wird", "würde"], 0, "Vergangenheit → wurde"],
     ["Die Fenster sind gestern geputzt ___.", ["worden", "geworden", "werden"], 0, "Passiv Perfekt → worden"],
     ["Die Briefe ___ schon gestern verschickt.", ["wurden", "wurde", "worden"], 0, "Plural → wurden"],
     ["Der Antrag ist leider abgelehnt ___.", ["worden", "geworden", "wurde"], 0, "Passiv Perfekt → worden"],
     ["Wann ___ das Museum gebaut?", ["wurde", "worden", "hat"], 0, "Passiv Präteritum → wurde"]]);

  add("B1", "b1-ohne-statt", "ohne … zu, statt … zu, brauchen … zu",
    "ohne … zu (without doing), statt … zu (instead of doing). 'nicht brauchen … zu' = 'nicht müssen': Du brauchst nicht zu kommen.",
    "ohne … zu (بدون أن)، statt … zu (بدلًا من أن). و nicht brauchen … zu تعني nicht müssen: Du brauchst nicht zu kommen (ليس عليك أن تأتي).",
    "ohne … zu, (an)statt … zu + Infinitiv. „nicht/nur brauchen … zu“ = „nicht/nur müssen“.",
    ["Er ging, ohne sich zu verabschieden.", "Du brauchst nur anzurufen."],
    [["Sie ging los, ___ einen Schirm mitzunehmen.", ["ohne", "statt", "um"], 0, "etwas fehlt → ohne … zu"],
     ["___ zu lernen, spielte er Computerspiele.", ["Statt", "Damit", "Um"], 0, "Alternative → statt … zu"],
     ["Du brauchst heute nicht ___ kochen.", ["zu", "zum", "um"], 0, "nicht brauchen + zu"],
     ["Er hat den Text übersetzt, ohne ein Wörterbuch ___.", ["zu benutzen", "benutzen", "benutzt"], 0, "ohne … zu + Infinitiv"],
     ["Sie brauchen das Formular nur ___.", ["zu unterschreiben", "unterschreiben", "unterschrieben"], 0, "nur brauchen + zu"]]);

  add("B1", "b1-als-ob", "als ob + Konjunktiv II",
    "als ob describes how something seems, though it is not true: Er tut so, als ob er alles wüsste. Verb at the end, usually Konjunktiv II.",
    "als ob تصف كيف يبدو شيء ما رغم أنه غير صحيح: Er tut so, als ob er alles wüsste. والفعل في آخر الجملة، وغالبًا بصيغة Konjunktiv II.",
    "als ob + Konjunktiv II (irrealer Vergleich), Verb am Ende.",
    ["Sie tut so, als ob sie mich nicht kennen würde.", "Es sieht aus, als ob es gleich regnet."],
    [["Er tut so, als ob er krank ___. (Konjunktiv II)", ["wäre", "ist gewesen", "sein"], 0, "als ob + Konjunktiv II → wäre"],
     ["Du siehst aus, als ob du nicht geschlafen ___. (Konjunktiv II)", ["hättest", "hast", "hattest"], 0, "Vergangenheit: hätte + Partizip"],
     ["Sie spricht, als ob sie Deutsche ___. (Konjunktiv II)", ["wäre", "sei gewesen", "ist"], 0, "als ob … wäre"],
     ["Er tut so, als ob er alles ___. (Konjunktiv II)", ["wüsste", "weiß", "gewusst"], 0, "wissen → wüsste"],
     ["Es klingt, ___ jemand an der Tür wäre.", ["als ob", "wenn", "dass"], 0, "irrealer Vergleich → als ob"]]);

  add("B1", "b1-futur", "Futur I",
    "werden + infinitive at the end expresses the future (often a plan or prediction) or a guess about the present: Er wird wohl krank sein.",
    "werden + المصدر في آخر الجملة يعبّر عن المستقبل (خطة أو توقّع) أو عن ظن في الحاضر: Er wird wohl krank sein.",
    "Futur I = werden + Infinitiv: Zukunft, Vorhersage oder Vermutung (mit wohl).",
    ["Nächstes Jahr werde ich in Deutschland studieren.", "Sie wird wohl im Stau stehen."],
    [["Morgen ___ es regnen.", ["wird", "werden", "würde"], 0, "es → wird"],
     ["Wir werden nächste Woche ___.", ["umziehen", "umgezogen", "ziehen um"], 0, "Futur: Infinitiv am Ende"],
     ["___ du mich besuchen?", ["Wirst", "Wird", "Werdet"], 0, "du → wirst"],
     ["Er ist nicht da. Er wird wohl noch im Büro ___.", ["sein", "ist", "gewesen"], 0, "Vermutung: werden + Infinitiv"],
     ["In 20 Jahren ___ viele Menschen in Städten wohnen.", ["werden", "wird", "wurden"], 0, "Plural → werden"]]);
})();
