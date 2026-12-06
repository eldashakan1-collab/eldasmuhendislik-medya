# Öğrenilenler (revizelerden çıkan kalıcı kurallar)

Kullanıcı kararı (5 Aralık 2026): her revize notu yalnızca o içerik için değil, bundan sonraki BÜTÜN içerikler için bir ders olarak kaydedilir.

Nasıl çalışır:
- Her çalışma penceresinin başında İLK bu dosya okunur. Yeni içerik üretirken ve revize uygularken buradaki her kurala uyulur. Bir kural STRATEJI.md, reels/BOLUMLER.md ya da OTOMASYON.md ile çelişirse **bu dosya geçerlidir** (en yeni kullanıcı kararı).
- Her revize uygulanırken not genelleştirilir: "Bu not başka içeriklerde hangi kuralı gerektirir?" Kural aşağıya eklenir (numara, başlık, tarih, içerik, kullanıcının notu aynen, çıkan kural). Gerekirse diğer dosyadaki çelişen satır da düzeltilir.
- Kural eklenince takvimde henüz yayınlanmamış diğer içerikler bu kurala göre taranır. Çelişen "bekliyor" içerik düzeltilir ve raporda belirtilir; "onaylandi" içerik kendiliğinden değiştirilmez, kullanıcıya raporlanır.
- Kullanıcının sohbetteki doğrudan kararları da buraya kural olarak yazılır.

## Kurallar

### 1. Kampanya örnekleri iddia değildir
- Tarih: 5 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "reklam için kampanya da kullanılacaklar yazacağım bir yer … örnek: 12 taksit 10 yıl işçilik garantisi vs yazmak için sistem oradaki cümledeki kullanabilir"
- Kural: Kampanya, taksit, garanti, indirim gibi bilgiler YALNIZCA onay takvimindeki "Kampanya bilgileri" panelinden (`kampanya` koleksiyonu, `aktif: true`, tarih aralığı yayın gününü kapsıyor) alınır ve kelimesi kelimesine kullanılır. Mesajdaki "12 taksit" ve "10 yıl işçilik garantisi" yalnızca örnektir; panelde yazmıyorsa kullanılmaz.

### 2. Reels serileri kullanıcının panelinden de gelir
- Tarih: 5 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "içerik reels serisi yapılması için alanlar olsun ben buraya yazdığıma göre reels serileri çıkarasın birden fazla alan ekleyebileyim"
- Kural: Her pencerede `reels_seri` koleksiyonu okunur. `durum: "yeni"` ya da `"guncellendi"` olan (ve `aktif: false` olmayan) her kayıt reels/BOLUMLER.md'ye seri olarak işlenir, döngüye eklenir; kayıt `durum: "islendi"` ve `claude_notu` ile güncellenir. Kullanıcı serileri döngüde önceliklidir.

### 3. Yayın aracı Metricool değil Buffer
- Tarih: 6 Aralık 2026 · Kaynak: kullanıcının kararı
- Kullanıcının sözü: "Önce github linkini ver onu kurayım sonra buffer link ver onu kurayım"
- Kural: Eldaş içerikleri onaydan sonra Buffer'a gider (organizasyon `601afc83b22b7749ceb7dedb`, Instagram kanalı @eldasmuhendislikk). Metricool yalnızca Nöbetik içindir; Eldaş için Metricool aracı çağrılmaz. Buffer ücretsiz planında aynı anda 10 zamanlanmış gönderi sınırı olduğundan bu sınıra yaklaşınca kullanıcıya hatırlat.

### 4. Onay almayan hiçbir şey paylaşılmaz
- Tarih: 6 Aralık 2026 · Kaynak: kullanıcının kararı
- Kullanıcının sözü: "onay almayan hiç bir şeyi paylaşmasın"
- Kural: Claude hiçbir koşulda Buffer'a (ya da Metricool'a) gönderi açmaz, zamanlamaz, taslak bile koymaz; test için de göndermez. Yayına giden tek yol, onay takvimindeki "Onayla" düğmesine iki kez dokunulmasıdır. Revize istenen içerik Buffer'da taslağa alınır. Pencerelerde yalnızca okuma (get_post, list_posts, list_channels) yapılır.

### 5. Gönderi serileri de kullanıcının panelinden gelir
- Tarih: 6 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "reels serilerinde olduğu gibi gönderi için de olsun, ne tür paylaşım yapacağını bilmesi için"
- Kural: Her pencerede `gonderi_seri` koleksiyonu okunur; yeni/güncellenen kayıtlar STRATEJI.md "Gönderi serileri" bölümüne işlenir, `tur` alanına göre Salı/Perşembe/Cuma slotlarına dağıtılır ve kayıt `islendi` + `claude_notu` ile güncellenir. Kullanıcı serileri Claude'un serilerinden önce gelir.

### 6. Reels haftada 2
- Tarih: 6 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "Reels sayısını haftada 2 ye çıkar"
- Kural: Her hafta iki Reels üretilir: **Çarşamba 19:00** (belge `YYYY-MM-DD-1900`) ve **Cumartesi 10:00** (`YYYY-MM-DD-1000`). Gün ve saat kullanıcı söylemediği için Claude'un seçimidir (Reels'ler 3–4 gün arayla, iki farklı saat); kullanıcı değiştirirse bu madde güncellenir. İkisi de seslendirmeli, ~30 sn, düz vektör animasyon. Aynı haftanın iki Reels'i farklı seriden ve farklı Reels görsel dilinden olur; art arda iki bölüm aynı seriden gelmez. Haftalık Buffer gönderisi 6'ya çıktı (Story'nin iki karesi ayrı sayılır): ücretsiz plandaki 10 zamanlanmış gönderi sınırı yaklaşık 1,5 haftalık onaya denk gelir; sınıra yaklaşınca kullanıcıya hatırlat.
- Güncelleme (6 Aralık 2026 akşamı): haftalık Reels sayısı artık Reels serilerinin sıklıklarından çıkar (kural 7). Ayar: Hikaye format haftada 1 + Duvarın Arkası 2 haftada 1 + Teknik 2 haftada 1 = haftada 2 (Cumartesi 10:00, Çarşamba 19:00).

### 7. Her serinin haftalık sayısı panelden seçilir
- Tarih: 6 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "Her reels ve post için haftada kaç tane paylaşacağını da seçebileyim seri kısmından"
- Kural: Haftalık plan sabit ritimden değil, takvimin seri panellerindeki açık serilerin `haftalik` değerlerinden çıkar (0.5 = 2 haftada 1, 1–7). Gün ve saatler OTOMASYON.md "Haftalık plan" slot tablosundan. Claude sıklığı ve aktifliği asla kendisi değiştirmez. Sıklık düşerse plan dışı kalan, yarından sonraki `bekliyor` içerikler takvimden çıkarılır ve raporlanır; onaylı ya da yayınlanmış içeriğe dokunulmaz. Toplam Buffer gönderisi 10 sınırına yaklaşınca kullanıcıya hatırlatılır.

### 8. Kampanya bilgileriyle ayrı bir seri: yalnızca kampanya içeriği
- Tarih: 6 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "Reklam kısmındaki bilgiler ile bir seri de o gelsin sadece kampanya içerikli olsun"
- Kural: Kampanya sekmesindeki geçerli cümleler YALNIZCA "Kampanya" serisinde, kelimesi kelimesine kullanılır (STRATEJI.md "Kampanya serisi"); diğer seriler öğretici kalır. Seri iki panelde de kart olarak durur (gönderi: haftada 1 tek görsel, açık; Reels: kapalı). Geçerli kampanya yoksa seri o hafta üretilmez. Yazım hatası şüphesi olan madde ("%10 A varan indirim") kullanıcı yanıtlayana kadar kullanılmaz.

### 9. Higgsfield'den destek alınır (hak varsa)
- Tarih: 6 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "Her içerik üretilen higgsfield.ai de hakkım varsa ordan destek olarak yap"
- Kural: Her içerikte higgsfield.ai bağlıysa ve kredi varsa sahne/arka plan görseli, mekân/ürün görüntüsü ya da Reels video plakası için kullanılır (STRATEJI.md "Higgsfield desteği"). Yazı, logo, rakam ve kampanya cümlesi HTML katmanında eklenir. Yapay zekâ görseli kullanılan içerikte takvim belgesine `yapayZeka: true` yazılır (Instagram'da etiketlenir); görüntü gerçek Eldaş projesi gibi sunulmaz. 6 Aralık'ta bağlantı oturum istedi; kullanıcı giriş yapana kadar Higgsfield'siz üretilir.

### 10. Reels, kullanıcının gönderdiği fotoğraftaki tarzda olur
- Tarih: 6 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "reelsler fotoğrafta attığım tarzda olsun"
- Kural: Reels'in görsel tarzı kullanıcının referansından alınır (reels/BOLUMLER.md "Reels tarzı" ve "Sabitler"): krem kâğıt zemin, üstte küçük marka hapı, lacivert başlık bandı (1. satır beyaz, 2. satır amber), çizgisiz düz vektör çizim çerçeveli kartta, altta renkli hap yazı. Yalnızca görsel değişir; içerik, seslendirme ve süre aynı kalır. Referansın sahibi olan hesabın adı, logosu ve metinleri kullanılmaz.
- Uygulama (6 Aralık 2026, gece): fotoğraf geldi; DA-1 bu tarzda yenilendi (`reels/duvarin-arkasi-bolum-1-r2.mp4`), içerik ve ses aynı kaldı.

### 11. Reels başlığı bize özgü olur
- Tarih: 6 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "Reelste başlık kısmını değiştir kendimize özgü olsun"
- Kural: Reels başlığında referanstaki lacivert bant/amber satır ve üstteki marka hapı kullanılmaz. Bizim başlığımız: siyah dosya sekmeli kart, sekmede mono yazıyla seri adı ve bölüm, Outfit 900 cümle düzeninde iki satır (2. satır sıcaktan soğuğa renk geçişli), kartın içinde "eldaş mühendislik" imzası (reels/BOLUMLER.md "Sabitler"). Referanstan yalnızca krem zemin, çerçeveli çizim kartı ve alt hap kalır.
- Güncelleme (7 Aralık 2026) · Kullanıcının sözü: "Yolculuğu kısmındaki renkleri kullanma tek renk kullan kurumsal olsun görüntü" → başlığın 2. satırı tek renk turuncu #EE7B30; renk geçişi (gradyan) yazılarda kullanılmaz.

### 12. Reklam gönderileri Canva'da, gönderilen reklam örnekleri tarzında
- Tarih: 6 Aralık 2026 · Kaynak: kullanıcının mesajları
- Kullanıcının sözü: "reklam için sana ekran görüntüsü atıyorum tarz olarak ve renk vs olarak bu tarz olsun reklam postları da" · "Reklamlar için canva kullansın ordan kombi resmi yazı yazma vs daha kolay afiş broşür reklam kısmı için kullanılabilir"
- Kural: Kampanya (reklam) gönderileri, afiş ve broşürler Canva'da yapılır: mavi-beyaz, büyük sıkışık başlık, el yazısı vurgu, onay ikonlu liste, kırmızı "KAMPANYA" rozeti, markasız ürün görseli, altta marka şeridi. Metin yalnızca kampanya maddeleri (aynen) ve marka; fiyat, telefon, adres, başka marka yok. Canva'nın yapay zekâ görseli kullanıldıysa `yapayZeka: true`. Canva PNG'si bu ortamdan indirilemiyor; kullanıcı PNG'yi gönderene ya da ağ izni verilene kadar takvimde aynı içerikli HTML sürüm durur.

### 13. Her gönderide altta marka şeridi
- Tarih: 6 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "paylaşılan postlarda alt kısımda reklam dahil bir şerit üstünde eldaş mühendislik ve logosu olsun"
- Kural: Her gönderi ve karusel karesinin (reklam dahil) en altında beyaz marka şeridi: logo işareti + "eldaş mühendislik" + eldasmuhendislik.com.tr (STRATEJI.md "Marka şeridi"). Story ve Reels'te yok.
- Güncelleme (7 Aralık 2026) · Kullanıcının sözü: "Web adresinin altına şu telefon numarası ekli olsun her zaman 05076701407" → şeritte web adresinin altında HER ZAMAN **0507 670 14 07** yazar (Canva reklamları dahil). Adres eklenmez.
