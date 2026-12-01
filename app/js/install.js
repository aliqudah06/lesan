/* Lesan – install guide (#/install) and the "install on your phone" card on Home.
   Chrome/Edge (Android, computer) fire beforeinstallprompt: we keep it and offer our own Install button.
   iPhone/iPad have no prompt, so the page shows the Safari steps (Share → Add to Home Screen).
   Nothing is shown once the app runs installed (display-mode: standalone). The card's "hide" is per device. */
(function () {
  "use strict";
  const L = window.LT_APP; if (!L) return;
  const { t, esc } = L;
  const HIDE = "lesan_install_hide";
  let PROMPT = null;

  const standalone = () => { try { return matchMedia("(display-mode: standalone)").matches || navigator.standalone === true; } catch (e) { return false; } };
  const ua = navigator.userAgent || "";
  const ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const android = /Android/i.test(ua);
  const device = ios ? "ios" : android ? "android" : "desktop";
  const hidden = () => { try { return localStorage.getItem(HIDE) === "1"; } catch (e) { return false; } };
  const rerender = () => { if (/^#\/(home|install)?$/.test(location.hash) || location.hash === "") { try { L.soft(); } catch (e) { } } };

  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); PROMPT = e; rerender(); });
  window.addEventListener("appinstalled", () => { PROMPT = null; L.toast(t("install_ok")); rerender(); });

  const steps = (key) => `<ol class="stack-sm small">${t(key).split("|").map((s) => `<li>${esc(s)}</li>`).join("")}</ol>`;
  const sec = (id, icon, title, key) => `<details class="card pad" ${id === device ? "open" : ""}><summary class="bold">${icon} ${esc(t(title))}${id === device ? ` <span class="chip pri">${esc(t("install_this"))}</span>` : ""}</summary><div style="margin-top:10px">${steps(key)}</div></details>`;
  const order = ["android", "ios", "desktop"].sort((a, b) => (a === device ? -1 : b === device ? 1 : 0));
  const SECS = { android: ["🤖", "install_android", "install_android_s"], ios: ["", "install_ios", "install_ios_s"], desktop: ["💻", "install_desktop", "install_desktop_s"] };

  L.VIEWS.install = () => `<div class="stack" style="max-width:760px">
      <a class="btn btn-ghost btn-sm" style="align-self:flex-start" href="${L.P.onboarded ? "#/settings" : "#/welcome"}">${L.ic("back", "flip-x")} ${t("back")}</a>
      <h1 class="page-title">📲 ${t("install_title")}</h1>
      ${standalone() ? `<div class="callout"><span class="ico">✅</span><div class="small">${t("install_done")}</div></div>` : `<p class="muted">${t("install_intro")}</p>
      ${PROMPT ? `<button class="btn btn-primary btn-lg" data-act="installNow">📲 ${t("install_btn")}</button>` : ""}
      ${order.map((id) => sec(id, SECS[id][0] || "📱", SECS[id][1], SECS[id][2])).join("")}`}
      <div class="callout warn"><span class="ico">💾</span><div class="small">${t("install_after")} <a href="#/settings">${t("settings")}</a></div></div>
    </div>`;
  L.EXT.navAlias.install = "settings";

  L.EXT.homeCards.push(() => (standalone() || hidden() ? "" : `<div class="callout install-card" id="installCard"><span class="ico">📲</span><div class="grow small">${t("install_card")}</div>
      <div class="row" style="gap:6px">${PROMPT ? `<button class="btn btn-primary btn-sm" data-act="installNow">${t("install_btn")}</button>` : `<a class="btn btn-soft btn-sm" href="#/install">${t("install_how")}</a>`}
      <button class="btn btn-ghost btn-sm" data-act="installHide">${t("install_hide")}</button></div></div>`));

  Object.assign(L.A, {
    installNow: () => {
      if (!PROMPT) { L.go("#/install"); return; }
      const p = PROMPT; PROMPT = null;
      p.prompt(); (p.userChoice || Promise.resolve()).then(rerender, rerender);
    },
    installHide: () => { try { localStorage.setItem(HIDE, "1"); } catch (e) { } const c = document.getElementById("installCard"); if (c) c.remove(); },
  });
})();
