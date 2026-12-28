/**
 * Sosyal medya seti.
 *   npm run paylasim -- <id>     tek röportaj
 *   npm run paylasim -- hepsi    bütün röportajlar, hesap görselleri ve kontak tablosu
 *   npm run paylasim -- hesap    yalnızca profil ve kapak görselleri
 */
import { readFileSync, existsSync, rmSync } from "node:fs";
import sharp from "sharp";
import { ADRES, RENK, boyut, ciz, dosyalar, gorsel, logo, roportajlar, satir, sigdir, sutun, yaz, yazi, yol } from "./temel.mjs";

const EN = 1080, BOY = 1350, KENAR = 72, IC = EN - 2 * KENAR;
const cizgi = `3px solid ${RENK.metin}`;
const kare = (...c) => sutun({ width: EN, height: BOY, padding: KENAR, justifyContent: "space-between" }, ...c);

/** Karelerin ortak alt satırı: solda logo, sağda verilen bilgi. */
const imza = async (sag) => satir({ justifyContent: "space-between", alignItems: "center", width: "100%" },
  satir({ background: RENK.sari, borderRadius: 6, padding: "6px 6px", marginLeft: -6 }, await logo(280)),
  yazi(sag, 34, { fontWeight: 500 }));

/** Tek satıra sığıyorsa tek satır, sığmıyorsa (uzun ya da birkaç kişi) en çok üç satır. */
const tekYaDaCok = (metin, en, punto) => sigdir(metin, { en, boy: punto * 1.2, enBuyuk: punto })
  .catch(() => sigdir(metin, { en, boy: 110, enBuyuk: punto - 6 }));

/** Kişi ve proje; ikisi aynıysa ya da biri yoksa olanı yazar. */
const kimlik = async (r, en, punto = 44) => sutun({ width: en },
  r.kisi && (await tekYaDaCok(r.kisi, en, punto)),
  await sigdir([r.ad, r.ay].filter(Boolean).join(", "), { en, boy: punto * 2.2, enBuyuk: punto - 8, fontWeight: 500, marginTop: r.kisi ? 8 : 0 }));

/** Öğenin verilen endeki yüksekliği; kalan yeri hesaplamak için. */
const yukseklik = async (oge, en) => (await boyut(oge, en)).height;

const KARE = {
  "1-kapak-1080x1350": async (r) => {
    const kapak = await gorsel(r.kapak, IC, { borderRadius: 10 });
    const kim = await kimlik({ ...r, ay: "" }, 560, 40);
    const boy = Math.min(400, BOY - 2 * KENAR - kapak.props.height - 52 - 56 - (await yukseklik(kim, 560)));
    return [RENK.sari, kare(
      sutun({}, kapak, satir({ marginTop: 52 }, await sigdir(r.baslik, { en: IC, boy, enBuyuk: 104, lineHeight: 1.06 }))),
      satir({ justifyContent: "space-between", alignItems: "flex-end" }, kim, yazi(ADRES, 34, { fontWeight: 500 })))];
  },

  "2-rakam-1080x1350": async (r) => {
    if (!r.rakam || !r.rakamNe) return null;
    return [RENK.krem, kare(
      satir({ borderBottom: cizgi, paddingBottom: 30, width: IC }, await sigdir(r.ad, { en: IC, boy: 130, enBuyuk: 60 })),
      sutun({}, await buyukRakam(r.rakam),
        satir({ marginTop: 34 + (/[gjpqyçş]/.test(r.rakam.split(" ").at(-1)) ? 26 : 0) }, await sigdir(r.rakamNe, { en: IC, boy: 200, enBuyuk: 72, lineHeight: 1.1 }))),
      await imza(ADRES))];
  },

  "3-kunye-1080x1350": async (r) => {
    const n = r.kunye.length;
    if (!n) return null;
    // Az satırda değer etiketin altına iner ve büyür, çok satırda yan yana durur.
    const alt = n <= 5;
    const enBuyuk = n <= 2 ? 84 : n === 3 ? 72 : n === 4 ? 60 : n === 5 ? 50 : 40;
    const ust = sutun({}, await sigdir(r.ad, { en: IC, boy: 190, enBuyuk: 104, lineHeight: 1.02 }),
      r.ay && yazi(`${r.ay} tarihli röportajdan`, 34, { fontWeight: 500, marginTop: 14 }));
    const yer = BOY - 2 * KENAR - (await yukseklik(ust, IC)) - 61 - 90;
    const tablo = (punto) => sutun({ width: IC }, ...r.kunye.map(([k, v]) => (alt ? sutun : satir)(
      { borderTop: cizgi, width: IC, ...(alt ? { paddingTop: 16, paddingBottom: n <= 3 ? 44 : 22 } : { padding: `${punto / 2}px 0`, alignItems: "center" }) },
      yazi(k, alt ? 32 : Math.min(34, punto), { fontWeight: 500, ...(alt ? { marginBottom: 6 } : { width: 270, flexShrink: 0 }) }),
      yazi(v, punto, { width: alt ? IC : IC - 270, lineHeight: 1.08, textWrap: "balance" }))),
      satir({ borderTop: cizgi, width: IC, height: 3 }));
    let punto = enBuyuk;
    while ((await yukseklik(tablo(punto), IC)) > yer) if ((punto -= 2) < 26) throw new Error("Künye kareye sığmıyor.");
    return [RENK.sari, kare(ust, tablo(punto), await imza(ADRES))];
  },

  "4-alinti-1080x1350": async (r) => {
    const a = r.alinti();
    if (!a) return null;
    const alt = sutun({}, satir({ borderTop: cizgi, paddingTop: 28, marginBottom: 56, width: IC }, await kimlik(r, IC)), await imza(ADRES));
    const boy = Math.min(830, BOY - 2 * KENAR - 60 - (await yukseklik(alt, IC)));
    return [RENK.krem, kare(await sigdir(tirnakla(a), { en: IC, boy, enBuyuk: 116, enKucuk: 40, lineHeight: 1.12 }), alt)];
  },

  "5-son-1080x1350": async (r) => [RENK.sari, kare(
    yazi(`Röportajın tamamı ${ADRES}’da`, 100, { lineHeight: 1.08, width: IC }),
    sutun({}, await gorsel(r.kapak, 720, { borderRadius: 10, marginBottom: 32 }), await kimlik(r, IC)),
    await logo(IC + 30, { marginLeft: -15, marginBottom: -20 }))],

  // Üstte 250, altta 340 px hikâye arayüzüne bırakılır.
  "hikaye-1080x1920": async (r) => {
    const kapak = await gorsel(r.kapak, IC, { borderRadius: 10, marginTop: 48 });
    const alt = sutun({}, await kimlik({ ...r, ay: "" }, IC, 48), yazi(`Röportajın tamamı ${ADRES}’da`, 40, { fontWeight: 500, marginTop: 20 }));
    const boy = Math.min(390, 1920 - 250 - 340 - 74 - 48 - kapak.props.height - 80 - (await yukseklik(alt, IC)));
    return [RENK.sari, sutun({ width: EN, height: 1920, padding: `250px ${KENAR}px 340px`, justifyContent: "space-between" },
      await logo(420, { marginLeft: -7 }),
      sutun({}, await sigdir(r.baslik, { en: IC, boy, enBuyuk: 112, lineHeight: 1.05 }), kapak),
      alt), { ust: 250, alt: 340 }];
  },

  "yatay-1600x900": async (r) => {
    const uc = r.kunye.slice(0, 3);
    const kol = (1600 - 144 - 40 * 2) / 3;
    const kim = await kimlik({ ...r, ay: "" }, 620, 38);
    const boy = Math.min(330, 450 - 30 - (await yukseklik(kim, 620)));
    return [RENK.sari, sutun({ width: 1600, height: 900, padding: KENAR, justifyContent: "space-between" },
      satir({ justifyContent: "space-between" },
        sutun({ width: 620, height: 450, justifyContent: "space-between" },
          await sigdir(r.baslik, { en: 620, boy, enBuyuk: 76, lineHeight: 1.06 }), kim),
        await gorsel(r.kapak, 800, { borderRadius: 10 })),
      uc.length > 0 && satir({ borderTop: cizgi, paddingTop: 24, gap: 40 }, ...await Promise.all(uc.map(async ([k, v]) =>
        sutun({ width: kol }, yazi(k, 28, { fontWeight: 500, marginBottom: 6 }), await sigdir(v, { en: kol, boy: 92, enBuyuk: 40 }))))),
      satir({ justifyContent: "space-between", alignItems: "center" }, await logo(280, { marginLeft: -5 }), yazi(ADRES, 34, { fontWeight: 500 })))];
  },
};

/** Alıntının içinde çift tırnak varsa dıştakiler konmaz; metin olduğu gibi kalır. */
const tirnakla = (a) => (/[“”]/.test(a) ? a : `“${a}”`);

/** Rakamı kareyi dolduracak boyda, tek satırda ya da "2 / milyon" gibi iki satırda verir. */
async function buyukRakam(metin) {
  const st = { fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 0.86, whiteSpace: "nowrap" };
  const olc = async (s) => (await boyut(yazi(s, 100, st))).width / 100;
  const parca = metin.split(" ");
  const tek = Math.min(480, (IC - 10) / (await olc(metin)));
  const enUzun = Math.max(...await Promise.all(parca.map(olc)));
  const cok = Math.min(700 / parca.length / 0.86, (IC - 10) / enUzun);
  const katla = parca.length > 1 && cok > tek * 1.2;
  const punto = Math.floor(katla ? cok : tek);
  if (punto < 90) return sigdir(metin, { en: IC, boy: 600, enBuyuk: 160, fontWeight: 800, lineHeight: 0.95 });
  return sutun({ marginLeft: -punto * 0.03 }, ...(katla ? parca : [metin]).map((s) => yazi(s, punto, st)));
}

/* ---------- Gönderi metni ---------- */

const UTM = JSON.parse(readFileSync(yol("src/data/utm.json"), "utf8"));
const utm = (adres, yer) => `${adres}?${new URLSearchParams(Object.entries(UTM[yer]).map(([k, v]) => [`utm_${k}`, v]))}`;
/** X her bağlantıyı 23 karakter sayar. */
const xBoyu = (s) => s.replace(/https:\/\/\S+/g, "x".repeat(23)).length;

const noktala = (s) => (/[.!?…]$/.test(s) ? s : `${s}.`);
const cumleler = (...c) => c.filter(Boolean).join("\n\n");

export function metin(r) {
  const giris = [r.kisi && `${r.kisi} ile`, `${r.ad} röportajı${r.ay ? `, ${r.ay}` : ""}.`].filter(Boolean).join(" ");
  const kunye = r.kunye.map(([k, v]) => `${k}: ${v}`);
  const a = r.alinti() && tirnakla(r.alinti());
  const etiket = ["#fikrinhayati", r.tur && `#${r.tur.toLocaleLowerCase("tr").replace(/[^\p{L}\p{N}]/gu, "")}`].filter(Boolean).join(" ");

  let x = "";
  for (let n = Math.min(3, kunye.length); n >= 0; n--) {
    x = cumleler(noktala(r.baslik), giris, kunye.slice(0, n).join("\n"), utm(r.adres, "hesap-x"));
    if (xBoyu(x) <= 280) break;
  }
  if (xBoyu(x) > 280) x = cumleler(giris, utm(r.adres, "hesap-x"));
  if (xBoyu(x) > 280) throw new Error(`X metni 280 karakteri aşıyor (${xBoyu(x)}).`);
  const linkedin = cumleler(noktala(r.baslik), giris, kunye.join("\n"), a, `Röportajın tamamı: ${utm(r.adres, "hesap-linkedin")}`);
  const instagram = cumleler(noktala(r.baslik), giris, a, `Röportajın tamamı ${ADRES}’da.`, etiket);
  return `X\n\n${x}\n\n\nLinkedIn\n\n${linkedin}\n\n\nInstagram\n\n${instagram}\n`;
}

/* ---------- Üretim ---------- */

const png = (b) => sharp(b).png({ compressionLevel: 9, palette: false }).toBuffer();

async function set(r) {
  const klasor = `paylasim/${r.id}`;
  rmSync(yol(klasor), { recursive: true, force: true });
  const gonderi = metin(r); // alıntı röportajda yoksa kare çizilmeden burada durur
  const atlanan = [];
  for (const [ad, kur] of Object.entries(KARE)) {
    const [en, boy] = ad.match(/(\d+)x(\d+)$/).slice(1).map(Number);
    const k = await kur(r);
    if (!k) { atlanan.push(ad.replace(/-\d+x\d+$/, "")); continue; }
    const [zemin, oge, secenek] = k;
    yaz(yol(klasor, `${ad}.png`), await png(await ciz(oge, en, boy, { zemin, pay: 48, ...secenek })));
  }
  yaz(yol(klasor, "metin.txt"), gonderi);
  console.log(`${klasor}${atlanan.length ? ` (verisi olmadığı için üretilmeyen: ${atlanan.join(", ")})` : ""}`);
}

async function hesap(R) {
  const al = (n, en) => Promise.all(R.slice(0, n).map((r) => gorsel(r.kapak, en, { borderRadius: 6 })));
  const tanitim = "Türkiye’den projelerin nasıl yapıldığını sahipleri rakamlarıyla anlatıyor";
  const is = {
    // Yuvarlak kırpmada logonun köşeleri dairenin içinde kalır.
    "profil-1000x1000": satir({ width: 1000, height: 1000, alignItems: "center", justifyContent: "center" }, await logo(860)),
    // Sol alt köşe profil resmine ayrılır.
    "x-kapak-1500x500": satir({ width: 1500, height: 500, padding: "56px 56px", justifyContent: "space-between", alignItems: "center" },
      sutun({ width: 560, height: 388 }, await sigdir(tanitim, { en: 560, boy: 220, enBuyuk: 60, lineHeight: 1.08 })),
      satir({ flexWrap: "wrap", width: 3 * 250 + 32, gap: 16 }, ...await al(6, 250))),
    "linkedin-kapak-1128x191": satir({ width: 1128, height: 191, padding: "0 32px 0 236px", justifyContent: "space-between", alignItems: "center" },
      await sigdir(tanitim, { en: 380, boy: 140, enBuyuk: 34, lineHeight: 1.1 }),
      satir({ gap: 14 }, ...await al(2, 217))),
  };
  for (const [ad, oge] of Object.entries(is)) {
    const [en, boy] = ad.match(/(\d+)x(\d+)$/).slice(1).map(Number);
    yaz(yol("paylasim/hesap", `${ad}.png`), await png(await ciz(oge, en, boy, { zemin: RENK.sari, pay: 20 })));
  }
  console.log("paylasim/hesap");
}

/** Bütün setleri tek resimde yan yana dizer. */
async function kontak(R) {
  const y = 460, ara = 14, parca = [];
  let enGenis = 0;
  for (const [i, r] of R.entries()) {
    let x = ara;
    for (const f of dosyalar(yol("paylasim", r.id)).filter((f) => f.endsWith(".png"))) {
      const { data, info } = await sharp(yol("paylasim", r.id, f)).resize({ height: y }).toBuffer({ resolveWithObject: true });
      parca.push({ input: data, left: x, top: ara + i * (y + ara) });
      x += info.width + ara;
    }
    enGenis = Math.max(enGenis, x);
  }
  yaz(yol("paylasim/kontak.png"), await sharp({ create: { width: enGenis, height: ara + R.length * (y + ara), channels: 3, background: "#8a8a8a" }, limitInputPixels: false })
    .composite(parca).png({ palette: true, quality: 90 }).toBuffer());
  console.log("paylasim/kontak.png");
}

const istek = process.argv[2];
const R = roportajlar();
const secilen = istek === "hepsi" ? R : R.filter((r) => r.id === istek);
if (istek !== "hesap" && !secilen.length) {
  console.error(`${istek ? `"${istek}" adlı röportaj yok.` : "Hangi röportaj?"}\n\nnpm run paylasim -- <id | hepsi | hesap>\n\n${R.map((r) => r.id).join("\n")}`);
  process.exit(1);
}
for (const r of secilen) {
  try { await set(r); } catch (e) { console.error(`${r.id}: ${e.message}`); process.exitCode = 1; }
}
if (istek === "hepsi" || istek === "hesap") await hesap(R);
if (istek === "hepsi") await kontak(R.filter((r) => existsSync(yol("paylasim", r.id))));
