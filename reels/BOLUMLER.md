# Reels serileri — rehber

Haftalık bölüm sayısı, Reels serileri panelindeki açık serilerin sıklıklarının toplamıdır (kullanıcı kararı, 6 Aralık 2026); günler OTOMASYON.md "Haftalık plan" tablosundan (2 Reels → Cumartesi 10:00 ve Çarşamba 19:00). Her biri ~30 sn, düz vektör animasyon, seslendirmeli. Amaç: izleyenin "duvarın arkasında ne oluyor" sorusunu sade bir hikâyeyle cevaplamak. Tanıtım dili yok; marka yalnızca kapanış kartında küçük logo ve açıklamada.

## Seri planı ve döngü
1. **Kullanıcı serileri önce.** Onay takvimindeki "Reels serileri" panelinden (`reels_seri` koleksiyonu) gelen her `durum: "yeni"` ya da `"guncellendi"` (ve `aktif` değil `false`) kayıt, bir sonraki çalışma penceresinde bu dosyaya seri olarak yazılır (aşağıdaki "Kullanıcı serileri" bölümü) ve döngüye girer. Kayıt `durum: "islendi"` olur, `claude_notu` alanına kısa özet yazılır: seri adı, biçim, kaç bölüm fikri, ilk bölümün tarihi.
2. Sıklık: her serinin haftalık bölüm sayısı paneldeki `haftalik` değeridir (0.5 = 2 haftada 1; OTOMASYON.md "Haftalık plan"). Eski sabit döngü kalktı; Usta Sözlüğü ve Mevsim Ayarı panelde pasif kart olarak durur. Aynı haftanın Reels'leri mümkünse farklı seriden olur ve art arda iki bölüm aynı seriden gelmez (sıklık izin vermiyorsa kullanıcının sıklığı geçerlidir). Pasif (`aktif: false`) seriler üretilmez.
3. Özel gün/sezon önceliği: soğuk hava dalgası, bayram, yılbaşı, yaz başı gibi dönemlerde döngüdeki sıradaki seri o döneme uygun bir bölümle yapılır.
4. Her seri ayrı numaralanır (ör. "DUVARIN ARKASI · BÖLÜM 2", "USTA SÖZLÜĞÜ · NO 1"). Açılış kartı ve kapanış sorusu her bölümde var.
5. Reels görsel dilleri (hepsi düz vektör animasyon; aynı haftanın iki Reels'i farklı dilde): Duvarın Arkası = karakterli kesit (Damla, açılan duvar) · Usta Sözlüğü = kinetik tipografi + mini sahne · Mevsim Ayarı = animasyonlu kontrol listesi · Kampanya = büyük tipografi + ikon (kampanya cümlesi). Yeni seri bunlardan farklı bir dil alır: izometrik ev kesiti ya da teknik çizim (blueprint) çizgi animasyonu.
6. Dört haftada bir Buffer'daki Reels verisine bak (get_aggregated_post_metrics ya da list_posts includeMetrics: izlenme, kaydetme, paylaşım, yorum); en zayıf seriyi kullanıcıya rapor et, kendiliğinden silme. Çarşamba 19:00 ile Cumartesi 10:00'ın sonuçlarını da karşılaştır ve saat önerisini rapora ekle.

## Reels tarzı: kullanıcının referansı (kullanıcı kararı, 6 Aralık 2026)
Kullanıcı başka bir hesabın Reels ızgarasının ekran görüntüsünü örnek gönderdi: "reelsler tarz olarak attığım tarzda olsun … içerik değil görsel olarak bu tarz olsun". Örnekten yalnızca görsel dil alınır; o hesabın adı, logosu, metinleri ve kompozisyonları kopyalanmaz, ekran görüntüsü depoya konmaz. Higgsfield bağlı ve kredi varsa sahne/video plakası olarak kullanılır (STRATEJI.md "Higgsfield desteği").

## Sabitler (tüm seriler, r2 tarzı)
- Zemin: `reels/zemin-krem.png` (krem kâğıt #ECE4D6, ince gren, kenarlarda hafif koyulaşma, seyrek açık benekler).
- **Başlık bize özgü (r3, kullanıcı kararı 6 Aralık 2026):** siyah #141414 kart (x 60–1020, y 200–470, köşe 30, yumuşak gölge) ve sol üstünde dosya sekmesi (y 146–222); sekmede JetBrains Mono 24 px beyaz "SERİ ADI · BÖLÜM N". Kartta iki satır, Outfit 900 ~98 px, cümle düzeninde, sola dayalı: 1. satır beyaz, 2. satır TEK RENK turuncu #EE7B30 (renk geçişi yok; kurumsal görünüm, kullanıcı kararı 7 Aralık 2026). Kartın sağ altında beyaz işaret + "eldaş mühendislik" (Outfit 700 25 px). Ayrı marka hapı ve referanstaki lacivert/amber bant KULLANILMAZ.
- Çizim kartı: x 44–1036, y 478–1478, köşe 36, #F4ECDE, yumuşak gölge; sahne kartın içinde kırpılır. Kamera merkezi y 978, görünür yarı yükseklik 500 (dünya birimi = 500/ölçek).
- Alt hap (kartın altında, merkez y≈1562, yükseklik 92, köşe 46, Nunito 900 44 px): sahnenin ana kavramı ya da kapak sorusu. Renkler: turuncu #EE7B30 = genel/sıcak ve kapanış çağrısı, siyah #141414 = bilgi, kırmızı #E35D3B = petek/sıcak uç, mavi #3C8BD9 = soğuk/dönüş, yeşil #3E9B57 = olumlu sonuç.
- Çizim dili: çizgisiz düz vektör (siyah dış hat YOK), yuvarlak köşeler, yumuşak gölge, borularda koyu tonlu yön okları. Sıcak boru #EE7B30, soğuk #3C8BD9, petek soğukken #DDE4EA → ısınınca #E35D3B, çatı #D9604A, duvar kesiti #EADBC2 ve hafif tuğla çizgisi, ahşap döşeme #C8935F, şap #E4D5B8. Kombi beyaz gövde, lacivert ekran, yeşil gösterge, koyu karo içinde turuncu alev; rakam/derece yazılmaz.
- Kapak: ilk kare kapak gibi kurulur (bant + çizim + alt hapta merak sorusu); Buffer'da kapak seçimi olmadığı için Instagram ızgarada ilk kareyi gösterir.
- Kapanış (son ~3 sn): başlık kartının metni soruya döner (2. satır tek renk turuncu), çizim kartında büyük Damla + sarı "?" rozeti + küçük siyah logo, alt hap "Yorumlara yazın" (turuncu).
- Güvenli alan: kritik öğeler y 128–1610 arasında; alt 300 px boş, sağ kenarda (x>960) önemli öğe yok.
- Yazı tipi: Nunito 800/900 (`fontlar/`, OFL). Şablon: `reels/duvarin-arkasi-bolum-1-r4.html` (setT(t) ile kare kare çizim). Önizleme ve video: `araclar/reel_build.py`; ses miksi `araclar/reel_ses.py` (sure / miks).
- **3D (22.12'den itibaren varsayılan):** sahne `reels/3d/<ad>.js` (three.js kiti `reels/3d/kit.js`: Damla, Termo, Hava, Vana başlığı, kombi, petek, oda nesneleri), ayar `reels/3d/<ad>.json`, kabuk `araclar/reel3d.py`, video `araclar/reel3d_video.sh <ad>` → `reels/<ad>-3d.mp4` (ses 2D miksinden). Reklam Arası sahneleri `reels/3d/reklam-ortak.js`.
- **Kanca + kapak (kural 70):** her Reels json'unda `kanca` (0–2,5 sn merak paneli, üst başlığı tekrarlamaz) ve `kapakMs: 1000` (Instagram kapağı).

## Karakterler (görünüşleri sabit)
- **Damla** — su damlası; ısıyı taşır. Damla biçimi, çizgisiz (r2), alt yarıda hafif koyu gölge, beyaz göz + lacivert göz bebeği (hareket yönüne bakar), küçük gülümseme, sol üstte parlama. Renk ısıya göre: soğuk #3C8BD9 → açık mavi (132,181,229) → açık turuncu (247,170,110) → sıcak #EE6E28 (çamur kahvesi ara ton YOK).
- **Termo** — yuvarlak oda termostatı; beyaz disk ve yumuşak gölge (hat yok), açık gri halka, iki lacivert oval göz, turuncu ibre. Üşüyünce başında mavi kar tanesi ve titreme; ısı gelince gülümser.
- **Buhar** — baca gazındaki su buharı (Teknik serisi, 19 Ara 2026): üç daireli beyaz bulut, çizgisiz, iki lacivert oval göz ve küçük gülümseme; sıcakken arkasında turuncu hale, soğurken mavi hale; serin yüzeye değince küçülüp Damla'ya dönüşür.
- **Hava** (DA-3, 9 Oca 2027): petekte yol kesen açık gri kabarcık, gri kenar çizgisi, kızgın kaşlar; vana açılınca şaşırıp küçülerek çıkar.
- **Vana** (TK-3): beyaz yüzlü termostatik vana başlığı, pirinç bağlantı.
- **Kedi** (DA-4, 23 Oca 2027): yere yayılmış gri tekir; uyur, şaşırınca tek gözünü açar (`reels/3d/esya.js` `kedi()`: nefes, kuyruk, göz, kulak). Sıcak yeri gösteren "ipucu" karakteri.
- **Yüzlü kombi ve klima** (`kombiYuz()`, `klimaYuz()`): karusel ve Story'lerde konuşan cihazlar; Reels'te uyuyan klima = kapalı.
- Gerektiğinde yeni yan karakter aynı çizim dilinde eklenir ve buraya yazılır (ör. **Hava**: petekte yol kesen gri kabarcık; **Pervane**: ısı pompası dış ünitesinin pervanesi).

## 1. "Duvarın Arkası" (ana seri)
Sistemlerin içini Damla'nın gözünden anlatır. Bölüm fikirleri (kullanıldıkça düş):
- ~~Yerden ısıtma: Damla zeminin altında, düşük sıcaklıkta uzun bir yolculuk (23 Oca)~~
- Isı pompası: dışarıdaki havadan ısıyı toplayan kurye (Pervane ile)
- Klima: yazın odanın sıcağını dışarı taşıyan yolculuk
- ~~Petekteki hava: Hava kabarcığı Damla'nın yolunu kesiyor (9 Oca)~~
- ~~Balans ayarı: uzak oda neden soğuk kalır? (26 Ara)~~
- Merkezi ısıtma: apartmanın tek kalbi, her daireye eşit pay
- Doğalgaz tesisatı: kaçak testi neden yapılır? (güvenlik; uzman işi vurgusu)

## 2. "Usta Sözlüğü"
Kinetik tipografi sözlük maddesi + Damla/Termo ile 3–5 sn mini sahne: kelime · okunuş · "ne demek". Seslendirme maddeyi okur, sahne gösterir. Fikirler: eşanjör, genleşme tankı, termostatik vana, kolektör, balans vanası, yoğuşma, kombi basıncı, by-pass.

## 3. "Mevsim Ayarı"
Mevsim geçişlerinde animasyonlu kontrol listesi (en fazla 4 madde, rakam yok): kış öncesi kombi bakımı, klimayı ısıtmaya alırken, tatile çıkarken ısıtma, yaz başında klima. Son madde her zaman "emin değilseniz yetkili servis".

## 4. "Kampanya" (Reels)
7 Aralık 2026'dan itibaren Reels panelinde Kampanya kutucuğu işaretli her seri de kampanya Reels'idir. Kampanya Reels'inde reklam ajansı yaklaşımı (STRATEJI.md "Kampanya serisi": kreatif brief, senaryo, slogan, çekim planı, müzik) ve Canva kullanılır (Canva'nın video tasarımı indirilemezse aynı senaryo bizim şablonla üretilir, Canva bağlantısı notta); havuzdan uygun maddeler seçilir. Eski tanım: Kampanya sekmesindeki geçerli cümleden ~15–20 sn kinetik tipografi Reels: cümle ya da maddeleri kelimesi kelimesine ekranda yazar ve seslendirme aynen okur; başka iddia yok; kapanışta küçük logo ve "link profilde". Panelde ayrı kart (6 Ara: pasif). Kurallar: STRATEJI.md "Kampanya serisi".

## Kullanıcı serileri (takvim panelinden)
Eklendikçe her biri için: panel kaydının kimliği · seri adı · kullanıcının açıklaması (aynen) · bizim biçim kararımız (görsel dil, karakter, açılış/kapanış) · 4–6 bölüm fikri · döngüdeki yeri.

### 5. "Hikaye" (panel: Hikaye format · `s-mxavzczmwnsq` · işlendi 7 Aralık 2026)
- Kullanıcının açıklaması (aynen): "Bir hikaye oluştur bu diğer firmalar ile kıyas ya da eldaş mühendislik müşterilerini ile ilgili gibi bir hikaye gibi bir seri Sahada sık görünen hatalar vs de olabilir"
- Biçim: ~30 sn, seslendirmeli **"iki daire, iki yol"** hikâyesi. Aynı gün taşınan iki komşu, aynı ihtiyaç; birinde sık yapılan bir hata, ötekinde doğrusu. Sonda tek cümlelik ders ve yorum sorusu.
- Sınırlar (STRATEJI.md): kıyas firma adı, logo ya da "diğer firmalar" imasıyla yapılmaz; "acele/plansız iş" ile "planlı iş" karşılaştırılır, rakip kötülenmez. Daireler kurgusal örnektir (üst kat / alt kat; seslendirmede A/B gibi tek harf kullanılmaz), gerçek müşteri ya da Eldaş projesi gibi sunulmaz; müşteri adı, yorum, rakam yok. Gerçek müşteri hikâyesi yalnızca kullanıcı izinli olarak verirse kullanılır.
- Görsel dil: **bölünmüş ev kesiti** — çizim kartında aynı planlı iki daire (iki katlı bina: üst kat / alt kat; mutfak + salon, kombi mutfakta), siyah "ÜST KAT" / "ALT KAT" etiketleri, odalarda sıcak/soğuk renk tonu (soğuk oda açık mavi, ılık oda açık turuncu). Kahraman **Termo** (oda termostatı): her dairede bir Termo; üşüyen/terleyen/gülümseyen yüz. Damla gerekirse yan karakter. Başlık sekmesi: "HİKAYE · BÖLÜM N".
- Fikirler: ~~Termostat nereye takılır? (16 Ara)~~ · ~~Petek önüne kanepe/perde (30 Ara)~~ · ~~Tadilatta tesisatı en sona bırakmak (13 Oca)~~ · Bakımı ilk soğuğa bırakmak · Bir oda hep soğuk: balans ayarı (DA'daki fikirle çakışırsa yalnız birinde) · Tatile çıkarken ısıtmayı tamamen kapatmak mı, düşürmek mi?
- Döngüdeki yeri: haftada 1, **Çarşamba 19:00** (Cumartesi slotunu Duvarın Arkası ve Teknik dönüşümlü kullanır).

### 6. "Teknik" (panel: Teknik · `s-mxaw1nu0e4gh` · işlendi 7 Aralık 2026)
- Kullanıcının açıklaması (aynen): "Teknik bilgi veren damlanın yolculuğunda olduğu gibi animasyonla anlatan bir seri olsun örnek ; yoğuşmalı kombi ve yoğuşmasız kombi arasındaki fark animasyonu ya da yerden ısıtma nedir ya da kombi bakımı nasıl yapılır ne ile yarar vs"
- Biçim: ~30 sn, seslendirmeli, Damla ve Termo'lu düz vektör animasyon; Duvarın Arkası'ndan farkı: evin içinde yolculuk değil, **cihazın ya da katmanın içine yakın plan** ("nasıl çalışır / farkı ne"). Parçalar küçük JetBrains Mono etiketlerle adlandırılır (rakam, derece, yüzde yok).
- Görsel dil: **etiketli kesit yakın plan** — çizim kartında tek cihaz büyük, gövdesi açılır, iç parçalar sırayla belirir; gerekirse kart ikiye bölünüp iki seçenek yan yana karşılaştırılır. Başlık sekmesi: "TEKNİK · BÖLÜM N". Yeni yan karakter **Buhar** (baca gazındaki su buharı): yarı saydam beyaz bulut, iki nokta göz; soğuk yüzeye değince Damla'ya dönüşür.
- Fikirler: ~~Yoğuşmalı mı, yoğuşmasız mı? (19 Ara)~~ · Yerden ısıtma nedir: katmanlar ve düşük sıcaklık · Kombi bakımında neler yapılır, ne işe yarar · ~~Genleşme tankı ne işe yarar (2 Oca)~~ · ~~Termostatik vana nasıl çalışır (16 Oca)~~ · Isı pompası havadan ısıyı nasıl alır (DA'daki "kurye" fikriyle çakışırsa yalnız birinde)
- Döngüdeki yeri: 2 haftada 1 (Reels 0.5'likleri arasında `olusturma` sırasıyla 2. → **tek ISO haftaları**), **Cumartesi 10:00**. Çift haftalarda Cumartesi'yi Duvarın Arkası alır.

## Seslendirme
- Sıra (kullanıcı kuralı): **önce ElevenLabs, olmazsa Speko, o da olmazsa yalnızca efekt sesi.** Bir bölümde tek sağlayıcı.
- ElevenLabs bu ortamda dosyayı indiremiyor (5 Aralık 2026: elevenlabs.io ve api.us.elevenlabs.io curl 000; önceki hesapta da CDN indirilemedi). Her pencerede önce `curl -s -o /dev/null -m 8 -w "%{http_code}" https://api.elevenlabs.io` ile dene; 000 ise ElevenLabs'te üretim YAPMA (kredi harcanmasın, dosya alınamıyor) ve Speko'ya geç. Erişim açılırsa: creative_list_voices (languages ["tr"], gender male) ile ses seç ve buraya yaz, creative_create_flow → creative_generate_speech (eleven_v4, generations_count 1, aynı çağrıyı asla tekrarlama) → creative_get_generations ile full_res_url → `curl -sf -o`.
- **Speko (şu anki ses):** audio_synthesize, body `{text, intent:{language:"tr", optimizeFor:"accuracy"}, voice:"39f753ef-b0eb-41cd-aa53-2f3c284f948f", constraints:{allowedProviders:{tts:["cartesia"]}}}` — anlatıcı **Emre (Calming Speaker, Cartesia sonic-3.5)**. Her cümle ayrı klip; WAV araç sonucundaki yerel yoldan (`/tmp/claude-tool-results/.../*.wav`) kopyalanır. Her repliği bir kez üret, dosyayı sakla.
- Speko da yoksa: yalnızca efekt sesi (`araclar/sfx.py`) ve takvim notuna "seslendirmesiz" yaz.
- Tek harfli adlar seslendirmede bozuluyor (7 Aralık 2026: "A dairesinde" → "Ada ailesinde", "B" → "ve" duyuldu): kelimeyle yaz (üst kat, alt kat, birinci, ikinci). Her klibi üretince `audio_transcribe` (language "tr", klibin indirme bağlantısıyla, 15 dk geçerli) ile metne çevir ve senaryoyla karşılaştır; yanlışsa yalnız o klibi yeniden üret.
- Miks: sesler adelay ile sahne başlarına, `loudnorm=I=-17:TP=-2` (ses yolu), efekt `volume=0.6` + `sidechaincompress` (konuşma altında kısılır), toplam `loudnorm=I=-17:TP=-1.5` + `alimiter=limit=0.95`, AAC 160k. Kontrol: `ebur128` ile I ≈ -17 LUFS (±1), 5–6 kare çıkarıp Read ile bak.

## Yayınlanan bölümler
KURAL: Tabloda tarihi bir Reels slotuna (Çarşamba ya da Cumartesi) denk gelen bölüm varsa o slot için yeni Reels ÜRETME. Sıradaki numara = o serinin en büyük numarası + 1.
| No | Tarih | Seri · Ad | Konu | Kapanış sorusu | Ses | Dosya |
| --- | --- | --- | --- | --- | --- | --- |
| TK-1 | 19 Ara 2026 | Teknik · Kombi açık mı kalsın, kapatılsın mı? (19 Ara revizesi; eski yoğuşmalı konusu iptal: yoğuşmasız kombi artık satılmıyor) | İki oda: tamamen kapatılan ev soğur, akşam kombi uzun süre tam güçte çalışır; kısık bırakılan ev tam soğumaz, küçük alevle sakin çalışır. İpucu: kısa çıkışta biraz kısın, uzun süre yoksanız ekonomi/donma koruma; doğru ayar yalıtım ve tesisata göre | Siz kombinizi nasıl kullanıyorsunuz? | Speko · Emre | reels/teknik-kombi-ayar.mp4 |
| HK-1 | 16 Ara 2026 | Hikâye · Biri neden hep üşüyor? | Termostatın yeri: üst katta mutfak kapısının yanında (ocak ısıtınca kombiyi erken durdurur, salon soğuk), alt katta salonda iç duvarda | Sizin termostatınız nerede? | Speko · Emre | reels/hikaye-bolum-1.mp4 |
| DA-1 | 12 Ara 2026 | Duvarın Arkası · Bir damlanın yolculuğu | Kombi döngüsü: termostat → kombi → eşanjör → pompa → gidiş → petek / yerden ısıtma → dönüş | Siz en çok hangi odada üşüyorsunuz? | Speko · Emre | reels/duvarin-arkasi-bolum-1-r4.mp4 (r4: kendi başlığımız, tek renk; r3 renk geçişli, r2 referans bandı, r1 eski çizim) |
| HK-2 | 30 Ara 2026 | Hikâye · Petek yanıyor, oda ısınmıyor! | Üst katta kalın perde ve kanepe peteğin önünde, ısı perde arkasında kalıp camda kaybolur; alt katta önü açık petek, sıcak hava odada döner; düzeltme | Sizin peteğinizin önünde ne var? | Speko · Emre (reels/ses/hikaye-petek) | reels/hikaye-petek.mp4 (27,5 sn) |
| TK-2 | 2 Oca 2027 | Teknik · Kombinin içindeki gizli balon | Genleşme tankı: kapak açılır, Damla ısınınca büyür, tank kesiti su/zar/hava, zar esner, basınç dengede; sık oynuyorsa servis | Kombinizin basıncı sabit mi? | Speko · Emre (reels/ses/teknik-genlesme) | reels/teknik-genlesme.mp4 (27 sn) |
| RA-2 | 5 Oca 2027 | Reklam Arası · Bölüm 2 | Isı pompası; "ASIL HABER" rozeti; havuzdan: nakit ödemede %10 net indirim, ücretsiz keşif | — (çağrı) | Speko · Emre (reels/ses/reklam-isi-pompasi-2) | reels/reklam-isi-pompasi-2.mp4 (19,6 sn) |
| DA-3 | 9 Oca 2027 | Duvarın Arkası · Peteğin altı sıcak, üstü neden soğuk? | Hava karakteri yolu keser; kombi kapalı, petek soğuyunca hava alma vanası; basınç kontrolü; emin değilseniz servis | Sizin peteğinizin üstü sıcak mı? | Speko · Emre (reels/ses/duvarin-arkasi-hava) | reels/duvarin-arkasi-hava.mp4 (25,5 sn) |
| HK-3 | 13 Oca 2027 | Hikâye · En soğuk gecede bu kombi neden durdu? | Alt kat kombi bakımını kıştan önce yaptırır, üst kat erteler; içeride toz, kireç, düşen basınç; karlı gecede üst kat soğur. (Tadilat konusu 28 Ara'da beğenilmedi, bir daha kullanılmaz.) | Kombinize en son ne zaman bakım yapıldı? | Speko · Emre (reels/ses/hikaye-bakim) | reels/hikaye-bakim-3d-k1.mp4 (24 sn) |
| TK-3 | 16 Oca 2027 | Teknik · Bu vana odayı nasıl hissediyor? | Termostatik vana kesiti: dolgu, mil, tıkaç; oda ısınınca kısılır, su öteki odalara; perdeyle kapatılırsa yanlış ölçer | Sizin peteklerinizde bu vana var mı? | Speko · Emre (reels/ses/teknik-termostatik) | reels/teknik-termostatik.mp4 (26 sn) |
| RA-3 | 19 Oca 2027 | Reklam Arası · Bölüm 3 (son dakika) | Isı pompası; SON DAKİKA kartı, "AYRINTI" rozeti; havuzdan: karta 12 taksit, +15 yıllık tecrübe | — (çağrı) | Speko · Emre (reels/ses/reklam-isi-pompasi-3) | reels/reklam-isi-pompasi-3.mp4 (19 sn) |
| DA-2 | 26 Ara 2026 | Duvarın Arkası · Kombi aynı, ama bu oda hep soğuk! | Balans ayarı: üç oda kesiti, yakın petek suyu kapar, uzaktaki soğuk; "Suçlu kombi değil" damgası; vanalar ayarlanır, her oda payını alır | Sizin evde hangi oda hep soğuk? | Speko · Emre (reels/ses/duvarin-arkasi-balans; 8 reklam-isi-pompasi-1/8) | reels/duvarin-arkasi-balans.mp4 (28 sn) |
| DA-4 | 23 Oca 2027 | Duvarın Arkası · Kedi yerden neden hiç kalkmıyor? | Yerden ısıtma: petek, soba yok, klima kapalı, oda sıcacık; parkeler kalkar, su spiral boruyu dolaşır, kedi parke adasında uyur; su petektekinden serin ama bütün zemin ısıtır; geç ısınır geç soğur | Sizin evde en sıcak köşe neresi? | Speko · Emre (reels/ses/duvarin-arkasi-zemin) | reels/duvarin-arkasi-zemin-3d-k1.mp4 (21,3 sn, kapak gömülü) |

### 7. "Reklam ısı pompası" (panel: `s-mxd49yw055f1` · kampanya · işlendi 10 Aralık 2026)
- Biçim: ~27 sn "Reklam Arası": TV çerçeveli çizim kartı, renk çubuklu açılış, parazit geçişi, Termo ifadesiz spiker, Damla ünitenin yanında, kırmızı KAMPANYA alt bandında havuz maddesi kelimesi kelimesine, siyah kapanış kartı ve slogan "Isı pompası, eldaş mühendislik ile." Başlık sekmesi "REKLAM ARASI · BÖLÜM N". Şablon: `reels/reklam-isi-pompasi-1.html`.
- Fikirler: ~~Bölüm 1 Reklam Arası, ücretsiz keşif (22 Ara)~~ · ~~Bölüm 2 Reklam Arası, nakit ödemede %10 net indirim (5 Oca)~~ · ~~Bölüm 3 Son dakika/haber bülteni, karta 12 taksit (19 Oca)~~ · Alışveriş kanalı, senetli satış (markalar yalnızca gerçek görselle) · Dizi fragmanı, +15 yıllık tecrübe.

## Seri 8 · Montaj (2 haftada 1, ilk 24 Ara Per 12:00)
- Sabit kamera, tek oda, boş halden bitmiş hale aşama aşama. Kareler Canva yapay zekâsı (her kare bir öncekinin düzenlemesi). Canva tasarımı "Montaj bölüm 1 - aşama kareleri" (DAHdpHOIQHY), 1080x1440 sayfalar → PDF → burada 9:16 kurgu.
| MT-1 | 24 Ara 2026 | Montaj · Bu yıkık odaya 20 saniye verin | Yıkık oda → söküm/temizlik → kombi + gaz/su boruları → yerden ısıtma → şap → sıva, boya, parke → eşyalı salon (0.jpg ve 6.jpg vidIQ GPT Image, 1–5 Canva) | Hangi aşamayı görmek istersiniz? | Speko · Emre (reels/ses/montaj-1) | reels/montaj-1-r4.mp4 (25 sn, seslendirmeli; r4: videodaki yapay zekâ yazısı kaldırıldı, uyarı açıklamada; r3 yıkık başlangıç, eşyalı son; r2 kendi kendine kurulum; r1 slayt) |
| MT-2 | 7 Oca 2027 | Montaj · Boş bir eve kombi nasıl takılır? | Normal boş ev → baca deliği → kombi sağdan gelir, sabitlenir → beyaz PPR su boruları → gaz üst duvardan, vana + sarı esnek boru → petek boruları → petek → eşyalı salon (araclar/montaj_kombi.py; ayar reels/montaj-2b.json) | Peki petek nasıl bağlanıyor? | Speko · Emre (reels/ses/montaj-2; 2, 3, 5, 7, 8 bölüm 1'den) | reels/montaj-2-k5.mp4 (26 sn, kapak gömülü; 31 Ara; beyaz PPR filtreler, kol yukarı) |
| MT-3 | 21 Oca 2027 | Montaj · Dışarıdaki bu kutu evi nasıl ısıtıyor? | Yıkık oda (teras kapısı) → söküm → ısı pompası dış ünitesi → iç ünite ve hatlar → yerden ısıtma → şap, parke, cam kapı → eşyalı salon (reels/montaj-3.json) | Isı pompası mı, kombi mi? | Speko · Emre | kareler 0–1 hazır, 2–6 bekliyor (kare başı ~106 ElevenLabs kredisi) |
| MT-4 | 4 Şub 2027 | Montaj · Bu borular nereye gidiyor? | Paslı borulu yıkık oda → söküm → kombi + kolektör → kolektörden her peteğe ayrı hat → şap → sıva, boya, parke → petekler ve eşyalar (reels/montaj-4.json) | Eviniz kaç yıllık tesisatla ısınıyor? | Speko · Emre | planlandı |
| MT-5 | 18 Şub 2027 | Montaj · Paslı eski kombi, yerine ne geldi? | Yıkık mutfak, paslı eski kombi → söküm → yeni kombi → gaz, su, baca → seramik, boya → mutfak → eşyalı mutfak (reels/montaj-5.json) | Kombiniz kaç yaşında? | Speko · Emre | planlandı |
| UGC-1 | 31 Ara 2026 | Reklam · Kombiniz bu kış sizi üşütüyor mu? | Paslı kombi → söküm → yeni kombi asılır → logolu yakın plan → aile | — (çağrı: arayın) | Speko · Emre (reels/ses/ugc-1) | reels/ugc-1-r5.mp4 (17,7 sn, kapak gömülü; iki elle, akıcı ve ağır kaldırma) |
