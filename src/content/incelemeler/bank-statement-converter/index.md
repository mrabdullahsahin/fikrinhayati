---
ad: "Bank Statement Converter"
kisi: "Angus Cheng"
baslik: "Banka dökümünü Excel’e çeviren site ayda 40.000 dolara ulaştı, şimdi yeni abone bulmakta zorlanıyor"
kisaBaslik: "Ayda 40.000 dolara ulaştı, şimdi düşüyor"
aciklama: "Tek kişinin yürüttüğü site ayda 40.000 dolara ulaştı, sonra yeni aboneler azaldı. Reklam gideri, fiyatlar ve iptal nedenleri kaynaklarıyla."
tarih: 2026-12-28
kapak: "/images/posts/bank-statement-converter-inceleme.jpg"
kunye:
  - { ad: "Ekip", deger: "1 kişi", tarih: "Temmuz 2025", kaynak: "Starter Story", adres: "https://www.starterstory.com/angus" }
  - { ad: "Çıkış süresi", deger: "Yaklaşık 1 hafta", tarih: "Nisan 2021", kaynak: "Founder Reports", adres: "https://founderreports.com/interview/bank-statement-converter/" }
  - { ad: "Aylık düzenli gelir", deger: "40.000 dolar", tarih: "Temmuz 2025", kaynak: "Starter Story", adres: "https://www.starterstory.com/angus" }
  - { ad: "Aylık gider", deger: "Yaklaşık 1.000 dolar", tarih: "Temmuz 2025", kaynak: "Starter Story", adres: "https://www.starterstory.com/angus" }
  - { ad: "Müşteri", deger: "Yaklaşık 1.000 kişi ödüyor", tarih: "Temmuz 2025", kaynak: "Starter Story", adres: "https://www.starterstory.com/angus" }
  - { ad: "Büyüme", deger: "Google araması", tarih: "Temmuz 2025", kaynak: "Starter Story", adres: "https://www.starterstory.com/angus" }
  - { ad: "Araçlar", deger: "Kotlin, Next.js, AWS, Netlify, Stripe", tarih: "Temmuz 2025", kaynak: "Starter Story", adres: "https://www.starterstory.com/angus" }
suzgec: { ekip: "tek", model: ["abonelik"], buyume: ["icerik", "reklam"] }
kisaAdlar: ["Fikir", "Reklam dönemi", "Büyüme", "Fiyatlandırma", "Teknik zorluk", "Tutmayan denemeler", "Düşüş", "İptal nedenleri", "Bundan sonrası", "Dersler", "Kaynaklar"]
grafikler:
  reklam:
    tur: "cift"
    baslik: "Reklam her ay satıştan pahalıya geldi"
    alt: "2021, dolar"
    diziler: ["Reklam gideri", "Satış"]
    bolen: 7.8
    kaynak: "Kaynak: Angus Cheng’in kitabı. Hong Kong doları, 1 dolar = 7,8 HKD ile çevrildi."
    veri: [["Nisan", 1110, 0], ["Mayıs", 5700, 791], ["Haziran", 8150, 1246], ["Temmuz", 10800, 2397], ["Ağustos", 10200, 1829], ["Eylül", 2760, 2057]]
  gelir:
    tur: "sutun"
    baslik: "Aylık düzenli gelir 32 ayda 18.000 doları geçti"
    alt: "Ay sonu, dolar"
    birim: "dolar"
    bolen: 7.8
    goster: ["Temmuz 2021", "Aralık 2022", "Şubat 2024"]
    kaynak: "Kaynak: Angus Cheng’in kitabı. Hong Kong doları, 1 dolar = 7,8 HKD ile çevrildi."
    veri: [["Temmuz 2021", 569], ["Ağustos 2021", 984], ["Eylül 2021", 1607], ["Ekim 2021", 2422], ["Kasım 2021", 3282], ["Aralık 2021", 4612], ["Ocak 2022", 6974], ["Şubat 2022", 9040], ["Mart 2022", 11049], ["Nisan 2022", 13184], ["Mayıs 2022", 15792], ["Haziran 2022", 16811], ["Temmuz 2022", 18139], ["Ağustos 2022", 21701], ["Eylül 2022", 37521], ["Ekim 2022", 40730], ["Kasım 2022", 43914], ["Aralık 2022", 48959], ["Ocak 2023", 50408], ["Şubat 2023", 57820], ["Mart 2023", 63053], ["Nisan 2023", 72489], ["Mayıs 2023", 74452], ["Haziran 2023", 74294], ["Temmuz 2023", 76392], ["Ağustos 2023", 83218], ["Eylül 2023", 91448], ["Ekim 2023", 98979], ["Kasım 2023", 107747], ["Aralık 2023", 109979], ["Ocak 2024", 126130], ["Şubat 2024", 142338]]
  abone:
    tur: "sutun"
    baslik: "Aylık yeni abone sayısı 191’den 45’e indi"
    alt: "2026. Yazı 28 Ağustos’ta yayımlandığı için ağustos eksik olabilir."
    birim: "yeni abone"
    kaynak: "Kaynak: Angus Cheng’in 28 Ağustos 2026 tarihli yazısı."
    veri: [["Oca", 191], ["Şub", 184], ["Mar", 173], ["Nis", 157], ["May", 128], ["Haz", 95], ["Tem", 78], ["Ağu", 45]]
---

Bank Statement Converter tek bir iş yapıyor: PDF olarak gelen banka dökümünü Excel tablosuna çeviriyor. Angus Cheng siteyi Hong Kong’dan tek başına yürütüyor.

## Fikir kendi hesabını yaparken çıktı

Cheng 2020’nin sonunda işinden ayrıldı ve birikiminin ne kadar yeteceğini görmek istedi. Bankası ona geçmiş hareketlerini yalnızca PDF olarak verebiliyordu. Verileri çeken küçük bir program yazdı, sonra bunu başkalarının da kullanabileceği bir siteye çevirdi ([Founder Reports](https://founderreports.com/interview/bank-statement-converter/)).

İlk sürümü bir arkadaşıyla yaklaşık bir haftada çıkardı. İlk sürümde kayıt, ödeme ve önizleme yoktu. Yalnızca dosyayı yükleyip sonucu alıyordun ([Starter Story](https://www.starterstory.com/stories/bankstatementconverter)). Arkadaşı kısa süre sonra ayrıldı, Cheng tek başına devam etti.

Reklamlar 17 Nisan 2021’de başladı. İlk ödeme mayıs ortasında geldi, üstelik Cheng bunu müşteri hata bildirince fark etti ([Cheng’in kitabı](https://bankstatementconverter.com/book/)).

## İlk müşteriler reklamdan geldi ama reklam para kazandırmadı

İlk kullanıcıları Google arama reklamları getirdi. Altı ayda reklama yaklaşık 5.000 dolar harcadı, aynı sürede yaklaşık 1.070 dolarlık satış yaptı.

[grafik: reklam]

Eylülün sonunda reklamı kapattı ve işi bırakmayı düşündü. O günlerde kahve içtiği bir aile dostu uygulamayı beğenmedi, bankadaki işine dönmesini söyledi. Cheng bu konuşmanın kendisini devam etmeye ittiğini yazıyor ([Angus Cheng](https://bankstatementconverter.com/blog/posts/2022-02-25-zero-to-one-thousand-mrr/)).

Reklamsız geçen ilk ayda satış azalmadı, arttı. Günlük ziyaret 150’den 30’a düşmüştü ama gelenler artık siteyi aramada kendisi buluyordu ([Founder Reports](https://founderreports.com/interview/bank-statement-converter/)).

## Büyüme: blog, abonelik ve tek bir büyük müşteri

Aylık düzenli gelir Şubat 2022’de 1.000 doları, eylülde 4.000 doları geçti ([Angus Cheng](https://bankstatementconverter.com/blog/posts/2022-09-20-plumping-mrr-from-1000-to-4000-usd/)).

[grafik: gelir]

**Blog dolaylı yoldan işe yaradı.** Bellek kullanımını nasıl azalttığını anlattığı yazı Hacker News’un ana sayfasına çıktı. Oradan ödeyen müşteri gelmedi. Yazının kazandırdığı bağlantılar ise siteyi Google’da yukarı taşıdı ([Angus Cheng](https://bankstatementconverter.com/blog/posts/2022-02-25-zero-to-one-thousand-mrr/)).

**Büyük müşteri ürünü de geliştirdi.** 2022 yazında bir finans teknolojisi şirketi çok sayıda belgeyi çevirmek istedi. Bu müşteri için 36 banka biçimine ayrı kod gerekiyordu. Toplam aylık gelir temmuzdan ağustosa yaklaşık 2.500 dolardan 8.000 dolara çıktı ([Cheng’in kitabı](https://bankstatementconverter.com/book/)).

**Desteği kendisi verdi.** İlk iki yıl gelen e-postaları, gece üçte bile olsa hemen cevapladığını söylüyor ([Starter Story](https://www.starterstory.com/angus)). Taranmış belge desteğini de sert bir eleştiri yazan müşteri sayesinde ekledi ([Founder Reports](https://founderreports.com/interview/bank-statement-converter/)).

## Fiyatlandırmayı 14 ayda dört kez değiştirdi

| Tarih | Fiyat |
| --- | --- |
| Mayıs 2021 | Tek seferlik kredi paketi |
| Temmuz 2021 | Üç ayda bir 20 dolar, sınırsız |
| Ekim 2021 | Ayda 14,99 ya da yılda 89,99 dolar |
| Nisan 2022 | Kurumsal: ayda 45 ya da yılda 270 dolar |
| Temmuz 2022 | Kullanıma göre üç paket |

Kredi satmayı bırakıp aboneliğe geçince satın alanların oranı belirgin biçimde arttı ([Angus Cheng](https://bankstatementconverter.com/blog/posts/2022-02-25-zero-to-one-thousand-mrr/)). Fiyat geçmişi [kitabından](https://bankstatementconverter.com/book/). Mart 2024’te ayda 30 dolara 400, 99 dolara 4.000 sayfa çevrilebiliyordu ([Founder Reports](https://founderreports.com/interview/bank-statement-converter/)).

## İşin zor yanı: Her banka ayrı bir biçim kullanıyor

Cheng başta tek bir yöntemin bütün dökümlere yeteceğini düşündü. Sonra her banka için ayrı kod yazmanın çok daha doğru sonuç verdiğini gördü ([Founder Reports](https://founderreports.com/interview/bank-statement-converter/)). Program önce bankayı tanıyor, o bankaya özel kodu çalıştırıyor. Tanımadığı dökümde genel yönteme geçiyor ([Starter Story](https://www.starterstory.com/stories/bankstatementconverter)).

Taranmış belgeler ayrıca metin tanıma istiyor. Gelirin 10.000 dolara ulaştığı dönemde aylık 770 dolarlık giderin 638 doları yalnızca bu hizmete gidiyordu ([Indie Hackers](https://www.indiehackers.com/post/hitting-10k-mrr-on-autopilot-and-buying-a-house-with-cold-hard-cash-a-peek-at-an-indie-hackers-finances-6e0626a497)).

## Denedi, tutmadı

| Deneme | Sonuç |
| --- | --- |
| Tanımadığı kişilere 1.000’den fazla e-posta | 1 abonelik, kapatılan bir Google hesabı |
| “Sosyal medyada paylaş” düğmeleri | 32 tıklama, 1 kayıt, 0 gelir |
| “Arkadaşını getir” programı | 1 haftalık iş, 45 kişi kullandı |
| İnternetsiz çalışan masaüstü sürümü | Kimse istemedi |

İlk ve son satır [Starter Story](https://www.starterstory.com/stories/bankstatementconverter) yazısından, diğerleri Cheng’in [kitabından](https://bankstatementconverter.com/book/).

## Şubat 2026’dan beri düşüyor

Cheng ağustosta yazdığı yazıda işin şubatta zirveyi gördüğünü anlattı. O günden ağustosa gelir yüzde 24, aylık düzenli gelir yüzde 12 azalmıştı. İptal oranı hemen hemen aynıydı, azalan yeni müşteriydi ([Angus Cheng](https://bankstatementconverter.com/blog/posts/2026-08-28-business-is-dying/)).

[grafik: abone]

Kesin nedeni bilmediğini söylüyor ama üç tahmini var:

- **Ücretsiz yapay zekâ araçları:** Birkaç sayfalık döküm için yeterli olduklarını düşünüyor. Yüzlerce sayfada yavaş ve pahalı kalıyorlar.
- **Yeni rakipler:** Gelirini herkese açık paylaşınca birçok kişinin benzer araçlar yaptığını söylüyor. Eylül 2025’te paylaşmayı bıraktı.
- **Daha iyi bir ürün:** Rakiplerden birinin onu geçmiş olabileceğini de kabul ediyor.

## Ayrılanlara nedenini sordu

Eylülde, aboneliğini iptal edenlere kendi adresinden düz metin e-posta göndermeye başladı. 42 kişi cevap verdi ([Angus Cheng](https://bankstatementconverter.com/blog/posts/2026-09-21-why-are-people-canceling/)):

| Neden | Kişi |
| --- | --- |
| Tek seferlik işti | 21 |
| Kredisi var, gerekince yeniden abone olacak | 11 |
| Artık yapay zekâ kullanıyor | 3 |
| Sonuç yeterince iyi değildi | 2 |
| QuickBooks aynı işi yapmaya başladı | 2 |
| Destek geç cevap verdi | 1 |
| Fiyat yüksekti | 1 |
| Claude ile kendi aracını yaptı | 1 |

Yani cevap verenlerin çoğu üründen şikâyetçi değildi, işi bitmişti. Birçoğu siteyi vergi döneminde kullanıyordu.

## Şimdi ne yapacak?

Cheng 2017’de geliri hızla yükselen bir oyun yapmış, üzerine düşmeyince geliri erimişti. Bu kez çalışmayı bırakmayacağını yazıyor. Ağustos ve eylül yazılarında anlattığı planlar arasında şunlar var:

- Aboneliğini yenileyene daha çok kredi vermek
- QuickBooks gibi muhasebe programlarına altyapısını sunmak
- Taranmış belgeleri hızlandırmak
- Hong Kong’da tramvay ve otobüs reklamı denemek

## Bu hikâyeden ne çıkar?

- **Kendi derdin iyi bir başlangıç.** İlk program tek bir kişinin işini görüyordu. Temmuz 2025’e kadar siteyi 75.000 kişi kullandı.
- **Masrafını çıkarmayan reklamı kesmek işi bitirmeyebilir.** Reklam talebin olduğunu gösterdi, büyüme sonradan aramadan geldi.
- **Elle yapılan sıkıcı iş ürünü ayırabilir.** Her bankaya ayrı kod yazmak yavaştı ama sonucu iyileştiren de buydu.
- **Tek seferlik ihtiyaca abonelik satmak zor.** Cevap verenlerin yarısı işini bitirip gitmişti.
- **Aylık düzenli gelir sorunu geç gösterir.** Şubattan ağustosa yeni abone sayısı dörtte bire inerken bu gelir yalnızca yüzde 12 azaldı.
- **Rakamlarını paylaşmanın bedeli olabilir.** Cheng’e göre dikkat çekti ama müşteriden çok rakip getirdi.

## Kaynaklar

- [Bank Statement Converter Book](https://bankstatementconverter.com/book/), Angus Cheng, Nisan 2021-Şubat 2024 arası aylık rakamlar
- [Getting to $1000 MRR in ten months](https://bankstatementconverter.com/blog/posts/2022-02-25-zero-to-one-thousand-mrr/), Angus Cheng, 25 Şubat 2022
- [Plumping MRR from $1000 to $4000 USD](https://bankstatementconverter.com/blog/posts/2022-09-20-plumping-mrr-from-1000-to-4000-usd/), Angus Cheng, 20 Eylül 2022
- [My business is dying](https://bankstatementconverter.com/blog/posts/2026-08-28-business-is-dying/), Angus Cheng, 28 Ağustos 2026
- [Why are People Cancelling?](https://bankstatementconverter.com/blog/posts/2026-09-21-why-are-people-canceling/), Angus Cheng, 21 Eylül 2026
- [Indie Hackers yazısı](https://www.indiehackers.com/post/hitting-10k-mrr-on-autopilot-and-buying-a-house-with-cold-hard-cash-a-peek-at-an-indie-hackers-finances-6e0626a497), 6 Eylül 2023
- [Starter Story yazılı röportajı](https://www.starterstory.com/stories/bankstatementconverter), 23 Kasım 2023
- [Founder Reports röportajı](https://founderreports.com/interview/bank-statement-converter/), 4 Mart 2024
- [Starter Story videosu](https://www.starterstory.com/angus), 20 Temmuz 2025
