# Claude çalışma sistemi (birebir eldaş mühendislik'teki gibi)

Claude'un ne zaman, ne kadar ve hangi kurallarla çalıştığı **panelin Ayarlar penceresinden** yönetilir.
Bu dosya o bölümün nasıl göründüğünü, veriyi nereye yazdığını, zamanlanmış görevlerin bunu nasıl okuduğunu
ve "çalışma saatlerini güncelle" komutunda Claude'un ne yaptığını anlatır. Kurulumda bunların hepsi aynen kurulur.

## 1. Paneldeki bölüm (Ayarlar → dişli simgesi)
Ayarlar penceresinin içinde, marka renklerinin altında sırayla:

1. **"Sistem çalışma günleri ve saatleri"** — her satır bir pencere:
   - gün seçici (Pazartesi … Pazar), başlangıç saati, bitiş saati, × (satırı sil)
   - satırın altında **"Bu günün kuralları"** metin kutusu (o pencereye özel talimat)
   - **"+ Gün ekle"** düğmesi (aynı güne birden fazla pencere eklenebilir; çakışan saatler kaydedilmez)
   - açıklama: "Claude her çalışmada bu saatleri okur, pencere dışındaysa çalışmaz … Yeni bir gün ya da saat eklerseniz Claude'a "çalışma saatlerini güncelle" yazın, zamanlanmış görevleri buna göre ayarlar." + varsa "Son eşitleme: …"
2. **"Genel kurallar"** metin kutusu — her çalışmanın başında okunur (ör. "bu hafta yeni içerik üretme, yalnızca revizeleri yap").
3. **"Kurallar"** listesi — sistemin öğrendiği kurallar (`kurallar.json` + `ayar/kurallar`), altında **"Yeni kural"** kutusu ve **"Kural ekle"**.
4. **"Hizmet başlangıç tarihi"** (performans raporu için).

Pencere kapanınca (× ya da dışarıya dokununca) kendiliğinden kaydedilir. Kod: `onay-takvimi/index.html`, `ayarAc()`.

## 2. Veri: `ayar/sistem` belgesi
```json
{
  "firma": "…",
  "telefon": "…",
  "pencereler": [
    {"gun": "Pazartesi", "bas": "02:00", "bit": "04:00", "kural": "Eğer 7 günlük içerik üretilmiş ise çalıştırma; üretilmemiş ise 7 güne kadar olan içerikleri tamamla"},
    {"gun": "Cuma",      "bas": "04:00", "bit": "05:00", "kural": ""},
    {"gun": "Cumartesi", "bas": "02:00", "bit": "06:00", "kural": ""},
    {"gun": "Pazar",     "bas": "02:00", "bit": "07:00", "kural": ""}
  ],
  "not": "",              // genel kurallar
  "senkron": "7 Ara 15:50", // Claude'un görevleri son eşitlediği an (panelde gösterilir)
  "renkler": {…}, "logo": "data:…", "maskot": "/_blob/…", "baslangic": "YYYY-MM-DD"
}
```
Varsayılan (belge okunamazsa): **Cuma 04:00–05:00 · Cumartesi 02:00–06:00 · Pazar 02:00–07:00** (Europe/Istanbul).
eldaş'taki güncel değer yukarıdaki dört satıra ek olarak bir de "Pazar 12:00–22:58 · kural: Durman için tek sınır haftalık limitin bitmiş olması olsun…" satırıdır; yeni firmada kullanıcı kendi saatlerini girer.

## 3. Zamanlanmış görevin her çalışmada yaptığı (adım 0)
1. `db_get ayar/sistem` → `pencereler`, `not`.
2. `TZ=Europe/Istanbul date`. Şu an hiçbir pencerenin içinde değilse **hiçbir şey yapmadan, mesaj göndermeden bitir**.
3. İçindeyse: `not` = genel kurallar, o pencerenin `kural` alanı = günün kuralları. İkisini de oku ve uy; **çelişirse günün kuralı geçerli**. Kuralın istediği bir şeyi bilemiyorsan (ör. kalan kullanım hakkı) güvenli tarafta kal: daha az iş yap, raporda bir satırla belirt.
4. Aynı pencerede daha önce başlamış bir oturum işi bitirdiyse (30 gün dolu, bekleyen revize ve seri isteği yok) mesaj göndermeden bitir.
5. Çalışırken DUR: pencere bitti · 30 günlük içerik tamam · kullanım kotası doldu. Her yeni işten önce saati yeniden al; kalan süre **gönderi/Story için 15 dk'dan, Reels için 40 dk'dan azsa** yeni işe başlama. Her içerik bitince hemen kaydet (commit/push + panel), yarım iş kalmasın.
6. Sonra OTOMASYON.md "Pencere içindeki adımlar" (Buffer kontrolü → yayın durumları → revizeler → seri istekleri → 30 gün boş slotlar → müşteri sayfası → rapor).

## 4. Zamanlanmış görevler (eldaş'taki kurulumun aynısı)
Görev yalnızca **uyanma saati** verir; asıl karar 3. bölümdeki pencere kontrolüdür. Kurulumda iki görev açılır (model claude-opus-5-5, bağlantılar: Buffer, Canva, Speko, ElevenLabs, Higgsfield, Claude_Code_Remote ve diğer içerik araçları; bildirim: push açık, e-posta kapalı):

| Görev adı | cron (Europe/Istanbul) | Not |
|---|---|---|
| "eldaş mühendislik içerik penceresi (ayarlardan)" | `CRON_TZ=Europe/Istanbul 21 2,4,6 * * 6,0` | Cumartesi + Pazar 02:21, 04:21, 06:21 (uzun pencerelerde 2 saatte bir yeniden uyanır; kota kesilirse kaldığı yerden devam eder) |
| "eldaş mühendislik içerik penceresi — Cuma" | `CRON_TZ=Europe/Istanbul 21 4 * * 5` | Cuma 04:21 |

Dakika 21: saat başı yoğunluğundan kaçmak için. İkisinin istemi aynıdır (KURULUM.md 3. bölüm).

**"Çalışma saatlerini güncelle" komutu** (kullanıcı sohbette yazınca): `ayar/sistem.pencereler`i oku → her gün için uyanma saatlerini çıkar: her pencerenin başlangıcı + 21 dk, pencere 2 saatten uzunsa bitişe kadar 2 saatte bir → aynı saatleri paylaşan günleri tek görevde birleştir (cron gün alanı: Pazar 0, Pazartesi 1 … Cumartesi 6) → mevcut görevleri `update_trigger` ile değiştir, gerekirse yenisini `create_trigger` ile aç, boşa kalanı `enabled:false` yap → `ayar/sistem.senkron` alanına "gg Ay ss:dd" yaz → kullanıcıya görev listesini raporla.
Örnek: Pazartesi 02:00–04:00 → `21 2 * * 1`; Pazar 12:00–22:58 → `21 12,14,16,18,20,22 * * 0`.

> Not (22 Ara): eldaş'ta Pazartesi 02:00–04:00 ve Pazar 12:00–22:58 pencereleri panelde var ama görevlere eşitlenmedi (senkron 7 Ara). Yeni kurulumda pencereler girildikten sonra mutlaka "çalışma saatlerini güncelle" çalıştırılır.

## 5. Kilit (isteğe bağlı; eldaş'ta yok, Nöbetik'te var)
Uyanma saatleri üst üste binerse: çalışmaya başlarken `ayar/sistem.kilit = {oturum, bitis: pencere bitişi ISO}` yaz; `kilit.bitis` gelecekteyse başka oturum çalışıyordur, mesaj göndermeden bitir. Bitirirken `kilit.bitis`i şimdiye çek.
