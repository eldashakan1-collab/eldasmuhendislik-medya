# Reels serileri — rehber

Haftalık bölüm sayısı, Reels serileri panelindeki açık serilerin sıklıklarının toplamıdır (kullanıcı kararı, 6 Aralık 2026); günler OTOMASYON.md "Haftalık plan" tablosundan (2 Reels → Cumartesi 10:00 ve Çarşamba 19:00). Her biri ~30 sn, düz vektör animasyon, seslendirmeli. Amaç: izleyenin "duvarın arkasında ne oluyor" sorusunu sade bir hikâyeyle cevaplamak. Tanıtım dili yok; marka yalnızca kapanış kartında küçük logo ve açıklamada.

## Seri planı ve döngü
1. **Kullanıcı serileri önce.** Onay takvimindeki "Reels serileri" panelinden (`reels_seri` koleksiyonu) gelen her `durum: "yeni"` ya da `"guncellendi"` (ve `aktif` değil `false`) kayıt, bir sonraki çalışma penceresinde bu dosyaya seri olarak yazılır (aşağıdaki "Kullanıcı serileri" bölümü) ve döngüye girer. Kayıt `durum: "islendi"` olur, `claude_notu` alanına kısa özet yazılır: seri adı, biçim, kaç bölüm fikri, ilk bölümün tarihi.
2. Sıklık: her serinin haftalık bölüm sayısı paneldeki `haftalik` değeridir (0.5 = 2 haftada 1; OTOMASYON.md "Haftalık plan"). Eski sabit döngü kalktı; Usta Sözlüğü ve Mevsim Ayarı panelde pasif kart olarak durur. Aynı haftanın Reels'leri mümkünse farklı seriden olur ve art arda iki bölüm aynı seriden gelmez (sıklık izin vermiyorsa kullanıcının sıklığı geçerlidir). Pasif (`aktif: false`) seriler üretilmez.
3. Özel gün/sezon önceliği: soğuk hava dalgası, bayram, yılbaşı, yaz başı gibi dönemlerde döngüdeki sıradaki seri o döneme uygun bir bölümle yapılır.
4. Her seri ayrı numaralanır (ör. "DUVARIN ARKASI · BÖLÜM 2", "USTA SÖZLÜĞÜ · NO 1"). Açılış kartı ve kapanış sorusu her bölümde var.
5. Reels görsel dilleri (hepsi düz vektör animasyon; aynı haftanın iki Reels'i farklı dilde): Duvarın Arkası = karakterli kesit (Damla, açılan duvar) · Usta Sözlüğü = kinetik tipografi + mini sahne · Mevsim Ayarı = animasyonlu kontrol listesi · Kampanya = büyük tipografi + ikon (kampanya cümlesi). Yeni seri bunlardan farklı bir dil alır: izometrik ev kesiti ya da teknik çizim (blueprint) çizgi animasyonu.
6. Dört haftada bir Buffer'daki Reels verisine bak (get_aggregated_post_metrics ya da list_posts includeMetrics: izlenme, kaydetme, paylaşım, yorum); en zayıf seriyi kullanıcıya rapor et, kendiliğinden silme. Çarşamba 19:00 ile Cumartesi 10:00'ın sonuçlarını da karşılaştır ve saat önerisini rapora ekle.

## Reels tarzı: kullanıcının referans fotoğrafı (kullanıcı kararı, 6 Aralık 2026)
Kullanıcı "reelsler fotoğrafta attığım tarzda olsun" dedi; fotoğraf bu konuşmaya ulaşmadı, yeniden istendi. Fotoğraf gelince tarz tarifi (renk, çizim/çekim dili, yazı yerleşimi, kurgu temposu) buraya yazılır ve aşağıdaki sabitler ona göre güncellenir. O zamana kadar aşağıdaki sabitler geçerli. Higgsfield bağlı ve kredi varsa Reels'te sahne/video plakası olarak kullanılır (STRATEJI.md "Higgsfield desteği").

## Sabitler (tüm seriler)
- Çizim dili: düz vektör, siyah dış hat (4–6 px), kâğıt zemin #F3F0EA + ızgara, tuğla dokulu kesit duvar #E6E0D4; termal renkler yalnızca ısıyı anlatırken (sıcak #E8590C, soğuk #1C7ED6).
- Açılış (0–4,5 sn): üstte mono etiket "SERİ · BÖLÜM N", altında Outfit 800 başlık (2 satır); Duvarın Arkası'nda imza hareketi: duvar iki kanat gibi açılır, tesisat görünür.
- Etiket hapı: sahnenin ana kavramı üstte (y≈230–300) siyah/turuncu/mavi hap içinde mono yazı (ör. "EŞANJÖR"). Altyazı OpusClip'ten gelir, videoya altyazı gömülmez.
- Kapanış (son 2,5–3 sn): siyah kart, seri etiketi, büyük soru (yorum çağrısı), Damla el sallar, küçük beyaz logo.
- Güvenli alan: üst 200 px ve alt 300 px'te önemli öğe yok; sağ kenarda (x>960) Instagram düğmeleri.
- Şablon: `reels/duvarin-arkasi-bolum-1.html` (setT(t) ile kare kare çizim, kamera = dünya grubuna ölçek/öteleme). Önizleme ve video: `araclar/reel_build.py`. Efekt: `araclar/sfx.py` + `<ad>.cue.json`.

## Karakterler (görünüşleri sabit)
- **Damla** — su damlası; ısıyı taşır. Damla biçimi, siyah 5 px hat, beyaz göz + siyah göz bebeği (hareket yönüne bakar), küçük gülümseme, sol üstte parlama. Renk ısıya göre: soğuk #1C7ED6 → açık mavi (120,170,222) → açık turuncu (246,162,108) → sıcak #E8590C (çamur kahvesi ara ton YOK).
- **Termo** — yuvarlak oda termostatı; beyaz gövde, siyah hat, iki oval göz, turuncu ibre. Üşüyünce başında mavi kar tanesi ve titreme; ısı gelince gülümser.
- Gerektiğinde yeni yan karakter aynı çizim dilinde eklenir ve buraya yazılır (ör. **Hava**: petekte yol kesen gri kabarcık; **Pervane**: ısı pompası dış ünitesinin pervanesi).

## 1. "Duvarın Arkası" (ana seri)
Sistemlerin içini Damla'nın gözünden anlatır. Bölüm fikirleri (kullanıldıkça düş):
- Yerden ısıtma: Damla zeminin altında, düşük sıcaklıkta uzun bir yolculuk
- Isı pompası: dışarıdaki havadan ısıyı toplayan kurye (Pervane ile)
- Klima: yazın odanın sıcağını dışarı taşıyan yolculuk
- Petekteki hava: Hava kabarcığı Damla'nın yolunu kesiyor
- Balans ayarı: uzak oda neden soğuk kalır? (Damla'lar kısa yolu seçer, vana dengeler)
- Merkezi ısıtma: apartmanın tek kalbi, her daireye eşit pay
- Doğalgaz tesisatı: kaçak testi neden yapılır? (güvenlik; uzman işi vurgusu)

## 2. "Usta Sözlüğü"
Kinetik tipografi sözlük maddesi + Damla/Termo ile 3–5 sn mini sahne: kelime · okunuş · "ne demek". Seslendirme maddeyi okur, sahne gösterir. Fikirler: eşanjör, genleşme tankı, termostatik vana, kolektör, balans vanası, yoğuşma, kombi basıncı, by-pass.

## 3. "Mevsim Ayarı"
Mevsim geçişlerinde animasyonlu kontrol listesi (en fazla 4 madde, rakam yok): kış öncesi kombi bakımı, klimayı ısıtmaya alırken, tatile çıkarken ısıtma, yaz başında klima. Son madde her zaman "emin değilseniz yetkili servis".

## 4. "Kampanya" (Reels)
Kampanya sekmesindeki geçerli cümleden ~15–20 sn kinetik tipografi Reels: cümle ya da maddeleri kelimesi kelimesine ekranda yazar ve seslendirme aynen okur; başka iddia yok; kapanışta küçük logo ve "link profilde". Panelde ayrı kart (6 Ara: pasif). Kurallar: STRATEJI.md "Kampanya serisi".

## Kullanıcı serileri (takvim panelinden)
Henüz yok. Eklendikçe her biri için: panel kaydının kimliği · seri adı · kullanıcının açıklaması (aynen) · bizim biçim kararımız (görsel dil, karakter, açılış/kapanış) · 4–6 bölüm fikri · döngüdeki yeri.

## Seslendirme
- Sıra (kullanıcı kuralı): **önce ElevenLabs, olmazsa Speko, o da olmazsa yalnızca efekt sesi.** Bir bölümde tek sağlayıcı.
- ElevenLabs bu ortamda dosyayı indiremiyor (5 Aralık 2026: elevenlabs.io ve api.us.elevenlabs.io curl 000; önceki hesapta da CDN indirilemedi). Her pencerede önce `curl -s -o /dev/null -m 8 -w "%{http_code}" https://api.elevenlabs.io` ile dene; 000 ise ElevenLabs'te üretim YAPMA (kredi harcanmasın, dosya alınamıyor) ve Speko'ya geç. Erişim açılırsa: creative_list_voices (languages ["tr"], gender male) ile ses seç ve buraya yaz, creative_create_flow → creative_generate_speech (eleven_v4, generations_count 1, aynı çağrıyı asla tekrarlama) → creative_get_generations ile full_res_url → `curl -sf -o`.
- **Speko (şu anki ses):** audio_synthesize, body `{text, intent:{language:"tr", optimizeFor:"accuracy"}, voice:"39f753ef-b0eb-41cd-aa53-2f3c284f948f", constraints:{allowedProviders:{tts:["cartesia"]}}}` — anlatıcı **Emre (Calming Speaker, Cartesia sonic-3.5)**. Her cümle ayrı klip; WAV araç sonucundaki yerel yoldan (`/tmp/claude-tool-results/.../*.wav`) kopyalanır. Her repliği bir kez üret, dosyayı sakla.
- Speko da yoksa: yalnızca efekt sesi (`araclar/sfx.py`) ve takvim notuna "seslendirmesiz" yaz.
- Miks: sesler adelay ile sahne başlarına, `loudnorm=I=-17:TP=-2` (ses yolu), efekt `volume=0.6` + `sidechaincompress` (konuşma altında kısılır), toplam `loudnorm=I=-17:TP=-1.5` + `alimiter=limit=0.95`, AAC 160k. Kontrol: `ebur128` ile I ≈ -17 LUFS (±1), 5–6 kare çıkarıp Read ile bak.

## Yayınlanan bölümler
KURAL: Tabloda tarihi bir Reels slotuna (Çarşamba ya da Cumartesi) denk gelen bölüm varsa o slot için yeni Reels ÜRETME. Sıradaki numara = o serinin en büyük numarası + 1.
| No | Tarih | Seri · Ad | Konu | Kapanış sorusu | Ses | Dosya |
| --- | --- | --- | --- | --- | --- | --- |
| DA-1 | 12 Ara 2026 | Duvarın Arkası · Bir damlanın yolculuğu | Kombi döngüsü: termostat → kombi → eşanjör → pompa → gidiş → petek / yerden ısıtma → dönüş | Siz en çok hangi odada üşüyorsunuz? | Speko · Emre | reels/duvarin-arkasi-bolum-1.mp4 |
