import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { copyFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import config from "./src/config/config.json";

const kok = (yol) => fileURLToPath(new URL(yol, import.meta.url));

/** Sayfa noindex ya da yönlendirme değilse site haritasına girer; ayrıca liste tutmaya gerek kalmaz. */
function indekslenir(adres) {
  const dosya = kok(`./dist${decodeURIComponent(new URL(adres).pathname)}index.html`);
  return existsSync(dosya) && !/<meta (?:name="robots" content="noindex|http-equiv="refresh")/.test(readFileSync(dosya, "utf8"));
}

/** Röportaj ve incelemelerde lastmod, dosyadaki yayın tarihidir. Tarihi bilinmeyen sayfaya yazılmaz. */
function tarihEkle(oge) {
  const [, tur, id] = new URL(oge.url).pathname.match(/^\/(blog|incelemeler)\/([^/]+)\/$/) ?? [];
  if (!id) return oge;
  const tarih = readFileSync(kok(`./src/content/${tur === "blog" ? "posts" : tur}/${id}/index.md`), "utf8").match(/^(?:date|tarih):\s*["']?(\d{4}-\d{2}-\d{2})/m)?.[1];
  return tarih ? { ...oge, lastmod: tarih } : oge;
}

const sayfa1 = [
  "504-absolutely-essential-words", "alper-iskender", "hasan-civelek", "justerm", "kitapi", "koin", "mobil-uygulama", "producter",
  "saas", "subcap", "web-projesi", "what-happened-today-in-history", "wordgraphy", "yusuf-demirci",
];

// Sitenin bugüne kadar yayımladığı ve artık olmayan bütün adresler.
const eskiAdresler = {
  // Hugo dönemi: röportajlar /posts/ altındaydı.
  "/posts": "/",
  "/posts/page/1": "/",
  "/page/1": "/",
  "/posts/504-absolutely-essential-words-yusuf-demirci": "/blog/504-absolutely-essential-words-yusuf-demirci/",
  "/posts/fikrin-hayati-roportaji-abdullah-sahin": "/blog/fikrin-hayati-roportaji-abdullah-sahin/",
  "/posts/fikrin_hayati": "/blog/fikrin-hayati-roportaji-abdullah-sahin/",
  "/posts/justerm-mert-toptas": "/blog/justerm-fikrin-hayati-mert-toptas/",
  "/posts/kitapi-projesi-fikrin-hayati-roportaji-hasan-civelek": "/blog/kitapi-projesi-fikrin-hayati-roportaji-hasan-civelek/",
  "/posts/koin": "/blog/koin-uygulamasi-fikrin-hayati-roportaji-goksel-koksal/",
  "/posts/koin-uygulamasi-fikrin-hayati-roportaji-goksel-koksal": "/blog/koin-uygulamasi-fikrin-hayati-roportaji-goksel-koksal/",
  "/posts/producter": "/blog/producter-fikrin-hayati-roportaji/",
  "/posts/subcap": "/blog/subcap-fikrin-hayati-roportaji-zeynep-elif-ozdemir/",
  "/posts/what-happened-in-history-uygulamasi-fikrin-hayati-roportaji-yusuf-demirci": "/blog/what-happened-in-history-yusuf-demirci/",
  "/posts/what_happened": "/blog/what-happened-in-history-yusuf-demirci/",
  "/posts/wordgraphy": "/blog/wordgraphy/",
  "/posts/wordgraphy-uygulamasi-fikrin-hayati-roportaji-alper-iskender": "/blog/wordgraphy/",
  "/tags/mert-toptaş": "/blog/justerm-fikrin-hayati-mert-toptas/",
  ...Object.fromEntries(sayfa1.map((t) => [`/tags/${t}/page/1`, `/tags/${t}/`])),
  // İngilizce adresler. Tek tek etiketleri src/pages/tags/[slug].astro yönlendirir.
  "/tags": "/etiketler/",
  "/categories": "/kategoriler/",
  "/categories/ajans": "/kategoriler/ajans/",
  "/categories/ios": "/kategoriler/ios/",
  "/categories/saas": "/kategoriler/saas/",
  "/categories/web": "/kategoriler/web/",
  // Bookworm teması dönemi.
  "/about": "/hakkimizda/",
  "/authors": "/hakkimizda/",
  "/authors/abdullah-sahin": "/hakkimizda/",
  "/authors/john-doe": "/hakkimizda/",
  "/authors/mark-dinn": "/hakkimizda/",
  "/contact": "/hikayeni-paylas/",
  "/elements": "/",
  "/privacy-policy": "/gizlilik/",
  "/search": "/veriler/",
};

const sonIsler = {
  name: "son-isler",
  hooks: {
    "astro:build:done": ({ dir }) => {
      const yol = (ad) => fileURLToPath(new URL(ad, dir));
      // Bazı araçlar yalnızca /sitemap.xml adresine bakar.
      copyFileSync(yol("sitemap-index.xml"), yol("sitemap.xml"));
      // Astro yönlendirme sayfalarını İngilizce yazar; yavaş bağlantıda görünen metin Türkçe olsun.
      for (const [eski, ilkHedef] of Object.entries(eskiAdresler)) {
        // Hedef de yönlendirme ise doğrudan son sayfaya git; zincir kalmasın.
        const hedef = yol(`.${ilkHedef}index.html`);
        const yeni = readFileSync(hedef, "utf8").match(/http-equiv="refresh" content="0;url=([^"]+)"/)?.[1] ?? ilkHedef;
        const adres = new URL(yeni, config.site.base_url).href;
        writeFileSync(
          yol(`.${eski}/index.html`),
          `<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>Sayfa taşındı</title><meta http-equiv="refresh" content="0;url=${yeni}"><link rel="canonical" href="${adres}"></head><body><p>Bu sayfa taşındı. <a href="${yeni}">Yeni adrese git</a></p></body></html>\n`,
        );
      }
    },
  },
};

// https://astro.build/config
export default defineConfig({
  site: config.site.base_url,
  // GitHub Pages klasör adreslerini sondaki eğik çizgiyle sunar. Adreslerin
  // yönlendirmeye uğramaması için bütün iç bağlantılar da böyle biter.
  trailingSlash: "always",
  // Yan yana duran öğelerin arasındaki boşluk korunur; varsayılan ayar bunları birleştirir.
  compressHTML: true,
  build: { format: "directory", inlineStylesheets: "auto" },
  redirects: eskiAdresler,
  integrations: [
    sitemap({
      filter: indekslenir,
      serialize: tarihEkle,
      namespaces: { news: false, video: false, xhtml: false, image: false },
    }),
    sonIsler,
  ],
});
