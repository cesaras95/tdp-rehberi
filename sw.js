// =============================================================
// sw.js — Service worker (çevrimdışı çalışma)
// Benzetme: Binanın kapıcısı. Ziyaretçi (tarayıcı) bir sayfa isteyince önce
// dışarıdan (internetten) taze olanı getirmeye çalışır, getiremezse depodaki
// (önbellek, cache) kopyayı verir. Böylece internet yokken de site açılır.
//
// Siteyi güncelledikten sonra eski kopyalar silinsin diye SURUM'u değiştir.
// =============================================================
const SURUM = "tdp-v33";

// İlk kurulumda depoya konacak temel dosyalar (büyük sözlük dosyası hariç;
// o, Sözlük sekmesi ilk açıldığında depoya girer)
const TEMEL = [
  "./", "index.html", "style.css", "app.js", "atolye_ui.js", "manifest.webmanifest",
  "veri/arayuz.js", "veri/erisim.js", "veri/bildirim.js", "veri/tarih.js", "veri/politikalar.js", "veri/duyurular.js", "veri/dunya.js",
  "veri/sorular.js", "veri/mulakat.js", "veri/quiz_ek.js", "veri/quiz_kitap.js", "veri/arsiv.js", "veri/harita.js", "veri/sinav.js", "veri/bakanlar.js", "veri/temeller.js", "veri/ek_icerik.js", "veri/atolye.js", "veri/otomatik.js",
  "gorseller/ikon-192.png", "gorseller/turquie-kamaliste-afis.webp", "gorseller/turquie-kemaliste-bust.webp", "gorseller/bayrak.webp",
  "gorseller/atlas-kure.svg", "gorseller/dunya-ag.svg", "gorseller/karar-sahne.svg"
];

self.addEventListener("install", olay => {
  olay.waitUntil(caches.open(SURUM).then(depo => depo.addAll(TEMEL)).then(() => self.skipWaiting()));
});

// Eski sürümlerin depolarını temizle
self.addEventListener("activate", olay => {
  olay.waitUntil(
    caches.keys().then(adlar => Promise.all(adlar.filter(ad => ad !== SURUM).map(ad => caches.delete(ad))))
      .then(() => self.clients.claim())
  );
});

// Önce internet, olmazsa depo: sayfanın kendisi ve sık güncellenen veri dosyaları için
async function onceInternet(istek) {
  const depo = await caches.open(SURUM);
  try {
    const cevap = await fetch(istek);
    if (cevap.ok) depo.put(istek, cevap.clone());
    return cevap;
  } catch (hata) {
    return (await depo.match(istek)) || (await depo.match(istek, { ignoreSearch: true })) ||
      (istek.mode === "navigate" ? depo.match("index.html") : Response.error());
  }
}

// Önce depo, arkada tazele: stil, görsel, yazı tipi gibi az değişen dosyalar için
async function onceDepo(istek) {
  const depo = await caches.open(SURUM);
  // Tam eşleşme: "app.js?v=4" ile "app.js?v=5" farklı dosya sayılır (yeni sürüm eskiyle karışmasın)
  const kayitli = await depo.match(istek);
  const taze = fetch(istek).then(cevap => {
    if (cevap.ok || cevap.type === "opaque") depo.put(istek, cevap.clone());
    return cevap;
  }).catch(async () => kayitli || (await depo.match(istek, { ignoreSearch: true })) || Response.error());
  return kayitli || taze;
}

self.addEventListener("fetch", olay => {
  const istek = olay.request;
  if (istek.method !== "GET") return;
  const url = new URL(istek.url);
  const kendi = url.origin === self.location.origin;
  const yaziTipi = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (!kendi && !yaziTipi) return; // dış linklere (Bakanlık, BM...) dokunma

  if (istek.mode === "navigate" || (kendi && url.pathname.includes("/veri/"))) {
    olay.respondWith(onceInternet(istek));
  } else {
    olay.respondWith(onceDepo(istek));
  }
});

// ---------- BİLDİRİMLER (Web Push) ----------
// Robot (robot/bildirim.py) şifreli bir mesaj gönderir; telefon onu buraya teslim eder.
// Burada mesajı açıp ekranda bildirim olarak gösteriyoruz.
self.addEventListener("push", olay => {
  let veri = {};
  try { veri = olay.data ? olay.data.json() : {}; } catch (e) { veri = { govde: olay.data ? olay.data.text() : "" }; }
  const baslik = veri.baslik || "TDP Rehberi";
  olay.waitUntil(self.registration.showNotification(baslik, {
    body: veri.govde || "",
    icon: "gorseller/ikon-192.png",
    badge: "gorseller/ikon-192.png",
    tag: veri.etiket || undefined,          // aynı etiketli eski bildirimin yerine geçer
    data: { url: veri.url || "./" }
  }));
});

// Bildirime dokununca: açık bir sekme varsa onu kullan, yoksa yeni pencere aç
self.addEventListener("notificationclick", olay => {
  olay.notification.close();
  const hedef = new URL(olay.notification.data && olay.notification.data.url || "./", self.location.href).href;
  olay.waitUntil((async () => {
    const pencereler = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const site = pencereler.find(p => p.url.startsWith(self.registration.scope));
    if (site && hedef.startsWith(self.registration.scope)) { await site.focus(); return site.navigate(hedef); }
    return self.clients.openWindow(hedef);
  })());
});
