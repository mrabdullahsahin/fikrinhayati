/**
 * İncelemeler: kurucuların herkese açık yazılarından derlenen, kaynaklı yazılar.
 * Röportajlardan ayrı tutulur; Veriler tablosuna ve röportaj sayılarına girmez.
 */
import { getCollection, type CollectionEntry } from "astro:content";
import Slugger from "github-slugger";
import type { Okuma } from "@/lib/okuma";
import { duzMetin, html } from "@/lib/roportaj";

export type Inceleme = {
  id: string;
  yol: string;
  veri: CollectionEntry<"incelemeler">["data"];
  okuma: Okuma;
  dakika: number;
  kelime: number;
  tarih: string;
  kaynaklar: string[];
};
type Grafik = NonNullable<Inceleme["veri"]["grafikler"][string]>;

const say = (s: string) => (s.match(/\S+/g) || []).length;
const kacis = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

function grafikYaz(g: Grafik) {
  const oku = (v: number) => Math.round(v / g.bolen);
  const yaz = (v: number) => oku(v).toLocaleString("tr-TR");
  const enBuyuk = Math.max(...g.veri.flatMap((s) => s.slice(1) as number[]));
  const oran = (v: number) => `${((v / enBuyuk) * 100).toFixed(1)}%`;
  let govde: string;
  if (g.tur === "cift") {
    const [bir, iki] = g.diziler;
    const satir = (sinif: string, ad: string, v: number) =>
      `<span class="ray ${sinif}"><span class="gizli">${kacis(ad)}: </span><i style="width:${oran(v)}"></i><b>${yaz(v)}</b></span>`;
    govde =
      `<p class="aciklama" aria-hidden="true"><span class="bir">${kacis(bir)}</span><span class="iki">${kacis(iki)}</span></p><ul class="cift">` +
      g.veri.map(([ad, a, b]) => `<li><span class="ad">${kacis(String(ad))}</span><span>${satir("bir", bir, a as number)}${satir("iki", iki, b as number)}</span></li>`).join("") +
      "</ul>";
  } else {
    // Sütun çoksa yalnızca seçilen birkaç değer yazılır, ötekileri ekran okuyucu söyler.
    const seyrek = g.goster.length > 0;
    govde =
      `<ul class="sutunlar${seyrek ? " seyrek" : ""}">` +
      g.veri.map(([ad, v], i) => {
        const acik = !seyrek || g.goster.includes(String(ad));
        const metin = `${kacis(String(ad))}: ${yaz(v as number)} ${kacis(g.birim)}`;
        return `<li${acik ? ' class="acik"' : ""}${i === g.veri.length - 1 ? ' data-son=""' : ""} title="${metin}"><span class="gizli">${metin}</span>` +
          `<span class="alan" aria-hidden="true"><i style="height:${oran(v as number)}">${acik ? `<b>${yaz(v as number)}</b>` : ""}</i></span>` +
          (acik ? `<span class="ad" aria-hidden="true">${kacis(String(ad))}</span>` : "") + "</li>";
      }).join("") + "</ul>";
  }
  return `<figure class="grafik"><p class="baslik">${kacis(g.baslik)}</p><p class="alt">${kacis(g.alt)}</p>${govde}<figcaption>${kacis(g.kaynak)}</figcaption></figure>`;
}

async function cevir(md: string, d: Inceleme["veri"], id: string) {
  const s = (await html(md)).replace(/<a href="(https?:[^"]*)"/g, '<a href="$1" rel="noopener"');
  return s.replace(/<p>\[grafik: ([\w-]+)\]<\/p>/g, (_, ad) => {
    const g = d.grafikler[ad];
    if (!g) throw new Error(`${id}: "${ad}" adlı grafik yok`);
    return grafikYaz(g);
  });
}

async function hazirla(e: CollectionEntry<"incelemeler">): Promise<Inceleme> {
  const d = e.data, parca = (e.body ?? "").split(/^##\s+(.+?)\s*$/m), slugger = new Slugger();
  const adet = (parca.length - 1) / 2;
  if (d.kisaAdlar.length !== adet) throw new Error(`${e.id}: ${adet} başlık var, ${d.kisaAdlar.length} kısa ad verilmiş`);
  const sorular = [];
  for (let i = 0; i < adet; i++) {
    const soru = parca[i * 2 + 1];
    sorular.push({ id: slugger.slug(soru), soru, kisa: d.kisaAdlar[i], govde: await cevir(parca[i * 2 + 2].trim(), d, e.id), kapanis: "", ozet: "", ozetYeter: true });
  }
  const kelime = say(duzMetin(e.body ?? "")), dakika = Math.max(1, Math.round(kelime / 200));
  return {
    id: e.id,
    yol: `/incelemeler/${e.id}/`,
    veri: d,
    okuma: { giris: await cevir(parca[0].trim(), d, e.id), bolumler: [{ id: "bolum-1", ad: "", dakika, sorular }], bolumlu: false, kisaDakika: dakika },
    dakika,
    kelime,
    tarih: new Intl.DateTimeFormat("tr-TR", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" }).format(d.tarih),
    kaynaklar: [...new Set([...parca.at(-1)!.matchAll(/^- \[[^\]]+\]\(([^)]+)\)/gm)].map((m) => m[1]))],
  };
}

async function topla() {
  const l = await Promise.all((await getCollection("incelemeler", (e) => !e.data.taslak)).map(hazirla));
  return l.sort((a, b) => b.veri.tarih.getTime() - a.veri.tarih.getTime());
}

let onbellek: Promise<Inceleme[]> | undefined;

/** Yayındaki bütün incelemeler, yeniden eskiye. Geliştirirken bellekte tutulmaz, yoksa içerik değişince eskisi kalır. */
export const incelemeler = () => (import.meta.env.DEV ? topla() : (onbellek ??= topla()));
