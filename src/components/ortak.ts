/** Sayfaların ortak kullandığı etiketler ve küçük hesaplar. */
import { slug } from "github-slugger";
import sorular from "@/data/sorular.json";
import type { Proje, Roportaj, Soru } from "@/lib/roportaj";

export const EKIP: [string, string][] = [["tek", "Tek kişi"], ["kucuk", "2-4 kişi"], ["buyuk", "5 kişi ve üstü"]];

export type Bilgi = { ad: string; deger: string };

/** Röportajda geçen bilgiler, verilen sırayla. Geçmeyenler listeye girmez. */
export function bilgiler(p: Proje): Bilgi[] {
  return [
    { ad: "Ekip", deger: p.ekip },
    { ad: "Çıkış süresi", deger: p.sure },
    { ad: "Gelir", deger: p.gelir },
    { ad: "Büyüme", deger: p.buyume },
    { ad: "Gider", deger: p.gider },
    { ad: "Araçlar", deger: p.araclar.join(", ") },
  ].filter((b) => b.deger);
}

export const kapakAlt = (r: Roportaj) => `${r.proje.ad} röportajının kapağı`;

export type SoruSayfasi = { slug: string; soru: string; aciklama: string; yol: string; cevaplar: { r: Roportaj; soru: Soru }[] };

/** Ortak soruları, röportajlardaki gerçek cevaplarıyla eşleştirir. */
export function soruSayfalari(hepsi: Roportaj[]): SoruSayfasi[] {
  return sorular.map((s) => {
    const eslesme = s.eslesme as Record<string, number | undefined>;
    for (const [id, sira] of Object.entries(eslesme)) {
      const r = hepsi.find((x) => x.id === id);
      if (r && !r.sorular[sira!]) throw new Error(`sorular.json: ${id} içinde ${sira}. soru yok`);
    }
    return {
      slug: s.slug,
      soru: s.soru,
      aciklama: s.aciklama,
      yol: `/sorular/${s.slug}/`,
      cevaplar: hepsi.flatMap((r) => {
        const sira = eslesme[r.id];
        return sira === undefined ? [] : [{ r, soru: r.sorular[sira] }];
      }),
    };
  });
}

export type Grup = { ad: string; slug: string; liste: Roportaj[] };

/** Röportajları kategori ya da etikete göre toplar. Adresler eski siteyle aynıdır. */
export function grupla(hepsi: Roportaj[], alan: "categories" | "tags"): Grup[] {
  const m = new Map<string, Grup>();
  for (const r of hepsi)
    for (const ad of r.post.data[alan]) {
      const s = slug(ad);
      if (!m.has(s)) m.set(s, { ad, slug: s, liste: [] });
      const g = m.get(s)!;
      if (!g.liste.includes(r)) g.liste.push(r);
    }
  return [...m.values()].sort((a, b) => b.liste.length - a.liste.length || a.ad.localeCompare(b.ad, "tr"));
}

const KATEGORI: Record<string, { ad: string; aciklama: string }> = {
  ios: { ad: "Mobil uygulamalar", aciklama: "Telefon uygulaması ve oyunu yapanlarla röportajlar. Fikri, süresi, zorluğu ve geliriyle nasıl çıkardıklarını anlatıyorlar." },
  saas: { ad: "SaaS ve girişimler", aciklama: "Kütüphane otomasyonu, ürün yönetimi aracı, TUS çalışma platformu ve eğitim kiti yapanlarla röportajlar." },
  web: { ad: "Web siteleri", aciklama: "Web sitesi projelerinin sahipleriyle röportajlar. Hangi araçları seçtiklerini ve siteyi neye mal ettiklerini anlatıyorlar." },
  ajans: { ad: "Ajanslar", aciklama: "Ajans kuranlarla röportajlar. İlk müşteriyi, ekibi, bütçeyi ve gelir modelini kendileri anlatıyor." },
};

/** Kategorinin ekrandaki adı ve açıklaması. */
export const kategoriBilgi = (g: Grup) =>
  KATEGORI[g.slug] ?? { ad: g.ad, aciklama: `${g.ad} kategorisindeki röportajlar. Proje sahipleri ekibi, süreyi, gideri ve geliri kendileri anlatıyor.` };
