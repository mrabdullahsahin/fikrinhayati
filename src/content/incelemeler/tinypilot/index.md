---
ad: "TinyPilot"
kisi: "Michael Lynch"
baslik: "Evde yaptığı 100 dolarlık cihazı yılda 1 milyon dolar gelire taşıdı, sonra 598.000 dolara sattı"
kisaBaslik: "598.000 dolara satıldı"
aciklama: "Michael Lynch’in evde yaptığı cihaz dört yılda 1 milyon dolar yıllık gelire ulaştı. Giderler, kâr, fiyat denemeleri ve satışın dökümü kaynaklarıyla."
tarih: 2026-12-28T15:00:00Z
kapak: "/images/posts/tinypilot-inceleme.jpg"
kunye:
  - { ad: "Ekip", deger: "Kurucuyla birlikte 7 kişi", tarih: "Şubat 2023", kaynak: "Michael Lynch", adres: "https://mtlynch.io/bootstrapped-founder-year-5/" }
  - { ad: "Çıkış", deger: "23 Temmuz 2020", tarih: "Temmuz 2020", kaynak: "Michael Lynch", adres: "https://mtlynch.io/tinypilot/" }
  - { ad: "Yıllık gelir", deger: "997.000 dolar, kârı 236.000", tarih: "2023", kaynak: "Michael Lynch", adres: "https://mtlynch.io/bootstrapped-founder-year-6/" }
  - { ad: "En iyi ayı", deger: "107.810 dolar satış", tarih: "Mart 2024", kaynak: "Michael Lynch", adres: "https://mtlynch.io/retrospectives/2024/04/" }
  - { ad: "Satış bedeli", deger: "598.000 dolar", tarih: "Nisan 2024", kaynak: "Michael Lynch", adres: "https://mtlynch.io/i-sold-tinypilot/" }
  - { ad: "Fiyat", deger: "399 dolardan başlıyor", tarih: "Aralık 2026", kaynak: "TinyPilot", adres: "https://tinypilotkvm.com/" }
  - { ad: "Büyüme", deger: "Blog yazısı, YouTube incelemeleri, Google reklamı", tarih: "Kasım 2022", kaynak: "Michael Lynch", adres: "https://mtlynch.io/retrospectives/2022/11/" }
  - { ad: "Araçlar", deger: "Raspberry Pi, Python, Ansible", tarih: "Temmuz 2020", kaynak: "Michael Lynch", adres: "https://mtlynch.io/tinypilot/" }
suzgec: { ekip: "ekip", model: ["tek-seferlik"], buyume: ["icerik", "sosyal", "reklam"] }
kisaAdlar: ["Fikir", "İlk satışlar", "Güvenlik sorunu", "Büyüme", "Kârsız yıllar", "Fiyat denemesi", "Kâra geçiş", "Tutmayan denemeler", "Satış", "Satıştan sonra", "Dersler", "Kaynaklar"]
grafikler:
  aylik:
    tur: "sutun"
    baslik: "Aylık satış 45 ayda 8.700 dolardan 107.800 dolara çıktı"
    alt: "Temmuz 2020 - Mart 2024, dolar"
    birim: "dolar"
    goster: ["Temmuz 2020", "Kasım 2022", "Mart 2024"]
    kaynak: "Kaynak: Michael Lynch’in aylık yazıları. Eylül 2020’den itibaren vergi ve kargo hariç. Ayların toplamı yıllık gelirden biraz düşük kalıyor."
    veri: [["Temmuz 2020", 8741], ["Ağustos 2020", 2951], ["Eylül 2020", 3636], ["Ekim 2020", 10176], ["Kasım 2020", 12313], ["Aralık 2020", 15358], ["Ocak 2021", 41993], ["Şubat 2021", 33061], ["Mart 2021", 19783], ["Nisan 2021", 28881], ["Mayıs 2021", 38768], ["Haziran 2021", 29446], ["Temmuz 2021", 23955], ["Ağustos 2021", 30191], ["Eylül 2021", 42234], ["Ekim 2021", 34928], ["Kasım 2021", 56626], ["Aralık 2021", 52225], ["Ocak 2022", 51067], ["Şubat 2022", 49027], ["Mart 2022", 65172], ["Nisan 2022", 43771], ["Mayıs 2022", 54844], ["Haziran 2022", 65598], ["Temmuz 2022", 56955], ["Ağustos 2022", 76082], ["Eylül 2022", 68640], ["Ekim 2022", 85834], ["Kasım 2022", 107223], ["Aralık 2022", 66092], ["Ocak 2023", 66421], ["Şubat 2023", 72585], ["Mart 2023", 83529], ["Nisan 2023", 82061], ["Mayıs 2023", 89569], ["Haziran 2023", 88378], ["Temmuz 2023", 79635], ["Ağustos 2023", 91670], ["Eylül 2023", 83380], ["Ekim 2023", 98897], ["Kasım 2023", 84055], ["Aralık 2023", 75198], ["Ocak 2024", 100009], ["Şubat 2024", 82517], ["Mart 2024", 107810]]
  yillik:
    tur: "cift"
    baslik: "Gelir iki yılda ikiye katlandı, kâr ancak 2023’te geldi"
    alt: "Dolar"
    diziler: ["Gelir", "Kâr"]
    kaynak: "Kaynak: Michael Lynch’in yıllık değerlendirmeleri. Bazı yılların kârını sonradan düzeltmiş, son yayımladığı rakamı aldık."
    veri: [["2021", 461770, 5349], ["2022", 811785, 10447], ["2023", 996976, 235568]]
---

TinyPilot, bir bilgisayarı başka bir bilgisayarın tarayıcısından yönetmeni sağlayan küçük bir cihaz. İşletim sistemi açılmasa bile çalıştığı için sunucu yöneten kişiler kullanıyor. Michael Lynch onu 2020’de evinde yaptı, 2024’te sattı ve arada ne kazandıysa her ay yayımladı.

## Sunucusunu masaya taşımaktan bıkmıştı

Lynch 2018’de Google’daki yazılımcılık işinden ayrılıp kendi işini kurmaya karar verdi. İlk iki yılda yaptığı işlerin hepsi zarar etti ([satış yazısı](https://mtlynch.io/i-sold-tinypilot/)).

Evinde ekranı ve klavyesi olmayan bir sunucusu vardı. Sunucu açılmadığında onu masasına taşıyıp bütün kabloları değiştirmesi gerekiyordu. Bu işi uzaktan yapan hazır cihazlar 500 ile 1.000 dolar arasındaydı. O da küçük ve ucuz bir bilgisayar olan Raspberry Pi ile 100 doların altında kendi cihazını yaptı ([ilk yazı](https://mtlynch.io/tinypilot/)).

## Dokuz kit dört saatte bitti

Nasıl yaptığını anlatan yazıyı 23 Temmuz 2020’de yayımladı. Yazının altında parçaları hazır kit olarak da satıyordu. Haftada bir iki kişi alır diye düşünmüştü. Elindeki dokuz kitin hepsi dört saatten kısa sürede satıldı ([2020 değerlendirmesi](https://mtlynch.io/bootstrapped-founder-year-3/)).

Yazı Hacker News’te birinci sıraya çıktı, ilk haftada 48.000 kişi okudu. Temmuz 52 satış ve 8.741 dolarla kapandı ([Ağustos 2020 yazısı](https://mtlynch.io/retrospectives/2020/08/)).

Lynch’in önceki yazıları da çok okunuyordu ama satış getirmiyordu, çünkü okurları yazılımcıydı ve o sırada bir diyet sitesi yürütüyordu. Bu kez yazıyı okuyan ile ürünü alacak olan aynı kişiydi.

## Bir okurun sorusu satışı durdurttu

Ağustosta kite yeni bir güç kablosu ekledi. Bir okur, bu kabloda akımın geriye doğru gidip gitmeyeceğini sordu. Gidebilirdi, yani cihaz bağlandığı bilgisayara zarar verebilirdi.

Lynch satışı durdurdu, kontrol için bir elektronik firması tuttu ve müşterilerini uyardı ([Eylül 2020 yazısı](https://mtlynch.io/retrospectives/2020/09/)). Sorunu çözen devre kartını sıfırdan ürettirmesi 26 gün sürdü ([Ekim 2020 yazısı](https://mtlynch.io/retrospectives/2020/10/)).

## Satışları inceleme videoları ve tek ürün büyüttü

[grafik: aylik]

**YouTube:** Kasım 2020’de Craft Computing kanalına bir cihaz gönderdi. Video ocakta çıkınca aylık satış 15.000 dolardan 42.000 dolara fırladı ([Şubat 2021 yazısı](https://mtlynch.io/retrospectives/2021/02/)). Kasım 2022’de Linus Tech Tips aslında bir rakibi anlatırken TinyPilot’tan söz etti. O ayın satışı 107.000 doları geçti ([Aralık 2022 yazısı](https://mtlynch.io/retrospectives/2022/12/)).

**Tek ürün:** Ekim 2021’de siteden ürün listesini kaldırdı, yalnızca en iyi modeli Voyager’ı bıraktı. Aylık gelir 20.000-30.000 dolardan 40.000-60.000 dolara çıktı. O aylarda yeni inceleme çıkmamıştı, Lynch artışı buna bağlıyor ([2021 değerlendirmesi](https://mtlynch.io/bootstrapped-founder-year-4/)).

**Reklam:** 2022’nin sonunda Google reklamlarına ayda 5.000 dolar veriyor, karşılığında yaklaşık 15.000 dolarlık satış alıyordu ([Kasım 2022 yazısı](https://mtlynch.io/retrospectives/2022/11/)).

## 812.000 dolar gelirden 10.000 dolar kaldı

[grafik: yillik]

Lynch kendine maaş vermiyordu, yani kâr ne kadarsa kazancı da o kadardı. 2022’de gelir yüzde 76 arttı, elinde neredeyse hiçbir şey kalmadı. Google yıllarından birikimi ve yatırım geliri olduğu için dayanabildi.

| Gider | 2022 | 2023 |
| --- | --- | --- |
| Parça ve malzeme | 324.140 | 358.457 |
| Maaşlar | 205.984 | 255.779 |
| Elektronik tasarımı | 124.643 | 23.427 |
| Reklam | 51.764 | 39.270 |
| Site ve marka tasarımı | 30.215 | 950 |
| Dışarıdan depo hizmeti | 0 | 28.321 |
| Kargo | 28.324 | 16.853 |

Tutarlar dolar, küçük kalemleri almadık ([2023 değerlendirmesi](https://mtlynch.io/bootstrapped-founder-year-6/)).

Paranın önemli bölümü çip krizine gitti. Parçalar piyasadan kalktıkça devre kartını yeniden tasarlatmak zorunda kalıyordu ([2022 değerlendirmesi](https://mtlynch.io/bootstrapped-founder-year-5/)).

Bir de site yenilemesi vardı. Üç sayfa için 15.000 dolar ve birkaç ay ayırmıştı. İş sekiz ay sürdü, 46.000 dolar tuttu. Lynch yazısına “46.000 dolarlık site yenilemesinden pişmanım” başlığını koydu ama satışların sonrasında yaklaşık yüzde 40 arttığını da ekledi ([tasarım yazısı](https://mtlynch.io/tinypilot-redesign/)).

## Aynı cihazı dört ayrı fiyatla denedi

2023’ün başında üretim siparişe yetişmiyordu. Talebi yavaşlatmak için fiyatı adım adım artırdı ve sonucu not etti:

| Fiyat | Gün | Günde satış | Günde gelir | Günde kâr |
| --- | --- | --- | --- | --- |
| 379 dolar | 22 | 5,0 | 1.895 | 1.220 |
| 399 dolar | 6 | 5,7 | 2.261 | 1.496 |
| 429 dolar | 29 | 4,6 | 1.953 | 1.338 |
| 499 dolar | 23 | 3,3 | 1.671 | 1.219 |

En pahalı ve en ucuz fiyat aynı kârı getirdi. 399 dolarda karar kıldı, kendisi de bu denemenin yalnızca altı gün sürdüğünü belirtiyor ([Mayıs 2023 yazısı](https://mtlynch.io/retrospectives/2023/05/)).

## Yeni özellik eklemeyi bırakınca kâr etti

2023’te kâr 236.000 dolara çıktı, bir önceki yılın 20 katından fazla. Lynch iki neden öne çıkarıyor ([2023 değerlendirmesi](https://mtlynch.io/bootstrapped-founder-year-6/)):

- **Metal kasa:** O güne kadar kasaları yedi üç boyutlu yazıcıyla kendileri basıyordu. Metal kasaya geçince satış da müşterinin ödemeye razı olduğu fiyat da arttı.
- **Tasarımı dondurmak:** Donanımı sürekli yenilemekten vazgeçti, elektronik gideri 100.000 dolar azaldı.

Aynı yıl önce kargoyu bir depoya, sonra üretimi bir fabrikaya devretti. Bunu hızlandıran bir su baskını oldu. Şubatta ofisin yanındaki odada yangın söndürme sistemi patladı. Bütün stok o küçük ofisteydi ve şans eseri ıslanmadı ([Mart 2023 yazısı](https://mtlynch.io/retrospectives/2023/03/)).

Bir not: Lynch’in tablosunda gelirden gideri çıkarınca yaklaşık 220.000 dolar kalıyor, kendisi kârı 236.000 olarak veriyor. Farkı açıklamamış.

## Yıllık lisans satamadı

Baştan beri planı, cihazı bir kez satıp yazılım lisansını her yıl yenilemekti. Ama lisansın süresini denetleyen bölümü hiç yazmadı, müşteriler de süreleri dolduğu hâlde güncelleme almayı sürdürdü.

Nisan 2023’te bir güncellemeyi yalnızca lisansı geçerli olanlara verdi. Üç ayda 55 kişi yeniledi. Süresi dolmuş yaklaşık 2.500 cihaz vardı, yani yenileyenler yüzde 2,2’de kaldı ([Ağustos 2023 yazısı](https://mtlynch.io/retrospectives/2023/08/)). Otomatik yenileme de denemek istedi, sitesine uyan bir ödeme aracı bulamadı ([Eylül 2023 yazısı](https://mtlynch.io/retrospectives/2023/09/)).

## Neden sattı, eline ne geçti?

Lynch kod yazmayı özlemişti, günleri altı kişiyi ve tedarikçileri yönetmekle geçiyordu. Eşiyle çocuk sahibi olmak da istiyorlardı. TinyPilot’ın uyanık olduğu zamanın yüzde 40’ını, stresinin yüzde 90’ını aldığını yazıyor.

Kolay satılmadı. Ekim 2022’de başvurduğu ilk aracı kurum, gelirin yüzde 98’i iki üründen geldiği için işi almadı. Bir şirket 150.000 dolar nakit, bir yıl maaşlı iş ve kârdan pay önerdi, onu da Lynch geri çevirdi. Sonunda bir konferansta tanıştığı Quiet Light aracılığıyla, kurumsal hayattan bıkmış Scott adlı bir alıcı buldu.

| Satışın dökümü | Dolar |
| --- | --- |
| Satış bedeli | 598.000 |
| Aracı komisyonu | 88.900 |
| Avukat | 18.297 |
| Lynch’e kalan | 490.803 |

Bedel yıllık kârın 2,4 katıydı ve tamamı peşin ödendi. Dört yılda, satış dâhil, TinyPilot’tan toplam 920.000 dolar kazandı. Yani kazancının yarısından fazlası satış gününde geldi ([satış yazısı](https://mtlynch.io/i-sold-tinypilot/)).

İmzaya giden inceleme üç ay sürdü ve bu dönemde zamanının yarısını aldı. Bir daha satarsa peşin parası olan alıcıya indirim yapmayı düşünüyor, çünkü banka kredisi hem süreyi hem avukat masrafını artırmış. Devir ise kolay geçti. Bütün işler yazılı olduğu için 80 saatlik danışmanlık hakkının yalnızca 25 saati kullanıldı ([satıştan çıkardığı dersler](https://mtlynch.io/lessons-from-my-first-exit/)).

## TinyPilot şimdi ne durumda?

Ekibin tamamı yeni sahibiyle çalışmayı kabul etti ([TinyPilot forumu](https://forum.tinypilotkvm.com/-987/what-to-expect-now-that-company-has-been-sold)). Şirket bugün 399 dolardan başlayan Voyager 3’ü satıyor ([TinyPilot](https://tinypilotkvm.com/)). Satıştan sonraki geliri açıklanmadı.

Rekabet ise değişti. Lynch başladığında rakipler ondan kat kat pahalıydı, şimdi çoğu ondan ucuz:

| Cihaz | Fiyat |
| --- | --- |
| TinyPilot Voyager 3 | 399 dolar |
| PiKVM V4 Mini | 275 dolar |
| JetKVM | 103 dolar |
| GL.iNet Comet | 99,99 dolar |
| JetKVM Mini | 39 dolar |

Fiyatlar [ComputingForGeeks](https://computingforgeeks.com/best-ip-kvm-homelab/) karşılaştırmasından, Aralık 2026. Aynı yazı TinyPilot’ı destek ve garanti arayan şirketlere öneriyor.

Lynch yazılımcılar için bir yazarlık kitabı hazırladı ve Ekim 2026’da çıkardı ([Ekim 2026 yazısı](https://mtlynch.io/retrospectives/2026/10/)). 2025’te toplam geliri 16.300, kârı 8.200 dolardı. Yine de o yılı, kendi işini kurduğundan beri en sevdiği yıl olarak anlatıyor ([2025 değerlendirmesi](https://mtlynch.io/bootstrapped-founder-year-8/)).

## Bu hikâyeden ne çıkar?

- **Yazını okuyanla ürününü alacak kişi aynı olsun.** Lynch’in eski yazıları da on binlerce kişiye ulaşıyordu, satışı ürünle okur örtüşünce geldi.
- **Az seçenek daha çok satabilir.** Ürün listesini kaldırdıktan sonra aylık gelir yaklaşık ikiye katlandı.
- **Gelire bakıp aldanma.** 812.000 dolarlık yıldan 10.000 dolar kaldı. Donanımda parça, maaş ve tasarım gideri satışla birlikte büyüyor.
- **Fiyatı ölçerek belirle.** 379 ile 499 dolar aynı günlük kârı getirdi. Bunu denemeden bilemezdi.
- **Sensiz yürüyen iş daha kolay satılır.** Stresini azaltmak için yaptıkları, yani yazılı süreçler ve dışarı verilen üretim, alıcının da işine yaradı.
- **Yıllık ödemeyi en baştan kur.** Üç yıl bedava güncelleme alan müşterinin yalnızca yüzde 2,2’si sonradan ödedi.

## Kaynaklar

- [I Sold TinyPilot, My First Successful Business](https://mtlynch.io/i-sold-tinypilot/), Michael Lynch, 29 Mayıs 2024
- [Lessons from my First Exit](https://mtlynch.io/lessons-from-my-first-exit/), Michael Lynch, 13 Kasım 2024
- [TinyPilot: Build a KVM Over IP for Under $100](https://mtlynch.io/tinypilot/), Michael Lynch, 23 Temmuz 2020
- [My Third Year as a Solo Developer](https://mtlynch.io/bootstrapped-founder-year-3/), Michael Lynch, 1 Şubat 2021
- [My Fourth Year as a Bootstrapped Founder](https://mtlynch.io/bootstrapped-founder-year-4/), Michael Lynch, 1 Şubat 2022
- [My Fifth Year as a Bootstrapped Founder](https://mtlynch.io/bootstrapped-founder-year-5/), Michael Lynch, 10 Şubat 2023
- [My Sixth Year as a Bootstrapped Founder](https://mtlynch.io/bootstrapped-founder-year-6/), Michael Lynch, 16 Şubat 2024
- [My Eighth Year as a Bootstrapped Founder](https://mtlynch.io/bootstrapped-founder-year-8/), Michael Lynch, 3 Şubat 2026
- [I Regret My $46k Website Redesign](https://mtlynch.io/tinypilot-redesign/), Michael Lynch, 21 Temmuz 2022
- [Aylık yazılar](https://mtlynch.io/retrospectives/), Michael Lynch, Ağustos 2020 - Ekim 2026
- [Yeni sahibinin açıklaması](https://forum.tinypilotkvm.com/-987/what-to-expect-now-that-company-has-been-sold), TinyPilot forumu, 5 Haziran 2024
- [JetKVM vs PiKVM vs NanoKVM](https://computingforgeeks.com/best-ip-kvm-homelab/), ComputingForGeeks, 27 Aralık 2026’daki hâliyle
- [TinyPilot](https://tinypilotkvm.com/), 28 Aralık 2026’daki hâliyle
