/** Okuma sayfası: ilerleme, ayarlar, kaldığın yer, görsel büyütme, bağlantı kopyalama. */
import { menuBoyu, menuKapat } from "@/scripts/menu";
import { olay } from "@/scripts/olay";
import { tema, temaAyarla, type Tema } from "@/scripts/tema";

const kok = document.documentElement;
const sayfa = document.querySelector<HTMLElement>("[data-okuma]")!;
const bul = <T extends HTMLElement = HTMLElement>(s: string) => sayfa.querySelector<T>(s)!;
const hepsi = <T extends HTMLElement = HTMLElement>(s: string) => [...sayfa.querySelectorAll<T>(s)];

const TERCIH = "fikrinhayati-okuma", YER = `fikrinhayati-okuma:${sayfa.dataset.okuma}`;
type Yer = { soru: string; yuzde: number };
const oku = <T>(k: string): T | null => { try { return JSON.parse(localStorage.getItem(k) ?? "null"); } catch { return null; } };
const yaz = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const sinirla = (x: number) => Math.max(0, Math.min(1, x));

const bolumler = hepsi("[data-bolum]"), sorular = hepsi("[data-soru]");
const metin = bul("[data-metin]"), kisali = metin.classList.contains("kisali");
const cizgi = bul("[data-ilerleme]"), dolgu = cizgi.firstElementChild as HTMLElement;
const yerBolum = bul("[data-yer-bolum]"), yerSoru = bul("[data-yer-soru]"), kalan = bul("[data-kalan]");
const kenar = bul("[data-kenar]"), kenarBolumler = hepsi("[data-kenar-bolum]"), kenarSorular = hepsi("[data-kenar-soru]");
const panel = bul("[data-panel]"), panelDugme = bul("[data-panel-dugme]");
const devam = bul("[data-devam]");

const kisaMi = () => kisali && kok.dataset.uzunluk === "kisa";
let suAn = -1;

function isaretle(liste: HTMLElement[], anahtar: string, id: string | undefined) {
  for (const a of liste) {
    if (id && a.dataset[anahtar] === id) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  }
}

/** Kenar listesi ekrandan uzunsa etkin soruyu görünür tutar. */
function kenardaGoster(a: HTMLElement | undefined) {
  if (!a || kenar.scrollHeight <= kenar.clientHeight) return;
  const k = kenar.getBoundingClientRect(), r = a.getBoundingClientRect();
  if (r.top < k.top || r.bottom > k.bottom) kenar.scrollTop += r.top - k.top - k.height / 2;
}

/** Çapayla gelinen soru üst çubuğun hemen altına oturur; etkin soru çizgisi onun biraz aşağısındadır. */
const ESIK = 130;

let bitti = false;
let sonYuzde = -1, sonKisa = false;
function olc() {
  const boy = innerHeight, hiza = boy * 0.55;
  const kutular = bolumler.map((b) => b.getBoundingClientRect());
  const bas = kutular[0].top, son = kutular.at(-1)!.bottom;
  const oran = sinirla((hiza - bas) / (son - bas)), yuzde = Math.round(oran * 100);
  dolgu.style.transform = `scaleX(${oran})`;
  kutular.forEach((k, i) => {
    const d = kenarBolumler[i]?.querySelector<HTMLElement>(".cizgi span");
    if (d) d.style.transform = `scaleY(${k.height ? sinirla((hiza - k.top) / k.height) : 0})`;
  });

  const esik = ESIK + menuBoyu();
  let i = -1;
  sorular.forEach((s, n) => { if (s.getBoundingClientRect().top <= esik) i = n; });

  if (yuzde !== sonYuzde || i !== suAn || kisaMi() !== sonKisa) {
    const toplam = Number(kisaMi() ? sayfa.dataset.kisa : sayfa.dataset.tam);
    cizgi.setAttribute("aria-valuenow", String(yuzde));
    kalan.textContent = yuzde >= 99 ? "Bitti" : yuzde < 1 ? `${toplam} dk` : `${Math.max(1, Math.ceil(toplam * (1 - oran)))} dk kaldı`;
    if (yuzde > 4) yaz(YER, { soru: sorular[Math.max(i, 0)].id, yuzde } satisfies Yer);
    if (yuzde >= 99 && !bitti) { bitti = true; olay(sayfa.dataset.bittiOlay ?? "roportaj-bitti", { roportaj: sayfa.dataset.okuma!, uzunluk: kisaMi() ? "kisa" : "tam" }); }
    sonYuzde = yuzde;
    sonKisa = kisaMi();
  }
  if (i !== suAn) {
    suAn = i;
    const s = sorular[i], b = s?.closest<HTMLElement>("[data-bolum]");
    yerBolum.textContent = b?.dataset.bolum || sayfa.dataset.ad!;
    yerSoru.textContent = s?.dataset.soru ?? sayfa.dataset.kisi!;
    kenarBolumler.forEach((k) => {
      const acik = k.dataset.kenarBolum === b?.id;
      k.classList.toggle("acik", acik);
      const a = k.querySelector(":scope > a");
      if (acik) a?.setAttribute("aria-current", "true"); else a?.removeAttribute("aria-current");
    });
    isaretle(kenarSorular, "kenarSoru", s?.id);
    isaretle(hepsi("[data-panel-yer]"), "panelYer", kisali ? b?.id : s?.id);
    kenardaGoster(kenarSorular.find((a) => a.dataset.kenarSoru === s?.id));
  }
}
let kare = 0;
const planla = () => { kare ||= requestAnimationFrame(() => { kare = 0; olc(); }); };
addEventListener("scroll", planla, { passive: true });
addEventListener("resize", planla);
new ResizeObserver(planla).observe(metin);

function git(s: HTMLElement | undefined, yumusak = false, odak = true) {
  if (!s) return;
  menuKapat();
  const sakin = matchMedia("(prefers-reduced-motion: reduce)").matches;
  s.scrollIntoView({ behavior: yumusak && !sakin ? "smooth" : "instant", block: "start" });
  if (odak) s.querySelector<HTMLElement>("h3")?.focus({ preventScroll: true });
}

/** Yazı boyutu ya da uzunluk değişince yükseklikler birkaç karede oturur; okunan soru yerinde kalır. */
function yerindeTut(s: HTMLElement) {
  git(s, false, false);
  requestAnimationFrame(() => requestAnimationFrame(() => { git(s, false, false); olc(); }));
}

/* Ayarlar */
function dugmeleriGuncelle() {
  const deger: Record<string, string> = { uzunluk: kisaMi() ? "kisa" : "tam", boyut: kok.dataset.boyut ?? "1", tema: tema() };
  for (const d of hepsi("[data-ayar]")) d.setAttribute("aria-pressed", String(deger[d.dataset.ayar!] === d.dataset.deger));
}
function ayarla(ayar: string, deger: string, sakla = true) {
  if (ayar === "tema") return temaAyarla(deger as Tema);
  const once = suAn;
  kok.dataset[ayar] = deger;
  if (sakla) yaz(TERCIH, { ...oku<object>(TERCIH), [ayar]: deger });
  dugmeleriGuncelle();
  if (once >= 0) yerindeTut(sorular[once]);
  olc();
}
for (const d of hepsi("[data-ayar]")) d.addEventListener("click", () => ayarla(d.dataset.ayar!, d.dataset.deger!));
addEventListener("tema", dugmeleriGuncelle);
dugmeleriGuncelle();

for (const d of hepsi("[data-tamami]"))
  d.addEventListener("click", () => {
    const s = d.closest<HTMLElement>("[data-soru]")!;
    suAn = sorular.indexOf(s);
    ayarla("uzunluk", "tam", false);
    s.querySelector<HTMLElement>("h3")?.focus({ preventScroll: true });
  });

/* Aa paneli */
function panelAc(ac: boolean, odak = false) {
  panel.hidden = !ac;
  panelDugme.setAttribute("aria-expanded", String(ac));
  if (!ac && odak) panelDugme.focus({ preventScroll: true });
}
panelDugme.addEventListener("click", () => panelAc(panel.hidden));
panel.addEventListener("click", (e) => { if ((e.target as Element).closest("a")) panelAc(false); });
document.addEventListener("pointerdown", (e) => {
  const h = e.target as Element;
  if (!panel.hidden && !panel.contains(h) && !panelDugme.contains(h)) panelAc(false);
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) panelAc(false, true); });
panel.parentElement!.addEventListener("focusout", (e) => {
  const h = e.relatedTarget as Node | null;
  if (h && !panel.contains(h) && h !== panelDugme) panelAc(false);
});

/* Kaldığın yer */
const kayit = oku<Yer>(YER), kayitSoru = kayit && sorular.find((s) => s.id === kayit.soru);
if (kayit && kayitSoru && kayit.yuzde > 4 && kayit.yuzde < 97) {
  bul("[data-devam-yer]").textContent = kayitSoru.dataset.soru!;
  devam.hidden = false;
  devam.addEventListener("click", () => git(kayitSoru, true));
}

/* Görsel büyütme */
const buyutec = document.querySelector<HTMLDialogElement>("[data-buyutec]")!;
let gorsel: HTMLImageElement | undefined;
for (const a of hepsi<HTMLAnchorElement>(".buyut"))
  a.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || !buyutec.showModal) return;
    e.preventDefault();
    const kucuk = a.querySelector("img")!;
    gorsel?.remove();
    gorsel = new Image(kucuk.width && Number(kucuk.getAttribute("width")), Number(kucuk.getAttribute("height")));
    gorsel.src = a.href;
    gorsel.alt = kucuk.alt;
    gorsel.classList.toggle("sigdir", !a.closest(".uzun"));
    buyutec.append(gorsel);
    buyutec.showModal();
    buyutec.scrollTop = 0;
  });
buyutec.addEventListener("click", (e) => {
  if (e.target === buyutec || (e.target as Element).closest("[data-buyutec-kapat]")) buyutec.close();
});

/* Bağlantı kopyalama */
const kopyala = bul("[data-kopyala]"), durum = bul("[data-kopya-durum]"), ilk = kopyala.textContent;
let sure = 0;
kopyala.addEventListener("click", async () => {
  let sonuc = "Kopyalandı";
  try { await navigator.clipboard.writeText(kopyala.dataset.kopyala!); olay("paylas", { yer: "baglanti", roportaj: sayfa.dataset.okuma! }); } catch { sonuc = "Kopyalanamadı"; }
  kopyala.textContent = durum.textContent = sonuc;
  clearTimeout(sure);
  sure = window.setTimeout(() => { kopyala.textContent = ilk; durum.textContent = ""; }, 3000);
});

for (const a of hepsi("[data-paylas]")) a.addEventListener("click", () => olay("paylas", { yer: a.dataset.paylas!, roportaj: sayfa.dataset.okuma! }));

olc();
