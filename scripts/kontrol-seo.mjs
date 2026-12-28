/**
 * Derlenmiş siteyi denetler: başlık, açıklama, canonical, paylaşım görseli,
 * schema.org verisi, iç bağlantılar, görseller, site haritası, eski adresler.
 *   npm run build && node scripts/kontrol-seo.mjs [klasör]
 * Hata varsa çıkış kodu 1 olur. Uyarılar yayını durdurmaz.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const DIST = process.argv[2] ?? "dist";
const SITE = JSON.parse(readFileSync("src/config/config.json", "utf8")).site.base_url;
const YAZILAR = "src/content/posts";

const hatalar = [], uyarilar = [];
const hata = (yol, m) => hatalar.push(`${yol}  ${m}`);
const uyari = (yol, m) => uyarilar.push(`${yol}  ${m}`);

// ---- okuma
const coz = (s) =>
  s.replace(/&(?:#(\d+)|#x([\da-f]+)|(amp|lt|gt|quot|apos|nbsp));/gi, (_, d, h, ad) =>
    ad ? { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " }[ad.toLowerCase()] : String.fromCodePoint(d ? +d : parseInt(h, 16)));
const nitelikler = (etiket) => {
  const o = {};
  for (const m of etiket.replace(/^<[\w-]+/, "").matchAll(/([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g))
    o[m[1].toLowerCase()] ??= coz(m[2] ?? m[3] ?? m[4] ?? "");
  return o;
};
const etiketler = (html, ad) =>
  [...html.matchAll(new RegExp(`<${ad}(?=[\\s>/])(?:"[^"]*"|'[^']*'|[^>"'])*>`, "gi"))].map((m) => nitelikler(m[0]));
const cozYol = (yol) => { try { return decodeURIComponent(yol).normalize("NFC"); } catch { return yol; } };

const dosyalar = readdirSync(DIST, { recursive: true, withFileTypes: true })
  .filter((d) => d.isFile() && d.name.endsWith(".html"))
  .map((d) => join(d.parentPath ?? d.path, d.name));

const sayfalar = new Map();
for (const dosya of dosyalar) {
  const ham = readFileSync(dosya, "utf8");
  const html = ham.replace(/<!--[\s\S]*?-->/g, "").replace(/(<(script|style)\b[^>]*>)[\s\S]*?<\/\2>/gi, "$1");
  const yol = ("/" + relative(DIST, dosya).split(sep).join("/")).replace(/index\.html$/, "").normalize("NFC");
  const meta = {};
  for (const m of etiketler(html, "meta")) if (m.name || m.property) meta[m.name ?? m.property] ??= m.content;
  const tazele = etiketler(html, "meta").find((m) => m["http-equiv"]?.toLowerCase() === "refresh");
  sayfalar.set(yol, {
    ham, html, meta,
    hedef: tazele?.content.match(/url=(.+)$/i)?.[1],
    baslik: [...html.matchAll(/<title>([\s\S]*?)<\/title>/g)].filter((m) => html.indexOf("<body") < 0 || m.index < html.indexOf("<body")).map((m) => coz(m[1]).trim()),
    canonical: etiketler(html, "link").filter((l) => l.rel === "canonical").map((l) => l.href),
    idler: [...html.matchAll(/\sid\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)].map((m) => coz(m[1] ?? m[2] ?? m[3])),
    noindex: /noindex/.test(meta.robots ?? ""),
  });
}
const dosyaVar = (yol) => { const d = join(DIST, cozYol(yol)); return existsSync(d) && statSync(d).isFile(); };

// ---- sayfa sayfa
const gorulen = { title: new Map(), description: new Map() };
const tekil = (tur, deger, yol) => {
  const once = gorulen[tur].get(deger);
  if (once) hata(yol, `${tur} başka sayfayla aynı (${once}): ${deger}`);
  else gorulen[tur].set(deger, yol);
};

function baglantiBak(yol, href) {
  if (!href) return hata(yol, "boş href");
  let u;
  try { u = new URL(href, SITE + yol); } catch { return hata(yol, `bozuk bağlantı: ${href}`); }
  if (u.origin !== SITE) return;
  const hedefYol = cozYol(u.pathname), hedef = sayfalar.get(hedefYol);
  if (!hedef) {
    if (dosyaVar(hedefYol)) return;
    return hata(yol, sayfalar.has(hedefYol + "/") ? `sonda eğik çizgi eksik: ${href}` : `hedefi yok: ${href}`);
  }
  if (hedef.hedef) hata(yol, `yönlendirmeye bağlanıyor: ${href}`);
  const capa = cozYol(u.hash.slice(1).split(":~:")[0]);
  if (capa && capa !== "top" && !hedef.idler.includes(capa)) hata(yol, `çapanın hedefi yok: ${href}`);
}

let yonlendirme = 0;
const eksikGorsel = new Map();
for (const [yol, s] of sayfalar) {
  if (s.hedef) {
    yonlendirme++;
    const varis = sayfalar.get(cozYol(new URL(s.hedef, SITE).pathname));
    if (!varis) hata(yol, `yönlendirme hedefi yok: ${s.hedef}`);
    else if (varis.hedef) hata(yol, `yönlendirme zinciri: ${s.hedef}`);
    // noindex, eski adresin arama değerinin yenisine geçmesini engelleyebilir.
    if (s.noindex) hata(yol, "yönlendirme sayfasında noindex olmamalı");
    continue;
  }
  const { meta } = s, hataSayfasi = yol === "/404.html";

  if (etiketler(s.html, "html")[0]?.lang !== "tr") hata(yol, 'lang="tr" değil');
  if (s.baslik.length !== 1 || !s.baslik[0]) hata(yol, `${s.baslik.length} title var`);
  else {
    tekil("title", s.baslik[0], yol);
    if (!s.noindex && (s.baslik[0].length > 65 || s.baslik[0].length < 15)) uyari(yol, `title ${s.baslik[0].length} karakter`);
  }
  if (!meta.description) hata(yol, "description yok");
  else if (!s.noindex) {
    tekil("description", meta.description, yol);
    if (meta.description.length > 160 || meta.description.length < 70) uyari(yol, `description ${meta.description.length} karakter`);
  }
  if (s.canonical.length !== 1) hata(yol, `${s.canonical.length} canonical var`);
  else if (!hataSayfasi && cozYol(s.canonical[0]) !== SITE + yol) hata(yol, `canonical farklı: ${s.canonical[0]}`);

  const h1 = etiketler(s.html, "h1").length;
  if (h1 !== 1) hata(yol, `${h1} h1 var`);
  const cift = [...new Set(s.idler.filter((x, i, d) => d.indexOf(x) !== i))];
  if (cift.length) hata(yol, `yinelenen id: ${cift.join(", ")}`);

  for (const ad of ["og:title", "og:description", "og:url", "og:type", "og:image", "og:image:alt", "twitter:card"])
    if (!meta[ad]) hata(yol, `${ad} yok`);
  if (meta["og:url"] !== s.canonical[0]) hata(yol, "og:url canonical ile aynı değil");
  if (meta["og:image"]?.startsWith(SITE)) {
    const g = new URL(meta["og:image"]).pathname;
    if (!dosyaVar(g)) eksikGorsel.set(g, [...(eksikGorsel.get(g) ?? []), yol]);
  } else if (meta["og:image"]) hata(yol, "og:image tam adres değil");
  if (meta["og:type"] === "article" && !meta["article:published_time"]) hata(yol, "article:published_time yok");

  const semalar = [...s.ham.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)];
  if (!semalar.length) hata(yol, "JSON-LD yok");
  for (const [, metin] of semalar) {
    try {
      const veri = JSON.parse(metin), tanimli = new Set(), anilan = new Set();
      (function gez(x) {
        if (Array.isArray(x)) return x.forEach(gez);
        if (!x || typeof x !== "object") return;
        if (x["@id"]) (Object.keys(x).length > 1 ? tanimli : anilan).add(x["@id"]);
        Object.values(x).forEach(gez);
      })(veri);
      if (veri["@context"] !== "https://schema.org") hata(yol, "JSON-LD @context eksik");
      for (const id of anilan) if (!tanimli.has(id)) hata(yol, `JSON-LD içinde tanımsız @id: ${id}`);
    } catch (e) { hata(yol, `JSON-LD ayrıştırılamadı: ${e.message}`); }
  }

  for (const a of etiketler(s.html, "a")) if ("href" in a) baglantiBak(yol, a.href);
  for (const l of etiketler(s.html, "link")) if (l.rel !== "canonical") baglantiBak(yol, l.href);
  for (const x of [...etiketler(s.html, "script"), ...etiketler(s.html, "source")]) if (x.src) baglantiBak(yol, x.src);
  for (const g of etiketler(s.html, "img")) {
    const ad = g.src ?? "(src yok)";
    if (!("alt" in g)) hata(yol, `alt yok: ${ad}`);
    if (!g.width || !g.height) hata(yol, `width/height yok: ${ad}`);
    if (g.src) baglantiBak(yol, g.src);
    for (const aday of (g.srcset ?? "").split(/,\s+/)) if (aday) baglantiBak(yol, aday.trim().split(/\s+/)[0]);
  }
}

for (const [g, yollar] of eksikGorsel) hata(g, `og:image dosyası yok, ${yollar.length} sayfa kullanıyor (${yollar[0]})`);

// ---- site haritası
const oku = (ad) => (existsSync(join(DIST, ad)) ? readFileSync(join(DIST, ad), "utf8") : (hata("/" + ad, "dosya yok"), ""));
const loclar = (x) => [...x.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => coz(m[1]));
const haritaDizini = oku("sitemap-index.xml");
if (oku("sitemap.xml") !== haritaDizini) hata("/sitemap.xml", "sitemap-index.xml ile aynı değil");
const harita = new Map();
for (const alt of loclar(haritaDizini))
  for (const [, oge] of oku(new URL(alt).pathname.slice(1)).matchAll(/<url>([\s\S]*?)<\/url>/g))
    harita.set(cozYol(new URL(loclar(oge)[0]).pathname), oge.match(/<lastmod>([^<]+)/)?.[1]);
for (const [yol, s] of sayfalar) {
  const girmeli = !s.hedef && !s.noindex && yol !== "/404.html";
  if (girmeli && !harita.has(yol)) hata(yol, "site haritasında yok");
  if (!girmeli && harita.has(yol)) hata(yol, "indekslenmeyen sayfa site haritasında");
  const tarih = s.meta["article:published_time"];
  if (tarih && harita.get(yol)?.slice(0, 10) !== tarih.slice(0, 10)) hata(yol, "lastmod röportaj tarihiyle aynı değil");
}
for (const yol of harita.keys()) if (!sayfalar.has(yol)) hata(yol, "site haritasında var, sayfası yok");

// ---- düz metin dosyaları
if (!oku("robots.txt").includes(`Sitemap: ${SITE}/sitemap-index.xml`)) hata("/robots.txt", "Sitemap satırı yok");
if (oku("llm.txt") !== oku("llms.txt")) hata("/llm.txt", "llms.txt ile aynı değil");
for (const m of oku("llms.txt").matchAll(/\]\((https?:[^)]+)\)/g)) baglantiBak("/llms.txt", m[1]);
const tamMetin = oku("llms-full.txt"), rss = oku("rss.xml");

const roportajlar = readdirSync(YAZILAR, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)
  .filter((id) => !/^draft:\s*true/m.test(readFileSync(join(YAZILAR, id, "index.md"), "utf8").split(/^---$/m)[1]));
for (const id of roportajlar) {
  if (!sayfalar.has(`/blog/${id}/`)) hata(`/blog/${id}/`, "röportajın sayfası yok");
  if (!rss.includes(`<link>${SITE}/blog/${id}/</link>`)) hata("/rss.xml", `eksik röportaj: ${id}`);
  // Kısa kod ve bozuk görsel adresi dışındaki her satır tam metinde aynen bulunmalı.
  const govde = readFileSync(join(YAZILAR, id, "index.md"), "utf8").replace(/\r\n/g, "\n").replace(/^---\n[\s\S]*?\n---\n/, "");
  for (const satir of govde.split("\n"))
    if (!/\{\{<|"\)/.test(satir) && !tamMetin.includes(satir)) hata("/llms-full.txt", `${id}: satır eksik: ${satir.slice(0, 60)}`);
}

// ---- sitenin bugüne kadar yayımladığı ve Google'ın bildiği adresler
for (const yol of readFileSync(new URL("./eski-adresler.txt", import.meta.url), "utf8").split("\n").filter(Boolean)) {
  const s = sayfalar.get(yol.normalize("NFC"));
  if (!s && !dosyaVar(yol)) hata(yol, "eski adres yeni sitede yok");
}

// ---- sonuç
if (uyarilar.length) console.log(`Uyarı (${uyarilar.length})\n  ` + uyarilar.join("\n  "));
if (hatalar.length) {
  console.error(`Hata (${hatalar.length})\n  ` + hatalar.join("\n  "));
  process.exit(1);
}
console.log(`${sayfalar.size - yonlendirme} sayfa ve ${yonlendirme} yönlendirme denetlendi, hata yok.`);
