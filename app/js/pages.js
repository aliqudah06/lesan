/* Lesan – About (#/about) and Privacy (#/privacy) pages, en / ar / de. */
(function () {
  "use strict";
  const L = window.LT_APP; if (!L) return;
  const { t, ic } = L;
  const back = () => `<a class="btn btn-ghost btn-sm" href="#/settings">${ic("back", "flip-x")} ${t("back")}</a>`;
  const page = (title, body, ar) => `<div class="stack" style="max-width:760px">${back()}<h1 class="page-title">${title}</h1><div class="card pad stack prose" ${ar ? 'dir="rtl" lang="ar"' : ""}>${body}</div></div>`;
  const V = String((window.LESAN_CONFIG || {}).version || "1.0");
  const analyticsOn = () => !!(window.LESAN_CONFIG || {}).analyticsToken;

  const ABOUT = {
    en: () => `<p><b>Lesan</b> (Arabic for “tongue, language”) is a free German course from the very first word (A0) to C1, with explanations in Arabic, English or German. It works offline and needs no account.</p>
      <h3>What's inside</h3><ul><li>A step-by-step path from A0 to C1: words, grammar, reading, listening, writing and speaking.</li><li>Practice that rotates questions so you rarely see the same one twice.</li><li>Exam-style practice from B1 to C1 (certificate exams and academic exams), which opens when your level is ready.</li></ul>
      <h3>Exams</h3><p>The exam practice uses common task types and timing, and all texts and questions are written by Lesan. Lesan is an independent student project. It is not connected to any university, exam provider or institute, and scores are practice estimates only.</p>
      <h3>Sources</h3><p>Example sentences come from <a href="https://tatoeba.org" target="_blank" rel="noopener">Tatoeba</a> (CC BY 2.0 FR); noun and verb forms from Wiktionary via <a href="https://kaikki.org" target="_blank" rel="noopener">kaikki.org</a> (CC BY-SA 4.0). Thank you to their volunteer contributors. Fonts: IBM Plex and Source Serif 4 (SIL Open Font License), served from the app itself.</p>
      <h3>Found a mistake?</h3><p>Use the ⚑ button on any question. Your report contains only the question, never your name or progress.</p>
      <p class="xs muted">Version ${V}</p>`,
    ar: () => `<p><b>لِسان</b> دورة مجانية في اللغة الألمانية من أول كلمة (A0) حتى المستوى C1، مع شروحات بالعربية أو الإنجليزية أو الألمانية. تعمل دون اتصال بالإنترنت ولا تحتاج إلى حساب.</p>
      <h3>ماذا تجد فيها</h3><ul><li>مسار متدرج من A0 إلى C1: المفردات والقواعد والقراءة والاستماع والكتابة والمحادثة.</li><li>تمارين تتبدّل أسئلتها حتى نادرًا ما ترى السؤال نفسه مرتين.</li><li>تدريب بأسلوب الامتحانات من B1 إلى C1 (امتحانات الشهادات والامتحانات الأكاديمية)، ويُفتح عندما يصبح مستواك مناسبًا.</li></ul>
      <h3>الامتحانات</h3><p>يستخدم التدريب على الامتحانات أنواع مهام وتوقيتًا شائعة، وجميع النصوص والأسئلة من إعداد لِسان. لِسان مشروع طلابي مستقل، ولا يرتبط بأي جامعة أو جهة امتحانات أو معهد، والنتائج تقديرية للتدريب فقط.</p>
      <h3>المصادر</h3><p>الجمل الأمثلة من <a href="https://tatoeba.org" target="_blank" rel="noopener">Tatoeba</a> ‏(CC BY 2.0 FR)، وصيغ الأسماء والأفعال من ويكاموس عبر <a href="https://kaikki.org" target="_blank" rel="noopener">kaikki.org</a> ‏(CC BY-SA 4.0). شكرًا للمتطوعين الذين أسهموا فيها. الخطوط: IBM Plex وSource Serif 4 (ترخيص SIL Open Font License)، وتُقدَّم من التطبيق نفسه.</p>
      <h3>وجدت خطأً؟</h3><p>استخدم زر ⚑ في أي سؤال. يحتوي بلاغك على السؤال فقط، ولا يتضمن اسمك أو تقدّمك أبدًا.</p>
      <p class="xs muted">الإصدار ${V}</p>`,
    de: () => `<p><b>Lesan</b> (arabisch für „Zunge, Sprache“) ist ein kostenloser Deutschkurs vom ersten Wort (A0) bis C1, mit Erklärungen auf Arabisch, Englisch oder Deutsch. Er funktioniert offline und braucht kein Konto.</p>
      <h3>Was dich erwartet</h3><ul><li>Ein Lernweg von A0 bis C1: Wortschatz, Grammatik, Lesen, Hören, Schreiben und Sprechen.</li><li>Übungen mit wechselnden Fragen, damit du dieselbe Frage selten zweimal siehst.</li><li>Prüfungstraining von B1 bis C1 (Zertifikats- und Hochschulprüfungen), das sich öffnet, wenn dein Niveau passt.</li></ul>
      <h3>Prüfungen</h3><p>Das Prüfungstraining nutzt übliche Aufgabentypen und Zeiten; alle Texte und Aufgaben stammen von Lesan. Lesan ist ein unabhängiges Studierendenprojekt und steht in keiner Verbindung zu einer Hochschule, einem Prüfungsanbieter oder einem Institut. Ergebnisse sind nur Schätzwerte.</p>
      <h3>Quellen</h3><p>Beispielsätze stammen von <a href="https://tatoeba.org" target="_blank" rel="noopener">Tatoeba</a> (CC BY 2.0 FR), Nomen- und Verbformen aus Wiktionary über <a href="https://kaikki.org" target="_blank" rel="noopener">kaikki.org</a> (CC BY-SA 4.0). Danke an alle Freiwilligen, die dazu beigetragen haben. Schriften: IBM Plex und Source Serif 4 (SIL Open Font License), direkt aus der App geladen.</p>
      <h3>Fehler gefunden?</h3><p>Nutze den Button ⚑ bei jeder Aufgabe. Deine Meldung enthält nur die Aufgabe, nie deinen Namen oder Lernstand.</p>
      <p class="xs muted">Version ${V}</p>`,
  };

  const PRIVACY = {
    en: () => `<p>Short version: <b>Lesan has no accounts and does not collect your personal data.</b></p>
      <h3>Your progress</h3><p>Your name, level and progress are saved only in this browser on this device (browser storage). If you use the optional local server on your own computer, it is saved in a file there. Nothing is sent to us. You can export your data or delete everything in Settings.</p>
      <h3>Cookies</h3><p>Lesan does not use cookies.</p>
      <h3>Usage statistics</h3><p>${analyticsOn() ? "We count page views with Cloudflare Web Analytics, which works without cookies and does not identify you. It tells us which parts of Lesan are used, nothing more." : "This copy of Lesan does not collect any usage statistics."}</p>
      <h3>Microphone and speech</h3><p>Recordings you make stay on your device and are deleted when you leave the page. Speech recognition is done by your browser: in Chrome, Edge and Safari your speech is sent to the browser maker's servers (Google, Microsoft or Apple) to be turned into text. If you don't want that, you can still record and listen to yourself without speech recognition.</p>
      <h3>Reporting a problem</h3><p>A report contains only the question, the expected answer, your interface language and level, and any note you add. Pressing Send opens your own email app with the report filled in; nothing is sent until you send that email yourself.</p>
      <h3>Hosting</h3><p>Lesan is served by GitHub Pages. Like any web host, GitHub may record technical data such as your IP address when the app is loaded; see GitHub's privacy statement. After the first visit, the app runs from your device's offline copy.</p>
      <h3>Links</h3><p>Links to other websites (for example Tatoeba) follow those sites' own privacy rules.</p>`,
    ar: () => `<p>باختصار: <b>لِسان لا يحتاج إلى حسابات ولا يجمع بياناتك الشخصية.</b></p>
      <h3>تقدّمك</h3><p>يُحفظ اسمك ومستواك وتقدّمك في هذا المتصفح على هذا الجهاز فقط. وإذا استخدمت الخادم المحلي الاختياري على حاسوبك، فيُحفظ في ملف هناك. لا يُرسل إلينا أي شيء، ويمكنك تصدير بياناتك أو حذفها كلها من الإعدادات.</p>
      <h3>ملفات تعريف الارتباط</h3><p>لا يستخدم لِسان ملفات تعريف الارتباط (الكوكيز).</p>
      <h3>إحصاءات الاستخدام</h3><p>${analyticsOn() ? "نحصي عدد مرات فتح الصفحات باستخدام Cloudflare Web Analytics، وهي تعمل دون كوكيز ولا تتعرّف على هويتك. تخبرنا فقط بالأجزاء المستخدمة من لِسان." : "هذه النسخة من لِسان لا تجمع أي إحصاءات استخدام."}</p>
      <h3>الميكروفون والكلام</h3><p>تبقى تسجيلاتك على جهازك وتُحذف عند مغادرة الصفحة. أما التعرّف على الكلام فيقوم به متصفحك: في Chrome وEdge وSafari يُرسل كلامك إلى خوادم الشركة المطوّرة للمتصفح (Google أو Microsoft أو Apple) لتحويله إلى نص. إن لم ترغب في ذلك، يمكنك التسجيل والاستماع إلى نفسك دون التعرّف على الكلام.</p>
      <h3>الإبلاغ عن مشكلة</h3><p>يحتوي البلاغ على السؤال والإجابة المتوقعة ولغة الواجهة ومستواك وأي ملاحظة تضيفها فقط. يفتح زر «إرسال» تطبيق البريد لديك والبلاغ مكتوب فيه، ولا يُرسل شيء حتى ترسل تلك الرسالة بنفسك.</p>
      <h3>الاستضافة</h3><p>يُقدَّم لِسان عبر GitHub Pages. ومثل أي جهة استضافة، قد يسجّل GitHub بيانات تقنية مثل عنوان IP عند تحميل التطبيق؛ راجع بيان الخصوصية لدى GitHub. بعد الزيارة الأولى يعمل التطبيق من النسخة المحفوظة على جهازك.</p>
      <h3>الروابط</h3><p>الروابط إلى مواقع أخرى (مثل Tatoeba) تخضع لقواعد الخصوصية الخاصة بتلك المواقع.</p>`,
    de: () => `<p>Kurz gesagt: <b>Lesan hat keine Konten und sammelt keine personenbezogenen Daten.</b></p>
      <h3>Dein Lernstand</h3><p>Dein Name, dein Niveau und dein Fortschritt werden nur in diesem Browser auf diesem Gerät gespeichert. Wenn du den optionalen lokalen Server auf deinem Computer nutzt, liegen sie dort in einer Datei. Nichts wird an uns gesendet. In den Einstellungen kannst du deine Daten exportieren oder alles löschen.</p>
      <h3>Cookies</h3><p>Lesan verwendet keine Cookies.</p>
      <h3>Nutzungsstatistik</h3><p>${analyticsOn() ? "Wir zählen Seitenaufrufe mit Cloudflare Web Analytics. Das funktioniert ohne Cookies und erkennt dich nicht wieder. Wir sehen nur, welche Teile von Lesan genutzt werden." : "Diese Lesan-Version erhebt keine Nutzungsstatistik."}</p>
      <h3>Mikrofon und Spracherkennung</h3><p>Deine Aufnahmen bleiben auf deinem Gerät und werden gelöscht, wenn du die Seite verlässt. Die Spracherkennung übernimmt dein Browser: In Chrome, Edge und Safari wird deine Sprache dafür an Server des Browserherstellers (Google, Microsoft oder Apple) gesendet. Wenn du das nicht möchtest, kannst du dich auch ohne Spracherkennung aufnehmen und anhören.</p>
      <h3>Fehler melden</h3><p>Eine Meldung enthält nur die Aufgabe, die erwartete Lösung, deine Oberflächensprache, dein Niveau und deinen optionalen Kommentar. „Senden“ öffnet dein eigenes E-Mail-Programm mit der fertigen Meldung; gesendet wird erst, wenn du diese E-Mail selbst abschickst.</p>
      <h3>Hosting</h3><p>Lesan wird über GitHub Pages bereitgestellt. Wie jeder Webhoster kann GitHub beim Laden technische Daten wie deine IP-Adresse speichern; siehe die Datenschutzerklärung von GitHub. Nach dem ersten Besuch läuft die App aus der Offline-Kopie auf deinem Gerät.</p>
      <h3>Links</h3><p>Für Links zu anderen Websites (z. B. Tatoeba) gelten deren Datenschutzregeln.</p>`,
  };

  const lang = () => (["en", "ar", "de"].includes(L.P.ui) ? L.P.ui : "en");
  L.VIEWS.about = () => page(t("about"), ABOUT[lang()](), lang() === "ar");
  L.VIEWS.privacy = () => page(t("privacy"), PRIVACY[lang()](), lang() === "ar");
  L.EXT.navAlias.about = "settings"; L.EXT.navAlias.privacy = "settings";

  // optional cookieless analytics, only when a token is configured and the page is served over https
  const tok = (window.LESAN_CONFIG || {}).analyticsToken;
  if (tok && location.protocol === "https:") {
    const s = document.createElement("script"); s.defer = true; s.src = "https://static.cloudflareinsights.com/beacon.min.js";
    s.setAttribute("data-cf-beacon", JSON.stringify({ token: String(tok) })); document.head.appendChild(s);
  }
})();
