---
title: "Ayakapp"
meta_title: ""
description: “Ayakkabı Arama ve Fiyat Karşılaştırma Uygulaması”
date: 2026-12-28
image: "/images/posts/ayakapp-fikrin-hayati-roportaji-burak-sozmen.jpg"
categories: ["SaaS"]
authors: ["Abdullah Sahin"]
tags: ["fikrin hayatı", "girisimcilik", "ayakapp", "burak sozmen"]
draft: false
---

##### Ayakapp nasıl ortaya çıktı?

Ben Burak Sözmen, yazılım geliştiricisiyim. Ayakapp fikrinin çıkış noktası aslında günlük hayatta sürekli yaşadığım bir problem: 48,5 numara ayakkabı giyiyorum.

Ayakkabı almak istediğimde mağazaların internet sitelerini açıp bir model beğeniyor, sonra beden seçeneklerine bakıyordum. Kendi numaramı göremezsem başka bir siteye geçip aynı işlemi baştan yapıyordum. Bir ürünün satışta olması, benim onu kendi numaramda satın alabileceğim anlamına gelmiyordu. Fiyatı uygun olan bir ayakkabıyı bulsam bile numaram yoksa bütün araştırmanın benim için anlamı kalmıyordu.

Bir yazılımcı olarak önce kendim için basit bir çözüm geliştirdim. Kendi numaramdaki ayakkabıları farklı mağazalarda takip eden bir WhatsApp otomasyonu yaptım. Amacım her gün aynı aramaları tekrar tekrar gerçekleştirmek zorunda kalmamaktı. Sistemin aramayı benim yerime yapmasını istiyordum.

Bu ihtiyacı kendi başıma yaşamadığımı fark ettim. Büyük ve küçük numaralarda ayakkabı giyen insanlar da benzer sorunlarla karşılaşabiliyor. Üstelik yaygın numaraları kullanan kişiler için bile farklı mağazalardaki fiyatları ve stokları karşılaştırmak zaman alabiliyor. Böylece kişisel bir otomasyon, daha kapsamlı bir ürünün başlangıcı oldu.

##### Kendi ihtiyacımı çözmekten bir ürün geliştirmeye

Kendiniz için bir yazılım geliştirmekle başkalarının kullanabileceği bir ürün geliştirmek arasında önemli bir fark var. Kişisel bir araçta neyi aradığınızı, hangi mağazaları takip etmek istediğinizi ve sonuçların nasıl görünmesi gerektiğini biliyorsunuz. Her şeyi kendi ihtiyaçlarınıza göre şekillendirebiliyorsunuz.

Herkese açık bir hizmet geliştirdiğinizde ise bu varsayımların çoğu değişiyor. Kullanıcının ayakkabı numarası, bütçesi, tercih ettiği markalar ve kategoriler farklı olabiliyor. Kimi kullanıcı model adıyla ararken kimi kullanıcı yalnızca bir fotoğrafa sahip olabiliyor.

Ayakapp'ı geliştirirken temel amacı belirgin tutmaya çalıştım: Kullanıcının aradığı ayakkabıyı daha kolay bulmasını sağlamak.

Bugün, Aralık 2026 itibarıyla Ayakapp 126 mağazanın ürünlerini bir araya getiriyor. Kullanıcılar ayakkabıları numara, marka, kategori ve fiyat gibi ölçütlerle filtreleyebiliyor; farklı mağazalardaki seçenekleri karşılaştırabiliyor.

Ayakapp bir ayakkabı mağazası değil. Biz kullanıcının satın alma kararından önceki arama ve karşılaştırma sürecini kolaylaştırıyoruz. Satın alma işlemi kullanıcının tercih ettiği mağazanın kendi internet sitesinde gerçekleşiyor.

Bu ayrım, ürünün teknik tasarımından kullanıcı deneyimine kadar birçok kararı etkiliyor. Bizim işimiz mağazanın yerine satış yapmak değil; farklı yerlerdeki bilgileri kullanıcının anlayabileceği, işe yarar bir biçimde karşısına çıkarmak.

##### En önemli teknik zorluk: Aynı ürünü tanımak

E-ticaret sitelerinde aynı ürün her zaman aynı isimle yayınlanmıyor. Bir mağaza marka ve model adını kullanırken başka bir mağaza ürün kodunu, renk bilgisini veya hedeflediği kullanıcı grubunu başlığa ekleyebiliyor.

Örneğin bir ayakkabı bir yerde yalnızca model adıyla, başka bir yerde marka, model, renk ve ürün kodu birlikte kullanılarak listelenebilir. İki ürünün başlıklarının benzer olması aynı ürün olduklarını garanti etmiyor. Tam tersine, isimleri farklı görünen iki ürün aslında aynı modelin aynı renk seçeneği olabiliyor.

Bu durum fiyat karşılaştırma platformu geliştirirken önemli bir problem oluşturuyor. Eğer iki farklı ürünü yanlışlıkla aynı ürün olarak değerlendirirseniz kullanıcı yanıltıcı bir fiyat karşılaştırmasıyla karşılaşabilir. Aynı ürünü ayrı ürünler olarak değerlendirirseniz bu sefer kullanıcının bütün mağaza seçeneklerini birlikte görmesini engellemiş olursunuz.

Bu nedenle ürün isimlerinin yanında model kodlarını, marka bilgilerini ve ürünün ayırt edici özelliklerini birlikte değerlendirmek gerekiyor.

Benzerlik ile eşitlik arasındaki fark özellikle önemli. Görünüşü birbirine benzeyen iki ayakkabı aynı ürün olmak zorunda değil. Üreticinin aynı model serisinde farklı özelliklere sahip ürünleri bulunabiliyor. Ürünleri otomatik gruplandırırken yalnızca ortak kelimelere bakmak yeterli olmuyor.

Yazılımın yaptığı işlemin çok sayıda üründe otomatik olarak çalışabilmesi, doğruluk konusundaki sorumluluğu ortadan kaldırmıyor. Aksine, küçük bir veri hatası birçok sonuca yansıyabildiği için kontrol etmek daha önemli hale geliyor. Ürün gruplandırma konusu üzerinde çalışmaya devam ediyorum.

##### Fiyat kadar önemli olan bilgi: Beden

Başlangıçta yaşadığım problem nedeniyle Ayakapp'ta beden bilgisinin ayrı bir önemi var.

Bir ayakkabının fiyatının uygun olduğunu görmek tek başına satın alma kararınız için yeterli olmayabilir. Önce ayakkabının sizin numaranızda bulunup bulunmadığını anlamanız gerekir. Özellikle aynı modelin farklı mağazalarda farklı numaraları mevcut olduğunda bu bilgi önem kazanıyor.

Bunu somutlaştırmak için 25 Aralık 2026 sabahı Ayakapp'ın herkese açık numara sayfalarında yaptığımız bir gözlemden örnek verebilirim. 40 numarada 155.248, 46 numarada 19.144, 48,5 numarada 888 ve 50 numarada 101 ürün sonucu listeleniyordu. Burada özellikle bir ayrım yapmak gerekiyor: Bunlar Ayakapp üzerinde o anda görüntülenen ürün sonuçlarıdır. Türkiye genelindeki stok adetleri, benzersiz modeller veya tüketici talebi değildir. Bir ürün birden fazla numarada listelenebilir. Dolayısıyla bu sayıları toplamak da doğru olmaz. Sayaçlar güncellenebilir; mağazadaki gerçek stok ve fiyat satın alma öncesinde kontrol edilmelidir.

Kendi numaramda arama yaparken neden farklı mağazaları tek tek gezmek zorunda kaldığımı bu örnek iyi anlatıyor. Bir arama motorunun kullanıcıya gerçekten faydalı olabilmesi için fiyat, ürün ve beden bilgilerinin birlikte değerlendirilebilmesi gerekiyor. Bu yüzden beden filtresi yalnızca arayüze eklenen bir seçenek değil; verinin hazırlanmasından sonuçların gösterilmesine kadar bütün sistemin bir parçası.

Kaynak olarak 40 numara (https://ayakapp.com/ayakkabi-numarasi/40), 46 numara (https://ayakapp.com/ayakkabi-numarasi/46), 48,5 numara (https://ayakapp.com/ayakkabi-numarasi/48.5) ve 50 numara (https://ayakapp.com/ayakkabi-numarasi/50) sayfalarına bakılabilir; canlı sayaçlar daha sonraki tarihlerde değişebilir.

##### Model adını bilmeyen kullanıcılar için fotoğrafla arama

Ayakkabı aramanın başka bir zorluğu da gördüğünüz modelin adını bilmemeniz. Bir ayakkabıyı sokakta, sosyal medyada veya bir mağazada görebilirsiniz. Rengini ve genel şeklini hatırlıyor olsanız bile doğru kelimelerle arama yapmak kolay olmayabiliyor.

Ayakapp'a bu nedenle fotoğrafla ayakkabı arama özelliği ekledim. Kullanıcı bir ayakkabının görselini yükleyerek katalogdaki görsel olarak benzer modelleri keşfedebiliyor. Sonrasında mağaza fiyatlarını ve beden bilgilerini de inceleyebiliyor.

Fotoğrafla aramanın teknik açıdan önemli tarafı, sistemin bir ayakkabının görsel özelliklerini arka plandaki diğer unsurlardan ayırt edebilmesi. Çekim açısı, ışık, gölge, arka plan veya görseldeki başka nesneler sonuçları etkileyebiliyor. Kullanıcının yüklediği fotoğraf ile mağazanın profesyonel ürün fotoğrafı arasındaki farklılıklar da dikkate alınmalı.

Görsel benzerlik her zaman kesin eşleşme anlamına gelmiyor. Sistem birebir aynı ürünü bulamıyorsa kullanıcıya benzer seçenekler gösterebiliyor. Fotoğraftan ayakkabının numarasını tahmin etmek yerine, eşleşen ürünlerin katalogda bulunan beden seçeneklerini gösteriyoruz.

Bu özellik fotoğrafla ayakkabı arama sayfasında (https://ayakapp.com/fotografla-ayakkabi-arama) incelenebilir.

Burada yazılım geliştirenler açısından önemli bulduğum nokta şu: Yapay zekâyı ürüne eklemek başlı başına bir amaç olmamalı. Kullanıcının hangi işlemini kolaylaştırdığını düşünmek gerekiyor. Bizim örneğimizde yapay zekâ, ürün adını bilmeyen kişinin de arama yapabilmesini sağlıyor.

##### Web deneyiminden mobil uygulamaya

Ayakapp'ın web tarafında Vue ve Nuxt, mobil uygulamalarında ise React Native ve Expo kullanıyorum.

Web sitesi ve mobil uygulama aynı probleme çözüm sunuyor fakat kullanıcıların iki ortamda ihtiyaçları ve kullanım şekilleri farklı olabiliyor. Mobilde kendi numaranıza göre daha hızlı ürün keşfetmek, kameradan fotoğrafla arama yapmak ve kaydettiğiniz favorileri takip edebilmek önem kazanıyor.

Ayakapp'ta ürünleri favorilere eklemek, belirli bir ayakkabının fiyatındaki değişiklikleri ve beden stoklarını takip etmek de mümkün. Bazen kullanıcı satın almaya hemen hazır olmuyor. Ya istediği ürün henüz bütçesine uygun değil ya da kendi numarası o anda mevcut değil. Bildirim seçenekleriyle kişinin aynı ürünü sürekli manuel olarak kontrol etme ihtiyacını azaltmayı hedefliyoruz.

Kişiselleştirme açısından da önemli bir fark var. Ayakkabı alışverişinde kullanıcının numarasını bilmek yalnızca bir tercih kaydetmek demek değil. Arama deneyiminde hangi ürünlerin gerçekten ilgili olduğunu belirlemeye yardımcı olabilecek temel bir bilgi.

##### Bir ürünü geliştirirken öğrendiklerim

Bir yazılımı ilk kez çalışır hale getirmek geliştirme sürecinin önemli bir aşaması. Ama kullanıcıya sürekli hizmet veren bir ürün geliştirmek söz konusu olduğunda iş burada bitmiyor.

Veri toplamak, düzenlemek, ürünleri eşleştirmek, arama sayfalarının hızlı çalışmasını sağlamak ve yeni özellikler geliştirmek birbirinden farklı alanlarda dikkat gerektiriyor. Bunların hepsi kullanıcı açısından tek bir deneyime dönüşüyor.

Kullanıcı bir ayakkabı aradığında arka planda kaç işlem gerçekleştiğini bilmek istemiyor. Aradığı ürünü görmek ve doğru bilgiye ulaşmak istiyor. Dolayısıyla geliştirici olarak teknik açıdan ilginç bir problemi çözmek ile kullanıcıya gerçekten değer sağlayan bir problemi çözmek arasındaki farkı düşünmek gerekiyor.

Ayakapp'ın her zaman daha iyi hale gelmesi için ürün geliştirmeye, kullanıcı deneyimini iyileştirmeye ve mağaza kapsamını genişletmeye devam ediyoruz. Henüz erken aşamadayız ve yatırım almadık. Başlangıçtaki kişisel ihtiyacın daha kapsamlı bir yazılım ürününe dönüşmüş hali bu. Fakat ürünün gelişiminin tamamlandığını düşünmüyorum. Gerçek kullanımdaki ihtiyaçlar ve birlikte çalışması gereken veri kaynakları yeni problemler ortaya çıkarmaya devam ediyor.

##### Yazılım ürünü geliştirmek isteyenlere önerilerim

Öncelikle etrafınızda tekrar tekrar yaşadığınız problemlere bakın. Büyük bir fikir bulmak için her zaman çok uzaklara gitmek gerekmiyor. Kendinizin çözmek istediği somut bir sorun, üzerinde çalışabileceğiniz iyi bir başlangıç olabilir.

İkinci olarak, fikrin ilk versiyonunu mümkün olduğunca sade tutun. İlk aşamada bütün kullanım senaryolarını çözmeye çalışmak yerine, temel işlevin gerçekten işe yarayıp yaramadığını anlamaya çalışın.

Üçüncü olarak, ürününüz veriye dayanıyorsa verinin doğruluğunu tasarımın bir parçası haline getirin. İyi tasarlanmış bir arayüz yanlış bilgileri doğru hale getirmiyor. Özellikle karşılaştırma araçlarında verilerin nereden geldiği ve nasıl güncellendiği büyük önem taşıyor.

Dördüncü olarak, geliştirdiğiniz her yeni özellik için kullanıcının hangi problemini çözdüğünüzü kendinize sorun. Bazen daha az seçenek sunan bir ekran, daha çok özellik içeren karmaşık bir ekrandan daha kullanışlı olabilir. Veri kalitesi, kullanım kolaylığı ve bir özelliğin gerçekten işe yaraması, o özelliği geliştirmek için harcadığınız emekten daha önemlidir.

Son olarak, ilk yaptığınız ürünün son ürününüz olmayacağını kabul edin. Kendi ihtiyacımı çözmek için geliştirdiğim bir otomasyon ile bugün ayakapp.com (https://ayakapp.com/) üzerinde geliştirmeye devam ettiğimiz ürün arasında ciddi bir fark var.

Bir fikri hayata geçirmek için o fikrin bütün geleceğini başlangıçta bilmeniz gerekmiyor. Çözdüğünüz problemi anlamak, ilk çalışan çözümü oluşturmak ve karşılaştığınız yeni problemlerden öğrenerek geliştirmeye devam etmek gerekiyor.

---

Herhangi bir sorunuz, geri bildiriminiz veya bir sonraki röportajın kiminle olmasını istediğinizi belirtmek için lütfen Twitter'dan bizimle paylaşmaktan çekinmeyin: **[@fikrinhayati](https://twitter.com/fikrinhayati)**

---
