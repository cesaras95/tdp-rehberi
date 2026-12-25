// =============================================================
// GÜNCEL GELİŞMELER (Türk Dış Politikası) — elle güncellenir, iki dilli
// YENİ DUYURU EKLEMEK İÇİN: en üste yeni bir { ... } bloğu ekle.
// tarih: "YYYY-AA-GG" biçiminde (sıralama buna göre yapılır).
// kaynak: mutlaka orijinal habere/açıklamaya link ver.
// tur: "resmi" (Bakanlık/Cumhurbaşkanlığı açıklaması) ya da "haber" (basın/analiz)
// konu: politikalar.js'deki bir id (ilgili karta link verir)
// =============================================================

const SON_GUNCELLEME = { tr: "25 Aralık 2026", en: "25 December 2026" };

const DUYURULAR = [
  {
    tarih: "2026-12-24",
    baslik: { tr: "MSB: S-400 mülkiyetinden çıkış süreci başlatıldı", en: "Ministry of National Defence: process to relinquish S-400 ownership initiated" },
    ozet: {
      tr: "Millî Savunma Bakanlığı 24 Aralık'ta, Rus yapımı S-400 hava savunma sistemlerinin mülkiyetinden çıkış sürecinin başlatıldığını açıkladı. Bakanlık, devir sürecinin tamamlanmasıyla CAATSA yaptırımlarının kaldırılması ve F-35 programına dönüşün önündeki yasal engellerin aşılmasının eş zamanlı ilerleyeceğini bildirdi. Gelişme, Cumhurbaşkanı Erdoğan ile ABD Başkanı Trump'ın 14–15 Aralık'ta Miami'deki G20 Zirvesi marjında yaptığı görüşmenin ardından geldi.",
      en: "On 24 December, the Ministry of National Defence announced that Türkiye had initiated the process to relinquish ownership of its Russian-made S-400 air defence systems. The Ministry stated that once the transfer is completed, the lifting of US CAATSA sanctions and the removal of legal barriers to returning to the F-35 programme would proceed in tandem. The announcement followed talks between President Erdoğan and US President Trump on the margins of the G20 Summit in Miami on 14–15 December."
    },
    sinavNotu: {
      tr: "Türkiye 2019'da F-35 programından çıkarılmış, 2020'de CAATSA yaptırımlarına tabi tutulmuştu. ABD yasalarına göre F-35 satışının önünün açılması için ABD yönetiminin Türkiye'nin artık S-400'e sahip olmadığını Kongre'ye resmen teyit etmesi gerekiyor.",
      en: "Türkiye was removed from the F-35 programme in 2019 and placed under CAATSA sanctions in 2020. Under US law, the administration must formally certify to Congress that Türkiye no longer possesses the S-400 systems before F-35 sales can proceed."
    },
    konu: "nato-abd", tur: "resmi",
    kaynak: "https://www.aa.com.tr/en/turkiye/turkiye-began-process-to-relinquish-ownership-of-s-400-air-defense-defense-ministry/4169714"
  },
  {
    tarih: "2026-12-23",
    baslik: { tr: "17. Büyükelçiler Konferansı Antalya'da yapıldı", en: "17th Ambassadors Conference held in Antalya" },
    ozet: {
      tr: "19–23 Aralık tarihlerinde Antalya'da ilk kez istişare ve değerlendirme ('retreat') formatında düzenlenen 17. Büyükelçiler Konferansı'na Bakan Fidan başkanlık etti; küresel belirsizlikler, yapay zekâ, tedarik zincirleri ve bölgesel öncelikler ele alındı. Cumhurbaşkanı Erdoğan 23 Aralık'ta Ankara'da büyükelçilere hitap etti. Fidan aynı dönemde yayımlanan SAM makalesinde de 'bölgesel sahiplenme' ve stratejik özerklik çerçevesini vurguladı.",
      en: "Chaired by Minister Fidan, the 17th Ambassadors Conference met in Antalya on 19–23 December in a consultative retreat format for the first time, reviewing global uncertainty, artificial intelligence, supply chains and regional priorities. President Erdoğan addressed the ambassadors in Ankara on 23 December. In a SAM paper published in the same period, Fidan likewise emphasised 'regional ownership' and strategic autonomy."
    },
    sinavNotu: {
      tr: "Büyükelçiler Konferansı, Türk dış politikasının yıllık yönelimlerini ve kurumsal önceliklerini izlemek için temel başvuru kaynağıdır. 'Bölgesel sahiplenme', 'stratejik özerklik' ve 'çok katmanlı diplomasi' kavramları yazılı ve mülakat sınavlarında öne çıkıyor.",
      en: "The Ambassadors Conference is a primary reference for tracking Türkiye's annual foreign policy priorities. 'Regional ownership', 'strategic autonomy' and 'multi-layered diplomacy' are prominent concepts in both written exams and interviews."
    },
    konu: "arabuluculuk", tur: "resmi",
    kaynak: "https://www.mfa.gov.tr/no_-251_-xvii-buyukelciler-konferansi-hk.en.mfa"
  },
  {
    tarih: "2026-12-18",
    baslik: { tr: "Berlin'de R4+E4 Dışişleri Bakanları ve Gazze Temas Grubu toplantıları", en: "R4+E4 Foreign Ministers and Gaza Contact Group meetings in Berlin" },
    ozet: {
      tr: "Bakan Fidan, Berlin'de R4 (Türkiye, Mısır, Pakistan, Suudi Arabistan) ile E4 (Almanya, Fransa, İtalya, Birleşik Krallık) dışişleri bakanları toplantısına katıldı; toplantı marjında İİT–Arap Ligi Gazze Temas Grubu ve Ürdün'le bölgesel istişareler de yapıldı. Ortak açıklamalarda Gazze'deki insani kriz, Kızıldeniz ve Körfez'de deniz ulaşım güvenliği ile ABD–İran diplomasisi ele alındı.",
      en: "Minister Fidan attended the R4 (Türkiye, Egypt, Pakistan, Saudi Arabia) and E4 (Germany, France, Italy, the United Kingdom) foreign ministers' meeting in Berlin, alongside consultations of the OIC–Arab League Gaza Contact Group and talks with Jordan. Joint statements addressed the humanitarian crisis in Gaza, maritime navigation security in the Red Sea and the Gulf, and US–Iran diplomacy."
    },
    sinavNotu: {
      tr: "Ekim 2026'da İstanbul'da R4+E3 olarak başlayan mekanizmaya İtalya'nın da katılmasıyla format R4+E4'e genişledi. Çok taraflı kurumların tıkandığı dönemde 'minilateral' (küçük gruplu) diplomasi örneği olarak dikkat çekiyor.",
      en: "With Italy joining the format launched as R4+E3 in Istanbul in October 2026, the mechanism expanded to R4+E4. It is a notable example of 'minilateral' diplomacy at a time when multilateral institutions face deadlock."
    },
    konu: "filistin", tur: "resmi",
    kaynak: "https://www.mfa.gov.tr/joint-statement-of-r4-e4-berlin-18-december-2026.en.mfa"
  },
  {
    tarih: "2026-12-11",
    baslik: { tr: "Kıbrıs: New York'ta BM üçlü görüşmesi ve yeni geçiş kapıları uzlaşısı", en: "Cyprus: UN trilateral meeting in New York and agreement on new crossing points" },
    ozet: {
      tr: "BM Genel Sekreteri Guterres'in ev sahipliğinde 10–11 Aralık'ta New York'ta bir araya gelen KKTC Cumhurbaşkanı Erhürman ile Rum lider Hristodulidis, yeni geçiş noktalarının açılması (Haspolat, Gaziler/Kiracıköy, Eylence) ve üç aylık bir hazırlık yol haritası üzerinde uzlaştı. Dışişleri Bakanlığı Sözcüsü Öncü Keçeli, güven artırıcı işbirliği sürecini olumlu karşıladıklarını belirtti ve kalıcı çözümün Kıbrıslı Türklerin egemen eşitliği ile eşit uluslararası statüsüne dayanması gerektiğini yineledi.",
      en: "Meeting in New York on 10–11 December under UN Secretary-General Guterres's auspices, TRNC President Erhürman and Greek Cypriot leader Christodoulides agreed to open new crossing points (Haspolat/Mia Milia, Gaziler/Athienou, Eylence/Aglandjia) and adopted a three-month preparatory road map. Ministry of Foreign Affairs Spokesperson Öncü Keçeli welcomed the continuation of trust-building cooperation and reiterated that a lasting settlement must rest on the sovereign equality and equal international status of the Turkish Cypriot people."
    },
    sinavNotu: {
      tr: "Güven artırıcı önlemler (CBMs) ile nihai çözüm modeli arasındaki ayrım önemlidir: taraflar geçiş noktalarında ilerlerken Türkiye ve KKTC egemen eşitlik temelini, Rum tarafı ise federasyon çerçevesini savunmayı sürdürüyor.",
      en: "The distinction between confidence building measures (CBMs) and the final settlement model is key: while progress was made on crossing points, Türkiye and the TRNC maintain their sovereign equality stance whereas the Greek Cypriot side continues to advocate a federal framework."
    },
    konu: "kibris", tur: "resmi",
    kaynak: "https://www.mfa.gov.tr/sc_-17_-disisleri-bakanligi-sozcusu-oncu-keceli-nin-kibris-konusunda-bm-genel-sekreteri-nin-uhdesinde-yapilan-uclu-gorusme-hk-sc.en.mfa"
  },
  {
    tarih: "2026-12-04",
    baslik: { tr: "Türkiye–Kanada serbest ticaret müzakerelerinin ilk turu Ankara'da tamamlandı", en: "First round of Türkiye–Canada free trade negotiations concludes in Ankara" },
    ozet: {
      tr: "Ekim'deki stratejik ortaklık kararının ardından Türkiye ile Kanada arasında kapsamlı Serbest Ticaret Anlaşması (STA) müzakerelerinin ilk turu 30 Kasım–4 Aralık'ta Ankara'da yapıldı. Görüşmelerde mal ticaretinde pazara erişim, bitki ve hayvan sağlığı önlemleri, finansal hizmetler ve sürdürülebilir kalkınma başlıklarının çerçevesi ele alındı; bağlayıcı tarife takvimi sonraki turlara bırakıldı.",
      en: "Following October's strategic partnership decision, Türkiye and Canada held the first round of comprehensive Free Trade Agreement (FTA) negotiations in Ankara from 30 November to 4 December. Discussions covered framework issues including market access for goods, sanitary and phytosanitary measures, financial services and sustainable development, with binding tariff schedules left to later rounds."
    },
    sinavNotu: {
      tr: "Türkiye'nin AB Gümrük Birliği üyeliği nedeniyle üçüncü ülkelerle STA müzakerelerinde AB ortak ticaret politikasıyla uyum zorunluluğu yazılı sınavlarda sık sorulan bir başlıktır (Gümrük Birliği asimetrisi).",
      en: "Because of its Customs Union with the EU, Türkiye's obligation to align with the EU's common commercial policy when negotiating FTAs with third countries (Customs Union asymmetry) is a frequent written exam topic."
    },
    konu: "enerji-iklim", tur: "haber",
    kaynak: "https://www.azernews.az/region/269004.html"
  },
  {
    tarih: "2026-11-27",
    baslik: { tr: "Mekke Savunma İttifakı yürürlük sürecini tamamladı; İslamabad'da 2. Komite toplantısı", en: "Makkah Alliance for Defence completes Turkish ratification; 2nd Committee meeting in Islamabad" },
    ozet: {
      tr: "Türkiye, Suudi Arabistan ve Pakistan arasındaki Mekke Ortak Savunma Anlaşması'nın onay süreci Türkiye'de 27 Kasım'da Resmî Gazete'de yayımlanarak tamamlandı. Aynı gün İslamabad'da Bakan Fidan, Millî Savunma Bakanı Güler ve Genelkurmay Başkanı Orgeneral Bayraktaroğlu'nun katılımıyla Stratejik Siyasi ve Savunma Komitesi'nin ikinci toplantısı yapıldı; bir üyeye saldırının üçüne yapılmış sayılacağı ilkesi yinelendi ve Suudi Arabistan'da kurulacak sekreteryanın işleyişi değerlendirildi.",
      en: "Türkiye completed domestic ratification of the Makkah Joint Defence Agreement with Saudi Arabia and Pakistan upon publication in the Official Gazette on 27 November. On the same day, Ministers Fidan and Güler and Chief of General Staff Gen. Bayraktaroğlu attended the second Strategic Political and Defence Committee meeting in Islamabad, reaffirming that an armed attack against one member is an attack against all and reviewing the operationalisation of the Alliance's Secretariat in Saudi Arabia."
    },
    sinavNotu: {
      tr: "Anlaşmanın ortak savunma maddesi NATO'nun 5. maddesiyle karşılaştırılarak mülakatlarda sorulabilir. NATO üyeliğiyle birlikte bölgesel savunma paktı yürütülmesi, Türkiye'nin çok boyutlu güvenlik politikasının güncel bir örneğidir.",
      en: "The pact's collective defence clause may be compared with NATO's Article 5 in interviews. Maintaining a regional defence alliance alongside NATO membership illustrates Türkiye's multi-dimensional security policy."
    },
    konu: "iran-korfez", tur: "resmi",
    kaynak: "https://www.mfa.gov.tr/second-meeting-of-the-strategic-political-and-defence-committee-s-pdc-of-the-makkah-alliance-for-defence-islamabad--27-november-2026.en.mfa"
  },
  {
    tarih: "2026-11-22",
    baslik: { tr: "COP31 Antalya İklim Konferansı kapsayıcı anlaşma olmadan kapandı", en: "COP31 Antalya Climate Conference closes without an overarching agreement" },
    ozet: {
      tr: "9 Kasım'da Antalya'da başlayan BM İklim Değişikliği Konferansı (COP31), iki günlük uzatmanın ardından 22 Kasım'da kapsayıcı bir siyasi sonuç belgesi ('Antalya Paktı') üzerinde uzlaşı sağlanamadan sona erdi. AB, Birleşik Krallık ve küçük ada devletleri taslak metnin fosil yakıtlardan çıkış dilini zayıflattığı gerekçesiyle karşı çıktı; konferansta yalnızca uyum ve adil geçişe dair sınırlı teknik kararlar ile gönüllü girişimler kabul edildi.",
      en: "The UN Climate Change Conference (COP31), which opened in Antalya on 9 November, closed on 22 November after two days of overtime without consensus on an overarching cover decision ('Antalya Pact'). The EU, the UK and small island states objected that the draft weakened language on transitioning away from fossil fuels; only limited technical decisions on adaptation and just transition, along with voluntary pledges, were adopted."
    },
    sinavNotu: {
      tr: "Türkiye'nin ev sahipliği, Avustralya'nın müzakere başkanlığı yaptığı ikili model çok taraflı iklim diplomasisinde bir ilkti. Fosil yakıt üreticileri ile AB/ada devletleri arasındaki ayrışma ve 'ortak fakat farklılaştırılmış sorumluluklar' ilkesi sınavda öne çıkan kavramlardır.",
      en: "The dual model—Türkiye hosting while Australia presided over negotiations—was unprecedented in climate diplomacy. Divisions between fossil fuel producers and the EU/island states, and the principle of 'common but differentiated responsibilities', are key exam themes."
    },
    konu: "enerji-iklim", tur: "haber",
    kaynak: "https://www.un.org/en/climatechange/cop31"
  },
  {
    tarih: "2026-11-09",
    baslik: { tr: "COP31 İklim Konferansı Antalya'da başladı", en: "COP31 Climate Change Conference opens in Antalya" },
    ozet: {
      tr: "BM İklim Değişikliği Konferansı (COP31), 9-20 Kasım tarihlerinde Antalya Expo Merkezi'nde toplanıyor. COP Başkanı Çevre, Şehircilik ve İklim Değişikliği Bakanı Murat Kurum; COP30'da varılan uzlaşı gereği müzakerelere Avustralya başkanlık ediyor. Dünya Liderleri Zirvesi 11-12 Kasım'da yapılacak; gündemde ulusal iklim planlarının yetersizliği, uyum finansmanı ve kayıp ve zarar fonu öne çıkıyor.",
      en: "The UN Climate Change Conference (COP31) meets at the Antalya Expo Centre on 9–20 November. The COP President is Minister of Environment, Urbanisation and Climate Change Murat Kurum; under the arrangement agreed at COP30, Australia presides over the negotiations. The World Leaders' Summit is on 11–12 November; the agenda is led by insufficient national climate plans, adaptation finance and the loss and damage fund."
    },
    sinavNotu: {
      tr: "Türkiye ile Avustralya arasındaki ev sahipliği/başkanlık paylaşımı COP tarihinde alışılmadık bir model. Türkiye'nin Paris Anlaşması'nı 2021'de onaylaması ve 2053 net sıfır hedefi sorulabilir. Katılımın önceki COP'lara göre düşük kalması, iklim diplomasisindeki genel yavaşlama olarak yorumlanıyor.",
      en: "The hosting/presidency split between Türkiye and Australia is an unusual model in COP history. Türkiye's ratification of the Paris Agreement in 2021 and its 2053 net zero target are likely questions. Lower attendance than at previous COPs is read as a broader slowdown in climate diplomacy."
    },
    konu: "enerji-iklim", tur: "haber",
    kaynak: "https://www.climateandcapitalmedia.com/cop31-antalya-preview/"
  },
  {
    tarih: "2026-11-08",
    baslik: { tr: "Erdoğan, Karabağ Zaferi'nin 6. yılında Şuşa'da", en: "Erdoğan in Shusha on the 6th anniversary of the Karabakh victory" },
    ozet: {
      tr: "Cumhurbaşkanı Erdoğan, 8 Kasım Zafer Günü dolayısıyla Azerbaycan'ı ziyaret etti ve Şuşa'da Cumhurbaşkanı Aliyev tarafından resmî törenle karşılandı. İki lider ortak basın toplantısında 'tek millet, iki devlet' anlayışını ve 2021 Şuşa Beyannamesi'ni vurguladı; Erdoğan Güney Kafkasya'nın artık işbirliği ve kalkınma alanı olarak anıldığını söyledi.",
      en: "President Erdoğan visited Azerbaijan for Victory Day on 8 November and was received by President Aliyev with an official ceremony in Shusha. At a joint press conference, the two leaders stressed the 'one nation, two states' principle and the 2021 Shusha Declaration; Erdoğan said the South Caucasus is now described as an area of cooperation and development."
    },
    sinavNotu: {
      tr: "Şuşa Beyannamesi (15 Haziran 2021) karşılıklı yardım hükmü içeren bir müttefiklik belgesi. Ziyaret, Aliyev'in Ankara'daki TDT Zirvesi'ne katılmamasının ardından yapıldı; ilişkilerin üst düzeyde teyidi olarak okunabilir.",
      en: "The Shusha Declaration (15 June 2021) is an alliance document with a mutual assistance clause. The visit came after Aliyev did not attend the OTS Summit in Ankara and can be read as a reaffirmation of ties at the highest level."
    },
    konu: "turk-dunyasi", tur: "haber",
    kaynak: "https://www.hurriyet.com.tr/gundem/karabag-zaferi-cumhurbaskani-erdogan-azerbaycana-gitti-43370174"
  },
  {
    tarih: "2026-11-07",
    baslik: { tr: "Fidan, TRT World Forum'da bağlantısallık ve deniz yollarını anlattı", en: "Fidan on connectivity and sea routes at the TRT World Forum" },
    ozet: {
      tr: "Bakan Fidan, İstanbul'daki TRT World Forum 2026'da deniz yolları, dar geçitler ve koridorlar oturumunda konuştu. Fidan, Karadeniz'deki seyrüsefer koridorlarının ve boru hatlarının çatışma ve baskı aracına dönüşebileceği uyarısında bulundu, bölgesel kapasitelerin güçlendirilmesi ve 'birden fazla sorumluluk merkezi' oluşturulması çağrısı yaptı. Orta Koridor'u ve Irak üzerinden Körfez'i Avrupa'ya bağlayacak hattı örnek gösterdi.",
      en: "Minister Fidan spoke at a session on sea routes, chokepoints and corridors at the TRT World Forum 2026 in Istanbul. He warned that Black Sea shipping corridors and pipelines could become instruments of conflict and pressure, and called for stronger regional capacities and 'multiple centres of responsibility'. He cited the Middle Corridor and the planned route linking the Gulf to Europe via Iraq as examples."
    },
    sinavNotu: {
      tr: "Bölgesel sahiplenme ('bölge sorunlarına bölgesel çözüm') Fidan döneminin ana temalarından. Kalkınma Yolu Projesi ve Orta Koridor, Hürmüz krizi ortamında alternatif ulaştırma hatları olarak sık soruluyor. Fidan aynı konuşmada Türkiye, Suudi Arabistan ve Pakistan'ı bir araya getiren Mekke savunma ittifakına da değindi.",
      en: "Regional ownership ('regional solutions to regional problems') is a key theme of Fidan's tenure. The Development Road Project and the Middle Corridor are frequently asked about as alternative transport routes amid the Hormuz crisis. In the same speech Fidan also referred to the Mecca defence alliance bringing together Türkiye, Saudi Arabia and Pakistan."
    },
    konu: "iran-korfez", tur: "haber",
    kaynak: "https://www.milliyet.com.tr/dunya/son-dakika-disisleri-bakani-hakan-fidan-turkiye-surdurulebilir-diplomasiyi-saglamaya-calisiyor-7696204"
  },
  {
    tarih: "2026-11-04",
    baslik: { tr: "Avrupa Komisyonu 2026 Türkiye Raporu ve Dışişleri Bakanlığının tepkisi", en: "European Commission's 2026 Türkiye Report and the Ministry of Foreign Affairs' response" },
    ozet: {
      tr: "Komisyon, genişleme paketi kapsamında yayımladığı raporda katılım müzakerelerinin 2018'den beri durma noktasında olduğunu belirtti; demokrasi, hukukun üstünlüğü, yargı bağımsızlığı ve temel haklarda gerilemeye dikkat çekti, ekonomiyi ve Türkiye'nin Avrupa güvenliğindeki rolünü ise olumlu değerlendirdi. Dışişleri Bakanlığı yazılı açıklamasında siyasi kriterler, yargı ve temel haklara ilişkin iddiaları mesnetsiz bularak reddetti ve raporu çifte standartla eleştirdi. Bakanlık ekonomiye ve savunma rolüne dair tespitleri memnuniyetle karşıladı ve Gümrük Birliği'nin güncellenmesi çağrısını yineledi.",
      en: "In its report, published as part of the enlargement package, the Commission said accession negotiations have been at a standstill since 2018; it pointed to backsliding on democracy, the rule of law, judicial independence and fundamental rights, while assessing the economy and Türkiye's role in European security positively. In a written statement, the Ministry of Foreign Affairs rejected the claims on political criteria, the judiciary and fundamental rights as unfounded and criticised the report for double standards. The Ministry welcomed the findings on the economy and the defence role and renewed its call to modernise the Customs Union."
    },
    sinavNotu: {
      tr: "Yıllık ilerleme raporlarının yapısı: siyasi kriterler, ekonomik kriterler ve fasıllar (ör. 23. Fasıl Yargı ve Temel Haklar, 31. Fasıl Dış, Güvenlik ve Savunma Politikası). Rapora göre Türkiye 2025'te AB'nin beşinci büyük ticaret ortağı. Bakanlık ayrıca Kıbrıs ve Doğu Akdeniz değerlendirmelerini reddetti; 'AB'nin Kıbrıs'ta taraf tutması' Türkiye'nin yerleşik eleştirisi.",
      en: "Structure of the annual reports: political criteria, economic criteria and chapters (e.g. Chapter 23 Judiciary and Fundamental Rights, Chapter 31 Foreign, Security and Defence Policy). According to the report, Türkiye was the EU's fifth-largest trading partner in 2025. The Ministry also rejected the assessments on Cyprus and the Eastern Mediterranean; 'the EU taking sides on Cyprus' is a long-standing Turkish criticism."
    },
    konu: "ab", tur: "haber",
    kaynak: "https://enlargement.ec.europa.eu/turkiye-report-2026_en"
  },
  {
    tarih: "2026-10-31",
    baslik: { tr: "Zelenski'nin İstanbul ziyareti", en: "Zelenskyy's visit to Istanbul" },
    ozet: {
      tr: "Cumhurbaşkanı Erdoğan, Ukrayna Devlet Başkanı Zelenski'yi Dolmabahçe'de kabul etti. Görüşmede Ukrayna'da barış çabaları ve Karadeniz'deki seyrüsefer güvenliği ele alındı; Erdoğan sivil gemilere yönelik saldırıların kabul edilemez olduğunu söyledi. Zelenski, Kasım'ın ilk yarısında ABD-Rusya-Ukrayna üçlü görüşmelerine hazırlanıldığını ve Türkiye'nin ev sahipliği seçeneğinin de konuşulduğunu belirtti.",
      en: "President Erdoğan received Ukrainian President Zelenskyy at Dolmabahçe. The talks covered peace efforts in Ukraine and safety of navigation in the Black Sea; Erdoğan said attacks on civilian vessels were unacceptable. Zelenskyy said a trilateral US–Russia–Ukraine round was being prepared for the first half of November and that the option of Türkiye as host had also been discussed."
    },
    sinavNotu: {
      tr: "Türkiye'nin Montrö Sözleşmesi'nden gelen Karadeniz sorumluluğu ve 2022 Tahıl Koridoru deneyimi. Müzakere yeri Körfez'e kaysa da Türkiye kolaylaştırıcı rolünü canlı tutmaya çalışıyor.",
      en: "Türkiye's Black Sea responsibilities under the Montreux Convention and the 2022 Grain Corridor experience. Although the talks venue has shifted to the Gulf, Türkiye is trying to keep its facilitation role alive."
    },
    konu: "rusya-ukrayna", tur: "haber",
    kaynak: "https://www.hurriyetdailynews.com/erdogan-zelensky-meet-on-war-and-black-sea-security-228843"
  },
  {
    tarih: "2026-10-30",
    baslik: { tr: "Türk Devletleri Teşkilatı 13. Zirvesi — Ankara", en: "13th Summit of the Organization of Turkic States — Ankara" },
    ozet: {
      tr: "Ankara'daki zirvede dönem başkanlığı Azerbaycan'dan Türkiye'ye geçti ve 163 maddelik Ankara Beyannamesi kabul edildi. Beyanname savunma sanayii, siber güvenlik, Orta Koridor ve enerji hatlarında işbirliğini öngörüyor; Kıbrıs Türklerinin eşit haklarına destek de yer aldı. Özbekistan'dan Mirvohid Azimov yeni Genel Sekreter oldu; Azerbaycan zirvede Dışişleri Bakanı Bayramov düzeyinde temsil edildi.",
      en: "At the Ankara summit, the chairmanship passed from Azerbaijan to Türkiye and the 163-point Ankara Declaration was adopted. The declaration provides for cooperation on the defence industry, cybersecurity, the Middle Corridor and energy routes, and includes support for the equal rights of Turkish Cypriots. Mirvokhid Azimov of Uzbekistan became the new Secretary-General; Azerbaijan was represented by Minister of Foreign Affairs Bayramov."
    },
    sinavNotu: {
      tr: "TDT'nin yapısı: 5 üye (Türkiye, Azerbaycan, Kazakistan, Kırgızistan, Özbekistan), gözlemciler (Macaristan, Türkmenistan, KKTC). Orta Koridor ve Zengezur bağlantıları sık sorulur. 2027 zirvesi Özbekistan'da.",
      en: "OTS structure: 5 members (Türkiye, Azerbaijan, Kazakhstan, Kyrgyzstan, Uzbekistan) and observers (Hungary, Turkmenistan, the TRNC). The Middle Corridor and the Zangezur link are frequent questions. The 2027 summit will be in Uzbekistan."
    },
    konu: "turk-dunyasi", tur: "haber",
    kaynak: "https://www.dailysabah.com/politics/turkic-states-adopt-163-point-declaration-to-deepen-strategic-ties/news/amp"
  },
  {
    tarih: "2026-10-30",
    baslik: { tr: "Türkiye, Sinirlioğlu'nu BM Genel Sekreterliğine aday gösterdi", en: "Türkiye nominates Sinirlioğlu for Secretary General of the UN" },
    ozet: {
      tr: "Cumhurbaşkanı Erdoğan'ın imzasını taşıyan aday mektubu, BM Daimi Temsilcisi aracılığıyla Genel Kurul ve Güvenlik Konseyi başkanlarına iletildi. Aday, AGİT Genel Sekreteri ve eski Dışişleri Bakanı Feridun Sinirlioğlu. Bakan Fidan adaylığı, seçim sürecindeki tıkanıklığı aşmaya yönelik diplomatik bir katkı olarak nitelendirdi.",
      en: "A nomination letter signed by President Erdoğan was transmitted by Türkiye's Permanent Representative to the Presidents of the General Assembly and the Security Council. The candidate is Feridun Sinirlioğlu, OSCE Secretary-General and former Minister of Foreign Affairs. Minister Fidan described the candidacy as a diplomatic contribution to overcoming the deadlock in the selection process."
    },
    sinavNotu: {
      tr: "Genel Sekreter seçimi: Güvenlik Konseyi tavsiyesi (en az 9 oy, daimi üyelerin vetosu yok) + Genel Kurul ataması. Bölgesel rotasyon geleneği ve Güvenlik Konseyi'nin seçilmiş üyelerinin (ör. Yunanistan) tutumu belirleyici olabilir.",
      en: "Secretary-General selection: Security Council recommendation (at least 9 votes, no veto by a permanent member) followed by General Assembly appointment. The regional rotation tradition and the positions of elected Council members (e.g. Greece) may prove decisive."
    },
    konu: "arabuluculuk", tur: "haber",
    kaynak: "https://en.yenisafak.com/world/turkiye-nominates-sinirlioglu-to-break-un-deadlock-3725045"
  },
  {
    tarih: "2026-10-30",
    baslik: { tr: "G20 Dışişleri Bakanları Toplantısı ve Türkiye–ABD temasları", en: "G20 Foreign Ministers' Meeting and Türkiye–US contacts" },
    ozet: {
      tr: "Bakan Fidan, 30-31 Ekim'de Atlanta'daki G20 Dışişleri Bakanları Toplantısı'na katıldı ve ABD, Almanya, Japonya, Endonezya ve Meksika dışişleri bakanlarıyla görüştü. ABD Dışişleri Bakanlığına göre Fidan ile Rubio, Aralık'taki G20 Liderler Zirvesi öncesinde ikili ilişkileri ilerletmenin yollarını ele aldı. Bundan iki gün önce Cumhurbaşkanı Erdoğan ile Başkan Trump telefonda Ukrayna, Yemen ve Hürmüz Boğazı'ndaki gelişmeleri görüştü.",
      en: "Minister Fidan attended the G20 Foreign Ministers' Meeting in Atlanta on 30–31 October and met the ministers of foreign affairs of the US, Germany, Japan, Indonesia and Mexico. According to the US State Department, Fidan and Rubio discussed ways to advance bilateral ties ahead of the G20 Leaders' Summit in December. Two days earlier, President Erdoğan and President Trump discussed Ukraine, Yemen and the Strait of Hormuz by telephone."
    },
    sinavNotu: {
      tr: "Türkiye G20'nin kurucu üyesi. Bakanlar toplantısı ortak bildiri olmadan bitti (bkz. Dünya Gündemi); bu, çok taraflı forumlarda uzlaşı zorluğunun güncel bir örneği.",
      en: "Türkiye is a founding member of the G20. The ministerial ended without a joint communiqué (see World Agenda), a current example of how hard consensus has become in multilateral forums."
    },
    konu: "nato-abd", tur: "resmi",
    kaynak: "https://www.mfa.gov.tr/sayin-bakanimizin-g20-disisleri-bakanlari-toplantisi-na-katilimi-30-31-ekim-2026-atlanta.en.mfa"
  }
];

// YAKLAŞAN ETKİNLİKLER — tarih geçince "DUYURULAR" listesine taşıyabilirsin
const YAKLASAN = [
  {
    tarih: "2027-01-01",
    baslik: { tr: "Litvanya, AB Konseyi dönem başkanlığını devralıyor (1 Ocak – 30 Haziran 2027)", en: "Lithuania assumes the presidency of the Council of the European Union (1 January – 30 June 2027)" },
    not: { tr: "Türkiye–AB ilişkileri, Gümrük Birliği'nin güncellenmesi ve Avrupa güvenliği dosyaları açısından takip edilecek.", en: "To be followed for Türkiye–EU relations, Customs Union modernisation and European security." },
    kaynak: "https://lithuanian-presidency.consilium.europa.eu/en/"
  },
  {
    tarih: "2027-01-18",
    baslik: { tr: "Dünya Ekonomik Forumu (WEF) Yıllık Toplantısı — Davos (18–22 Ocak 2027)", en: "World Economic Forum (WEF) Annual Meeting — Davos (18–22 January 2027)" },
    not: { tr: "Küresel ekonomi, enerji koridorları ve çok taraflı diplomasi temasları.", en: "High-level contacts on the global economy, energy corridors and multilateral diplomacy." },
    kaynak: "https://events.weforum.org/en/events/world-economic-forum-annual-meeting-2027/home"
  },
  {
    tarih: "2027-02-12",
    baslik: { tr: "63. Münih Güvenlik Konferansı — Münih (12–14 Şubat 2027)", en: "63rd Munich Security Conference — Munich (12–14 February 2027)" },
    not: { tr: "NATO, Avrupa güvenlik mimarisi ve bölgesel kriz başlıklarında üst düzey Türk katılımı bekleniyor.", en: "High-level Turkish participation expected on NATO, European security architecture and regional crises." },
    kaynak: "https://securityconference.org/en/events/msc-2027/"
  }
];
