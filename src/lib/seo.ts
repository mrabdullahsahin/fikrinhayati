/**
 * Sayfa başlıkları, açıklamalar ve schema.org verisi. Buradaki her bilgi ya
 * röportajdan, ya projeler.json’dan ya da config.json’dan gelir.
 */
import config from "@/config/config.json";
import type { Inceleme } from "@/lib/inceleme";
import type { Roportaj } from "@/lib/roportaj";

export const KURUCU = config.kurucu.ad;
const SITE = config.site.title;
const EN_UZUN_BASLIK = 65;
const EN_UZUN_ACIKLAMA = 155;
const EN_KISA_ACIKLAMA = 110;

/** Sitenin tam adresi; sayfalar her zaman eğik çizgiyle biter. */
export function tamAdres(yol: string) {
  const u = new URL(yol, config.site.base_url);
  if (u.origin === config.site.base_url && !/\/$|\.[a-z0-9]+$/i.test(u.pathname)) u.pathname += "/";
  return u.href;
}

const OG: Record<string, string> = {
  "/": "ana-sayfa",
  "/veriler/": "veriler",
  "/hikayeni-paylas/": "projeni-anlat",
  "/hakkimizda/": "hakkimizda",
};

/** Adrese göre paylaşım görseli. */
export function ogGorseli(yol: string) {
  const roportaj = yol.match(/^\/blog\/([^/]+)\/?$/);
  if (roportaj) return `/og/${roportaj[1]}.jpg`;
  const inceleme = yol.match(/^\/incelemeler\/([^/]+)\/?$/);
  if (inceleme) return `/og/inceleme-${inceleme[1]}.jpg`;
  if (yol.startsWith("/sorular/")) return "/og/sorular.jpg";
  return `/og/${OG[yol] ?? "genel"}.jpg`;
}

// ---------------------------------------------------------------- schema.org

const kimlik = (ad: string) => `${config.site.base_url}/#${ad}`;
const SITE_ID = { "@id": kimlik("site") };
const KURUM_ID = { "@id": kimlik("kurum") };
const KURUCU_ID = { "@id": kimlik("abdullah-sahin") };

const kurucu = { "@type": "Person", ...KURUCU_ID, name: KURUCU, url: tamAdres("/hakkimizda/"), sameAs: [config.kurucu.site, config.kurucu.github] };

const kurum = {
  "@type": "Organization",
  ...KURUM_ID,
  name: SITE,
  url: tamAdres("/"),
  logo: { "@type": "ImageObject", url: tamAdres("/icon-512.png"), width: 512, height: 512 },
  email: config.site.email,
  founder: KURUCU_ID,
  sameAs: Object.values(config.social),
};

const site = {
  "@type": "WebSite",
  ...SITE_ID,
  name: SITE,
  alternateName: "fikrinhayati.com",
  url: tamAdres("/"),
  description: config.metadata.meta_description,
  inLanguage: "tr",
  publisher: KURUM_ID,
};

/**
 * Seo.astro’nun bastığı tek @graph: site, kurum ve kurucu her sayfada bulunur.
 * Sayfa kendi verisini vermezse sade bir WebPage eklenir.
 */
export function semaGrafi(adres: string, ad: string, aciklama: string, ek?: object | object[]) {
  const sayfa = ek
    ? [ek].flat()
    : [{ "@type": "WebPage", "@id": adres, url: adres, name: ad, description: aciklama, inLanguage: "tr", isPartOf: SITE_ID }];
  return { "@context": "https://schema.org", "@graph": [site, kurum, kurucu, ...sayfa] };
}

/** Sayfanın sitedeki yeri. Ana sayfa kendiliğinden başa gelir. */
export const izSemasi = (izler: { ad: string; yol: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ ad: "Ana sayfa", yol: "/" }, ...izler].map((z, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: z.ad,
    item: tamAdres(z.yol),
  })),
});

const listeSemasi = (rler: Roportaj[]) => ({
  "@type": "ItemList",
  numberOfItems: rler.length,
  itemListElement: rler.map((r, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: r.proje.baslik,
    url: tamAdres(r.yol),
  })),
});

/**
 * Röportaj listeleyen sayfalar CollectionPage olur. Veriler sayfası da böyledir:
 * Dataset, indirilebilir ya da lisansı belli bir veri kümesi bekler; o sayfa ise
 * röportajlardan derlenmiş bir karşılaştırma tablosudur.
 */
export function sayfaSemasi(s: {
  yol: string;
  ad: string;
  aciklama: string;
  tur?: "WebPage" | "CollectionPage" | "AboutPage" | "ContactPage";
  roportajlar?: Roportaj[];
}) {
  const adres = tamAdres(s.yol);
  return [
    {
      "@type": s.tur ?? (s.roportajlar ? "CollectionPage" : "WebPage"),
      "@id": adres,
      url: adres,
      name: s.ad,
      description: s.aciklama,
      inLanguage: "tr",
      isPartOf: SITE_ID,
      ...(s.tur === "AboutPage" && { about: KURUM_ID }),
      ...(s.roportajlar && { mainEntity: listeSemasi(s.roportajlar) }),
    },
    ...(s.yol === "/" ? [] : [izSemasi([{ ad: s.ad, yol: s.yol }])]),
  ];
}

const kisiler = (r: Roportaj) => r.proje.kisi.split(/,\s*/).filter(Boolean);

function roportajSemasi(r: Roportaj, aciklama: string) {
  const adres = tamAdres(r.yol);
  return [
    {
      "@type": "Article",
      "@id": `${adres}#roportaj`,
      headline: r.proje.baslik,
      description: aciklama,
      url: adres,
      mainEntityOfPage: { "@type": "WebPage", "@id": adres },
      image: [tamAdres(ogGorseli(r.yol)), tamAdres(r.kapak)],
      datePublished: r.post.data.date.toISOString(),
      inLanguage: "tr",
      isPartOf: SITE_ID,
      author: { "@type": "Person", ...KURUCU_ID, name: KURUCU, url: tamAdres("/hakkimizda/") },
      publisher: KURUM_ID,
      articleSection: r.post.data.categories,
      wordCount: r.kelime,
      isAccessibleForFree: true,
      about: { "@type": "Thing", name: r.proje.ad },
      mentions: kisiler(r).map((ad) => (ad === KURUCU ? KURUCU_ID : { "@type": "Person", name: ad })),
    },
    izSemasi([{ ad: r.proje.ad, yol: r.yol }]),
  ];
}

// ------------------------------------------------------- başlık ve açıklama

/** Kelime sınırında keser; sonda birimi kopmuş sayı ya da bağlaç bırakmaz ("ayda 15…" gibi). */
const kes = (s: string, n: number) =>
  s.slice(0, s.lastIndexOf(" ", n - 1)).replace(/(?:[\s,;:.]+(?:yaklaşık|bir|ve|ile)?(?:\s+)?[\d.,+-]*)$/, "") + "…";

/** Kişiler adıyla arandığı için başlığın sonuna site adı değil, yer varsa kişi adı gelir. */
function sigdir(ad: string, baslik: string, son: string) {
  const tam = `${ad}: ${baslik}`;
  // Virgülden önceki yargı kendi başına yetiyorsa orada, yoksa kelime sınırında bitir.
  const virgul = tam.indexOf(", ");
  const kisa =
    tam.length <= EN_UZUN_BASLIK ? tam
    : virgul >= 25 && virgul < EN_UZUN_BASLIK ? `${tam.slice(0, virgul)}…`
    : kes(tam, EN_UZUN_BASLIK);
  const markali = `${kisa} | ${son}`;
  return markali.length <= EN_UZUN_BASLIK ? markali : kisa;
}

const VE = (dizi: string[]) => (dizi.length < 2 ? dizi.join("") : `${dizi.slice(0, -1).join(", ")} ve ${dizi.at(-1)}`);
const veli = (s: string) => VE(s.split(/,\s*/));

/** Künye hücresini cümle içine alır: ilk harfi küçültür, özel adlara ve kısaltmalara dokunmaz. */
const OZEL = /^(?:[A-ZÇĞİÖŞÜ]{2}|Google|App |YouTube|Instagram|LinkedIn)/;
const icine = (s: string) => (OZEL.test(s) ? s : s.charAt(0).toLocaleLowerCase("tr") + s.slice(1));

function aciklamaYaz(r: Roportaj) {
  const p = r.proje;
  const kisi = veli(p.kisi);
  const dolu = r.sorular.filter((s) => s.kelime > 3);
  // Kimi röportaj soru cevap değil, konu başlıklarıyla yazılmış bir anlatı.
  const bicim = dolu.filter((s) => s.soru.includes("?")).length * 2 < dolu.length ? "başlıkta" : "soruda";
  const ilk = `${kisi ? `${kisi}, ` : ""}${p.ad} projesinin nasıl yapıldığını ${dolu.length} ${bicim} ${kisi ? "anlatıyor" : "okuyabilirsin"}.`;
  const bilgi = [
    p.ekipSayi === 1 ? "Projeyi tek kişi yaptı" : p.ekip && `Ekipte ${icine(p.ekip)} var`,
    p.sure && `çıkış süresi ${icine(p.sure)}`,
    /\d|yalnızca/i.test(p.gider) && `gideri ${icine(p.gider)}`,
    p.gelir && (/yok/i.test(p.gelir) ? `geliri ${icine(p.gelir)}` : `gelir kaynağı ${icine(veli(p.gelir))}`),
    p.buyume && `büyüme yolu ${icine(veli(p.buyume))}`,
    p.araclar.length > 0 && `${p.araclar.length > 1 ? "araçları" : "kullanılan araç"} ${VE(p.araclar.slice(0, 4))}`,
  ].filter((x): x is string => Boolean(x));
  let sonuc = ilk;
  const alinan: string[] = [];
  for (const b of bilgi) {
    const deneme = [...alinan, b];
    const cumle = deneme.join(deneme.some((x) => x.includes(",")) ? "; " : ", ");
    const aday = `${ilk} ${cumle.charAt(0).toLocaleUpperCase("tr")}${cumle.slice(1)}.`;
    if (aday.length > EN_UZUN_ACIKLAMA) continue;
    alinan.push(b);
    sonuc = aday;
  }
  const sure = ` Röportaj yaklaşık ${r.dakika} dakikada okunuyor.`;
  return sonuc.length < EN_KISA_ACIKLAMA && sonuc.length + sure.length <= EN_UZUN_ACIKLAMA ? sonuc + sure : sonuc;
}

/** Bir röportaj sayfasının Site.astro’ya verilecek bütün prop’ları. */
export function roportajSeo(r: Roportaj) {
  const description = aciklamaYaz(r);
  return {
    title: sigdir(r.proje.aramaAdi || r.proje.ad, r.proje.kisaBaslik || r.proje.baslik, veli(r.proje.kisi) || SITE),
    ogTitle: `${r.proje.ad}: ${r.proje.baslik}`,
    description,
    image: ogGorseli(r.yol),
    imageAlt: `${r.proje.ad}: ${r.proje.baslik}`,
    type: "article" as const,
    published: r.post.data.date,
    section: r.post.data.categories[0],
    jsonLd: roportajSemasi(r, description),
  };
}

/** İnceleme sayfasının prop’ları. Kaynaklar schema.org’da da belirtilir. */
export function incelemeSeo(i: Inceleme) {
  const d = i.veri, adres = tamAdres(i.yol), image = ogGorseli(i.yol);
  return {
    title: sigdir(d.ad, d.kisaBaslik, SITE),
    ogTitle: `${d.ad}: ${d.baslik}`,
    description: d.aciklama,
    image,
    imageAlt: `${d.ad} incelemesi`,
    type: "article" as const,
    published: d.tarih,
    section: "İnceleme",
    jsonLd: [
      {
        "@type": "Article",
        "@id": `${adres}#inceleme`,
        headline: d.baslik,
        description: d.aciklama,
        url: adres,
        mainEntityOfPage: { "@type": "WebPage", "@id": adres },
        image: [tamAdres(image), tamAdres(d.kapak)],
        datePublished: d.tarih.toISOString(),
        inLanguage: "tr",
        isPartOf: SITE_ID,
        author: { "@type": "Person", ...KURUCU_ID, name: KURUCU, url: tamAdres("/hakkimizda/") },
        publisher: KURUM_ID,
        articleSection: "İnceleme",
        wordCount: i.kelime,
        isAccessibleForFree: true,
        about: { "@type": "Thing", name: d.ad },
        mentions: { "@type": "Person", name: d.kisi },
        citation: i.kaynaklar,
      },
      izSemasi([{ ad: "İncelemeler", yol: "/incelemeler/" }, { ad: d.ad, yol: i.yol }]),
    ],
  };
}

const SAYFALAR = {
  "ana-sayfa": {
    yol: "/", ad: SITE, title: `${SITE} | Proje ve girişim röportajları`, tur: "WebPage",
    description: "Kaç kişiydiler, ne kadar sürdü, neye mal oldu, ilk müşteri nereden geldi? Proje sahipleri kendi rakamlarıyla anlatıyor.",
  },
  veriler: {
    yol: "/veriler/", ad: "Veriler", title: `Projelerin verileri yan yana | ${SITE}`, tur: "CollectionPage",
    description: "Projelerin ekibi, çıkış süresi, gideri, geliri, büyüme yöntemi ve araçları tek tabloda. Arayabilir, filtreleyebilir, sıralayabilirsin.",
  },
  incelemeler: {
    yol: "/incelemeler/", ad: "İncelemeler", title: `İncelemeler | ${SITE}`, tur: "CollectionPage",
    description: "Kurucuların herkese açık yazılarından ve röportajlarından derlenen proje incelemeleri. Her rakamın yanında tarihi ve kaynağı var.",
  },
  "projeni-anlat": {
    yol: "/hikayeni-paylas/", ad: "Projeni anlat", title: `Projeni anlat, hikâyeni paylaş | ${SITE}`, tur: "ContactPage",
    description: "Projenle Fikrin Hayatı’nda röportaj ver. Üç soruyla başla, yazdıkların tarayıcında saklansın, istediğin zaman kaldığın yerden sürdür.",
  },
  hakkimizda: {
    yol: "/hakkimizda/", ad: "Hakkımızda", title: `Hakkımızda | ${SITE}`, tur: "AboutPage",
    description: "Fikrin Hayatı’nı kim, neden yapıyor? Sitenin amacı, neler yayımladığı ve Abdullah Şahin’e ulaşabileceğin adresler.",
  },
  "sponsor-ol": {
    yol: "/sponsor-ol/", ad: "Sponsor ol", title: `Sponsor ol | ${SITE}`, tur: "WebPage",
    description: "Markan Fikrin Hayatı’nda röportaj sonlarında, ana sayfada ya da alt bölümde görünsün. Alanları gör, kuralları oku, e-postayla başvur.",
  },
  gizlilik: {
    yol: "/gizlilik/", ad: "Gizlilik", title: `Gizlilik | ${SITE}`, tur: "WebPage",
    description: "Tarayıcında ne saklandığı, gönderdiklerinin ne için kullanıldığı ve nasıl sildirebileceğin bu sayfada yazıyor.",
  },
} as const;

/** Sabit sayfaların prop’ları. Listeleyen sayfada röportajlar da verilir. */
export function sayfaSeo(sayfa: keyof typeof SAYFALAR, liste?: Roportaj[]) {
  const { yol, ad, title, description, tur } = SAYFALAR[sayfa];
  return {
    title,
    description,
    image: ogGorseli(yol),
    imageAlt: title,
    jsonLd: sayfaSemasi({ yol, ad, aciklama: description, tur, roportajlar: liste }),
  };
}

/** Soru ve kategori sayfaları: başlığı sayfa verir, geri kalan buradan gelir. */
export function listeSeo(s: { yol: string; baslik: string; aciklama: string; roportajlar: Roportaj[] }) {
  const title = `${s.baslik} | ${SITE}`;
  return {
    title: title.length <= EN_UZUN_BASLIK ? title : s.baslik,
    description: s.aciklama,
    image: ogGorseli(s.yol),
    imageAlt: s.baslik,
    jsonLd: sayfaSemasi({ yol: s.yol, ad: s.baslik, aciklama: s.aciklama, roportajlar: s.roportajlar }),
  };
}
