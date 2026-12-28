/**
 * Sponsorlar src/data/sponsorlar.json dosyasında durur. Tarihi gelmeyen ya da
 * biten sponsor derlemede atlanır; derlemeden sonra süresi biteni Alt.astro gizler.
 */
import { z } from "astro/zod";
import liste from "@/data/sponsorlar.json";

export const YERLER = [
  { id: "yazi", ad: "Röportaj ve inceleme sonu", aciklama: "Bütün röportajların ve incelemelerin altında çıkar. Yazıyı sonuna kadar okuyan kişi görür." },
  { id: "ana-sayfa", ad: "Ana sayfa", aciklama: "Ana sayfada röportaj listesinin hemen altında çıkar." },
  { id: "alt", ad: "Alt bölüm", aciklama: "Sitenin bütün sayfalarında, en altta markanın adı ve bağlantısı yer alır." },
] as const;
export type Yer = (typeof YERLER)[number]["id"];

const gun = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const sema = z.array(
  z.object({
    ad: z.string().min(1),
    metin: z.string().min(1).max(140),
    adres: z.string().url().startsWith("https://"),
    logo: z.string().startsWith("/images/").optional(),
    yerler: z.array(z.enum(["yazi", "ana-sayfa", "alt"])).min(1),
    baslangic: gun,
    bitis: gun,
  }).strict().refine((s) => s.baslangic <= s.bitis, "bitis, baslangic tarihinden önce"),
);
export type Sponsor = z.infer<typeof sema>[number];

const hepsi = sema.parse(liste);
const bugun = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul" }).format(new Date());

export const sponsorlar = (yer: Yer) => hepsi.filter((s) => s.yerler.includes(yer) && s.baslangic <= bugun && bugun <= s.bitis);

/** Sponsor kendi istatistiğinde ziyaretin buradan geldiğini görür. */
export function sponsorAdresi(s: Sponsor, yer: Yer) {
  const u = new URL(s.adres);
  for (const [k, v] of [["source", "fikrinhayati"], ["medium", "sponsor"], ["campaign", yer]]) if (!u.searchParams.has(`utm_${k}`)) u.searchParams.set(`utm_${k}`, v);
  return u.href;
}
