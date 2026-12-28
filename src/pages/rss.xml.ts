import type { APIRoute } from "astro";
import config from "@/config/config.json";
import { roportajlar } from "@/lib/roportaj";
import { KURUCU, roportajSeo, tamAdres } from "@/lib/seo";

const KACIS: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" };
const x = (s: string) => s.replace(/[&<>"']/g, (h) => KACIS[h]);

export const GET: APIRoute = async () => {
  const hepsi = await roportajlar();
  const ogeler = hepsi.map((r) => {
    const adres = tamAdres(r.yol);
    return `    <item>
      <title>${x(`${r.proje.ad}: ${r.proje.baslik}`)}</title>
      <link>${x(adres)}</link>
      <guid isPermaLink="true">${x(adres)}</guid>
      <pubDate>${r.post.data.date.toUTCString()}</pubDate>
      <dc:creator>${x(KURUCU)}</dc:creator>
${r.post.data.categories.map((k) => `      <category>${x(k)}</category>\n`).join("")}      <description>${x(roportajSeo(r).description)}</description>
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
    <lastBuildDate>${hepsi[0].post.data.date.toUTCString()}</lastBuildDate>
${ogeler.join("\n")}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
