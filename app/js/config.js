/* Lesan deployment settings. Fill these in before publishing; empty values switch the feature off safely.
   reportUrl: a Google Forms or Tally link that accepts a pre-filled text field. Put {text} where the report goes, e.g.
     Google Forms: https://docs.google.com/forms/d/e/<FORM_ID>/viewform?usp=pp_url&entry.<FIELD_ID>={text}
     Tally:        https://tally.so/r/<FORM_ID>?report={text}
     Email:        mailto:you@example.com?subject=Lesan%20report&body={text}
   Without a link, "Report a problem" copies the report so the learner can paste it wherever you tell them.
   analyticsToken: the token of a Cloudflare Web Analytics site (cookieless, no personal data). Loaded only over https. */
window.LESAN_CONFIG = {
  version: "1.0 RC1", // shown in Settings, About and problem reports
  reportUrl: "mailto:ali.qudah.1999@gmail.com?subject=Lesan%20report&body={text}",
  analyticsToken: "",
};

/* Local study pack: app/local/ holds personal study material that exists only on your own computer (git ignores the
   folder, so it is never committed or published). It is loaded only when Lesan runs on this computer or a home
   network address, never on the published site. Without the folder nothing happens. */
(function () {
  if (!/^(localhost|127\.\d+\.\d+\.\d+|\[::1\]|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+)$/.test(location.hostname)) return;
  const add = (src, next) => { const s = document.createElement("script"); s.src = src; s.onload = next || null; s.onerror = () => { }; document.head.appendChild(s); };
  add("local/gjudaf-data.js", () => add("local/pack.js"));
})();
