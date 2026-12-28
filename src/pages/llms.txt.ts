import type { APIRoute } from "astro";
import config from "@/config/config.json";
import { incelemeler } from "@/lib/inceleme";
import { roportajlar } from "@/lib/roportaj";
import { incelemeSeo, roportajSeo, sayfaSeo, tamAdres } from "@/lib/seo";

const satir = (ad: string, yol: string, aciklama: string) => `- [${ad}](${tamAdres(yol)}): ${aciklama}`;

export const GET: APIRoute = async () => {
  const hepsi = await roportajlar();
  const inceleme = await incelemeler();
  const metin = `# ${config.site.title}

> ${config.metadata.meta_description}

Sitede ${hepsi.length} röportaj var. Sorular Fikrin Hayatı’na, cevaplar proje sahiplerine ait. Rakamlar röportajın yayımlandığı tarihe aittir, sonradan değişmiş olabilir. Alıntı yaparken proje sahibinin adını ve röportajın adresini yaz.

## Röportajlar

${hepsi.map((r) => satir(`${r.proje.ad}: ${r.proje.baslik}`, r.yol, `${roportajSeo(r).description} Tarih: ${r.tarih}.`)).join("\n")}

## İncelemeler

Bunlar röportaj değildir. Kurucuların herkese açık yazılarından ve başka yayınlara verdiği röportajlardan derlenmiştir. Rakamlar kurucuların beyanıdır, tarihi ve kaynağı sayfada yazar.

${inceleme.map((i) => satir(`${i.veri.ad}: ${i.veri.baslik}`, i.yol, `${incelemeSeo(i).description} Tarih: ${i.tarih}.`)).join("\n")}

## Tam metin

${satir("Bütün röportajlar, tek dosya", "/llms-full.txt", "Soruların ve cevapların tamamı, düz metin olarak.")}

## Sayfalar

${satir("İncelemeler", "/incelemeler/", sayfaSeo("incelemeler").description)}
${satir("Veriler", "/veriler/", sayfaSeo("veriler").description)}
${satir("Projeni anlat", "/hikayeni-paylas/", sayfaSeo("projeni-anlat").description)}
${satir("Hakkımızda", "/hakkimizda/", sayfaSeo("hakkimizda").description)}
${satir("Sponsor ol", "/sponsor-ol/", sayfaSeo("sponsor-ol").description)}

## Optional

${satir("RSS", "/rss.xml", "Yeni yazıları izlemek için.")}
${satir("Kaynak kod", config.social.github, "Site ve röportaj metinleri GitHub’da açık.")}
`;
  return new Response(metin, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
