/* Mahzen sitesi: ayarlar.js değerlerini sayfaya işler. Hareketli efekt yok. */
(function () {
  "use strict";
  var A = window.MAHZEN_AYAR || {};
  var en = document.documentElement.lang === "en";
  var YAKINDA = en ? "Coming soon" : "Yakında";

  // Bağlantılar: boşsa pasif ve "Yakında", doluysa gerçek bağlantı.
  document.querySelectorAll("[data-ayar-link]").forEach(function (el) {
    var v = A[el.getAttribute("data-ayar-link")];
    if (v) {
      el.setAttribute("href", v);
      el.setAttribute("rel", "noopener");
      el.removeAttribute("aria-disabled");
    } else {
      el.removeAttribute("href");
      el.setAttribute("aria-disabled", "true");
      var s = document.createElement("span");
      s.textContent = " — " + YAKINDA;
      el.appendChild(s);
    }
  });

  // Metinler: boşsa "Yakında".
  document.querySelectorAll("[data-ayar]").forEach(function (el) {
    var v = A[el.getAttribute("data-ayar")];
    el.textContent = v ? v : YAKINDA;
    if (!v) el.classList.add("yakinda");
  });

  // E-posta bağlantısı.
  document.querySelectorAll("[data-ayar-eposta]").forEach(function (el) {
    var v = A.eposta;
    if (v) {
      var konu = el.getAttribute("data-konu");
      el.setAttribute("href", "mailto:" + v + (konu ? "?subject=" + encodeURIComponent(konu) : ""));
      el.textContent = v;
    } else {
      el.removeAttribute("href");
      el.textContent = YAKINDA;
      el.classList.add("yakinda");
    }
  });

  // Menü: geniş ekranda açık, dar ekranda kapalı.
  var menu = document.querySelector(".ust details");
  if (menu && window.matchMedia) {
    var mq = window.matchMedia("(min-width: 1000px)");
    var ayarla = function () { menu.open = mq.matches; };
    ayarla();
    if (mq.addEventListener) mq.addEventListener("change", ayarla);
  }

  // VideoGame JSON-LD: yalnızca bilinen alanlar, boş ayar eklenmez.
  var ld = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    "name": "Mahzen",
    "genre": en ? "Horror" : "Korku",
    "gamePlatform": "PC",
    "inLanguage": "tr",
    "numberOfPlayers": { "@type": "QuantitativeValue", "minValue": 1, "maxValue": 4 },
    "description": document.querySelector('meta[name="description"]').getAttribute("content")
  };
  if (A.steam) ld.url = A.steam;
  if (A.cikis) ld.datePublished = A.cikis;
  var sameAs = [A.youtube, A.instagram, A.tiktok].filter(Boolean);
  if (sameAs.length) ld.sameAs = sameAs;
  var sc = document.createElement("script");
  sc.type = "application/ld+json";
  sc.text = JSON.stringify(ld);
  document.head.appendChild(sc);
})();
