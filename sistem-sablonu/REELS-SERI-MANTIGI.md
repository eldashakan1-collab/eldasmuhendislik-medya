# Reels serisi mantığı: aktarma metni

Bu metni olduğu gibi diğer sohbete yapıştırın ya da dosya olarak ekleyin.

---

## 0. Claude'a görev

Bu hesabın mevcut onay takvimine aşağıdaki Reels serisi mantığını kur.

1. Önce mevcut takvimi, veritabanını, kurallarını ve zamanlanmış görevlerini oku. Var olan içerikleri, onayları ve kayıtlı kuralları silme.
2. Aynı işi yapan bir alan ya da koleksiyon zaten varsa yenisini açma, var olana uyarla. Koleksiyon ve alan adları farklıysa eşleştirmeyi bana yaz.
3. Bu hesabın markası, renkleri, karakterleri, doğrulanmış iddiaları ve yayın aracı neyse onu kullan. Bu metindeki "eldaş mühendislik" bilgileri yalnızca örnektir: firma adını, telefonunu, logosunu, maskotunu, kampanyalarını ve konularını bu hesaba taşıma.
4. Bu hesabın bir kuralı bu metinle çelişirse değiştirmeden önce bana sor.
5. Bitince neyi kurduğunu, neyi uyarladığını ve neyi kuramadığını kısa yaz.

Değişmez güvenlik kuralı: onaylamadığım hiçbir içerik paylaşılmaz. Bu hesapta daha önce benim verdiğim farklı bir onay kuralı varsa o geçerlidir.

---

## 1. Temel fikir

- İçerik tek tek düşünülmez; **serilerden** üretilir. Her Reels bir seriye aittir.
- Serileri kullanıcı panelden ekler. Claude çalışma saatinde okur, plana çevirir, videoyu hazırlar, takvime "bekliyor" olarak koyar.
- Kullanıcı onaylar ya da revize ister. Revizelerden kalıcı kural çıkar.
- Sıklığı ve serinin açık/kapalı olmasını yalnızca kullanıcı değiştirir. Claude asla değiştirmez.

Akış:

`Seri eklenir → Claude işler → plan tarihi verir → senaryo → video → takvim (bekliyor) → onay ya da revize → yayın → performans ve beğeni → sonraki içerik`

---

## 2. Veri yapısı

### `reels_seri` koleksiyonu (her seri bir belge)

| Alan | Değer | Kim yazar |
| --- | --- | --- |
| `baslik` | Seri adı | Kullanıcı |
| `aciklama` | "Ne anlatsın, nasıl olsun?" | Kullanıcı |
| `haftalik` | Sıklık kodu (bölüm 4) | Yalnızca kullanıcı |
| `aktif` | true / false | Yalnızca kullanıcı |
| `kampanya` | true ise kampanya serisi | Kullanıcı |
| `durum` | `yeni` · `guncellendi` · `islendi` | Panel ve Claude |
| `kaynak` | `kullanici` · `claude` · `kampanya` | Panel |
| `claude_notu` | Seri planı: biçim, fikirler, ilk tarih | Claude; kullanıcı düzeltebilir |
| `olusturma`, `guncelleme` | ISO tarih | Panel |

### `icerik` koleksiyonu (her paylaşım bir belge)

- Belge kimliği: `YYYY-MM-DD-HHMM`
- `tarih`, `saat`, `tur: "REEL"`, `baslik`, `aciklama`
- `seri`: serinin kimliği. **Her içerikte dolu olmalı**; sayaçlar ve aralık hesabı buna bağlı.
- `durum`: `bekliyor` · `revize` · `onaylandi` · `yayinlandi`
- `not`: revize notu ya da Claude'un notu
- `medya`: `[{tip:"video", id, raw, alt, kapakMs}]`. `raw`, yayın aracının indireceği herkese açık adres; `kapakMs: 1000`, kapağın 1. saniyedeki kare olduğunu söyler.
- `begeni`: `{puan: 0–10, t}`
- `gecmis`: `[{t, olay, not}]`
- `yapayZeka`: yapay zekâ görseli kullanıldıysa true

### Seri kaydının yaşam döngüsü

1. Kullanıcı ekler → `yeni`
2. Kullanıcı adı, açıklamayı ya da Kampanya kutucuğunu değiştirir → `guncellendi`
3. Claude işler → `islendi` ve `claude_notu` dolar
4. Kullanıcı pasif yapar → yeni bölüm üretilmez, kayıt durur

---

## 3. Panelde Reels serileri bölümü

**Üstte plan özeti:** haftalık ortalama gönderi, Reels, Gönderi, Story. Sıklık değişince kayıt beklenmeden yeniden hesaplanır.

**Seri ekleme formu:** Seri adı · "Ne anlatsın, nasıl olsun?" · tek satırda Bul, sıklık, Ekle, Kampanya kutucuğu.

**Bul / Yenile düğmesi:** paneldeki Claude mevcut serilere benzemeyen bir seri önerir. Öneri kaydedilmez, kutuyu doldurur; kullanıcı düzenleyip Ekle'ye basar. İlk öneriden sonra düğme "Yenile" olur ve öncekilerden farklı bir fikir verir. Öneri şu satırlarla gelir:

- Kategori
- Yaratıcı konsept
- Video senaryosu
- İlk 3 saniye
- Kullanılacak metin
- Açıklama ve etkileşim çağrısı
- 4–6 bölüm fikri

**Her seri kartında:**

- Ad, durum etiketi ("Claude'u bekliyor", "Güncellendi, Claude'u bekliyor", "Pasif"; işlenmiş seride etiketin yerinde ortalama beğeni: "Beğeni: 3,0/10 (1)") ve ✎ düzenle ikonu
- Sayaçlar: **Bugüne kadar paylaşılan · Sırada · Onay bekleyen**
- "Son: … · Sıradaki: ~… · aralık N gün (en az M gün)"
- Açıklama ve Claude'un notu iki satır görünür, dokununca açılır
- Düzenle'de seri adı, açıklama ve Claude'un yazdığı seri planı değiştirilebilir
- Sıklık · Pasif yap · Sil

Sayaçlar elle tutulmaz, `icerik` kayıtlarından hesaplanır:

- Paylaşılan = `yayinlandi`
- Sırada = `onaylandi`
- Onay bekleyen = `bekliyor` + `revize`

**Her içerik kartında:** video önizleme (9:16, kapak karesiyle), tarih, başlık, seri adı, açıklama, Onayla, Revize iste ve 0–10 beğeni çubuğu. Revize gönderince sayfa başa dönmez, olduğu yerde kalır.

---

## 4. Sıklık ve akıllı dağıtım

| Seçenek | `haftalik` | Aralık | Aynı seride en az |
| --- | --- | --- | --- |
| 1,5 ayda 1 | 0.15 | 45 gün | 35 gün |
| Ayda 1 | 0.25 | 30 gün | 20 gün |
| 3 haftada 1 | 0.33 | 21 gün | 15 gün |
| 2 haftada 1 | 0.5 | 14 gün | 10 gün |
| Haftada 1 | 1 | 7 gün | 5 gün |
| Haftada 2 | 2 | 3,5 gün | 2 gün |
| Haftada 3 | 3 | 2,3 gün | 1 gün |
| Özel günler | -1 | plana girmez | – |

**Dağıtım kuralları**

1. Serinin sıradaki tarihi = son içeriği + aralık.
2. Hiç içeriği olmayan yeni seri, benzer sıklıktaki serilerin tarihlerinden **en uzak** güne yerleşir. En erken bugün + 3 gün.
3. Hedef gün, aşağıdaki tablodaki en yakın uygun güne oturur.
4. Aynı gün iki Reels olmaz; dolu gün en yakın boş güne kayar.
5. "En az" gün sınırı hiçbir zaman aşılmaz: aynı seri art arda paylaşılmaz.
6. Aynı haftanın Reels'leri mümkünse farklı serilerden gelir.
7. Plan 30 gün ileriye yapılır. Yeni seri eklenince ya da sıklık değişince yeniden hesaplanır.
8. Sıklık düşerse ya da seri kapanırsa plan dışı kalan, yarından sonraki `bekliyor` içerikler takvimden çıkarılır ve rapora yazılır. Onaylı ve yayınlanmış içeriğe dokunulmaz.
9. Özel gün serileri bayram, yılbaşı gibi günlerde üretilir; tarih web'den doğrulanır.

**Reels gün ve saat sırası (Türkiye saati)**

Cumartesi 10:00 → Çarşamba 19:00 → Pazartesi 19:00 → Cuma 19:00 → Pazar 11:00 → Salı 19:00 → Perşembe 12:00

Bu hesabın kendi saat ayarı varsa o kullanılır. Hesabın sonuçları başka bir saati öne çıkarırsa öneri rapora yazılır, kendiliğinden değiştirilmez.

---

## 5. Yeni seri nasıl işlenir?

Durumu `yeni` ya da `guncellendi` olan her aktif seri için:

1. Kullanıcının açıklaması **aynen** seri rehberine yazılır.
2. Biçime karar verilir: görsel dil, karakter, açılış, kapanış. Diğer serilerden farklı olmalı.
3. 4–6 bölüm fikri çıkarılır. Mevcut serilerle çakışan fikir yalnızca birinde kalır.
4. Plan tarih verir.
5. `claude_notu`: biçim, fikirler, ilk tarih, sıklık. `durum: "islendi"`.
6. Kullanılan fikrin üstü çizilir, yayınlanan bölümler tablosuna tarih, konu ve kapanış sorusu yazılır. Aynı konu tekrar edilmez.

### Çalışan seri örnekleri (yalnızca biçim örneği)

| Seri | Mantığı |
| --- | --- |
| Duvarın Arkası | Görünmeyen sistemi bir karakterin gözünden yolculuk gibi anlatır |
| Hikâye | "İki daire, iki yol": aynı ihtiyaç, birinde sık yapılan hata, ötekinde doğrusu. Kişiler kurgusal; rakip kötülenmez |
| Teknik | Tek cihazın içine yakın plan: "nasıl çalışır, farkı ne" |
| Montaj | Sabit kamera, boş ve eski halden bitmiş hale aşama aşama |
| Reklam Arası | Televizyon reklamı ya da son dakika haberi parodisi; kampanya serisi |

---

## 6. Bir Reels'in kurgusu

**Dopamin döngüsü**

- **0–1 sn:** görsel ve başlıkla merak açan kanca
- **Her 2–3 sn:** yeni sahne, ölçek, renk ya da ses değişimi
- **Ortada:** ikinci kanca ("ama asıl fark şimdi")
- **Sonda:** tatmin edici bitiş, ardından kapanış sorusu ya da çağrı
- Son kare açılışa bağlanır ki tekrar izlensin
- Boş kare, bekleten geçiş ve uzun durağan çekim yok

**Başlık (en önemli kısım)**

- Ekranda **tek** başlık olur, üst bantta iki satır
- Dikkat çeker, merak uyandırır ve **cevabı söylemez**
- **3 saniye** ekranda kalır, sonra kaybolur; yerine küçük marka işareti gelir
- Alta ikinci bir merak başlığı konmaz
- Yalnızca videoda gerçekten gösterilen bilgiye dayanır

| Zayıf | Güçlü |
| --- | --- |
| Suçlu kombi değil! (cevabı söylüyor) | Kombi aynı, ama bu oda hep soğuk! |
| Genleşme tankı nedir? | Kombinin içinde gizli bir balon var! |
| Tadilatta tesisat sırası | Boya bitti, şimdi duvar kırılıyor! |

**Kapak:** 1. saniyedeki kare. Başlık bu karede tam görünür ve profil ızgarasının 3:4 kesitine sığar.

**Kapanış:** son saniyelerde aynı üst bantta izleyiciye soru ("Sizin evde hangi oda hep soğuk?"), altta "Yorumlara yazın". Kampanya Reels'inde soru yerine tek çağrı.

**"Bölüm N" yazılmaz:** başlıkta, açıklamada ve videoda "Bölüm 1", "serinin ilk bölümü" gibi ifade olmaz. Her video tek başına anlaşılır. Ekranda yalnızca seri adı durabilir.

---

## 7. Görsel ve teknik ölçüler

- 1080×1920, 30 kare/sn. Sahne **tam ekranı** kaplar; kart ya da çerçeve yok.
- Yazılar y 256–1572 arasında kalır; alttaki ve sağdaki Instagram düğmeleri kapatmaz.
- Altta sahnenin ana fikrini söyleyen kısa hap yazı bulunur.
- Çizim: 3D (three.js, tarayıcıda kare kare; kredi harcamaz). Karakterlerin görünüşü bütün bölümlerde aynı kalır.
- Marka renkleri panelin ayarlarından okunur.
- Maskot varsa ilk 3 saniyede ve kapanışta görünür. Yatay çevrilmez, yazıyı kapatmaz. **Reklam Reels'inde maskot kullanılmaz.**
- Sahnede uydurma rakam, derece, yüzde ve başka markanın logosu olmaz.

**Süre ve hız**

| | Bilgi Reels'i | Reklam Reels'i |
| --- | --- | --- |
| Konuşma hızı | 1,1 kat (ses tonu bozulmadan) | Doğal |
| Cümle arası | 0,2 sn | 0,22 sn |
| Kapanış payı | 0,8 sn | 2,5 sn |
| Toplam | 22–26 sn | 18–19 sn |

30 saniye hiçbir zaman geçilmez.

**Ses**

- 7–8 kısa cümle; her cümle ayrı ses dosyası. Bütün seride aynı ses.
- Sıra: önce ElevenLabs, olmazsa Speko, o da olmazsa yalnızca efekt sesi. Bir videoda tek sağlayıcı.
- Her cümle yazıya çevrilip senaryoyla karşılaştırılır; yanlışsa yalnızca o cümle yenilenir.
- Tek harfli adlar yanlış okunduğu için "A dairesi" yerine "üst kat" yazılır.
- Konuşma sırasında efektler kısılır. Hedef ses seviyesi yaklaşık -17 LUFS.

---

## 8. Metin ve iddia kuralları

- Uydurma rakam, yüzde, fiyat, garanti, müşteri adı ya da yorum yok. Yalnızca bu hesabın doğrulanmış iddiaları kullanılır.
- "En iyi" gibi üstünlük iddiası ve rakip kötüleme yok.
- Güvenlik konularında "kendiniz müdahale etmeyin, yetkiliye başvurun" çizgisi korunur.
- Açıklama: ilk satır kanca · 2–4 kısa cümle bilgi · soru · tek çağrı · en fazla 5 hashtag.
- Yapay zekâ görseli kullanıldıysa uyarı videoda değil **açıklamada** durur ve gönderi yapay zekâ etiketiyle yayınlanır.

**Kampanya serisi (`kampanya: true`)**

- Yalnızca o tarihte geçerli kampanya kaydı varsa üretilir; yoksa o slot boş kalır.
- Kampanya cümleleri kelimesi kelimesine kullanılır, bölüm başına 1–2 tane yeter.
- Üretimden önce kısa kreatif özet yazılır: amaç, hedef kitle, ana mesaj, fikir, slogan.
- Kampanya cümlesi diğer serilerde kullanılmaz.
- Markalı ürün yalnızca üreticinin gerçek fotoğrafıyla gösterilir.

---

## 9. Çalışma sırası (her çalışma saatinde)

1. Saati ve panel ayarlarını oku; çalışma saati değilse bitir.
2. Kalıcı kuralları, beğeni puanlarını ve seri rehberini oku.
3. Yayınlananların durumunu güncelle.
4. **Önce revizeler:** notu uygula, `bekliyor` yap, notu genel bir kurala çevirip kalıcı listeye ekle.
5. **Sonra seri istekleri:** `yeni` ve `guncellendi` kayıtları işle.
6. **Sonra yeni içerik:** planı çalıştır, 30 gün içindeki boş tarihleri sırayla doldur.
7. Her video bitince: kareleri ve sesi kontrol et → yükle → takvime `bekliyor` olarak yaz.
8. Rapor gönder: ne yapıldı, öğrenilen kural, paylaşım takvimi, panel bağlantısı.

**Video üretim adımları:** senaryo → cümle cümle ses → sahne → hızlı önizleme kareleri → video → ses karışımı → kontrol → yükleme → takvim.

**Kontrol listesi**

- [ ] Süre 30 saniyenin altında
- [ ] İlk karede tek ve okunur başlık var, 3 saniye kalıyor
- [ ] Başlık cevabı söylemiyor
- [ ] Yazılar güvenli alanda, nesneler üst üste binmiyor
- [ ] "Bölüm N" yazmıyor
- [ ] Rakam ve iddia doğrulanmış
- [ ] `seri` alanı dolu, `kapakMs: 1000`

---

## 10. Onay, revize ve öğrenme

- **Onayla:** iki dokunuş. Panel, içeriği yayın aracına tarih, saat ve kapak karesiyle gönderir. Yayın aracı neyse o hesabınki kullanılır.
- **Revize iste:** not zorunlu. İçerik onaylıysa yayın aracındaki kayıt durdurulur. Onaylı video değişirse yeniden onay gerekir.
- **Revizeden kural:** "bu videoda yazı büyük" notu "bütün Reels'lerde yazı şu sınırda kalır" kuralına çevrilir ve bir daha sorulmaz. Son söylenen kural, eskisinin yerine geçer.
- **Beğeni çubuğu:** 8 ve üstü alan tarzlar çoğaltılır, 4 ve altı yeniden düşünülür. En az 3 içerik olmadan genelleme yapılmaz.
- **Performans:** dört haftada bir seriler izlenme, kaydetme, paylaşım ve yorumla karşılaştırılır. Zayıf seri rapor edilir, kendiliğinden kapatılmaz.
- **Kredi biterse:** tekrar tekrar denenmez. Yenilenme tarihi okunur, tek deneme o tarihe kurulur. Ücretli üretimden önce maliyet söylenir. Kalite düşürülmez, sorulur.

---

## 11. Hazır kod

Bu dosyalar herkese açık. Olduğu gibi kopyalama; marka adını, renkleri, karakterleri, kanal kimliğini ve iddiaları bu hesaba göre değiştir. Seri belgelerindeki eski kurallar bu metinle çelişirse **bu metin geçerlidir**.

Kök adres: `https://raw.githubusercontent.com/eldashakan1-collab/eldasmuhendislik-medya/main/`

| Dosya | İşi |
| --- | --- |
| `onay-takvimi/index.html` | Panel. Seri bölümü: `SIKLIK`, `renderSeri`, `seriSayac`, `ozetHesap`, `seriOner`, `begeniCubugu` |
| `araclar/plan.py` | Akıllı dağıtım; tarih, saat ve seri listesini verir |
| `araclar/reel3d.py` | Tam ekran kabuk: başlık bandı, hap, kapanış, maskot |
| `reels/3d/kit.js` | 3D karakterler ve nesneler |
| `reels/3d/hikaye-petek.js` ve `.json` | Tam bir örnek bölüm |
| `reels/3d/reklam-ortak.js` | Reklam Arası sahneleri |
| `araclar/reel_hiz.py` | Hız: bilgi `plan <ad> 1.1 .2 .8`, reklam `plan <ad> 1.0 .22 2.5` |
| `araclar/reel_ses.py`, `araclar/sfx.py` | Ses karışımı ve efektler |
| `araclar/reel3d_video.sh` | Hepsini çalıştırır, mp4 verir |

Panelin sıklık çekirdeği:

```js
const SIKLIK=[[0.15,"1,5 ayda 1"],[0.25,"Ayda 1"],[0.33,"3 haftada 1"],[0.5,"2 haftada 1"],[1,"Haftada 1"],[2,"Haftada 2"],[3,"Haftada 3"],[-1,"Özel günler"]];
const aralikGun=v=>v===0.15?45:v===0.25?30:v===0.33?21:7/v;
const enAzAra=v=>({1:5,0.5:10,0.33:15,0.25:20,0.15:35})[v]||Math.max(1,Math.floor(7/v*0.6));
// Haftalık ortalama: açık serilerin 7/aralikGun(haftalik) toplamı
// Sıradaki tarih: serinin son içerik tarihi + aralikGun(haftalik)
```

---

## 12. Başlamadan önce bana sorulacaklar

Mevcut takvimde yanıtı yoksa tek mesajda sor:

1. Doğrulanmış iddialar neler?
2. Karakter ya da maskot var mı?
3. Hangi serilerle, hangi sıklıkta başlayalım?
4. Seslendirme olacak mı, hangi ses?
5. Yayın aracı ve hesap hangisi?
