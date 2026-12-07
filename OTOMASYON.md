# Eldaş Mühendislik — Otomasyon akışı (5 Aralık 2026'dan itibaren)

Kullanıcı kararı: Hazırlanan içerik önce **onay takvimimizde** durur. Kullanıcı orada onaylar ya da revize ister. **Onaylandığı anda sayfa içeriği Buffer'a kendisi gönderir** (zamanlanmış, otomatik yayın). **Claude Buffer'a (ve Metricool'a) ASLA kendiliğinden içerik göndermez**; yayına giden her şey kullanıcının onayından geçer. İçerikler bugünden en fazla **30 gün ilerisine** kadar üretilir ve takvimde "bekliyor" durumunda onay bekler. OpusClip'ten asla paylaşım/zamanlama yapılmaz.

Okuma sırası her pencerede: **OGRENILENLER.md (önce, en öncelikli)** → STRATEJI.md → reels/BOLUMLER.md → bu dosya.

## Bağlantılar
- Onay takvimi: https://claude.ai/artifact/SNMGUj4rrdLn2r7L9ovS7T — artifact slug `cd6f9358-640a-4406-8468-fbfb486d66e2`
- GitHub deposu: `eldashakan1-collab/eldasmuhendislik-medya` (herkese açık). Raw önek: `https://raw.githubusercontent.com/eldashakan1-collab/eldasmuhendislik-medya/main/`
  - KURULUM DURUMU (5 Ara 23:50): depo henüz açılmadı. Kullanıcı açınca (list_repos'ta görünür) → add_repo (access "push") → klonla → yerel dosyaları kopyala → commit/push → raw 200 doğrula → takvimdeki `medya[].raw` alanlarını doldur. Push izni yoksa kullanıcıdan Claude GitHub uygulamasına bu depoyu eklemesini iste (github.com/settings/installations → Claude → Configure → Repository access).
- Yayın aracı: **Buffer** (kullanıcı kararı, 6 Aralık 2026; Metricool'un ücretsiz planı ikinci markaya izin vermiyor). Buffer organizasyonu "My Organization" `601afc83b22b7749ceb7dedb`, ücretsiz plan: 3 kanal, kanal başına aynı anda en fazla 10 zamanlanmış gönderi. Instagram kanalı: **@eldasmuhendislikk**, channelId **`6b147f788541f09ecb5c964d`** (Business hesap, saat dilimi Europe/Istanbul; 6 Aralık 2026'da bağlandı ve sayfadaki `const CHANNEL` satırına yazıldı). Kanal bir gün kopar (list_channels'ta `isDisconnected: true`) ya da yeniden bağlanıp kimliği değişirse: yeni kimliği buraya ve sayfaya (edit_version) yaz, kullanıcıya bildir. Nöbetik'in Metricool markasına (8333739) ve Buffer'daki başka kanallara ASLA Eldaş içeriği koyma.

## Onay takvimi veritabanı
### `icerik` koleksiyonu — belge kimliği `YYYY-MM-DD-HHMM` (ör. `2026-12-08-1000`)
- `tarih` "YYYY-MM-DD", `saat` "HH:MM"
- `tur` "POST" | "STORY" | "REEL" (karusel = POST ve birden çok medya; sayfa CAROUSEL damgası gösterir)
- `baslik` kısa konsept · `aciklama` Instagram açıklaması (STORY'de "")
- `medya`: [{`id` takvime yüklenen dosyanın opaque_id'si, `tip` "image"|"video", `raw` GitHub raw URL (Buffer bunu kullanır; henüz doğrulanmadıysa ""), `alt` alt metin}]. STORY'de her kare bir medya.
- `durum` "bekliyor" | "revize" | "onaylandi" | "yayinlandi"
- `not` notlar: kullanıcının revize notu (sayfa yazar) ya da Claude'un notu (ör. "OpusClip altyazılı sürüm: <url>")
- `gecmis` [{t, olay, not}] · `buffer` [{id}] (sayfa onayda yazar: Buffer gönderi kimlikleri; `metricool` alanı artık kullanılmaz) · `link` yayınlanınca Instagram bağlantısı
- Ek: REEL'de `kapakMs` (kapak karesi, ms) ve `altyazili` (OpusClip bağlantısı)
### `kampanya` koleksiyonu — kullanıcının kampanya cümleleri
- `metin`, `baslangic` "YYYY-MM-DD"|"", `bitis` "YYYY-MM-DD"|"", `aktif` bool, `kullanim` [icerik kimlikleri], `olusturma`, `guncelleme`
- Kullanım: STRATEJI.md "Doğrulanmış iddialar" 4. madde. Kullanınca `kullanim` dizisine içerik kimliğini ekle (db_write update, ifVersion ile).
### `gonderi_seri` koleksiyonu — kullanıcının gönderi/karusel/Story seri fikirleri
- `baslik`, `aciklama`, `tur` "hepsi"|"gonderi"|"karusel"|"story", `haftalik` 0.5|1–7, `durum` "yeni"|"guncellendi"|"islendi", `aktif` bool, `kaynak` "kullanici"|"claude"|"kampanya", `claude_notu`, `olusturma`, `guncelleme`. `gonderi_seri/kampanya` = Kampanya serisi (sistem kartı).
- İşleme: STRATEJI.md "Gönderi serileri" bölümü.
### `story_seri` koleksiyonu — kullanıcının Story seri fikirleri (7 Aralık 2026'dan itibaren)
- `baslik`, `aciklama`, `haftalik` 0.5|1–7, `durum`, `aktif`, `kaynak`, `kampanya` bool, `claude_notu`, `olusturma`, `guncelleme`. Tür her zaman STORY (1–2 kare).
- İşleme: STRATEJI.md "Story serileri".
### Seri kayıtlarında `kampanya` (Reels, gönderi, Story)
- `kampanya: true` = Kampanya kutucuğu işaretli seri: kampanya serisi gibi planlanır (yalnızca geçerli kampanya kaydı varken üretilir) ve içerikleri kampanya kurallarıyla yapılır (OGRENILENLER.md 16–17, STRATEJI.md "Kampanya serisi").
### `reels_seri` koleksiyonu — kullanıcının Reels seri fikirleri
- `baslik`, `aciklama`, `haftalik` 0.5|1–7, `durum` "yeni"|"guncellendi"|"islendi", `aktif` bool, `kaynak` "kullanici"|"claude"|"kampanya", `claude_notu`, `olusturma`, `guncelleme`. `reels_seri/kampanya` = Kampanya serisi (Reels; sistem kartı).
- İşleme: reels/BOLUMLER.md "Seri planı" 1. madde.

### Sayfanın yaptıkları (Claude yapmaz)
- **Onayla** (iki dokunuşla: ilk dokunuş uyarır, 5 sn içinde ikinci dokunuş gönderir; yayın saati 10 dakikadan yakın ya da geçmişse gönderilmez, revize istenir): her medyanın `raw` adresi https ise ve CHANNEL doluysa: varsa önceki Buffer kayıtları (taslaklar) silinir, sonra her birim için Buffer `create_post`: channelId, schedulingType "automatic", mode "customScheduled", dueAt "YYYY-MM-DDTHH:MM:00+03:00", assets (görsel `{image:{url, metadata:{altText}}}`, video `{video:{url}}`), metadata.instagram `{type: "post"|"reel"|"story", shouldShareToFeed: true, isAiGenerated: false}`. Story'de metin yok; her kare ayrı Story, 5'er dakika arayla (19:00, 19:05). Bir adım başarısız olursa o denemede açılanlar silinir. Sonra `durum:"onaylandi"` + `buffer` kimlikleri. Ücretsiz planda kanal başına aynı anda 10 zamanlanmış gönderi sınırı var; aşılırsa Buffer'ın hatası sayfada görünür.
- **Revize iste**: `durum:"revize"`, `not` = kullanıcının notu. İçerik onaylıysa Buffer'daki kayıt(lar) `edit_post` ile `saveToDraft: true` yapılır (olmazsa silinir); yayınlanmaz. Yayınlanana kadar her durumda revize istenebilir.
- Yayınlanan içerikte "Instagram'da gör" bağlantısı (`link`).
- Sekmeler: İçerikler · Kampanya bilgileri · Reels serileri · Gönderi serileri · Story serileri. Sayfada açıklama paragrafı ve giriş kutularında örnek yazı yok (OGRENILENLER.md 15). Seri formlarında ve kartlarında **Kampanya** kutucuğu (`kampanya`), formda küçük **Ekle** düğmesi.
- Seri panellerinde her kartta **Haftada kaç bölüm/paylaşım?** seçici (`haftalik`, değişince hemen kaydeder), panelin üstünde "Bu ayarlarla haftalık plan" özeti (tür başına sayı ve günler, toplam Buffer gönderisi, 10 gönderi sınırı uyarısı). **Kampanya** kartları silinemez ve düzenlenemez; yalnızca sıklık, aç/kapa ve (gönderi panelinde) tür seçilir.
- **WhatsApp'ta gönder** (her kartta) ile üst çubuktaki **Gönder** (bugünden itibaren bütün içerikler, durumlarıyla) ve **Onaylıları gönder** (bugünden itibaren `onaylandi`; 7 Aralık 2026'da adlar ve ikinci düğme değişti): wa.me bağlantısıyla WhatsApp'ı açar; mesajda tarih, tür, başlık, görsellerin GitHub raw bağlantıları (videolar tarayıcıda oynasın diye jsDelivr üzerinden: `https://cdn.jsdelivr.net/gh/eldashakan1-collab/eldasmuhendislik-medya@main/<yol>`) ve açıklama bulunur. Çoklu mesajda içerikler numaralanır; tek bağlantı 6000 karakteri geçecekse içerikler bölünmeden birden çok mesaja ayrılır ve sayfa "1. mesaj, 2. mesaj…" düğmelerini gösterir. Claude kullanmayan biri içeriği bu mesajla görür ve yanıt olarak görüş yazar; onayı kullanıcı takvimden verir.

## Haftalık plan (seri sıklıkları) — kullanıcı kararı, 6 Aralık 2026
Sabit ritim yok. Her hafta, takvimin Reels serileri ve Gönderi serileri panellerinde **açık** (`aktif` false değil) her serinin `haftalik` değeri kadar içerik üretilir. Bu dosyada ve pencere adımlarında geçen "ritim slotu" = bu plandan çıkan gün-saat.
- `haftalik`: 0.5 (2 haftada 1) ya da 1–7; alan yoksa 1. Sıklığı ve aktifliği yalnızca kullanıcı değiştirir; Claude asla değiştirmez.
- Tür: `reels_seri` → REEL. `story_seri` → STORY 1–2 kare. `gonderi_seri.tur`: gonderi = tek görsel (tur POST, 1 görsel), karusel = POST 5–8 görsel, hepsi = o hafta en az içeriği olan tür (eşitlikte tek görsel → karusel); eski kayıtlarda kalan story = STORY.
- 2 haftada 1 seriler: aynı türdeki 0.5'likler `olusturma` sırasıyla dizilir; 1., 3., 5.… seri ISO hafta numarası çift olan haftalarda, 2., 4.… seri tek haftalarda gelir.
- **Kampanya serisi** (`kaynak: "kampanya"` kartları ve `kampanya: true` işaretli her seri): yalnızca o tarihte geçerli kampanya kaydı varsa üretilir (`aktif`, `baslangic` ≤ tarih ≤ `bitis`); yoksa o haftanın kampanya içeriği atlanır, slot boş kalır. Üretim kuralları: STRATEJI.md "Kampanya serisi".
- Gün ve saat: her tür kendi satırının ilk N slotunu kullanır (N = o haftaki sayı, en fazla 7). Onay takvimi sayfası aynı tabloyu `SLOT` sabitinde tutar ve panellerde "Bu ayarlarla haftalık plan" özetini gösterir; tablo değişirse sayfadaki `SLOT` da güncellenir.

| Tür | Slot sırası (Europe/Istanbul) |
| --- | --- |
| Reels | Cmt 10:00 · Çar 19:00 · Pzt 19:00 · Cum 19:00 · Paz 11:00 · Sal 19:00 · Per 12:00 |
| Tek görsel gönderi | Sal 10:00 · Pzt 10:00 · Per 10:00 · Paz 12:00 · Çar 10:00 · Cmt 13:00 · Cum 13:00 |
| Karusel | Cum 10:00 · Çar 13:00 · Pzt 13:00 · Paz 15:00 · Sal 13:00 · Per 13:00 · Cmt 15:00 |
| Story (2. kare +5 dk) | Per 19:00 · Pzt 19:30 · Cmt 19:00 · Sal 19:30 · Paz 19:00 · Çar 21:00 · Cum 21:00 |

- Belge kimliği `YYYY-MM-DD-HHMM` (slot saatinden).
- Haftanın slotlarına dağıtım: kampanya içeriği türünün ilk slotuna; diğer seriler art arda aynı seri gelmeyecek biçimde sırayla. Aynı haftanın Reels'leri mümkünse farklı seriden (kullanıcının sıklığı buna izin vermiyorsa sıklık geçerlidir).
- Sıklık düşer ya da seri pasif olursa: plan dışında kalan, yarından sonraki `bekliyor` içerikler takvimden silinir (dosyalar depoda kalır) ve raporda yazılır; `onaylandi` ya da `yayinlandi` içeriğe dokunulmaz, rapora yazılır. Sıklık artarsa yeni slotlar normal sırayla doldurulur.
- 6 Aralık ayarı (kullanıcı değiştirebilir): Reels — Hikaye format haftada 1, Duvarın Arkası ve Teknik 2 haftada 1 (her hafta 2 Reels: Cmt 10:00, Çar 19:00); Usta Sözlüğü, Mevsim Ayarı ve Kampanya (Reels) pasif. Gönderi — Kampanya haftada 1 tek görsel (Sal 10:00), Karar Rehberi haftada 1 karusel (Cum 10:00); Konforun Anatomisi ve Belirti → Neden kullanıcı tarafından pasif yapıldı.

## Çalışma pencereleri (kullanıcı kararı, 5 Aralık)
Claude bu hesap için içerik işini YALNIZCA şu saatlerde yapar (Europe/Istanbul): **Cuma 04:00–05:00 · Cumartesi 02:00–06:00 · Pazar 02:00–07:00.** (Nöbetik hesabının pencereleri de aynı saatlerde; kota ortak.)
Şu durumlardan biri olunca DUR:
- Pencere bitti ya da bugün bu üç günden biri değil.
- 30 günlük içerik tamam: bugünden itibaren 30 gün içindeki her ritim slotu takvimde dolu, bekleyen revize ve işlenmemiş seri isteği yok.
- Kullanım kotası doldu (oturum kendiliğinden kesilir; yarım iş kalmasın diye her içerik bitince hemen kaydet).
Her yeni işe başlamadan önce `TZ=Europe/Istanbul date` ile saati kontrol et. Kalan süre gönderi/Story için 15 dakikadan, Reels için 40 dakikadan azsa yeni işe başlama, dur.

## Pencere içindeki adımlar
0. Saat kontrolü (yukarıdaki kurallar).
1. **Depo**: list_repos → depo varsa add_repo (owner "eldashakan1-collab", repo "eldasmuhendislik-medya", access "push") ve /home/claude/eldasmuhendislik-medya'ya `git clone`; git user.name "Claude", user.email "noreply@anthropic.com". Depo yoksa ya da klonlanamıyorsa kurallar, fontlar ve araçlar elde olmadığı için içerik ÜRETME: kullanıcıya tek kısa mesajla depoyu açmasını hatırlat (link: https://github.com/new?name=eldasmuhendislik-medya&visibility=public) ve dur.
2. **Higgsfield**: ToolSearch ile "higgsfield" ara; araçlar geliyorsa kalan krediyi kontrol et ve bu pencerede STRATEJI.md "Higgsfield desteği"ne göre kullan. Bağlantı oturum istiyorsa ya da kredi yoksa Higgsfield'siz devam et, raporda bir kez "Higgsfield kullanılamadı: <neden>" yaz. Plan "free" ise üretim denenmez (7 Aralık 2026: ücretsiz planda görsel üretimi Basic plan istiyor).
   **OGRENILENLER.md**'yi oku (önce), sonra STRATEJI.md, reels/BOLUMLER.md, bu dosya. Fontlar depoda (`fontlar/`), Playwright Chrome: /usr/bin/google-chrome.
3. **Takvimi oku**: `icerik`, `kampanya`, `reels_seri`, `gonderi_seri` koleksiyonlarının tamamı (db_list ya da db_query, slug yukarıda).
4. **Buffer kanalı** yoksa bul (Bağlantılar bölümü). Bulunca sayfayı güncelle ve rapor gönder.
5. **YAYIN DURUMU**: `durum == "onaylandi"` ve tarihi/saati geçmiş belgelerin `buffer` kimliklerini get_post ile oku. status "sent" ise `durum:"yayinlandi"` yaz; sonuçta instagram.com bağlantısı varsa `link` alanına koy (Story'de link olmaz). **Başarılı yayın için mesaj gönderme** (kullanıcı yayın bildirimi istemiyor). status "error" ise belgeyi `durum:"bekliyor"`a çevirme, `not`a hatayı yaz ve kullanıcıya kısa bir hata mesajı gönder (bu bir hata bildirimidir).
6. **REVİZELER** (`durum == "revize"`, tarih sırasıyla): `not`u uygula (görsel/video/metin); yeni dosyaları yeni adla (`-r2`, `-r3`) üret, kontrol et, push et, raw 200 doğrula, takvime asset olarak yükle; belgeyi güncelle: yeni `medya` (yeni id + raw), gerekirse `aciklama`, `durum:"bekliyor"`, `not:""` (Reels'te yeni OpusClip bağlantısı), `gecmis`e {t, olay:"revize uygulandı", not:<kullanıcının notu>}. `buffer` alanına dokunma (sayfa yeniden onayda eski taslakları silip yenisini açar). **ÖĞRENME**: notu genelleştirip OGRENILENLER.md'ye kalıcı kural olarak ekle (dosyadaki biçimle), yayınlanmamış diğer içerikleri bu kurala göre tara. Commit/push. Ardından RAPOR (📚 satırıyla).
7. **SERİ İSTEKLERİ**: `reels_seri`, `gonderi_seri` ve `story_seri`'de `durum` "yeni"/"guncellendi" ve `aktif` false olmayan her kayıt için: Reels serisini reels/BOLUMLER.md'ye, gönderi serisini STRATEJI.md "Gönderi serileri" bölümüne yaz (ad, kullanıcının açıklaması aynen, `tur` ve `haftalik`a göre haftalık plandaki yeri, görsel dil, 4–6 içerik fikri). `kaynak: "kampanya"` kartları sistem serisidir: fikir olarak işlenmez, yalnızca plana girer. Kaydı `durum:"islendi"`, `claude_notu:"<seri adı · biçim · N fikir · ilk içerik <tarih>>"` ile güncelle. Pasif yapılan seri plana girmez. Kullanıcı serileri Claude'un serilerinden önce gelir. Commit/push. RAPOR.
8. **YENİ İÇERİK**: bugünden +30 güne kadar "Haftalık plan"dan çıkan slotları tarih sırasıyla dolaş (önce plan dışı kalan `bekliyor` içerikleri temizle); takvimde belgesi olmayan ilk boş slottan başlayarak birer birer üret. Her biri:
   - Gündem: pencere başına bir kez web araması (Türkiye'de o haftanın hava durumu/soğuk dalga, doğalgaz ve enerji gündemi, özel günler; güncel Instagram Reels akımları). Uygun olanı sade bir dille kullan; siyaset, fiyat tahmini, korkutma yok.
   - Kampanya: kampanya cümleleri YALNIZCA kampanya serilerinin (Kampanya kartları ve `kampanya: true` seriler) slotlarında kullanılır; havuzdan uygun maddeler seçilir, hepsi zorunlu değil. Kampanya içeriğinde önce kreatif brief (STRATEJI.md "Kampanya serisi": amaç, hedef kitle, ana mesaj, yaratıcı fikir, senaryo, slogan, görsel dil, renkler, çekim planı, müzik) yazılır ve takvim notuna eklenir; tasarım Canva'da. Diğer serilerin içeriklerinde kampanya cümlesi ve bu ajans adımları yok.
   - **Kampanya (reklam) gönderisi: Canva'da** (STRATEJI.md "Kampanya serisi"): logo Canva'da yüklü değilse `upload-asset-from-url` ile `marka/isaret-siyah-r2.png` yükle; `create-design` (brief: mavi-beyaz reklam tarzı, markasız kombi/klima görseli, kampanya maddeleri aynen, köşede "KAMPANYA" rozeti, altta marka şeridi: logo + "eldaş mühendislik", sağda web adresi ve altında 0507 670 14 07; fiyat/adres/başka marka yok) → `read-design` ile yazıları kelime kelime kontrol et, yanlış logo ya da yazım hatası varsa `edit-design` ile düzelt → `export-design` PNG. Bu ortam Canva'nın indirme adresine (export-download.canva.com) erişemiyor: indirilemezse aynı içerikle `tasarim/` altında HTML sürüm üret, takvime onu koy ve nota Canva tasarım bağlantısını yaz (kullanıcı PNG'yi gönderince değiştirilir). Canva görseli yapay zekâ üretimiyse belgeye `yapayZeka: true`. Canva tasarımı 3:4 (1080×1440) gelirse Instagram için 1080×1350'ye kenar uzatmayla getir (içerik kesilmez). Not (7 Aralık 2026): `format: "Instagram Post (Portrait)"` de 1080×1440 veriyor; HTML sürüm her zaman 1080×1350 yapılır. Sıkışık başlık için depoda League Gothic ve Barlow Condensed (OFL) var.
   - **Marka şeridi**: her gönderi ve karusel karesinde (reklam dahil) altta `sablon/temel.css` `.marka-serit` (112 px beyaz: logo işareti + "eldaş mühendislik"; sağda eldasmuhendislik.com.tr ve altında her zaman 0507 670 14 07); içerik bu alana girmez. Story ve Reels'te yok (Instagram arayüzü kaplar).
   - Gönderi/Story/karusel: STRATEJI.md görsel dil rotasyonu ve metafor kütüphanesi; `tasarim/<tarih>-<ad>/<n>.html` → `python3 araclar/render.py ...` → her PNG'yi Read ile aç (taşma, kesilme, Türkçe karakter, yazım, kontrast, logo küçük mü). Kullanılan metaforu STRATEJI.md tablosuna tarihle işle.
   - Reels: BOLUMLER.md sıklık planı ve r2 sabitleri (kullanıcının referans tarzı: krem zemin `reels/zemin-krem.png`, lacivert bant, çizgisiz düz vektör kart, alt hap; Nunito); şablon `reels/duvarin-arkasi-bolum-1-r4.html` (başlık bize özgü: siyah sekmeli kart, 2. satır tek renk turuncu). Önce seslendirme metnini yaz (kanca ilk cümle, ~60–70 kelime, son cümle yorum sorusu), sesi üret (BOLUMLER.md "Seslendirme" sırası), klip sürelerini ölç, sahne zamanlarını sese göre kur; `python3 araclar/reel_build.py <html> onizleme <t1,t2,…>` ile 8–12 kareyi Read ile kontrol et; `... video /tmp/<ad>-sessiz.mp4`; `<ad>.cue.json` + `python3 araclar/sfx.py`; miks (BOLUMLER.md); `ebur128` ile ≈ -17 LUFS; 5–6 kare çıkarıp kontrol. BOLUMLER.md "Yayınlanan bölümler" tablosuna ekle, kullanılan fikri listeden düş.
   - **Yükleme**: dosyaları benzersiz adla `gorseller/`, `reels/` altına koy; commit (mesaj sonunda "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"), `git push origin main`; `python3 araclar/raw_kontrol.py <yollar>` ile her raw URL 200 mü doğrula. Sonra takvime asset olarak yükle (upload_asset, en fazla 10 dosya/çağrı) ve `icerik/<YYYY-MM-DD-HHMM>` belgesini `durum:"bekliyor"` ile yaz (db_write op "set"; alanlar yukarıda; `gecmis`: [{t, olay:"eklendi", not:""}], `metricool`: [], `link`: "").
   - **OpusClip (Reels)**: raw URL 200 olduktan sonra, OpusClip araçları varsa ve opusclip_get_usage'ta en az 2 dakika kredi kaldıysa: opusclip_submit_project (videoUrl = raw mp4, skipCurate:true, enableCaption:true, aspectRatio:"portrait", sourceLang:"tr", title = bölüm adı). opusclip_list_clips ile `stage` bitene kadar bekle (en fazla ~10 dk; bitmezse proje kimliğini `not`a yazıp sonraki pencerede tamamla). opusclip_describe_clip transkriptini senaryoyla karşılaştır; yanlış kelimeyi opusclip_edit_clip_captions replace_phrase ile düzelt (renk: metin #FFFFFF, vurgu #E8590C). Altyazılı sürümün web bağlantısını (imzalı CDN linki değil, OpusClip proje/klip sayfası) takvim belgesinin `not` alanına "OpusClip altyazılı sürüm: <url>" ve `altyazili` alanına yaz. OpusClip CDN kabuktan indirilemez; Buffer'a giden medya altyazısız videodur. **OpusClip ile ASLA paylaşım/zamanlama yapma** (create_post_task, schedule_publish yok).
   - Yalnızca doğrulanmış iddialar; en fazla 5 hashtag; kanca + yorum sorusu.
   - **Buffer'a (ya da Metricool'a) hiçbir şey gönderme**; onayda sayfa gönderir.
   - Her içerik bitince RAPOR.
9. **RAPOR (kullanıcı kararı: HER değişiklikten sonra)** — yeni içerik, uygulanan revize, işlenen seri isteği, bağlanan Buffer kanalı/depo. Yayın durumu güncellemesi için mesaj YOK. SendUserMessage ile, biçim:
   - "✅ Şu yapıldı: <gg Ay Gün · TÜR · başlık> — <yeni içerik eklendi | revize uygulandı: ne değişti | seri isteği işlendi: …>"
   - Revizeyse: "📚 Öğrenilen kural: <OGRENILENLER.md'ye eklenen kural, tek cümle>"; kurala takılan başka içerik varsa listele.
   - "📅 Paylaşım takvimi" başlığıyla bugünden itibaren takvimdeki TÜM içerikler, tarih sırasıyla, her satır: "<gg Ay Gün ss:dd> · <POST|KARUSEL|STORY|REELS> · <başlık> · <⏳ bekliyor | ✏️ revize | ✅ onaylandı | 📢 yayınlandı>"
   - Son satır: "Onay takvimi: https://claude.ai/artifact/SNMGUj4rrdLn2r7L9ovS7T"
   Hiçbir değişiklik olmadıysa mesaj gönderme.
10. **Yedek yol**: Takvime yazılamazsa (araç yok/hata) dosyaları yine repoya koy, kullanıcıya görselleri SendUserFile ile ve açıklamayı mesajla gönder, sorunu kısaca bildir. Asla onaysız içeriği Buffer'a ya da Metricool'a gönderme.
