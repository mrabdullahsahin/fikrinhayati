/**
 * Röportaj okuma sayfasının verisi. Cevap metni röportaj dosyasından gelir;
 * src/data/okuma/<id>.json yalnızca bölüm, kısa etiket, kişinin kendi
 * cümlelerinden seçilmiş özet ve kenar rakamını ekler. Dosya yoksa sayfa
 * bölümsüz ve yalnızca tam metinle çalışır.
 */
import { join } from "node:path";
import sharp from "sharp";
import { olcekler } from "@/lib/gorsel";
import { html, type Roportaj, type Soru } from "@/lib/roportaj";

type Ek = { bolum: string; kisa: string; ozet: string; not?: { rakam: string; ne: string } };

export type OkumaSorusu = {
  id: string;
  soru: string;
  /** Kenarda ve okuma çubuğunda görünen kısa ad. */
  kisa: string;
  govde: string;
  /** Röportajın altındaki ortak iletişim notu, yalnızca son soruda. */
  kapanis: string;
  ozet: string;
  /** Özet cevabın kendisi kadarsa "Cevabın tamamı" düğmesi gerekmez. */
  ozetYeter: boolean;
  not?: { rakam: string; ne: string };
};
export type Bolum = { id: string; ad: string; dakika: number; sorular: OkumaSorusu[] };
export type Okuma = { giris: string; bolumler: Bolum[]; bolumlu: boolean; kisaDakika: number };

const dosyalar = import.meta.glob<Ek[]>("../data/okuma/*.json", { eager: true, import: "default" });
const say = (s: string) => (s.match(/\S+/g) || []).length;

/** Düz metindeki tırnak ve üç noktayı cevaplarla aynı biçimde basar. */
export const tirnak = (s: string) =>
  s
    .replace(/\.\.\./g, "…")
    .replace(/(^|[\s(“])"/g, "$1“")
    .replace(/"/g, "”")
    .replace(/(^|[\s(“])'/g, "$1‘")
    .replace(/'/g, "’");

const olculer = new Map<string, Promise<{ en: number; boy: number }>>();
/** public altındaki görselin ölçüsü; sayfa yüklenirken metin zıplamasın diye. */
export function olcu(yol: string) {
  if (!olculer.has(yol))
    olculer.set(
      yol,
      sharp(join(process.cwd(), "public", decodeURIComponent(yol)))
        .metadata()
        .then((m) => ({ en: m.width, boy: m.height })),
    );
  return olculer.get(yol)!;
}

const ozellik = (etiket: string, ad: string) => etiket.match(new RegExp(`\\s${ad}="([^"]*)"`))?.[1] ?? "";
const RESIM = /<p>\s*(<img [^>]*>)\s*<\/p>(?:\s*<blockquote>\s*<p><em>([\s\S]*?)<\/em><\/p>\s*<\/blockquote>)?/g;

/** Markdown çıktısını sayfa düzenine uyarlar; kelimelere dokunmaz. */
async function duzenle(kaynak: string, adsiz: () => string) {
  let s = kaynak
    .replace(/<p align="center">\s*(?:<\/p>)?/g, "")
    .replace(/(<\/blockquote>)\s*<\/p>/g, "$1")
    .replace(/<p>\s*<\/p>/g, "")
    .replace(/<h6[^>]*>/g, "<h4>")
    .replace(/<\/h6>/g, "</h4>")
    .replace(/<a href="ttps:/g, '<a href="https:')
    .replace(/<a href="(https?:[^"]*)"/g, '<a href="$1" rel="noopener"');

  const parcalar: string[] = [];
  let son = 0;
  for (const m of s.matchAll(RESIM)) {
    const src = ozellik(m[1], "src"), { en, boy } = await olcu(src);
    const alt = ozellik(m[1], "alt") || adsiz(), yazi = m[2];
    const o = olcekler(decodeURIComponent(src));
    const uzun = boy > en * 1.5, dar = !uzun && (en <= 500 || boy > en * 0.9);
    const sinif = uzun ? (yazi ? "uzun" : "telefon") : dar ? "dar" : "";
    const ipucu = uzun && yazi ? '<span class="ipucu">Tamamını görmek için görseli büyüt.</span>' : "";
    parcalar.push(
      s.slice(son, m.index),
      `<figure${sinif && ` class="${sinif}"`}><a class="buyut" href="${src}" aria-label="Görseli büyüt: ${alt}">` +
        `<img src="${o.src}"${o.srcset && ` srcset="${o.srcset}" sizes="${sinif === "telefon" ? "240px" : "(max-width: 800px) calc(100vw - 40px), 740px"}"`} alt="${alt}" width="${en}" height="${boy}" loading="lazy" decoding="async"></a>` +
        (yazi ? `<figcaption>${yazi}${ipucu && " " + ipucu}</figcaption>` : "") +
        "</figure>",
    );
    son = m.index + m[0].length;
  }
  s = parcalar.join("") + s.slice(son);
  return s.replace(/(?:<figure class="telefon">[\s\S]*?<\/figure>\s*){2,}/g, '<div class="ekranlar">$&</div>');
}

const KAPANIS = /\n---\s*\n([^#]*?)\n---\s*$/;
const sade = (s: string) => s.replace(/<[^>]+>/g, "").replace(/\s+/g, "");

export async function okuma(r: Roportaj): Promise<Okuma> {
  let ek = dosyalar[`../data/okuma/${r.id}.json`];
  if (ek && ek.length !== r.sorular.length) {
    console.warn(`${r.id}: okuma verisi soru sayısıyla tutmuyor, bölümsüz gösteriliyor.`);
    ek = undefined as unknown as Ek[];
  }
  let sira = 0;
  const adsiz = () => `${r.proje.ad} ekran görüntüsü ${++sira}`;

  const hazirla = async (s: Soru, i: number): Promise<OkumaSorusu> => {
    const e = ek?.[i], m = s.md.match(KAPANIS);
    const govde = await duzenle(await html(m ? s.md.slice(0, m.index) : s.md), adsiz);
    const ozet = tirnak(e?.ozet ?? "");
    return {
      id: s.id,
      soru: tirnak(s.soru),
      kisa: tirnak(e?.kisa ?? s.soru),
      govde,
      kapanis: m ? await duzenle(await html(m[1].trim()), adsiz) : "",
      ozet,
      ozetYeter: !!ozet && sade(govde) === ozet.replace(/\s+/g, "").replace(/&/g, "&#x26;"),
      not: e?.not && { rakam: tirnak(e.not.rakam), ne: tirnak(e.not.ne) },
    };
  };

  const giris = r.giris ? await duzenle(await html(r.giris), adsiz) : "";
  const bolumler: Bolum[] = [];
  const kelimeler: number[] = [];
  for (const [i, s] of r.sorular.entries()) {
    const ad = ek?.[i].bolum ?? "";
    if (!bolumler.length || bolumler.at(-1)!.ad !== ad) {
      bolumler.push({ id: `bolum-${bolumler.length + 1}`, ad, dakika: 0, sorular: [] });
      kelimeler.push(0);
    }
    bolumler.at(-1)!.sorular.push(await hazirla(s, i));
    kelimeler[kelimeler.length - 1] += s.kelime;
  }
  bolumler.forEach((b, i) => (b.dakika = Math.max(1, Math.round(kelimeler[i] / 200))));
  const kisaKelime = (ek ?? []).reduce((t, e) => t + say(e.ozet), 0);
  return { giris, bolumler, bolumlu: !!ek, kisaDakika: Math.max(1, Math.round(kisaKelime / 200)) };
}

/** Aynı türden, ortak etiketi en çok olan üç röportaj; eşitlikte tarihçe en yakını. */
export function benzerler(r: Roportaj, hepsi: Roportaj[], adet = 3) {
  const yer = hepsi.findIndex((x) => x.id === r.id);
  return hepsi
    .map((x, i) => ({
      x,
      uzaklik: Math.abs(i - yer),
      puan:
        (x.proje.suzgec.tur === r.proje.suzgec.tur ? 3 : 0) +
        (x.proje.tur === r.proje.tur ? 1 : 0) +
        x.proje.etiket.filter((e) => r.proje.etiket.includes(e)).length,
    }))
    .filter((a) => a.x.id !== r.id)
    .sort((a, b) => b.puan - a.puan || a.uzaklik - b.uzaklik || (a.x.id < b.x.id ? -1 : 1))
    .slice(0, adet)
    .map((a) => a.x);
}
