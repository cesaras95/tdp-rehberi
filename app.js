// =============================================================
// app.js — Sitenin çalışma mantığı (JavaScript)
// Benzetme: Evin elektrik tesisatı. Butona basınca ışığın yanmasını,
// yani bir şeyin olmasını sağlar. İçerikleri veri/ klasöründen okur.
//
// İKİ DİL NASIL ÇALIŞIYOR?
// Benzetme: Bir müzedeki iki dilli tabelalar. Her tabelada hem Türkçe hem
// İngilizce yazı var; dil butonu hangi yazının görüneceğini seçer.
// Veri dosyalarında her metin { tr: "...", en: "..." } şeklindedir.
// =============================================================

// ---------- DİL AYARI ----------
// Seçilen dili tarayıcıya not ederiz ki site bir dahaki açılışta hatırlasın.
let dil = "tr";
try { dil = localStorage.getItem("tdp-dil") === "en" ? "en" : "tr"; } catch (e) { /* hatırlayamazsa Türkçe başlar */ }

// t(): Bir { tr, en } nesnesinden seçili dildeki metni verir
function t(metin) {
  if (metin && typeof metin === "object" && !Array.isArray(metin)) return metin[dil] ?? metin.tr;
  return metin;
}
// a(): Arayüz tabelalarından (veri/arayuz.js) bir metni verir
function a(anahtar) {
  return ARAYUZ[dil][anahtar] ?? ARAYUZ.tr[anahtar] ?? anahtar;
}

// ---------- KÜÇÜK YARDIMCILAR ----------

// Metindeki özel karakterleri güvenli hâle getirir (sayfayı bozmasın diye)
function guvenli(metin) {
  return String(metin)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Bir listeyi rastgele karıştırır (kart ve quiz sırası için)
function karistir(liste) {
  const kopya = [...liste];
  for (let i = kopya.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopya[i], kopya[j]] = [kopya[j], kopya[i]];
  }
  return kopya;
}

// "2026-10-23" → { gun: "23", ay: "Eki 2026" } (seçili dilde)
function tarihParcala(tarih) {
  const [yil, ay, gun] = tarih.split("-");
  return { gun: String(Number(gun)), ay: a("aylar")[Number(ay) - 1] + " " + yil };
}
// Liste öğesi için tarih yazısı (tarihMetin varsa onu kullanır, ör. "Aralık 2026")
function tarihYazisi(oge) {
  if (oge.tarihMetin) return t(oge.tarihMetin);
  const p = tarihParcala(oge.tarih);
  return p.gun + " " + p.ay;
}
// Tarih sekmesindeki "24 Temmuz 1923" gibi yazılarda ay adını İngilizceye çevirir
const AY_ADLARI = { "Ocak": "January", "Şubat": "February", "Mart": "March", "Nisan": "April", "Mayıs": "May", "Haziran": "June", "Temmuz": "July", "Ağustos": "August", "Eylül": "September", "Ekim": "October", "Kasım": "November", "Aralık": "December" };
function yilYaz(metin) {
  if (dil === "tr") return metin;
  return metin.replace(/Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık/g, ay => AY_ADLARI[ay]);
}
const yeniden = (liste) => [...liste].sort((x, y) => y.tarih.localeCompare(x.tarih));

// Politika id'sinden başlığı bulur (duyurulardaki "konu" alanı için)
function konuAdi(id) {
  const p = POLITIKALAR.find(x => x.id === id);
  return p ? t(p.baslik) : "";
}

// ---------- SABİT TABELALARI ÇEVİR ----------
// HTML'de data-t="anahtar" yazan her yerin metnini seçili dile göre doldurur.
function tabelalariYaz() {
  document.documentElement.lang = dil;
  document.title = a("sayfaBasligi");
  document.querySelectorAll("[data-t]").forEach(el => { el.textContent = a(el.dataset.t); });
  document.querySelectorAll("[data-t-html]").forEach(el => { el.innerHTML = a(el.dataset.tHtml); });
  document.querySelectorAll("[data-ph]").forEach(el => { el.placeholder = a(el.dataset.ph); });
  // Görsellerin açıklama metinleri (alt): görme engelli kullanıcılar ve arama motorları için
  document.querySelectorAll("[data-alt]").forEach(el => { el.alt = a(el.dataset.alt); });
  const dd = document.getElementById("dil-dugme");
  dd.textContent = a("dilButon");
  dd.setAttribute("aria-label", a("dilButonAciklama"));
  dd.title = a("dilButonAciklama");
  temaEtiketGuncelle();
}

// ---------- TEMA DEĞİŞTİRİCİ (Ay-Yıldız · Lacivert · Siyah) ----------
const TEMALAR = ["ayyildiz", "lacivert", "siyah"];
const TEMA_RENK = { ayyildiz: "#0a1930", lacivert: "#081224", siyah: "#07080b" };
let aktifTema = document.documentElement.dataset.tema || "ayyildiz";
if (!TEMALAR.includes(aktifTema)) aktifTema = "ayyildiz";

function temaEtiketGuncelle() {
  const dugme = document.getElementById("tema-dugme");
  const adEl = document.getElementById("tema-ad");
  if (!dugme || !adEl) return;
  adEl.textContent = a("tema_" + aktifTema);
  dugme.setAttribute("aria-label", a("temaAciklama"));
  dugme.title = a("temaAciklama");
}
function temaUygula(yeniTema, kaydet) {
  if (!TEMALAR.includes(yeniTema)) yeniTema = "ayyildiz";
  aktifTema = yeniTema;
  document.documentElement.dataset.tema = aktifTema;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", TEMA_RENK[aktifTema]);
  if (kaydet) {
    try { localStorage.setItem("tdp-tema", aktifTema); } catch (e) { /* yoksay */ }
  }
  temaEtiketGuncelle();
}
const temaDugmeEl = document.getElementById("tema-dugme");
if (temaDugmeEl) {
  temaDugmeEl.onclick = () => {
    const sonraki = TEMALAR[(TEMALAR.indexOf(aktifTema) + 1) % TEMALAR.length];
    temaUygula(sonraki, true);
  };
}

// ---------- OKUMA İLERLEME ÇUBUĞU ----------
function okumaCubuguGuncelle() {
  const cubuk = document.getElementById("okuma-cubugu");
  if (!cubuk) return;
  const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const oran = max > 40 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  cubuk.style.transform = `scaleX(${oran.toFixed(4)})`;
}
window.addEventListener("scroll", okumaCubuguGuncelle, { passive: true });
window.addEventListener("resize", okumaCubuguGuncelle, { passive: true });

// ---------- SEKMELER (sayfalar arası geçiş) ----------
// Adres çubuğundaki # işaretinden sonrasına bakarak hangi sekmenin açılacağına karar verir.
function sekmeGoster() {
  const ad = location.hash.replace("#", "") || "ana";
  document.querySelectorAll(".sekme").forEach(s => { s.hidden = s.id !== ad; });
  document.querySelectorAll(".menu a").forEach(link => {
    link.classList.toggle("aktif", link.dataset.sekme === ad);
  });
  // Aktif menü öğesi telefonda görünür olsun
  const aktif = document.querySelector(".menu a.aktif");
  if (aktif) aktif.scrollIntoView({ block: "nearest", inline: "center" });
  if (ad === "sozluk") sozlukYukle();
  window.scrollTo({ top: 0, behavior: "instant" });
  requestAnimationFrame(okumaCubuguGuncelle);
  // Aramadan gelindiyse: sekme açıldıktan sonra ilgili öğeye git
  if (bekleyenIs) { const is = bekleyenIs; bekleyenIs = null; is(); }
}
window.addEventListener("hashchange", sekmeGoster);

// ---------- ANA SAYFA ----------
function anaSayfa() {
  const olaySayisi = TARIH.reduce((top, d) => top + d.olaylar.length, 0);
  document.getElementById("ana-ozet").innerHTML = `
    <a href="#tarih"><b>${TARIH.length}</b><span>${a("ozetDonem")}, ${olaySayisi} ${a("ozetOlay")}</span></a>
    <a href="#politikalar"><b>${POLITIKALAR.length}</b><span>${a("ozetPolitika")}</span></a>
    <a href="#dunya"><b>${DUNYA.length}</b><span>${a("ozetDunya")}</span></a>
    <a href="#quiz"><b>${QUIZ.length}</b><span>${a("ozetQuiz")}</span></a>
    <a href="#kartlar"><b>${KARTLAR.length}</b><span>${a("ozetKart")}</span></a>
    <a href="#mulakat"><b>${MULAKAT.length}</b><span>${a("ozetMulakat")}</span></a>
    <a href="#arsiv"><b>${ARSIV.length}</b><span>${a("ozetArsiv")}</span></a>
    <a href="#temeller"><b>${TEMELLER.length}</b><span>${a("ozetTemel")}</span></a>
  `;
  const mini = d => `<div class="mini"><small>${tarihYazisi(d)}</small><br><strong>${guvenli(t(d.baslik))}</strong></div>`;
  document.getElementById("ana-son").innerHTML = yeniden(DUYURULAR).slice(0, 3).map(mini).join("");
  document.getElementById("ana-dunya").innerHTML = yeniden(DUNYA).slice(0, 3).map(mini).join("");
  gununKavramiCiz();
}

// ---------- GÜNÜN DİPLOMATİK KAVRAMI (Hero etkileşimli kartı) ----------
let gunKavramIdx = null;
let gunKavramAcik = false;
function gunKavramBaslangicIdx() {
  const simdi = new Date();
  const tohum = simdi.getFullYear() * 10000 + (simdi.getMonth() + 1) * 100 + simdi.getDate();
  return KARTLAR.length ? (tohum % KARTLAR.length) : 0;
}
function gununKavramiCiz() {
  const kap = document.getElementById("gunun-kavrami");
  if (!kap || typeof KARTLAR === "undefined" || !KARTLAR.length) return;
  if (gunKavramIdx === null || gunKavramIdx >= KARTLAR.length) gunKavramIdx = gunKavramBaslangicIdx();
  const k = KARTLAR[gunKavramIdx];
  const karsiDil = dil === "tr" ? "en" : "tr";
  kap.innerHTML = `
    <div class="gun-kavram-ust">
      <span class="gun-kavram-etiket">✦ ${a("gunKavramBaslik")}</span>
      <button type="button" class="gun-kavram-yenile" id="gun-kavram-yenile" aria-label="${guvenli(a("gunKavramYenile"))}" title="${guvenli(a("gunKavramYenile"))}">↻</button>
    </div>
    <div class="gun-kavram-satir">
      <strong class="gun-kavram-terim">${guvenli(t(k.on))}</strong>
      <button type="button" class="gun-kavram-ac" id="gun-kavram-ac" aria-expanded="${gunKavramAcik}">${gunKavramAcik ? a("gunKavramKapat") : a("gunKavramAc")}</button>
    </div>
    <div class="gun-kavram-tanim" ${gunKavramAcik ? "" : "hidden"}>
      <p>${guvenli(t(k.arka))}</p>
      <div class="gun-kavram-alt">
        <span class="gun-kavram-karsi">${a("karsiligi")}: <em>${guvenli(k.on[karsiDil])}</em></span>
        <a href="#kartlar">${a("gunKavramTum")}</a>
      </div>
    </div>`;
  const acBtn = document.getElementById("gun-kavram-ac");
  if (acBtn) acBtn.onclick = () => { gunKavramAcik = !gunKavramAcik; gununKavramiCiz(); };
  const yenileBtn = document.getElementById("gun-kavram-yenile");
  if (yenileBtn) yenileBtn.onclick = () => {
    if (KARTLAR.length > 1) {
      let yeni = gunKavramIdx;
      while (yeni === gunKavramIdx) yeni = Math.floor(Math.random() * KARTLAR.length);
      gunKavramIdx = yeni;
    }
    gunKavramAcik = true;
    gununKavramiCiz();
  };
}

// ---------- TARİH ----------
function tarihCiz() {
  document.getElementById("tarih-liste").innerHTML = TARIH.map(d => `
    <article class="donem">
      <details class="kutu">
        <summary data-goster="${guvenli(a("olaylariGoster"))}" data-gizle="${guvenli(a("gizle"))}">
          <span class="donem-yil">${guvenli(d.donem)}</span>${d.etiket ? `<span class="donem-etiket" title="${guvenli(a("etiketAcik"))}">${guvenli(t(d.etiket))}</span>` : ""}
          <h3>${guvenli(t(d.baslik))}</h3>
          <p>${guvenli(t(d.ozet))}</p>
        </summary>
        <div class="olaylar">
          ${d.gorsel ? `
            <figure class="cerceve donem-gorsel">
              <img src="${guvenli(d.gorsel.src)}" alt="${guvenli(t(d.gorsel.alt))}" loading="lazy">
              <figcaption>${guvenli(t(d.gorsel.aciklama))}</figcaption>
            </figure>` : ""}
          ${d.olaylar.map(o => `
            <div class="olay">
              <div class="olay-yil">${guvenli(yilYaz(o.yil))}</div>
              <div><p><strong>${guvenli(t(o.olay))}</strong></p><p class="onem">${guvenli(t(o.onem))}${o.s ? ` <span class="sayfa">(${a("sayfaKisa")} ${guvenli(o.s)})</span>` : ""}</p>${o.bakis ? `<details class="iki-bakis"><summary>${a("ikiBakis")}</summary><div class="bakis-izgara"><div class="bakis resmi-bakis"><h5>${a("bakisResmi")}</h5><p>${guvenli(t(o.bakis.resmi))}</p></div><div class="bakis karsi-bakis"><h5>${a("bakisKarsi")}</h5><p>${guvenli(t(o.bakis.karsi))}</p></div></div>${o.bakis.cevap ? `<p class="bakis-cevap"><b>${a("bakisCevap")}</b> ${guvenli(t(o.bakis.cevap))}</p>` : ""}</details>` : ""}</div>
            </div>`).join("")}
          ${d.deger ? `<div class="donem-deger"><h4>${a("donemDeger")}</h4><p>${guvenli(t(d.deger))}</p></div>` : ""}
          <div class="kavramlar">${kavramCiz(d.kavramlar)}</div>
          ${d.kaynak ? `<p class="donem-kaynak">${a("donemKaynak")}: ${guvenli(dil === "en" ? d.kaynak.replace(/TDP Cilt (I+), s\./g, "Türk Dış Politikası vol. $1, pp.").replace(" olayları)", " events)") : d.kaynak.replace(/TDP Cilt /g, "Türk Dış Politikası Cilt "))}</p>` : ""}
        </div>
      </details>
    </article>
  `).join("");
}

// Kavram etiketleri: seçili dildeki terim + diğer dildeki karşılığı
function kavramCiz(liste) {
  const diger = dil === "tr" ? "en" : "tr";
  return liste.map(k => `<span>${guvenli(k[dil])} <i>· ${guvenli(k[diger])}</i></span>`).join("");
}

// ---------- POLİTİKALAR ----------
// Liste görünümü (kartlar) + bir karta tıklanınca açılan ayrıntılı "dosya" görünümü.
// Benzetme: Arşiv dolabındaki klasör sırtları ve açılan klasörün kendisi.
let politikaFiltre = "hepsi";
let acikDosya = null; // açık politika dosyasının id'si

function politikaCiz() {
  const liste = politikaFiltre === "hepsi" ? POLITIKALAR : POLITIKALAR.filter(p => p.oncelik === politikaFiltre);
  const listeEl = document.getElementById("politika-liste");
  const dosyaEl = document.getElementById("politika-dosya");
  const filtreEl = document.getElementById("politika-filtre");

  if (acikDosya) {
    const p = POLITIKALAR.find(x => x.id === acikDosya);
    listeEl.hidden = true; filtreEl.hidden = true; dosyaEl.hidden = false;
    document.getElementById("harita-kutu").hidden = true;
    dosyaEl.innerHTML = dosyaCiz(p);
    return;
  }
  listeEl.hidden = false; filtreEl.hidden = false; dosyaEl.hidden = true;
  document.getElementById("harita-kutu").hidden = typeof HARITA === "undefined";
  listeEl.innerHTML = liste.map(p => `
    <article class="kutu pol-kart" id="pol-${p.id}">
      <div class="pol-ust">
        <span class="pol-bolge">${guvenli(t(p.bolge))}</span>
        <span class="etiket ${p.oncelik}">${a("oncelik_" + p.oncelik)}</span>
      </div>
      <h3>${guvenli(t(p.baslik))}</h3>
      <div class="pol-blok resmi"><span class="etiket resmi">${a("resmiTutum")}</span><p>${guvenli(t(p.resmi))}</p></div>
      <p class="pol-sayi">${p.olgular.length} ${a("polOlgular").toLowerCase()} · ${p.belgeler.length} ${a("polBelgeler").toLowerCase()}</p>
      <button class="dugme" data-dosya="${p.id}">${a("polDosyaAc")}</button>
    </article>
  `).join("");
}

function dosyaCiz(p) {
  return `
    <button class="dugme metin geri" data-geri>${a("polGeri")}</button>
    <article class="dosya">
      <header class="dosya-ust">
        <span class="pol-bolge">${guvenli(t(p.bolge))}</span>
        <span class="etiket ${p.oncelik}">${a("oncelik_" + p.oncelik)}</span>
        <h2>${guvenli(t(p.baslik))}</h2>
      </header>
      <div class="dosya-izgara">
        <div>
          <div class="pol-blok resmi"><span class="etiket resmi">${a("resmiTutum")}</span><p>${guvenli(t(p.resmi))}</p></div>
          <div class="pol-blok analiz"><span class="etiket analiz">${a("analiz")}</span><p>${guvenli(t(p.analiz))}</p></div>
          <div class="pol-blok karsi"><span class="etiket haber">${a("polKarsiTez")}</span><p>${guvenli(t(p.karsiTez))}</p></div>
          <h3 class="ara-baslik">${a("polOlgular")}</h3>
          <ol class="olgu-liste">${p.olgular.map(o => `<li>${guvenli(t(o))}</li>`).join("")}</ol>
        </div>
        <aside>
          <div class="kutu ipucu-kutu"><h3>${a("polIpucu")}</h3><p>${guvenli(t(p.sinavIpucu))}</p></div>
          <div class="kutu"><h3>${a("polBelgeler")}</h3>
            <ul class="belge-liste">${p.belgeler.map(b => `<li><a href="${guvenli(b.url)}" target="_blank" rel="noopener">${guvenli(t(b.ad))} ↗</a></li>`).join("")}</ul>
          </div>
          <div class="kutu"><h3>${a("polKavram")}</h3><div class="kavramlar">${kavramCiz(p.kavramlar)}</div></div>
          <div class="kutu"><h3>${a("polSoru")}</h3><p class="pol-soru">${guvenli(t(p.soru))}</p>
            <a class="kaynak" href="#yazili" data-yaz="${p.id}">${a("polYaz")}</a></div>
        </aside>
      </div>
    </article>`;
}

function dosyaAc(id) {
  acikDosya = id;
  if (location.hash !== "#politikalar") location.hash = "politikalar";
  politikaCiz();
  window.scrollTo({ top: 0, behavior: "instant" });
}

document.getElementById("politikalar").addEventListener("click", e => {
  const ac = e.target.closest("[data-dosya]");
  if (ac) { dosyaAc(ac.dataset.dosya); return; }
  if (e.target.closest("[data-geri]")) { acikDosya = null; politikaCiz(); window.scrollTo({ top: 0, behavior: "instant" }); return; }
  const yaz = e.target.closest("[data-yaz]");
  if (yaz) { e.preventDefault(); geminiDurdur("yazi"); geminiOturum.yazi.hata = ""; yazili.mod = "kompozisyon"; const i = KOMPOZISYON.findIndex(k => k.konu === yaz.dataset.yaz); if (i >= 0) yazili.komp = i; yazili.ozel = null; location.hash = "yazili"; yaziliCiz(); }
});

document.getElementById("politika-filtre").addEventListener("click", e => {
  const btn = e.target.closest("button");
  if (!btn) return;
  document.querySelectorAll("#politika-filtre .cip").forEach(c => c.classList.remove("aktif"));
  btn.classList.add("aktif");
  politikaFiltre = btn.dataset.oncelik;
  politikaCiz();
});

// ---------- TÜRKİYE GÜNDEMİ ----------
function haberKarti(d, ekBlok, kimlik) {
  const p = tarihParcala(d.tarih);
  return `
    <article class="kutu duyuru" id="${kimlik}">
      <div class="duyuru-tarih"><b>${p.gun}</b><span>${p.ay}</span></div>
      <div>
        ${ekBlok.ust}
        <h3>${guvenli(t(d.baslik))}</h3>
        <p>${guvenli(t(d.ozet))}</p>
        ${ekBlok.not}
        <a class="kaynak" href="${guvenli(d.kaynak)}" target="_blank" rel="noopener">${a("kaynakAc")}</a>
      </div>
    </article>`;
}

function takvimSatiri(y) {
  const not = y.not ? ` <span class="pol-bolge">${guvenli(t(y.not))}</span>` : "";
  return `<li><strong>${tarihYazisi(y)}:</strong> ${guvenli(t(y.baslik))}.${not} <a class="kaynak" href="${guvenli(y.kaynak)}" target="_blank" rel="noopener">${a("kaynak")}</a></li>`;
}

function guncelCiz() {
  document.getElementById("guncel-giris").innerHTML = a("guncelGiris").replace("{tarih}", guvenli(t(SON_GUNCELLEME)));
  document.getElementById("yaklasan-liste").innerHTML = YAKLASAN.map(takvimSatiri).join("");
  document.getElementById("duyuru-liste").innerHTML = yeniden(DUYURULAR).map(d => {
    const turEtiket = d.tur === "resmi"
      ? `<span class="etiket resmi">${a("resmiAciklama")}</span>`
      : `<span class="etiket haber">${a("basinAnaliz")}</span>`;
    return haberKarti(d, {
      ust: `${turEtiket} <span class="pol-bolge">· <a href="#politikalar" data-pol="${d.konu}">${guvenli(konuAdi(d.konu))}</a></span>`,
      not: `<p class="sinav-notu"><b>${a("sinavNotu")}</b> ${guvenli(t(d.sinavNotu))}</p>`
    }, "duyuru-" + DUYURULAR.indexOf(d));
  }).join("");
}

// Duyurudaki konu linkine tıklanınca ilgili politika dosyasını aç
document.getElementById("duyuru-liste").addEventListener("click", e => {
  const link = e.target.closest("[data-pol]");
  if (!link) return;
  e.preventDefault();
  dosyaAc(link.dataset.pol);
});

// ---------- DÜNYA GÜNDEMİ ----------
let dunyaBolge = "hepsi";
function dunyaCiz() {
  document.getElementById("dunya-giris").innerHTML = a("dunyaGiris").replace("{tarih}", guvenli(t(DUNYA_GUNCELLEME)));
  document.getElementById("dunya-takvim").innerHTML = [...DUNYA_TAKVIM]
    .sort((x, y) => x.tarih.localeCompare(y.tarih)).map(takvimSatiri).join("");

  // Bölge filtreleri: listedeki bölgelerden otomatik üretilir
  const bolgeler = [...new Map(DUNYA.map(d => [d.bolge.tr, d.bolge])).values()];
  document.getElementById("dunya-filtre").innerHTML =
    `<button class="cip ${dunyaBolge === "hepsi" ? "aktif" : ""}" data-bolge="hepsi">${a("bolgeHepsi")}</button>` +
    bolgeler.map(b => `<button class="cip ${dunyaBolge === b.tr ? "aktif" : ""}" data-bolge="${guvenli(b.tr)}">${guvenli(t(b))}</button>`).join("");

  const liste = dunyaBolge === "hepsi" ? DUNYA : DUNYA.filter(d => d.bolge.tr === dunyaBolge);
  document.getElementById("dunya-liste").innerHTML = yeniden(liste).map(d => haberKarti(d, {
    ust: `<span class="etiket haber">${guvenli(t(d.bolge))}</span>`,
    not: `<p class="baglanti"><b>${a("turkiyeBaglantisi")}</b> ${guvenli(t(d.baglanti))}</p>`
  }, "dunya-" + DUNYA.indexOf(d))).join("");
}

document.getElementById("dunya-filtre").addEventListener("click", e => {
  const btn = e.target.closest("button");
  if (!btn) return;
  dunyaBolge = btn.dataset.bolge;
  dunyaCiz();
});

// ---------- OTOMATİK BAŞLIKLAR (robotun her gün doldurduğu kutu) ----------
// veri/otomatik.js dosyası GitHub'daki robot tarafından her sabah yeniden yazılır.
// Bilgisayarında açtığında boştur; o zaman kutu hiç görünmez.
function otomatikCiz(kategori, kutuId) {
  const kutu = document.getElementById(kutuId);
  const veri = (typeof OTOMATIK !== "undefined") ? OTOMATIK : null;
  const kaynaklar = veri ? veri.kaynaklar.filter(k => k.kategori === kategori && k.haberler.length) : [];
  if (!kaynaklar.length) { kutu.hidden = true; return; }

  const zaman = new Date(veri.guncelleme.replace("Z", ":00Z"));
  const zamanYazi = isNaN(zaman) ? veri.guncelleme : zaman.toLocaleString(dil === "tr" ? "tr-TR" : "en-GB",
    { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Istanbul" });

  const kaynakCiz = k => `
    <div class="oto-kaynak">
      <h3>${guvenli(t(k.ad))} <a class="kaynak" href="${guvenli(k.site)}" target="_blank" rel="noopener">${a("otoKaynakSite")}</a></h3>
      <ul>${k.haberler.map(h => `
        <li><small>${h.tarih ? tarihYazisi(h) : ""}</small>
        <a href="${guvenli(h.link)}" target="_blank" rel="noopener">${guvenli(h.baslik)}</a></li>`).join("")}
      </ul>
    </div>`;

  // Önce seçili dildeki kaynaklar; diğer dildekiler açılır bir bölümde
  const ayniDil = kaynaklar.filter(k => k.dil === dil);
  const digerDil = kaynaklar.filter(k => k.dil !== dil);
  const ana = ayniDil.length ? ayniDil : digerDil;
  const ek = ayniDil.length ? digerDil : [];

  kutu.innerHTML = `
    <div class="oto-ust"><h2>${a("otoBaslik")}</h2><span class="etiket analiz">${a("otoEtiket")}</span></div>
    <p class="pol-bolge">${a("otoAciklama").replace("{zaman}", guvenli(zamanYazi))}</p>
    <div class="oto-izgara">${ana.map(kaynakCiz).join("")}</div>
    ${ek.length ? `<details class="oto-diger"><summary>${a("otoDigerDil")}</summary><div class="oto-izgara">${ek.map(kaynakCiz).join("")}</div></details>` : ""}`;
  kutu.hidden = false;
}

// ---------- QUIZ ----------
// "Durum" (state): quiz'in o anki hâlini tutan kutu. Hangi sorudayız, kaç doğru var...
const quiz = { sorular: [], sira: 0, dogru: 0, cevaplandi: false, konu: "hepsi" };

function quizFiltreCiz() {
  const konular = ["hepsi", ...new Set(QUIZ.map(q => q.konu))];
  const defter = yanlisListesi();
  const zamani = defter.filter(q => ilerleme.yanlis[soruId(q)].s <= Date.now()).length;
  document.getElementById("quiz-filtre").innerHTML = konular.map(k =>
    `<button class="cip ${k === quiz.konu ? "aktif" : ""}" data-konu="${k}">${k === "hepsi" ? a("filtreHepsi") : guvenli(t(KONULAR[k]))}</button>`
  ).join("") + `<button class="cip yanlis-cip ${quiz.konu === "yanlis" ? "aktif" : ""}" data-konu="yanlis" title="${guvenli(a("yanlisAcik"))}">${a("yanlisDefter")} <small>${defter.length}</small>${zamani ? `<span class="rozet" aria-label="${guvenli(a("yanlisZamani"))}">${zamani}</span>` : ""}</button>`;
}

function quizBaslat(konu) {
  quiz.konu = konu;
  // "yanlis": Yanlışlarım defteri. Tekrar zamanı en eski olan soru en önce gelir.
  const havuz = konu === "hepsi" ? QUIZ : konu === "yanlis" ? yanlisListesi() : QUIZ.filter(q => q.konu === konu);
  // Soruları ve her sorunun şıklarını karıştır. Böylece doğru cevap hep aynı harfte durmaz
  // (şıkkın yerini ezberlemek yerine bilgiyi hatırlarsın). Veri dosyasına dokunmuyoruz: "dizilis"
  // sadece bu turdaki sırayı tutar; örn. [2,0,3,1] = ekrandaki ilk şık, verideki 3. şıktır.
  quiz.sorular = (konu === "yanlis" ? havuz : karistir(havuz)).slice(0, 10).map(q => ({ ...q, dizilis: karistir(q.secenekler.tr.map((_, i) => i)) }));
  quiz.sira = 0;
  quiz.dogru = 0;
  quizFiltreCiz();
  soruCiz();
}

function soruCiz() {
  const alan = document.getElementById("quiz-alan");
  const toplam = quiz.sorular.length;

  // Yanlışlarım defteri boşsa
  if (!toplam) {
    alan.innerHTML = `<div class="sonuc"><p>${a("yanlisBos")}</p><button class="dugme" id="quiz-tekrar">${a("yeniTur")}</button></div>`;
    document.getElementById("quiz-tekrar").onclick = () => quizBaslat("hepsi");
    return;
  }

  // Sorular bittiyse sonucu göster
  if (quiz.sira >= toplam) {
    const yuzde = Math.round((quiz.dogru / toplam) * 100);
    const yorum = yuzde >= 80 ? a("sonucIyi") : yuzde >= 50 ? a("sonucOrta") : a("sonucZayif");
    alan.innerHTML = `
      <div class="sonuc">
        <b>${quiz.dogru} / ${toplam}</b>
        <p>${yorum}</p>
        <button class="dugme" id="quiz-tekrar">${a("yeniTur")}</button>
      </div>`;
    document.getElementById("quiz-tekrar").onclick = () => quizBaslat(quiz.konu);
    return;
  }

  let q = quiz.sorular[quiz.sira];
  // Aramadan gelen soru gibi dizilişi olmayanlara burada diziliş ver
  if (!q.dizilis) q = quiz.sorular[quiz.sira] = { ...q, dizilis: karistir(q.secenekler.tr.map((_, i) => i)) };
  quiz.cevaplandi = false;
  alan.innerHTML = `
    <div class="quiz-ilerleme"><div style="width:${(quiz.sira / toplam) * 100}%"></div></div>
    <div class="quiz-bilgi"><span>${a("soru")} ${quiz.sira + 1} / ${toplam} · ${guvenli(t(KONULAR[q.konu]))}</span><span>${a("dogruSayisi")}: ${quiz.dogru}</span></div>
    <p class="quiz-soru">${guvenli(t(q.soru))}</p>
    <div id="secenekler">
      ${q.dizilis.map((asil, i) => `<button class="secenek" data-i="${asil}"><b>${"ABCD"[i]}</b>${guvenli(q.secenekler[dil][asil])}</button>`).join("")}
    </div>
    <div id="quiz-geri-bildirim"></div>`;
}

document.getElementById("quiz-alan").addEventListener("click", e => {
  const btn = e.target.closest(".secenek");
  if (!btn || quiz.cevaplandi) return;
  quiz.cevaplandi = true;
  const q = quiz.sorular[quiz.sira];
  const secilen = Number(btn.dataset.i);
  const butonlar = document.querySelectorAll(".secenek");
  butonlar.forEach(b => b.disabled = true);
  butonlar[q.dizilis.indexOf(q.dogru)].classList.add("dogru");
  if (secilen === q.dogru) { quiz.dogru++; } else { btn.classList.add("yanlis"); }
  const defterNotu = yanlisKaydet(q, secilen === q.dogru);
  ilerlemeQuizKaydet(q.konu, secilen === q.dogru);
  quizFiltreCiz();
  const son = quiz.sira + 1 >= quiz.sorular.length;
  document.getElementById("quiz-geri-bildirim").innerHTML = `
    <p class="aciklama"><strong>${secilen === q.dogru ? a("dogru") : a("yanlis")}</strong> ${guvenli(t(q.aciklama))}</p>
    ${defterNotu ? `<p class="defter-notu">${defterNotu}</p>` : ""}
    <button class="dugme" id="quiz-sonraki">${son ? a("sonucuGor") : a("sonrakiSoru")}</button>`;
  document.getElementById("quiz-sonraki").onclick = () => { quiz.sira++; soruCiz(); };
});

document.getElementById("quiz-filtre").addEventListener("click", e => {
  const btn = e.target.closest("button");
  if (btn) quizBaslat(btn.dataset.konu);
});

// ---------- BİLGİ KARTLARI ----------
// "Bildim" denen kartlar tarayıcıya kaydedilir; "Sadece bilmediklerim" ile tekrar edilir.
const kartDurum = { liste: [...KARTLAR], sira: 0, sadece: false };
const kartId = k => k.on.tr;

function kartListesi() {
  return kartDurum.sadece ? kartDurum.liste.filter(k => !ilerleme.kartlar.includes(kartId(k))) : kartDurum.liste;
}

function kartCiz() {
  const liste = kartListesi();
  const diger = dil === "tr" ? "en" : "tr";
  const kartEl = document.getElementById("kart");
  kartEl.classList.remove("cevrildi");
  if (!liste.length) {
    document.getElementById("kart-on").textContent = a("kartHepsiBilindi");
    document.getElementById("kart-arka").textContent = "";
    document.getElementById("kart-sayac").textContent = "0 / 0";
    ["kart-geri", "kart-ileri", "kart-bildim", "kart-tekrar"].forEach(id => document.getElementById(id).disabled = true);
    return;
  }
  if (kartDurum.sira >= liste.length) kartDurum.sira = liste.length - 1;
  const k = liste[kartDurum.sira];
  const bilindi = ilerleme.kartlar.includes(kartId(k));
  document.getElementById("kart-on").textContent = k.on[dil] + (bilindi ? " ✓" : "");
  document.getElementById("kart-arka").innerHTML =
    `<span>${guvenli(k.arka[dil])}<br><br><small><b>${a("karsiligi")}:</b> ${guvenli(k.on[diger])}</small></span>`;
  document.getElementById("kart-sayac").textContent = `${kartDurum.sira + 1} / ${liste.length}`;
  document.getElementById("kart-geri").disabled = kartDurum.sira === 0;
  document.getElementById("kart-ileri").disabled = kartDurum.sira === liste.length - 1;
  document.getElementById("kart-bildim").disabled = false;
  document.getElementById("kart-tekrar").disabled = false;
}

function kartIsaretle(bildi) {
  const liste = kartListesi();
  const k = liste[kartDurum.sira];
  if (!k) return;
  const id = kartId(k);
  ilerleme.kartlar = ilerleme.kartlar.filter(x => x !== id);
  if (bildi) ilerleme.kartlar.push(id);
  ilerlemeKaydet();
  // Sadece bilmediklerim açıkken "bildim" kartı listeden düşer; sıra aynı kalır
  if (!(kartDurum.sadece && bildi) && kartDurum.sira < kartListesi().length - 1) kartDurum.sira++;
  kartCiz();
  ilerlemeCiz();
}

document.getElementById("kart").onclick = () => document.getElementById("kart").classList.toggle("cevrildi");
document.getElementById("kart-geri").onclick = () => { if (kartDurum.sira > 0) { kartDurum.sira--; kartCiz(); } };
document.getElementById("kart-ileri").onclick = () => { if (kartDurum.sira < kartListesi().length - 1) { kartDurum.sira++; kartCiz(); } };
document.getElementById("kart-karistir").onclick = () => { kartDurum.liste = karistir(KARTLAR); kartDurum.sira = 0; kartCiz(); };
document.getElementById("kart-bildim").onclick = () => kartIsaretle(true);
document.getElementById("kart-tekrar").onclick = () => kartIsaretle(false);
document.getElementById("kart-sadece").onchange = e => { kartDurum.sadece = e.target.checked; kartDurum.sira = 0; kartCiz(); };

// ---------- MÜLAKAT ANTRENMANI ----------
// Benzetme: Sürüş kursu. Önce kuralları ve el frenini öğrenirsin (Hazırlık), sonra boş
// bir otoparkta tek tek manevra yaparsın (Tek soru), en sonunda trafiğe çıkarsın (Jüri).
// Kayıtlar (ses/görüntü) sadece bu cihazda kalır; hiçbir yere gönderilmez.
const mulakat = {
  mod: "hazirlik",          // hazirlik | tek | juri | gelisim
  tur: "hepsi",
  soru: null,               // tek soru modundaki soru
  asama: "hazir",           // hazir | dusunme | cevap | degerlendir
  kalan: 0, zamanlayici: null, cevapSuresi: 90, dusunme: 15,
  ingilizce: false, kayitTuru: "yok", sesTanima: false, iskeletGoster: true,
  medya: null, kaydedici: null, parcalar: [], kayitUrl: null, kayitVideo: false,
  tanima: null, metin: "", cevapBas: 0, cevapSn: 0,
  modelAcik: false, ipucuAcik: false, puanlar: {},
  geminiSonuc: "",
  juri: null                // { seviye, liste: [...], sira, bitti }
};
// Telefon ya da tablet mi? (iPad masaüstü gibi görünse de dokunmatik + Mac olarak tanınır)
const TELEFON = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const DESTEK = {
  kayit: !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder),
  tanima: !!(window.SpeechRecognition || window.webkitSpeechRecognition)
};

// ----- Profilim (kişiselleştirilmiş sorular için, sadece bu tarayıcıda) -----
let mulakatProfil = { ulke: "", deneyim: "", dil: "" };
try { mulakatProfil = Object.assign(mulakatProfil, JSON.parse(localStorage.getItem("tdp-mulakat-profil") || "{}")); } catch (e) { /* boş başla */ }
function profilKaydet() { try { localStorage.setItem("tdp-mulakat-profil", JSON.stringify(mulakatProfil)); } catch (e) { /* yoksay */ } }

// Soru metni: İngilizce seçiliyse İngilizce, profil doluysa kişiselleştirilmiş hâli
function soruMetni(s, ekSoru) {
  const d = mulakat.ingilizce ? "en" : dil;
  if (ekSoru) return ekSoru[d] || ekSoru.tr;
  if (s.profil) {
    const sablon = s.profil[d];
    const gerekli = (sablon.match(/\{(\w+)\}/g) || []).map(x => x.slice(1, -1));
    if (gerekli.length && gerekli.every(k => mulakatProfil[k] && mulakatProfil[k].trim()))
      return sablon.replace(/\{(\w+)\}/g, (_, k) => mulakatProfil[k].trim());
  }
  return s.soru[d];
}

// ----- Kontrol listesi (işaretler bu tarayıcıda saklanır) -----
let mulakatListe = [];
try { mulakatListe = JSON.parse(localStorage.getItem("tdp-mulakat-liste") || "[]"); } catch (e) { mulakatListe = []; }

// ----- Gelişim kayıtları (ilerleme nesnesinin içinde) -----
function mulakatGecmis() { if (!Array.isArray(ilerleme.mulakat)) ilerleme.mulakat = []; return ilerleme.mulakat; }

const ikiHane = n => String(n).padStart(2, "0");
const sureMetin = sn => `${sn < 0 ? "+" : ""}${Math.floor(Math.abs(sn) / 60)}:${ikiHane(Math.abs(sn) % 60)}`;

// ---------- ÇİZİM ----------
function mulakatCiz() {
  document.querySelectorAll("#mulakat-mod .cip").forEach(c => c.classList.toggle("aktif", c.dataset.mMod === mulakat.mod));
  const alan = document.getElementById("mulakat-alan");
  if (mulakat.mod === "hazirlik") alan.innerHTML = hazirlikCiz();
  else if (mulakat.mod === "tek") alan.innerHTML = ayarlarCiz() + tekSoruCiz();
  else if (mulakat.mod === "juri") alan.innerHTML = ayarlarCiz(true) + juriCiz();
  else alan.innerHTML = gelisimCiz();
  if (mulakat.uyari) alan.insertAdjacentHTML("afterbegin", `<p class="cevrimdisi">${guvenli(mulakat.uyari)}</p>`);
  medyaOnizlemeBagla();
  kayitOynaticiHazirla();
}

function hazirlikCiz() {
  const iskeletler = Object.values(MULAKAT_ISKELET).map(i => `
    <div class="kutu iskelet-kart"><h3>${guvenli(t(i.ad))}</h3>
      <ol>${i.adimlar.map(x => `<li>${guvenli(t(x))}</li>`).join("")}</ol>
      <p class="acilis"><b>${a("mAcilis")}:</b> ${guvenli(t(i.acilis))}</p></div>`).join("");
  const kurtarici = MULAKAT_KURTARICI.map(k => `
    <div class="kurtarici"><h3>${guvenli(t(k.durum))}</h3>
      <ul>${k.cumleler.map(c => `<li><span>${guvenli(c.tr)}</span><i>${guvenli(c.en)}</i></li>`).join("")}</ul></div>`).join("");
  const liste = MULAKAT_LISTE.map((m, i) => `
    <li><label class="secim"><input type="checkbox" data-m-liste="${i}" ${mulakatListe.includes(i) ? "checked" : ""}> <span>${guvenli(t(m))}</span></label></li>`).join("");
  return `
    <div class="kutu m-tavsiye"><h2>${a("mNasil")}</h2><ol>
      <li>${a("mNasil1")}</li><li>${a("mNasil2")}</li><li>${a("mNasil3")}</li><li>${a("mNasil4")}</li></ol></div>
    <h2 class="ara-baslik">${a("mIskeletler")}</h2>
    <p class="pol-bolge">${a("mIskeletAcik")}</p>
    <div class="iskelet-izgara">${iskeletler}</div>
    <h2 class="ara-baslik">${a("mKurtarici")}</h2>
    <p class="pol-bolge">${a("mKurtariciAcik")}</p>
    <div class="kutu kurtarici-izgara">${kurtarici}</div>
    <div class="iki-sutun">
      <div class="kutu"><h2>${a("mListe")}</h2><ul class="m-liste">${liste}</ul>
        <p class="pol-bolge">${mulakatListe.length} / ${MULAKAT_LISTE.length}</p></div>
      <div class="kutu nefes-kutu"><h2>${a("mNefes")}</h2><p class="pol-bolge">${a("mNefesAcik")}</p>
        <div class="nefes" id="nefes"><span id="nefes-yazi">${a("mNefesHazir")}</span></div>
        <button class="dugme ikincil" id="nefes-basla">${a("mNefesBasla")}</button></div>
    </div>`;
}

function ayarlarCiz(juriMi) {
  const kayitSec = DESTEK.kayit ? `
    <label>${a("mKayit")}: <select id="m-kayit">
      <option value="yok" ${mulakat.kayitTuru === "yok" ? "selected" : ""}>${a("mKayitYok")}</option>
      <option value="ses" ${mulakat.kayitTuru === "ses" ? "selected" : ""}>${a("mKayitSes")}</option>
      <option value="video" ${mulakat.kayitTuru === "video" ? "selected" : ""}>${a("mKayitVideo")}</option></select></label>` : `<span class="pol-bolge">${a("mKayitDesteklenmiyor")}</span>`;
  const tanima = DESTEK.tanima ? `<label class="secim"><input type="checkbox" id="m-tanima" ${mulakat.sesTanima ? "checked" : ""}> ${a("mTanima")}</label>` : "";
  const dusunme = juriMi ? "" : `<label>${a("mDusunme")}: <select id="m-dusunme">${[0, 10, 15, 30].map(s => `<option value="${s}" ${s === mulakat.dusunme ? "selected" : ""}>${s} ${a("sn")}</option>`).join("")}</select></label>`;
  const p = mulakatProfil;
  return `
    <div class="m-ayarlar">
      ${dusunme}
      <label class="secim"><input type="checkbox" id="m-ingilizce" ${mulakat.ingilizce ? "checked" : ""}> ${a("mIngilizce")}</label>
      ${kayitSec}${tanima}
    </div>
    <details class="m-profil"><summary>${a("mProfil")}</summary>
      <p class="pol-bolge">${a("mProfilAcik")}</p>
      <div class="m-profil-izgara">
        <label>${a("mProfilUlke")}<input data-m-profil="ulke" value="${guvenli(p.ulke)}" placeholder="${guvenli(a("mProfilUlkeOrnek"))}"></label>
        <label>${a("mProfilDeneyim")}<input data-m-profil="deneyim" value="${guvenli(p.deneyim)}" placeholder="${guvenli(a("mProfilDeneyimOrnek"))}"></label>
        <label>${a("mProfilDil")}<input data-m-profil="dil" value="${guvenli(p.dil)}" placeholder="${guvenli(a("mProfilDilOrnek"))}"></label>
      </div></details>
    ${mulakat.sesTanima ? `<p class="kunye">${a("mTanimaNot")}</p>` : ""}
    ${mulakat.sesTanima && TELEFON && mulakat.kayitTuru !== "yok" ? `<p class="kunye">${a("mTanimaTelefon")}</p>` : ""}`;
}

// Zamanlayıcı ve kayıt alanı (tek soru ve jüri ortak)
function sahneCiz(baslik, metin, iskeletAnahtar, ekMi) {
  const isk = MULAKAT_ISKELET[iskeletAnahtar];
  const sayac = mulakat.asama === "dusunme"
    ? `<div class="m-asama dusunme">${a("mDusunuyor")}</div><div class="sayac" id="m-sayac">${sureMetin(mulakat.kalan)}</div>
       <button class="dugme" data-m-is="hazirim">${a("mHazirim")}</button>`
    : `<div class="m-asama cevap">${mulakat.kaydedici ? "● " : ""}${a("mCevapla")}</div><div class="sayac" id="m-sayac">${sureMetin(mulakat.kalan)}</div>
       <button class="dugme" data-m-is="bitir">${a("mBitti")}</button>`;
  return `
    <div class="kutu mulakat-kutu m-sahne">
      ${baslik}
      ${ekMi ? `<p class="m-ek-etiket">${a("mEkSoru")}</p>` : ""}
      <p class="mulakat-soru">${guvenli(metin)}</p>
      ${sayac}
      <video id="m-ayna" class="m-ayna" autoplay muted playsinline ${mulakat.kayitVideo ? "" : "hidden"}></video>
      ${mulakat.iskeletGoster && isk ? `<details class="m-iskelet" open><summary>${guvenli(t(isk.ad))}</summary><ol>${isk.adimlar.map(x => `<li>${guvenli(t(x))}</li>`).join("")}</ol></details>` : ""}
    </div>`;
}

function tekSoruCiz() {
  if (!mulakat.soru) yeniMulakatSorusu(true);
  const s = mulakat.soru;
  const filtre = ["hepsi", ...Object.keys(MULAKAT_TURLERI)].map(tr =>
    `<button class="cip ${tr === mulakat.tur ? "aktif" : ""}" data-m-tur="${tr}">${tr === "hepsi" ? a("filtreHepsi") : guvenli(t(MULAKAT_TURLERI[tr]))}</button>`).join("");
  const ust = `<p class="mulakat-tur">${guvenli(t(MULAKAT_TURLERI[s.tur]))}</p>`;
  if (mulakat.asama === "dusunme" || mulakat.asama === "cevap")
    return `<div class="filtre">${filtre}</div>` + sahneCiz(ust, soruMetni(s), s.iskelet);
  if (mulakat.asama === "degerlendir")
    return `<div class="filtre">${filtre}</div>` + degerlendirmeCiz([{ s }], "tek");
  const isk = MULAKAT_ISKELET[s.iskelet];
  return `
    <div class="filtre">${filtre}</div>
    <div class="kutu mulakat-kutu">
      ${ust}
      <p class="mulakat-soru">${guvenli(soruMetni(s))}</p>
      <details class="m-iskelet"><summary>${a("mIskeletGoster")}: ${guvenli(t(isk.ad))}</summary>
        <ol>${isk.adimlar.map(x => `<li>${guvenli(t(x))}</li>`).join("")}</ol><p class="acilis">${guvenli(t(isk.acilis))}</p></details>
      <p class="pol-bolge">${a("mTekAcik").replace("{dk}", "90")}</p>
      <div class="dugmeler">
        <button class="dugme" data-m-is="basla">${a("mBasla")}</button>
        <button class="dugme ikincil" data-m-is="yeni">${a("yeniSoru")}</button>
      </div>
    </div>`;
}

function juriCiz() {
  const j = mulakat.juri;
  if (!j) {
    return `
      <div class="kutu"><h2>${a("mJuriBaslik")}</h2><p class="pol-bolge">${a("mJuriAcik")}</p>
        <div class="seviye-izgara">${MULAKAT_SEVIYE.map((sv, i) => `
          <button class="seviye" data-m-seviye="${i}"><b>${guvenli(t(sv.ad))}</b><small>${guvenli(t(sv.acik))}</small></button>`).join("")}</div>
        <p class="pol-bolge">${a("mJuriIpucu")}</p></div>`;
  }
  if (j.bitti) return degerlendirmeCiz(j.liste, "juri");
  const oge = j.liste[j.sira];
  const ust = `<div class="quiz-ilerleme"><div style="width:${(j.sira / j.liste.length) * 100}%"></div></div>
    <p class="mulakat-tur">${guvenli(t(MULAKAT_SEVIYE[j.seviye].ad))} · ${a("soru")} ${j.sira + 1} / ${j.liste.length}</p>`;
  return sahneCiz(ust, soruMetni(oge.s, oge.ek), oge.s.iskelet, !!oge.ek) +
    `<p class="ortala"><button class="dugme metin" data-m-is="juri-bitir">${a("mJuriErken")}</button></p>`;
}

// Cevaptan sonra: kayıt, konuşma istatistikleri, öz değerlendirme, örnek cevap
function degerlendirmeCiz(liste, tur) {
  const kayit = mulakat.kayitUrl ? (mulakat.kayitVideo
    ? `<video class="m-kayit" src="${mulakat.kayitUrl}" controls playsinline preload="metadata"></video>`
    : `<audio class="m-kayit" src="${mulakat.kayitUrl}" controls preload="metadata"></audio>`) +
      `<p class="kayit-indir"><a class="dugme metin" href="${mulakat.kayitUrl}" download="mulakat-kaydi-${new Date().toISOString().slice(0, 16).replace(/[T:]/g, "-")}.${mulakat.kayitUzanti || "webm"}">${a("mKayitIndir")}</a> <span class="kunye">${a("mKayitIndirNot")}</span></p>` : "";
  const istatistik = konusmaIstatistik();
  const olcutler = MULAKAT_OLCUT.map(o => `
    <div class="olcut-satir"><span>${guvenli(t(o.ad))}</span>
      <span class="olcut-puan">${[1, 2, 3].map(p => `<button class="${mulakat.puanlar[o.id] === p ? "aktif" : ""}" data-m-puan="${o.id}" data-p="${p}" aria-label="${p}">${p}</button>`).join("")}</span></div>`).join("");
  const puanlanan = Object.keys(mulakat.puanlar).length;
  mulakat.sonListe = liste;
  const sorular = liste.map(o => `
    <div class="m-cevap-kart">
      <p class="m-cevap-soru">${o.ek ? `<span class="m-ek-etiket">${a("mEkSoru")}</span> ` : ""}${guvenli(soruMetni(o.s, o.ek))}</p>
      ${o.ek ? "" : `
      <details><summary>${a("mGucluCevap")}</summary><p>${guvenli(t(o.s.ipucu))}</p></details>
      <details><summary>${a("mOrnekCevap")}</summary><p class="model-ceviri">${guvenli(o.s.model[mulakat.ingilizce ? "en" : dil])}</p><p class="kunye">${a("mOrnekNot")}</p></details>`}
    </div>`).join("");
  return `
    <div class="kutu">
      <h2>${a("mDegerlendir")}</h2>
      ${kayit ? `<p class="pol-bolge">${a("mKayitDinle")}</p>${kayit}` : `<p class="pol-bolge">${a("mKayitYokNot")}</p>`}
      ${istatistik}
      <h3 class="ara-baslik">${a("mOzDegerlendirme")}</h3>
      <p class="pol-bolge">${a("mPuanAcik")}</p>
      <div class="olcut-liste">${olcutler}</div>
    </div>
    <div class="kutu"><h3>${tur === "juri" ? a("mJuriSorular") : a("mKarsilastir")}</h3>${sorular}</div>
    <div class="kutu"><h3>${a("istemMulakatBaslik")}</h3>
      <p class="pol-bolge">${a(mulakat.metin.trim() ? "istemMulakatOto" : "istemMulakatEl")}</p>
      <textarea id="m-cevap-metin" rows="6" placeholder="${guvenli(a("istemMulakatPh"))}">${guvenli(mulakat.elMetin || mulakat.metin.trim())}</textarea>
      ${geminiCubukHtml("mulakat", "istem-mulakat")}
      ${geminiAyarHtml("mulakat")}
      ${geminiSonucHtml("mulakat", mulakat.geminiSonuc)}
      <div class="istem-kutu" id="m-istem-kutu" hidden></div></div>
    <div class="dugmeler ortala-flex">
      <button class="dugme" data-m-is="kaydet" ${puanlanan < MULAKAT_OLCUT.length ? "disabled" : ""}>${a("mKaydet")}</button>
      <button class="dugme ikincil" data-m-is="${tur === "juri" ? "juri-yeni" : "tekrar"}">${tur === "juri" ? a("mJuriYeni") : a("mTekrar")}</button>
    </div>
    ${puanlanan < MULAKAT_OLCUT.length ? `<p class="ortala pol-bolge">${a("mPuanEksik").replace("{n}", MULAKAT_OLCUT.length - puanlanan)}</p>` : ""}`;
}

// Ses tanıma açıksa: kelime sayısı, dakikada kelime, dolgu kelimeleri
function konusmaIstatistik() {
  if (!mulakat.metin.trim()) return mulakat.sesTanima ? `<p class="pol-bolge">${a("mTanimaBos")}</p>` : "";
  const d = mulakat.ingilizce ? "en" : dil;
  const kucuk = " " + mulakat.metin.toLocaleLowerCase(d === "tr" ? "tr" : "en").replace(/[.,!?;:]/g, " ").replace(/\s+/g, " ") + " ";
  const kelime = kucuk.trim().split(" ").filter(Boolean).length;
  const dk = Math.max(mulakat.cevapSn, 1) / 60;
  const dolgular = MULAKAT_DOLGU[d].map(w => ({ w, n: kucuk.split(" " + w + " ").length - 1 })).filter(x => x.n > 0).sort((x, y) => y.n - x.n);
  const toplamDolgu = dolgular.reduce((t2, x) => t2 + x.n, 0);
  const hiz = Math.round(kelime / dk);
  const hizYorum = hiz < 100 ? a("mHizYavas") : hiz > 170 ? a("mHizHizli") : a("mHizIyi");
  return `
    <div class="m-istatistik">
      <div><b>${kelime}</b><span>${a("kelime")}</span></div>
      <div><b>${sureMetin(mulakat.cevapSn)}</b><span>${a("mSure")}</span></div>
      <div><b>${hiz}</b><span>${a("mHiz")}</span><small>${hizYorum}</small></div>
      <div><b>${toplamDolgu}</b><span>${a("mDolgu")}</span><small>${dolgular.slice(0, 3).map(x => `"${guvenli(x.w)}" ×${x.n}`).join(", ")}</small></div>
    </div>
    <details><summary>${a("mMetin")}</summary><p class="kaynak-metin">${guvenli(mulakat.metin)}</p></details>`;
}

function gelisimCiz() {
  const g = mulakatGecmis();
  if (!g.length) return `<div class="kutu"><h2>${a("mGelisim")}</h2><p class="pol-bolge">${a("mGelisimYok")}</p></div>`;
  const son = g.slice(-12);
  const ort = {};
  MULAKAT_OLCUT.forEach(o => {
    const v = g.filter(x => x.olcut && x.olcut[o.id]).map(x => x.olcut[o.id]);
    ort[o.id] = v.length ? v.reduce((p, c) => p + c, 0) / v.length : 0;
  });
  const zayif = MULAKAT_OLCUT.filter(o => ort[o.id]).sort((x, y) => ort[x.id] - ort[y.id]).slice(0, 2);
  const tarihYaz = s => new Date(s).toLocaleDateString(dil === "tr" ? "tr-TR" : "en-GB", { day: "numeric", month: "short" });
  return `
    <div class="kutu"><h2>${a("mGelisim")}</h2>
      <p class="pol-bolge">${a("mGelisimAcik").replace("{n}", g.length)}</p>
      <div class="m-grafik" role="img" aria-label="${guvenli(a("mGelisim"))}">${son.map(x => `
        <div class="m-cubuk" title="${guvenli(tarihYaz(x.t))} · ${x.puan.toFixed(1)} / 3">
          <span style="height:${(x.puan / 3) * 100}%"><small>${x.puan.toFixed(1)}</small></span><i>${guvenli(tarihYaz(x.t))}${x.mod === "juri" ? " · J" : ""}</i></div>`).join("")}</div>
      <p class="kunye">${a("mGrafikNot")}</p></div>
    <div class="kutu"><h2>${a("mOlcutOrt")}</h2>
      ${MULAKAT_OLCUT.map(o => `<div class="cubuk-satir"><span>${guvenli(t(o.ad))}</span>
        <span class="cubuk"><span style="width:${(ort[o.id] / 3) * 100}%"></span></span><b>${ort[o.id] ? ort[o.id].toFixed(1) : "–"}</b><small>/ 3</small></div>`).join("")}
      ${zayif.length ? `<p class="m-odak"><b>${a("mOdak")}:</b> ${zayif.map(o => guvenli(t(o.ad))).join(" · ")}</p>` : ""}
      <button class="dugme metin" data-m-is="gecmis-sil">${a("mGecmisSil")}</button></div>`;
}

// ---------- AKIŞ: soru seçimi, zamanlayıcı, kayıt ----------
function yeniMulakatSorusu(sessiz) {
  const havuz = mulakat.tur === "hepsi" ? MULAKAT : MULAKAT.filter(m => m.tur === mulakat.tur);
  let secim;
  do { secim = havuz[Math.floor(Math.random() * havuz.length)]; }
  while (havuz.length > 1 && secim === mulakat.soru);
  mulakat.soru = secim;
  mulakat.asama = "hazir";
  if (!sessiz) mulakatCiz();
}

function sayacDurdur() { clearInterval(mulakat.zamanlayici); mulakat.zamanlayici = null; }
function sayacYaz() {
  const el = document.getElementById("m-sayac");
  if (!el) return;
  el.textContent = sureMetin(mulakat.kalan);
  el.classList.toggle("bitti", mulakat.asama === "cevap" && mulakat.kalan <= 0);
}

// Düşünme süresi → cevap süresi
function asamaBaslat(dusunmeSn, cevapSn) {
  sayacDurdur();
  mulakat.cevapSuresi = cevapSn;
  if (dusunmeSn > 0) {
    mulakat.asama = "dusunme"; mulakat.kalan = dusunmeSn; mulakatCiz();
    mulakat.zamanlayici = setInterval(() => {
      mulakat.kalan--; sayacYaz();
      if (mulakat.kalan <= 0) cevabaGec();
    }, 1000);
  } else cevabaGec();
}
function cevabaGec() {
  sayacDurdur();
  mulakat.asama = "cevap"; mulakat.kalan = mulakat.cevapSuresi; mulakat.cevapBas = Date.now();
  mulakatCiz();
  tanimaBaslat();
  mulakat.zamanlayici = setInterval(() => { mulakat.kalan--; sayacYaz(); }, 1000); // süre bitince eksiye geçer (uzatma görünür)
}
function cevabiBitir() {
  sayacDurdur();
  mulakat.cevapSn += Math.round((Date.now() - mulakat.cevapBas) / 1000);
  tanimaDurdur();
}

// Ses/görüntü kaydı: tek soruda her soru, jüride tüm oturum boyunca
async function kayitBaslat() {
  kayitTemizle();
  if (mulakat.kayitTuru === "yok" || !DESTEK.kayit) return true;
  try {
    mulakat.kayitVideo = mulakat.kayitTuru === "video";
    mulakat.medya = await navigator.mediaDevices.getUserMedia({ audio: true, video: mulakat.kayitVideo ? { facingMode: "user" } : false });
    mulakat.parcalar = [];
    // Telefonun desteklediği biçimi açıkça seç: iPhone (Safari) mp4, Android/Chrome webm kaydeder.
    const tur = kayitBicimi(mulakat.kayitVideo);
    mulakat.kayitTip = tur;
    mulakat.kaydedici = tur ? new MediaRecorder(mulakat.medya, { mimeType: tur }) : new MediaRecorder(mulakat.medya);
    mulakat.kaydedici.ondataavailable = e => { if (e.data && e.data.size) mulakat.parcalar.push(e.data); };
    // Önemli: start()'a süre (ör. 1000 ms) VERMİYORUZ. Kayıt saniyelik parçalara bölününce
    // iPhone'da birleşen dosyanın yalnızca ilk parçası (≈1 saniye) oynuyordu. Benzetme: bir filmi
    // her saniye ayrı kasete kaydedip kasetleri uç uca yapıştırmak; oynatıcı ilk kasetten sonrasını göremiyor.
    // Tek parça kayıt, durdurulunca bütün olarak teslim edilir.
    mulakat.kaydedici.start();
    return true;
  } catch (e) {
    alanUyari(a("mKayitIzin"));
    mulakat.kayitTuru = "yok"; mulakat.kayitVideo = false;
    return true; // kayıt olmadan devam
  }
}
function kayitDurdur() {
  return new Promise(coz => {
    const k = mulakat.kaydedici;
    if (!k || k.state === "inactive") { medyaKapat(); coz(); return; }
    k.onstop = () => {
      const tip = (k.mimeType || mulakat.kayitTip || (mulakat.kayitVideo ? "video/webm" : "audio/webm")).split(";")[0];
      const blob = new Blob(mulakat.parcalar, { type: tip });
      mulakat.kayitUrl = blob.size ? URL.createObjectURL(blob) : null;
      mulakat.kayitUzanti = tip.includes("mp4") ? "mp4" : tip.includes("ogg") ? "ogg" : "webm";
      medyaKapat(); coz();
    };
    k.stop();
  });
}
// Tarayıcının kaydedebildiği ilk biçimi bul (bulamazsa tarayıcının varsayılanı kullanılır)
function kayitBicimi(video) {
  const adaylar = video
    ? ["video/mp4", "video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"]
    : ["audio/mp4", "audio/webm;codecs=opus", "audio/webm", "audio/ogg;codecs=opus"];
  if (!window.MediaRecorder || !MediaRecorder.isTypeSupported) return "";
  return adaylar.find(t => { try { return MediaRecorder.isTypeSupported(t); } catch (e) { return false; } }) || "";
}
// Chrome'un kaydettiği webm dosyalarında süre bilgisi yazılmaz; oynatıcı süreyi 0, 1 sn ya da
// "sonsuz" gösterir ve ileri saramazsın. Çözüm: oynatıcıyı bir an dosyanın sonuna gönderip
// gerçek süreyi hesaplatıyor, sonra başa alıyoruz.
function kayitOynaticiHazirla() {
  document.querySelectorAll(".m-kayit").forEach(el => {
    if (el.dataset.hazir) return;
    el.dataset.hazir = "1";
    el.addEventListener("loadedmetadata", () => {
      if (el.duration === Infinity || isNaN(el.duration) || el.duration < 2) {
        const geri = () => { el.removeEventListener("timeupdate", geri); el.currentTime = 0; };
        el.addEventListener("timeupdate", geri);
        try { el.currentTime = 1e7; } catch (e) { /* bazı tarayıcılar izin vermez; sorun değil */ }
      }
    }, { once: true });
    el.load();
  });
}
function medyaKapat() {
  if (mulakat.medya) mulakat.medya.getTracks().forEach(tr => tr.stop());
  mulakat.medya = null; mulakat.kaydedici = null;
}
function kayitTemizle() {
  if (mulakat.kayitUrl) URL.revokeObjectURL(mulakat.kayitUrl);
  mulakat.kayitUrl = null; mulakat.parcalar = [];
}
function medyaOnizlemeBagla() {
  const ayna = document.getElementById("m-ayna");
  if (ayna && mulakat.medya && mulakat.kayitVideo) { ayna.srcObject = mulakat.medya; ayna.hidden = false; }
}
function alanUyari(metin) { mulakat.uyari = metin; }

// Ses tanıma (isteğe bağlı): konuşmayı yazıya çevirip istatistik çıkarır
function tanimaBaslat() {
  if (!mulakat.sesTanima || !DESTEK.tanima) return;
  // Telefonlarda mikrofonu aynı anda yalnızca biri kullanabiliyor: ses tanıma başlarsa kayıt
  // sessiz kalıyor ya da kesiliyor. Kayıt açıksa telefonda ses tanımayı başlatmıyoruz.
  if (mulakat.kaydedici && TELEFON) return;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  try {
    const r = new SR();
    r.lang = (mulakat.ingilizce || dil === "en") ? "en-GB" : "tr-TR";
    r.continuous = true; r.interimResults = false;
    r.onresult = e => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) mulakat.metin += " " + e.results[i][0].transcript; };
    r.onend = () => { if (mulakat.tanima === r && mulakat.asama === "cevap") { try { r.start(); } catch (err) { /* yoksay */ } } };
    r.start(); mulakat.tanima = r;
  } catch (e) { mulakat.tanima = null; }
}
function tanimaDurdur() {
  const r = mulakat.tanima; mulakat.tanima = null;
  if (r) { try { r.stop(); } catch (e) { /* yoksay */ } }
}

function oturumSifirla() {
  sayacDurdur(); tanimaDurdur();
  geminiDurdur("mulakat");
  geminiOturum.mulakat.hata = "";
  mulakat.geminiSonuc = "";
  mulakat.metin = ""; mulakat.elMetin = ""; mulakat.cevapSn = 0; mulakat.puanlar = {};
}

// Jüri listesi: kendini tanıt ile açılır, seviyeye göre ek ve baskı soruları eklenir
function juriListesiKur(seviye) {
  const sv = MULAKAT_SEVIYE[seviye];
  const al = (tur, adet, haric) => karistir(MULAKAT.filter(m => tur.includes(m.tur) && !haric.includes(m))).slice(0, adet);
  const secilen = [MULAKAT[0]]; // "Kendinizi tanıtın"
  const ozel = [];
  if (seviye >= 2) ozel.push(...al(["baski"], 1, secilen));
  if (seviye >= 3) ozel.push(...al(["ingilizce"], 1, secilen));
  ozel.push(...al(["konsolosluk"], 1, secilen));
  const kalan = sv.sayi - 1 - ozel.length;
  const ana = al(["genel", "guncel", "tarih", "kisisel"], Math.max(0, kalan), [...secilen, ...ozel]);
  const govde = karistir([...ana, ...ozel.filter(x => x.tur !== "baski")]);
  const sira = [...secilen, ...govde, ...ozel.filter(x => x.tur === "baski")].slice(0, sv.sayi);
  const liste = [];
  sira.forEach(s => {
    liste.push({ s });
    if (s.ek && s.ek.length && Math.random() < sv.ek) liste.push({ s, ek: s.ek[Math.floor(Math.random() * s.ek.length)] });
  });
  return liste;
}

async function juriSoruBaslat() {
  const j = mulakat.juri, sv = MULAKAT_SEVIYE[j.seviye];
  const oge = j.liste[j.sira];
  mulakat.iskeletGoster = sv.iskelet;
  asamaBaslat(oge.ek ? Math.min(sv.dusunme, 10) : sv.dusunme, oge.ek ? 60 : 90);
}
async function juriBitir() {
  cevabiBitir();
  await kayitDurdur();
  mulakat.juri.bitti = true; mulakat.asama = "degerlendir";
  mulakatCiz();
  window.scrollTo({ top: document.getElementById("mulakat-alan").offsetTop - 120, behavior: "instant" });
}

function sonucKaydet(mod) {
  const v = Object.values(mulakat.puanlar);
  const kayit = { t: new Date().toISOString(), mod, puan: v.reduce((p, c) => p + c, 0) / v.length, olcut: { ...mulakat.puanlar } };
  if (mod === "juri") kayit.seviye = mulakat.juri.seviye + 1;
  const g = mulakatGecmis(); g.push(kayit);
  if (g.length > 100) g.splice(0, g.length - 100);
  ilerlemeKaydet(); ilerlemeCiz();
}

// ---------- OLAYLAR ----------
const mulakatBolum = document.getElementById("mulakat");
mulakatBolum.addEventListener("click", async e => {
  const mod = e.target.closest("[data-m-mod]");
  if (mod) {
    if (mulakat.asama === "dusunme" || mulakat.asama === "cevap") { cevabiBitir(); await kayitDurdur(); }
    oturumSifirla(); kayitTemizle(); mulakat.uyari = "";
    mulakat.mod = mod.dataset.mMod; mulakat.asama = "hazir"; mulakat.juri = null; mulakat.iskeletGoster = true;
    mulakatCiz(); return;
  }
  const tur = e.target.closest("[data-m-tur]");
  if (tur) { mulakat.tur = tur.dataset.mTur; oturumSifirla(); kayitTemizle(); yeniMulakatSorusu(); return; }
  if (e.target.closest("#istem-mulakat")) {
    const metin = document.getElementById("m-cevap-metin").value;
    if (kelimeSay(metin) < 10) { const k = document.getElementById("m-istem-kutu"); k.hidden = false; k.innerHTML = `<p>${a("istemKisaMulakat")}</p>`; return; }
    istemGoster("m-istem-kutu", istemMulakat(mulakat.sonListe || [], metin)); return;
  }
  if (geminiClickIsle(e, "mulakat", {
    metinAl: () => { const el = document.getElementById("m-cevap-metin"); return el ? el.value : ""; },
    enAz: 10,
    kisaMesaj: () => a("istemKisaMulakat"),
    istemKur: metin => istemMulakat(mulakat.sonListe || [], metin),
    sonucOku: () => mulakat.geminiSonuc,
    sonucYaz: v => { mulakat.geminiSonuc = v; },
    sonucSil: () => { mulakat.geminiSonuc = ""; },
    hedefAnahtar: () => mulakat.juri ? `juri-${mulakat.juri.seviye}-${mulakat.juri.liste.length}` : `tek-${mulakat.soru ? mulakat.soru.soru.tr.slice(0, 24) : ""}`,
    yenidenCiz: () => mulakatCiz()
  })) return;
  const puan = e.target.closest("[data-m-puan]");
  if (puan) { mulakat.puanlar[puan.dataset.mPuan] = Number(puan.dataset.p); mulakatCiz(); return; }
  const sev = e.target.closest("[data-m-seviye]");
  if (sev) {
    oturumSifirla();
    mulakat.juri = { seviye: Number(sev.dataset.mSeviye), sira: 0, bitti: false, liste: [] };
    mulakat.juri.liste = juriListesiKur(mulakat.juri.seviye);
    await kayitBaslat(); juriSoruBaslat(); return;
  }
  const is = e.target.closest("[data-m-is]");
  if (!is) return;
  switch (is.dataset.mIs) {
    case "basla": oturumSifirla(); mulakat.iskeletGoster = true; await kayitBaslat(); asamaBaslat(mulakat.dusunme, 90); break;
    case "yeni": oturumSifirla(); kayitTemizle(); yeniMulakatSorusu(); break;
    case "hazirim": cevabaGec(); break;
    case "bitir":
      if (mulakat.mod === "juri") {
        cevabiBitir();
        if (mulakat.juri.sira + 1 < mulakat.juri.liste.length) { mulakat.juri.sira++; juriSoruBaslat(); }
        else juriBitir();
      } else { cevabiBitir(); await kayitDurdur(); mulakat.asama = "degerlendir"; mulakatCiz(); }
      break;
    case "juri-bitir": juriBitir(); break;
    case "kaydet":
      sonucKaydet(mulakat.mod);
      oturumSifirla(); kayitTemizle();
      if (mulakat.mod === "juri") { mulakat.juri = null; mulakat.mod = "gelisim"; mulakat.asama = "hazir"; mulakatCiz(); }
      else yeniMulakatSorusu();
      break;
    case "tekrar": oturumSifirla(); kayitTemizle(); mulakat.asama = "hazir"; mulakatCiz(); break;
    case "juri-yeni": oturumSifirla(); kayitTemizle(); mulakat.juri = null; mulakat.asama = "hazir"; mulakatCiz(); break;
    case "gecmis-sil": ilerleme.mulakat = []; ilerlemeKaydet(); ilerlemeCiz(); mulakatCiz(); break;
  }
});
mulakatBolum.addEventListener("change", e => {
  const el = e.target;
  if (el.id === "m-dusunme") mulakat.dusunme = Number(el.value);
  else if (el.dataset.geminiModel === "mulakat") { geminiModelYaz(el.value); geminiOturum.mulakat.hata = ""; geminiOturum.mulakat.ayarMesaj = ""; geminiOturum.mulakat.ayarHata = false; mulakatCiz(); }
  else if (el.id === "m-ingilizce") { mulakat.ingilizce = el.checked; if (mulakat.asama === "hazir") mulakatCiz(); }
  else if (el.id === "m-kayit") mulakat.kayitTuru = el.value;
  else if (el.id === "m-tanima") { mulakat.sesTanima = el.checked; mulakatCiz(); }
  else if (el.dataset.mListe !== undefined) {
    const i = Number(el.dataset.mListe);
    mulakatListe = mulakatListe.filter(x => x !== i); if (el.checked) mulakatListe.push(i);
    try { localStorage.setItem("tdp-mulakat-liste", JSON.stringify(mulakatListe)); } catch (err) { /* yoksay */ }
    mulakatCiz();
  }
});
mulakatBolum.addEventListener("input", e => {
  if (e.target.id === "m-cevap-metin") { mulakat.elMetin = e.target.value; return; }
  const k = e.target.dataset.mProfil;
  if (k) { mulakatProfil[k] = e.target.value; profilKaydet(); }
});
mulakatBolum.addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.id === "mulakat-gemini-anahtar") {
    e.preventDefault();
    const btn = mulakatBolum.querySelector('[data-gemini-kaydet="mulakat"]');
    if (btn) btn.click();
  }
});

// Nefes egzersizi: 4 sn al, 4 sn tut, 6 sn ver; 4 tur (~1 dakika)
let nefesZaman = null;
mulakatBolum.addEventListener("click", e => {
  if (e.target.id !== "nefes-basla") return;
  const daire = document.getElementById("nefes"), yazi = document.getElementById("nefes-yazi");
  clearTimeout(nefesZaman);
  const adimlar = [["mNefesAl", 4, "buyu"], ["mNefesTut", 4, "buyu"], ["mNefesVer", 6, "kucul"]];
  let tur = 0, i = 0;
  const adim = () => {
    if (!document.getElementById("nefes")) return;
    if (tur >= 4) { yazi.textContent = a("mNefesBitti"); daire.className = "nefes"; return; }
    const [ad, sn, sinif] = adimlar[i];
    yazi.textContent = `${a(ad)} · ${sn}`; daire.className = "nefes " + sinif;
    daire.style.transitionDuration = sinif === "buyu" && ad === "mNefesTut" ? "0s" : sn + "s";
    i++; if (i === adimlar.length) { i = 0; tur++; }
    nefesZaman = setTimeout(adim, sn * 1000);
  };
  adim();
});

// ---------- İLERLEME (bu tarayıcıda saklanır) ----------
// Benzetme: Cebindeki not defteri. Sadece bu cihazda durur, kimse göremez.
let ilerleme = { quiz: {}, kartlar: [] };
try { ilerleme = Object.assign(ilerleme, JSON.parse(localStorage.getItem("tdp-ilerleme") || "{}")); } catch (e) { /* okunamazsa boş başla */ }
function ilerlemeKaydet() { try { localStorage.setItem("tdp-ilerleme", JSON.stringify(ilerleme)); } catch (e) { /* kaydedemezse sorun değil */ } }

// ---------- YANLIŞLARIM DEFTERİ ve ARALIKLI TEKRAR (spaced repetition) ----------
// Benzetme: Kutulu kart sistemi (Leitner). Yanlış yaptığın soru 1. kutuya girer ve ertesi gün
// yeniden sorulur. Zamanı gelince doğru bilirsen bir sonraki kutuya geçer; kutular arası
// bekleme uzar (1, 3, 7, 14 gün). Son kutuyu da geçen soru "öğrenildi" sayılıp defterden çıkar.
// Yanlış yaparsan soru ilk kutuya döner. Kayıt: ilerleme.yanlis = { soru metni: { k: kutu, s: sıradaki tekrar zamanı } }
const TEKRAR_GUN = [1, 3, 7, 14];
const GUN_MS = 864e5;
const soruId = q => q.soru.tr;
function yanlisListesi() {
  if (!ilerleme.yanlis || typeof ilerleme.yanlis !== "object") ilerleme.yanlis = {};
  return QUIZ.filter(q => ilerleme.yanlis[soruId(q)]).sort((x, y) => ilerleme.yanlis[soruId(x)].s - ilerleme.yanlis[soruId(y)].s);
}
// Cevabı deftere işler; kullanıcıya gösterilecek kısa notu döndürür (yoksa "")
function yanlisKaydet(q, dogruMu) {
  yanlisListesi(); // defterin var olduğundan emin ol
  const id = soruId(q), kayit = ilerleme.yanlis[id], simdi = Date.now();
  if (!dogruMu) {
    ilerleme.yanlis[id] = { k: 0, s: simdi + TEKRAR_GUN[0] * GUN_MS };
    return a("defterEklendi");
  }
  if (!kayit) return "";
  if (kayit.s > simdi) return a("defterErken"); // zamanı gelmeden doğru bilmek kutu atlatmaz
  kayit.k++;
  if (kayit.k >= TEKRAR_GUN.length) { delete ilerleme.yanlis[id]; return a("defterOgrenildi"); }
  kayit.s = simdi + TEKRAR_GUN[kayit.k] * GUN_MS;
  return a("defterIleri").replace("{g}", TEKRAR_GUN[kayit.k]);
}

// ---------- İLERLEMEYİ YEDEKLEME (dışa / içe aktarma) ----------
// Benzetme: Oyundaki kayıt dosyasını USB belleğe kopyalamak. İlerleme sadece bu tarayıcıda
// durduğu için telefon değişince kaybolur; dosyaya alırsan başka cihazda geri yükleyebilirsin.
const YEDEK_ANAHTARLAR = ["tdp-ilerleme", "tdp-mulakat-liste", "tdp-mulakat-profil"];
function ilerlemeDisaAktar() {
  const veri = { uygulama: "tdp-rehberi", surum: 1, tarih: new Date().toISOString(), kayitlar: {} };
  YEDEK_ANAHTARLAR.forEach(k => { try { const v = localStorage.getItem(k); if (v !== null) veri.kayitlar[k] = v; } catch (e) { /* okunamazsa atla */ } });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([JSON.stringify(veri, null, 2)], { type: "application/json" }));
  link.download = `tdp-rehberi-ilerleme-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
function ilerlemeIceAktar(dosya, bildir) {
  const okuyucu = new FileReader();
  okuyucu.onload = () => {
    try {
      const veri = JSON.parse(okuyucu.result);
      if (veri.uygulama !== "tdp-rehberi" || !veri.kayitlar) throw new Error("biçim");
      // Sadece tanıdığımız anahtarları ve geçerli JSON olanları al (yabancı dosya bir şey bozamasın)
      YEDEK_ANAHTARLAR.forEach(k => { if (typeof veri.kayitlar[k] === "string") { JSON.parse(veri.kayitlar[k]); localStorage.setItem(k, veri.kayitlar[k]); } });
      bildir(a("yedekTamam"));
      setTimeout(() => location.reload(), 900);
    } catch (e) { bildir(a("yedekHata")); }
  };
  okuyucu.readAsText(dosya);
}

function ilerlemeQuizKaydet(konu, dogruMu) {
  const k = ilerleme.quiz[konu] || { d: 0, t: 0 };
  k.t++; if (dogruMu) k.d++;
  ilerleme.quiz[konu] = k;
  ilerlemeKaydet();
  ilerlemeCiz();
}
function ilerlemeCiz() {
  const kutu = document.getElementById("ana-ilerleme");
  const konular = Object.keys(ilerleme.quiz);
  const mg = Array.isArray(ilerleme.mulakat) ? ilerleme.mulakat : [];
  const yedekSatiri = `<p class="yedek-satir"><button class="dugme metin" id="yedek-al">${a("yedekAl")}</button><label class="dugme metin yedek-yukle">${a("yedekYukle")}<input type="file" id="yedek-dosya" accept="application/json,.json" hidden></label><span id="yedek-durum" role="status"></span></p>`;
  const yedekBagla = () => {
    document.getElementById("yedek-al").onclick = ilerlemeDisaAktar;
    document.getElementById("yedek-dosya").onchange = e => { if (e.target.files[0]) ilerlemeIceAktar(e.target.files[0], m => { document.getElementById("yedek-durum").textContent = m; }); };
  };
  kutu.hidden = false;
  if (!konular.length && !ilerleme.kartlar.length && !mg.length) {
    // Henüz ilerleme yok: sadece "yedekten geri yükle" seçeneğini göster
    kutu.innerHTML = `<div class="oto-ust"><h2>${a("ilerlemeBaslik")}</h2></div><p class="pol-bolge">${a("ilerlemeBos")}</p>${yedekSatiri}`;
    yedekBagla();
    return;
  }
  const defterSayi = Object.keys(ilerleme.yanlis || {}).length;
  const satirlar = konular.map(k => {
    const v = ilerleme.quiz[k]; const y = Math.round(v.d / v.t * 100);
    return `<div class="cubuk-satir"><span>${guvenli(t(KONULAR[k] || { tr: k, en: k }))}</span>
      <span class="cubuk"><span style="width:${y}%"></span></span><b>%${y}</b><small>${v.d}/${v.t}</small></div>`;
  }).join("");
  kutu.innerHTML = `
    <div class="oto-ust"><h2>${a("ilerlemeBaslik")}</h2><button class="dugme metin" id="ilerleme-sifirla">${a("ilerlemeSifirla")}</button></div>
    <p class="pol-bolge">${a("ilerlemeAcik")}</p>
    <div class="ilerleme-izgara">
      <div><h3>${a("ilerlemeQuiz")}</h3>${satirlar || `<p class="pol-bolge">${a("ilerlemeYok")}</p>`}</div>
      <div class="kart-sayi"><h3>${a("yanlisDefter")}</h3><b>${defterSayi}</b><span><a href="#quiz" id="defter-ac">${a("defterAc")}</a></span></div>
      <div class="kart-sayi"><h3>${a("ilerlemeKart")}</h3><b>${ilerleme.kartlar.length}</b><span>/ ${KARTLAR.length}</span></div>
      <div class="kart-sayi"><h3>${a("ilerlemeMulakat")}</h3><b>${mg.length ? mg[mg.length - 1].puan.toFixed(1) : "–"}</b><span>/ 3 · ${mg.length} ${a("ilerlemeOturum")}</span></div>
    </div>${yedekSatiri}`;
  yedekBagla();
  document.getElementById("defter-ac").onclick = () => quizBaslat("yanlis");
  document.getElementById("ilerleme-sifirla").onclick = () => { if (!confirm(a("sifirlaOnay"))) return; ilerleme = { quiz: {}, kartlar: [], yanlis: {} }; ilerlemeKaydet(); ilerlemeCiz(); kartCiz(); quizFiltreCiz(); };
}

// ---------- YAPAY ZEKA DEĞERLENDİRME İSTEMİ ----------
// Benzetme: Bir öğretmene ödevini verirken yanına not iliştirmek: "Şu ölçütlere göre oku,
// neyi neden değiştirmem gerektiğini söyle." Bu butonlar o notu hazırlar ve panoya kopyalar;
// kullanıcı Gemini'ye (ya da başka bir yapay zekaya) yapıştırır. Kopyalanan istem hiçbir yere gönderilmez.
const ISTEM_ADRES = "https://gemini.google.com/app";
const madde = liste => liste.map(x => "- " + x).join("\n");

function istemKompozisyon(k, metin) {
  const kullanilan = yazili.kalan ? Math.round((yazili.sureDk * 60 - yazili.kalan) / 60) : null;
  const ipuclari = k.ipuclari ? k.ipuclari[dil] : [];
  const cerceve = CERCEVE.map(c => t(c)).join(" → ");
  if (dil === "en") return `You are an experienced examiner marking essays in the written exams of the Ministry of Foreign Affairs of the Republic of Türkiye (consular/specialist and career diplomat tracks). Assess the essay below against exam standards.

QUESTION: ${t(k.soru)}
WORD COUNT: ${kelimeSay(metin)}${kullanilan !== null ? ` · TIME USED: ${kullanilan} of ${yazili.sureDk} min` : ""}
EXPECTED POINTS:
${madde(ipuclari)}
THINKING FRAMEWORK: ${cerceve}

ESSAY:
"""
${metin.trim()}
"""

Rules for your assessment:
1. Score each criterion from 1 to 10 with a one-sentence reason: (a) direct answer and focus, (b) structure (introduction–body–conclusion, paragraphing), (c) factual accuracy and concrete examples, (d) analytical depth, (e) conveying Türkiye's official position correctly and separately from commentary, (f) diplomatic/academic register, (g) grammar and spelling.
2. If there is a factual error, say so clearly and give the correct information; mark anything you are unsure of as "check".
3. Don't just say good/bad: show what to change and why with concrete examples (quote → suggested version).
4. Name any recurring mistakes and suggest a short corrective exercise for each.
5. Rewrite my weakest paragraph as a stronger exam answer (not the whole essay).
6. Finish with an overall score out of 100 and my three most important points to improve.
Write the feedback in English; give correction examples in the language of the essay.`;
  return `Sen T.C. Dışişleri Bakanlığı Konsolosluk ve İhtisas Memurluğu (KİM) ve Meslek Memurluğu (MM) yazılı sınavlarında kompozisyon değerlendiren deneyimli bir jüri üyesisin. Aşağıdaki kompozisyonu sınav ölçütlerine göre değerlendir.

SORU: ${t(k.soru)}
KELİME SAYISI: ${kelimeSay(metin)}${kullanilan !== null ? ` · KULLANILAN SÜRE: ${kullanilan} / ${yazili.sureDk} dk` : ""}
BEKLENEN UNSURLAR:
${madde(ipuclari)}
DÜŞÜNME ÇERÇEVESİ: ${cerceve}

KOMPOZİSYON:
"""
${metin.trim()}
"""

Değerlendirme kuralları:
1. Her ölçüte 1–10 arası puan ver ve tek cümleyle gerekçelendir: (a) soruya doğrudan cevap ve odak, (b) yapı (giriş–gelişme–sonuç, paragraf düzeni), (c) bilgi doğruluğu ve somut örnekler, (d) analitik derinlik, (e) Türkiye'nin resmî tutumunu doğru ve yorumdan ayrı aktarma, (f) diplomatik/akademik üslup, (g) dil bilgisi ve yazım.
2. Bilgi hatası varsa açıkça yaz ve doğrusunu belirt; emin olmadığın noktaları "kontrol et" diye işaretle.
3. Sadece iyi/kötü deme: neyi neden değiştirmem gerektiğini somut örneklerle göster (alıntı → önerilen hâli).
4. Tekrarlayan hataları adlandır ve her biri için kısa bir düzeltme alıştırması öner.
5. En zayıf paragrafımı daha güçlü bir sınav cevabı olarak yeniden yaz (tüm metni değil).
6. Sonunda 100 üzerinden genel puan ve en önemli 3 gelişim noktamı yaz.
Geri bildirimi Türkçe yaz; düzeltme örneklerini kompozisyonun yazıldığı dilde ver.`;
}

function istemCeviri(c, metin) {
  if (dil === "en") return `You are a senior translator at the Translation Department of the Ministry of Foreign Affairs of the Republic of Türkiye, assessing a Turkish-to-English translation written in an exam.

SOURCE TEXT (Turkish):
"""
${c.tr}
"""

MY TRANSLATION (English):
"""
${metin.trim()}
"""

REFERENCE TRANSLATION (for comparison; not the only correct version):
"""
${c.model}
"""
KEY TERMS EXPECTED: ${c.terimler.join("; ")}

Rules for your assessment:
1. Accuracy of meaning: compare sentence by sentence; list anything omitted, added or mistranslated. Pay special attention to lost qualifiers, numbers, dates and geographical references ("information loss").
2. Terminology: is it consistent with the Ministry's terminology lists? Use British spelling (defence, organisation).
3. Grammar: subject–verb agreement, use of articles, tense consistency.
4. Register: formal diplomatic style.
5. For each error: my wording → suggested wording → why.
6. Give a corrected full translation.
7. Finish with a score out of 100 and my three most important points to improve.`;
  return `Sen T.C. Dışişleri Bakanlığı Tercüme Dairesi'nde çalışan kıdemli bir çevirmensin. Sınavda yapılmış Türkçeden İngilizceye bir çeviriyi değerlendiriyorsun.

KAYNAK METİN (Türkçe):
"""
${c.tr}
"""

ÇEVİRİM (İngilizce):
"""
${metin.trim()}
"""

ÖRNEK ÇEVİRİ (karşılaştırma için; tek doğru değildir):
"""
${c.model}
"""
BEKLENEN KİLİT TERİMLER: ${c.terimler.join("; ")}

Değerlendirme kuralları:
1. Anlam doğruluğu: her cümleyi kaynakla karşılaştır; atlanan, eklenen ya da yanlış aktarılan bilgileri listele. Özellikle niteleyici, sayı, tarih ve coğrafi ifade kayıplarına ("veri kaybı") dikkat et.
2. Terminoloji: Dışişleri Bakanlığı terminoloji listelerine uygun mu? İngiliz yazımı kullanılmalı (defence, organisation).
3. Dil bilgisi: özne-yüklem uyumu, article ("the", "a") kullanımı, zaman uyumu.
4. Üslup: resmî diplomatik metin üslubu.
5. Her hata için: benim ifadem → önerilen ifade → neden.
6. Düzeltilmiş tam çeviriyi ver.
7. Sonunda 100 üzerinden puan ve en önemli 3 gelişim noktamı yaz.
Geri bildirimi Türkçe yaz.`;
}

function istemMulakat(liste, metin) {
  const en = dil === "en";
  const sorular = liste.map((o, i) => `${i + 1}. ${o.ek ? (en ? "[follow-up] " : "[ek soru] ") : ""}${soruMetni(o.s, o.ek)}${o.ek ? "" : `\n   ${en ? "Elements of a strong answer" : "Güçlü cevabın unsurları"}: ${o.s.ipucu[en ? "en" : "tr"]}`}`).join("\n");
  const olcut = MULAKAT_OLCUT.map(o => o.ad[en ? "en" : "tr"]).join("; ");
  const sure = mulakat.cevapSn ? `${Math.round(mulakat.cevapSn)} ${en ? "seconds" : "saniye"}` : (en ? "unknown" : "bilinmiyor");
  if (en) return `You are a member of the interview panel for the Ministry of Foreign Affairs of the Republic of Türkiye (consular/specialist and career diplomat tracks). Assess my spoken answer(s) below as a real panel would.

QUESTION(S):
${sorular}

TOTAL SPEAKING TIME: ${sure}
MY ANSWER (transcript or summary):
"""
${metin.trim()}
"""

Rules for your assessment:
1. Score each criterion from 1 to 3 with a one-sentence reason: ${olcut}.
2. Did I answer directly in the first sentence? Where did I ramble or lose focus? Quote the exact spot.
3. Is Türkiye's position conveyed correctly and kept separate from my own commentary? Flag any factual error.
4. Show a stronger 60–90 second version of my answer (for structure, not to memorise), keeping my own experience where it is personal.
5. Ask two follow-up questions a real panel would ask next and tell me briefly how to handle each.
6. Finish with my three most important points to improve.`;
  return `Sen T.C. Dışişleri Bakanlığı Konsolosluk ve İhtisas Memurluğu (KİM) ve Meslek Memurluğu (MM) sözlü sınav jürisinin bir üyesisin. Aşağıdaki sözlü cevabımı gerçek bir jüri gibi değerlendir.

SORU(LAR):
${sorular}

TOPLAM KONUŞMA SÜRESİ: ${sure}
CEVABIM (yazıya dökümü ya da özeti):
"""
${metin.trim()}
"""

Değerlendirme kuralları:
1. Her ölçüte 1–3 arası puan ver ve tek cümleyle gerekçelendir: ${olcut}.
2. İlk cümlede doğrudan cevap verdim mi? Nerede uzattım ya da odağı kaybettim? Tam yerini alıntılayarak göster.
3. Türkiye'nin tutumunu doğru ve kendi yorumumdan ayrı aktardım mı? Bilgi hatası varsa belirt.
4. Cevabımın daha güçlü bir 60–90 saniyelik hâlini göster (ezber için değil, yapı için); kişisel sorularda benim deneyimimi koru.
5. Gerçek bir jürinin sıradaki soracağı iki ek soruyu sor ve her birini nasıl karşılamam gerektiğini kısaca söyle.
6. Sonunda en önemli 3 gelişim noktamı yaz.
Geri bildirimi Türkçe yaz.`;
}

// Panoya kopyala (eski tarayıcılar için yedek yöntemle)
async function panoyaKopyala(metin) {
  try { await navigator.clipboard.writeText(metin); return true; }
  catch (e) {
    const ta = document.createElement("textarea"); ta.value = metin; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    let tamam = false; try { tamam = document.execCommand("copy"); } catch (err) { tamam = false; }
    ta.remove(); return tamam;
  }
}
// Kopyalama sonrası bilgi kutusu: kopyalanamazsa metni gösterir, kullanıcı elle kopyalar
async function istemGoster(kutuId, istem) {
  const kutu = document.getElementById(kutuId);
  const tamam = await panoyaKopyala(istem);
  kutu.hidden = false;
  kutu.innerHTML = `
    <p><b>${tamam ? a("istemKopyalandi") : a("istemKopyalanamadi")}</b> ${a("istemNasil")}</p>
    <p><a class="dugme ikincil kucuk" href="${ISTEM_ADRES}" target="_blank" rel="noopener">${a("istemAiAc")} ↗</a></p>
    <details ${tamam ? "" : "open"}><summary>${a("istemGor")}</summary><textarea class="istem-metin" rows="10" readonly>${guvenli(istem)}</textarea></details>
    <p class="kunye">${a("istemNot")}</p>`;
}
const istemDugme = id => `<div class="istem-satir"><button class="dugme ikincil" id="${id}">✦ ${a("istemDugme")}</button><span class="pol-bolge">${a("istemAcik")}</span></div>`;

// ---------- GEMINI API DEĞERLENDİRME (YAZILI PRATİK, BYOK) ----------
// Kullanıcı kendi Google AI Studio anahtarını bu tarayıcıda (localStorage) saklar.
// İstek doğrudan Gemini Interactions API (v1) uç noktasına gider; store: false ile sunucuda tutulmaz.
const GEMINI_MODELLER = [
  { id: "gemini-helium", adAnahtar: "geminiModelHelium" },
  { id: "gemini-4-hydrogen", adAnahtar: "geminiModelHydrogen" },
  { id: "gemini-4-neon", adAnahtar: "geminiModelNeon" }
];
const GEMINI_VARSAYILAN_MODEL = "gemini-helium";
const GEMINI_ENDPOINT = "https://generativelanguage.googleapis.com/v1/interactions";
const GEMINI_ANAHTAR_DEPO = "tdp-gemini-anahtar";
const GEMINI_MODEL_DEPO = "tdp-gemini-model";

function geminiAnahtarOku() { try { return (localStorage.getItem(GEMINI_ANAHTAR_DEPO) || "").trim(); } catch (e) { return ""; } }
function geminiAnahtarYaz(v) { try { localStorage.setItem(GEMINI_ANAHTAR_DEPO, v.trim()); } catch (e) { /* yoksay */ } }
function geminiAnahtarSil() { try { localStorage.removeItem(GEMINI_ANAHTAR_DEPO); } catch (e) { /* yoksay */ } }
function geminiModelOku() {
  try {
    const m = (localStorage.getItem(GEMINI_MODEL_DEPO) || "").trim();
    if (GEMINI_MODELLER.some(x => x.id === m)) return m;
  } catch (e) { /* yoksay */ }
  return GEMINI_VARSAYILAN_MODEL;
}
function geminiModelYaz(m) {
  if (!GEMINI_MODELLER.some(x => x.id === m)) return;
  try { localStorage.setItem(GEMINI_MODEL_DEPO, m); } catch (e) { /* yoksay */ }
}
const geminiSonucAnahtar = () => "tdp-gemini-sonuc-" + taslakAnahtar();
function geminiSonucOku() { try { return localStorage.getItem(geminiSonucAnahtar()) || ""; } catch (e) { return ""; } }
function geminiSonucYaz(v) { try { localStorage.setItem(geminiSonucAnahtar(), v); } catch (e) { /* yoksay */ } }
function geminiSonucSil() { try { localStorage.removeItem(geminiSonucAnahtar()); } catch (e) { /* yoksay */ } }

// Modelin döndürdüğü Markdown metnini güvenli (XSS korumalı) HTML'ye çevirir
function markdownGuvenliHtml(metin) {
  const satirIci = s => s
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
  const satirlar = guvenli(String(metin || "")).replace(/\r\n/g, "\n").split("\n");
  const cikti = [];
  let liste = null; // "ul" | "ol" | null
  let para = [];
  const paraKapat = () => { if (para.length) { cikti.push(`<p>${para.join("<br>")}</p>`); para = []; } };
  const listeKapat = () => { if (liste) { cikti.push(`</${liste}>`); liste = null; } };
  for (const ham of satirlar) {
    const s = ham.trim();
    if (!s) { paraKapat(); listeKapat(); continue; }
    if (/^(-{3,}|\*{3,})$/.test(s)) { paraKapat(); listeKapat(); cikti.push("<hr>"); continue; }
    const baslik = s.match(/^(#{1,4})\s+(.+)$/);
    if (baslik) {
      paraKapat(); listeKapat();
      const duzey = Math.min(4, Math.max(2, baslik[1].length));
      cikti.push(`<h${duzey}>${satirIci(baslik[2])}</h${duzey}>`);
      continue;
    }
    const alinti = s.match(/^&gt;\s?(.*)$/);
    if (alinti) { paraKapat(); listeKapat(); cikti.push(`<blockquote>${satirIci(alinti[1])}</blockquote>`); continue; }
    const maddeSatir = s.match(/^[-*•]\s+(.+)$/);
    if (maddeSatir) {
      paraKapat();
      if (liste !== "ul") { listeKapat(); cikti.push("<ul>"); liste = "ul"; }
      cikti.push(`<li>${satirIci(maddeSatir[1])}</li>`);
      continue;
    }
    const siraliSatir = s.match(/^\d+[.)]\s+(.+)$/);
    if (siraliSatir) {
      paraKapat();
      if (liste !== "ol") { listeKapat(); cikti.push("<ol>"); liste = "ol"; }
      cikti.push(`<li>${satirIci(siraliSatir[1])}</li>`);
      continue;
    }
    listeKapat();
    para.push(satirIci(s));
  }
  paraKapat(); listeKapat();
  return cikti.join("");
}

// Interactions API yanıt nesnesinden (steps[]) son model metnini çıkarır
function geminiAdimMetni(etkilesim) {
  if (!etkilesim || !Array.isArray(etkilesim.steps)) return "";
  const parcalar = [];
  for (const adim of etkilesim.steps) {
    if (adim && adim.type === "model_output" && Array.isArray(adim.content)) {
      for (const ic of adim.content) if (ic && ic.type === "text" && ic.text) parcalar.push(ic.text);
    }
  }
  return parcalar.join("");
}

function geminiHataMesaji(status, veri) {
  const detay = (veri && veri.error && veri.error.message) ? String(veri.error.message).trim() : "";
  const ek = detay ? ` (${detay.slice(0, 220)})` : "";
  if (status === 401 || status === 403) return a("geminiHataYetki") + ek;
  if (status === 429) return a("geminiHataKota") + ek;
  return `${a("geminiHataGenel")} (${status})${detay ? ": " + detay.slice(0, 220) : ""}`;
}

async function geminiBaglantiTest(anahtar, model) {
  const temizAnahtar = String(anahtar || "").trim();
  if (!temizAnahtar) throw new Error(a("geminiAnahtarBos"));
  const seciliModel = GEMINI_MODELLER.some(x => x.id === model) ? model : geminiModelOku();
  let cevap;
  try {
    cevap = await fetch(GEMINI_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": temizAnahtar
      },
      body: JSON.stringify({
        model: seciliModel,
        input: "Reply with OK.",
        store: false,
        stream: false
      })
    });
  } catch (err) {
    throw new Error(a("geminiHataAg"));
  }
  if (!cevap.ok) {
    let veri = null;
    try { veri = await cevap.json(); } catch (e) { /* yoksay */ }
    throw new Error(geminiHataMesaji(cevap.status, veri));
  }
  let veri = null;
  try { veri = await cevap.json(); } catch (e) { /* yoksay */ }
  const yanit = geminiAdimMetni(veri);
  return { ok: true, model: seciliModel, yanit };
}

async function geminiDegerlendir(istem, { onMetin, signal }) {
  const anahtar = geminiAnahtarOku();
  if (!anahtar) throw new Error(a("geminiAnahtarBos"));
  const model = geminiModelOku();
  let cevap;
  try {
    cevap = await fetch(GEMINI_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": anahtar,
        "Accept": "text/event-stream"
      },
      body: JSON.stringify({
        model,
        input: istem,
        store: false,
        stream: true
      }),
      signal
    });
  } catch (err) {
    if (err && err.name === "AbortError") throw err;
    throw new Error(a("geminiHataAg"));
  }
  if (!cevap.ok) {
    let veri = null;
    try { veri = await cevap.json(); } catch (e) { /* yoksay */ }
    throw new Error(geminiHataMesaji(cevap.status, veri));
  }
  const tur = cevap.headers.get("content-type") || "";
  if (!tur.includes("text/event-stream") || !cevap.body) {
    const veri = await cevap.json();
    const metin = geminiAdimMetni(veri);
    if (!metin) throw new Error(a("geminiHataGenel"));
    onMetin(metin);
    return metin;
  }
  const okuyucu = cevap.body.getReader();
  const cozu = new TextDecoder("utf-8");
  let tampon = "";
  let biriken = "";
  const blokIsle = blok => {
    const veriSatirlari = blok.split(/\r?\n/).filter(s => s.startsWith("data:")).map(s => s.slice(5).trimStart());
    if (!veriSatirlari.length) return;
    const ham = veriSatirlari.join("\n").trim();
    if (!ham || ham === "[DONE]") return;
    let ev;
    try { ev = JSON.parse(ham); } catch (e) { return; }
    if (ev.event_type === "error" || ev.error) {
      const m = (ev.error && ev.error.message) || ev.message || a("geminiHataGenel");
      throw new Error(m);
    }
    if (ev.event_type === "step.start" && ev.step && ev.step.type === "model_output" && Array.isArray(ev.step.content)) {
      for (const ic of ev.step.content) {
        if (ic && ic.type === "text" && ic.text) { biriken += ic.text; onMetin(biriken); }
      }
    } else if (ev.event_type === "step.delta" && ev.delta && ev.delta.type === "text" && ev.delta.text) {
      biriken += ev.delta.text;
      onMetin(biriken);
    } else if (ev.event_type === "interaction.completed" && !biriken && ev.interaction) {
      const yedek = geminiAdimMetni(ev.interaction);
      if (yedek) { biriken = yedek; onMetin(biriken); }
    }
  };
  while (true) {
    const { done, value } = await okuyucu.read();
    if (done) break;
    tampon += cozu.decode(value, { stream: true });
    const bloklar = tampon.split(/\r?\n\r?\n/);
    tampon = bloklar.pop() || "";
    for (const b of bloklar) blokIsle(b);
  }
  tampon += cozu.decode();
  if (tampon.trim()) blokIsle(tampon);
  if (!biriken.trim()) throw new Error(a("geminiHataGenel"));
  return biriken;
}

const geminiOturum = {
  yazi: { ayarAcik: false, ayarMesaj: "", ayarHata: false, testSuruyor: false, yukleniyor: false, hata: "", abort: null },
  mulakat: { ayarAcik: false, ayarMesaj: "", ayarHata: false, testSuruyor: false, yukleniyor: false, hata: "", abort: null }
};

function geminiDurdur(bolum) {
  const dur = geminiOturum[bolum];
  if (!dur) return;
  if (dur.abort) { dur.abort.abort(); dur.abort = null; }
  dur.yukleniyor = false;
}

function geminiCubukHtml(bolum, kopyalaId) {
  const dur = geminiOturum[bolum];
  const bagli = Boolean(geminiAnahtarOku());
  return `
    <div class="gemini-cubuk">
      <button class="dugme" data-gemini-calistir="${bolum}" type="button" ${dur.yukleniyor ? "disabled" : ""}>✦ ${a("geminiDugme")}</button>
      <button class="dugme ikincil" id="${kopyalaId}" type="button">${a("istemDugme")}</button>
      <button class="dugme ikincil gemini-ayar-btn ${bagli ? "bagli" : ""}" data-gemini-ayar-dugme="${bolum}" type="button" aria-expanded="${dur.ayarAcik}">⚙ ${bagli ? a("geminiBagli") : a("geminiAnahtarYok")}</button>
    </div>`;
}

function geminiAyarHtml(bolum) {
  const dur = geminiOturum[bolum];
  if (!dur.ayarAcik) return "";
  const kayitli = geminiAnahtarOku();
  const seciliModel = geminiModelOku();
  const mesaj = dur.ayarMesaj
    ? `<p class="gemini-ayar-mesaj ${dur.ayarHata ? "hata" : ""}">${guvenli(dur.ayarMesaj)}</p>` : "";
  return `
    <div class="gemini-ayar" id="${bolum}-gemini-ayar">
      <h4>${a("geminiAnahtarBaslik")}</h4>
      <div class="gemini-ayar-satir">
        <input type="password" id="${bolum}-gemini-anahtar" value="${guvenli(kayitli)}" placeholder="${guvenli(a("geminiAnahtarPh"))}" autocomplete="off" spellcheck="false">
        <button class="dugme kucuk" data-gemini-kaydet="${bolum}" type="button">${a("geminiKaydet")}</button>
        <button class="dugme ikincil kucuk" data-gemini-test="${bolum}" type="button" ${dur.testSuruyor ? "disabled" : ""}>${a("geminiTestEt")}</button>
        ${kayitli ? `<button class="dugme ikincil kucuk" data-gemini-sil="${bolum}" type="button">${a("geminiSil")}</button>` : ""}
      </div>
      <label class="gemini-model-satir"><span>${a("geminiModelEtiket")}:</span>
        <select id="${bolum}-gemini-model" data-gemini-model="${bolum}">${GEMINI_MODELLER.map(m => `<option value="${m.id}" ${m.id === seciliModel ? "selected" : ""}>${guvenli(a(m.adAnahtar))}</option>`).join("")}</select>
      </label>
      ${mesaj}
      <p><a class="kaynak" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">${a("geminiAnahtarAl")} ↗</a></p>
      <p class="kunye">${a("geminiGizlilik")}</p>
    </div>`;
}

function geminiSonucHtml(bolum, kayitli) {
  const dur = geminiOturum[bolum];
  const model = geminiModelOku();
  if (!kayitli && !dur.yukleniyor && !dur.hata) return `<div class="gemini-sonuc" id="${bolum}-gemini-sonuc" hidden></div>`;
  const araclar = dur.yukleniyor
    ? `<button class="dugme ikincil kucuk" data-gemini-durdur="${bolum}" type="button">${a("geminiDurdur")}</button>`
    : (kayitli
      ? `<button class="dugme ikincil kucuk" data-gemini-kopyala="${bolum}" type="button">${a("geminiKopyala")}</button><button class="dugme ikincil kucuk" data-gemini-temizle="${bolum}" type="button">${a("geminiTemizle")}</button>`
      : `<button class="dugme ikincil kucuk" data-gemini-temizle="${bolum}" type="button">${a("geminiKapat")}</button>`);
  const altAraclar = (!dur.yukleniyor && kayitli)
    ? `<div class="gemini-sonuc-alt"><button class="dugme ikincil kucuk" data-gemini-kopyala="${bolum}" type="button">${a("geminiKopyala")}</button><button class="dugme ikincil kucuk" data-gemini-temizle="${bolum}" type="button">${a("geminiTemizle")}</button></div>`
    : "";
  return `
    <div class="gemini-sonuc" id="${bolum}-gemini-sonuc" aria-live="polite">
      <div class="gemini-sonuc-ust">
        <h3>✦ ${a("geminiBaslik")} <span class="gemini-model-etiket">${guvenli(model)}</span></h3>
        <div class="gemini-sonuc-arac">${araclar}</div>
      </div>
      ${dur.yukleniyor ? `<p class="gemini-durum" id="${bolum}-gemini-durum">${guvenli(a("geminiCalisiyor").replace("{model}", model))}</p>` : ""}
      ${dur.hata ? `<p class="gemini-hata" role="alert">${guvenli(dur.hata)}</p>` : ""}
      <div class="gemini-metin" id="${bolum}-gemini-metin">${kayitli ? markdownGuvenliHtml(kayitli) : ""}</div>
      ${altAraclar}
      ${kayitli ? `<p class="kunye">${a("geminiUyari")}</p>` : ""}
    </div>`;
}

// Yazılı Pratik ve Mülakat için ortak Gemini olay yöneticisi
function geminiClickIsle(e, bolum, cfg) {
  const dur = geminiOturum[bolum];
  if (e.target.closest(`[data-gemini-ayar-dugme="${bolum}"]`)) {
    dur.ayarAcik = !dur.ayarAcik;
    dur.ayarMesaj = ""; dur.ayarHata = false;
    cfg.yenidenCiz();
    if (dur.ayarAcik) { const g = document.getElementById(`${bolum}-gemini-anahtar`); if (g) g.focus(); }
    return true;
  }
  if (e.target.closest(`[data-gemini-kaydet="${bolum}"]`)) {
    const g = document.getElementById(`${bolum}-gemini-anahtar`);
    const deger = g ? g.value.trim() : "";
    if (!deger) { dur.ayarMesaj = a("geminiAnahtarBos"); dur.ayarHata = true; cfg.yenidenCiz(); return true; }
    geminiAnahtarYaz(deger);
    dur.ayarMesaj = a("geminiKaydedildi"); dur.ayarHata = false; dur.hata = "";
    cfg.yenidenCiz(); return true;
  }
  if (e.target.closest(`[data-gemini-test="${bolum}"]`)) {
    const g = document.getElementById(`${bolum}-gemini-anahtar`);
    const deger = (g ? g.value.trim() : "") || geminiAnahtarOku();
    if (!deger) { dur.ayarMesaj = a("geminiAnahtarBos"); dur.ayarHata = true; cfg.yenidenCiz(); return true; }
    const model = geminiModelOku();
    dur.testSuruyor = true;
    dur.ayarMesaj = a("geminiTestSuruyor"); dur.ayarHata = false;
    cfg.yenidenCiz();
    geminiBaglantiTest(deger, model).then(() => {
      dur.testSuruyor = false;
      dur.ayarMesaj = a("geminiTestBasarili").replace("{model}", model);
      dur.ayarHata = false;
      cfg.yenidenCiz();
    }).catch(err => {
      dur.testSuruyor = false;
      dur.ayarMesaj = (err && err.message) ? err.message : a("geminiHataGenel");
      dur.ayarHata = true;
      cfg.yenidenCiz();
    });
    return true;
  }
  if (e.target.closest(`[data-gemini-sil="${bolum}"]`)) {
    geminiAnahtarSil();
    dur.ayarMesaj = a("geminiSilindi"); dur.ayarHata = false;
    cfg.yenidenCiz(); return true;
  }
  if (e.target.closest(`[data-gemini-durdur="${bolum}"]`)) {
    geminiDurdur(bolum);
    dur.hata = a("geminiDurduruldu");
    cfg.yenidenCiz(); return true;
  }
  if (e.target.closest(`[data-gemini-temizle="${bolum}"]`)) {
    geminiDurdur(bolum);
    cfg.sonucSil();
    dur.hata = "";
    cfg.yenidenCiz(); return true;
  }
  const kopyalaBtn = e.target.closest(`[data-gemini-kopyala="${bolum}"]`);
  if (kopyalaBtn) {
    const kayitli = cfg.sonucOku();
    if (kayitli) panoyaKopyala(kayitli).then(tamam => {
      if (tamam) { kopyalaBtn.textContent = a("geminiKopyalandi"); setTimeout(() => { if (kopyalaBtn) kopyalaBtn.textContent = a("geminiKopyala"); }, 1800); }
    });
    return true;
  }
  if (e.target.closest(`[data-gemini-calistir="${bolum}"]`)) {
    const metin = cfg.metinAl();
    if (kelimeSay(metin) < cfg.enAz) {
      dur.hata = cfg.kisaMesaj();
      cfg.yenidenCiz(); return true;
    }
    if (!geminiAnahtarOku()) {
      dur.ayarAcik = true;
      dur.ayarMesaj = a("geminiAnahtarBos"); dur.ayarHata = true;
      cfg.yenidenCiz();
      const g = document.getElementById(`${bolum}-gemini-anahtar`); if (g) g.focus();
      return true;
    }
    const istem = cfg.istemKur(metin);
    geminiDurdur(bolum);
    const ac = new AbortController();
    const hedefAnahtar = cfg.hedefAnahtar();
    dur.abort = ac;
    dur.yukleniyor = true;
    dur.hata = "";
    dur.ayarAcik = false;
    cfg.sonucSil();
    cfg.yenidenCiz();
    geminiDegerlendir(istem, {
      signal: ac.signal,
      onMetin: parca => {
        if (cfg.hedefAnahtar() !== hedefAnahtar || dur.abort !== ac) return;
        const kutu = document.getElementById(`${bolum}-gemini-metin`);
        if (kutu) kutu.innerHTML = markdownGuvenliHtml(parca);
      }
    }).then(sonuc => {
      if (dur.abort !== ac) return;
      dur.abort = null;
      dur.yukleniyor = false;
      cfg.sonucYaz(sonuc, hedefAnahtar);
      if (cfg.hedefAnahtar() === hedefAnahtar) cfg.yenidenCiz();
    }).catch(err => {
      if (dur.abort !== ac) return;
      dur.abort = null;
      dur.yukleniyor = false;
      if (err && err.name === "AbortError") return;
      dur.hata = (err && err.message) ? err.message : a("geminiHataGenel");
      if (cfg.hedefAnahtar() === hedefAnahtar) cfg.yenidenCiz();
    });
    return true;
  }
  return false;
}

// ---------- YAZILI PRATİK ----------
// ozel: Çıkmış Sorular arşivinden açılan sorunun sırası (yoksa null)
const yazili = { mod: "kompozisyon", komp: 0, cev: 0, ozel: null, kalan: 0, saat: null, sureDk: 45, ipucu: false, kontrol: false };
const taslakAnahtar = () => yazili.mod === "kompozisyon" && yazili.ozel !== null
  ? `tdp-taslak-arsiv-${ARSIV[yazili.ozel].yil}-${sade(ARSIV[yazili.ozel].konu.tr).slice(0, 40)}`
  : `tdp-taslak-${yazili.mod}-${yazili.mod === "kompozisyon" ? yazili.komp : yazili.cev}`;
// Arşivdeki bir soruyu kompozisyon görevine çevirir
function ozelKompozisyon(i) {
  const s = ARSIV[i];
  const pol = s.politika ? POLITIKALAR.find(p => p.id === s.politika) : null;
  const ipucu = d => [ARAYUZ[d].arsivOzelIpucu,
    ARAYUZ[d].arsivTemaIpucu + ": " + s.temalar.map(k => ARSIV_TEMALAR[k][d]).join(", "),
    ...(pol ? [pol.sinavIpucu[d]] : [])];
  return {
    konu: s.politika || "",
    soru: { tr: s.konu.tr + ". " + ARAYUZ.tr.arsivOzelGorev, en: s.konu.en + ". " + ARAYUZ.en.arsivOzelGorev },
    ipuclari: { tr: ipucu("tr"), en: ipucu("en") }
  };
}
function taslakOku() { try { return localStorage.getItem(taslakAnahtar()) || ""; } catch (e) { return ""; } }
function taslakYaz(v) { try { localStorage.setItem(taslakAnahtar(), v); } catch (e) { /* yoksay */ } }
const kelimeSay = v => (v.trim().match(/\S+/g) || []).length;
const sureYazi = sn => `${Math.floor(sn / 60)}:${String(sn % 60).padStart(2, "0")}`;

function yaziliCiz() {
  document.querySelectorAll("#yazili-mod .cip").forEach(c => c.classList.toggle("aktif", c.dataset.mod === yazili.mod));
  const alan = document.getElementById("yazili-alan");
  const sayac = `
    <div class="yazi-sayac">
      <label>${a("sure")}: <select id="yazi-sure">${[20, 30, 45, 60].map(d => `<option value="${d}" ${d === yazili.sureDk ? "selected" : ""}>${d} ${a("dk")}</option>`).join("")}</select></label>
      <span class="sayac kucuk" id="yazi-kalan">${sureYazi(yazili.kalan || yazili.sureDk * 60)}</span>
      <button class="dugme ikincil" id="yazi-basla" type="button">${yazili.saat ? a("durdur2") : a("baslat")}</button>
      <span class="pol-bolge" id="yazi-kelime"></span>
      <button class="dugme ikincil kucuk yazi-temizle-btn" id="yazi-temizle" type="button">${a("yaziTemizle")}</button>
    </div>`;
  if (yazili.mod === "kompozisyon") {
    const k = yazili.ozel !== null ? ozelKompozisyon(yazili.ozel) : KOMPOZISYON[yazili.komp];
    const pol = POLITIKALAR.find(p => p.id === k.konu);
    const ozelSecenek = yazili.ozel !== null
      ? `<option value="ozel" selected>★ ${a("arsivOzelSecenek")} (${guvenli(arsivYil(ARSIV[yazili.ozel].yil))} · ${a("arsiv_" + ARSIV[yazili.ozel].sinav)})</option>` : "";
    alan.innerHTML = `
      <label class="secim-satir">${a("kompSec")}: <select id="komp-sec">${ozelSecenek}${KOMPOZISYON.map((x, i) => `<option value="${i}" ${yazili.ozel === null && i === yazili.komp ? "selected" : ""}>${i + 1}. ${guvenli(t(POLITIKALAR.find(p => p.id === x.konu).baslik))}</option>`).join("")}</select></label>
      <div class="yazi-izgara">
        <div class="kutu">
          <p class="quiz-soru">${guvenli(t(k.soru))}</p>
          ${sayac}
          <textarea id="yazi-metin" rows="16" placeholder="${guvenli(a("kompYaz"))}">${guvenli(taslakOku())}</textarea>
          ${geminiCubukHtml("yazi", "istem-komp")}
          ${geminiAyarHtml("yazi")}
          ${geminiSonucHtml("yazi", geminiSonucOku())}
          <div class="istem-kutu" id="istem-kutu" hidden></div>
        </div>
        <aside>
          <div class="kutu"><h3>${a("kompCerceve")}</h3><ol class="cerceve-liste">${CERCEVE.map(c => `<li>${guvenli(t(c))}</li>`).join("")}</ol></div>
          <div class="kutu ipucu-kutu"><h3>${a("kompIpuclari")}</h3>
            ${yazili.ipucu ? `<ul>${k.ipuclari[dil].map(x => `<li>${guvenli(x)}</li>`).join("")}</ul>` : `<button class="dugme ikincil" id="komp-ipucu">${a("kompIpucuGoster")}</button>`}
            ${pol ? `<p><a class="kaynak" href="#politikalar" data-dosya-ac="${pol.id}">${a("ilgiliDosya")}</a></p>` : ""}</div>
        </aside>
      </div>`;
  } else {
    const c = CEVIRI[yazili.cev];
    const metin = taslakOku();
    const kontrol = yazili.kontrol ? `
      <div class="kutu">
        <h3>${a("cevModel")}</h3><p class="model-ceviri">${guvenli(c.model)}</p>
        <h3>${a("cevTerim")}</h3>
        <ul class="terim-liste">${c.terimler.map(tm => { const var_ = metin.toLowerCase().includes(tm.toLowerCase());
          return `<li class="${var_ ? "var" : "yok"}">${var_ ? "✓" : "✗"} <b>${guvenli(tm)}</b> <small>${var_ ? a("cevBulundu") : a("cevYok")}</small></li>`; }).join("")}</ul>
        <p class="pol-bolge">${a("cevNot")}</p>
      </div>` : "";
    alan.innerHTML = `
      <label class="secim-satir">${a("cevSec")}: <select id="cev-sec">${CEVIRI.map((x, i) => `<option value="${i}" ${i === yazili.cev ? "selected" : ""}>${i + 1}. ${guvenli(t(x.baslik))}</option>`).join("")}</select></label>
      <div class="kutu">
        <h3>${a("cevKaynak")}</h3><p class="kaynak-metin">${guvenli(c.tr)}</p>
        ${sayac}
        <textarea id="yazi-metin" rows="7" placeholder="${guvenli(a("cevYaz"))}">${guvenli(metin)}</textarea>
        <div class="dugmeler"><button class="dugme" id="cev-kontrol">${a("cevKontrol")}</button></div>
        ${geminiCubukHtml("yazi", "istem-cev")}
        ${geminiAyarHtml("yazi")}
        ${geminiSonucHtml("yazi", geminiSonucOku())}
        <div class="istem-kutu" id="istem-kutu" hidden></div>
      </div>
      ${kontrol}`;
  }
  const ta = document.getElementById("yazi-metin");
  const temizleBtn = document.getElementById("yazi-temizle");
  const kelimeGuncelle = () => {
    document.getElementById("yazi-kelime").textContent = `${kelimeSay(ta.value)} ${a("kelime")}`;
    if (temizleBtn) temizleBtn.disabled = !ta.value.trim() && !geminiSonucOku() && !geminiOturum.yazi.hata && !yazili.kalan;
  };
  kelimeGuncelle();
  ta.oninput = () => { taslakYaz(ta.value); kelimeGuncelle(); };
}

function yaziSaatDurdur() { clearInterval(yazili.saat); yazili.saat = null; }
document.getElementById("yazili").addEventListener("click", e => {
  const mod = e.target.closest("[data-mod]");
  if (mod) { geminiDurdur("yazi"); geminiOturum.yazi.hata = ""; yazili.mod = mod.dataset.mod; yazili.kontrol = false; yazili.ipucu = false; yaziSaatDurdur(); yazili.kalan = 0; yaziliCiz(); return; }
  if (e.target.id === "komp-ipucu") { yazili.ipucu = true; yaziliCiz(); return; }
  if (e.target.id === "cev-kontrol") { yazili.kontrol = true; yaziliCiz(); return; }
  if (e.target.id === "yazi-temizle") {
    const ta = document.getElementById("yazi-metin");
    const bos = !(ta && ta.value.trim()) && !geminiSonucOku() && !geminiOturum.yazi.hata && !yazili.kalan;
    if (bos) return;
    if (ta && ta.value.trim() && !confirm(a("yaziTemizleOnay"))) return;
    geminiDurdur("yazi");
    taslakYaz("");
    geminiSonucSil();
    geminiOturum.yazi.hata = "";
    yazili.kontrol = false;
    yaziSaatDurdur();
    yazili.kalan = 0;
    yaziliCiz();
    return;
  }
  const enAzYazi = yazili.mod === "kompozisyon" ? 20 : 10;
  if (geminiClickIsle(e, "yazi", {
    metinAl: () => { const el = document.getElementById("yazi-metin"); return el ? el.value : ""; },
    enAz: enAzYazi,
    kisaMesaj: () => a("istemKisa").replace("20", enAzYazi),
    istemKur: metin => yazili.mod === "kompozisyon"
      ? istemKompozisyon(yazili.ozel !== null ? ozelKompozisyon(yazili.ozel) : KOMPOZISYON[yazili.komp], metin)
      : istemCeviri(CEVIRI[yazili.cev], metin),
    sonucOku: () => geminiSonucOku(),
    sonucYaz: (sonuc, hedefAnahtar) => { try { localStorage.setItem("tdp-gemini-sonuc-" + hedefAnahtar, sonuc); } catch (err) { /* yoksay */ } },
    sonucSil: () => geminiSonucSil(),
    hedefAnahtar: () => taslakAnahtar(),
    yenidenCiz: () => yaziliCiz()
  })) return;
  if (e.target.closest("#istem-komp, #istem-cev")) {
    const metin = document.getElementById("yazi-metin").value;
    const enAz = yazili.mod === "kompozisyon" ? 20 : 10;
    if (kelimeSay(metin) < enAz) { const k = document.getElementById("istem-kutu"); k.hidden = false; k.innerHTML = `<p>${a("istemKisa").replace("20", enAz)}</p>`; return; }
    const istem = yazili.mod === "kompozisyon"
      ? istemKompozisyon(yazili.ozel !== null ? ozelKompozisyon(yazili.ozel) : KOMPOZISYON[yazili.komp], metin)
      : istemCeviri(CEVIRI[yazili.cev], metin);
    istemGoster("istem-kutu", istem); return;
  }
  const dosya = e.target.closest("[data-dosya-ac]");
  if (dosya) { e.preventDefault(); dosyaAc(dosya.dataset.dosyaAc); return; }
  if (e.target.id === "yazi-basla") {
    if (yazili.saat) { yaziSaatDurdur(); e.target.textContent = a("baslat"); return; }
    if (!yazili.kalan) yazili.kalan = yazili.sureDk * 60;
    e.target.textContent = a("durdur2");
    yazili.saat = setInterval(() => {
      yazili.kalan = Math.max(0, yazili.kalan - 1);
      const el = document.getElementById("yazi-kalan");
      if (el) { el.textContent = sureYazi(yazili.kalan); el.classList.toggle("bitti", yazili.kalan === 0); }
      if (!yazili.kalan) yaziSaatDurdur();
    }, 1000);
  }
});
document.getElementById("yazili").addEventListener("change", e => {
  if (e.target.id === "komp-sec" && e.target.value !== "ozel") { geminiDurdur("yazi"); geminiOturum.yazi.hata = ""; yazili.komp = Number(e.target.value); yazili.ozel = null; yazili.ipucu = false; yaziliCiz(); }
  if (e.target.id === "cev-sec") { geminiDurdur("yazi"); geminiOturum.yazi.hata = ""; yazili.cev = Number(e.target.value); yazili.kontrol = false; yaziliCiz(); }
  if (e.target.id === "yazi-sure") { yazili.sureDk = Number(e.target.value); yaziSaatDurdur(); yazili.kalan = 0; yaziliCiz(); }
  if (e.target.dataset.geminiModel === "yazi") { geminiModelYaz(e.target.value); geminiOturum.yazi.hata = ""; geminiOturum.yazi.ayarMesaj = ""; geminiOturum.yazi.ayarHata = false; yaziliCiz(); }
});
document.getElementById("yazili").addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.id === "yazi-gemini-anahtar") {
    e.preventDefault();
    const btn = document.querySelector('[data-gemini-kaydet="yazi"]');
    if (btn) btn.click();
  }
});

// ---------- SÖZLÜK ----------
// Büyük dosya (veri/sozluk.js) sadece bu sekme açılınca yüklenir: sayfa hızlı açılsın diye.
const SOZLUK_SAYFA = 100; // bir seferde gösterilen terim sayısı
const sozluk = { yuklendi: false, alan: "hepsi", sorgu: "", harf: null, goster: SOZLUK_SAYFA };
function sozlukYukle() {
  if (sozluk.yuklendi || document.getElementById("sozluk-betik")) { sozlukCiz(); return; }
  document.getElementById("sozluk-durum").textContent = a("sozlukYukleniyor");
  const b = document.createElement("script");
  b.id = "sozluk-betik"; b.src = "veri/sozluk.js";
  b.onload = () => { sozluk.yuklendi = true; sozlukCiz(); };
  document.body.appendChild(b);
}
// Türkçe karakterleri sadeleştirerek arama (ı/i, ş/s gibi farklar sonuç kaçırmasın)
const sade = v => v.toLocaleLowerCase("tr").replace(/[ıi̇]/g, "i").replace(/ş/g, "s").replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ö/g, "o").replace(/ç/g, "c").replace(/[âà]/g, "a").replace(/[îí]/g, "i").replace(/[ûú]/g, "u");
// Terimin baş harfi (parantez, tırnak gibi işaretler atlanır): "(deniz) geçiş" → "D"
const basHarf = metin => { const m = metin.match(/[A-Za-zÇĞİÖŞÜçğıöşüÂÎÛâîû]/); return m ? m[0].toLocaleUpperCase("tr").replace("Â", "A").replace("Î", "İ").replace("Û", "U") : "#"; };
const HARF_SIRA = "ABCÇDEFGĞHIİJKLMNOÖPQRSŞTUÜVWXYZ#";
function sozlukCiz() {
  const giris = document.querySelector("#sozluk .giris");
  if (!sozluk.yuklendi) return;
  if (!sozluk.harfler) {
    // Bir kez Türk alfabesine göre sırala (ç, ğ, ı, ö, ş, ü doğru yerde dursun)
    SOZLUK.sort((x, y) => x[0].localeCompare(y[0], "tr", { sensitivity: "base" }));
    sozluk.sadeListe = SOZLUK.map(r => sade(r[0]) + "|" + sade(r[1]));
    sozluk.harfler = SOZLUK.map(r => basHarf(r[0]));
  }
  const sayiYaz = n => n.toLocaleString(dil === "tr" ? "tr-TR" : "en-GB");
  giris.textContent = a("sozlukGiris").replace("{sayi}", sayiYaz(SOZLUK.length));
  const alanlar = ["hepsi", "ui", "hukuk", "deniz", "goc", "ekonomi", "askeri", "kolluk", "vatandaslik", "kultur"];
  document.getElementById("sozluk-filtre").innerHTML = alanlar.map(x =>
    `<button class="cip ${x === sozluk.alan ? "aktif" : ""}" data-alan="${x}">${x === "hepsi" ? a("tumAlanlar") : a("alan_" + x)}</button>`).join("");
  const q = sade(sozluk.sorgu.trim());
  const durum = document.getElementById("sozluk-durum");
  const sonucEl = document.getElementById("sozluk-sonuc");
  const harfEl = document.getElementById("sozluk-harfler");
  const alanUygun = i => sozluk.alan === "hepsi" || SOZLUK[i][2] === sozluk.alan;
  let bulunan = [];

  if (q.length < 2) {
    // GÖZ ATMA MODU: arama yokken terimler alfabetik listelenir; harf çubuğuyla atlanır
    const mevcut = new Set();
    for (let i = 0; i < SOZLUK.length; i++) if (alanUygun(i)) mevcut.add(sozluk.harfler[i]);
    if (sozluk.harf && !mevcut.has(sozluk.harf)) sozluk.harf = null;
    harfEl.hidden = false;
    harfEl.innerHTML = `<button class="${!sozluk.harf ? "aktif" : ""}" data-harf="">${a("sozlukHarfHepsi")}</button>` +
      [...HARF_SIRA].filter(h => mevcut.has(h)).map(h => `<button class="${sozluk.harf === h ? "aktif" : ""}" data-harf="${h}">${h}</button>`).join("");
    for (let i = 0; i < SOZLUK.length; i++) if (alanUygun(i) && (!sozluk.harf || sozluk.harfler[i] === sozluk.harf)) bulunan.push(SOZLUK[i]);
    durum.textContent = a("sozlukListe").replace("{sayi}", sayiYaz(bulunan.length));
  } else {
    harfEl.hidden = true;
    for (let i = 0; i < SOZLUK.length; i++) if (alanUygun(i) && sozluk.sadeListe[i].includes(q)) bulunan.push(SOZLUK[i]);
    // Tam eşleşme ve baştan eşleşme üstte
    const puan = r => { const tr = sade(r[0]), en = sade(r[1]); return (tr === q || en === q) ? 0 : (tr.startsWith(q) || en.startsWith(q)) ? 1 : 2; };
    bulunan.sort((x, y) => puan(x) - puan(y) || x[0].length - y[0].length);
    durum.textContent = a("sozlukSonuc").replace("{sayi}", sayiYaz(bulunan.length));
  }
  const vurgula = metin => {
    if (q.length < 2) return guvenli(metin);
    const sm = sade(metin); const i = sm.indexOf(q);
    if (i < 0) return guvenli(metin);
    return guvenli(metin.slice(0, i)) + "<mark>" + guvenli(metin.slice(i, i + q.length)) + "</mark>" + guvenli(metin.slice(i + q.length));
  };
  const gosterilen = bulunan.slice(0, sozluk.goster);
  sonucEl.innerHTML = gosterilen.map(r =>
    `<div class="sozluk-satir"><span class="tr">${vurgula(r[0])}</span><span class="en">${vurgula(r[1])}${r[3] ? ` <em class="soz-isaret" title="${guvenli(a(r[3] === 1 ? "sozlukTamamAcik" : "sozlukEksikAcik"))}">${a(r[3] === 1 ? "sozlukTamam" : "sozlukEksik")}</em>` : ""}</span><small>${a("alan_" + r[2])}</small></div>`).join("") +
    (bulunan.length > gosterilen.length
      ? `<div class="sozluk-daha"><span class="pol-bolge">${a("sozlukGosterilen").replace("{n}", sayiYaz(gosterilen.length)).replace("{sayi}", sayiYaz(bulunan.length))}</span><button class="dugme ikincil" id="sozluk-daha">${a("sozlukDahaFazla")}</button></div>` : "") +
    (bulunan.length ? `<p class="kunye sozluk-not">${a("sozlukNot")}</p>` : `<p class="pol-bolge sozluk-not">${a("araYok")}</p>`);
}
document.getElementById("sozluk-ara").addEventListener("input", e => { sozluk.sorgu = e.target.value; sozluk.goster = SOZLUK_SAYFA; sozlukCiz(); });
document.getElementById("sozluk-filtre").addEventListener("click", e => {
  const b = e.target.closest("[data-alan]"); if (!b) return;
  sozluk.alan = b.dataset.alan; sozluk.goster = SOZLUK_SAYFA; sozlukCiz();
});
document.getElementById("sozluk-harfler").addEventListener("click", e => {
  const b = e.target.closest("[data-harf]"); if (!b) return;
  sozluk.harf = b.dataset.harf || null; sozluk.goster = SOZLUK_SAYFA; sozlukCiz();
});
document.getElementById("sozluk-sonuc").addEventListener("click", e => {
  if (e.target.id === "sozluk-daha") { sozluk.goster += SOZLUK_SAYFA; sozlukCiz(); }
});

// ---------- SINAV REHBERİ ----------
function sinavCiz() {
  const S = SINAV_YAPISI;
  document.getElementById("sinav-alan").innerHTML = `
    <p class="giris"><b>${a("sinavKaynak")}:</b> ${guvenli(t(S.kaynakTarih))}</p>
    <div class="sinav-asamalar">
      ${S.asamalar.map(as => `<div class="kutu"><h2>${guvenli(t(as.baslik))}</h2><ul>${as.maddeler.map(m => `<li>${guvenli(t(m))}</li>`).join("")}</ul></div>`).join("")}
    </div>
    <div class="iki-sutun">
      <div class="kutu"><h2>${a("sinavKurallar")}</h2><ul>${S.kurallar.map(m => `<li>${guvenli(t(m))}</li>`).join("")}</ul></div>
      <div class="kutu"><h2>${a("sinavOrnek")}</h2><p>${guvenli(t(S.ornekSorular))}</p>
        <div class="dugmeler"><a class="dugme" href="#yazili">${a("sinavPratik")}: ${a("modKompozisyon")}</a><a class="dugme ikincil" href="#mulakat">${a("menuMulakat")}</a></div></div>
    </div>
    <div class="kutu"><h2>${a("sinavKaynaklar")}</h2><ul class="belge-liste">${S.kaynaklar.map(k => `<li><a href="${guvenli(k.url)}" target="_blank" rel="noopener">${guvenli(t(k.ad))} ↗</a></li>`).join("")}</ul>
      <p class="pol-bolge">${a("sinavUyari")}</p></div>`;
}

// ---------- ORTAK: sekmeye git, sonra bir iş yap ----------
// Benzetme: Asansöre binip kata çıkınca ilgili odanın kapısını açmak.
// Sekme değişince sayfa en üste kayar; "sonra" işi bu kaydırmadan sonra çalışır.
let bekleyenIs = null;
function sekmeyeGit(ad, sonra) {
  if (location.hash === "#" + ad) { sekmeGoster(); if (sonra) sonra(); return; }
  bekleyenIs = sonra || null;
  location.hash = ad;
}
// Bir öğeyi görünür yapıp kısa süre parlatır (aramadan gelince nereye bakacağını gösterir)
function isikla(el) {
  if (!el) return;
  el.scrollIntoView({ block: "center", behavior: "instant" });
  el.classList.remove("isik"); void el.offsetWidth; el.classList.add("isik");
}

// Ortak açıklama balonu (tooltip): harita ve grafik kullanır
const balon = document.getElementById("balon");
function balonGoster(html, x, y) {
  balon.innerHTML = html; balon.hidden = false;
  const g = balon.offsetWidth, y2 = balon.offsetHeight;
  const sol = Math.min(window.innerWidth - g - 8, Math.max(8, x + 14));
  const ust = y - y2 - 12 < 8 ? y + 18 : y - y2 - 12;
  balon.style.left = sol + "px"; balon.style.top = ust + "px";
}
function balonGizle() { balon.hidden = true; }

// ---------- HARİTA (Politikalar sekmesinin üstü) ----------
// Benzetme: Bir büyükelçiliğin duvarındaki harita; her renkli ülkenin üstünde bir klasör numarası var.
// Veri: veri/harita.js (Natural Earth sınırlarından otomatik üretildi).
function haritaCiz() {
  const kutu = document.getElementById("harita-kutu");
  if (typeof HARITA === "undefined") { kutu.hidden = true; return; }
  const ulkeAdi = u => dil === "tr" ? u[1] : u[2];
  const yollar = HARITA.ulkeler.map(u => {
    const [kod, , , pol, d] = u;
    const sinif = pol === "tr" ? "ulke tr" : pol ? "ulke bagli" : "ulke";
    const ek = pol && pol !== "tr" ? ` data-dosya="${pol}" data-pol="${pol}"` : "";
    return `<path d="${d}" class="${sinif}" data-kod="${kod}"${ek}><title>${guvenli(ulkeAdi(u))}</title></path>`;
  }).join("");
  // Türkiye'nin etiketi
  const tr = HARITA.ulkeler.find(u => u[3] === "tr");
  const trEtiket = tr ? `<text x="${tr[5]}" y="${tr[6] - 9}" class="harita-tr-yazi" text-anchor="middle">${guvenli(a("haritaTurkiye"))}</text>` : "";
  kutu.innerHTML = `
    <div class="harita-ust"><h2>${a("haritaBaslik")}</h2><p class="pol-bolge">${a("haritaAcik")}</p></div>
    <div class="harita-izgara">
      <svg class="harita" viewBox="0 0 ${HARITA.genislik} ${HARITA.yukseklik}" role="img" aria-label="${guvenli(a("haritaBaslik"))}">
        <g>${yollar}</g>${trEtiket}
      </svg>
      <ul class="harita-liste">${POLITIKALAR.map(p => {
        const n = HARITA.ulkeler.filter(u => u[3] === p.id).length;
        return `<li><button class="harita-pol" data-dosya="${p.id}" data-harita-pol="${p.id}"><span>${guvenli(t(p.baslik))}</span>${n ? `<small>${n}</small>` : ""}</button></li>`;
      }).join("")}</ul>
    </div>
    <p class="kunye">${a("haritaKunye")}</p>`;
}

const haritaKutu = document.getElementById("harita-kutu");
haritaKutu.addEventListener("mousemove", e => {
  const yol = e.target.closest(".ulke");
  if (!yol) { balonGizle(); return; }
  const u = HARITA.ulkeler.find(x => x[0] === yol.dataset.kod);
  const ad = guvenli(dil === "tr" ? u[1] : u[2]);
  const pol = u[3] && u[3] !== "tr" ? POLITIKALAR.find(p => p.id === u[3]) : null;
  const alt = u[3] === "tr" ? "" : pol ? `${guvenli(t(pol.baslik))}<br><small>${a("haritaDosya")} →</small>` : `<small>${a("haritaBagsiz")}</small>`;
  balonGoster(`<b>${ad}</b>${alt ? "<br>" + alt : ""}`, e.clientX, e.clientY);
});
haritaKutu.addEventListener("mouseleave", balonGizle);
// Listedeki bir politikanın üzerine gelince (ya da klavyeyle odaklanınca) ülkeleri parlat
function haritaParlat(id) {
  haritaKutu.querySelectorAll(".ulke").forEach(p => p.classList.toggle("parla", !!id && p.dataset.pol === id));
  haritaKutu.classList.toggle("parlatiyor", !!id);
}
haritaKutu.addEventListener("mouseover", e => { const b = e.target.closest("[data-harita-pol]"); haritaParlat(b ? b.dataset.haritaPol : null); });
haritaKutu.addEventListener("focusin", e => { const b = e.target.closest("[data-harita-pol]"); haritaParlat(b ? b.dataset.haritaPol : null); });
haritaKutu.addEventListener("focusout", () => haritaParlat(null));

// ---------- ÇIKMIŞ SORULAR ARŞİVİ ----------
// Benzetme: Eski sınav kâğıtlarının konu fişleri. Hangi konunun kaç kez geldiğini sayınca
// sınavı hazırlayanların neye önem verdiği görünür.
const arsiv = { sinav: "hepsi", bolum: "hepsi", tema: "hepsi" };
const SINAV_SIRA = { kim: 0, mm: 1 };

// "2025-08" → "Ağu 2025", "2014" → "2014"
function arsivYil(y) {
  const [yil, ay] = y.split("-");
  return ay ? a("aylar")[Number(ay) - 1] + " " + yil : yil;
}

function arsivSecili() {
  return ARSIV.map((s, i) => ({ s, i })).filter(({ s }) =>
    (arsiv.sinav === "hepsi" || s.sinav === arsiv.sinav) &&
    (arsiv.bolum === "hepsi" || s.bolum === arsiv.bolum));
}

function arsivCiz() {
  const cip = (deger, secili, veri, metin) =>
    `<button class="cip ${deger === secili ? "aktif" : ""}" data-${veri}="${deger}">${metin}</button>`;
  document.getElementById("arsiv-sinav").innerHTML =
    cip("hepsi", arsiv.sinav, "sinav", a("arsivSinavHepsi")) +
    cip("kim", arsiv.sinav, "sinav", `${a("arsiv_kim")} <small>· ${a("arsivKimUzun")}</small>`) +
    cip("mm", arsiv.sinav, "sinav", `${a("arsiv_mm")} <small>· ${a("arsivMmUzun")}</small>`);
  const bolumler = ["yd", "tr", "cev"].filter(b => ARSIV.some(s => s.bolum === b && (arsiv.sinav === "hepsi" || s.sinav === arsiv.sinav)));
  if (arsiv.bolum !== "hepsi" && !bolumler.includes(arsiv.bolum)) arsiv.bolum = "hepsi";
  document.getElementById("arsiv-bolum").innerHTML =
    cip("hepsi", arsiv.bolum, "bolum", a("bolumHepsi")) + bolumler.map(b => cip(b, arsiv.bolum, "bolum", a("bolum_" + b))).join("");

  const secili = arsivSecili();
  arsivGrafikCiz(secili);

  // Tema seçimi (açılır liste)
  document.getElementById("arsiv-tema").innerHTML =
    `<option value="hepsi">${a("temaHepsi")}</option>` +
    Object.keys(ARSIV_TEMALAR).map(k => `<option value="${k}" ${k === arsiv.tema ? "selected" : ""}>${guvenli(t(ARSIV_TEMALAR[k]))}</option>`).join("");

  const liste = secili.filter(({ s }) => arsiv.tema === "hepsi" || s.temalar.includes(arsiv.tema))
    .sort((x, y) => y.s.yil.localeCompare(x.s.yil) || SINAV_SIRA[x.s.sinav] - SINAV_SIRA[y.s.sinav]);
  document.getElementById("arsiv-sayi").textContent = a("arsivSonuc").replace("{sayi}", liste.length);
  document.getElementById("arsiv-liste").innerHTML = liste.length ? `<div class="kutu arsiv-tablo">${liste.map(({ s, i }) => `
    <article class="arsiv-satir" id="arsiv-${i}">
      <div class="arsiv-yil"><b>${guvenli(arsivYil(s.yil))}</b><span class="etiket ${s.sinav === "kim" ? "resmi" : "yuksek"}">${a("arsiv_" + s.sinav)}</span></div>
      <div>
        <p class="arsiv-konu">${guvenli(t(s.konu))}</p>
        <p class="arsiv-meta">${a("bolum_" + s.bolum)} · ${s.temalar.map(k => `<button class="tema-etiket" data-tema-sec="${k}">${guvenli(t(ARSIV_TEMALAR[k]))}</button>`).join(" ")}
          ${s.kaynak === "aday" ? `<span class="etiket analiz" title="${guvenli(a("arsivAdayAcik"))}">${a("arsivAday")}</span>` : ""}</p>
        <p class="arsiv-dugmeler">
          <button class="dugme ikincil kucuk" data-arsiv-pratik="${i}">${a("arsivPratik")}</button>
          ${s.politika ? `<a class="kaynak" href="#politikalar" data-dosya-ac="${s.politika}">${a("arsivDosya")}: ${guvenli(konuAdi(s.politika))}</a>` : ""}
        </p>
      </div>
    </article>`).join("")}</div>` : `<p class="pol-bolge">${a("arsivYok")}</p>`;

  document.getElementById("arsiv-kaynak").innerHTML = a("arsivKaynakNot")
    .replace("{kim}", guvenli(ARSIV_KAYNAK.kim)).replace("{mm}", guvenli(ARSIV_KAYNAK.mm)).replace("{ornek}", guvenli(ARSIV_KAYNAK.ornek));
}

// Tema sıklığı grafiği: yatay yığılmış çubuklar (KİM + MM), toplamı en yüksek tema en üstte
function arsivGrafikCiz(secili) {
  const sayim = {};
  Object.keys(ARSIV_TEMALAR).forEach(k => { sayim[k] = { kim: 0, mm: 0 }; });
  secili.forEach(({ s }) => s.temalar.forEach(k => { sayim[k][s.sinav]++; }));
  const satirlar = Object.entries(sayim).map(([k, v]) => ({ k, ...v, top: v.kim + v.mm }))
    .filter(r => r.top > 0).sort((x, y) => y.top - x.top || x.k.localeCompare(y.k));
  const enCok = Math.max(1, ...satirlar.map(r => r.top));
  const goster = { kim: arsiv.sinav !== "mm", mm: arsiv.sinav !== "kim" };
  const lejant = ["kim", "mm"].filter(s => goster[s]).map(s =>
    `<span class="lejant-oge"><i class="renk-${s}"></i>${a("arsiv_" + s)} · ${a(s === "kim" ? "arsivKimUzun" : "arsivMmUzun")}</span>`).join("");
  const kutu = document.getElementById("arsiv-grafik");
  kutu.innerHTML = `
    <div class="oto-ust"><h2>${a("arsivGrafik")}</h2><div class="lejant">${lejant}</div></div>
    <p class="pol-bolge">${a("arsivGrafikNot")}</p>
    <div class="grafik ${arsiv.tema !== "hepsi" ? "secimli" : ""}">${satirlar.map(r => `
      <button class="g-satir ${r.k === arsiv.tema ? "aktif" : ""}" data-tema-sec="${r.k}" aria-label="${guvenli(t(ARSIV_TEMALAR[r.k]))}: ${r.top}">
        <span class="g-ad">${guvenli(t(ARSIV_TEMALAR[r.k]))}</span>
        <span class="g-cubuk">
          ${goster.kim && r.kim ? `<span class="g-kim" style="width:${r.kim / enCok * 100}%" data-balon="${a("arsiv_kim")}: ${r.kim}"></span>` : ""}
          ${goster.mm && r.mm ? `<span class="g-mm" style="width:${r.mm / enCok * 100}%" data-balon="${a("arsiv_mm")}: ${r.mm}"></span>` : ""}
          <b class="g-sayi">${r.top}</b>
        </span>
      </button>`).join("")}</div>
    <details class="g-tablo"><summary>${a("arsivTablo")}</summary>
      <table><thead><tr><th>${a("arsivTema")}</th>${goster.kim ? `<th>${a("arsiv_kim")}</th>` : ""}${goster.mm ? `<th>${a("arsiv_mm")}</th>` : ""}<th>${a("arsivToplam")}</th></tr></thead>
      <tbody>${satirlar.map(r => `<tr><td>${guvenli(t(ARSIV_TEMALAR[r.k]))}</td>${goster.kim ? `<td>${r.kim}</td>` : ""}${goster.mm ? `<td>${r.mm}</td>` : ""}<td><b>${r.top}</b></td></tr>`).join("")}</tbody></table>
    </details>`;
}

const arsivBolum = document.getElementById("arsiv");
arsivBolum.addEventListener("click", e => {
  const s = e.target.closest("[data-sinav]");
  if (s) { arsiv.sinav = s.dataset.sinav; arsivCiz(); return; }
  const b = e.target.closest("[data-bolum]");
  if (b) { arsiv.bolum = b.dataset.bolum; arsivCiz(); return; }
  const tm = e.target.closest("[data-tema-sec]");
  if (tm) { arsiv.tema = arsiv.tema === tm.dataset.temaSec ? "hepsi" : tm.dataset.temaSec; arsivCiz(); return; }
  const d = e.target.closest("[data-dosya-ac]");
  if (d) { e.preventDefault(); dosyaAc(d.dataset.dosyaAc); return; }
  const p = e.target.closest("[data-arsiv-pratik]");
  if (p) arsivPratik(Number(p.dataset.arsivPratik));
});
arsivBolum.addEventListener("change", e => { if (e.target.id === "arsiv-tema") { arsiv.tema = e.target.value; arsivCiz(); } });
arsivBolum.addEventListener("mousemove", e => {
  const seg = e.target.closest("[data-balon]");
  if (!seg) { balonGizle(); return; }
  const satir = seg.closest(".g-satir");
  balonGoster(`<b>${guvenli(satir.querySelector(".g-ad").textContent)}</b><br>${guvenli(seg.dataset.balon)}`, e.clientX, e.clientY);
});
arsivBolum.addEventListener("mouseleave", balonGizle);

// Arşivdeki bir soruyla Yazılı Pratik'i aç
function arsivPratik(i) {
  const s = ARSIV[i];
  geminiDurdur("yazi"); geminiOturum.yazi.hata = ""; yaziSaatDurdur(); yazili.kalan = 0; yazili.ipucu = false; yazili.kontrol = false;
  if (s.bolum === "cev") { yazili.mod = "ceviri"; yazili.ozel = null; }
  else { yazili.mod = "kompozisyon"; yazili.ozel = i; }
  yaziliCiz();
  sekmeyeGit("yazili");
}

// ---------- SİTE GENELİ ARAMA ----------
// Benzetme: Kütüphanenin kart kataloğu. Kitapları tek tek gezmek yerine kataloğa bakıp rafı bulursun.
// Dizin (index) arama paneli ilk açıldığında ve dil değişince yeniden kurulur.
let aramaDizini = null;
function aramaDiziniKur() {
  const iki = x => (x && typeof x === "object" && !Array.isArray(x)) ? (x.tr || "") + " " + (x.en || "") : (x || "");
  const d = [];
  const ekle = (grup, baslik, ozet, metin, ac) => d.push({ grup, baslik, ozet, sade: sade(metin), sadeBaslik: sade(iki(baslik)), ac });
  TARIH.forEach((don, di) => don.olaylar.forEach(o =>
    ekle("menuTarih", yilYaz(o.yil) + " · " + t(o.olay), t(don.baslik), [o.yil, iki(o.olay), iki(o.onem), iki(don.baslik)].join(" "),
      () => sekmeyeGit("tarih", () => { const el = document.querySelectorAll("#tarih-liste details")[di]; if (el) { el.open = true; isikla(el.closest(".donem")); } }))));
  POLITIKALAR.forEach(p =>
    ekle("menuPolitikalar", t(p.baslik), t(p.bolge), [iki(p.baslik), iki(p.resmi), iki(p.analiz), ...p.olgular.map(iki), ...p.kavramlar.map(iki)].join(" "), () => dosyaAc(p.id)));
  TEMELLER.forEach(x =>
    ekle("menuTemeller", t(x.baslik), t(TEMEL_KATEGORI[x.kategori]), [iki(x.baslik), iki(x.ozet), ...x.noktalar.map(iki), x.temsilci, iki(x.tdp)].join(" "),
      () => { temelKategori = "hepsi"; temellerCiz(); sekmeyeGit("temeller", () => { const el = document.getElementById("temel-" + x.id); if (el) { el.open = true; isikla(el); } }); }));
  BAKANLAR.forEach((b, i) =>
    ekle("bakanBaslik", b.ad, b.bas + " – " + (b.son || a("bakanBugun")), [b.ad, b.bas, b.son, b.not ? iki(b.not) : ""].join(" "),
      () => { bakanDonem = "hepsi"; bakanlarCiz(); sekmeyeGit("tarih", () => isikla(document.getElementById("bakan-" + i))); }));
  DUYURULAR.forEach((h, i) =>
    ekle("menuGuncel", t(h.baslik), tarihYazisi(h), iki(h.baslik) + " " + iki(h.ozet), () => sekmeyeGit("guncel", () => isikla(document.getElementById("duyuru-" + i)))));
  DUNYA.forEach((h, i) =>
    ekle("menuDunya", t(h.baslik), tarihYazisi(h), iki(h.baslik) + " " + iki(h.ozet), () => { dunyaBolge = "hepsi"; dunyaCiz(); sekmeyeGit("dunya", () => isikla(document.getElementById("dunya-" + i))); }));
  QUIZ.forEach(q =>
    ekle("menuQuiz", t(q.soru), t(KONULAR[q.konu]), iki(q.soru) + " " + iki(q.aciklama), () => {
      quizBaslat(q.konu);
      quiz.sorular = [q, ...quiz.sorular.filter(x => x.soru !== q.soru)].slice(0, 10); soruCiz();
      sekmeyeGit("quiz");
    }));
  KARTLAR.forEach((k, i) =>
    ekle("menuKartlar", t(k.on), t(k.arka).slice(0, 90) + "…", iki(k.on) + " " + iki(k.arka), () => {
      kartDurum.liste = [...KARTLAR]; kartDurum.sadece = false; kartDurum.sira = i;
      document.getElementById("kart-sadece").checked = false; kartCiz(); sekmeyeGit("kartlar");
    }));
  MULAKAT.forEach(m =>
    ekle("menuMulakat", t(m.soru), t(MULAKAT_TURLERI[m.tur]), iki(m.soru) + " " + iki(m.ipucu), () => {
      oturumSifirla(); kayitTemizle(); mulakat.juri = null;
      mulakat.mod = "tek"; mulakat.tur = "hepsi"; mulakat.soru = m; mulakat.asama = "hazir"; mulakatCiz(); sekmeyeGit("mulakat");
    }));
  ARSIV.forEach((s, i) =>
    ekle("menuArsiv", t(s.konu), arsivYil(s.yil) + " · " + a("arsiv_" + s.sinav) + " · " + a("bolum_" + s.bolum), iki(s.konu) + " " + s.temalar.map(k => iki(ARSIV_TEMALAR[k])).join(" "), () => {
      arsiv.sinav = "hepsi"; arsiv.bolum = "hepsi"; arsiv.tema = "hepsi"; arsivCiz();
      sekmeyeGit("arsiv", () => isikla(document.getElementById("arsiv-" + i)));
    }));
  KOMPOZISYON.forEach((k, i) =>
    ekle("menuYazili", t(k.soru), a("modKompozisyon"), iki(k.soru), () => {
      yazili.mod = "kompozisyon"; yazili.komp = i; yazili.ozel = null; yazili.ipucu = false; yaziliCiz(); sekmeyeGit("yazili");
    }));
  CEVIRI.forEach((c, i) =>
    ekle("menuYazili", t(c.baslik), a("modCeviri"), iki(c.baslik) + " " + c.tr + " " + c.model, () => {
      yazili.mod = "ceviri"; yazili.cev = i; yazili.kontrol = false; yaziliCiz(); sekmeyeGit("yazili");
    }));
  aramaDizini = d;
}

const araPanel = document.getElementById("ara-panel");
const araGirdi = document.getElementById("ara-girdi");
let araSonAc = [];
function aramaAc() {
  if (!aramaDizini) aramaDiziniKur();
  araPanel.hidden = false;
  document.body.classList.add("panel-acik");
  araGirdi.focus(); araGirdi.select();
  aramaCiz();
}
function aramaKapat() {
  araPanel.hidden = true;
  document.body.classList.remove("panel-acik");
  document.getElementById("ara-dugme").focus({ preventScroll: true });
}
function aramaCiz() {
  const q = sade(araGirdi.value.trim());
  const durum = document.getElementById("ara-durum");
  const sonucEl = document.getElementById("ara-sonuc");
  araSonAc = [];
  if (q.length < 2) { durum.textContent = a("araIpucu"); sonucEl.innerHTML = ""; return; }
  // Birden çok kelime yazılırsa hepsi geçmeli (ör. "kıbrıs 1974")
  const kelimeler = q.split(/\s+/);
  const bulunan = aramaDizini.filter(x => kelimeler.every(k => x.sade.includes(k)))
    .map(x => ({ x, p: x.sadeBaslik.includes(q) ? 0 : kelimeler.every(k => x.sadeBaslik.includes(k)) ? 1 : 2 }))
    .sort((m, n) => m.p - n.p).slice(0, 60).map(m => m.x);
  // Sözlük yüklüyse orada kaç terim var, onu da söyle
  let sozlukSatir = "";
  if (sozluk.yuklendi) {
    if (!sozluk.sadeListe) sozluk.sadeListe = SOZLUK.map(r => sade(r[0]) + "|" + sade(r[1]));
    const n = sozluk.sadeListe.reduce((t2, s) => t2 + (s.includes(q) ? 1 : 0), 0);
    if (n) sozlukSatir = `<button class="ara-oge sozluk-git" data-sozluk-git>${a("araSozluk").replace("{sayi}", n.toLocaleString(dil === "tr" ? "tr-TR" : "en-GB"))}</button>`;
  } else {
    sozlukSatir = `<button class="ara-oge sozluk-git" data-sozluk-git>${a("araSozlukYukle")}</button>`;
  }
  durum.textContent = bulunan.length ? a("araSonuc").replace("{sayi}", bulunan.length) : a("araYok");
  // Sonuçları bölümlere göre grupla
  const gruplar = new Map();
  bulunan.forEach(x => { if (!gruplar.has(x.grup)) gruplar.set(x.grup, []); gruplar.get(x.grup).push(x); });
  let html = "";
  gruplar.forEach((liste, grup) => {
    html += `<h3 class="ara-grup">${a(grup)}</h3>` + liste.map(x => {
      araSonAc.push(x.ac);
      return `<button class="ara-oge" data-ara-i="${araSonAc.length - 1}"><b>${guvenli(x.baslik)}</b><small>${guvenli(x.ozet)}</small></button>`;
    }).join("");
  });
  sonucEl.innerHTML = html + sozlukSatir;
}
document.getElementById("ara-dugme").onclick = aramaAc;
document.getElementById("ara-kapat").onclick = aramaKapat;
araGirdi.addEventListener("input", aramaCiz);
araPanel.addEventListener("click", e => {
  if (e.target === araPanel) { aramaKapat(); return; } // panelin dışına tıklanınca kapan
  const oge = e.target.closest("[data-ara-i]");
  if (oge) { const is = araSonAc[Number(oge.dataset.araI)]; aramaKapat(); is(); return; }
  if (e.target.closest("[data-sozluk-git]")) {
    sozluk.sorgu = araGirdi.value.trim();
    document.getElementById("sozluk-ara").value = sozluk.sorgu;
    aramaKapat(); sekmeyeGit("sozluk");
  }
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !araPanel.hidden) { aramaKapat(); return; }
  const yaziyor = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
  if (e.key === "/" && !yaziyor && araPanel.hidden) { e.preventDefault(); aramaAc(); }
  // Enter: ilk sonucu aç
  if (e.key === "Enter" && document.activeElement === araGirdi && araSonAc.length) { const is = araSonAc[0]; aramaKapat(); is(); }
});

// ---------- UYGULAMA OLARAK YÜKLE (PWA) ----------
// Benzetme: Siteyi telefonun ana ekranına "kısayol" değil, kendi kapısı olan bir oda olarak koymak.
// sw.js (service worker) bir "kapıcı" gibi çalışır: açılan sayfaları saklar, internet yoksa onları verir.
let kurulumOlayi = null;
const kurKutu = document.getElementById("kur-kutu");
const bagimsiz = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => { /* kurulamazsa site yine çalışır */ }));
}
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault(); kurulumOlayi = e;
  kurKutu.hidden = false; document.getElementById("kur-dugme").hidden = false;
});
document.getElementById("kur-dugme").onclick = async () => {
  if (!kurulumOlayi) return;
  kurulumOlayi.prompt();
  await kurulumOlayi.userChoice.catch(() => null);
  kurulumOlayi = null; kurKutu.hidden = true;
};
window.addEventListener("appinstalled", () => { kurKutu.hidden = true; });
// iPhone/iPad'de "yükle" olayı yoktur; elle nasıl ekleneceğini gösteririz
if (!bagimsiz && /iphone|ipad|ipod/i.test(navigator.userAgent)) {
  kurKutu.hidden = false;
  document.getElementById("kur-dugme").hidden = true;
  document.getElementById("kur-ios").hidden = false;
}
// İnternet kesilince küçük bir uyarı
function baglantiDurumu() {
  let uyari = document.getElementById("cevrimdisi");
  if (navigator.onLine) { if (uyari) uyari.remove(); return; }
  if (!uyari) { uyari = document.createElement("p"); uyari.id = "cevrimdisi"; uyari.className = "cevrimdisi"; document.querySelector("main").prepend(uyari); }
  uyari.textContent = a("cevrimdisi");
}
window.addEventListener("online", baglantiDurumu);
window.addEventListener("offline", baglantiDurumu);

// ---------- TEMEL KONULAR (UI kuramları, kavramlar, hukuk, diplomasi) ----------
// Benzetme: Dil bilgisi kitabı. Politika dosyaları kelimelerse bunlar cümle kurma kurallarıdır.
let temelKategori = "hepsi";
function temellerCiz() {
  const kategoriler = ["hepsi", ...Object.keys(TEMEL_KATEGORI)];
  document.getElementById("temel-filtre").innerHTML = kategoriler.map(k =>
    `<button class="cip ${k === temelKategori ? "aktif" : ""}" data-temel-kat="${k}">${k === "hepsi" ? a("filtreHepsi") : guvenli(t(TEMEL_KATEGORI[k]))}</button>`).join("");
  const liste = temelKategori === "hepsi" ? TEMELLER : TEMELLER.filter(x => x.kategori === temelKategori);
  document.getElementById("temel-liste").innerHTML = liste.map(x => `
    <details class="kutu temel-kart" id="temel-${x.id}">
      <summary>
        <span class="etiket analiz">${guvenli(t(TEMEL_KATEGORI[x.kategori]))}</span>
        <h3>${guvenli(t(x.baslik))}</h3>
        <p>${guvenli(t(x.ozet))}</p>
      </summary>
      <div class="temel-ic">
        <h4>${a("temelNoktalar")}</h4>
        <ul>${x.noktalar.map(n => `<li>${guvenli(t(n))}</li>`).join("")}</ul>
        <p class="temel-temsilci"><b>${a("temelTemsilci")}:</b> ${guvenli(x.temsilci)}</p>
        <div class="pol-blok analiz"><span class="etiket resmi">${a("temelTdp")}</span><p>${guvenli(t(x.tdp))}</p></div>
        <div class="kutu ipucu-kutu"><h4>${a("polIpucu")}</h4><p>${guvenli(t(x.ipucu))}</p></div>
        <p class="pol-soru"><b>${a("polSoru")}:</b> ${guvenli(t(x.soru))}</p>
      </div>
    </details>`).join("");
}
document.getElementById("temel-filtre").addEventListener("click", e => {
  const b = e.target.closest("[data-temel-kat]"); if (!b) return;
  temelKategori = b.dataset.temelKat; temellerCiz();
});

// ---------- DIŞİŞLERİ BAKANLARI (Tarih sekmesinin altında) ----------
let bakanDonem = "hepsi";
// "05.06.2023" → Date
const tarihOku = s => { const [g, ay, y] = s.split("."); return new Date(Number(y), Number(ay) - 1, Number(g)); };
function bakanlarCiz() {
  const kutu = document.getElementById("bakanlar");
  if (typeof BAKANLAR === "undefined") { kutu.hidden = true; return; }
  // Kişi sırası: bir kişi ilk kez göründüğünde numara alır (tekrar eden dönemler aynı numarayı taşır)
  const sira = new Map(); BAKANLAR.forEach(b => { if (!sira.has(b.ad)) sira.set(b.ad, sira.size + 1); });
  const liste = bakanDonem === "hepsi" ? BAKANLAR : BAKANLAR.filter(b => b.donem === bakanDonem);
  const yil = (b) => { const ms = (b.son ? tarihOku(b.son) : new Date()) - tarihOku(b.bas); const y = ms / (365.25 * 864e5); return y < 1 ? `${Math.max(1, Math.round(y * 12))} ${a("bakanAy")}` : `${y.toFixed(1).replace(".", dil === "tr" ? "," : ".")} ${a("bakanYil")}`; };
  const cip = (d, metin) => `<button class="cip ${d === bakanDonem ? "aktif" : ""}" data-bakan-donem="${d}">${metin}</button>`;
  kutu.innerHTML = `
    <h2>${a("bakanBaslik")}</h2>
    <p class="pol-bolge">${a("bakanGiris").replace("{n}", sira.size)}</p>
    <div class="filtre">${cip("hepsi", a("filtreHepsi"))}${cip("tbmm", a("bakanTbmm"))}${cip("cumhuriyet", a("bakanCumhuriyet"))}</div>
    <div class="bakan-tablo" role="table">
      <div class="bakan-satir bakan-bas" role="row"><span>#</span><span>${a("bakanAd")}</span><span>${a("bakanGorev")}</span><span>${a("bakanNot")}</span></div>
      ${liste.map(b => `
      <div class="bakan-satir ${b.son ? "" : "gorevde"}" role="row" id="bakan-${BAKANLAR.indexOf(b)}">
        <span class="bakan-no">${sira.get(b.ad)}</span>
        <span class="bakan-ad"><b>${guvenli(b.ad)}</b>${b.son ? "" : ` <em class="etiket resmi">${a("bakanGorevde")}</em>`}</span>
        <span class="bakan-tarih">${guvenli(b.bas)} – ${b.son ? guvenli(b.son) : a("bakanBugun")}<small>${yil(b)}</small></span>
        <span class="bakan-not">${b.not ? guvenli(t(b.not)) : ""}</span>
      </div>`).join("")}
    </div>
    <p class="kunye">${a("bakanKaynak").replace("{url}", guvenli(BAKANLAR_KAYNAK))}</p>`;
}
document.getElementById("bakanlar").addEventListener("click", e => {
  const b = e.target.closest("[data-bakan-donem]"); if (!b) return;
  bakanDonem = b.dataset.bakanDonem; bakanlarCiz();
});

// ---------- BİLDİRİMLER (Web Push) ----------
// Benzetme: Postaneye adres bırakmak. "Bildirimleri aç" deyince telefon, bu cihaza özel bir
// posta kutusu adresi (abonelik kodu) üretir. Robot o adrese şifreli not bırakır.
// Adresleri bir sunucuda değil, GitHub'daki gizli kasada (PUSH_ABONELER) tutuyoruz.
const bildirim = { durum: "", kod: "", mesaj: "" };
const iosCihaz = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
function anahtarBayt(b64) { // base64url → bayt dizisi (tarayıcının istediği biçim)
  const dolgu = "=".repeat((4 - b64.length % 4) % 4);
  const ikili = atob((b64 + dolgu).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(ikili, c => c.charCodeAt(0));
}
async function bildirimDurumBul() {
  if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) {
    bildirim.durum = iosCihaz && !bagimsiz ? "ios" : "yok"; return;
  }
  if (!BILDIRIM.vapidAcik) { bildirim.durum = "hazirdegil"; return; }
  if (Notification.permission === "denied") { bildirim.durum = "red"; return; }
  try {
    const kayit = await navigator.serviceWorker.ready;
    const abone = await kayit.pushManager.getSubscription();
    if (abone) { bildirim.durum = "abone"; bildirim.kod = JSON.stringify(abone.toJSON()); }
    else bildirim.durum = "kapali";
  } catch (e) { bildirim.durum = "kapali"; }
}
function bildirimCiz() {
  const kutu = document.getElementById("bildirim-kutu");
  if (!kutu) return;
  const d = bildirim.durum;
  let govde = "";
  if (d === "yok") govde = `<p class="kunye">${a("bilDesteklenmiyor")}</p>`;
  else if (d === "ios") govde = `<p>${a("bilIos")}</p>`;
  else if (d === "hazirdegil") govde = `<p class="kunye">${a("bilHazirDegil")}</p>`;
  else if (d === "red") govde = `<p>${a("bilReddedildi")}</p>`;
  else if (d === "kapali") govde = `<p><button class="dugme" id="bil-ac">${a("bilDugmeAc")}</button></p>`;
  else if (d === "abone") govde = `
    <p>${a("bilAboneOldun")}</p>
    <textarea class="istem-metin bil-kod" rows="3" readonly>${guvenli(bildirim.kod)}</textarea>
    <p class="bil-satir"><button class="dugme" id="bil-kopyala">${a("bilKopyala")}</button>
      <button class="dugme ikincil kucuk" id="bil-kapat">${a("bilDugmeKapat")}</button></p>
    <p class="kunye">${a("bilKodNot")}</p>`;
  kutu.innerHTML = `<h3>${a("bilBaslik")}</h3><p class="kunye">${a("bilAcik")}</p>${govde}
    ${bildirim.mesaj ? `<p class="bil-mesaj">${guvenli(bildirim.mesaj)}</p>` : ""}`;
  const ac = document.getElementById("bil-ac");
  if (ac) ac.onclick = async () => {
    bildirim.mesaj = "";
    try {
      const izin = await Notification.requestPermission();
      if (izin !== "granted") { bildirim.durum = izin === "denied" ? "red" : "kapali"; bildirimCiz(); return; }
      const kayit = await navigator.serviceWorker.ready;
      const abone = await kayit.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: anahtarBayt(BILDIRIM.vapidAcik) });
      bildirim.durum = "abone"; bildirim.kod = JSON.stringify(abone.toJSON());
    } catch (e) { bildirim.mesaj = a("bilHata").replace("{hata}", e.message || e); }
    bildirimCiz();
  };
  const kop = document.getElementById("bil-kopyala");
  if (kop) kop.onclick = async () => { if (await panoyaKopyala(bildirim.kod)) kop.textContent = a("bilKopyalandi"); };
  const kap = document.getElementById("bil-kapat");
  if (kap) kap.onclick = async () => {
    try { const abone = await (await navigator.serviceWorker.ready).pushManager.getSubscription(); if (abone) await abone.unsubscribe(); } catch (e) { /* zaten kapalı */ }
    bildirim.durum = "kapali"; bildirim.kod = ""; bildirim.mesaj = a("bilKapandi"); bildirimCiz();
  };
}
bildirimDurumBul().then(bildirimCiz);

// ---------- HER ŞEYİ ÇİZ ----------
// Dil değişince bu fonksiyon tüm sayfayı yeni dilde yeniden yazar.
// Quiz'deki ilerleme, kart sırası ve mülakat sorusu korunur.
function hepsiniCiz() {
  tabelalariYaz();
  anaSayfa();
  tarihCiz();
  politikaCiz();
  guncelCiz();
  dunyaCiz();
  otomatikCiz("turkiye", "otomatik-turkiye");
  otomatikCiz("dunya", "otomatik-dunya");
  quizFiltreCiz();
  if (quiz.sorular.length) {
    // Cevaplanmış bir soru varsa aynı soruyu yeni dilde baştan göster
    soruCiz();
  }
  kartCiz();
  if (mulakat.asama !== "dusunme" && mulakat.asama !== "cevap") mulakatCiz();
  ilerlemeCiz();
  yaziliCiz();
  sinavCiz();
  arsivCiz();
  haritaCiz();
  temellerCiz();
  bakanlarCiz();
  bildirimCiz();
  if (sozluk.yuklendi) sozlukCiz();
  // Arama dizini dile bağlı; dil değişince yeniden kurulur
  aramaDizini = null;
  if (!araPanel.hidden) { aramaDiziniKur(); aramaCiz(); }
  baglantiDurumu();
}

// Dil değişince okunan yerde kal.
// Benzetme: Kitabın çevirisine geçerken parmağını okuduğun satırda tutmak. Önce ekranın
// üstündeki öğenin "adresini" (bölüm içindeki sıra numaraları) ve konumunu not alırız;
// sayfa yeni dilde çizilince aynı öğeyi bulup aynı yere kaydırırız. Açık kutular da açık kalır.
function okumaYeriAl() {
  const bolum = document.querySelector(".sekme:not([hidden])");
  if (!bolum) return null;
  const acik = [...bolum.querySelectorAll("details")].map(d => d.open);
  // Yapışkan üst bandın altında görünen ilk metin bloğu = okuduğun yer
  const ustBant = document.querySelector(".ust");
  const sinir = ustBant ? ustBant.getBoundingClientRect().bottom : 0;
  const hedef = [...bolum.querySelectorAll(".olay, .izlek-oge, summary, p, li, h1, h2, h3, h4, .bakan-satir")]
    .find(el => {
      // Kapalı bir açılır kutunun (details) içindeki görünmez metni atla
      const kapali = el.closest("details:not([open])");
      if (kapali && el.parentElement !== kapali) return false;
      const r = el.getBoundingClientRect();
      return r.height > 0 && r.top >= sinir - 2;
    }) || null;
  if (!hedef) return { bolum, acik };
  const yol = [];
  for (let el = hedef; el !== bolum; el = el.parentElement) yol.unshift([...el.parentElement.children].indexOf(el));
  return { bolum, acik, yol, ust: hedef.getBoundingClientRect().top };
}
function okumaYerineDon(yer) {
  if (!yer) return;
  const detaylar = yer.bolum.querySelectorAll("details");
  if (detaylar.length === yer.acik.length) detaylar.forEach((d, i) => { d.open = yer.acik[i]; });
  if (!yer.yol) return;
  let el = yer.bolum;
  for (const i of yer.yol) { if (!el.children[i]) break; el = el.children[i]; }
  if (el === yer.bolum) return;
  window.scrollBy({ top: el.getBoundingClientRect().top - yer.ust, behavior: "instant" });
}

document.getElementById("dil-dugme").onclick = () => {
  const yer = okumaYeriAl();
  dil = dil === "tr" ? "en" : "tr";
  try { localStorage.setItem("tdp-dil", dil); } catch (e) { /* kaydedemezse sorun değil */ }
  hepsiniCiz();
  okumaYerineDon(yer);
};

// ---------- BAŞLANGIÇ: sayfa açılınca ----------
quizBaslat("hepsi");
yeniMulakatSorusu(true);
hepsiniCiz();
sekmeGoster();

// Sayfa #tarih gibi bir adresle açıldığında tarayıcı o bölüme kendiliğinden kaydırır;
// üstteki menü başlığı örtmesin diye açılışta en üste dönüyoruz.
window.addEventListener("load", () => window.scrollTo({ top: 0, behavior: "instant" }));

// ---------- GİRİŞ EKRANI (deneme amaçlı "sahte kapı") ----------
// Benzetme: Kapıda davetli listesine bakan görevli. Girilen kullanıcı adı + şifreden bir
// parmak izi (hash, SHA-256) üretir ve veri/erisim.js'teki listeyle karşılaştırır.
// UYARI: Gerçek güvenlik değildir; içerik sayfa kaynağında durmaya devam eder.
// erisim-olustur.html de aynı hesaplamayı kullanır; birini değiştirirsen ikisini de değiştir.
async function erisimIzi(kullanici, sifre) {
  const metin = "tdp-rehberi|" + kullanici.trim().toLocaleLowerCase("tr") + "|" + sifre;
  const ozet = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(metin));
  return [...new Uint8Array(ozet)].map(b => b.toString(16).padStart(2, "0")).join("");
}
const kapiAktif = typeof ERISIM !== "undefined" && ERISIM.length > 0;
document.getElementById("cikis-dugme").hidden = !kapiAktif;
document.getElementById("kapi-dil").textContent = a("dilButon");
document.getElementById("kapi-dil").onclick = () => {
  document.getElementById("dil-dugme").click();
  document.getElementById("kapi-dil").textContent = a("dilButon");
};
document.getElementById("kapi-form").addEventListener("submit", async e => {
  e.preventDefault();
  const hata = document.getElementById("kapi-hata");
  const iz = await erisimIzi(document.getElementById("kapi-kullanici").value, document.getElementById("kapi-sifre").value);
  if (ERISIM.includes(iz)) {
    try { localStorage.setItem("tdp-erisim", iz); } catch (err) { /* hatırlayamazsa her açılışta sorar */ }
    document.documentElement.classList.remove("kilitli");
    hata.hidden = true;
    document.getElementById("kapi-sifre").value = "";
    sekmeGoster();
  } else {
    hata.textContent = a("kapiHata"); hata.hidden = false;
    document.getElementById("kapi-sifre").select();
  }
});
document.getElementById("cikis-dugme").onclick = () => {
  try { localStorage.removeItem("tdp-erisim"); } catch (err) { /* yoksay */ }
  document.documentElement.classList.add("kilitli");
  window.scrollTo({ top: 0, behavior: "instant" });
};
if (document.documentElement.classList.contains("kilitli")) document.getElementById("kapi-kullanici").focus();
