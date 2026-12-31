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

### 14. Story serileri ayrı sekmede
- Tarih: 7 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "Story içinde alan yap"
- Kural: Story serileri takvimin "Story serileri" sekmesinde (`story_seri` koleksiyonu) tutulur; her pencerede okunur, yeni ya da güncellenen kayıt STRATEJI.md "Story serileri" bölümüne işlenir ve STORY slotlarına dağıtılır. Gönderi serileri artık yalnızca tek görsel ve karusel içindir ("Hepsi" = tek görsel ya da karusel); eski bir gönderi serisinde `tur: "story"` kalmışsa STORY sayılır. Belirti → Neden (pasif) Story sekmesine taşındı.

### 15. Takvim sayfası sade
- Tarih: 7 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "sil bunu Gönderi, karusel ve Story'ler için seri ya da fikir yazın: … Sil WhatsApp: Sil eldaş mühendislik · Instagram @eldasmuhendislikk. Hazırlanan içerik önce burada bekler; … Arama çubuklarının içindeki örnekleri sil" · "Ekle butonunu biraz küçült" · "tümünü gönder yerine gönder ve onaylıları gönder butonu olsun isimlerini değiştir"
- Kural: Takvimde başlık altı açıklama, seri sekmelerindeki tanıtım paragrafları, "WhatsApp:" etiketi ve giriş kutularındaki "Örn: …" örnekleri yer almaz; sayfaya yeni açıklama metni eklenmez. Ekle düğmeleri küçüktür. WhatsApp çubuğunda iki düğme vardır: **Gönder** (bugünden itibaren bütün içerikler, durumlarıyla) ve **Onaylıları gönder** (onaylanıp yayın sırasına girmiş içerikler).

### 16. Kampanya kutucuğu ve kampanya havuzu
- Tarih: 7 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "Eklenin yanına bir kampanya yazısı ekle yanına da bir kutucuk kutucuğa tıklayınca o kampanya içeriği olsun" · "kampanya dediğimde havuzdan kullanabilir bilgileri hepsini zorunda değil"
- Kural: Reels, Gönderi ve Story seri formlarında ve kartlarında "Kampanya" kutucuğu vardır (`kampanya: true`). İşaretli seri kampanya serisidir: yalnızca geçerli kampanya kaydı varken üretilir. Kampanya sekmesindeki bilgiler bir **havuzdur**: her içerikte konuya uygun madde(ler) seçilir, hepsini kullanmak zorunlu değildir; seçilen madde kelimesi kelimesine kullanılır. Kutucuk sonradan değişirse kayıt "guncellendi" olur ve seri yeniden işlenir.

### 17. Kampanya içeriği: Canva ve reklam ajansı yaklaşımı (yalnızca kampanya içeriğinde)
- Tarih: 7 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "sadece kampanya içeriği hazırlarken yani kampanya kısmı tiklendiğinde şu kurallar geçerli 1 canva kullan 2-) Sen profesyonel bir reklam ajansının kreatif direktörü, pazarlama stratejisti ve senaryo yazarısın. Ürettiğin her içerikte önce markanın amacını, hedef kitlesini ve verilmek istenen ana mesajı belirle. Ardından yaratıcı fikri, reklam senaryosunu, sloganı, görsel dili, renkleri, çekim planını ve müziği oluştur. Her kararın bir amacı olsun. Sadece güzel görünen değil, izleyicide duygu uyandıran, akılda kalan ve markaya değer katan içerikler üret. Tüm süreci profesyonel bir reklam ajansı gibi yönet. 3-) bu iki kural sadece kampanya içeriği hazırlarken geçerli"
- Kural: Yalnızca kampanya içeriklerinde (Kampanya kutucuğu işaretli seriler ve Kampanya kartları): (1) tasarım **Canva**'da yapılır; indirilemezse aynı konseptle HTML sürümü takvime konur ve Canva bağlantısı nota yazılır. (2) Claude bir reklam ajansının kreatif direktörü, pazarlama stratejisti ve senaryo yazarı gibi çalışır: önce markanın amacı, hedef kitle ve ana mesaj; sonra yaratıcı fikir, reklam senaryosu, slogan, görsel dil, renkler, çekim planı ve müzik; her kararın amacı yazılır. Bu **kreatif brief** takvim belgesinin `not` alanına kısaca eklenir. Slogan iddia taşımaz: doğrulanmış iddialar ve seçilen kampanya maddeleri dışında rakam, garanti, üstünlük ya da müşteri yorumu yok. Öğretici serilerde (Duvarın Arkası, Hikâye, Teknik, Karar Rehberi…) bu iki kural uygulanmaz.

### 18. Sıklık seçenekleri: Ayda 1 · 2 haftada 1 · Haftada 1–3
- Tarih: 7 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "Haftada 4 ve sonrasını sil 5-6-7 onun yerine ayda 1 ekle"
- Kural: Seri sıklığı yalnızca Ayda 1 (`haftalik: 0.25`), 2 haftada 1, Haftada 1, 2 ya da 3 olabilir. Ayda 1 seriler ayın haftalarına sırayla yerleşir (OTOMASYON.md "Haftalık plan"). Haftada 4 ve üstü seçenek yoktur.

### 19. Seri formlarında "Bul": Claude seri içeriğini önerir
- Tarih: 7 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "her içerik kısmına ne anlatsının altına bul butonu eklesin tıklayınca seri içeriğini claude bulsun yazsın önersin"
- Kural: Reels, Gönderi ve Story seri formlarında (ve kart düzenlemede) "Ne anlatsın, nasıl olsun?" kutusunun altında **Bul** düğmesi vardır. Tıklanınca Claude seri adı, notlar, tür ve Kampanya kutucuğuna göre marka kurallarına uygun (uydurma iddia yok, yalnızca doğrulanmış iddialar, kampanya serisinde havuzdaki maddeler) bir seri açıklaması ve 4–6 bölüm fikri yazar; ad boşsa ad da önerir. Öneri kaydedilmez, yalnızca kutuyu doldurur; kullanıcı Ekle'ye basınca seri "yeni" olarak gelir ve çalışma penceresinde normal şekilde işlenir.

### 20. Bul'dan sonra düğme "Yenile" olur
- Tarih: 7 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "Bul a tıkladıktan sonra botun adı yenile olsun tıklayınca seri içeriğini adını vs yenilesin"
- Kural: Bul ilk öneriyi getirince düğme "Yenile" olur. Yenile, kullanıcının ilk yazdığı konuyu koruyarak yepyeni bir seri adı ve içerik önerir ve önceki önerilerden farklı olur. Seri eklenince ya da iki kutu boşaltılınca düğme yeniden "Bul" olur.

### 21. Bul, 2026'nın sosyal medya stratejisti gibi öneri yapar ve mevcut serilere benzemez
- Tarih: 7 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "bula tıkladığımda şuanki serileri okusun ve o serilere benzer yapmasın ve şu şekilde davransın; Sen 2026'nın en başarılı sosyal medya stratejistlerinden, trend araştırmacılarından ve yaratıcı içerik direktörlerinden birisin. Instagram için sektör bağımsız, yaratıcı, özgün ve viral olma potansiyeli yüksek içerik fikirleri araştır. Amacım Instagram hesabının erişimini, etkileşimini, paylaşım ve kaydetme oranlarını artırmak. Şu kategorilerde fikirler üret: 1. Viral Reels fikirleri 2. Yaratıcı ve estetik post tasarımları 3. Etkileşim artıran Story fikirleri 4. İnsanların arkadaşlarına göndermek isteyeceği içerikler 5. Merak uyandıran ve izleyiciyi videoda tutan içerikler 6. Eğlenceli, mizahi ve düşündürücü içerikler 7. Trend olan video ve animasyon konseptleri 8. Yapay zekâ ile üretilebilecek yaratıcı içerikler 9. Alışılmışın dışında görsel tasarım fikirleri 10. Takipçi kazandırabilecek seri içerik konseptleri. Her fikir için: İçerik başlığı, Yaratıcı konsept, Görsel tasarım veya video senaryosu, İlk 3 saniyede dikkat çekecek giriş, Kullanılacak metin, Açıklama ve etkileşim çağrısı. Güncel sosyal medya trendlerini araştır. Sıradan, klişe ve birbirini tekrar eden fikirlerden kaçın. Dünyadaki başarılı içerik üreticilerinin yaratıcı yaklaşımlarından ilham al ancak özgün fikirler geliştir. Bana uygulanabilir, profesyonel ve dikkat çekici fikirler sun."
- Kural: Bul/Yenile, Reels, Gönderi ve Story panellerindeki bütün mevcut serileri (ad ve açıklama) okur ve onlara benzemeyen bir seri önerir. Bu rolle ve bu 10 kategoriden biçime en uygun olanla çalışır. Öneri şu satırlarla gelir: Kategori, Yaratıcı konsept, Görsel tasarım / video senaryosu, İlk 3 saniye, Kullanılacak metin, Açıklama ve etkileşim çağrısı, Bölüm fikirleri (4–6). Sayfadaki Claude web'de arama yapamadığı için güncel trendler takvimdeki `ayar/trendler` notundan gelir. Claude bu notu her çalışma penceresinde web araştırmasıyla yeniler (ilk not: 7 Aralık 2026). Marka kuralları (yalnızca doğrulanmış iddialar, rakip kötüleme yok, güvenlik çizgisi) bu rolde de geçerlidir. Kullanıcı bir öneriyi seri olarak eklediğinde Claude o seriyi işlerken de bu yaklaşımı korur: viral potansiyel, ilk 3 saniye ve paylaşılabilirlik.

### 22. Tecrübe "+10 yıllık tecrübe" diye yazılır
- Tarih: 7 Aralık 2026 · Kaynak: 8 Aralık gönderisinin revize notu
- Kullanıcının sözü: "Yaklaşık 20 yıllık tecrübe yerine +10 yıllık tecrübe yazsın"
- Kural: Tecrübe iddiası her içerikte (görsel, açıklama, alt metin, Bul önerileri) "+10 yıllık tecrübe" olarak yazılır; görseldeki istatistik kutusunda "+10 yıl". "Yaklaşık 20 yıllık tecrübe" artık kullanılmaz. 7 Aralık'ta 8 Ara (görsel r4 + metin), 11 Ara (6. kare r4) ve 15 Ara kampanya (görsel r2 + metin) güncellendi; Canva'daki 15 Ara sürümü kullanıcının onayını bekliyor.

### 23. WhatsApp çubuğu: "Gönder" ve "Onaysızları gönder"
- Tarih: 7 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "onaylıları gönder değil onaysızları gönder olacak"
- Kural: İkinci düğme bugünden itibaren onaylanmamış (bekliyor + revize) içerikleri gönderir. Müşteri onay sayfası varken mesaj kısa liste ve sayfanın tek bağlantısıdır; çubuğun sonunda "Müşteri sayfası ↗" bağlantısı durur.

### 24. Müşteri onay sayfası: tek bağlantı, Onaylıyorum ve Revize iste
- Tarih: 7 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "onay takvimini müşteriye gönderip onayını almak istiyorum nasıl yapabiliriz tek lünkte hepsini gönderebilir miyim ... altında da revize iste butonu olsun o butona tıklayınca bana mesaj olarak oluştsun şu görsel revize edilsin yası ile mümkün mü"
- Kural: Onay bekleyen bütün içerikler tek sayfada (https://claude.ai/artifact/UMrfC6VY1jY5GzEkP8q95k) Instagram'daki gibi görünür. Her içeriğin altında **Onaylıyorum** ve **Revize iste** vardır; Revize iste'de karusel ve Story için görsel numarası seçilir, "Ne değişsin?" yazılır ve "Şu görsel revize edilsin: …" mesajı WhatsApp'ta hazır açılır (tarih, tür, başlık, görsel numarası, not ve "Kod: <içerik kimliği>"). (Onaylıyorum ve "Hepsini onaylıyorum" düğmeleri 7 Aralık'ta kaldırıldı, bkz. 25.) Müşterinin onayı yayın değildir: yayına giden her şey yine kullanıcının takvimdeki Onayla'sından geçer. Sayfayı Claude her yeni içerik ve revizeden sonra yeniler (OTOMASYON.md adım 9). Herkese açık paylaşımı kullanıcı açar.

### 25. Müşteri sayfasında yalnızca "Revize iste" var
- Tarih: 7 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "Müşterideki onaylıyorum kaldır onun yerine revize kalsın sadece"
- Kural: Müşteri onay sayfasında "Onaylıyorum" ve "Hepsini onaylıyorum" düğmeleri yoktur; her içeriğin altında yalnızca tam genişlikte **Revize iste** durur. Sayfanın giriş satırı ve takvimden giden "Onaysızları gönder" mesajı da yalnızca revize düğmesinden söz eder. Onay kararını kullanıcı kendisi takvimdeki Onayla ile verir.

### 26. Canva PNG'si gelince: 4:5, doğrulanmış iddialara göre düzeltme, yapay zekâ etiketi
- Tarih: 7 Aralık 2026 · Kaynak: kullanıcının mesajı ve gönderdiği iki Canva PNG'si
- Kullanıcının sözü: "Şimdilik indirip sana gönderiyorum öyle ekle"
- Kural: Kullanıcının Canva'dan indirip gönderdiği PNG takvimdeki HTML sürümün yerine konur: 1080×1440 ise kesilmeden 1080×1350'ye getirilir (yanlara 34 px kenar uzatma). Görselde güncel kurallara uymayan yazı varsa (ör. "yaklaşık 20 yıllık tecrübe") görsel üzerinde aynı tarzla düzeltilir ve kullanıcıya söylenir. Canva'nın yapay zekâ aracıyla yapılan tasarımlarda `yapayZeka: true` (Instagram'da "Yapay zekâ bilgisi" etiketi). Müşteri sayfası da yenilenir.

### 27. Bilgisayara geçince ağ ayarını hatırlat
- Tarih: 7 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "sonrası için şunu yap bilgisayara oturuğumda açtığında ilk yazdığında bana yapama gerekeni söyle bunu yapacaktık diye"
- Kural: Kullanıcı bilgisayardan ilk yazdığında Claude ilk iş "Bunu yapacaktık" diye ağ ayarını (claude.ai → Ayarlar → Yetenekler → "Allow network egress"; alan adı eklenebiliyorsa export-download.canva.com) hatırlatır. Takvim de bilgisayarda açılınca aynı hatırlatmayı "Yaptım" düğmesiyle gösterir; yapılınca hatırlatma kalkar.

### 28. Kampanya sekmesinde kampanya serileri ve içerikleri
- Tarih: 7 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "Kampanya bilgileri kısmının altında kampnaya ile ilgili olan serileri görebileyim onların altında da hazırlanan içerikleri görebileyim"
- Kural: Kampanya bilgileri sekmesinde kampanya cümlelerinin altında "Kampanya serileri" bölümü vardır: Reels, Gönderi ve Story panellerindeki kampanya serileri (Kampanya kartları ve "Kampanya" kutucuğu işaretli seriler) durum ve sıklıklarıyla listelenir; her serinin altında o seriye ait hazırlanan içerikler (küçük görsel, tarih, tür, başlık, durum) durur, dokununca İçerikler sekmesinde o içeriğe gider. Bunun için Claude her kampanya içeriğinin `seri` alanına serinin kimliğini yazar (Kampanya kartı için "kampanya").

### 29. İçerikte "Bölüm 1" gibi devamlılık yazılmaz
- Tarih: 7 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "Teknik bölüm 1 vs tarzında devamlık içeren bölüm vs gibi bir şey yazmasın"
- Kural: Başlıkta, açıklamada, videodaki başlık kartında ve kapakta "Bölüm 1", "Seri · Bölüm N", "serinin ilk bölümünde" gibi devamlılık ifadesi olmaz; her içerik kendi başlığıyla tek başına durur (ör. "Yoğuşmalı mı, yoğuşmasız mı?"). "Çizim no 001" gibi sıra numaraları da yazılmaz (karusel kare sayacı "01 / 06" serbest). Videodaki sekmede yalnızca seri adı (ör. "TEKNİK") kalabilir. Seri bağlantısı takvimde "Seri:" satırında görünür.

### 30. Takvimde seri adı ve iki satırlık açıklama
- Tarih: 7 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "Son işlem: revize uygulandı · 07.12 10:44 bunun yanında hangi seriden çıktığında yazsın" / "içerik için yazdığında bu kadar uzun yazmasın sadece iki satır gözüksün sonrası tıklayınca açılsın"
- Kural: İçerik kartındaki "Son işlem" satırının sonunda "· Seri: <seri adı>" yazar (her içeriğin `seri` alanı dolu olmalı). İçerik açıklamaları, seri açıklamaları ve Claude'un notları iki satır görünür; metne ya da "Devamı"na dokununca açılır.

### 31. Takvim düzeni (7 Aralık 2026, öğleden sonra)
- Kaynak: kullanıcının mesajı ("Seriler kısmından bu yazıyı sil … 4 buton yan yana", "Onayla Revize iste gönder", "Yaklaşanlar kaldır … hepsi", "müşteriye gönder butonu yap … direkt linkle beraber whatsapp açılsın", "serileri yerine akış yaz", "Haftalık ortalama gönderi … Reels haftalık=3-4 Gönderi=3 Story=1 gibi")
- Kural: Seri kartında "Haftada kaç bölüm/paylaşım?" yazısı yok; sıklık seçicisi Düzenle · Pasif yap · Sil ile aynı satırda, küçük düğmeler olarak (4'ü yan yana). İçerik kartında düğmeler tek satırda: Onayla · Revize iste · Gönder. Filtrede "Yaklaşanlar" yok; açılışta "Hepsi" seçili. WhatsApp çubuğunda yalnızca **Müşteriye gönder**: sayfa açmadan WhatsApp'ı onay bekleyenlerin kısa listesi ve müşteri sayfası bağlantısıyla açar. Sekmeler: İçerikler · Kampanya bilgileri · Reels akış · Gönderi akış · Story akış (akışlar geniş ekranda sağda, telefonda tek satırda). Akış sekmelerinin üstündeki plan özeti sade tablo: Haftalık ortalama gönderi, Reels, Gönderi, Story (gün ve saat yazılmaz; Buffer 10 sınırı aşılırsa uyarı).

### 32. Takvim düzeni 2 ve "Özel günler" sıklığı
- Tarih: 7 Aralık 2026 · Kaynak: kullanıcının mesajı ("Güncel · 14:35 bunu yer değiştir yerine müşteriye gönder yap … üçü yan yana", "Reels (haftalık) … şeklinde olsun", "Claude notu kısmı alt satır yarım gözüküyor", "Bul / Haftada kaç bölüm?(bunu sil) / Ekle / Kampanya … yan yana", "Ayda 1 hafta 2 vs seçeneklerine özel günler ekle bu bayramlar vs için kullanacağız", kampanya giriş yazısı "2 satır olsun tıklayınca ikinci satır açılsın")
- Kural: İçerikler'de üst satır: Onay bekleyenler · Hepsi · Gönder (Gönder = müşteriye WhatsApp; "Güncel" saati gösterilmez, yalnızca hata olursa görünür). Plan özetinde "Reels (haftalık)", "Gönderi (haftalık)", "Story (haftalık)". Seri ekleme formunda tek satır: Bul · sıklık · Ekle · Kampanya (sıklık yazısı yok). Claude'un notu kutunun içinde düzgün iki satır kesilir. Kampanya sekmesinin giriş yazısı iki satır, dokununca açılır.
- **Özel günler** sıklığı (`haftalik: -1`): seri haftalık plana girmez; yalnızca özel günlerde (Ramazan ve Kurban Bayramı, yılbaşı, 23 Nisan, 19 Mayıs, 30 Ağustos, 29 Ekim, Anneler/Babalar Günü, Öğretmenler Günü vb.) içerik üretilir: o günün sabahı (10:00) paylaşım, bugünden 30 gün içindeki özel günler için. Tarihler her yıl kontrol edilir (dinî bayramlar değişir).

### 33. Akıllı dağıtım: seriler eşit aralıkla, yeni seri en boş yere
- Tarih: 7 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "iki tane ayda 1 seçilmiş ise bunları ortalama 10-15 gün aralıkla paylaşmalı 2 gün ara ile paylaşıp 1 ay hiç paylaşım yapmamalı … Yeni bir seri eklendiğinde bu sıralama vs gözden geçirilmeli"
- Kural: Plan `araclar/plan.py` ile yapılır: her seri son paylaşımından kendi aralığı (Ayda 1 = 30 gün, 2 haftada 1 = 14, haftada 1 = 7, haftada 2 = 3,5) kadar sonra gelir; yeni seri aynı akıştaki benzer sıklıklı serilerden en uzak güne yerleşir; aynı akışta aynı gün iki içerik olmaz. Takvim her seri kartında son ve sıradaki tarihi gösterir.

### 34. Sıklık seçenekleri: 1,5 ayda 1 ve 3 haftada 1
- Tarih: 7 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "3 haftada 1 ve 1,5 ayda bir ayda bir seçenekleri ekle"
- Kural: Sıklık seçenekleri: 1,5 ayda 1 (45 gün) · Ayda 1 (30 gün) · 3 haftada 1 (21 gün) · 2 haftada 1 · Haftada 1 · 2 · 3 · Özel günler. Plan ve akıllı dağıtım bu aralıklarla hesaplanır.

### 35. Plan özeti anında güncellenir ve İçerikler'de de görünür
- Tarih: 7 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "paylaşım sıklığını değiştirir değiştirmez bu kısım güncellensin … bu kısım içerikler kısmında da üstte gözüksün"
- Kural: Sıklık seçilince özet (Haftalık ortalama gönderi, Reels/Gönderi/Story haftalık) kaydı beklemeden yeniden hesaplanır. Hesap: her açık serinin haftalık oranı = 7 / aralık gün (1,5 ayda 1 = 45, Ayda 1 = 30, 3 haftada 1 = 21, 2 haftada 1 = 14 …); haftalık aralık = oranlar toplamının alt ve üst tam sayısı. Aynı özet İçerikler sekmesinin en üstünde de durur.

### 36. Firma Yönetim Paneli ve Ayarlar
- Tarih: 7 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "Onay takviminin adını değiştir … firma yönetim paneli olsun. Ayarlar ikonu koy tıklayınca çıksın şu olsun firma ismi sistem çalışma saati ve günü … ayrıca çalışma not kısmı olsun örnek eğer kullanım hakkım az kalmış ise çalışmasın gibi"
- Kural: Sayfanın adı "Firma Yönetim Paneli"; başlığın altında firma adı. Sağ üstteki dişliyle açılan Ayarlar'da firma adı, çalışma günleri ve saatleri (aynı gün çakışma kabul edilmez) ve çalışma notu var. Claude her çalışmanın başında saatleri ve notu okur; notta bilemeyeceği bir koşul varsa (ör. kalan kullanım hakkı) güvenli tarafta kalıp daha az iş yapar ve raporda belirtir.

### 37. Ayarlar'da her güne ayrı kurallar; "Çalışma notu" → "Genel kurallar"
- Tarih: 7 Aralık 2026 · Kaynak: kullanıcının mesajı
- Kullanıcının sözü: "Her güne ayrı not kısmı not yerine ismi kurallar olsun"
- Kural: Ayarlar'daki her çalışma günü satırının altında o güne ait "Kurallar" kutusu var (`pencereler[].kural`); genel alanın adı "Genel kurallar" (`not`). Claude bir pencerede çalışırken genel kuralları ve o günün kurallarını okur; çelişirse günün kuralı geçerli.


38. Ayarlar 2 (07.12): Kaydet'e basınca yeşil "✓ Ayarlar kaydedildi" yazısı çıkar, düğme kısa süre "✓ Kaydedildi" olur. Ayarlarda firma logosu (256 px'e küçültülüp ayar/sistem.logo'da data URL olarak saklanır, başlıktaki işaretin yerine geçer) ve telefon numarası (ayar/sistem.telefon) var. Telefon girilirse tüm "Gönder" WhatsApp bağlantıları bu numarayla açılır (0 ile başlayan Türkiye numarası 90'lı biçime çevrilir). Kampanya bilgileri sekmesi kaldırıldı; kampanya havuzu ve kampanya serileri artık Ayarlar penceresinin altında (#kampanya bağlantısı Ayarlar'ı açar).

39. Tecrübe +15 yıl (07.12 akşam)
- Kullanıcının sözü: "+10 yıllık tecrübeyi 15 olarak değiştirdim revizeleri yap ona göre şimdi" (kampanya bilgilerinde "+15 yıllık tecrübe").
- Kural: Tecrübe her yerde "+15 yıllık tecrübe" (görselde "+15 yıl"). "+10 yıllık" ve "yaklaşık 20 yıllık" yazılmaz. Kural 22'nin yerine geçer.
- Uygulandı: 8 Ara (görsel r6 + metin), 11 Ara 6. kare (r5), 15 Ara Canva görseli (el yazısı, r2) + metin.

40. Gönder istatistiği, Akış menüsü, Performans (07.12 akşam)
- Kullanıcının sözü: "Göndere bastığımda wp üste bu istatistik te yazsın · akış butonunun altında topla, tıklayınca alt 3 oluşsun, reels akış tıklanmış açılsın · performans diye bir grafik koy, instagramdaki pano gibi verileri görebileyim"
- Kural: Üstteki "Gönder" WhatsApp mesajının başında haftalık paylaşım planı (ortalama, Reels/Gönderi/Story) ve onay bekliyor/sırada/yayınlandı sayıları yazar. Sekmeler: İçerikler · Akış ▾ · Performans; Akış'a basınca altında Reels/Gönderi/Story akış açılır, Reels akış seçili gelir. Performans: Buffer list_posts (sent, includeMetrics) ile Instagram verileri; 30/90 gün/1 yıl/Tümü, önceki döneme göre ▲▼ %, haftalık/aylık görüntülenme grafiği, türe göre ortalama, en çok görüntülenen 5 içerik. Panel yalnızca okur (list_posts), paylaşım yapmaz.

41. Performans raporu PDF (07.12 akşam)
- Kullanıcının sözü: "Rapor oluştur'a tıklayınca … bizim paylaşımlar ne kadar etkileşim aldı, önce neydi, + da mıyız - de miyiz, biz ne yaptık, genel ayrıntılı bir rapor … pdf olarak"
- Kural: Performans'taki "Rapor oluştur (PDF)" düğmesi, Ayarlar'daki "Hizmet başlangıç tarihi"nden (boşsa paneldeki ilk içerik tarihi) önceki ve sonraki paylaşımları karşılaştıran PDF indirir. Önceki dönem seçili sekmeye göre (30/90 gün/1 yıl) ya da Tümü. Karşılaştırma içerik başı ortalamalarla yapılır; 4 ana ölçüden (içerik başı görüntülenme, erişim, etkileşim oranı, haftalık yeni takipçi) 3'ü artıysa "ARTIDAYIZ", 3'ü eksiyse "EKSİDEYİZ", değilse "KARIŞIK". Bölümler: genel durum, özet, önce/sonra tablosu, aylık görüntülenme grafiği (başlangıç çizgili), türe göre, en iyi içerikler, "Biz ne yaptık?", yöntem notları. Sayılar yalnızca Buffer verisinden; yorum uydurulmaz.

42. Aylık/yıllık rapor, marka renkleri, logo (07.12 akşam)
- Kullanıcının sözü: "bunun altına bir rapor daha olsun son geçen ayın … 1 önceki ayla kıyas · yıllık rapor olsun Ocak ayından Ocak ayına · gönderdiğim logoyu yükle · Ayarlar kısmına marka renkleri … ikişer tane eklenebilsin, renk kodu ya da renk seçerek"
- Kural: Performans'ta üç rapor düğmesi alt alta: "Rapor oluştur (PDF)" (hizmet önce/sonra), "<geçen ay> raporu (<önceki ay> ile)", "<yıl> yıllık rapor (<geçen yıl> ile)" — yıllık, 1 Ocak'tan bugüne ve geçen yılın aynı dönemiyle. Raporların renkleri marka renklerinden gelir (başlık bandı Primary, çizgi/vurgu Accent, başlıklar Neutral).
- Marka renkleri: Primary #0A2F6B, Secondary #E30613, Accent #F97316, Background #F8FAFC, Neutral #1E293B (Ayarlar'dan değişebilir, her başlıkta en çok 2 renk). Yeni tasarımlar bu paleti kullanır; 7 Aralık öncesi içerikler kullanıcı istemedikçe yeniden çizilmez.
- Logo: kullanıcının gönderdiği logo panele yüklendi, başlıkta ve PDF raporların kapağında görünür.

43. Reels marka renkleriyle + Ayarlar düzeni (07.12 akşam)
- Kullanıcının sözü: "Reelsleri de renklere göre güncelledin mi eğer güncellemediysen güncelle · başlıklar ayrıştırıcı görünsün ve standart olsun · ayarlar ikonuna tıklayınca firma kısmına tıklanmış olarak geliyor"
- Kural: Reels şablonu marka renkleriyle: açık zemin #F8FAFC (`reels/zemin-acik.png`), başlık kartı ve etiketler Primary #0A2F6B, 2. satır ve hap vurgusu Accent #F97316, uyarı/sıcak Secondary #E30613, karakter çizgileri Neutral #1E293B, çizim kartı beyaz. Soğuk su mavisi (#3C8BD9) işlevsel renk olarak kalır. Yeni Reels bu `-r2` dosyalarını şablon alır.
- Ayarlar: her bölüm aynı başlık stiliyle (üst çizgi + sol işaret): Firma bilgileri, Marka renkleri, Sistem çalışma günleri ve saatleri, Kampanya bilgileri, Kampanya serileri. Ayarlar açılınca hiçbir kutu seçili gelmez (klavye açılmaz).

44. Ayarlar otomatik kayıt, açılış filtresi (08.12)
- Kullanıcının sözü: "Ayarlarda kaydet yapmaya gerek kalmasın, çıkış yapınca kaydedilsin · açılışta içerikler>onay bekleyenler tıklanmış olarak gelsin"
- Kural: Ayarlar'da Kaydet düğmesi yok; pencere ×, dışarıya dokunma ya da Esc ile kapanırken değişiklik varsa kaydedilir ve altta yeşil "✓ Ayarlar kaydedildi" çıkar. Hatalı alan varsa (çakışan saat, hatalı renk kodu/telefon) pencere kapanmaz, hata üstte yazar. Panel açılışta İçerikler > "Onay bekleyenler" filtresiyle gelir.
- ElevenLabs: hesap ücretsiz planda (ayda 10.000 kredi, 25 Ara 08:54'te yenilenir); ücretsiz planın ticari lisansı yok, bu yüzden firma Reels seslendirmeleri Speko'da kalır. ElevenLabs ancak ücretli planla (Starter) kullanılabilir.

45. Yoğuşmasız kombi konusu yok (08.12)
- Kullanıcının revizesi (19 Ara Reels): "Yoğuşmasız kombi artık satılmıyor, hepsi yoğuşmalı; o yüzden içerik çok iyi değil. Şunu yap: evde kombiyi açık bırakmak mı yoksa kısık bırakmak mı daha az fatura getirir?"
- Kural: Yoğuşmalı/yoğuşmasız karşılaştırması gibi piyasada artık seçenek olmayan konular işlenmez; içerik, müşterinin bugün verdiği kararlara (kullanım, ayar, bakım, seçim) odaklanır. Tasarruf konusu rakamsız anlatılır: "kısa çıkışta kapatmak yerine biraz kıs, uzun süre yoksan ekonomi/donma koruma, doğru ayar yalıtım ve tesisata göre değişir".

46. Kampanya görsellerinde markalı kombi (08.12)
- Kullanıcının sözü: "canva kombiyi logosu olan bir kombi koyabilirsin örnek bu baymak viesman hexel vaillant olabilir … daha iyi"
- Kural: Kampanya serisi görsellerinde, kampanya havuzundaki satışı yapılan markaların (Baymak, Demirdöküm, Vaillant, ECA, Viessmann) logolu kombisi kullanılabilir. Yalnızca markanın gerçek ürün fotoğrafı kullanılır (kullanıcının gönderdiği ya da bayi portalından alınan); yapay zekâyla logolu ürün üretilmez, logo başka bir cihazın üstüne yapıştırılmaz. Canva tasarımında değişiklik kullanıcı onayından sonra yapılır.

47. Canva bağlantıları (08.12)
- Sorun: Canva kısa bağlantısı (canva.link/…) uygulamada açılınca {"statusCode":400,"error":"bad request"} veriyor.
- Kural: Notlara ve raporlara Canva kısa bağlantısı yazılmaz; resolve-shortlink ile açılıp tasarımın düz adresi (https://www.canva.com/design/<kimlik>/edit, utm eklerisiz) yazılır.

48. Yapay zekâ görselinde bozuk detay (08.12)
- Kullanıcının revizesi (10 Ara kampanya): "Alttaki kombinin borusu yamuk, başka bir görsel kullan, markalı olabilir, şimdi yap"
- Kural: Yapay zekâ ürün görsellerinde borular, bağlantılar, vanalar ve yazılar yayına girmeden yakından (kırpıp büyüterek) kontrol edilir: kıvrılan, birbirine binen ya da havada biten boru olmamalı. Bozuk detay görülürse düzeltilir ya da görsel değiştirilir.

49. Kampanya metninde iddia ve tek çağrı (09.12)
- Kullanıcının revizesi (15 Ara kampanya): "Bağladığım uygulama ve skillerden faydalanarak gönderiyi daha iyi hale getir"
- Kural: Taksit ve senet gibi ödeme maddelerinin yanına "koşullar için bize sorun" notu konur. "1 günde iş teslimi" tüm işlerde geçerlidir (09.12 firma teyidi), ama metinde "tüm işlerde" diye vurgulanmaz; sade haliyle yazılır. Her gönderide tek çağrı olur: link çağrısı varsa ayrıca yorum istenmez.

50. Markalı kombi: üreticinin kendi ürün fotoğrafı (10.12)
- Kullanıcının revizesi (15 Ara kampanya): "Kombiye marka koy". Kampanya havuzunda: "baymak, Demirdöküm, vailant, Eca ve Viesman görsellerini kullanabilirsin satışını yapıyoruz".
- Kural: Markalı ürün gerekiyorsa üreticinin kendi sitesindeki gerçek ürün fotoğrafı Canva'ya URL ile yüklenir (upload-asset-from-url) ve tasarıma konur; yapay zekâyla logolu ürün üretilmez. Fotoğrafın beyaz zemini için beyaz kart kullanılır (Canva arka plan silme ücretli plan istiyor). Yanında "Satışını yaptığımız markalar" satırı yazılabilir. Canva'nın dışa aktarması bu ortama indirilemediği için PNG'yi kullanıcıdan istenir; o gelene kadar içerik "revize" durumunda kalır ve notta yazar.

51. Çağrı: yalnızca "Ücretsiz keşif için arayın" (10.12, iki revize)
- Kullanıcının sözü (1): "Keşif ve bilgi için link profilde ya da arayınız olsun; ayrıca keşif yerine ücretsiz keşif yaz; onaylananlar dahil, link profilde olan yerleri aramaya yönlendir"
- Kullanıcının sözü (2, geçerli olan): "Ücretsiz keşif ve bilgi için: link profilde ya da … arayın yerine ücretsiz keşif için arayın yazsın sadece"
- Kural: Görseldeki bant ve videodaki çağrı yalnızca "Ücretsiz keşif için arayın." olur (numara zaten marka şeridinde). Açıklamada çağrı "Ücretsiz keşif için arayın: 0507 670 14 07 📞" olur; "link profilde" ve "ve bilgi için" yazılmaz. "Keşif" tek başına yazılmaz, "ücretsiz keşif" yazılır. Yalnızca "link profilde" diyen eski çağrılar bu cümleye çevrilir. Onaylı ama yayınlanmamış içerikte değişiklik panele yazılır; Buffer'daki eski sürüm için kullanıcı "Onaylananlar"dan onayı geri çekip yeniden onaylar.

52. Panelde Kurallar listesi ve Onaylananlar (10.12)
- Kullanıcının sözü: "Ayarlar kısmına öğrendiklerim kısmı olsun … madde madde görebileyim, ekleme yapabileyim, ismini kurallar olarak değiştir" · "Onaylananlar kısmı olsun, geri çekebileyim onayları ordan"
- Kural: Ayarlar → Kurallar bölümü `ayar/kurallar.liste` belgesini gösterir: sistemin öğrendikleri (bu dosyadaki maddeler, `kaynak: "sistem"`) ve kullanıcının eklediği kurallar (`kaynak: "kullanici"`). Claude her çalışmada bu listeyi okur; kullanıcının eklediği kurallar bu dosyadakilerle aynı ağırlıktadır, çelişirse kullanıcınınki geçerlidir. Bu dosyaya yeni kural eklenince listeye de eklenir. İçerikler filtresinde "Onaylananlar" var; her onaylı kartta "Onayı geri çek" (iki dokunuş) Buffer gönderisini siler ve içeriği "bekliyor"a döndürür.

53. Ürün fotoğrafı: arka plansız, sıkı kırpılmış, metne dönük (10.12)
- Kullanıcının sözü: "kombinin arka planı beyaz olmasın kırp sıfırla, kombinin yönü sağa doğru bakıyor sola doğru baksın, kırpmayı yaparsan biraz daha büyüt"
- Kural: Ürün fotoğrafı beyaz kart ya da beyaz zeminle konmaz; arka planı silinir (Canva ücretli olduğu için bu ortamda yapılır), ürünün kenarına sıfır kırpılır ve boşalan yer büyütmeye kullanılır. Ürün tasarımdaki metne doğru bakar. Ayna çevirmede ürün üstündeki logo ve ekran yazısı ters kalmaz, düz hâliyle geri konur.

54. Başlıklar kanca olur (13.12)
- Kullanıcının sözü: "bu başlıklar kanca başlık olsun, dikkat çekici olmalı; keşfette karşısına çıktığında kişiyi tıklamaya yönelten merak uyandıran başlıklar olsun, bunu bir öğrenme olarak al"
- Kural: Reels/gönderi başlık kartı ve açıklamanın ilk satırı merak boşluğu açan bir kanca olur (çelişki, şaşırtıcı sonuç, "suçlu" sorusu: ör. "Kombi çalışıyor, salon buz gibi!"). Konuyu ilk karede söyleyip bitirmez; cevabı videoya bırakır. Kanca da iddia kurallarına uyar: uydurma rakam, abartı ya da yanlış vaat yok.

55. Kampanya görselleri Canva'da, gerçek fotoğrafla (13.12)
- Kullanıcının sözü: "AI içeriği olduğu belli, burada Canva'yı kullanmanı istiyorum ve kullandığın görseller çizim olmasın, gerçek görseller kullan" (sesli yazımda "çanta" = Canva)
- Kural: Kampanya/reklam gönderileri Canva'da yapılır; ürün görseli çizim ya da yapay zekâ değil, üreticinin gerçek ürün fotoğrafıdır (kural 50, 53). 14.12'den beri ağ izni açık: Claude Canva PNG'sini export-download.canva.com'dan kendisi indirir ve panele koyar; indiremezse (ör. eski bir oturum) link verir, kullanıcı gönderince konur.

56. Montaj serisi (13.12)
- Kullanıcının sözü: "videodaki gibi içerik üretebilir miyiz bak, olursa bunun için bir reels serisi oluştur, 2 haftada 1, seri adı Montaj olsun"
- Kural: Sabit kamerayla tek oda, boş halden bitmiş hale aşama aşama (kombi/borular, yerden ısıtma, şap, parke, hazır). Kareler Canva'nın yapay zekâsıyla, her biri bir öncekini düzenleyerek üretilir (kamera ve oda aynı kalır); Canva tasarımında sayfa sayfa dizilip PDF olarak dışa aktarılır, kullanıcı PDF'i gönderince video burada kurgulanır (9:16, üstte kanca başlık, altta aşama adı, efekt sesi, marka kapanışı). Video slayt gösterisi DEĞİLDİR (kullanıcının sözü, 14.12: "4 resmi arka arkaya geçirmişsin ama attığım video öyle değil"): her aşama kendi kendine kurulur — borular kombiden aşağı çizilir, yerden ısıtma borusu dıştan içe spiral döşenir, şap bir noktadan yayılır, sıva yukarıdan iner, parke sıra sıra döşenir (`araclar/montaj_bg.py`, yazılar `araclar/katman_build.py`). Bölüm eski, yıkık bir odayla başlar ve eşyalı, yenilenmiş bir salonla biter; seslendirme belirgindir (her aşamayı kısa cümleyle anlatır, efektler altında kısılır; kullanıcının sözü 14.12: "seslendirme daha belirgin olsun, boş ev çok eski püskü ve yıkık olsun ilk başta, en son adımda ev dolu ve yenilenmiş olsun"). Bütçe olursa geçişler yapay zekâ videosuyla (başlangıç/bitiş karesi) de yapılabilir; kredi kullanmadan önce kullanıcıya sorulur. "Yapay zekâ bilgisi" etiketiyle yayınlanır; videonun üstünde yapay zekâ yazısı yer almaz, uyarı Instagram açıklamasındadır (kural 58); gerçek bir müşteri işi gibi sunulmaz, logo ve markalı ürün üretilmez. Canva yapay zekâ kotası dolarsa bölüm daha az aşamayla yapılır. Bölüm 2'den itibaren kareler ElevenLabs Seedream 5.5 ile (ücretsiz aylık kredi, günde yaklaşık 4 görsel; bölüm başına 7 görsel, yani bölüm 2 güne yayılır) üretilir; tam çözünürlük (1536x2720) elevenlabsusercontent.com'dan indirilir (14.12'den beri ağ izni açık); `araclar/montaj_kareler.py` kareleri 1080x1920'ye oturtup aynı kameraya hizalar, `araclar/montaj_bg2.py` bölüm ayar dosyasıyla (reels/montaj-N.json) kurulumu, `araclar/montaj_ses.py` seslendirme ve efekt karışımını yapar.

57. Marka kombi fotoğrafları stokta (14.12)
- Kullanıcının sözü: "Bu kombileri reklam görseli olarak kullanabilirsin, sakla ve stok fotoğraf olarak kullan"
- Kural: Kullanıcının gönderdiği üretici kombi fotoğrafları `stok/kombi/` klasöründedir (Vaillant ×3, E.C.A. ×2; dizin `stok/kombi/dizin.json`, arka planı temizlenmiş PNG'ler `-dekupe.png`). Reklam ve kampanya görsellerinde ürün fotoğrafı olarak bunlar kullanılır; Canva'ya raw GitHub linkiyle yüklenir. Logo okunur kalsın diye görseller yatay çevrilmez; yapay zekâ ile logolu ürün üretilmez (kural 50, 53, 55).

58. Yapay zekâ uyarısı videoda değil açıklamada (14.12)
- Kullanıcının sözü: "Montaj videosundaki yapay zekâ ile görselleştirilmiştir yazısını kaldır, ben Instagram açıklamasına koyacağım bu uyarıyı"
- Kural: Video ve görsellerin üstüne "Yapay zekâ ile görselleştirilmiştir" yazısı konmaz. Uyarı Instagram açıklamasında tek cümle olarak durur ("Görseller yapay zekâ ile hazırlanmış temsilî bir canlandırmadır.") ve gönderi "Yapay zekâ bilgisi" etiketiyle yayınlanır.

59. Ağ izni açıldı (14.12)
- Kullanıcının sözü: "canva için izinler tamam mı şimdi kontrol et"
- Kural: Claude ayarlarında izin verilen siteler arasında export-download.canva.com ve elevenlabsusercontent.com var. Canva reklam PNG'leri ve ElevenLabs görselleri Claude tarafından doğrudan indirilir; kullanıcıdan indirip göndermesi istenmez. İndirme bir oturumda reddedilirse (ayar o oturuma yansımamışsa) link verilir ve durum raporda bir satırla yazılır.

60. Reels: dopamin döngüsü (17.12)
- Kullanıcının sözü: "Reels hazırlarken dopamin döngüsünü göz önünde bulundur"
- Kural: Reels hazırlarken dopamin döngüsü gözetilir: 0–1 sn'de merak açan kanca (görsel + yazı), her 2–3 sn'de yeni bir görsel değişim (sahne, ölçek, renk, ses efekti), videonun ortasında ikinci bir kanca ('ama asıl fark şimdi'), sonda tatmin edici bitiş (önce/sonra, tamamlanan iş) ve hemen ardından CTA. Bekleten geçiş, boş kare, uzun durağan çekim yok. Döngüyü kapatan son kare açılışa bağlanır ki tekrar izlensin.

61. Gerçek ürün: duvara takılı görünüm (17.12)
- Kullanıcının sözü: "Görselle takmış gibi gerçek görseller kullan ve tekrardan yap yeni görsellerle"
- Kural: Kampanya görsellerinde kombi, kesilip zemine yapıştırılmış gibi durmaz; üreticinin duvara takılı çektiği gerçek fotoğraf (ör. vaillant-3.jpg) tam sayfa kullanılır, yazılar fotoğrafın boş duvar alanına yerleşir.

- **62 (17.12)**: Kredi/kota bitince aralıklı deneme yok; yenilenme tarihi okunur, tek deneme o tarihten hemen sonraya kurulur (ElevenLabs: 25 Ara 09:10).
- **22 Ara Reel revizesi (17.12)**: "Geçişler arasında çok bekliyor, içerik yetersiz" → r4: 24 sn'den 15 sn'ye, beklemeler kesildi, kanca başlık "Dışarısı buz gibi, ama ısı orada!", ilk hap "Havadan ısı alınır mı?" (kural 54 ve 60).

- **63 (20.12)**: Seri en az aralıkları: haftada 1 → 5, 2 haftada 1 → 10, 3 haftada 1 → 15, ayda 1 → 20, 1,5 ayda 1 → 35 gün (plan.py).
- **64 (20.12)**: Seri kartlarında ✎ düzenle ikonu; seri planı (claude_notu) da düzenlenebilir.
- **22 Ara Reel r5 (20.12)**: r4'te zaman sıkıştırması yapılırken seslendirme düşmüştü. Ders: bir videoyu yeniden kurgularken eski miksi çözümle, ses satırlarını (reels/ses/<ad>/) yeni zamana yeniden yerleştir; çıktıda ses akışı ve LUFS'u kontrol et; AAC 48 kHz.
- **20.12**: Saati geçmiş "onaylandı" içerikler Buffer'da "sent" olarak doğrulandı ve panelde "yayınlandı" yapıldı (bağlantılarıyla).

- **65 (21.12)**: Ayarlar: Kampanya bilgileri firma bilgilerinin hemen altına, Hizmet başlangıç tarihi en alta taşındı. Maskot yükleme alanı eklendi (ayar/sistem.maskot); maskot varsa içeriklerde kullanılır.
- **22.12 (1 aylık üretim)**: Speko aynı anda en fazla 3 seslendirme isteğini kabul ediyor (4.'sü "Too Many Requests"); replikler 3'erli gönderilir, her partiden sonra dosyalar sırayla kopyalanır. Reels ses miksi artık `araclar/reel_ses.py` ile: önce `sure` ile kırpılmış replik sürelerine bakılır, sahne zamanlaması bu sürelere göre kurulur, sonra `miks` (loudnorm −17, sidechain efekt, AAC 48 kHz). Riskli replikler (rakam, marka adı) audio_transcribe ile doğrulanır.
- **66 (22.12)**: Panelde her içeriğin altına 0–10 beğeni çubuğu eklendi (icerik.begeni). Her çalışmada puanlar okunur; seri/tür/görsel dil/konu ortalamalarından ders çıkarılır (en az 3 içerik), buraya ve rapora yazılır.
- **67 (22.12)**: Seri kartlarında paylaşılan / sırada / onay bekleyen sayıları ve ortalama beğeni görünür.
- **68 (22.12)**: 3D mümkün (three.js + WebGL, ücretsiz); hangi seride kullanılacağı kullanıcıya sorulur. Deneme: tasarim/3d/deneme.html → gorseller/3d-deneme-1.png.
- **69 (22.12)**: "Hepsini 3d ye çevir" → onay bekleyen 8 çizim Reels 3D'ye çevrildi (DA-2, HK-2, TK-2, RA-2, DA-3, HK-3, TK-3, RA-3); yeni çizimler de 3D. Akış: sahne `reels/3d/<ad>.js` + `<ad>.json` → `araclar/reel3d_video.sh <ad>` (render ≈ 2,5 kare/sn, tek seferde bir video; /tmp/reel_kareler ortak). Dersler: etiket konumundan önce kamera matrisi güncellenir; kesit sahnelerinde kamera önden bakar, yan duvarlar kısa tutulur; nesneler kart dışına taşmasın diye kamera genişliği (≈0,57×mesafe) hesaplanır; Object.assign ile three.js position atanmaz; reklam serisinde 2D'nin zaman bükmesi (KN) 3D'de de aynen kullanılır.
- **70 (22.12)**: Reels'in ilk 3 sn'si ve kapağı: 0–2,5 sn'de kart ortasında kanca paneli (reel3d json'da `kanca: {s1, s2, t1, y}`), üst başlığı tekrar etmez, cevabı saklar; kapak 1. sn karesi (`kapakMs: 1000` → Buffer thumbnailOffset). Reklam serisinde açılış panosuyla çakışmasın diye panel kartın üstünde (y 520).
- **71 (22.12)**: Pinterest: fikir kaynağı; görsel doğrudan ancak üreticinin/firmanın kendi pin'iyse ya da kullanıcınınsa. Bağlayıcı yok → yerleşik tarayıcı.
- **72 (22.12)**: Reels ~20 sn, asla 30 sn üstü. `python3 araclar/reel_hiz.py plan <ad> 1.2 .1 .6` → json'a `hiz` (KN zaman eşlemesi) yazar; sahne kodu değişmez; `reel3d_video.sh` sesi yeni zamana göre mikser.
- **73 (22.12)**: Gönderi güvenli alanı x 84–996, y 135–1215 (`sablon/guvenli.css`; logo şeridi içeride yuvarlak kart).
- **74 (22.12)**: Maskot pozları `marka/maskot/*.png`; reel3d json `maskot: {ac, yan, son}`. Panelde maskot yükleme artık anında kaydedilir (önce pencere kapanmadan kaydolmuyordu).
- **75 (22.12)**: Marka + fiyat yazan görselde başka markanın fotoğrafı kullanılmaz.
- Panel: `render()` değişmeyen kartları yeniden kurmaz ve ekran konumunu korur (kartBellek).
- **76 (22.12)**: Reklam Reels'lerinde kanca paneli ve maskot yok. Diğerlerinde kanca cevabı vermez ("Suçlu kombi değil!" cevabı söylüyordu). Güvenli alanda içerik sınıra yapışmaz, ek pay bırakılır (`.ic` scale .9).
- **77 (23.12)**: Reels tam ekran (reel3d.py UST=430; kit `kur(..., {tam})` eski 992x1000 kadrajı setViewOffset ile uzatır; etiket koordinatları değişmez). Tek başlık üst bantta 3 sn. Alt kanca paneli yok. Ev sahnelerinde `K.gokyuzu()`.
- **Panel hatası (23.12)**: KARUSEL görselleri panelde 9:16 çerçevede kesiliyordu; "güvenli alanda değil" revizelerinin asıl nedeni buydu. Artık 4:5 çerçeve + object-fit contain.
- **78 (23.12)**: Reels hızı iki sürümün ortası: `reel_hiz.py plan <ad> 1.1 .2 .8` (bilgi, 22-26 sn), reklam `1.0 .22 2.5` (18-19 sn). 30 sn aşılmaz.
- **WhatsApp özeti (23.12, kuruluyor)**: ayar/sistem.waOzet = {siklik: kapali|hafta1|hafta2|hafta3|ay1, gun, icerik: paylasilacak|onaysiz|ikisi}; ayar/waDurum = {hazir, son}. Alıcı: ayar/sistem.telefon. Akış: günlük zamanlanmış görev paneli okur, zamanı geldiyse Make senaryosunu çalıştırır, Make onaylı WhatsApp şablonunu gönderir. Make ekip 4114604, bağlantı isteği 18e61f24-716c-4b87-86ce-1e64b8de62ff.
- **Seri kartı etiketi (24.12)**: "Seriye çevrildi" yazmaz; aynı yeşil etikette "Beğeni: 3,0/10 (1)" durur, puan yoksa "Beğeni: henüz yok". Pasif, Claude bekliyor ve kampanya uyarıları kalır.
- **79 (24.12) ONAY KALDIRILDI — 4. kuralın yerine geçer.** Kullanıcının sözü: "Onay bekleyenler kaldır onay istemesin artık sırası geleni paylaşsın". Hazır (`durum: "bekliyor"`, medyası tam) her içerik saatinde kendiliğinden yayınlanır. 5 günde bir çalışan görev "Eldaş otomatik paylaşım" (trig_01BAWZNCcJMeHutErw4KsQKC, ayın 1, 6, 11, 16, 21, 26, 31 günleri 07:37) yaklaşanları tarih sırasıyla Buffer'da zamanlar (aynı anda en çok 10), belgeyi `onaylandi` (= Buffer'da sırada) yapar; yayınlananı `yayinlandi` yapar. `revize`, eksik dosya, geçersiz kampanya paylaşılmaz; saati geçen içerik geç paylaşılmaz, kullanıcıya yazılır. Panelde Onayla/Onayı geri çek, Onay bekleyenler ve Onaylananlar yok; tek filtre Sıradakiler. Onay kalktığı için her içerik sıraya konmadan önce kare kare kontrol edilir ("Bölüm N" yok, yazım, iddia, güvenli alan). Buffer `upload_asset` izni yok; medya `{image:{url}}` / `{video:{url}}` ile verilir ve çalışır.
- **Seri kartı**: "Paylaşılan: N" yazar ("Bugüne kadar" yok).
- **Seri kartı standart (24.12, öncekilerin yerine geçer)**: üst etiket yalnızca Aktif/Pasif; altında her kartta aynı sırada Paylaşılan · Sırada · Beğeni (puan yoksa "Beğeni: –"); uyarılar altta küçük yazı.
- **Seri kartı ikonları (24.12)**: ✎ düzenle ikonunun yanında çöp kutusu ikonu; silmek için iki dokunuş ("Sil?"). Alttaki yazılı Sil düğmesi yok.
- **Mesajlar kısa (24.12, önceki rapor biçiminin yerine geçer)**: Kullanıcının sözü: "bu kadar ayrıntılı cevap vermene gerek yok her cevapta firma yönetim paneli olsun". 1-3 cümle: ne yapıldı, varsa kullanıcıdan beklenen. Öğrenilen kural ve paylaşım takvimi yazılmaz (kullanıcı isterse yazılır). Son satır her zaman: "Firma Yönetim Paneli: https://claude.ai/artifact/SNMGUj4rrdLn2r7L9ovS7T".
- **Ayarlar kaydı (24.12)**: değişiklikler yazarken kendiliğinden kaydedilir (0,9 sn), ayrıca üstte Kaydet düğmesi ve durum yazısı var; sayfa aniden kapanınca da kaydeder. "+ Gün ekle" boş olan ilk günü önerir (eskiden Cumartesi ekleyip çakışma hatası veriyordu).
- **80 Beğeniler sayfası (24.12)**: Performans'ın yanında; ortalamalar + "Yanlış, sil" notları. İçerik üretmeden önce ayar/begeniler okunur, silinen notlar uygulanmaz.
- **Beğeni notunda Doğru (24.12)**: "Yanlış, sil" yanında "Doğru"; basınca not en alta gider, kesin tercih sayılır ve yeni puanlarda korunur.
- **Ayarlar düzeni (24.12)**: üstte firma adı + telefon, altında logo + maskot yan yana, altında küçük hizmet başlangıç tarihi; sonra dört düğme: Kampanya (içinde Kampanya bilgileri / serileri, seriler açık gelir), Marka renkleri, Çalışma saatleri (WhatsApp özeti de burada), Kurallar.
- **Logo/maskot düğmeleri (24.12)**: Değiştir ve Kaldır sürekli görünmez; görsele (ya da üstteki logoya) dokununca çıkar. Panel başlığı tek satır, logo solunda.
- **Ayarlar düzeni 2 (24.12, öncekinin yerine geçer)**: solda alt alta firma adı, telefon, küçük hizmet tarihi; sağda maskot. Logo Ayarlarda yok, yalnızca üst başlıktaki logoya dokunarak değişir.
- **Canlı düğmeler (24.12)**: seçili sekme turuncu, ana düğmeler mavi, Ayarlardaki dört düğme ayrı renkte. Ayarlar, Kampanya > Kampanya bilgileri açık olarak gelir.
- **3D yeşil düğmeler (24.12, "canlı düğmeler" renklerinin yerine geçer)**: tüm düğmeler 3D ve tek renk yeşil; her düğmeye ayrı renk verilmez.
- **Ayarlar firma alanları (24.12)**: firma adı, telefon, hizmet tarihi aynı: küçük gri başlık, ince kutu, aynı genişlik.
- **Düğme renkleri (24.12, son hâli)**: tıklanmayan tüm düğmeler dolu yeşil, seçili olan turuncu; siyah/koyu düğme yok.
- **Performans dönem düğmeleri (24.12)**: 30 gün, 90 gün, 1 yıl, Tümü, Yenile tek sırada.
- **81 Her Reels'e özel kapak (24.12)**: `python3 araclar/kapak_yap.py <sahne> <jpg>` + `gom`; sahneler reels/kapak/kapak.html. thumbnailOffset = medya[0].kapakMs (artık son 0,5 sn; 70. kuraldaki 1. sn karesinin yerine geçer). Panelde medya[0].kapak ikinci kare olarak görünür, paylaşılacak dosya değildir.
- **Yeni maskot adayı (24.12, SONRA ONAYLANDI, aşağıya bak)**: alev başlı 3D usta, marka/maskot-yeni (maskot.js eklemli model: poz(ad,t), yuz(); araclar/maskot_cek.py PNG çeker). Panelde ayar/maskotPoz belgesinden Marka renkleri altında görünür. Kullanıcı onaylamadan eski maskot DEĞİŞTİRİLMEZ; onaydan sonra eskisi panelden ve sıradaki içeriklerden çıkarılır, hepsinde yenisi kullanılır.
- **Maskot minyon (24.12)**: kullanıcı "minyon tipli olsun" dedi; maskot.js BOY .74, INCE .84, KAFA .8. İçeriklerde deneme gösterildi, kesin onay bekleniyor.
- **82 Otomatik takvim (24.12)**: planla() panelde (TAKVIM-PLANLA), test: araclar/takvim_test.js. ayar/plan {imza, bosluk}. Üretim sırası bosluk listesinden.
- **83 Keşfet ölçütleri (24.12)**: kurallar.json 83; ölçüm rakamları orada.
- **Maskot onaylandı (24.12)**: kullanıcı "Maskotu onayladım gerekli gördüğüm içeriklere ekle" dedi. marka/maskot artık yeni maskot (kırpılmış PNG); eskisi marka/maskot-eski, kullanılmaz. Tahmin et story'lerinde 1. karede tam-dusun, 2. karede tam-saskin (YANLIŞ) / tam-kutla (DOĞRU).
- **Reels kısaltma (24.12)**: 6 bilgi Reels'inde zayıf birer replik çıkarıldı (json `silinenReplik`), boşluk .1, kuyruk .35 sn → 19-22 sn; 6.-8. saniyede soru biçiminde alt yazı; son yazı "Yorum yaz ya da gönder". Repliklerin metni faster-whisper ile yerelde okunabilir (ses ffmpeg ile 16 kHz numpy verilir).
- **Boş günler (24.12)**: günü geçen boş gün (ayar/plan.bosluk) panel açılınca silinir, seriye ileride yeni gün ayrılır (`bosYenile`). Kartta "N gün sonra" yazar.
- **Instagram + web alanı (24.12, kural 84)**: Ayarlar sol sütunda ayar/sistem.instagram (@ yok) ve ayar/sistem.web; gerektiğinde veri buradan çekilir, sitedeki fiyat/iddia onaysız kullanılmaz.
- **Ayarlar sol sütun sıkı (24.12)**: 5 alan maskotla aynı yükseklikte (239 px, maskot 224 px); yeni alan eklenirse aralık açılmaz, maskot yüksekliği eşitlenir.
- **Panel düğmesi (24.12)**: yanıtların en altında panel linki metin olarak değil, yeşil düğme (show_widget, tek <a>, https://claude.ai/artifact/SNMGUj4rrdLn2r7L9ovS7T) olarak gönderilir.
- **Panel düğmesi yeri (24.12)**: düğme her yanıtın EN SONUNDA olur; metin önce (SendUserMessage) yazılır, düğmeden sonra metin eklenmez.
- **Panel kartı (24.12, deneniyor)**: yeşil düğme uygulamada "aç/iptal" sorduğu için yerine open_artifact kartı gönderilir (mesajın en sonunda). Kart da sorarsa kalın yazı linkine dönülür.
- **Panel kartı kesin (24.12)**: kullanıcı "yapıt" kartını kabul etti: her yanıtta metin önce SendUserMessage ile, en sonda open_artifact kartı; altına yazı linki konmaz.
- **85 (24.12) İçerik yalnızca çalışma saatlerinde**: "o saatler dışında içerik üretmek için token harcamasın". Pencere başına tek başlangıç (Cuma/Cmt/Paz/Pzt 02:21, Pazar 12:21); hedef gün sayısı ayar/sistem.pencereler[].kural içinden (Pzt 7, Cuma 10, Cmt 20, Paz 30), OTOMASYON.md içindeki sabit "30 gün" yerine geçer; limitte yeniden deneme ve ek görev yok. Tarih/saat taşıma ve Buffer zamanlama her saatte yapılabilir.
- **Bütün Eldaş görevleri saat içinde (24.12)**: "otomatik olarak bu saatler dışında token harcatmayın". Eldaş otomatik paylaşım 5 günde bir 07:37 yerine Pazartesi ve Cuma 05:11 (ikisi de pencere içinde). Yeni zamanlanmış görev yalnızca ayar/sistem.pencereler içine kurulur.
- **86 (24.12) Önce yarım kalan iş**: her otomatik çalışma önce panel veritabanında `ayar/yarim` {isler:[{is,nerede,sahip:pencere|ayri-gorev|kullanici,ne_zaman,t}]} okur; sahip=pencere olanları yeni içerikten önce bitirir, bitince siler; bitiremediğini nerede kaldığıyla ekler. Pazar öğlen sınırı 45 gün.
- **WhatsApp özeti RAFTA (24.12)**: kullanıcı "rafa kaldır, yarım iş gibi düşünme" dedi. Hatırlatma, yarım iş listesine ekleme ve kurulum yok; kullanıcı kendisi isterse yeniden açılır.
- **Paylaşım tarihlerini yenile düğmesi (24.12)**: üç seri sekmesinde özet kutusunun altında (`planElle`); otomatik yenileme de sürer. Hazır içerikleri nedensiz oynatmaz; yeni seri en erken 3 gün sonraki boş güne girer.
- **İçerik üret düğmeleri (24.12, "yenile" düğmesinin yerine geçti)**: seri sekmelerinde 1/2/3 haftalık, 1 aylık. Panel `ayar/uretim` {gun,t,durum:istendi|calisiyor|bitti|hata,ozet} yazar ve Claude Code Remote fire_trigger ile "Eldaş içerik üret (panel düğmesi)" görevini (trig_01PCt2dyDQM6DZUQPVT3jgLV, saati yok) başlatır; aralıkta boş gün/revize yoksa başlatmaz. Üst sayaçta "son içerik" = sıradaki en son içeriğin tarihi.
- **Durdur (24.12)**: üretim sürerken süre düğmelerinin altında yalnızca Durdur görünür; `ayar/uretim.durum="durdur"` yazar, görev her adımdan önce okuyup durur ve "durduruldu" yazar. Durdurulan iş yarım iş sayılmaz.
- **87 (24.12) Isıtmada kombi kazanır**: 22 Oca karuseli revizesi, "Kombi yensin ısıtmada". Klima–kombi ısıtma karşılaştırması berabere bitmez, kombi açık kazanır ve kutlanır; klima yalnızca yaz rauntunu alır. Klimanın gerçek üstünlüğü (tek oda, kısa süre) karar karesinde not olarak kalır; fatura/tasarrufta kombi üstün denmez (Aralık 2026 tarifeli Osmaniye hesabında verimli klima birim ısıda gazdan ucuz çıkıyor, verimi düşükse gaz ucuz: sabirgazetesi.com, 4.12.2026). Isı pompası karşılaştırmasına kendiliğinden uygulanmaz.
- **Montaj kareleri (27.12)**: ElevenLabs akışı am6Ak2pQjAOL2vxLH70R, Seedream 5.5 düzenleme 106, metinden üretim 82 kredi. Süre 19,5 sn, replikler tempo 1.12 (reels/ses/montaj-Nh); 3. aşamada soru yazısı; kapak reels/kapak/montaj.html?n=N.
- **UGC tarzı reklam Reels'i (27.12, ugc-1)**: çağrı "Ücretsiz keşif için arayın" + telefon ("linke tıklayın" denmez); usta eve galoşla girer; eski kombi sökülüp yere konur, yeni kombi yerden kaldırılıp asılır; yeni kombinin altında bağlantı seti/boru görünmez, üzerinde küçük Eldaş logosu olur; kapanış kısa, mutlu aile. Akış: Seedream 5.5 ile baş/son kareler → logo yerelde bindirilir (araclar/ugc_logo.py) → vidIQ MiniMax H3 4 sn, 768p, startFrameUrl + endFrameUrl (24 kredi) → hareketli karede yapay zekânın bozduğu logo yazısı izlenip gerçeğiyle değiştirilir (araclar/ugc_yazi.py) → kurulum araclar/ugc_kur.py. Yakın plan videoya çevrilmez, logolu kareden kamera yaklaşmasıyla yapılır (kredi harcamaz).
- **UGC-1 2. revize (27.12)**: eski kombinin altında da boru/bağlantı görünmez; sökülen eski kombi bir anda yok olmaz, usta kenara koyar ve iş bitene kadar (montaj + yakın plan) kenarda durur. Sahneler arası her nesnenin sürekliliği baş/son karelerde kontrol edilir. Eski kombi son kareye yerelde bindirildi (araclar/ugc_kenar.py). ElevenLabs minimax-h3 768p 5 sn = 909 kredi (indirimli); start_frame/end_frame portları creative_connect_flow_nodes ile bağlanır. Video r2: reels/ugc-1-r2.mp4.
- **Kapak (27.12)**: "Kapak biraz daha kurumsala yakın olsun" (HK-2). Yüzlü, kızgın, buz sarkıtlı çizim yerine lacivert zemin, normal harfli başlık, sade gerçekçi oda (kapak.html?ad=petekk). Hikâye/Teknik kapaklarında bu kurumsal görünüm esas alınır.
- **88–89 (27.12)**: petekler beyaz panel (K.petek yenilendi; hava Reels'i ve karusel dahil), petekli kapaklar kapak.html?ad=petekk|havak|vanak. UGC Tanıtım serisi (reels_seri/ugc-tanitim, ayda 1).
- **Panel gerçek izlenme (27.12)**: seri kartlarında Buffer ölçümleri (`ayar/izlenme.p[postId]={v,l,s,k}`), sekme açılınca 30 dk'da bir yenilenir. Oranlar izlenmeye bölünür. Nokta aynı türdeki serilerin ortalamasına göre. Geçme oranı Buffer'da yok; `ayar/izlenme.gecme[postId]` (yüzde) yazılırsa görünür. vidIQ'ya Instagram bağlanırsa vidiq_instagram_my_post_analytics skip rate veriyor (5 kredi/çağrı).
- **HK/DA çizim dili (27.12)**: "Çizimler biraz daha kurumsal olsun" (9 Oca, DA-hava). Açık gri-mavi çıtalı duvar, beyaz süpürgelik, açık meşe zemin; yüzsüz Damla ve hava kabarcığı; K.kombiKurumsal (alev penceresi yok, küçük siyah ekran); bakır boru, krom çerçeveli gösterge; etiketler Outfit ve normal harf ("TOK!", "PSSS" gibi çizgi roman sözleri yok). Maskot kalır. Yeni 3D bölümlerde bu dil esas alınır.

- **27.12 Kurumsal çizim (kural 90):** yüz/eldiven/karikatür yok. kit.js nesneleri (termo, damla, hava, vanaBas, kombi, disUnite, manometre) kurumsal; kapaklar `kurum()` düzeniyle; reklam Reels'i açık stüdyo + kaide.

- **28.12 revizeler**: 3D sahnelerde kombi gerçekçi yerinde (petekten yukarıda, duvarda göz hizasında) ve büyük çizilir (hava k5). Hayvan/eşya oranı mobilyaya göre gerçekçi olur (kedi kanepeden çok küçük). Tadilat sırası hikâyesi beğenilmedi → kombi bakımı hikâyesi.

- **28.12 UGC-1 r3**: ağır cihaz indirilirken çaba görünür (yüz, geriye yaslanma, dizden çökme, yavaş iniş). minimax-h3 768p 6 sn = 1.091 kredi. reels/ugc-1-r3.mp4.
- **28.12 MT-2 r2 (montaj)**: yıkık oda yerine normal boş ev; kombi sağdan gelir, matkapla sabitlenir, borular kombinin altından uzar, petek yerine oturur, sonunda salon. Montaj videolarında kurulum ön planda (kamera kombiye yaklaşır), gerçek ses efektleri (ElevenLabs sfx, tanesi 8 kredi). 4 kare yetti (400 kredi). Araç: araclar/montaj_kombi.py. Montaj serisinde yeni bölümler de normal evden başlar.

- **31.12 tesisat gerçekliği (kullanıcı kuralı)**: kombinin altındaki su ve petek boruları bakır değil **beyaz PPR**; gaz borusu kapı girişi tarafından **üst duvardan** gelir, kombinin sağından ya da solundan iner, **vana** takılır, ucundaki **sarı esnek boruyla** kombinin altına bağlanır. Yeni görsellerde ve MT-3'te de böyle çizilir. Borular araclar/montaj_kombi.py ile kodla çizilir (kredi harcamaz).

- **31.12 "Revizeleri yap" düğmesi**: panelde Sıradakiler'in yanında; ayar/uretim'e {gun: 0, kapsam: "revize"} yazıp üretim görevini hemen başlatır. O çalışmada yalnızca revizeler yapılır (kural 91).

- **31.12 UGC-1 r4 (kullanıcı kuralı)**: "Takarken kombiyi tek elde takamaz kolayca, çok az zorlansın kaldırırken". Kombi sökülürken olduğu gibi takılırken de ağırlığı görünür: iki elle ortadan kavranır, çömelip dizden kaldırılır, kalkarken bir an ağırlığa yenilip yeniden yüklenilir; tek elle ya da bir çırpıda duvara gitmez. Yeni takma sahnesi istenirken bu, hareket tarifine yazılır. Kredisiz çözüldü: ilk çekim B.mp4 (iki elle, dizden) + eski kombi katmanı (araclar/ugc_eski_kombi.py) + zaman eğrisi için ara kare (araclar/ara_kare.py) → reels/ugc/ham/B3.mp4, reels/ugc-1-r4.mp4. Yeniden üretmeden önce elde kalan eski çekimlere bakılır.

- **31.12 tesisat gerçekliği, 2. revize** (öncekinin yerine geçer, kural 92): Önce duvara baca deliği açılır, sonra kombi asılır. Kombinin altında dıştaki iki boru (en sol, en sağ) 25'lik beyaz PPR'dir ve peteğe gider; peteğe vanalarla bağlanır. Ortadaki iki boru 20'lik beyaz PPR'dir: evin sıcak suyu ve kombiye gelen soğuk su; duvardan çıkabilir. Kombinin 20 cm altında her borunun ayrı vanası vardır; bir 20'lik ve bir 25'lik filtre takılır. Gaz borusu siyahtır, kapı girişi tarafından üst duvardan gelir ve kombinin yanından iner; vanadan sonra yalnızca esnek boru sarıdır. Vana ve filtre çizimleri araclar/montaj_kombi.py içinde (suVana, filtre, petekVana).

- **31.12 UGC-1 r5 (kullanıcı kuralı, r4'teki zaman eğrisinin yerine geçer)**: "Yeni kombiyi kaldırırken garip davranıyor". Neden: kombi yerden kalktıktan sonra ~40 piksel geri iniyor, yarım saniye havada bekliyor, sonra yeniden yükseliyordu. Kural: kişi hareketinde geri sarma, havada bekletme ya da zıplama yapılmaz; kaldırma tek yönlü ve akıcıdır. Ağırlık yalnızca doğal işaretlerle verilir: iki elle kavrama, çömelme, yavaş kalkış (doğal hızın 0,65'i), yükseldikçe doğal hıza dönüş ve yüklenme sesi. Hız eğrisi araclar/ugc_zaman.py içinde (geriye giderse hata verir). Kurgudan sonra nesnenin dikey konumu kare kare ölçülür; yukarı giden nesne aşağı inmemelidir. reels/ugc/ham/B4.mp4, reels/ugc-1-r5.mp4, kredi yok.

- **31.12 tesisat gerçekliği, 3. revize (kural 92'ye eklendi)**: "Filtrelerin yönü ters ve filtreler beyaz plastik aynı şekilde, krom değil". Kombi altındaki filtreler (20'lik soğuk su, 25'lik petek dönüşü) borular gibi **beyaz plastik PPR**'dir: gövde, kol ve tırtıklı kapak beyaz; pirinç, krom ya da nikel filtre çizilmez. Yön akışa göre verilir: su bu iki hatta kombiye doğru yukarı aktığı için eğik kol **yukarı, kombiye doğru** bakar; gövdede küçük bir akış oku olur. Genel ders: yönü olan her tesisat parçasında (filtre, çekvalf, pompa) önce akış yönü belirlenir, parça ona göre çizilir. Çizim araclar/montaj_kombi.py `filtre`; reels/montaj-2-k5.mp4, kredi yok.

- **31.12 kombi mutfakta olur (kural 93)**: "Kombi genelde mutfakta olur, burası salon değil mutfak olsun" (MT-2). Kombi montajı anlatan görsel ve videolarda kombinin asıldığı oda **mutfaktır**: tezgâh, evye, ocak, fırın, mutfak masası; salon, koltuk, halı, sehpa olmaz. Yazı ve seslendirme de "mutfak" der. Petek mutfakta pencere altında kalabilir; dolap ve masa kombiyi, vanaları ve filtreleri kapatmaz. MT-4 planı da buna göre değişti. Üretim: tesisatı bitmiş oda karesi (reels/montaj-2b/2-tesisat.jpg) referans verilip yalnızca eşya ekletildi (Seedream 5.5, 106 kredi, kullanıcı onaylı); böylece borular birebir korunur. aspect_ratio **9:16** açıkça yazılır, yazılmazsa 16:9 gelir (bir deneme boşa gitti). Yapay zekânın kombiye ve fırına yazdığı sahte marka yazıları silinir (araclar/montaj_mutfak.py). reels/montaj-2-k6.mp4.
