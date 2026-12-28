/**
 * Röportajları okur, asla yazmaz. Metinle ilgili her düzeltme (eski Hugo kısa
 * kodları, bozuk görsel adresi) burada, yalnızca ekrana basılırken yapılır.
 */
import { createMarkdownProcessor } from "@astrojs/markdown-remark";
import { getCollection, type CollectionEntry } from "astro:content";
import Slugger from "github-slugger";
import projeler from "@/data/projeler.json";

export type Suzgec = {
  tur: "mobil" | "web" | "diger";
  ekip: "tek" | "kucuk" | "buyuk";
  gelir: "var" | "yok" | "bilinmiyor";
  buyume: string[];
};

/** Künye ve tablo bilgileri. Yeni röportajda yalnızca ad ile kisi zorunlu. */
export type Proje = {
  ad: string;
  /** Google’da aranan tam ad, kısa addan farklıysa. */
  aramaAdi: string;
  kisi: string;
  tur: string;
  baslik: string;
  /** Arama sonucuna sığan başlık; boşsa asıl başlık kullanılır. */
  kisaBaslik: string;
  ekip: string;
  ekipSayi: number;
  sure: string;
  sureGun: number;
  gider: string;
  gelir: string;
  buyume: string;
  araclar: string[];
  etiket: string[];
  suzgec: Suzgec;
  rakam: string;
  rakamNe: string;
  ilkMusteri: string;
  zorluk: string;
  ders: string;
  kunye: string[][];
};

export type Soru = { sira: number; id: string; soru: string; md: string; kelime: number };

export type Roportaj = {
  id: string;
  yol: string;
  post: CollectionEntry<"posts">;
  proje: Proje;
  giris: string;
  sorular: Soru[];
  kelime: number;
  dakika: number;
  tarih: string;
  ay: string;
  kapak: string;
};

const bos: Proje = {
  ad: "", aramaAdi: "", kisi: "", tur: "Proje", baslik: "", kisaBaslik: "", ekip: "", ekipSayi: 0, sure: "", sureGun: 0,
  gider: "", gelir: "", buyume: "", araclar: [], etiket: [],
  suzgec: { tur: "diger", ekip: "kucuk", gelir: "bilinmiyor", buyume: [] },
  rakam: "", rakamNe: "", ilkMusteri: "", zorluk: "", ders: "", kunye: [],
};

/** Eski Hugo kısa kodunu bağlantıya, sonuna tırnak kaçmış görsel adresini doğrusuna çevirir. */
export const temizle = (md: string) =>
  md
    .replace(
      /\{\{<\s*a_blank\s+title="([^"]*)"\s+url="([^"]*)"\s*>\}\}/g,
      (_, ad, url) => `[${ad}](<${url}>)`,
    )
    .replace(/(!\[[^\]]*\]\([^)\s"]+\.(?:jpe?g|png|webp))"\)/g, "$1)");

const duz = (md: string) =>
  temizle(md)
    .replace(/!\[[^\]]*\]\((?:<[^>]*>|[^)]*)\)/g, " ")
    .replace(/\[([^\]]*)\]\((?:<[^>]*>|[^)]*)\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/^\s*(?:---|>|#{1,6}|[-*]|\d+\.)\s+/gm, " ")
    .replace(/^---$/gm, " ")
    .replace(/[*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();

/** Markdown imlerinden arınmış düz metin; kelimelere dokunmaz. */
export const duzMetin = duz;

const say = (s: string) => (s.match(/\S+/g) || []).length;

const tarihYaz = (d: Date, o: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("tr-TR", { timeZone: "UTC", ...o }).format(d);

function ayir(govde: string) {
  const parca = govde.split(/^#{5}\s+(.+?)\s*#*$/m);
  const slugger = new Slugger();
  const sorular: Soru[] = [];
  for (let i = 1; i < parca.length; i += 2) {
    const soru = parca[i].replace(/[*_`]/g, "").trim();
    sorular.push({
      sira: sorular.length,
      id: slugger.slug(soru),
      soru,
      md: temizle(parca[i + 1].trim()),
      kelime: say(duz(parca[i + 1])),
    });
  }
  return { giris: temizle(parca[0].trim()), sorular };
}

let onbellek: Promise<Roportaj[]> | undefined;

/** Yayındaki bütün röportajlar, yeniden eskiye. Geliştirirken bellekte tutulmaz, yoksa içerik değişince eskisi kalır. */
export const roportajlar = () => (import.meta.env.DEV ? topla() : (onbellek ??= topla()));

async function topla() {
  const posts = await getCollection("posts", (p) => p.data.draft !== true);
  return posts
    .map((post): Roportaj => {
      const { giris, sorular } = ayir(post.body ?? "");
      const ek = (projeler as Record<string, Partial<Proje>>)[post.id] ?? {};
      const proje: Proje = { ...bos, ...ek };
      proje.ad ||= post.data.title;
      proje.baslik ||= post.data.title;
      const kelime = say(duz(giris)) + sorular.reduce((t, s) => t + s.kelime, 0);
      return {
        id: post.id,
        yol: `/blog/${post.id}/`,
        post,
        proje,
        giris,
        sorular,
        kelime,
        dakika: Math.max(1, Math.round(kelime / 200)),
        tarih: tarihYaz(post.data.date, { day: "numeric", month: "long", year: "numeric" }),
        ay: tarihYaz(post.data.date, { month: "long", year: "numeric" }),
        kapak: post.data.image,
      };
    })
    .sort((a, b) => b.post.data.date.getTime() - a.post.data.date.getTime());
}

let islemci: ReturnType<typeof createMarkdownProcessor> | undefined;

/** Bir cevabın markdown metnini HTML'ye çevirir. */
export async function html(md: string) {
  islemci ??= createMarkdownProcessor({ syntaxHighlight: false });
  return (await (await islemci).render(md)).code;
}
