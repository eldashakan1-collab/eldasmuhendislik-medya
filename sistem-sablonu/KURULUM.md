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
| Çalışma pencereleri | Her pencere için gün, başlangıç, bitiş ve (varsa) o günün kuralı; ayrıca genel kurallar. Bilmiyorsa varsayılan: Cuma 04:00–05:00, Cumartesi 02:00–06:00, Pazar 02:00–07:00 (CALISMA-SISTEMI.md) |
| Buffer | Instagram hesabı Buffer'a bağlanmış olmalı → `__BUFFER_ORG_ID__`, `__BUFFER_KANAL_ID__` (Claude get_account / list_channels ile okur) |

## 2. Kurulum adımları (yeni sohbette Claude yapar)
1. **Depo:** `add_repo` (owner `__GITHUB_SAHIBI__`, repo `__DEPO_ADI__`, access "push") → `/home/claude/__DEPO_ADI__`'ya klonla; git user.name "Claude", user.email "noreply@anthropic.com".
   Şablonu al: `git clone --depth 1 https://github.com/eldashakan1-collab/eldasmuhendislik-medya /tmp/kaynak` ve `cp -r /tmp/kaynak/sistem-sablonu/. /home/claude/__DEPO_ADI__/`. Kaynak depoya başka hiçbir şekilde dokunma.
2. **Yer tutucular:** `grep -rl "__[A-Z_]*__" .` ile bulunan her dosyada değerleri yaz (araclar/*.py, sablon/temel.css, onay-takvimi/index.html, musteri-onay/sablon.html, OTOMASYON.md, STRATEJI.md, reels/BOLUMLER.md, onay-takvimi/kurallar.json, fontlar/fontlar.css). Panel ve müşteri sayfası adresleri 5–6. adımdan sonra yazılır.
3. **Marka:** logoyu `marka/` altına koy: `isaret-beyaz.svg`, `isaret-siyah.svg`, `logo-beyaz.svg`, `logo-siyah.svg` (+ `*-r2.png` sürümleri). Renkleri `sablon/temel.css` değişkenlerine ve `STRATEJI.md`'ye işle; `reels/zemin-acik.png` gerekirse renge göre yeniden üretilir.
4. **Buffer:** `get_account` → organizationId; `list_channels` → Instagram channelId. `onay-takvimi/index.html` içindeki `const CHANNEL="__BUFFER_KANAL_ID__"` satırına yaz. Claude Buffer'a **hiç gönderi açmaz**; gönderiyi panel, kullanıcı onaylayınca açar.
5. **Yönetim paneli (artifact):** önce `list_types`; sonra `publish_files` ile yeni artifact: title "Firma Yönetim Paneli", icon "calendar", files `index.html` (onay-takvimi/index.html) ve `kurallar.json`, capabilities `{"db":{}, "assets":{}, "downloads":{}, "user":{}}`. Ardından `declare_capabilities` ile Buffer MCP araçlarını ekle: `mcp: {servers: [{server: "Buffer", tools: ["create_post","edit_post","delete_post","get_post","list_posts"]}]}` (db, assets, downloads, user da aynı bildirimde kalır). Slug ve URL'yi `__PANEL_SLUG__` / `__PANEL_URL__` yerlerine yaz.
6. **Veritabanı başlangıcı:** `db_write` ile
   - `ayar/sistem`: `{firma, telefon, pencereler:[{gun,bas,bit,kural}], not:"", senkron:"", renkler:{primary:[…],secondary:[…],accent:[…],neutral:[…],background:[…]}, baslangic:"", maskot:""}` (logo panelden yüklenir; alanlar CALISMA-SISTEMI.md 2. bölüm)
   - `ayar/kurallar`: `{liste: kurallar.json'daki maddeler}`
   - `icerik`, `reels_seri`, `gonderi_seri`, `story_seri`, `kampanya` koleksiyonları boş başlar (kullanıcı panelden doldurur).
7. **Müşteri onay sayfası:** `python3 araclar/musteri_sayfasi.py --onaysiz ""` → çıkan dosyalarla yeni artifact ("__FIRMA__ içerik onayı"). Herkese açık yapmayı **kullanıcı** paylaşım menüsünden yapar (Claude paylaşım ayarını değiştiremez). Slug/URL'yi `__MUSTERI_SLUG__` / `__MUSTERI_URL__` yerlerine ve `ayar/musteri` belgesine `{slug, url, ids: []}` ve `veri/musteri.json` dosyasına yaz.
8. **Ağ izni (kullanıcı yapar):** claude.ai → Ayarlar → Yetenekler → izin verilen siteler: `export-download.canva.com`, `elevenlabsusercontent.com` (Canva ve ElevenLabs indirmeleri için).
9. **Bağlantılar:** Buffer (zorunlu), Canva (kampanya görselleri), Speko (seslendirme; `voices_search` ile Türkçe ses seç, kimliği BOLUMLER.md'ye yaz), ElevenLabs (yapay zekâ görselleri; ücretsiz kota), isteğe bağlı Higgsfield.
10. **Commit + push**, `python3 araclar/raw_kontrol.py OTOMASYON.md` ile raw 200 doğrula.
11. **Claude çalışma sistemi:** `CALISMA-SISTEMI.md`'yi oku ve aynen kur: kullanıcının verdiği pencereleri (gün, başlangıç, bitiş, o günün kuralı) ve genel kuralları `ayar/sistem.pencereler` / `ayar/sistem.not` alanlarına yaz; 3. bölümdeki istemle **iki** zamanlanmış görev aç ("__FIRMA__ içerik penceresi (ayarlardan)" `CRON_TZ=Europe/Istanbul 21 2,4,6 * * 6,0` ve "__FIRMA__ içerik penceresi — Cuma" `CRON_TZ=Europe/Istanbul 21 4 * * 5`; model claude-opus-5-5; push bildirimi açık); ardından "çalışma saatlerini güncelle" adımını uygula (CALISMA-SISTEMI.md 4. bölüm) ki paneldeki her pencere bir uyanma saatiyle karşılansın; `senkron` alanını yaz. Kullanıcıya görevlerin hangi onay ayarıyla kurulduğunu söyle.
12. **Kontrol:** paneli aç (`open_artifact`), Ayarlar'da firma adı ve pencereler görünüyor mu; kullanıcıdan logoyu ve ilk kampanya/seri kayıtlarını panelden girmesini iste. İçerik üretimi ancak seriler girildikten sonra başlar.

## 3. Pencere görevi istemi (create_trigger prompt; iki görevde de aynı)
```
Görev: @__INSTAGRAM__ (__FIRMA__) Instagram hesabı için içerik çalışma penceresi. Türkçe yaz.

0) ÇALIŞMA ZAMANI VE KURALLAR (kullanıcı ayarı): Firma Yönetim Paneli'nin veritabanından `ayar/sistem` belgesini oku (db_get, slug __PANEL_SLUG__). `pencereler` = [{gun: "Pazartesi"…"Pazar", bas: "HH:MM", bit: "HH:MM", kural: "o günün kuralları"}] (Europe/Istanbul). `TZ=Europe/Istanbul date` ile saati al; şu an bu pencerelerden birinin içinde değilsen hiçbir şey yapma ve mesaj göndermeden bitir (belge okunamazsa yedek pencereler: Cuma 04:00–05:00, Cumartesi 02:00–06:00, Pazar 02:00–07:00). `not` alanı = kullanıcının GENEL KURALLARI; içinde bulunduğun pencerenin `kural` alanı = O GÜNÜN KURALLARI. İşe başlamadan ikisini de oku ve uy (günün kuralı genel kuralla çelişirse günün kuralı geçerli). Kuralın istediği bir şeyi bilemiyorsan (ör. kalan kullanım hakkı) güvenli tarafta kal: daha az iş yap ve raporda bir satırla belirt. Aynı pencerede daha önce başlamış bir oturum işi bitirdiyse (30 gün dolu, bekleyen revize ve seri isteği yok) mesaj göndermeden bitir.

İçerikler önce "Firma Yönetim Paneli"ne (__PANEL_URL__, artifact slug __PANEL_SLUG__) konur; kullanıcı orada "Onayla"ya iki kez dokununca sayfa içeriği Buffer'a kendisi gönderir. KULLANICI KURALI: onay almayan hiçbir şey paylaşılmaz. Sen Buffer'a (ve Metricool'a) ASLA gönderi açma, zamanlama, taslak koyma ya da test gönderisi yapma; Buffer'da yalnızca okuma araçlarını kullan (list_channels, get_channel, get_post, list_posts). OpusClip'ten asla paylaşım ya da zamanlama yapma. Başka firmaların depolarına, panellerine ve yayın kanallarına dokunma.

Adımlar:
1) Depo: add_repo'yu doğrudan çağır (owner "__GITHUB_SAHIBI__", repo "__DEPO_ADI__", access "push"; önceden list_repos ya da curl ile kontrol etme) ve `git clone` ile /home/claude/__DEPO_ADI__'ya kopyala; git user.name "Claude", user.email "noreply@anthropic.com". add_repo depo bulunamadı ya da erişim yok derse, veya depoda OTOMASYON.md yoksa içerik ÜRETME: kullanıcıya tek kısa mesajla durumu ve ne yapması gerektiğini yaz (github.com/settings/installations → Claude → Configure'dan bu depoya erişim) ve dur. Aynı gün bu hatırlatmayı daha önce gönderdiysen tekrar gönderme.
2) ÖNCE OGRENILENLER.md'yi oku: kullanıcının revizelerinden ve kararlarından çıkan kalıcı kurallar; her içerikte uy, diğer dosyalarla çelişirse bu dosya geçerli. Sonra STRATEJI.md, reels/BOLUMLER.md, CALISMA-SISTEMI.md ve OTOMASYON.md'yi oku ve OTOMASYON.md'deki "Pencere içindeki adımlar"ı, "Akıllı dağıtım"ı (araclar/plan.py) ve "MÜŞTERİ SAYFASI" adımını harfiyen uygula. Sıra: Buffer kanalını kontrol et (channelId __BUFFER_KANAL_ID__) → yayın durumlarını güncelle (yalnızca okuyarak) → revizeleri uygula (her revizede notu genelleştirip OGRENILENLER.md'ye kalıcı kural olarak ekle) → yeni ve güncellenen seri isteklerini işle (reels_seri, gonderi_seri, story_seri) → bugünden 30 gün ilerisine kadar plana göre boş slotları üretip "bekliyor" olarak ekle → müşteri sayfasını yenile. Pencere biterse, 30 günlük içerik tamamlanırsa ya da kota dolarsa dur. Her yeni işten önce saati al; kalan süre gönderi/Story için 15 dk'dan, Reels için 40 dk'dan azsa yeni işe başlama. Her içerik bitince hemen commit/push et, raw URL'lerin 200 döndüğünü doğrula ve panele yaz. Yalnızca STRATEJI.md'deki doğrulanmış iddiaları ve panelin Kampanya bilgileri bölümündeki geçerli cümleleri kullan; en fazla 5 hashtag, kanca cümle, yorum sorusu, dönüşümlü görsel dil ve metafor; "Bölüm N" yazma. Kredi/kota biterse aralıklı deneme yapma; yenilenme tarihini oku, tek deneme kur.
3) Panel için bu oturumdaki Artifact araçlarını kullan (dosya: upload_asset, publish_files; veritabanı: db_list, db_query, db_get, db_write; sayfa: get_artifact). Yoksa ya da hata verirse OTOMASYON.md'deki yedek yolu izle.
4) RAPOR (kullanıcı kararı): HER değişiklikten (yeni içerik, uygulanan revize, işlenen seri isteği) hemen sonra SendUserMessage ile rapor gönder: "✅ Şu yapıldı: …", revizeyse "📚 Öğrenilen kural: …", ardından "📅 Paylaşım takvimi" başlığıyla bugünden itibaren paneldeki tüm içerikler (gg Ay Gün ss:dd · TÜR · başlık · durum) ve son satır "Yönetim paneli: __PANEL_URL__". Yayın bildirimi gönderme. Hiçbir değişiklik olmadıysa mesaj gönderme. Hata olursa kısa Türkçe mesajla ne olduğunu ve kullanıcının ne yapması gerektiğini bildir.
```

## 4. Yeni sohbete yapıştırılacak başlangıç mesajı
```
Yeni bir firma için Instagram içerik sistemini kuracağız; eldaş mühendislik sisteminin birebir aynısı, ama içerik boş.
Şablon: https://github.com/eldashakan1-collab/eldasmuhendislik-medya/tree/main/sistem-sablonu
Önce şablondaki KURULUM.md'yi oku (git clone --depth 1 https://github.com/eldashakan1-collab/eldasmuhendislik-medya /tmp/kaynak; kaynak depoya yazma, ona ve eldaş paneline dokunma). Sonra KURULUM.md 1. bölümdeki bilgileri bana tek mesajda sor, cevaplarımla 2. bölümdeki adımları sırayla uygula ve her adımın sonucunu kısa raporla. Kurallar: onay almadan hiçbir şey paylaşma, Buffer'a gönderi açma, uydurma iddia yazma, ücretli üretimden önce maliyeti söyle.
```
