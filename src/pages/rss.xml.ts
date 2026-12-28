import type { APIRoute } from "astro";
import config from "@/config/config.json";
import { incelemeler } from "@/lib/inceleme";
import { roportajlar } from "@/lib/roportaj";
import { incelemeSeo, KURUCU, roportajSeo, tamAdres } from "@/lib/seo";

const KACIS: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" };
const x = (s: string) => s.replace(/[&<>"']/g, (h) => KACIS[h]);

export const GET: APIRoute = async () => {
  const hepsi = await roportajlar();
  const yazilar = [
    ...hepsi.map((r) => ({ yol: r.yol, baslik: `${r.proje.ad}: ${r.proje.baslik}`, tarih: r.post.data.date, kategoriler: r.post.data.categories, aciklama: roportajSeo(r).description })),
    ...(await incelemeler()).map((i) => ({ yol: i.yol, baslik: `${i.veri.ad}: ${i.veri.baslik}`, tarih: i.veri.tarih, kategoriler: ["İnceleme"], aciklama: incelemeSeo(i).description })),
  ].sort((a, b) => b.tarih.getTime() - a.tarih.getTime());
  const ogeler = yazilar.map((y) => {
    const adres = tamAdres(y.yol);
    return `    <item>
      <title>${x(y.baslik)}</title>
      <link>${x(adres)}</link>
      <guid isPermaLink="true">${x(adres)}</guid>
      <pubDate>${y.tarih.toUTCString()}</pubDate>
      <dc:creator>${x(KURUCU)}</dc:creator>
${y.kategoriler.map((k) => `      <category>${x(k)}</category>\n`).join("")}      <description>${x(y.aciklama)}</description>
    </item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${x(config.site.title)}</title>
    <link>${tamAdres("/")}</link>
    <atom:link href="${tamAdres("/rss.xml")}" rel="self" type="application/rss+xml" />
    <description>${x(config.metadata.meta_description)}</description>
    <language>tr</language>
    <lastBuildDate>${yazilar[0].tarih.toUTCString()}</lastBuildDate>
${ogeler.join("\n")}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
