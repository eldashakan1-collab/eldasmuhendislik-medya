# KURULUM — Instagram içerik sistemi (boş şablon, yeni firma)

Bu klasör (`sistem-sablonu/`), eldaş mühendislik için kurulan sistemin **içeriksiz, firmadan bağımsız** kopyasıdır:
yönetim paneli (onay, seriler, kampanya, ayarlar, performans raporu, Buffer'a onaylı gönderim), müşteri onay sayfası,
render / Reels / ses / plan araçları, kural dosyaları ve otomasyon akışı. İçerik, görsel, video ve firmaya özel kural yoktur.

Kaynak: `https://github.com/eldashakan1-collab/eldasmuhendislik-medya/tree/main/sistem-sablonu` (public)

---

## 1. Kullanıcıdan alınacak bilgiler (tek seferde sor)
| Yer tutucu | Ne |
|---|---|
| `__FIRMA__` | Firma adı (marka yazımıyla, ör. küçük harf) |
| `__INSTAGRAM__` | Instagram kullanıcı adı (@ olmadan) |
| `__TELEFON__` · `__WEB__` | Telefon ve web adresi |
| `__SEKTOR__` · `__HIZMETLER__` · `__HEDEF_KITLE__` · `__BOLGE__` · `__SES_TONU__` | Ne yaptıkları, kime, nerede, nasıl konuşulacağı |
| `__MARKA_TANIMI__` | Panelin "Bul" önerileri için 2–3 cümlelik marka tanımı (yukarıdakilerden yazılır) |
| `__RENK_1__` `__RENK_2__` `__RENK_3__` | Marka renkleri (Primary, Accent, Uyarı) |
| `__GITHUB_SAHIBI__` · `__DEPO_ADI__` | Yeni GitHub deposu (public; kullanıcı açar, Claude GitHub uygulamasına erişim verilir) |
| `__DOSYA_ONEKI__` | İndirilen rapor dosyalarının öneki (ör. `firma-adi`) |
| Doğrulanmış iddialar | Yıl, müşteri sayısı, marka sayısı vb. (yalnızca kullanıcının teyit ettikleri) |
| Logo | SVG ya da şeffaf PNG (beyaz ve koyu sürüm) |
| Çalışma pencereleri | Gün ve saat (Europe/Istanbul); panel Ayarlar'dan da değiştirilebilir |
| Buffer | Instagram hesabı Buffer'a bağlanmış olmalı → `__BUFFER_ORG_ID__`, `__BUFFER_KANAL_ID__` (Claude get_account / list_channels ile okur) |

## 2. Kurulum adımları (yeni sohbette Claude yapar)
1. **Depo:** `add_repo` (owner `__GITHUB_SAHIBI__`, repo `__DEPO_ADI__`, access "push") → `/home/claude/__DEPO_ADI__`'ya klonla; git user.name "Claude", user.email "noreply@anthropic.com".
   Şablonu al: `git clone --depth 1 https://github.com/eldashakan1-collab/eldasmuhendislik-medya /tmp/kaynak` ve `cp -r /tmp/kaynak/sistem-sablonu/. /home/claude/__DEPO_ADI__/`. Kaynak depoya başka hiçbir şekilde dokunma.
2. **Yer tutucular:** `grep -rl "__[A-Z_]*__" .` ile bulunan her dosyada değerleri yaz (araclar/*.py, sablon/temel.css, onay-takvimi/index.html, musteri-onay/sablon.html, OTOMASYON.md, STRATEJI.md, reels/BOLUMLER.md, onay-takvimi/kurallar.json, fontlar/fontlar.css). Panel ve müşteri sayfası adresleri 5–6. adımdan sonra yazılır.
3. **Marka:** logoyu `marka/` altına koy: `isaret-beyaz.svg`, `isaret-siyah.svg`, `logo-beyaz.svg`, `logo-siyah.svg` (+ `*-r2.png` sürümleri). Renkleri `sablon/temel.css` değişkenlerine ve `STRATEJI.md`'ye işle; `reels/zemin-acik.png` gerekirse renge göre yeniden üretilir.
4. **Buffer:** `get_account` → organizationId; `list_channels` → Instagram channelId. `onay-takvimi/index.html` içindeki `const CHANNEL="__BUFFER_KANAL_ID__"` satırına yaz. Claude Buffer'a **hiç gönderi açmaz**; gönderiyi panel, kullanıcı onaylayınca açar.
5. **Yönetim paneli (artifact):** önce `list_types`; sonra `publish_files` ile yeni artifact: title "Firma Yönetim Paneli", icon "calendar", files `index.html` (onay-takvimi/index.html) ve `kurallar.json`, capabilities `{"db":{}, "assets":{}, "downloads":{}, "user":{}}`. Ardından `declare_capabilities` ile Buffer MCP araçlarını ekle: `mcp: {servers: [{server: "Buffer", tools: ["create_post","edit_post","delete_post","get_post","list_posts"]}]}` (db, assets, downloads, user da aynı bildirimde kalır). Slug ve URL'yi `__PANEL_SLUG__` / `__PANEL_URL__` yerlerine yaz.
6. **Veritabanı başlangıcı:** `db_write` ile
   - `ayar/sistem`: `{firma, telefon, web, pencereler:[{gun,bas,bit,kural}], not:"", renkler:{…}, baslangic:"", maskot:""}` (logo panelden yüklenir)
   - `ayar/kurallar`: `{liste: kurallar.json'daki maddeler}`
   - `icerik`, `reels_seri`, `gonderi_seri`, `story_seri`, `kampanya` koleksiyonları boş başlar (kullanıcı panelden doldurur).
7. **Müşteri onay sayfası:** `python3 araclar/musteri_sayfasi.py --onaysiz ""` → çıkan dosyalarla yeni artifact ("__FIRMA__ içerik onayı"). Herkese açık yapmayı **kullanıcı** paylaşım menüsünden yapar (Claude paylaşım ayarını değiştiremez). Slug/URL'yi `__MUSTERI_SLUG__` / `__MUSTERI_URL__` yerlerine ve `ayar/musteri` belgesine `{slug, url, ids: []}` ve `veri/musteri.json` dosyasına yaz.
8. **Ağ izni (kullanıcı yapar):** claude.ai → Ayarlar → Yetenekler → izin verilen siteler: `export-download.canva.com`, `elevenlabsusercontent.com` (Canva ve ElevenLabs indirmeleri için).
9. **Bağlantılar:** Buffer (zorunlu), Canva (kampanya görselleri), Speko (seslendirme; `voices_search` ile Türkçe ses seç, kimliği BOLUMLER.md'ye yaz), ElevenLabs (yapay zekâ görselleri; ücretsiz kota), isteğe bağlı Higgsfield.
10. **Commit + push**, `python3 araclar/raw_kontrol.py OTOMASYON.md` ile raw 200 doğrula.
11. **Zamanlanmış görev:** aşağıdaki "Pencere görevi istemi" ile `create_trigger` (cron örneği `CRON_TZ=Europe/Istanbul 21 2,4,6 * * 6,0`; pencere saatleri panelden okunur). Kullanıcıya hangi onay ayarıyla kurulduğunu söyle.
12. **Kontrol:** paneli aç (`open_artifact`), Ayarlar'da firma adı ve pencereler görünüyor mu; kullanıcıdan logoyu ve ilk kampanya/seri kayıtlarını panelden girmesini iste. İçerik üretimi ancak seriler girildikten sonra başlar.

## 3. Pencere görevi istemi (create_trigger prompt)
```
Görev: @__INSTAGRAM__ (__FIRMA__) Instagram hesabı için içerik çalışma penceresi. Türkçe yaz.
0) Firma Yönetim Paneli veritabanından ayar/sistem belgesini oku (slug __PANEL_SLUG__). pencereler=[{gun,bas,bit,kural}] (Europe/Istanbul). Şu an bir pencerenin içinde değilsen mesaj göndermeden bitir. not = genel kurallar, pencerenin kural alanı = günün kuralları; ikisine de uy.
KULLANICI KURALI: onay almayan hiçbir şey paylaşılmaz. Buffer'a (ve Metricool'a) ASLA gönderi açma, zamanlama, taslak koyma; Buffer'da yalnızca okuma araçları. OpusClip'ten paylaşım yok. Başka firmaların depolarına, panellerine ve kanallarına dokunma.
1) add_repo (owner "__GITHUB_SAHIBI__", repo "__DEPO_ADI__", access "push"), /home/claude/__DEPO_ADI__'ya klonla; git user Claude / noreply@anthropic.com.
2) Sırayla oku ve harfiyen uygula: OGRENILENLER.md → STRATEJI.md → reels/BOLUMLER.md → OTOMASYON.md. Sıra: Buffer kanalını kontrol et (channelId __BUFFER_KANAL_ID__) → yayın durumlarını güncelle (okuyarak) → revizeleri uygula ve her birinden kalıcı kural çıkar → yeni/güncellenen seri isteklerini işle → araclar/plan.py ile 30 gün ilerisine kadar boş slotları üret ("bekliyor") → müşteri sayfasını yenile. Her içerikte commit/push, raw 200, upload_asset, ayna JSON, db_write. Yalnızca doğrulanmış iddialar ve geçerli kampanya cümleleri. Kredi biterse yenilenme tarihine tek deneme kur, aralıklı deneme yapma.
3) RAPOR: her değişiklikten sonra SendUserMessage: "✅ Şu yapıldı: …", varsa "📚 Öğrenilen kural: …", "📅 Paylaşım takvimi" (gg Ay Gün ss:dd · TÜR · başlık · durum), son satır "Yönetim paneli: __PANEL_URL__". Değişiklik yoksa mesaj yok.
```

## 4. Yeni sohbete yapıştırılacak başlangıç mesajı
```
Yeni bir firma için Instagram içerik sistemini kuracağız; eldaş mühendislik sisteminin birebir aynısı, ama içerik boş.
Şablon: https://github.com/eldashakan1-collab/eldasmuhendislik-medya/tree/main/sistem-sablonu
Önce şablondaki KURULUM.md'yi oku (git clone --depth 1 https://github.com/eldashakan1-collab/eldasmuhendislik-medya /tmp/kaynak; kaynak depoya yazma, ona ve eldaş paneline dokunma). Sonra KURULUM.md 1. bölümdeki bilgileri bana tek mesajda sor, cevaplarımla 2. bölümdeki adımları sırayla uygula ve her adımın sonucunu kısa raporla. Kurallar: onay almadan hiçbir şey paylaşma, Buffer'a gönderi açma, uydurma iddia yazma, ücretli üretimden önce maliyeti söyle.
```
