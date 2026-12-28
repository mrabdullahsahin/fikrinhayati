<h1 align="center">
  <br>
  <a href="https://fikrinhayati.com/" target="_blank"><img src="https://github.com/mrabdullahsahin/fikrinhayati/blob/master/readme-files/fikrin-hayati-cover.jpg" alt="Fikrin Hayatı"></a>
  <br>
  <br>
</h1>
<p align="center">
    <a href="https://github.com/mrabdullahsahin/fikrinhayati/blob/master/LICENSE" target="_blank">
        <img src="https://img.shields.io/github/license/mrabdullahsahin/fikrinhayati" alt="GitHub license">
    </a>
    <a href="https://github.com/mrabdullahsahin/fikrinhayati/issues" target="_blank">
    <img alt="GitHub issues" src="https://img.shields.io/github/issues/mrabdullahsahin/fikrinhayati">
    </a>
    <img alt="GitHub commit activity" src="https://img.shields.io/github/commit-activity/y/mrabdullahsahin/fikrinhayati">
    <a href="https://github.com/mrabdullahsahin/fikrinhayati/graphs/contributors" target="_blank">
    <img alt="GitHub contributors" src="https://img.shields.io/github/contributors/mrabdullahsahin/fikrinhayati">
    </a>
</p>
<br/>

<a href="https://fikrinhayati.com/" target="_blank">Fikrin Hayatı</a>, hayata geçirilmiş olan fikirlerin, projelerin ve uygulamaların geliştirilme süreçlerini girişimciler ile paylaşan proje.

İşinize yaradıysa sağ üstteki **Star** düğmesiyle yıldız verebilirsiniz, projeyi başkalarının da bulmasını kolaylaştırır.

<br>

# 👨‍💻 Kullanılan Teknolojiler

- <a href="https://astro.build/" target="_blank">Astro</a>

<br>

# 👍 Kurulum

Projeyi klonla;

    git clone https://github.com/mrabdullahsahin/fikrinhayati.git
    cd fikrinhayati

Projeyi ayağa kaldır (Node.js 22.23.4 ya da üstü gerekir);

    npm ci
    npm run dev

Yeni röportaj ekle;

1. Metni `src/content/posts/<adres>/index.md` dosyasına, kapağı `public/images/posts/` klasörüne koy.
2. Künye ve tablo bilgilerini `src/data/projeler.json` dosyasına ekle.
3. Bölümleri ve kısa okumayı istersen `src/data/okuma/<adres>.json` dosyasına yaz. Bu dosya olmadan da sayfa çalışır.
4. Sosyal medya görsellerini hazırla:

        npm run paylasim -- <adres>

Yeni inceleme ekle;

1. Metni `src/content/incelemeler/<adres>/index.md` dosyasına, kapağı `public/images/posts/` klasörüne koy.
2. Künyedeki her bilgiye tarih ve kaynak yaz. Grafikler `grafikler` alanında tanımlanır, metinde `[grafik: ad]` satırıyla yerleşir.
3. `suzgec` alanına ekip, gelir modeli ve büyüme yolunu yaz; liste sayfasındaki filtreler bunları kullanır.
4. Son başlık her zaman "Kaynaklar" olsun.

Sponsor ekle;

1. Logoyu `public/images/sponsor/` klasörüne koy.
2. `src/data/sponsorlar.json` dosyasına ekle. `yerler` alanına `yazi`, `ana-sayfa` ve `alt` adlarından istediklerini yaz. Süresi biten sponsor kendiliğinden kalkar.

        [{
          "ad": "Marka", "metin": "Ne yaptığını anlatan tek cümle.", "adres": "https://marka.com",
          "logo": "/images/sponsor/marka.svg", "yerler": ["yazi", "alt"],
          "baslangic": "2027-01-01", "bitis": "2027-01-31"
        }]

Ziyaretleri ölçmek istersen `src/config/config.json` içindeki `analytics` alanına Umami'nin betik adresini (`src`) ve site kimliğini (`id`) yaz. Boş kaldıkça hiçbir ölçüm kodu yüklenmez. Paylaşım bağlantılarının UTM adları `src/data/utm.json` dosyasında.

Yayımlamadan önce denetle;

    npm run build
    npm run kontrol

<br>

# 🌟 Destek

Eğer **teşekkür etmek** veya `Fikrin Hayatı`'nın aktif geliştirilmesini desteklemek istiyorsanız:

1. Projeye [yıldız](https://github.com/mrabdullahsahin/fikrinhayati/stargazers) verebilirsiniz.

2. [Twitter hesabınızdan](https://twitter.com/intent/tweet?url=https%3A%2F%2Ffikrinhayati.com%2F&via=%40fikrinhayati&text=Fikrin%20Hayat%u0131%2C%20hayata%20ge%E7irilmi%u015F%20olan%20fikirlerin%2C%20projelerin%20ve%20uygulamalar%u0131n%20geli%u015Ftirilme%20s%FCre%E7lerini%20giri%u015Fimciler%20ile%20payla%u015Fan%20projedir.) proje hakkında tweet atabilirsiniz.

3. <a href="https://github.com/mrabdullahsahin/fikrinhayati/issues" target="_blank">issues</a> kısmından veya <a href="https://twitter.com/fikrinhayati" target="_blank">Twitter</a> üzerinden bizi etiketleyerek röportaj yapılabilecek kişiler ve projeler ile ilgili önerilerde bulunabilirsiniz

<br>

# ⚠️ Lisans

<a href="https://github.com/mrabdullahsahin/fikrinhayati/blob/master/LICENSE" target="_blank">
    <img src="https://img.shields.io/github/license/mrabdullahsahin/fikrinhayati" alt="GitHub license">
</a>

2017 yılında <a href="https://github.com/mrabdullahsahin" target="_blank">Abdullah Şahin</a> tarafından yayınlandı.

<br>

# ✍️ Alıntı

Bu içerikten alıntı yapmak için lütfen şunu kullanın:

```bibtex
@misc{fikrinhayati,
    yazar       = {Abdullah Şahin},
    başlık      = {Fikrin Hayatı},
    site        = {\url{https://fikrinhayati.com/}},
    yıl         = {2021}
}
```
