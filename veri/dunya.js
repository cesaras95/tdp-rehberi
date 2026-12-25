// =============================================================
// DÜNYA GÜNDEMİ — güncel uluslararası ilişkiler haberleri (iki dilli)
// Bu liste Türkiye dışındaki küresel gelişmeleri izler.
// YENİ HABER EKLEMEK İÇİN: en üste yeni bir { ... } bloğu ekle.
// bolge: Avrupa, Orta Doğu, Avrasya, Asya-Pasifik, Amerika, Afrika, Küresel
// baglanti: Bu gelişmenin Türkiye ile ilgisi (sınavda "Türkiye perspektifi" için)
// =============================================================

const DUNYA_GUNCELLEME = { tr: "25 Aralık 2026", en: "25 December 2026" };

const DUNYA = [
  {
    tarih: "2026-12-24",
    bolge: { tr: "Avrasya", en: "Eurasia" },
    baslik: { tr: "Ukrayna–Rusya: Abu Dabi sonrası esir takasları ve bayram ateşkesleri", en: "Ukraine–Russia: post-Abu Dhabi prisoner swaps and holiday truces" },
    ozet: {
      tr: "10–11 Kasım'da Abu Dabi'de ABD arabuluculuğunda yapılan üçlü görüşmeler toprak ve güvenlik güvencelerinde atılım sağlamasa da Aralık ayında binlerce kişinin serbest bırakıldığı geniş kapsamlı esir takaslarının önünü açtı. Başkan Trump'ın girişimiyle Noel ve Yeni Yıl dönemlerini kapsayan kısa süreli, aşamalı ateşkesler duyuruldu; Zelenski, müzakerelerin yeni yıl tatilinin ardından Abu Dabi'de sürmesini önerdi.",
      en: "Although the US-mediated trilateral talks in Abu Dhabi on 10–11 November yielded no breakthrough on territory or security guarantees, they paved the way for large-scale prisoner exchanges in December returning thousands of captives. Following a push by President Trump, brief phased truces covering Christmas and the New Year were announced; Zelenskyy proposed resuming talks in Abu Dhabi after the holiday period."
    },
    baglanti: {
      tr: "Türkiye, 2022–2025 İstanbul görüşmeleri ve esir takası arabuluculuğuyla öne çıkmıştı; müzakere platformunun ABD–BAE eksenine kayması Türkiye'nin kolaylaştırıcı rolü ve Karadeniz güvenliği açısından izlenmeli.",
      en: "Türkiye previously stood out through the 2022–2025 Istanbul talks and prisoner-swap mediation; the shift of the negotiating platform to the US–UAE track is worth watching for Türkiye's facilitation role and Black Sea security."
    },
    kaynak: "https://kyivindependent.com/zelensky-plans-to-call-trump-on-dec-23-about-air-defenses/"
  },
  {
    tarih: "2026-12-24",
    bolge: { tr: "Orta Doğu", en: "Middle East" },
    baslik: { tr: "Hürmüz Boğazı krizi onuncu ayında: ABD refakati ve genişleyen deniz saldırıları", en: "Strait of Hormuz crisis in its tenth month: US escorts and widening maritime attacks" },
    ozet: {
      tr: "Şubat 2026'da başlayan ABD–İsrail–İran çatışması onuncu ayına girerken ABD ordusu, deniz refakati altında 4.500'ü aşkın ticari geminin Hürmüz Boğazı'ndan geçtiğini açıkladı. İran'ın kendi deniz ihracatı ABD ablukası altında durma noktasına gelirken CENTCOM mayın döşemeye çalışan insansız deniz araçlarını engellediğini bildirdi; İran bağlantılı unsurların Aralık'ta Basra açıkları dâhil gemiden gemiye petrol transferlerini hedef aldığı aktarıldı.",
      en: "As the US–Israel–Iran conflict that began in February 2026 enters its tenth month, the US military reported that more than 4,500 commercial vessels had transited the Strait of Hormuz under naval protection. While Iran's own seaborne exports remain choked off by the US blockade, CENTCOM reported intercepting Iranian mine-laying sea drones, and Iran-aligned actors reportedly widened attacks to ship-to-ship oil transfers, including near Basra."
    },
    baglanti: {
      tr: "Küresel petrol stoklarının erimesi ve deniz yollarının güvenliği Türkiye'nin enerji ithalat maliyetlerini doğrudan etkiliyor; kriz, Orta Koridor ve Irak üzerinden Kalkınma Yolu gibi alternatif güzergâhlara verilen önemi artırıyor.",
      en: "Depleting global oil inventories and maritime insecurity directly affect Türkiye's energy import costs, heightening the importance Ankara places on alternative corridors such as the Middle Corridor and the Development Road through Iraq."
    },
    kaynak: "https://www.cnn.com/2026/12/19/business/iran-widens-attacks-threatening-oil-supplies-prices"
  },
  {
    tarih: "2026-12-23",
    bolge: { tr: "Küresel", en: "Global" },
    baslik: { tr: "BM Genel Sekreteri seçiminde tıkanıklık: Catherine Pollard geçici olarak atandı", en: "Deadlock in UN Secretary-General selection: Catherine Pollard appointed caretaker" },
    ozet: {
      tr: "BM Güvenlik Konseyi, 11 tur gayriresmî yoklama oylamasına rağmen António Guterres'in yerine kalıcı bir adayda uzlaşamayınca 21 Aralık'ta 2846 sayılı kararı oybirliğiyle kabul etti. Karar doğrultusunda BM Genel Kurulu, 23 Aralık'ta Guyana uyruklu BM Genel Sekreter Yardımcısı Catherine Pollard'ı 1 Ocak–28 Şubat 2027 dönemi için geçici (caretaker) Genel Sekreter olarak atadı; karar gereği Pollard kalıcı görev için aday olamayacak.",
      en: "After 11 informal straw polls failed to yield consensus on a permanent successor to António Guterres, the UN Security Council unanimously adopted Resolution 2846 on 21 December. On 23 December, the General Assembly appointed Catherine Pollard of Guyana, Under-Secretary-General for Management Strategy, Policy and Compliance, as Caretaker Secretary-General from 1 January to 28 February 2027; under the resolution, she is ineligible for the permanent post."
    },
    baglanti: {
      tr: "BM tarihinde nadir görülen bu geçici atama, P5 ülkeleri arasındaki kutuplaşmanın göstergesi. Türkiye'nin Ekim sonunda aday gösterdiği Feridun Sinirlioğlu'nun da yer aldığı süreç 2027 başında yeniden şekillenecek; Türkiye'nin BMGK reformu söylemiyle doğrudan bağlantılı.",
      en: "This rare caretaker appointment highlights polarisation among the P5 permanent members. The selection process—in which Türkiye nominated Feridun Sinirlioğlu in late October—will resume in early 2027 and connects directly to Türkiye's call for Security Council reform."
    },
    kaynak: "https://news.un.org/en/story/2026/12/1169042"
  },
  {
    tarih: "2026-12-16",
    bolge: { tr: "Avrupa", en: "Europe" },
    baslik: { tr: "AB Liderler Zirvesi: Ukrayna'ya destek teyit edildi, uzun vadeli bütçe Ocak'a ertelendi", en: "European Council: support for Ukraine reaffirmed, long-term budget deferred to January" },
    ozet: {
      tr: "17–18 Aralık için planlanan ve yeni Çok Yıllı Mali Çerçeve'yi (MFF) ele alacak zirve uzlaşı sağlanamaması üzerine 21–22 Ocak 2027'ye ertelendi; AB liderleri 16 Aralık'ta Brüksel'de bir günlük toplantı yaptı. Zirvede Ukrayna'ya siyasi, mali ve askerî desteğin süreceği vurgulandı ve 'Tek Avrupa, Tek Pazar' rekabetçilik gündemi görüşüldü; aynı gün yapılan AB–Hindistan liderler toplantısında serbest ticaret anlaşması imzalandı.",
      en: "The summit originally scheduled for 17–18 December to negotiate the next Multiannual Financial Framework (MFF) was postponed to 21–22 January 2027 due to a lack of consensus; EU leaders instead held a one-day meeting in Brussels on 16 December. Leaders reaffirmed political, financial and military support for Ukraine and reviewed the 'One Europe, One Market' agenda, while an EU–India leaders' meeting on the same day marked the signing of an EU–India free trade agreement."
    },
    baglanti: {
      tr: "AB–Hindistan STA'sı, Türkiye'nin AB Gümrük Birliği nedeniyle yaşadığı asimetri sorununu (AB'nin STA imzaladığı ülkelerin Türkiye pazarına ayrıcalıklı erişimi) yeniden gündeme taşıyabilir. Ocak 2027'de AB dönem başkanlığı İrlanda'dan Litvanya'ya geçiyor.",
      en: "The EU–India FTA may bring back to the fore the asymmetry Türkiye faces under the EU Customs Union, whereby countries signing FTAs with the EU gain preferential access to the Turkish market. In January 2027, the EU Council presidency passes from Ireland to Lithuania."
    },
    kaynak: "https://newsroom.consilium.europa.eu/events/20261216-european-council-december-2026"
  },
  {
    tarih: "2026-12-15",
    bolge: { tr: "Küresel", en: "Global" },
    baslik: { tr: "Miami G20 Zirvesi: Doral Bildirisi kabul edildi, Brezilya imzalamadı", en: "Miami G20 Summit: Doral Declaration adopted, Brazil withholds endorsement" },
    ozet: {
      tr: "ABD dönem başkanlığında 14–15 Aralık'ta Miami'de düzenlenen G20 Liderler Zirvesi, ekonomik büyüme, düzenlemelerin azaltılması, enerji egemenliği ve yapay zekâya odaklanan Doral Bildirisi ile sona erdi. Önceki zirvelerin aksine metinde iklim değişikliği hedeflerine ve Ukrayna savaşına açıkça yer verilmedi; Güney Afrika zirveye davet edilmezken Brezilya bildiriyi onaylamayan tek katılımcı ülke oldu.",
      en: "Held in Miami on 14–15 December under the US presidency, the G20 Leaders' Summit concluded with the Doral Declaration focusing on economic growth, deregulation, energy sovereignty and artificial intelligence. Unlike previous communiqués, the text omitted explicit climate change targets and did not name the war in Ukraine; South Africa was not invited, and Brazil was the sole participating member to withhold endorsement."
    },
    baglanti: {
      tr: "G20'nin kurucu üyesi Türkiye zirvede Cumhurbaşkanı Erdoğan tarafından temsil edildi; zirve marjındaki Erdoğan–Trump görüşmesi S-400 ve F-35 dosyasında yeni bir sürecin önünü açtı (bkz. Türkiye Gündemi).",
      en: "Türkiye, a founding G20 member, was represented by President Erdoğan; his bilateral meeting with President Trump on the margins paved the way for movement on the S-400 and F-35 files (see Türkiye Agenda)."
    },
    kaynak: "https://www.cfr.org/articles/an-expert-breakdown-of-the-2026-g20-summit-in-miami"
  },
  {
    tarih: "2026-11-19",
    bolge: { tr: "Asya-Pasifik", en: "Asia-Pacific" },
    baslik: { tr: "Shenzhen APEC Zirvesi'nde ilk ABD–Çin–Rusya üçlü liderler görüşmesi", en: "First US–China–Russia trilateral leaders' meeting at Shenzhen APEC Summit" },
    ozet: {
      tr: "Çin'in ev sahipliğinde 18–19 Kasım'da Shenzhen'de yapılan 33. APEC Zirvesi'nde 'Shenzhen Perspektifi' belgesi kabul edildi; ABD Başkanı Trump ile Çin Devlet Başkanı Şi stratejik istikrar için eylem planı hazırlama konusunda anlaştı. Ardından Şi, Trump ve Rusya Devlet Başkanı Putin ilk kez üçlü zirvede bir araya gelerek enerji akışlarının istikrarı, nükleer riskin azaltılması ve BM reformuna değinen dört maddelik bir barış bildirisi yayımladı.",
      en: "At the 33rd APEC Leaders' Meeting in Shenzhen on 18–19 November, members adopted the 'Shenzhen Outlook', and Presidents Trump and Xi agreed to draft an action plan for strategic stability. Subsequently, Xi, Trump and Russian President Putin held an unprecedented trilateral summit, issuing a four-point declaration addressing stable energy flows, nuclear risk reduction, international court jurisdiction and UN reform."
    },
    baglanti: {
      tr: "Büyük güçler arasındaki doğrudan temaslar ve çok taraflı kurumlardaki yetki tartışmaları, çok kutuplu sistemde orta güçlerin (Türkiye dâhil) denge politikası açısından önemli bir arka plan oluşturuyor.",
      en: "Direct great-power engagements and debates over the jurisdiction of multilateral institutions provide an important backdrop for middle powers, including Türkiye, pursuing balancing policies in a multipolar system."
    },
    kaynak: "https://www.china-briefing.com/news/apec-2026-in-shenzhen-what-the-leaders-meeting-and-trump-xi-talks-mean-for-business/"
  },
  {
    tarih: "2026-11-08",
    bolge: { tr: "Avrasya", en: "Eurasia" },
    baslik: { tr: "Ukrayna: Abu Dabi'de ABD arabuluculuğunda yeni tur, Avrupalılar da katılacak", en: "Ukraine: new US-mediated round in Abu Dhabi, with European participation" },
    ozet: {
      tr: "ABD özel temsilcisi Witkoff, Ukrayna ve Rusya heyetlerinin 10-11 Kasım'da Abu Dabi'de teknik düzeyde bir araya geleceğini açıkladı; Kremlin katılımı doğruladı. Bu, ABD arabuluculuğundaki son turun yapıldığı Şubat'tan bu yana ilk görüşme olacak. Fransa Dışişleri Bakanı Barrot Avrupalıların da masada temsil edileceğini söyledi; toprak ve güvenlik güvenceleri konusundaki ayrılıklar sürüyor.",
      en: "US envoy Witkoff announced that Ukrainian and Russian delegations would meet at technical level in Abu Dhabi on 10–11 November; the Kremlin confirmed its participation. It will be the first US-mediated round since February. French Minister of Foreign Affairs Barrot said the Europeans would be represented at the table; differences over territory and security guarantees remain."
    },
    baglanti: {
      tr: "Türkiye, Zelenski'nin 31 Ekim ziyaretinde ev sahipliği seçeneğini gündeme getirmişti; müzakerelerin Körfez'de sürmesi Türkiye'nin kolaylaştırıcı rolü açısından izlenmeli. Karadeniz seyrüsefer güvenliği Türkiye için öncelikli başlık.",
      en: "Türkiye raised the option of hosting during Zelenskyy's 31 October visit; the continuation of talks in the Gulf is worth following for Türkiye's facilitation role. Safety of navigation in the Black Sea is a priority issue for Türkiye."
    },
    kaynak: "https://www.investing.com/news/world-news/europeans-will-join-ukraine-talks-in-abu-dhabi-french-minister-says-5010393"
  },
  {
    tarih: "2026-11-07",
    bolge: { tr: "Orta Doğu", en: "Middle East" },
    baslik: { tr: "ABD, Hürmüz'deki Keşm Adası'na sınırlı saldırı düzenledi", en: "US carries out limited strikes on Qeshm Island in the Strait of Hormuz" },
    ozet: {
      tr: "Başkan Trump, İran devlet medyasının Keşm Adası'na füze isabet ettiğini bildirmesinin ardından ABD'nin İran'a 'küçük' saldırılar düzenlediğini doğruladı; saldırıların İran hava savunma unsurlarını hedef aldığı bildirildi. İran Hürmüz Boğazı'ndaki ablukasını, ABD de İran limanlarına karşı ablukasını sürdürüyor. Taraflar arasında arabulucular aracılığıyla temaslar devam ediyor, ancak ABD Dışişleri Bakanı Rubio bir atılımın yakın olmadığını söyledi.",
      en: "President Trump confirmed that the US had carried out 'minor' strikes on Iran after Iranian state media reported missiles hitting Qeshm Island; the strikes were reported to target Iranian air defence assets. Iran maintains its blockade of the Strait of Hormuz, and the US its counter-blockade of Iranian ports. Contacts continue through mediators, but US Secretary of State Rubio said a breakthrough was not imminent."
    },
    baglanti: {
      tr: "Enerji güvenliği ve petrol fiyatları; Türkiye'nin 'savaşın yayılmaması' ve diplomatik çözüm çağrısı. Fidan'ın TRT World Forum'da dar geçitlerin baskı aracına dönüşmesine ilişkin uyarısıyla bağlantılı (bkz. Türkiye Gündemi).",
      en: "Energy security and oil prices; Türkiye's call to prevent the war from spreading and for a diplomatic solution. Linked to Fidan's warning at the TRT World Forum about chokepoints becoming instruments of pressure (see Türkiye Agenda)."
    },
    kaynak: "https://www.cbsnews.com/live-updates/iran-war-trump-us-strait-hormuz-persian-gulf/"
  },
  {
    tarih: "2026-11-04",
    bolge: { tr: "Amerika", en: "Americas" },
    baslik: { tr: "ABD ara seçimleri: Demokratlar Kongre'nin iki kanadını da kazandı", en: "US midterms: Democrats win both chambers of Congress" },
    ozet: {
      tr: "3 Kasım ara seçimlerinde Demokrat Parti hem Temsilciler Meclisi'nde hem de Senato'da çoğunluğu elde etti. AP'nin 4 Kasım itibarıyla açıkladığı sonuçlara göre Demokratlar Meclis'te 218 eşiğini aşarak 225, Senato'da 54 sandalyeye ulaştı; bazı yarışların sonucu henüz kesinleşmedi. Cumhuriyetçilerin elindeki en az yedi Senato koltuğu Demokratlara geçti.",
      en: "In the 3 November midterm elections, the Democratic Party won majorities in both the House of Representatives and the Senate. According to AP results as of 4 November, Democrats passed the 218 threshold with 225 House seats and reached 54 seats in the Senate; some races have yet to be called. At least seven Republican-held Senate seats flipped to the Democrats."
    },
    baglanti: {
      tr: "Silah satışlarında Kongre onayı (ör. F-16, F-35 dosyaları) ve CAATSA yaptırımları Türkiye-ABD ilişkilerinde Kongre'yi belirleyici kılıyor. Bölünmüş yönetim, Trump yönetiminin dış politika kararları üzerinde Kongre denetimini artırabilir.",
      en: "Congressional approval of arms sales (e.g. the F-16 and F-35 files) and CAATSA sanctions make Congress a decisive actor in Türkiye–US relations. Divided government may increase congressional oversight of the Trump administration's foreign policy decisions."
    },
    kaynak: "https://www.illawarramercury.com.au/story/9386125/democrats-take-full-control-of-congress-in-midterms/"
  },
  {
    tarih: "2026-11-04",
    bolge: { tr: "Avrupa", en: "Europe" },
    baslik: { tr: "Avrupa Komisyonu 2026 Genişleme Paketi'ni açıkladı", en: "European Commission presents the 2026 Enlargement Package" },
    ozet: {
      tr: "Genişlemeden Sorumlu Komisyon Üyesi Marta Kos'un sunduğu paket, genişleme politikasına ilişkin bir bildirim ile on ülkenin raporlarını içeriyor: Karadağ, Arnavutluk, Ukrayna, Moldova, Sırbistan, Kuzey Makedonya, Bosna-Hersek, Kosova, Türkiye ve Gürcistan. Raporlar 1 Eylül 2025 - 1 Eylül 2026 dönemini kapsıyor.",
      en: "Presented by Commissioner for Enlargement Marta Kos, the package comprises a communication on enlargement policy and reports on ten countries: Montenegro, Albania, Ukraine, Moldova, Serbia, North Macedonia, Bosnia and Herzegovina, Kosovo, Türkiye and Georgia. The reports cover the period from 1 September 2025 to 1 September 2026."
    },
    baglanti: {
      tr: "Türkiye 1999'dan beri aday ülke, katılım müzakereleri 2005'te başladı ve 2018'den beri fiilen donmuş durumda. Türkiye raporu ve Bakanlığın tepkisi için bkz. Türkiye Gündemi.",
      en: "Türkiye has been a candidate country since 1999; accession negotiations began in 2005 and have been effectively frozen since 2018. See Türkiye Agenda for the Türkiye report and the Ministry's response."
    },
    kaynak: "https://www.interpressnews.ge/en/article/150641-european-commission-to-present-2026-enlargement-package-today-which-includes-a-report-on-candidate-countries-including-georgia/"
  },
  {
    tarih: "2026-10-31",
    bolge: { tr: "Küresel", en: "Global" },
    baslik: { tr: "G20 Dışişleri Bakanları Atlanta'da uzlaşısız ayrıldı", en: "G20 ministers of foreign affairs part in Atlanta without consensus" },
    ozet: {
      tr: "ABD dönem başkanlığında yapılan iki günlük toplantı ortak bildiri çıkmadan sona erdi; yalnızca bir dönem başkanlığı açıklaması yayımlandı. Avrupalı bakanların Rus Dışişleri Bakanı Lavrov ile aynı karede yer almaya itiraz etmesi üzerine geleneksel aile fotoğrafı iptal edildi. Ukrayna savaşı, Polonya'nın G20 üyeliği ve Güney Afrika'nın davet edilmemesi tartışmalı başlıklar arasındaydı.",
      en: "The two-day meeting under the US presidency ended without a joint communiqué; only a chair's statement was issued. The traditional family photo was cancelled after European ministers objected to appearing alongside Russian Minister of Foreign Affairs Lavrov. The war in Ukraine, Poland's G20 membership and South Africa not being invited were among the contested issues."
    },
    baglanti: {
      tr: "Türkiye G20 üyesi; Bakan Fidan toplantıya katıldı. Aralık'ta Miami'de yapılacak Liderler Zirvesi öncesinde ittifak içi ve Batı-Rusya ayrışmalarının göstergesi.",
      en: "Türkiye is a G20 member, and Minister Fidan attended. An indicator of intra-Western and West–Russia divisions ahead of the Leaders' Summit in Miami in December."
    },
    kaynak: "https://www.ksat.com/news/world/2026/10/31/g20-foreign-ministers-in-atlanta-meeting-head-to-an-ending-without-consensus-on-key-issues/"
  },
  {
    tarih: "2026-10-30",
    bolge: { tr: "Küresel", en: "Global" },
    baslik: { tr: "BM Genel Sekreteri seçimi: 7. yoklama oylaması", en: "Secretary General of the UN selection: 7th straw poll" },
    ozet: {
      tr: "Güvenlik Konseyi 30 Ekim'de yedinci gayriresmî yoklama oylamasını yaptı. Senegal'in eski Cumhurbaşkanı Sall 17 Ekim'de yarıştan çekilmişti; BAE'nin adayı Lana Nusseibeh ise yarışa yeni katıldı. Basına yansıyan sonuçlara göre UNCTAD Genel Sekreteri Grynspan önde, UAEA Genel Direktörü Grossi ikinci sırada.",
      en: "The Security Council held its seventh informal straw poll on 30 October. Former Senegalese President Sall had withdrawn on 17 October, while the UAE's candidate Lana Nusseibeh recently entered the race. According to results reported in the press, UNCTAD Secretary-General Grynspan leads, with IAEA Director General Grossi second."
    },
    baglanti: {
      tr: "Türkiye aynı gün Feridun Sinirlioğlu'nu aday gösterdi (bkz. Türkiye Gündemi).",
      en: "On the same day Türkiye nominated Feridun Sinirlioğlu (see Türkiye Agenda)."
    },
    kaynak: "https://www.thenationalnews.com/news/2026/10/30/un-secretary-general-seventh-straw-poll/"
  },
  {
    tarih: "2026-10-29",
    bolge: { tr: "Orta Doğu", en: "Middle East" },
    baslik: { tr: "İsrail seçimleri: hiçbir blok çoğunluğa ulaşamadı", en: "Israeli election: no bloc wins a majority" },
    ozet: {
      tr: "27 Ekim seçiminde oy sayımı tamamlandı: Netanyahu'nun bloku 53, Eisenkot liderliğindeki muhalefet bloku 48, Arap partileri 19 sandalye kazandı. Likud 26 sandalyeyle birinci parti oldu. 120 sandalyeli Knesset'te 61'lik çoğunluk için koalisyon görüşmeleri başladı.",
      en: "Counting in the 27 October election is complete: Netanyahu's bloc won 53 seats, the opposition bloc led by Eisenkot 48 and the Arab parties 19. Likud came first with 26 seats. Coalition talks have begun to reach the 61-seat majority in the 120-seat Knesset."
    },
    baglanti: {
      tr: "Bakan Fidan seçim öncesinde, sonuç ne olursa olsun İsrail dış politikasında belirgin bir değişiklik beklemediklerini söylemişti. Gazze ateşkesi ve Suriye dosyaları açısından izlenmeli.",
      en: "Before the vote, Minister Fidan said Türkiye expected no particular change in Israeli foreign policy whatever the outcome. Worth following for the Gaza ceasefire and Syria."
    },
    kaynak: "https://www.aljazeera.com/news/2026/10/29/israel-election-result-shows-no-overall-majority-as-vote-count-complete"
  },
  {
    tarih: "2026-10-29",
    bolge: { tr: "Orta Doğu", en: "Middle East" },
    baslik: { tr: "Hürmüz Boğazı'nda tankerlere mayın saldırıları", en: "Mine attacks on tankers in the Strait of Hormuz" },
    ozet: {
      tr: "Boğazda ve çevresinde birden fazla tanker mayına çarptı ya da gemiye yapıştırılan mayınlarla hasar gördü; UKMTO bir tankerin boğazdan çıkarken kimliği belirsiz bir mermiyle vurulduğunu bildirdi. İran Devrim Muhafızları, izinsiz güney rotasını kullanan tankerlerin isabet aldığını ileri sürdü. Brent petrol varil başına 113 doların üzerinde seyrediyor.",
      en: "Several tankers in and around the strait struck mines or were damaged by limpet mines; UKMTO reported a tanker struck by an unknown projectile while exiting the strait. Iran's Revolutionary Guard claimed that tankers using the unauthorised southern route had been hit. Brent crude is trading above 113 dollars a barrel."
    },
    baglanti: {
      tr: "Enerji güvenliği; Erdoğan, Trump ile görüşmesinde Türkiye, Suudi Arabistan ve Pakistan'ın Hürmüz'deki gelişmeleri izlediğini ve diplomatik çözümden yana olduğunu belirtti.",
      en: "Energy security; in his call with Trump, Erdoğan said Türkiye, Saudi Arabia and Pakistan were following developments in Hormuz and favoured a diplomatic solution."
    },
    kaynak: "https://www.cbsnews.com/live-updates/iran-war-donald-trump-qatar-mediators-new-proposal-end-war/"
  },
  {
    tarih: "2026-10-25",
    bolge: { tr: "Amerika", en: "Americas" },
    baslik: { tr: "Brezilya'da Lula dördüncü kez seçildi", en: "Lula elected for a fourth term in Brazil" },
    ozet: {
      tr: "Brezilya'da 25 Ekim'deki ikinci turda Devlet Başkanı Lula, Flávio Bolsonaro'yu yaklaşık yüzde 52 oyla yendi. Lula böylece rekor sayılan dördüncü dönemini kazandı.",
      en: "In Brazil's second round on 25 October, President Lula defeated Flávio Bolsonaro with about 52 per cent of the vote, winning a record fourth term."
    },
    baglanti: {
      tr: "Brezilya BRICS ve G20 üyesi; COP30'a ev sahipliği yaptı ve iklim müzakerelerinde bayrağı COP31 ev sahibi Türkiye'ye devrediyor.",
      en: "Brazil is a BRICS and G20 member; it hosted COP30 and is handing over to Türkiye, the COP31 host, in the climate negotiations."
    },
    kaynak: "https://www.bloomberg.com/news/articles/2026-10-25/lula-wins-a-record-fourth-term-in-brazil-in-a-surprise-comeback"
  }
];

// DÜNYA TAKVİMİ — yaklaşan önemli uluslararası tarihler
const DUNYA_TAKVIM = [
  { tarih: "2027-01-01", baslik: { tr: "Geçici BM Genel Sekreteri Catherine Pollard göreve başlıyor (1 Ocak – 28 Şubat 2027)", en: "Caretaker UN Secretary-General Catherine Pollard takes office (1 January – 28 February 2027)" }, kaynak: "https://news.un.org/en/story/2026/12/1169042" },
  { tarih: "2027-01-01", baslik: { tr: "Litvanya, AB Konseyi dönem başkanlığını devralıyor (Ocak–Haziran 2027)", en: "Lithuania assumes the presidency of the Council of the European Union (January–June 2027)" }, kaynak: "https://lithuanian-presidency.consilium.europa.eu/en/" },
  { tarih: "2027-01-18", baslik: { tr: "Dünya Ekonomik Forumu (WEF) Yıllık Toplantısı — Davos (18–22 Ocak 2027)", en: "World Economic Forum (WEF) Annual Meeting — Davos (18–22 January 2027)" }, kaynak: "https://events.weforum.org/en/events/world-economic-forum-annual-meeting-2027/home" },
  { tarih: "2027-01-21", baslik: { tr: "AB Olağanüstü Liderler Zirvesi (uzun vadeli bütçe / MFF) — Brüksel (21–22 Ocak 2027)", en: "Special European Council (long-term budget / MFF) — Brussels (21–22 January 2027)" }, kaynak: "https://www.consilium.europa.eu/en/meetings/calendar/" },
  { tarih: "2027-02-12", baslik: { tr: "63. Münih Güvenlik Konferansı — Münih (12–14 Şubat 2027)", en: "63rd Munich Security Conference — Munich (12–14 February 2027)" }, kaynak: "https://securityconference.org/en/events/msc-2027/" }
];
