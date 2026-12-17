/* Mahzen sitesi: etkileşimli mekanik gösterimleri. Yalnızca yavaş geçişler, titreme yok. */
(function () {
  "use strict";
  var azalt = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- Lanetleme gösterimi ----
  var kok = document.getElementById("lanet-demo");
  if (kok) {
    var en = kok.getAttribute("data-dil") === "en";
    var T = en ? {
      bos: "Your lighter is empty. Fill it first.",
      gazDolu: "The lighter is full: four lights.", gazZaten: "The lighter is already full.",
      asildi: "The curse is on the hanger. Now light it with the lighter.", asZaten: "The curse is already hanging.", asYanik: "The curse is already burning.",
      yakAsili: "First hang the curse on the hanger outside the door.", yakBos: "The lighter is empty. Fill it with fuel first.", yakZaten: "It is already burning.",
      yandi: "The curse is lit. The door locks and the room fills with green fog.",
      girYok: "There is no fog yet, so your health does not drop.", gir: "You step into the fog. Your health starts to drain.", cik: "You step out of the fog. Your health stops draining.", girTxt: "4 · Step into the fog", cikTxt: "Step out of the fog",
      ilac: "Antidote: +60 percent health.", tehlike: "Your health is in danger. Step out or drink an antidote.",
      alYok: "There is no curse on the hanger.", al: "You took the curse back. The smoke fades and the room can be opened again.",
      sifirla: "Starting over. Your lighter is empty."
    } : {
      bos: "Çakmağın boş. Önce gazı doldur.",
      gazDolu: "Çakmak dolu: dört yakış.", gazZaten: "Çakmak zaten dolu.",
      asildi: "Lanet askılıkta. Şimdi çakmakla yak.", asZaten: "Lanet zaten askıda.", asYanik: "Lanet zaten yanıyor.",
      yakAsili: "Önce laneti kapının dışındaki askılığa asmalısın.", yakBos: "Çakmak boş. Önce gaz doldur.", yakZaten: "Zaten yanıyor.",
      yandi: "Lanet yandı. Kapı kilitlendi, oda yeşil sisle doluyor.",
      girYok: "Henüz sis yok, canın azalmaz.", gir: "Sisin içine girdin. Canın azalmaya başladı.", cik: "Sisten çıktın. Canın azalmıyor.", girTxt: "4 · Sisin içine gir", cikTxt: "Sisten çık",
      ilac: "Panzehir: can yüzde 60 yenilendi.", tehlike: "Canın tehlikede. Sisten çık ya da panzehir iç.",
      alYok: "Askıda lanet yok.", al: "Laneti geri aldın. Duman çekiliyor ve oda yeniden açılabilir.",
      sifirla: "Baştan başladın. Çakmağın boş."
    };
    var sahne = document.getElementById("sahne"), hucre = kok.querySelectorAll("#hucreler i");
    var canDolu = document.getElementById("can-dolu"), canYazi = document.getElementById("can-yazi"), durum = document.getElementById("durum");
    var girBtn = kok.querySelector('[data-adim="gir"]');
    var gaz = 0, asili = false, yanik = false, icerde = false, can = 100, zam = null;
    var vid = document.getElementById("lanet-video"), seg = null, kont = null;
    var vOyna = function (bas, bit, dongu) {
      if (!vid) return;
      seg = { bit: bit, dongu: dongu };
      try { vid.currentTime = bas; var p = vid.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
      if (!kont) kont = setInterval(function () {
        if (!seg) { clearInterval(kont); kont = null; return; }
        if (vid.currentTime >= seg.bit) { if (seg.dongu != null) { vid.currentTime = seg.dongu; } else { vid.pause(); seg = null; } }
      }, 40);
    };
    var vSifirla = function () { seg = null; if (vid) { try { vid.pause(); vid.currentTime = 0.5; } catch (e) {} } };
    var yaz = function (m) { durum.textContent = m; };
    var ciz = function () {
      hucre.forEach(function (h, i) { h.classList.toggle("dolu", i < gaz); });
      sahne.classList.toggle("asili-var", asili);
      sahne.classList.toggle("yanik", yanik);
      sahne.classList.toggle("sisli", yanik);
      canDolu.style.width = can + "%"; canDolu.classList.toggle("az", can < 30); canYazi.textContent = Math.round(can);
      girBtn.textContent = icerde ? T.cikTxt : T.girTxt;
    };
    var dur = function () { if (zam) { clearInterval(zam); zam = null; } icerde = false; };
    var adimlar = {
      gaz: function () { if (gaz === 4) { yaz(T.gazZaten); return; } gaz = 4; yaz(T.gazDolu); },
      as: function () { if (yanik) { yaz(T.asYanik); return; } if (asili) { yaz(T.asZaten); return; } asili = true; yaz(T.asildi); vOyna(0.5, 4.5, null); },
      yak: function () {
        if (yanik) { yaz(T.yakZaten); return; }
        if (!asili) { yaz(T.yakAsili); return; }
        if (gaz < 1) { yaz(T.yakBos); return; }
        gaz--; yanik = true; yaz(T.yandi); vOyna(4.5, 16.5, 12.5);
      },
      gir: function () {
        if (!yanik) { yaz(T.girYok); return; }
        if (icerde) { dur(); yaz(T.cik); return; }
        icerde = true; yaz(T.gir);
        zam = setInterval(function () {
          can = Math.max(10, can - 3);
          if (can <= 30) yaz(T.tehlike);
          ciz();
        }, 700);
      },
      ilac: function () { can = Math.min(100, can + 60); yaz(T.ilac); },
      al: function () { if (!asili) { yaz(T.alYok); return; } dur(); asili = false; yanik = false; yaz(T.al); vOyna(17.5, 21, null); },
      sifirla: function () { dur(); vSifirla(); gaz = 0; asili = false; yanik = false; can = 100; yaz(T.sifirla); }
    };
    kok.addEventListener("click", function (e) {
      var b = e.target.closest("[data-adim]"); if (!b) return;
      adimlar[b.getAttribute("data-adim")](); ciz();
    });
    ciz();
  }

  // ---- Fener gösterimi ----
  var fd = document.getElementById("fener-demo");
  if (fd) {
    var en2 = fd.getAttribute("data-dil") === "en";
    var alan = document.getElementById("fener-alan"), kar = document.getElementById("karanlik");
    var acBtn = document.getElementById("fener-ac"), yenile = document.getElementById("pil-yenile");
    var pilDolu = document.getElementById("pil-dolu"), pilYazi = document.getElementById("pil-yazi");
    var acik = true, pil = 100, x = null, y = null, tm = null;
    var Y = en2 ? { kapat: "Turn it off", ac: "Turn it on" } : { kapat: "Feneri kapat", ac: "Feneri aç" };
    var konum = function (px, py) { x = px; y = py; kar.style.setProperty("--x", px + "px"); kar.style.setProperty("--y", py + "px"); };
    var yar = function () { kar.style.setProperty("--r", Math.max(90, alan.clientWidth * 0.17) + "px"); };
    var boyaPil = function () { pilDolu.style.width = pil + "%"; pilDolu.classList.toggle("az", pil < 25); pilYazi.textContent = Math.round(pil); };
    var durumFener = function () {
      alan.classList.toggle("kapali", !acik);
      acBtn.setAttribute("aria-pressed", acik ? "true" : "false");
      acBtn.textContent = acik ? Y.kapat : Y.ac;
      if (acik && !tm) tm = setInterval(function () { pil = Math.max(0, pil - 1); if (pil === 0) { acik = false; clearInterval(tm); tm = null; durumFener(); } boyaPil(); }, 1200);
      if (!acik && tm) { clearInterval(tm); tm = null; }
    };
    yar(); konum(alan.clientWidth / 2, alan.clientHeight / 2);
    window.addEventListener("resize", function () { yar(); });
    alan.addEventListener("pointermove", function (e) { var r = alan.getBoundingClientRect(); konum(e.clientX - r.left, e.clientY - r.top); });
    alan.addEventListener("pointerdown", function (e) { var r = alan.getBoundingClientRect(); konum(e.clientX - r.left, e.clientY - r.top); });
    alan.addEventListener("keydown", function (e) {
      var adim = 30, d = { ArrowLeft: [-adim, 0], ArrowRight: [adim, 0], ArrowUp: [0, -adim], ArrowDown: [0, adim] }[e.key];
      if (d) { e.preventDefault(); konum(Math.min(alan.clientWidth, Math.max(0, x + d[0])), Math.min(alan.clientHeight, Math.max(0, y + d[1]))); }
      if (e.key.toLowerCase() === "k") { acik = !acik; if (acik && pil === 0) pil = 0; durumFener(); }
    });
    acBtn.addEventListener("click", function () { if (!acik && pil === 0) return; acik = !acik; durumFener(); });
    yenile.addEventListener("click", function () { pil = 100; boyaPil(); });
    boyaPil(); durumFener();
  }

  // ---- Yumuşak belirme ----
  if (!azalt && "IntersectionObserver" in window) {
    var hedef = document.querySelectorAll(".kart, .esya, figure, .adim li, .gunluk-yazi, .demo, .fener-demo");
    var g = new IntersectionObserver(function (l) { l.forEach(function (k) { if (k.isIntersecting) { k.target.classList.add("gorundu"); g.unobserve(k.target); } }); }, { threshold: 0.12 });
    hedef.forEach(function (e) { e.classList.add("bekle"); g.observe(e); });
  }
})();

/* ---- Döndürülebilir model görünümü: kare dizisi, sürükle / ok tuşları / düğmeler ---- */
(function () {
  var kaplar = document.querySelectorAll(".dondur");
  if (!kaplar.length) return;
  kaplar.forEach(function (k) {
    var yol = k.getAttribute("data-yol");
    var n = parseInt(k.getAttribute("data-adet"), 10) || 24;
    var sahne = k.querySelector(".dondur-sahne");
    var img = k.querySelector("img");
    var kare = 0, basX = null, basKare = 0, yuklendi = false;
    function ad(i) { return yol + ("0" + i).slice(-2) + ".jpg"; }
    function yukle() {
      if (yuklendi) return; yuklendi = true;
      for (var i = 1; i < n; i++) { var p = new Image(); p.src = ad(i); }
    }
    function git(i) { kare = ((i % n) + n) % n; img.src = ad(kare); }
    function kullanildi() { sahne.classList.add("kullanildi"); yukle(); }
    if ("IntersectionObserver" in window) {
      var g = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { yukle(); g.disconnect(); } }, { rootMargin: "300px" });
      g.observe(k);
    } else { yukle(); }
    sahne.addEventListener("pointerdown", function (e) {
      basX = e.clientX; basKare = kare; sahne.classList.add("tutuyor"); kullanildi();
      try { sahne.setPointerCapture(e.pointerId); } catch (x) {}
    });
    sahne.addEventListener("pointermove", function (e) {
      if (basX === null) return;
      var adim = Math.max(8, sahne.clientWidth / n);
      git(basKare - Math.round((e.clientX - basX) / adim));
    });
    function birak() { basX = null; sahne.classList.remove("tutuyor"); }
    sahne.addEventListener("pointerup", birak);
    sahne.addEventListener("pointercancel", birak);
    sahne.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { git(kare - 1); kullanildi(); e.preventDefault(); }
      if (e.key === "ArrowRight") { git(kare + 1); kullanildi(); e.preventDefault(); }
    });
    k.querySelectorAll("button[data-yon]").forEach(function (b) {
      b.addEventListener("click", function () { git(kare + parseInt(b.getAttribute("data-yon"), 10)); kullanildi(); });
    });
  });
})();
