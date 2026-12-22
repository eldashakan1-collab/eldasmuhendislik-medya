# DEVİR: eldaş mühendislik Instagram sistemi (22 Aralık 2026 itibarıyla)

Bu dosya, sistemi yeni bir sohbette **birebir aynı şekilde** sürdürmek için gereken her şeyi tek yerde toplar.
Yeni oturum önce bu dosyayı, sonra aşağıdaki "Okuma sırası"ndaki dosyaları okur.

## 1. Kimlikler ve bağlantılar

| Ne | Değer |
|---|---|
| Instagram hesabı | @eldasmuhendislikk (marka yazımı: **eldaş mühendislik**; cümle içinde **Eldaş Mühendislik**) |
| Telefon / site | 0507 670 14 07 · eldasmuhendislik.com.tr |
| Depo | GitHub `eldashakan1-collab/eldasmuhendislik-medya` (public) → `/home/claude/eldasmuhendislik-medya` |
| Raw taban adresi | `https://raw.githubusercontent.com/eldashakan1-collab/eldasmuhendislik-medya/main/` |
| Yönetim paneli (artifact) | "Firma Yönetim Paneli" · slug `cd6f9358-640a-4406-8468-fbfb486d66e2` · https://claude.ai/artifact/SNMGUj4rrdLn2r7L9ovS7T · dosyalar: `index.html`, `kurallar.json` (kaynak `onay-takvimi/`) |
| Müşteri onay sayfası (artifact, **public**) | slug `dd9038eb-3d97-4be5-93a4-38c81a5c8523` · https://claude.ai/artifact/UMrfC6VY1jY5GzEkP8q95k · başlık "eldaş mühendislik içerik onayı" · her yayında `shared_live: "public"` ve `artifact_title` verilir · üretici `python3 araclar/musteri_sayfasi.py --onaysiz id1,id2,…` (son satır JSON: files + remove) |
| Buffer | Instagram kanalı `channelId 6b147f788541f09ecb5c964d` · **Claude yalnızca okur** (get_post, list_posts, list_channels). Gönderiyi panel, kullanıcı "Onayla"ya basınca açar |
| Canva | 21 Ara reklam tasarımı `DAHdpDFt2d4`; E.C.A. ürün varlığı `MAHdrR1uPOU` |
| ElevenLabs (görsel) | Akış `am6Ak2pQjAOL2vxLH70R`; model bytedance-seedream-5.5, 9:16, 2K. Ücretsiz plan: günde ~3 görsel, karakter kotası aylık, yenilenme **25 Ara 2026 ~08:55 İstanbul** (`account_get_usage` → `next_character_count_reset_unix`) |
| Speko (seslendirme) | Gövde: `{text, intent:{language:"tr",optimizeFor:"accuracy"}, voice:"39f753ef-b0eb-41cd-aa53-2f3c284f948f", constraints:{allowedProviders:{tts:["cartesia"]}}}` · satır başı ~0,004 $ · bakiye 22 Ara: 4,72 $ |
| Zaman dilimi | Europe/Istanbul |

## 2. Okuma sırası (her oturumda)
1. `OGRENILENLER.md` — kalıcı kurallar; **çelişkide bu geçerli**
2. `STRATEJI.md` — doğrulanmış iddialar, marka, metaforlar, seriler, kampanya rotasyonu
3. `reels/BOLUMLER.md` — Reels serileri, karakterler (Termo, Damla), bölüm planı, seslendirme
4. `OTOMASYON.md` — veritabanı şeması, akıllı dağıtım (`araclar/plan.py`), pencere adımları, rapor biçimi
5. `onay-takvimi/kurallar.json` — panelde görünen kural listesi (65 kural; yeni kural eklenince panele `publish_files` ile yüklenir)

## 3. Değişmez kullanıcı kuralları (özet; tam liste OGRENILENLER.md)
- **Onaysız hiçbir şey paylaşılmaz.** Buffer'a ve Metricool'a Claude asla gönderi açmaz, zamanlamaz, taslak koymaz. OpusClip'ten paylaşım yok. Yayın bildirimi gönderilmez.
- **Uydurma yok.** Yalnızca doğrulanmış iddialar: "+15 yıllık tecrübe", "1000'den fazla mutlu müşteri", "10'dan fazla marka ve ürün seçeneği" ve paneldeki Kampanya bilgileri cümleleri (kelimesi kelimesine; yalnızca büyük/küçük harf ve satır bölme serbest).
- Nöbetik deposuna, takvimine ve Metricool markasına (8333739) **dokunulmaz**.
- Canva tasarım düzenlemesi kullanıcı isteği/onayıyla. Artifact paylaşım ayarını Claude değiştiremez.
- Yapay zekâyla logolu ürün üretilmez; markalı ürün yalnızca gerçek üretici fotoğrafıyla (`stok/kombi/`, `gorseller/kaynak/`). Müşteri rolünde yapay zekâ oyuncu yok. Yapay zekâ uyarısı yalnızca Instagram açıklamasında.
- **Kredi kuralı (62):** kredi/kota biterse aralıklı deneme yok; yenilenme tarihi okunur, tek deneme o andan hemen sonraya kurulur. Ücretli üretimden önce maliyet bildirilir.
- **Reels (54, 60):** başlık kanca; dopamin döngüsü (0–1 sn kanca, her 2–3 sn yeni görsel, ortada ikinci kanca, tatmin edici son + çağrı); bekleten geçiş yok. Yeniden kurguda ses satırları yeniden yerleştirilir, ses 48 kHz, −17 LUFS (r5 dersi).
- **Seri aralığı (63):** haftada 1 → en az 5 gün; 2 haftada 1 → 10; 3 haftada 1 → 15; ayda 1 → 20; 1,5 ayda 1 → 35.
- En fazla 5 hashtag; tek çağrı; "Bölüm N" yazılmaz; marka şeridi gönderi/karuselde.
- **Maskot (65):** `ayar/sistem.maskot` (/_blob/ adresi) varsa içeriklerde kullanılır; çizimi değiştirilmez.

## 4. Veritabanı (panel artifact'ı)
Koleksiyonlar: `icerik/<YYYY-MM-DD-HHMM>` (depoda ayna `veri/icerik/<id>.json`; her yazımda `ifVersion`), `reels_seri`, `gonderi_seri`, `story_seri`, `kampanya`, `ayar/sistem` (pencereler, genel kurallar, logo, maskot, başlangıç), `ayar/musteri` (müşteri sayfası id listesi), `ayar/kurallar`.
İçerik alanları: tarih, saat, tur (REEL/POST/KARUSEL/STORY), baslik, seri, aciklama, medya[{tip, id (asset), raw, alt}], durum (bekliyor/revize/onaylandi/yayinlandi), gecmis[{olay, not, t}], buffer, link, not, yapayZeka.
Medya akışı: dosya depoya → commit/push (`git -c commit.gpgsign=false commit`, `git -c push.negotiate=true push`) → `python3 araclar/raw_kontrol.py <yol>` 200 → `upload_asset` (panel) → ayna JSON → `db_write`.

## 5. Araçlar (`araclar/`)
`render.py` (HTML → PNG, `tasarim/<klasör>/N.html` → `gorseller/<klasör>-N.png`) · `reel_build.py <html> onizleme t1,t2… | video <mp4>` · `sfx.py <cue.json> <wav>` · `plan.py veri/seriler.json --bugun YYYY-MM-DD --ufuk 30` (boş slotlar; en az aralık kuralı içinde) · `montaj_kareler.py`, `montaj_bg2.py`, `katman_build.py`, `montaj_ses.py` (Montaj serisi) · `musteri_sayfasi.py` · `raw_kontrol.py`.
Ses miksi (Reels): satırlar `reels/ses/<ad>/N.wav` → adelay ile yerleştir → loudnorm −17 → sfx sidechain → AAC 160k, 48 kHz.

## 6. Zamanlanmış görevler (scheduled tasks)
| Görev | Durum |
|---|---|
| `trig_01JUHaRsq5x6kbHxibLtNMNQ` "Eldaş içerik penceresi (ayarlardan)" | Açık · Cmt/Paz 02:21, 04:21, 06:21 · her çalışmada yeni oturum açar, `ayar/sistem` pencerelerine bakar. Son iki çalışma kullanım sınırı yüzünden başarısız oldu |
| `trig_013LP25mUHiQxJETNqh9FD1z` "Montaj karelerini üret" | Tek sefer, **25 Ara 09:10**. **Bu eski sohbete bağlı**; yeni sohbette istenirse yeniden kurulur |
| Nöbetik görevleri, vidIQ UGC, borsa | Başka işler; **dokunulmaz** |

## 7. Açık işler (22 Ara)
- **Montaj 2** (7 Oca 12:00, s-montaj): kareler 0–5 hazır (`reels/montaj-2/`), **kare 6 (eşyalı salon)** ElevenLabs düğümü `n8WjrQEy1HQ9PtEYO5Gd` → 25 Ara kota yenilenince BİR deneme. Sonra: hizalı kareler → `montaj_bg2` → `katman_build` → sfx → `montaj_ses` → `reels/montaj-2-r1.mp4` + kapak → panel (REEL, bekliyor, yapayZeka true, açıklamada yapay zekâ cümlesi + "Ücretsiz keşif için arayın: 0507 670 14 07 📞").
- **Montaj 3** (21 Oca): `reels/montaj-3.json` kare 0–1 (aynı kota). Montaj 4–5 planları hazır.
- **Onay bekleyenler:** 26 Ara Reels (Duvarın Arkası · balans), 27 Ara gönderi (Isı pompası bilet 2), 27 Ara Story (Tahmin et 5: kombi basıncı), 29 Ara gönderi (Baymak Duotec). Duotec'te "24-f KW" yazımı kullanıcı teyidi bekliyor.
- **30 güne kadar boş slotlar** (31 Ara → 21 Oca): `plan.py` çıktısına göre üretilecek (~25 içerik).
- Canva 21 Ara tasarımında boş 2. sayfa var (araçla silinemiyor; kullanıcı siler).

## 8. Rapor biçimi (her değişiklikten sonra)
```
✅ Şu yapıldı: …
📚 Öğrenilen kural: …            (revize ya da yeni kural varsa)
📅 Paylaşım takvimi
gg Ay Gün ss:dd · TÜR · başlık · durum   (bugünden itibaren hepsi)
Yönetim paneli: https://claude.ai/artifact/SNMGUj4rrdLn2r7L9ovS7T
```

## 9. Yeni sohbet için başlangıç mesajı
Aşağıdaki metni yeni sohbete aynen yapıştırın:

> eldaş mühendislik Instagram sistemine devam ediyoruz. add_repo ile `eldashakan1-collab/eldasmuhendislik-medya` deposunu (access "push") ekle, `/home/claude/eldasmuhendislik-medya`'ya klonla, git user.name "Claude", user.email "noreply@anthropic.com". Önce `DEVIR.md`'yi, sonra sırasıyla OGRENILENLER.md, STRATEJI.md, reels/BOLUMLER.md, OTOMASYON.md'yi oku ve harfiyen uygula. Yönetim paneli: https://claude.ai/artifact/SNMGUj4rrdLn2r7L9ovS7T (slug cd6f9358-640a-4406-8468-fbfb486d66e2). Onay almayan hiçbir şeyi paylaşma, Buffer'a ve Metricool'a gönderi açma, uydurma iddia yazma, Nöbetik'e dokunma. Okuduktan sonra paneldeki güncel durumu (bekleyen revizeler, onaylar, yayınlananlar) kontrol et ve DEVIR.md'deki "Açık işler"i bana özetle; Montaj 2 son karesi için 25 Aralık 09:10'a tek bir deneme kur. Raporları DEVIR.md'deki biçimde ver.
