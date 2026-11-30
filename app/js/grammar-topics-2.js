/* Lesan – more grammar drills (original content). Load AFTER js/grammar-topics.js.
   1. five more drills for each of the 45 A1–B1 topics (10 per topic), appended by topic id;
   2. eight new B2 topics with explanations (en / ar / de) and 8 drills each.
   Drill: [sentence with ___, options (the right one first; the app shuffles them), 0, why (German)]. */
(function () {
  "use strict";
  const T = window.LT_GTOPICS; if (!T) return;
  const more = (id, drills) => {
    const g = T.find((x) => x.id === id); if (!g) return;
    drills.forEach((d) => { if (!g.drills.some((x) => x[0] === d[0])) g.drills.push(d); });
  };
  const add = (lv, id, title, en, ar, de, ex, drills) => { if (!T.some((x) => x.id === id)) T.push({ id, lv, title, text: { en, ar, de }, ex, drills }); };

  /* ================================================================ A1 */
  more("a1-sein-haben", [
    ["Ich ___ Hunger.", ["habe", "bin", "hast"], 0, "Hunger haben → ich habe"],
    ["Die Kinder ___ im Garten.", ["sind", "ist", "haben"], 0, "die Kinder = sie (Plural) → sind"],
    ["___ ihr Geschwister?", ["Habt", "Seid", "Hat"], 0, "ihr → habt"],
    ["Du ___ sehr müde.", ["bist", "bin", "hast"], 0, "du → bist"],
    ["Das Kind ___ vier Jahre alt.", ["ist", "hat", "sind"], 0, "Das Alter nennt man mit sein: Das Kind ist vier Jahre alt."],
  ]);
  more("a1-wfragen", [
    ["___ heißt du? – Ich heiße Sami.", ["Wie", "Wer", "Wo"], 0, "Name → Wie heißt du?"],
    ["___ machst du am Wochenende? – Ich gehe ins Kino.", ["Was", "Wer", "Wo"], 0, "Tätigkeit → was"],
    ["___ kommt der Bus? – In zehn Minuten.", ["Wann", "Wo", "Wer"], 0, "Zeit → wann"],
    ["___ kostet das Buch? – 12 Euro.", ["Was", "Wann", "Wer"], 0, "Preis → Was kostet …?"],
    ["Wo ___ du? – Ich wohne in Amman.", ["wohnst", "wohnt", "wohnen"], 0, "du → wohnst, Verb auf Position 2"],
  ]);
  more("a1-ja-nein-doch", [
    ["Hast du keinen Hunger? – ___, ich habe großen Hunger!", ["Doch", "Ja", "Nein"], 0, "Widerspruch gegen eine verneinte Frage → doch"],
    ["Trinkst du Kaffee? – ___, ich trinke lieber Tee.", ["Nein", "Doch", "Ja"], 0, "Normale Frage, negative Antwort → nein"],
    ["Ist das nicht dein Bruder? – ___, das ist mein Bruder.", ["Doch", "Nein", "Ja"], 0, "doch widerspricht der verneinten Frage"],
    ["Kommst du heute? – ___, ich komme gern.", ["Ja", "Doch", "Nein"], 0, "Normale Frage, positive Antwort → ja"],
    ["Spielt er nicht Fußball? – ___, er spielt nicht Fußball.", ["Nein", "Doch", "Ja"], 0, "Bestätigung der Verneinung → nein"],
  ]);
  more("a1-artikel", [
    ["Das ist ___ Auto. Das Auto ist alt.", ["ein", "eine", "einen"], 0, "das Auto → ein"],
    ["___ Stuhl ist bequem.", ["Der", "Die", "Das"], 0, "der Stuhl"],
    ["Hier ist ___ Tür. Die Tür ist offen.", ["eine", "ein", "einen"], 0, "die Tür → eine"],
    ["___ Heft ist neu.", ["Das", "Der", "Die"], 0, "das Heft"],
    ["Das ist ___ Kuli. Der Kuli ist blau.", ["ein", "eine", "einem"], 0, "der Kuli → ein (Nominativ)"],
  ]);
  more("a1-nicht-kein", [
    ["Ich habe ___ Zeit.", ["keine", "nicht", "kein"], 0, "Nomen mit unbestimmtem Artikel oder ohne Artikel → kein-: keine Zeit"],
    ["Ich komme heute ___.", ["nicht", "kein", "keine"], 0, "Das Verb wird verneint → nicht"],
    ["Das ist ___ Problem.", ["kein", "nicht", "keine"], 0, "das Problem → kein Problem"],
    ["Er ist ___ müde.", ["nicht", "kein", "keine"], 0, "Adjektiv verneint → nicht"],
    ["Wir haben ___ Kinder.", ["keine", "kein", "nicht"], 0, "Plural → keine"],
  ]);
  more("a1-possessiv", [
    ["Das ist Lina. ___ Bruder heißt Omar.", ["Ihr", "Sein", "Dein"], 0, "Besitzerin Lina (weiblich) → ihr"],
    ["Ich liebe ___ Mutter. (ich)", ["meine", "mein", "meinen"], 0, "die Mutter → meine"],
    ["Ist das ___ Auto, Frau Berg?", ["Ihr", "Dein", "Sein"], 0, "Anrede Sie → Ihr"],
    ["Das sind ___ Kinder. (wir)", ["unsere", "unser", "unseren"], 0, "Plural → unsere"],
    ["Das ist Ali. ___ Eltern wohnen in Irbid.", ["Seine", "Ihre", "Deine"], 0, "Besitzer Ali (männlich) → seine"],
  ]);
  more("a1-akkusativ", [
    ["Ich habe ___ Bruder. (der Bruder)", ["einen", "ein", "eine"], 0, "Akkusativ maskulin → einen"],
    ["Siehst du ___ Hund dort? (der Hund)", ["den", "der", "dem"], 0, "Akkusativ maskulin bestimmt → den"],
    ["Er kauft ___ Jacke. (die Jacke)", ["eine", "einen", "ein"], 0, "feminin bleibt eine"],
    ["Wir brauchen ___ Tisch. (der Tisch)", ["einen", "ein", "einem"], 0, "brauchen + Akkusativ → einen"],
    ["Ich nehme ___ Salat. (der Salat, bestimmt)", ["den", "der", "die"], 0, "nehmen + Akkusativ → den"],
  ]);
  more("a1-zeit-praep", [
    ["Der Kurs beginnt ___ Montag.", ["am", "um", "im"], 0, "Wochentag → am"],
    ["Wir essen ___ 13 Uhr zu Mittag.", ["um", "am", "im"], 0, "Uhrzeit → um"],
    ["___ Winter ist es kalt.", ["Im", "Am", "Um"], 0, "Jahreszeit → im"],
    ["Ich arbeite ___ Montag bis Freitag.", ["von", "am", "um"], 0, "von … bis"],
    ["Sie kommt ___ Abend.", ["am", "im", "um"], 0, "Tageszeit → am Abend"],
  ]);
  more("a1-moechte-wollen", [
    ["Ich ___ ein Eis, bitte.", ["möchte", "möchtest", "möchten"], 0, "ich → möchte"],
    ["Wir ___ heute Pizza essen.", ["wollen", "will", "wollt"], 0, "wir → wollen"],
    ["Meine Schwester ___ nach Deutschland reisen.", ["will", "wollen", "willst"], 0, "meine Schwester = sie → will"],
    ["___ Sie noch etwas trinken?", ["Möchten", "Möchte", "Möchtet"], 0, "Sie → möchten"],
    ["Ich möchte ein Brot ___.", ["kaufen", "kaufe", "gekauft"], 0, "Modalverb + Infinitiv am Satzende"],
  ]);
  more("a1-perfekt-haben", [
    ["Ich habe das Buch ___.", ["gelesen", "lesen", "gelest"], 0, "lesen → gelesen"],
    ["Hast du schon ___?", ["gefrühstückt", "frühstückt", "gefrühstücken"], 0, "frühstücken → gefrühstückt"],
    ["Wir haben Fußball ___.", ["gespielt", "spielen", "gespielen"], 0, "spielen → gespielt"],
    ["Er hat einen Brief ___.", ["geschrieben", "schreibt", "geschreibt"], 0, "schreiben → geschrieben"],
    ["Meine Schwester ___ gestern lange geschlafen.", ["hat", "ist", "haben"], 0, "sie (Singular) → hat; schlafen bildet das Perfekt mit haben"],
  ]);
  more("a1-perfekt-sein", [
    ["Ich ___ nach Hause gegangen.", ["bin", "habe", "hast"], 0, "gehen (Bewegung) → sein"],
    ["Sie ist nach Berlin ___.", ["geflogen", "fliegt", "geflogt"], 0, "fliegen → geflogen"],
    ["Wir ___ im Urlaub gewesen.", ["sind", "haben", "seid"], 0, "sein bildet das Perfekt mit sein"],
    ["Er ___ um acht Uhr angekommen.", ["ist", "hat", "hast"], 0, "ankommen → ist angekommen"],
    ["Sie sind früh ___.", ["aufgestanden", "aufgestehen", "aufstanden"], 0, "aufstehen → aufgestanden"],
  ]);
  more("a1-imperativ", [
    ["(du, kommen) ___ bitte schnell!", ["Komm", "Kommst", "Kommen"], 0, "Imperativ du: Verbstamm → Komm!"],
    ["(Sie, öffnen) ___ Sie bitte das Fenster!", ["Öffnen", "Öffne", "Öffnet"], 0, "Höflichkeitsform: Infinitiv + Sie"],
    ["(ihr, machen) ___ bitte die Hausaufgaben!", ["Macht", "Mach", "Machen"], 0, "ihr → Macht!"],
    ["(du, geben) ___ mir bitte das Buch!", ["Gib", "Gebe", "Geb"], 0, "geben → Gib! (e → i)"],
    ["(du, essen) ___ etwas!", ["Iss", "Esse", "Isst"], 0, "essen → Iss! (e → i)"],
  ]);
  more("a1-pronomen", [
    ["Ich liebe ___. (du)", ["dich", "dir", "du"], 0, "lieben + Akkusativ → dich"],
    ["Kannst du ___ das Salz geben? (ich)", ["mir", "mich", "ich"], 0, "geben + Dativ → mir"],
    ["Das ist Lina. Ich kenne ___ gut.", ["sie", "ihr", "ihn"], 0, "kennen + Akkusativ, feminin → sie"],
    ["Wir danken ___. (ihr, Plural)", ["euch", "ihr", "eure"], 0, "danken + Dativ → euch"],
    ["Hilfst du ___? (wir)", ["uns", "unser", "wir"], 0, "helfen + Dativ → uns"],
  ]);
  more("a1-sollen-duerfen-muessen", [
    ["Ich habe morgen eine Prüfung, deshalb ___ ich heute lernen.", ["muss", "darf", "kann"], 0, "Notwendigkeit → müssen"],
    ["Es ist verboten: Du ___ hier nicht parken.", ["darfst", "musst", "sollst"], 0, "Verbot → nicht dürfen"],
    ["Der Arzt sagt: Du ___ mehr Wasser trinken.", ["sollst", "darfst", "willst"], 0, "Rat/Aufforderung → sollen"],
    ["___ ich hier Fotos machen? – Nein, das ist verboten.", ["Darf", "Muss", "Soll"], 0, "Erlaubnis erfragen → dürfen"],
    ["Wir ___ um 8 Uhr da sein. Der Kurs beginnt dann.", ["müssen", "dürfen", "wollen"], 0, "Notwendigkeit → müssen"],
  ]);

  /* ================================================================ A2 */
  more("a2-dat-akk", [
    ["Ich schenke ___ ein Buch. (meine Schwester)", ["meiner Schwester", "meine Schwester", "meinen Schwester"], 0, "schenken + Dativ (Person): meiner Schwester"],
    ["Der Kellner bringt ___ die Rechnung. (wir)", ["uns", "unser", "wir"], 0, "bringen + Dativ → uns"],
    ["Er leiht ___ sein Auto. (ich)", ["mir", "mich", "ich"], 0, "leihen + Dativ → mir"],
    ["Sie zeigt ___ ihr Zimmer. (die Gäste)", ["den Gästen", "die Gäste", "der Gäste"], 0, "zeigen + Dativ Plural → den Gästen"],
    ["Ich schicke ___ eine Karte. (du)", ["dir", "dich", "du"], 0, "schicken + Dativ → dir"],
  ]);
  more("a2-adj-def", [
    ["Die ___ Lehrerin erklärt die Grammatik.", ["nette", "netten", "netter"], 0, "Nominativ feminin nach die → -e"],
    ["Ich liebe das ___ Wetter im Frühling.", ["schöne", "schönen", "schöner"], 0, "Akkusativ neutrum nach das → -e"],
    ["Wir sprechen mit dem ___ Mann.", ["jungen", "junge", "junger"], 0, "Dativ nach dem → -en"],
    ["Der Preis der ___ Tasche ist hoch.", ["neuen", "neue", "neuer"], 0, "Genitiv feminin nach der → -en"],
    ["Sie kauft die ___ Schuhe.", ["roten", "rote", "roter"], 0, "Plural nach die → -en"],
  ]);
  more("a2-adj-indef", [
    ["Ich habe einen ___ Bruder. (klein)", ["kleinen", "kleiner", "kleine"], 0, "Akkusativ maskulin nach einen → -en"],
    ["Das ist eine ___ Idee! (gut)", ["gute", "guten", "gutes"], 0, "Nominativ feminin nach eine → -e"],
    ["Wir wohnen in einem ___ Haus. (alt)", ["alten", "alte", "altes"], 0, "Dativ nach einem → -en"],
    ["Er trägt ein ___ Hemd. (blau)", ["blaues", "blauen", "blaue"], 0, "Akkusativ neutrum nach ein → -es"],
    ["Das sind meine ___ Freunde. (best)", ["besten", "beste", "bester"], 0, "Plural nach meine → -en"],
  ]);
  more("a2-reflexiv", [
    ["Er duscht ___ jeden Morgen.", ["sich", "ihn", "ihm"], 0, "er → sich"],
    ["Ich muss ___ beeilen.", ["mich", "mir", "sich"], 0, "ich → mich"],
    ["Wo können wir ___ treffen?", ["uns", "sich", "euch"], 0, "wir → uns"],
    ["Du solltest ___ besser konzentrieren.", ["dich", "dir", "sich"], 0, "du → dich"],
    ["Interessiert ihr ___ für Politik?", ["euch", "sich", "uns"], 0, "ihr → euch"],
  ]);
  more("a2-verb-praep", [
    ["Ich bedanke mich ___ die Einladung.", ["für", "an", "auf"], 0, "sich bedanken für"],
    ["Er arbeitet ___ einem Projekt.", ["an", "auf", "für"], 0, "arbeiten an + Dativ"],
    ["Ich telefoniere oft ___ meiner Oma.", ["mit", "an", "auf"], 0, "telefonieren mit"],
    ["Wir fangen ___ dem Unterricht an.", ["mit", "an", "bei"], 0, "anfangen mit"],
    ["Er hat Angst ___ Hunden.", ["vor", "auf", "für"], 0, "Angst haben vor + Dativ"],
  ]);
  more("a2-wo-da", [
    ["___ hast du Angst? – Vor dem Examen.", ["Wovor", "Woran", "Worauf"], 0, "Angst haben vor → wovor"],
    ["Das Projekt? Ich arbeite gerade ___.", ["daran", "darauf", "davon"], 0, "arbeiten an → daran"],
    ["___ erzählt er? – Von seiner Reise.", ["Wovon", "Wofür", "Woran"], 0, "erzählen von → wovon"],
    ["Der Test? Ich habe lange ___ gelernt.", ["dafür", "dazu", "darauf"], 0, "lernen für → dafür"],
    ["___ fährst du zur Uni? – Mit dem Bus.", ["Womit", "Wofür", "Wovon"], 0, "mit dem Bus → womit"],
  ]);
  more("a2-deshalb-trotzdem", [
    ["Ich bin krank, ___ bleibe ich zu Hause.", ["deshalb", "trotzdem", "obwohl"], 0, "Folge → deshalb"],
    ["Es regnet stark, ___ gehen wir spazieren.", ["trotzdem", "deshalb", "weil"], 0, "Gegensatz → trotzdem"],
    ["Er hat kein Auto, ___ fährt er mit dem Bus.", ["deshalb", "trotzdem", "aber"], 0, "Folge → deshalb; danach steht das Verb auf Position 2"],
    ["Sie ist müde, trotzdem ___.", ["arbeitet sie", "sie arbeitet", "arbeitet"], 0, "Nach trotzdem steht das Verb vor dem Subjekt"],
    ["Der Kurs ist schwer, ___ lernen alle fleißig.", ["trotzdem", "deshalb", "darum"], 0, "Gegensatz → trotzdem"],
  ]);
  more("a2-praeteritum", [
    ["Als Kind ___ ich oft im Park. (spielen)", ["spielte", "spielt", "gespielt"], 0, "regelmäßig: spielte"],
    ["Er ___ gestern keine Zeit. (haben)", ["hatte", "hat", "hatten"], 0, "haben → hatte"],
    ["Wir ___ im Urlaub in Aqaba. (sein)", ["waren", "war", "wart"], 0, "wir → waren"],
    ["Meine Tante ___ ihm ein Geschenk. (geben)", ["gab", "gibt", "gegeben"], 0, "geben → gab"],
    ["Ich ___ den Film nicht. (kennen)", ["kannte", "kenne", "kennte"], 0, "kennen → kannte"],
  ]);
  more("a2-lassen", [
    ["Er ___ sein Auto waschen.", ["lässt", "lasst", "lasse"], 0, "er → lässt"],
    ["Ich ___ mir die Haare schneiden.", ["lasse", "lässt", "lassen"], 0, "ich → lasse"],
    ["Wir ___ die Kinder nicht allein.", ["lassen", "lasst", "lässt"], 0, "wir → lassen"],
    ["___ du das Fenster offen?", ["Lässt", "Lasst", "Lass"], 0, "du → lässt"],
    ["Sie hat ihr Handy zu Hause ___.", ["gelassen", "gelasst", "lassen"], 0, "Partizip II von lassen → gelassen"],
  ]);
  more("a2-relativ", [
    ["Das ist die Frau, ___ im Büro arbeitet.", ["die", "der", "den"], 0, "Nominativ feminin → die"],
    ["Der Film, ___ wir gestern gesehen haben, war toll.", ["den", "der", "dem"], 0, "Akkusativ maskulin → den"],
    ["Das Haus, ___ dort steht, ist sehr alt.", ["das", "die", "der"], 0, "Nominativ neutrum → das"],
    ["Die Bücher, ___ ich gelesen habe, waren spannend.", ["die", "der", "den"], 0, "Akkusativ Plural → die"],
    ["Der Mann, ___ neben mir sitzt, ist Arzt.", ["der", "den", "dem"], 0, "Nominativ maskulin → der"],
  ]);
  more("a2-passiv", [
    ["Das Essen ___ gerade gekocht.", ["wird", "werden", "wurde"], 0, "Passiv Präsens: wird + Partizip II"],
    ["Die Hausaufgaben ___ morgen kontrolliert.", ["werden", "wird", "wurde"], 0, "Plural → werden"],
    ["Hier ___ viele Autos verkauft.", ["werden", "wird", "wirst"], 0, "viele Autos → werden"],
    ["Der Brief wird von meiner Mutter ___.", ["geschrieben", "schreibt", "schreiben"], 0, "Partizip II am Satzende"],
    ["Das Zimmer ___ jeden Tag geputzt.", ["wird", "werden", "werde"], 0, "das Zimmer → wird"],
  ]);
  more("a2-n-dekl", [
    ["Ich kenne den ___ nicht. (der Junge)", ["Jungen", "Junge", "Jungens"], 0, "n-Deklination: den Jungen"],
    ["Wir helfen dem ___. (der Kunde)", ["Kunden", "Kunde", "Kundes"], 0, "n-Deklination: dem Kunden"],
    ["Ich frage den ___. (der Polizist)", ["Polizisten", "Polizist", "Polizisters"], 0, "n-Deklination: den Polizisten"],
    ["Das Buch gehört dem ___. (der Student)", ["Studenten", "Student", "Studentes"], 0, "n-Deklination: dem Studenten"],
    ["Ich rufe den ___ an. (der Herr)", ["Herrn", "Herr", "Herren"], 0, "den Herrn (Akkusativ Singular)"],
  ]);
  more("a2-lokal", [
    ["Wir gehen ___ die Brücke.", ["über", "durch", "um"], 0, "über + Akkusativ: auf der Brücke hinüber"],
    ["Ich wohne direkt ___ dem Park.", ["gegenüber", "vorbei", "herum"], 0, "gegenüber + Dativ"],
    ["Der Bus fährt am Rathaus ___.", ["vorbei", "gegenüber", "durch"], 0, "an … vorbei"],
    ["Der Zug fährt ___ einen Tunnel.", ["durch", "um", "gegenüber"], 0, "durch + Akkusativ"],
    ["Wir fahren ___ die Stadt herum.", ["um", "durch", "über"], 0, "um … herum"],
  ]);

  /* ================================================================ B1 */
  more("b1-als-wenn", [
    ["___ ich klein war, spielte ich oft Fußball.", ["Als", "Wenn", "Wann"], 0, "einmalig oder lange Zeit in der Vergangenheit → als"],
    ["___ du Hilfe brauchst, ruf mich an.", ["Wenn", "Als", "Wann"], 0, "Gegenwart/Zukunft, Bedingung → wenn"],
    ["Jedes Mal, ___ er kommt, bringt er Kuchen mit.", ["wenn", "als", "wann"], 0, "Wiederholung → wenn"],
    ["___ wir in Wien waren, haben wir das Schloss besucht.", ["Als", "Wenn", "Wann"], 0, "einmaliges Ereignis in der Vergangenheit → als"],
    ["Ich möchte wissen, ___ der Film beginnt.", ["wann", "als", "wenn"], 0, "indirekte Frage nach der Zeit → wann"],
  ]);
  more("b1-folge", [
    ["Er hat kein Geld, ___ kann er nicht reisen.", ["deswegen", "trotzdem", "obwohl"], 0, "Folge → deswegen"],
    ["Sie arbeitet viel, ___ ist sie oft müde.", ["daher", "dennoch", "aber"], 0, "Folge → daher"],
    ["Der Kurs war billig, ___ haben viele teilgenommen.", ["darum", "jedoch", "sondern"], 0, "Folge → darum"],
    ["Es hat geschneit, ___ ist der Verkehr zusammengebrochen.", ["deshalb", "trotzdem", "denn"], 0, "Folge → deshalb"],
    ["Ich habe den Bus verpasst, ___ komme ich zu spät.", ["deswegen", "trotzdem", "obwohl"], 0, "Folge → deswegen"],
  ]);
  more("b1-adj-komp", [
    ["Das ist der ___ Weg zum Bahnhof. (kurz, Superlativ)", ["kürzeste", "kürzere", "kurze"], 0, "Superlativ: kürzeste (Umlaut)"],
    ["Ich suche eine ___ Wohnung. (groß, Komparativ)", ["größere", "größte", "große"], 0, "Komparativ: größer-e"],
    ["Das war der ___ Film des Jahres. (spannend, Superlativ)", ["spannendste", "spannendere", "spannende"], 0, "Superlativ auf -d: spannendste"],
    ["Wir brauchen ein ___ Auto. (sparsam, Komparativ)", ["sparsameres", "sparsamstes", "sparsames"], 0, "Komparativ + Endung -es"],
    ["Sie ist die ___ Schülerin der Klasse. (jung, Superlativ)", ["jüngste", "jüngere", "junge"], 0, "Superlativ: jüngste (Umlaut)"],
  ]);
  more("b1-damit-umzu", [
    ["Ich lerne Deutsch, ___ in Deutschland zu studieren.", ["um", "damit", "weil"], 0, "gleiches Subjekt → um … zu"],
    ["Er erklärt es langsam, ___ alle es verstehen.", ["damit", "um", "weil"], 0, "anderes Subjekt (alle) → damit"],
    ["Sie spart Geld, ___ ein Haus zu kaufen.", ["um", "damit", "dass"], 0, "gleiches Subjekt → um … zu"],
    ["Ich schreibe alles auf, ___ ich nichts vergesse.", ["damit", "um", "dass"], 0, "mit eigenem Subjekt im Nebensatz → damit"],
    ["Wir gehen früh los, ___ den Zug zu erreichen.", ["um", "damit", "weil"], 0, "gleiches Subjekt → um … zu"],
  ]);
  more("b1-null-adj", [
    ["Wir suchen ___ Mitarbeiter. (motiviert, Plural)", ["motivierte", "motivierten", "motivierter"], 0, "Plural ohne Artikel, Akkusativ → -e"],
    ["Mit ___ Grüßen, Ihr Team. (herzlich)", ["herzlichen", "herzliche", "herzlichem"], 0, "mit + Dativ Plural ohne Artikel → -en"],
    ["Ich trinke ___ Tee. (heiß)", ["heißen", "heißer", "heiße"], 0, "Akkusativ maskulin ohne Artikel → -en"],
    ["Sie liebt ___ Musik. (klassisch)", ["klassische", "klassischer", "klassischen"], 0, "Akkusativ feminin ohne Artikel → -e"],
    ["Bei ___ Wetter bleibe ich zu Hause. (schlecht)", ["schlechtem", "schlechtes", "schlechten"], 0, "bei + Dativ neutrum ohne Artikel → -em"],
  ]);
  more("b1-inf-zu", [
    ["Ich habe keine Lust, heute ___.", ["zu arbeiten", "arbeiten", "arbeite"], 0, "Lust haben + Infinitiv mit zu"],
    ["Es ist wichtig, regelmäßig ___.", ["zu üben", "üben", "übe"], 0, "es ist wichtig + Infinitiv mit zu"],
    ["Er hat versprochen, pünktlich ___.", ["zu kommen", "kommen", "kommt"], 0, "versprechen + Infinitiv mit zu"],
    ["Sie hofft, bald eine Stelle ___.", ["zu finden", "finden", "gefunden"], 0, "hoffen + Infinitiv mit zu"],
    ["Hast du Lust, mit ins Kino ___?", ["mitzukommen", "zu mitkommen", "mitkommen"], 0, "trennbares Verb: zu steht in der Mitte: mitzukommen"],
  ]);
  more("b1-wegen-trotz", [
    ["___ der Krankheit konnte er nicht kommen.", ["Wegen", "Trotz", "Statt"], 0, "Grund → wegen + Genitiv"],
    ["___ des Lärms schlafe ich gut.", ["Trotz", "Wegen", "Während"], 0, "Gegensatz → trotz + Genitiv"],
    ["Wegen ___ Verspätung begann das Konzert später. (die)", ["der", "des", "die"], 0, "feminin Genitiv → der"],
    ["Trotz ___ Regens gingen sie wandern. (der Regen)", ["des", "dem", "der"], 0, "maskulin Genitiv → des Regens"],
    ["Wegen des ___ Wetters fällt das Fest aus. (schlecht)", ["schlechten", "schlechte", "schlechtes"], 0, "Genitiv nach des → -en"],
  ]);
  more("b1-temporal", [
    ["Ich warte, ___ der Zug kommt.", ["bis", "bevor", "seit"], 0, "bis = bis zu dem Zeitpunkt"],
    ["___ ich in Berlin wohne, habe ich viele Freunde gefunden.", ["Seit", "Bis", "Bevor"], 0, "seit = von einem Zeitpunkt bis jetzt"],
    ["___ ich das Haus verlasse, schließe ich die Tür ab.", ["Bevor", "Seit", "Bis"], 0, "bevor = vorher"],
    ["Er liest, ___ er im Bus sitzt.", ["während", "bevor", "seit"], 0, "während = gleichzeitig"],
    ["Ich bleibe hier, ___ du fertig bist.", ["bis", "seit", "bevor"], 0, "bis = bis zu dem Zeitpunkt"],
  ]);
  more("b1-relativ-praep", [
    ["Das ist das Haus, in ___ ich wohne.", ["dem", "das", "den"], 0, "in + Dativ → in dem"],
    ["Die Frau, mit ___ ich spreche, ist meine Lehrerin.", ["der", "die", "dem"], 0, "mit + Dativ feminin → der"],
    ["Der Film, von ___ du erzählt hast, läuft heute.", ["dem", "den", "der"], 0, "von + Dativ maskulin → dem"],
    ["Die Leute, für ___ wir arbeiten, sind sehr nett.", ["die", "denen", "der"], 0, "für + Akkusativ Plural → die"],
    ["Das Café, in ___ wir uns trafen, ist geschlossen.", ["dem", "das", "der"], 0, "in + Dativ neutrum → dem"],
  ]);
  more("b1-sodass", [
    ["Es war so laut, ___ ich nichts verstehen konnte.", ["dass", "damit", "weil"], 0, "so … dass"],
    ["Er arbeitet viel, ___ er kaum Freizeit hat.", ["sodass", "dass", "damit"], 0, "Folge → sodass"],
    ["Der Film war ___ spannend, dass wir nicht schlafen konnten.", ["so", "sehr", "zu"], 0, "so + Adjektiv + dass"],
    ["Sie ist so müde, dass sie sofort ___.", ["einschläft", "einschlafen", "eingeschlafen"], 0, "Nebensatz mit dass: konjugiertes Verb am Ende (einschläft)"],
    ["Es hat stark geregnet, ___ die Straße überflutet wurde.", ["sodass", "dass", "damit"], 0, "Folge → sodass"],
  ]);
  more("b1-zweiteilig-1", [
    ["Ich mag ___ Fisch noch Fleisch.", ["weder", "nicht", "entweder"], 0, "weder … noch"],
    ["Er ist nicht nur klug, ___ auch freundlich.", ["sondern", "aber", "oder"], 0, "nicht nur … sondern auch"],
    ["Sie spricht ___ Englisch als auch Spanisch.", ["sowohl", "weder", "entweder"], 0, "sowohl … als auch"],
    ["Das Hotel hat ___ ein Schwimmbad noch eine Sauna.", ["weder", "sowohl", "entweder"], 0, "weder … noch"],
    ["Nicht nur die Kinder, ___ auch die Eltern waren begeistert.", ["sondern", "aber", "sowie"], 0, "nicht nur … sondern auch"],
  ]);
  more("b1-zweiteilig-2", [
    ["Wir können ___ ins Kino gehen oder zu Hause bleiben.", ["entweder", "weder", "sowohl"], 0, "entweder … oder"],
    ["Das Auto ist zwar teuer, ___ es ist sehr zuverlässig.", ["aber", "sondern", "denn"], 0, "zwar … aber"],
    ["Je mehr ich lese, ___ mehr lerne ich.", ["desto", "dass", "wenn"], 0, "je … desto"],
    ["Je später es wird, ___ kälter wird es.", ["desto", "je", "dass"], 0, "je … desto + Komparativ"],
    ["Sie ist zwar jung, ___ sehr erfahren.", ["aber", "sondern", "also"], 0, "zwar … aber"],
  ]);
  more("b1-indem", [
    ["Du verbesserst deine Aussprache, ___ du viel sprichst.", ["indem", "weil", "obwohl"], 0, "Mittel/Weg → indem"],
    ["Er sparte Zeit, indem er mit dem Rad ___.", ["fuhr", "gefahren", "fahren"], 0, "Nebensatz: konjugiertes Verb am Ende (Präteritum)"],
    ["Sie lernte Deutsch, ___ sie deutsche Filme sah.", ["indem", "damit", "dass"], 0, "Mittel → indem"],
    ["Wir lösen das Problem, indem wir miteinander ___.", ["sprechen", "gesprochen", "sprachen"], 0, "Nebensatz: konjugiertes Verb am Ende (Präsens)"],
    ["Man spart Energie, ___ man das Licht ausmacht.", ["indem", "bevor", "sobald"], 0, "Mittel → indem"],
  ]);
  more("b1-plusquam", [
    ["Nachdem er gegessen ___, ging er schlafen.", ["hatte", "hat", "wurde"], 0, "nachdem + Plusquamperfekt: hatte + Partizip II"],
    ["Als wir ankamen, ___ der Film schon begonnen.", ["hatte", "hat", "war"], 0, "begonnen → hatte begonnen"],
    ["Sie war traurig, weil sie ihren Schlüssel ___ hatte.", ["verloren", "verlieren", "verlor"], 0, "Partizip II: verloren"],
    ["Nachdem sie angerufen ___, wartete er.", ["hatte", "war", "hat"], 0, "anrufen → hatte angerufen"],
    ["Ich ___ schon gegangen, als er kam.", ["war", "hatte", "wurde"], 0, "gehen → war gegangen"],
  ]);
  more("b1-passiv-praet", [
    ["Das Haus ___ 1990 gebaut.", ["wurde", "wurden", "ist"], 0, "Passiv Präteritum: wurde + Partizip II"],
    ["Die Gäste ___ herzlich begrüßt.", ["wurden", "wurde", "worden"], 0, "Plural → wurden"],
    ["Der Weg ist gesperrt ___.", ["worden", "geworden", "wurde"], 0, "Passiv Perfekt: ist … worden"],
    ["Die Tür ___ gestern vom Hausmeister repariert.", ["wurde", "wird", "ist"], 0, "gestern → Präteritum: wurde"],
    ["Das Buch ist von vielen Menschen gelesen ___.", ["worden", "geworden", "wurde"], 0, "Passiv Perfekt: ist … worden"],
  ]);
  more("b1-ohne-statt", [
    ["Er verließ die Wohnung, ___ sich zu verabschieden.", ["ohne", "statt", "um"], 0, "ohne … zu: etwas nicht tun"],
    ["___ zu schlafen, sah sie fern.", ["Statt", "Ohne", "Um"], 0, "statt … zu: Alternative"],
    ["Sie hat die Aufgabe gelöst, ohne Hilfe ___.", ["zu bekommen", "bekommen", "bekam"], 0, "ohne … Infinitiv mit zu"],
    ["Du brauchst nicht ___ warten.", ["zu", "um", "dass"], 0, "brauchen + nicht + zu"],
    ["Anstatt ins Kino ___, blieben wir zu Hause.", ["zu gehen", "gehen", "gegangen"], 0, "anstatt … zu + Infinitiv"],
  ]);
  more("b1-als-ob", [
    ["Sie tut so, als ob sie nichts ___. (wissen, Konjunktiv II)", ["wüsste", "weiß", "wusste"], 0, "als ob + Konjunktiv II: wüsste"],
    ["Es fühlt sich an, ___ ich träumen würde.", ["als ob", "als dass", "obwohl"], 0, "als ob + Konjunktiv II"],
    ["Er benimmt sich, als ob er der Chef ___. (sein, Konjunktiv II)", ["wäre", "ist", "war"], 0, "sein → wäre"],
    ["Sie lacht, ___ sie gewonnen hätte.", ["als ob", "damit", "sodass"], 0, "als ob + Konjunktiv II"],
    ["Sie sieht aus, als ob sie keine Zeit ___. (haben, Konjunktiv II)", ["hätte", "hat", "hatte"], 0, "haben → hätte"],
  ]);
  more("b1-futur", [
    ["Nächstes Jahr ___ ich mein Studium beenden.", ["werde", "wirst", "wird"], 0, "ich → werde"],
    ["Er ___ sicher bald anrufen.", ["wird", "werden", "wirst"], 0, "er → wird"],
    ["Wir ___ morgen früh aufstehen müssen.", ["werden", "wird", "werdet"], 0, "wir → werden"],
    ["Ihr ___ das schaffen!", ["werdet", "werden", "wird"], 0, "ihr → werdet"],
    ["Es wird morgen wahrscheinlich ___.", ["regnen", "geregnet", "regnet"], 0, "Futur: werden + Infinitiv"],
  ]);

  /* ================================================================ B2 */
  add("B2", "b2-konj1", "Indirekte Rede (Konjunktiv I)",
    "Indirect speech reports what someone said. The verb is put into Konjunktiv I: er sei, sie habe, er komme. If the form is the same as the normal (indicative) form, Konjunktiv II is used instead: sie hätten, sie kämen.",
    "الكلام غير المباشر ينقل ما قاله شخص ما، ويوضع فيه الفعل في صيغة Konjunktiv I مثل: er sei، sie habe، er komme. وإذا تطابقت الصيغة مع الصيغة العادية (Indikativ) فيُستعمل Konjunktiv II بدلًا منها: sie hätten، sie kämen.",
    "Die indirekte Rede gibt wieder, was jemand gesagt hat. Das Verb steht im Konjunktiv I (er sei, sie habe, er komme). Ist die Form gleich dem Indikativ, nimmt man den Konjunktiv II (sie hätten, sie kämen).",
    ["Er sagt, er habe keine Zeit.", "Sie meinte, die Kollegen kämen später."],
    [["Der Minister sagte, er ___ die Pläne nicht ändern.", ["wolle", "will", "wollte"], 0, "er → wolle (Konjunktiv I von wollen)"],
     ["Sie behauptet, sie ___ den Brief nicht erhalten.", ["habe", "hat", "hatte"], 0, "Konjunktiv I von haben: sie habe"],
     ["Er meinte, es ___ kein Problem.", ["sei", "ist", "war"], 0, "Konjunktiv I von sein: es sei"],
     ["Die Zeugen sagten, sie ___ nichts gesehen.", ["hätten", "haben", "hatten"], 0, "sie haben = Indikativ → Konjunktiv II: hätten"],
     ["Sie berichtete, die Firma ___ Verluste gemacht.", ["habe", "hat", "hatte"], 0, "Konjunktiv I von haben: die Firma habe"],
     ["Der Sprecher erklärte, das Problem ___ bald gelöst.", ["werde", "wird", "wurde"], 0, "Konjunktiv I von werden: es werde"],
     ["Er sagte, er ___ gestern im Kino gewesen.", ["sei", "ist", "war"], 0, "Vergangenheit: sei + Partizip II"],
     ["Sie erzählte, sie ___ jeden Tag Sport.", ["mache", "macht", "machte"], 0, "Konjunktiv I von machen: sie mache"]]);

  add("B2", "b2-konj2-verg", "Konjunktiv II der Vergangenheit",
    "To talk about something that did not happen in the past, use hätte or wäre + Partizip II: Ich hätte mehr gelernt. Wenn er pünktlich gewesen wäre, hätten wir den Zug erreicht. Verbs of movement and change of state use wäre.",
    "للحديث عمّا لم يحدث في الماضي نستعمل hätte أو wäre + Partizip II: Ich hätte mehr gelernt. Wenn er pünktlich gewesen wäre, hätten wir den Zug erreicht. أفعال الحركة وتغيّر الحال تستعمل wäre.",
    "Für etwas, das in der Vergangenheit nicht passiert ist, nimmt man hätte oder wäre + Partizip II: Ich hätte mehr gelernt. Verben der Bewegung und der Zustandsänderung bilden mit wäre.",
    ["Ich hätte dir gern geholfen.", "Wenn sie früher gekommen wäre, hätte sie ihn gesehen."],
    [["Wenn ich mehr Zeit gehabt ___, wäre ich gekommen.", ["hätte", "wäre", "würde"], 0, "haben → hätte gehabt"],
     ["Ich ___ gern früher angerufen, aber ich hatte keine Zeit.", ["hätte", "wäre", "würde"], 0, "anrufen → hätte angerufen"],
     ["Wenn er pünktlich gewesen ___, hätten wir den Zug erreicht.", ["wäre", "hätte", "würde"], 0, "sein → wäre gewesen"],
     ["An deiner Stelle ___ ich den Job angenommen.", ["hätte", "wäre", "würde"], 0, "annehmen → hätte angenommen"],
     ["Ohne deine Hilfe ___ ich es nicht geschafft.", ["hätte", "wäre", "würde"], 0, "schaffen → hätte geschafft"],
     ["Wenn sie nach Wien ___, hätte sie uns besucht.", ["gefahren wäre", "gefahren hätte", "gefahren würde"], 0, "fahren (Bewegung) → wäre gefahren"],
     ["Er tat, als ___ er nichts gehört.", ["hätte", "wäre", "würde"], 0, "hören → hätte gehört"],
     ["___ du mich gefragt, hätte ich dir geholfen.", ["Hättest", "Wärst", "Würdest"], 0, "Wunsch ohne wenn: Hättest du … gefragt"]]);

  add("B2", "b2-partizip", "Partizip I und II als Adjektiv",
    "Participles can be used like adjectives. Partizip I (infinitive + d: laufend) means the action is going on; Partizip II (gekocht) means the action is finished or has been done to the noun. They take adjective endings: das spielende Kind, das gekochte Ei.",
    "يمكن استعمال المشتقّات كصفات. Partizip I (المصدر + d مثل laufend) يعني أن الفعل جارٍ الآن، وPartizip II (مثل gekocht) يعني أن الفعل انتهى أو وقع على الاسم. وتأخذ نهايات الصفات: das spielende Kind، das gekochte Ei.",
    "Partizipien kann man wie Adjektive benutzen. Partizip I (Infinitiv + d) drückt aus, dass die Handlung läuft; Partizip II zeigt, dass sie abgeschlossen ist. Sie bekommen Adjektivendungen.",
    ["das spielende Kind", "das gekochte Ei"],
    [["Das ___ Kind lacht. (spielen, Partizip I)", ["spielende", "gespielte", "spielte"], 0, "Handlung läuft → Partizip I: spielende"],
     ["Ich esse ein ___ Ei. (kochen, Partizip II)", ["gekochtes", "kochendes", "kochte"], 0, "Ei wurde gekocht → Partizip II: gekochtes"],
     ["Die ständig ___ Preise machen vielen Sorgen. (steigen)", ["steigenden", "gestiegenen", "stiegen"], 0, "andauernd → Partizip I: steigenden"],
     ["Der ___ Zug fährt auf Gleis 3 ein. (ankommen, Partizip I)", ["ankommende", "angekommene", "ankam"], 0, "Handlung läuft → ankommende"],
     ["Das ist ein im Ausland ___ Auto. (produzieren, Partizip II)", ["produziertes", "produzierendes", "produziert"], 0, "Partizip II + Endung: produziertes"],
     ["Wir lesen einen gut ___ Artikel. (schreiben, Partizip II)", ["geschriebenen", "schreibenden", "schrieben"], 0, "Akkusativ maskulin nach einen: geschriebenen"],
     ["Das ___ Wasser ist gefährlich. (kochen, Partizip I)", ["kochende", "gekochte", "kochte"], 0, "Wasser kocht gerade → kochende"],
     ["Die ___ Aufgabe ist leicht. (lösen, Partizip II)", ["gelöste", "lösende", "löste"], 0, "Aufgabe wurde gelöst → gelöste"]]);

  add("B2", "b2-gen-praep", "Präpositionen mit Genitiv",
    "In formal German many prepositions take the genitive: aufgrund (because of), innerhalb (inside), außerhalb (outside), anstelle (instead of), angesichts (in view of), während (during), wegen, trotz.",
    "في اللغة الرسمية تأتي كثير من حروف الجر مع الجرّ بالمضاف إليه (Genitiv): aufgrund (بسبب)، innerhalb (داخل)، außerhalb (خارج)، anstelle (بدلًا من)، angesichts (نظرًا إلى)، während (أثناء)، wegen، trotz.",
    "In der Schriftsprache stehen viele Präpositionen mit dem Genitiv: aufgrund, innerhalb, außerhalb, anstelle, angesichts, während, wegen, trotz.",
    ["Aufgrund des Streiks fährt kein Zug.", "Innerhalb der Stadt gilt Tempo 30."],
    [["___ der hohen Kosten verzichtet die Stadt auf das Projekt.", ["Aufgrund", "Nach", "Seit"], 0, "Grund → aufgrund + Genitiv"],
     ["Das Büro liegt ___ des Gebäudes im ersten Stock.", ["innerhalb", "außerhalb", "während"], 0, "innerhalb + Genitiv"],
     ["___ der Stadt gibt es keine Felder, nur Häuser.", ["Innerhalb", "Aufgrund", "Anstelle"], 0, "innerhalb + Genitiv"],
     ["___ des Chefs hat die Assistentin die Besprechung geleitet.", ["Anstelle", "Innerhalb", "Außerhalb"], 0, "anstelle + Genitiv = statt"],
     ["___ der Ferien bleibt die Schule geschlossen.", ["Während", "Trotz", "Anstatt"], 0, "während + Genitiv (Zeit)"],
     ["Der Zug fährt ___ des Streiks nicht.", ["aufgrund", "innerhalb", "während"], 0, "Grund → aufgrund + Genitiv"],
     ["Das Fest findet ___ der Stadt statt, nicht in der Stadt.", ["außerhalb", "innerhalb", "aufgrund"], 0, "außerhalb + Genitiv"],
     ["___ des schlechten Wetters wurde das Konzert abgesagt.", ["Angesichts", "Innerhalb", "Außerhalb"], 0, "angesichts + Genitiv"]]);

  add("B2", "b2-passiv-modal", "Passiv mit Modalverben, Zustandspassiv",
    "Passive with a modal verb: modal + Partizip II + werden (Der Antrag muss ausgefüllt werden). The state passive describes a result with sein + Partizip II (Die Tür ist geschlossen).",
    "المبني للمجهول مع الأفعال المساعدة: modal + Partizip II + werden (Der Antrag muss ausgefüllt werden). أما Zustandspassiv فيصف حالة ناتجة بـ sein + Partizip II (Die Tür ist geschlossen).",
    "Passiv mit Modalverb: Modalverb + Partizip II + werden. Das Zustandspassiv beschreibt ein Ergebnis: sein + Partizip II.",
    ["Der Antrag muss ausgefüllt werden.", "Das Museum ist montags geschlossen."],
    [["Der Antrag muss bis Freitag abgegeben ___.", ["werden", "wird", "worden"], 0, "Modalverb + Partizip II + werden"],
     ["Das Problem kann leicht ___ werden.", ["gelöst", "lösen", "löst"], 0, "Partizip II + werden"],
     ["Die Tür ist schon ___.", ["geschlossen", "schließt", "schließen"], 0, "Zustandspassiv: sein + Partizip II"],
     ["Das Formular soll online ___ werden.", ["ausgefüllt", "ausfüllen", "ausgefüllen"], 0, "ausfüllen → ausgefüllt"],
     ["Die Rechnungen müssen sofort ___ werden.", ["bezahlt", "bezahlen", "bezahle"], 0, "Partizip II + werden"],
     ["Die Wohnung ist ab Montag ___.", ["vermietet", "vermieten", "vermietete"], 0, "Zustandspassiv: ist vermietet"],
     ["Hier darf nicht ___ werden.", ["geraucht", "rauchen", "raucht"], 0, "Modalverb + Partizip II + werden"],
     ["Das Museum ___ montags geschlossen.", ["ist", "wird", "wurde"], 0, "Zustand → ist geschlossen"]]);

  add("B2", "b2-konnektoren", "Konnektoren: Gegensatz, Bedingung, Einräumung",
    "Connectors express contrast, condition and concession: obwohl / auch wenn (although), falls / sofern (if), es sei denn (unless), wohingegen / während (whereas), jedoch / dennoch (however, still).",
    "تعبّر أدوات الربط عن التضاد والشرط والتنازل: obwohl / auch wenn (رغم أنّ)، falls / sofern (إذا)، es sei denn (ما لم)، wohingegen / während (بينما)، jedoch / dennoch (لكن، ومع ذلك).",
    "Konnektoren drücken Gegensatz, Bedingung und Einräumung aus: obwohl, auch wenn, falls, sofern, es sei denn, wohingegen, jedoch, dennoch.",
    ["Er geht nicht zum Arzt, es sei denn, die Schmerzen werden schlimmer.", "Mein Bruder liebt Fußball, wohingegen ich Tennis spiele."],
    [["Wir fahren morgen, ___ es regnet.", ["auch wenn", "weil", "damit"], 0, "Einräumung: auch wenn"],
     ["___ du Hilfe brauchst, melde dich bei mir.", ["Falls", "Obwohl", "Damit"], 0, "Bedingung: falls"],
     ["Er geht nicht zum Arzt, es ___ denn, die Schmerzen werden schlimmer.", ["sei", "wäre", "ist"], 0, "feste Wendung: es sei denn"],
     ["Mein Bruder liebt Fußball, ___ ich lieber Tennis spiele.", ["wohingegen", "damit", "sodass"], 0, "Gegensatz: wohingegen"],
     ["___ er sehr müde war, arbeitete er weiter.", ["Obwohl", "Weil", "Falls"], 0, "Einräumung: obwohl"],
     ["Ich komme, ___ das Wetter schön ist.", ["sofern", "obwohl", "weshalb"], 0, "Bedingung: sofern"],
     ["Sie wollte reisen, ___ fehlte ihr das Geld.", ["jedoch", "sodass", "damit"], 0, "Gegensatz: jedoch (Verb auf Position 2)"],
     ["Die Preise steigen, ___ die Löhne nicht sinken.", ["während", "weil", "sofern"], 0, "Gegensatz: während"]]);

  add("B2", "b2-relativ-was", "Relativsätze mit was, wo, wer",
    "Use was after alles, nichts, etwas, vieles and superlatives (das Beste); use wo for places and times; use wer for people in general (Wer zu spät kommt, …).",
    "نستعمل was بعد alles وnichts وetwas وvieles وصيغ التفضيل (das Beste)، ونستعمل wo للأماكن والأزمنة، وwer للأشخاص بوجه عام (Wer zu spät kommt, …).",
    "Nach alles, nichts, etwas und Superlativen steht was; für Orte steht wo; für allgemeine Personen steht wer.",
    ["Alles, was du sagst, ist richtig.", "Wer zu spät kommt, muss warten."],
    [["Alles, ___ du sagst, ist richtig.", ["was", "das", "wo"], 0, "nach alles → was"],
     ["Das ist das Beste, ___ ich je gegessen habe.", ["was", "das", "wo"], 0, "nach dem Superlativ → was"],
     ["Die Stadt, ___ ich geboren bin, ist klein.", ["wo", "was", "wer"], 0, "Ort → wo"],
     ["___ zu spät kommt, muss draußen warten.", ["Wer", "Was", "Wo"], 0, "allgemein für Personen → wer"],
     ["Es gibt nichts, ___ mich mehr freut.", ["was", "das", "wo"], 0, "nach nichts → was"],
     ["Ich weiß nicht, ___ er meint.", ["was", "wer", "wo"], 0, "Gegenstand → was"],
     ["Er schenkte mir etwas, ___ ich nicht erwartet hatte.", ["was", "das", "wo"], 0, "nach etwas → was"],
     ["___ viel arbeitet, braucht auch Erholung.", ["Wer", "Was", "Wo"], 0, "allgemein für Personen → wer"]]);

  add("B2", "b2-nomen-praep", "Nomen mit fester Präposition",
    "Many nouns need a fixed preposition, like the verbs they come from: das Interesse an, die Angst vor, die Lust auf, die Hoffnung auf, das Verständnis für, die Nachfrage nach, der Unterschied zwischen.",
    "تحتاج أسماء كثيرة إلى حرف جر ثابت مثل الأفعال التي اشتُقّت منها: das Interesse an، die Angst vor، die Lust auf، die Hoffnung auf، das Verständnis für، die Nachfrage nach، der Unterschied zwischen.",
    "Viele Nomen haben eine feste Präposition: das Interesse an, die Angst vor, die Lust auf, die Hoffnung auf, das Verständnis für.",
    ["Ich habe Interesse an moderner Kunst.", "Sie hat Angst vor der Prüfung."],
    [["Ich habe großes Interesse ___ moderner Kunst.", ["an", "für", "auf"], 0, "das Interesse an + Dativ"],
     ["Sie hat Angst ___ der Prüfung.", ["vor", "für", "um"], 0, "die Angst vor + Dativ"],
     ["Hast du Lust ___ einen Kaffee?", ["auf", "an", "für"], 0, "die Lust auf + Akkusativ"],
     ["Seine Hoffnung ___ eine Stelle wuchs.", ["auf", "an", "für"], 0, "die Hoffnung auf + Akkusativ"],
     ["Wir haben Verständnis ___ deine Situation.", ["für", "an", "über"], 0, "das Verständnis für + Akkusativ"],
     ["Die Nachfrage ___ Elektroautos steigt.", ["nach", "für", "auf"], 0, "die Nachfrage nach + Dativ"],
     ["Das Gespräch ___ dem Chef war kurz.", ["mit", "an", "bei"], 0, "das Gespräch mit + Dativ"],
     ["Der Unterschied ___ den beiden Modellen ist klein.", ["zwischen", "bei", "an"], 0, "der Unterschied zwischen + Dativ"]]);

  /* Extra accepted answers for drills where a second word is also correct (the typed checkpoint questions use them).
     Key: the sentence of the drill; value: words that are accepted besides the first option. */
  const ALTS = {
    "___ kostet das Buch? – 12 Euro.": ["Wie viel"],
    "Ich habe morgen eine Prüfung, deshalb ___ ich heute lernen.": ["will", "möchte", "sollte"],
    "Der Arzt sagt: Du ___ mehr Wasser trinken.": ["musst"],
    "Wir ___ um 8 Uhr da sein. Der Kurs beginnt dann.": ["sollen"],
    "___ fährst du zur Uni? – Mit dem Bus.": ["Wie"],
    "Ich weiß nicht, ___ er meint.": ["wen"],
    "Ich wohne direkt ___ dem Park.": ["neben", "an", "hinter"],
    "___ du Hilfe brauchst, ruf mich an.": ["Falls"],
    "Wir fahren morgen, ___ es regnet.": ["selbst wenn", "obwohl"],
    "___ du Hilfe brauchst, melde dich bei mir.": ["Wenn", "Sofern"],
    "Ich komme, ___ das Wetter schön ist.": ["wenn", "falls"],
    "Mein Bruder liebt Fußball, ___ ich lieber Tennis spiele.": ["während"],
    "Die Preise steigen, ___ die Löhne nicht sinken.": ["wohingegen"],
    "Sie wollte reisen, ___ fehlte ihr das Geld.": ["aber", "allerdings", "doch"],
    "___ der hohen Kosten verzichtet die Stadt auf das Projekt.": ["Wegen", "Angesichts"],
    "Der Zug fährt ___ des Streiks nicht.": ["wegen", "infolge", "angesichts"],
    "___ des schlechten Wetters wurde das Konzert abgesagt.": ["Wegen", "Aufgrund"],
    "___ des Chefs hat die Assistentin die Besprechung geleitet.": ["Statt", "Anstatt"],
    "Der Minister sagte, er ___ die Pläne nicht ändern.": ["werde"],
    "Sie erzählte, sie ___ jeden Tag Sport.": ["treibe"],
    "Wenn sie nach Wien ___, hätte sie uns besucht.": ["geflogen wäre", "gekommen wäre", "gereist wäre"],
    "Die Rechnungen müssen sofort ___ werden.": ["überwiesen", "beglichen"],
    "Hier darf nicht ___ werden.": ["geparkt", "gegessen", "fotografiert", "gespielt", "getrunken"],
    "Die Tür ist schon ___.": ["geöffnet", "zu"],
    "Die Wohnung ist ab Montag ___.": ["frei", "vergeben", "besetzt"],
    "Das Formular soll online ___ werden.": ["gespeichert", "gesendet", "abgegeben", "eingereicht"],
    "Das Problem kann leicht ___ werden.": ["behoben", "repariert"],
  };
  T.forEach((g) => g.drills.forEach((d) => { if (ALTS[d[0]] && !d[4]) d[4] = ALTS[d[0]]; }));
})();
