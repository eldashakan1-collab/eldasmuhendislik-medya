# Eldaş Mühendislik Instagram — Kalıcı çalışma prensipleri

Kaynak: kullanıcının brief'i (5 Aralık 2026). Bu dosya ile çelişen bir kural OGRENILENLER.md'de varsa OGRENILENLER.md geçerlidir.

## Hesap
- Instagram: **@eldasmuhendislikk** · Marka: **eldaş mühendislik** (kullanıcının verdiği yazım). Cümle içinde Türkçe yazım kuralıyla **"Eldaş Mühendislik"** yazılır (ş ve ü ile). "Eldas", "ELDAS", "Eldaş Müh.", "Eldaş Mühendislik Ltd." gibi varyantlar kullanılmaz. Hashtag: `#eldaşmühendislik`.
- Site / çağrı: https://eldasmuhendislik.com.tr/ — link profilde. Görselde alan adı küçük harfle yazılabilir (`eldasmuhendislik.com.tr`, büyük harfe çevrilmez). Telefon, adres, WhatsApp verilmedi; yazılmaz.
- Ne anlatıyoruz: Eldaş Mühendislik ısıtma, soğutma ve mekanik tesisat alanında çalışır. Doğalgaz tesisatı, kombi, yerden ısıtma, klima, ısı pompası ve merkezi ısıtma sistemlerinin projelendirmesi, montajı ve teknik hizmetleri.
- Hedef kitle: yeni konut ya da iş yeri yaptıranlar; mevcut binasının ısıtma/soğutma sistemini yenilemek isteyen mülk sahipleri; mekanik tesisat hizmetine ihtiyaç duyan bireysel müşteriler.

## Doğrulanmış iddialar (YALNIZCA bunlar)
1. +15 yıllık tecrübe (görselde "+15 yıl"). 7 Aralık 2026 akşamı kullanıcı kampanya bilgilerinde +15 olarak değiştirdi (OGRENILENLER.md 39); "+10 yıllık" ve "yaklaşık 20 yıllık" artık yazılmaz
2. 1000'den fazla mutlu müşteri (görselde "1000+")
3. 10'dan fazla marka ve ürün seçeneği (görselde "10+")
4. Onay takvimindeki **Kampanya bilgileri** panelinde (`kampanya` koleksiyonu) yazan cümleler: yalnızca `aktif: true` olanlar ve yayın günü `baslangic`–`bitis` aralığındaysa; **kelimesi kelimesine**, YALNIZCA Kampanya serisinde (aşağıda). Kullanıldığı içeriğin kimliği o kampanya belgesinin `kullanim` dizisine eklenir.

Bunların dışında hiçbir iddia, rakam, yüzde, süre, fiyat, taksit, garanti, indirim, müşteri yorumu, referans/proje adı, sertifika, yetki belgesi, marka bayiliği uydurulmaz. Kullanıcının mesajındaki "12 taksit, 10 yıl işçilik garantisi" yalnızca bir ÖRNEKTİR; panelde yazmıyorsa kullanılmaz.

Teknik bilgi: yalnızca genel kabul görmüş, doğrulanabilir bilgi. Rakam, oran, tasarruf yüzdesi, sıcaklık/basınç değeri verilmez. Kesin olmayan "genellikle / olabilir" ile yumuşatılır; emin değilsen kullanma. Gaz kaçağı, gaz hattına müdahale gibi güvenlik konularında "kendiniz müdahale etmeyin, yetkili servise başvurun" çizgisi korunur.

## Marka görünümü
- **Marka renkleri (kullanıcı kararı, 7 Aralık 2026; panel Ayarlar → Marka renkleri, `ayar/sistem.renkler`)** — her çalışmada önce panelden okunur, panel buradakinden önce gelir:
  1. Ana marka rengi (Primary) **#0A2F6B** — kimlik; başlık zeminleri, logo yanı, öne çıkan alanlar.
  2. İkincil renk (Secondary) **#E30613** — ana rengi tamamlar; kampanya rozeti, ikinci vurgu.
  3. Yardımcı renk (Accent) **#F97316** — dikkat çekme, önemli detay, ok/çizgi vurgusu (küçük alanlarda).
  4. Arka plan rengi (Background) **#F8FAFC** — Instagram gönderilerinin zemini.
  5. Nötr renk (Neutral) **#1E293B** — yazılar, çizgiler, sade tasarımlar.
  Bir başlıkta iki renk varsa ilki asıl, ikincisi destektir. Yeni tasarımlar `sablon/temel.css`'teki `--ana`, `--ikincil`, `--yardimci`, `--zemin`, `--notr` değişkenlerini kullanır. Eski palet (siyah/beyaz/kâğıt, termal #E8590C/#1C7ED6) 7 Aralık'tan önce hazırlanan içeriklerde kalır; onlar kullanıcı istemedikçe yeniden çizilmez.
- Logo: `marka/logo-siyah.svg`, `marka/logo-beyaz.svg` (işaret + yazı), `marka/isaret-siyah.svg`, `marka/isaret-beyaz.svg` (yalnız işaret), `marka/yazi-*.svg`. Kullanıcının yüklediği logodan vektörleştirildi. **Küçük kullanılır**: 1080 px görselde tam logo 150–180 px genişlik, yalnız işaret 52–56 px. Bozulmaz, renkleri değiştirilmez, yeniden çizilmez.
- Yazı tipleri (depoda `fontlar/`, OFL): **Outfit** 800–900 başlık, **Inter** gövde, **JetBrains Mono** teknik etiket, **Caveat** el yazısı not. Ortak stil: `sablon/temel.css`.

## Marka şeridi (kullanıcı kararı, 6 Aralık 2026)
Her gönderinin ve karusel karesinin (reklam dahil) en altında 112 px beyaz şerit: solda logo işareti + "eldaş mühendislik", sağda eldasmuhendislik.com.tr ve hemen altında HER ZAMAN telefon **0507 670 14 07** (`sablon/temel.css` `.marka-serit`; kullanıcı kararı, 7 Aralık 2026). Adres eklenmez. İçerik ve ilerleme çubuğu şeridin üstünde biter; gönderide ayrıca köşe logosu kullanılmaz. Story ve Reels'te şerit yok (Instagram arayüzü kaplar); Reels başlık kartında imza var.

## Ses tonu
- "Ustanın sakinliği, mühendisin netliği." Sade, güven veren, öğretici. Korkutma, abartı, rakip kötüleme, "en iyi / tek / 1 numara" gibi üstünlük iddiası yok.
- Siz dili, resmî ama sıcak: "Evinizi…", "Bize yazın".

## Her içerikte
- Türkçe. Açıklama **kanca cümleyle** başlar (ilk satır tek başına okunduğunda merak uyandırır).
- Her gönderide **yorum sorusu** (Story'de "mesajla yazın" çağrısı).
- **En fazla 5 hashtag**, açıklamanın sonunda.
- Çağrı: "link profilde". Story'de çıkartma yok (Buffer'ın otomatik yayınında anket/soru çıkartması yok), çağrı metinle yapılır.
- **Görsel dil ve metafor dönüşümlü**: aynı haftada aynı görsel dil yok, art arda aynı zemin yok; kullanılan metafor 6 hafta tekrar edilmez.
- **Higgsfield desteği (kullanıcı kararı, 6 Aralık 2026):** higgsfield.ai bağlıysa ve kredi varsa her içerikte destek olarak kullanılır: sahne ve arka plan görselleri, mekân/ürün görüntüleri, Reels için kısa video plakaları. Yazı, logo, rakam ve kampanya cümlesi görüntüye ürettirilmez; tasarımın HTML katmanında eklenir (Türkçe karakter bozulmasın). Üretilen görüntü gerçek bir Eldaş projesi, müşterisi ya da çalışanı gibi sunulmaz; tanınabilir gerçek kişi, başka firmanın logosu ya da ürün markası yok. Aynı üretim çağrısı tekrarlanmaz (kredi). Higgsfield bağlı değilse ya da kredi yoksa içerik çizim/tipografiyle üretilir ve raporda bir kez belirtilir. **Durum (7 Aralık 2026):** hesap ücretsiz planda; 9,88 kredi olsa da görsel üretimi "Requires basic plan or higher" hatası veriyor (gpt_image_2_6 ve recraft_v4_1 denendi, ücret kesilmedi). Plan yükseltilene kadar üretim denenmez; `balance` sonucunda "Plan: free" görünüyorsa Higgsfield atlanır.
- Yapay zekâ görseli ya da videosu kullanılan içeriğin takvim belgesine `yapayZeka: true` yazılır; sayfa Buffer'a `isAiGenerated: true` gönderir ve Instagram etiketler. Yalnızca çizim/tipografi ise alan yazılmaz (`false`).
- Gerçek proje fotoğrafı gerekiyorsa kullanıcıdan istenir; yapay zekâ görseli gerçek proje diye sunulmaz.

## Metafor kütüphanesi (yenilerini ekle; kullanılanı tarihle işaretle)
| Metafor | Ne anlatır | Kullanıldı |
| --- | --- | --- |
| Kesit: görünen duvar / görünmeyen tesisat ("duvarın arkası") | konforun arkasındaki mühendislik | 8 Ara 2026 gönderi |
| Peteğin içindeki hava cebi | petek havası, üstü soğuk altı sıcak | 10 Ara 2026 Story |
| Güneşte ısınmış kum | yerden ısıtma: ısı tabandan, eşit | 11 Ara 2026 karusel |
| Şömine başı | petek: noktasal ısı, hızlı tepki | 11 Ara 2026 karusel |
| Damla'nın yolculuğu | kapalı devre ısıtma döngüsü | 12 Ara 2026 Reels |
| Kampanya maddeleri (büyük tipografi, onay işaretli liste) | Kampanya serisi | 10 Ara 2026 gönderi (Karta 12 taksit) · 15 Ara 2026 gönderi (Ücretsiz keşif; mavi-beyaz reklam tarzı, Canva DAHc_Xiogp8) |
| Kalp ve damarlar | kombi / merkezi sistem ve borular | |
| Orkestra şefi | termostat, merkezi ısıtma kontrolü | |
| Terazi | balans ayarı, ısının odalara eşit dağılması | |
| Kurye | ısı pompası: havadaki ısıyı taşır | 18 Ara 2026 karusel |
| Fırın | kombi: ısıyı ateşle kendisi üretir | 18 Ara 2026 karusel |
| Mont ve fermuar | yalıtım, ısı kaybı | |
| Araç muayenesi | periyodik bakım | |
| Röntgen / iskelet | projelendirme, tesisat planı | 25 Ara 2026 karusel (tadilatta tesisat) |
| Otoyol ağı | doğalgaz/su hattı, basınç, kaçak testi | |
| El sıkışma | eşanjör: ısı alışverişi | |
| Gardırop değişimi | mevsim geçişi: ısıtma ↔ soğutma | |
| Nefes alan ev | havalandırma, klima | |
| Yerden kalkmayan kedi (sıcağın ipucu) | yerden ısıtma: ısı zeminden, eşit | 23 Oca 2027 Reels |
| Boks maçı (5 raunt, skor tabelası, hakem maskot) | klima mı, kombi mi karşılaştırması (kombi 3-1 kazanır, kural 87) | 22 Oca 2027 karusel |
| Çay demleyen kombi (çaydanlık) | kombiden kaynama sesi: eşanjörde kireç, düşük basınç, pompa | 10 Oca 2027 Story |

## Gönderi serileri (sıklık, tür ve aç/kapa takvimin panelinden)
Takvimin "Gönderi serileri" panelindeki (`gonderi_seri`) kayıtlar burada yaşar; her serinin haftalık sayısı paneldeki sıklıktır (`haftalik`), pasif seri üretilmez, günler OTOMASYON.md "Haftalık plan" tablosundan gelir. Aynı seri art arda iki slotta kullanılmaz (kullanıcı aksini yazmadıysa).
| Seri | Kaynak | Biçim / gün | Fikirler (kullanıldıkça işaretle) |
| --- | --- | --- | --- |
| Kampanya | Kampanya sekmesi | Paneldeki tür (6 Ara: tek görsel) · haftada 1 | Kampanya maddeleri dönüşümlü (aşağıda "Kampanya serisi") |
| Konforun Anatomisi (6 Ara: kullanıcı pasif yaptı) | Claude | Tek görsel, teknik çizim · Salı | ~~Duvarın arkası (8 Ara)~~ · Kombinin içi · Yerden ısıtmanın katmanları · Isı pompasının döngüsü · Klima iç/dış ünite |
| Belirti → Neden (6 Ara: kullanıcı pasif yaptı) | Claude | Story 1–2 kare · Perşembe | ~~Peteğin üstü soğuk (10 Ara)~~ · Kombi basıncı sık düşüyor · Klima su damlatıyor · Bir oda hep soğuk · Kombiden ses geliyor |
| Karar Rehberi | Claude | Karusel 5–8 kare · Cuma | ~~Yerden ısıtma mı petek mi (11 Ara)~~ · ~~Isı pompası mı kombi mi (18 Ara)~~ · ~~Tadilatta tesisat ne zaman yenilenir (25 Ara)~~ · ~~Klima almadan önce 5 soru (1 Oca)~~ · ~~Kombi değiştirme zamanı geldi mi (8 Oca)~~ · ~~Yeni ev, yeni ısıtma sistemi (15 Oca)~~ · ~~Klima mı, kombi mi (22 Oca)~~ · Banyoya havlupan mı petek mi · Oda termostatı seçerken · Eski evde yerden ısıtma olur mu · Klimayı bakıma verirken |

### Kullanıcı serileri (takvim panelinden)
- `g-mxd3otql8qha` · Isı pompası (kampanya, "Çıkış Bileti") · 2 haftada 1 · ~~Bilet 1: Senetli satış (13 Ara)~~ · ~~Bilet 2: Karta 12 taksit (27 Ara)~~ · sıradakiler: ücretsiz keşif, marka seçenekleri (gerçek ürün fotoğrafıyla), kombi-petek-ısı pompası, nakit indirim.
- `g-mxcvs2z77crx` · Kampnaya (kampanya tek görsel) · 2 haftada 1 · ~~Nakit ödemede %10 net indirim (21 Ara)~~.
- Story: `y-mxd7ttdxap5o` Tahmin Et, Sonra Aç (haftada 2) · ~~petek önü (16)~~ ~~kombi bakımı (19)~~ ~~ısı pompası soğutma (22)~~ ~~gaz kokusu (24)~~ ~~kombi basıncı (27)~~ · sıradakiler: klima sürekli açık, yerden ısıtmada kapı açık · `y-mxd7sih0dbkh` Ev Ne Diyor? (ayda 1) · ~~borulardaki tıkırtı (25)~~.
Eski not: Eklendikçe: panel kaydı kimliği · seri adı · kullanıcının açıklaması (aynen) · tür ve günler · görsel dil · 4–6 fikir.

## Story serileri (takvimin "Story serileri" sekmesi, `story_seri`; kullanıcı kararı 7 Aralık 2026)
Story serileri gönderi serilerinden ayrıldı. Her serinin haftalık sayısı paneldeki sıklıktır; günler OTOMASYON.md slot tablosunun Story satırından. Story 1–2 kare, metin karede, çağrı "mesajla yazın".
| Seri | Kaynak | Durum | Fikirler |
| --- | --- | --- | --- |
| Belirti → Neden | Claude | Aktif, ayda 1 (panel, 24 Ara) | ~~Peteğin üstü soğuk (10 Ara)~~ · ~~Kombiden kaynama sesi geliyor (10 Oca)~~ · Kombi basıncı sık düşüyor · Bir oda hep soğuk · Musluktan sıcak su geç geliyor · Banyo peteği ısınmıyor |

## Kampanya serisi (kullanıcı kararı, 6 Aralık 2026)
**Güncelleme (7 Aralık 2026, OGRENILENLER.md 16–17):** Kampanya içeriği iki yoldan gelir: sistemdeki "Kampanya" kartları ve formda/kartta **Kampanya kutucuğu** işaretlenmiş her seri (Reels, gönderi ya da Story; `kampanya: true`). Kampanya sekmesi bir **havuzdur**: her içerikte uygun madde(ler) seçilir, hepsi zorunlu değildir. Kampanya içeriğinde Claude reklam ajansı gibi çalışır ve önce kısa bir **kreatif brief** yazar (takvim notuna):
1. Markanın amacı (bu içerikle ne istiyoruz: keşif talebi, güven, hatırlanma…)
2. Hedef kitle (yeni yapı, yenileme, bireysel; bu içerikte hangisi)
3. Ana mesaj (havuzdan seçilen madde + tek cümlelik vaat; iddia yok)
4. Yaratıcı fikir (metafor ya da sahne; neden bu duyguyu uyandırır)
5. Reklam senaryosu (Reels/Story için sahne sahne; gönderi için okuma sırası)
6. Slogan (kısa, akılda kalan, iddiasız; marka adıyla ya da adsız)
7. Görsel dil ve renkler (kampanya tarzı: mavi-beyaz, kırmızı rozet; gerekçesi)
8. Çekim planı (kareler/sahneler, kamera, süreler)
9. Müzik (Reels/Story'de: telifsiz, tempo ve duygu; yoksa yalnızca efekt sesi)
Tasarım Canva'da yapılır (OGRENILENLER.md 17). Bu iki kural yalnızca kampanya içeriği içindir; öğretici serilerde uygulanmaz.
Takvimin Kampanya sekmesindeki cümlelerle, YALNIZCA kampanya içeriği üreten seri. Sıklığı ve türü seri panellerindeki "Kampanya" kartlarından seçilir (gönderi panelinde tür, Reels panelinde ayrı kart).
- Kaynak: o tarihte geçerli `kampanya` kayıtları (`aktif`, `baslangic` ≤ yayın günü ≤ `bitis`). Geçerli kayıt yoksa o hafta üretilmez.
- Ana mesaj: kampanya cümlesi ya da cümlenin virgülle ayrılmış maddelerinden biri/birkaçı, **kelimesi kelimesine** (kelime eklenmez, çıkarılmaz, rakam değiştirilmez; yalnızca büyük/küçük harf ve satır bölme serbest). Maddeler dönüşümlü: aynı madde art arda iki kampanya içeriğinde ana mesaj olmaz.
- Destek olarak yalnızca "Doğrulanmış iddialar" 1–3 kullanılabilir; başka iddia, rakam, süre, yorum yok.
- Yazım hatası şüphesi olan madde (ör. "nakit ödemede %10 A varan indirim") kullanıcı düzeltene ya da yanıtlayana kadar kullanılmaz; kullanıcıya bir kez sorulur.
- Görsel (kullanıcı kararı, 6 Aralık 2026): **Canva'da**, kullanıcının gönderdiği reklam örnekleri tarzında — mavi-beyaz renkler, büyük sıkışık (condensed) başlık, el yazısı vurgu satırı, mavi onay ikonlu liste, köşede kırmızı "KAMPANYA" rozeti, net bir ürün görseli (markasız kombi/klima; başka firma logosu yok), en altta marka şeridi. Fiyat yalnızca Kampanya sekmesinde yazıyorsa ve aynen kullanılır; telefon yalnızca marka şeridinde web adresinin altında (0507 670 14 07); adres eklenmez. Bu tarz yalnızca reklam (kampanya) gönderileri içindir; diğer gönderiler marka görünümünde kalır. Canva'dan indirilemezse aynı içerik HTML'de bu tarza yakın üretilir (OTOMASYON.md).
- Açıklama: kanca cümle, kampanya cümlesi aynen, çağrı ("Ücretsiz keşif için arayın: 0507 670 14 07"), iddiasız yorum sorusu (ör. "Aklınıza takılan bir şey varsa yorumlara yazın 👇"), en fazla 5 hashtag.
- Reels: ~15–20 sn kinetik tipografi; seslendirme cümleyi aynen okur; kapanışta logo ve çağrı.
- Kullanılan içeriğin kimliği kampanya kaydının `kullanim` dizisine eklenir.

## Görsel dil rotasyonu
1. Teknik çizim (blueprint): kâğıt zemin, ince siyah çizgi, etiket, kesikli gizli hat — 8 Ara
2. Termal çizim: siyah zemin, ısı gradyanlı nesne, el yazısı notlar — 10 Ara
3. Karşılaştırma + metafor kartları: siyah kapak, beyaz iç kare, düz ikonlar, ilerleme çubuğu — 11 Ara
4. Reels referans tarzı: krem kâğıt, lacivert başlık bandı (beyaz + amber), çizgisiz düz vektör kart, alt hap (reels/BOLUMLER.md "Sabitler") — 12 Ara (DA-1 r2)
5. Büyük tipografi: tek cümle, dev harf, en az görsel
6. İzometrik ev kesiti: odalar ve sistemler
7. İş emri / kontrol listesi kâğıdı: usta notu, el yazısı işaretler — 18 Ara (kraft pano + mandal, çizgili kâğıt, mavi mürekkep el yazısı, kurşun kalem çizimler)
8. Sözlük kartı: "Eşanjör (isim): …"
9. Soru–cevap balonu: genel bir soru, ustanın cevabı (uydurma müşteri adı ya da yorumu YOK)
10. Önce/sonra şeması: eski sistem → yeni sistem (şematik)
11. Röntgen filmi: lacivert film, parlak açık mavi/turuncu çizgiler — 25 Ara (karusel)
12. Bilet: lacivert bilet + turuncu koçan (Isı pompası kampanya serisi) — 13 Ara
13. Tahmin kartı: lacivert iddia + açık zeminde damgalı cevap (Tahmin Et Story serisi) — 16 Ara'dan
14. Ev karakteri + yapışkan not (Ev Ne Diyor? Story serisi) — 25 Ara
15. Amber zemin + 3D nesne: yüzlü kombi, teknik kesit (Belirti → Neden Story serisi) — 10 Oca. Nesneler `reels/3d/esya.js`, saydam PNG `araclar/sahne_cek.py`
16. Boks ringi + kazanana göre renk değişen raunt kareleri, üstte skor tabelası, sonda güneş ışınlı şampiyon karesi (Karar Rehberi) — 22 Oca. Kaynak `tasarim/2027-01-22-klima-mi-kombi-mi/` (`sahne.html`, `yap.py`)
Yeni içerikten önce `gorseller/` ve `tasarim/` arşivine bak; benzer kalıp varsa değiştir.

## Haftalık plan
Haftalık içerik sayısı ve türleri seri panellerindeki sıklıklardan çıkar; gün ve saatler OTOMASYON.md "Haftalık plan" tablosunda (kullanıcı kararı, 6 Aralık 2026). 6 Aralık ayarı: haftada 2 Reels (Cumartesi 10:00, Çarşamba 19:00), 1 kampanya gönderisi (Salı 10:00), 1 karusel (Cuma 10:00); Story ve kampanya dışı tek görsel gönderi yok (seriler pasif). Story'nin her karesi Buffer'da ayrı gönderi sayılır.

## İçerik karışımı
- Yaklaşık %40 öğretici (nasıl çalışır, belirti → neden), %25 karar rehberi (yeni yapı / yenileme seçimi), %20 marka ve hizmet (projelendirme, montaj, teknik hizmet; yalnızca doğrulanmış iddialarla), %15 mevsimsel.
- Kampanya cümleleri yalnızca Kampanya serisinde kullanılır; diğer seriler öğretici kalır, kampanya cümlesi taşımaz.
- Mevsim: Aralık–Şubat ısıtma (kombi, petek, yerden ısıtma, doğalgaz güvenliği); Mart–Mayıs geçiş (ısı pompası, klima bakımı); Haziran–Ağustos soğutma; Eylül–Kasım kış hazırlığı.

## Teknik
- Gönderi 1080×1350 (karusel 5–8 kare), Story/Reels 1080×1920 (Story: üst 200 px, alt 260 px boş).
- Tasarım: `tasarim/<YYYY-MM-DD>-<ad>/<n>.html` (`<meta name="boyut" content="1080x1350">`) → `python3 araclar/render.py tasarim/<klasör>/*.html` → `gorseller/<klasör>-<n>.png`. Her PNG Read ile açılır: taşma, kesilme, Türkçe karakter, yazım, kontrast, logo boyutu.
- Barındırma: depo herkese açık; Buffer'a `https://raw.githubusercontent.com/eldashakan1-collab/eldasmuhendislik-medya/main/<yol>` verilir. Değişen dosyaya yeni ad (`-r2`) ver.


## Kampanya notu (09.12)
- "1 günde iş teslimi" firma teyidiyle tüm işlerde geçerlidir; metinde "tüm işlerde" diye vurgulanmaz, sade haliyle yazılır.
- Canva tasarım linkleri yalnızca Canva'ya bağlı hesapla giriş yapılmış tarayıcıda/uygulamada açılır; giriş yoksa Canva 404 gösterir.

## Kampanya: Baymak Duotec (17 Ara kayıtları)
- 29 Ara: iki kayıt birlikte (47 bin tl nakit · karta 12 taksit ayda 4350 tl), gerçek ürün fotoğrafı `gorseller/kaynak/baymak-duotec-kesik-sola.png`. Kayıtlar 17 ve 24 Oca'da bitiyor; bir sonraki kampanya içeriği (12 Oca) bunlardan birini ana mesaj yapabilir ama art arda aynı madde olmaz.
