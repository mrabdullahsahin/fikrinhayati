import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

const posts = defineCollection({
  loader: glob({ pattern: ["**/*.md", "!**/-*.md"], base: "src/content/posts" }),
  schema: z.object({
    title: z.string(),
    meta_title: z.string().optional(),
    description: z.string().optional(),
    date: z.date(),
    image: z.string(),
    categories: z.array(z.string()).default([]),
    authors: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().optional(),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "src/content/pages" }),
  schema: z.object({
    title: z.string(),
    meta_title: z.string().optional(),
    description: z.string().optional(),
    draft: z.boolean().optional(),
  }),
});

/** Kurucunun herkese açık yazılarından derlenen yazılar. Künyedeki her bilginin tarihi ve kaynağı zorunludur. */
const incelemeler = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "src/content/incelemeler" }),
  schema: z.object({
    ad: z.string(),
    kisi: z.string(),
    baslik: z.string(),
    kisaBaslik: z.string(),
    aciklama: z.string(),
    tarih: z.date(),
    kapak: z.string(),
    kunye: z.array(z.object({ ad: z.string(), deger: z.string(), tarih: z.string(), kaynak: z.string(), adres: z.url() })),
    /** Liste sayfasındaki filtreler. Araçlar künyeden okunur. */
    suzgec: z.object({
      ekip: z.enum(["tek", "ekip"]),
      model: z.array(z.enum(["abonelik", "tek-seferlik", "reklam", "komisyon"])).min(1),
      buyume: z.array(z.enum(["tavsiye", "reklam", "icerik", "sosyal", "etkinlik"])),
    }),
    /** Kenarda ve okuma çubuğunda görünen kısa adlar, başlık sırasıyla. */
    kisaAdlar: z.array(z.string()),
    grafikler: z.record(z.string(), z.object({
      tur: z.enum(["sutun", "cift"]),
      baslik: z.string(),
      alt: z.string(),
      birim: z.string().default(""),
      diziler: z.array(z.string()).default([]),
      goster: z.array(z.string()).default([]),
      bolen: z.number().default(1),
      kaynak: z.string(),
      veri: z.array(z.array(z.union([z.string(), z.number()]))),
    })).default({}),
    taslak: z.boolean().default(false),
  }),
});

export const collections = { posts, pages, incelemeler };
