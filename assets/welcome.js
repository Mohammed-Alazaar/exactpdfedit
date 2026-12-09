// First-visit welcome card: what ExactPDFEdit does, and an invitation to a free account.
// Shown once per browser, after the cookie choice, as a small card that never blocks the page.
(function () {
  var KEY = "epe-welcome";
  try { if (localStorage.getItem(KEY)) return; } catch (e) { return; }
  if (/bot|crawl|spider|lighthouse/i.test(navigator.userAgent || "")) return;
  var T = {
    en: { h: "Welcome to ExactPDFEdit", p: "A free PDF editor that works in your browser:", li: ["Edit the text already in your PDF and keep its font", "Sign PDFs and add text or images", "Arabic, Turkish and many more languages", "Your files stay on your device"], go: "Open the editor", acct: "Create a free account", note: "An account lets you save your signature and your PDFs.", close: "Close" },
    ar: { h: "أهلًا بك في ExactPDFEdit", p: "محرّر PDF مجاني يعمل داخل متصفحك:", li: ["عدّل النص الموجود في ملفك مع الحفاظ على الخط", "وقّع ملفات PDF وأضف نصوصًا وصورًا", "العربية والتركية ولغات كثيرة غيرها", "ملفاتك تبقى على جهازك"], go: "افتح المحرّر", acct: "أنشئ حسابًا مجانيًا", note: "الحساب يتيح لك حفظ توقيعك وملفاتك.", close: "إغلاق" },
    tr: { h: "ExactPDFEdit'e hoş geldiniz", p: "Tarayıcınızda çalışan ücretsiz bir PDF düzenleyici:", li: ["PDF'deki mevcut metni yazı tipini koruyarak düzenleyin", "PDF imzalayın, metin ve resim ekleyin", "Türkçe, Arapça ve daha birçok dil", "Dosyalarınız cihazınızda kalır"], go: "Düzenleyiciyi aç", acct: "Ücretsiz hesap oluştur", note: "Hesapla imzanızı ve PDF'lerinizi kaydedebilirsiniz.", close: "Kapat" },
    de: { h: "Willkommen bei ExactPDFEdit", p: "Ein kostenloser PDF-Editor, der in Ihrem Browser läuft:", li: ["Bearbeiten Sie den vorhandenen Text im PDF und behalten Sie die Schrift", "PDFs unterschreiben, Text oder Bilder hinzufügen", "Deutsch, Arabisch, Türkisch und viele weitere Sprachen", "Ihre Dateien bleiben auf Ihrem Gerät"], go: "Editor öffnen", acct: "Kostenloses Konto erstellen", note: "Mit einem Konto speichern Sie Ihre Unterschrift und Ihre PDFs.", close: "Schließen" },
    es: { h: "Te damos la bienvenida a ExactPDFEdit", p: "Un editor de PDF gratuito que funciona en tu navegador:", li: ["Edita el texto que ya está en tu PDF y conserva su fuente", "Firma PDF y añade texto o imágenes", "Español, árabe, turco y muchos idiomas más", "Tus archivos se quedan en tu dispositivo"], go: "Abrir el editor", acct: "Crear una cuenta gratis", note: "Con una cuenta puedes guardar tu firma y tus PDF.", close: "Cerrar" },
    fr: { h: "Bienvenue sur ExactPDFEdit", p: "Un éditeur PDF gratuit qui fonctionne dans votre navigateur :", li: ["Modifiez le texte déjà présent dans votre PDF en gardant sa police", "Signez des PDF, ajoutez du texte ou des images", "Français, arabe, turc et bien d’autres langues", "Vos fichiers restent sur votre appareil"], go: "Ouvrir l’éditeur", acct: "Créer un compte gratuit", note: "Avec un compte, vous pouvez enregistrer votre signature et vos PDF.", close: "Fermer" },
  };
  function show() {
    if (document.querySelector(".wl")) return;
    var lang = (document.documentElement.lang || "en").slice(0, 2), t = T[lang] || T.en;
    var home = lang === "en" ? "/" : "/" + lang + "/";
    var d = document.createElement("div");
    d.className = "wl"; d.setAttribute("role", "dialog"); d.setAttribute("aria-labelledby", "wl-h");
    d.innerHTML = '<button class="wl-x" type="button"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '<div class="wl-mark">T</div><h2 id="wl-h"></h2><p class="wl-p"></p><ul></ul>' +
      '<div class="wl-b"><a class="btn primary wl-go" href="/editor"></a><a class="btn wl-acct"></a></div><p class="wl-n"></p>';
    d.querySelector("h2").textContent = t.h; d.querySelector(".wl-p").textContent = t.p;
    t.li.forEach(function (s) { var li = document.createElement("li"); li.textContent = s; d.querySelector("ul").appendChild(li); });
    d.querySelector(".wl-go").textContent = t.go;
    var acct = d.querySelector(".wl-acct"); acct.textContent = t.acct; acct.href = "/account?tab=signup&next=" + encodeURIComponent(home);
    d.querySelector(".wl-n").textContent = t.note;
    var x = d.querySelector(".wl-x"); x.setAttribute("aria-label", t.close); x.title = t.close;
    function done() { try { localStorage.setItem(KEY, "1"); } catch (e) {} d.classList.remove("on"); setTimeout(function () { d.remove(); }, 200); document.removeEventListener("keydown", esc); }
    function esc(e) { if (e.key === "Escape") done(); }
    x.onclick = done; d.querySelector(".wl-go").addEventListener("click", done); acct.addEventListener("click", done);
    document.addEventListener("keydown", esc);
    document.body.appendChild(d);
    requestAnimationFrame(function () { d.classList.add("on"); });
  }
  function later(ms) { setTimeout(show, ms); }
  function start() {
    var consent = null; try { consent = localStorage.getItem("epe-consent"); } catch (e) {}
    if (consent || /^\/admin/.test(location.pathname)) later(2500);
    else document.addEventListener("epe-consent", function () { later(700); }, { once: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
