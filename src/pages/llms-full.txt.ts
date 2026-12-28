import type { APIRoute } from "astro";
import config from "@/config/config.json";
import { roportajlar, temizle } from "@/lib/roportaj";
import { tamAdres } from "@/lib/seo";

export const GET: APIRoute = async () => {
  const hepsi = await roportajlar();
  const metinler = hepsi.map((r) => {
    const kunye = [
      ["Proje", r.proje.ad],
      ["Konuşan", r.proje.kisi],
      ["Tarih", r.tarih],
      ["Adres", tamAdres(r.yol)],
      ...r.proje.kunye,
    ].filter(([, deger]) => deger);
    return `# ${r.proje.ad}: ${r.proje.baslik}

${kunye.map(([ad, deger]) => `- ${ad}: ${deger}`).join("\n")}

${temizle(r.post.body ?? "").trim()}`;
  });
  const bas = `# ${config.site.title}: bütün röportajlar

> ${config.metadata.meta_description}

Bu dosyada ${hepsi.length} röportajın tam metni var. Metinler yayımlandığı gibidir. Rakamlar röportajın tarihine aittir.`;
  return new Response([bas, ...metinler].join("\n\n---\n\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
