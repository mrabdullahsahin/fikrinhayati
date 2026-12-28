/** Projeni anlat: taslağı saklar, durumu gösterir, cevapları gönderir. */
import { gelis, olay } from "@/scripts/olay";

type Taslak = { v: Record<string, string | boolean>; open: Record<string, boolean> };

const $ = <T extends HTMLElement>(s: string, k: ParentNode = document) => k.querySelector<T>(s)!;
const $$ = <T extends HTMLElement>(s: string, k: ParentNode = document) => [...k.querySelectorAll<T>(s)];

const ANAHTAR = "fikrinhayati-anlat";
const KIMLIK = ["ad", "eposta", "proje"];
const TEMEL = ["fikir", "ilk", "zor"];
const BEKLEME = 20_000;
const GOVDE_SINIRI = 1500;

const form = $<HTMLFormElement>("form[data-endpoint]");
const endpoint = form.dataset.endpoint ?? "";
const adres = form.dataset.eposta!;
const davet = $<HTMLTextAreaElement>("#p-davet");
const onay = $<HTMLInputElement>("#p-onay");
const tuzak = $<HTMLInputElement>("[name=ek_not]");
const hata = $("[data-hata]");
const gonderDugme = $<HTMLButtonElement>("button[type=submit]", form);
const alanlar = [...$$<HTMLInputElement | HTMLTextAreaElement>("input[name]:not([type=checkbox]):not([name=ek_not]), textarea[name]", form), davet];
const alan = Object.fromEntries(alanlar.map((a) => [a.name, a]));
const bolumler = $$("[data-bolum]", form);

let tur = "";
let taslakVardi = false;
let gonderiliyor = false;
let bekleyen = 0;

const deger = (k: string) => alan[k]?.value.trim() ?? "";
const say = (s: string) => (s.match(/\S+/g) || []).length;
const projeAdi = () => deger("proje") || "Projen";

/* Yazı alanı yazdıkça büyür. Yeni tarayıcılarda bunu CSS yapar. */
const cssBuyutur = CSS.supports("field-sizing", "content");
function buyut(el: HTMLElement) {
  if (cssBuyutur || !el.offsetParent) return;
  const y = scrollY;
  el.style.height = "auto";
  el.style.height = `${el.scrollHeight + 2}px`;
  if (scrollY !== y) scrollTo({ top: y, behavior: "instant" });
}
const hepsiniBuyut = () => $$("textarea.buyur").forEach(buyut);

/* Taslak */
const acik = (b: HTMLElement) => $(".kat", b)?.getAttribute("aria-expanded") === "true";
const kayitYaz = (s: string) => $$("[data-kayit]").forEach((x) => (x.textContent = s));

function sakla() {
  clearTimeout(bekleyen);
  bekleyen = 0;
  const v: Taslak["v"] = { tur, onay: onay.checked };
  alanlar.forEach((a) => (v[a.name] = a.value));
  const open = Object.fromEntries(bolumler.map((b) => [b.dataset.bolum!, acik(b)]));
  try {
    localStorage.setItem(ANAHTAR, JSON.stringify({ v, open }));
    kayitYaz("Bu tarayıcıda saklandı");
  } catch {
    kayitYaz("Bu tarayıcı saklamaya izin vermiyor. Kapatmadan önce kopyala.");
  }
}
function saklaBirazdan() {
  clearTimeout(bekleyen);
  bekleyen = window.setTimeout(sakla, 500);
}
addEventListener("pagehide", () => bekleyen && sakla());

function geriGetir() {
  try {
    const o = JSON.parse(localStorage.getItem(ANAHTAR) || "null") as Taslak | null;
    if (!o?.v) return;
    alanlar.forEach((a) => { if (typeof o.v[a.name] === "string") a.value = o.v[a.name] as string; });
    onay.checked = o.v.onay === true;
    tur = typeof o.v.tur === "string" ? o.v.tur : "";
    bolumler.forEach((b) => o.open?.[b.dataset.bolum!] && bolumAc(b, true));
    taslakVardi = true;
    kayitYaz("Son yazdıkların geri geldi");
  } catch {}
}

/* Bölümler ve sorular */
const sorular = (b: HTMLElement) => $$("[data-soru]", b).filter((s) => !s.dataset.tur || s.dataset.tur === tur);

function bolumAc(b: HTMLElement, ac: boolean) {
  const d = $(".kat", b);
  if (!d) return;
  d.setAttribute("aria-expanded", String(ac));
  $(`#b-${b.dataset.bolum}`).hidden = !ac;
  if (ac) $$("textarea.buyur", b).forEach(buyut);
}

function turSec(t: string) {
  tur = t;
  $$("[data-tur-sec]").forEach((d) => d.setAttribute("aria-pressed", String(d.dataset.turSec === tur)));
  $$("[data-soru][data-tur]").forEach((s) => {
    s.hidden = s.dataset.tur !== tur;
    if (!s.hidden) $$("textarea", s).forEach(buyut);
  });
}

function notYaz(k: string, metin = "", hatali = false) {
  const p = $(`[data-not="${k}"]`);
  if (p) p.textContent = metin;
  if (hatali) alan[k].setAttribute("aria-invalid", "true");
  else alan[k].removeAttribute("aria-invalid");
}

function kelimeNotu(s: HTMLElement) {
  const k = s.dataset.soru!, n = say(deger(k));
  notYaz(k, n && !s.classList.contains("kisa") ? `${n} kelime` : "");
}

function ciz() {
  const tum = bolumler.flatMap(sorular);
  const toplam = tum.reduce((t, s) => t + say(deger(s.dataset.soru!)), 0);
  const kim = KIMLIK.filter(deger).length, temel = TEMEL.filter(deger).length;
  const hazir = kim === 3 && temel === 3;
  const hal = hazir ? (toplam >= 1000 ? "Dolu dolu bir röportaj oldu" : "Göndermeye hazır")
    : temel === 3 ? (deger("ad") && deger("eposta") ? "Projenin adını ekle" : "Adını ve e-postanı ekle")
    : temel ? `Kalan temel soru: ${3 - temel}` : "Üç soruyla başla";
  $$("[data-hal]").forEach((p) => (p.textContent = hal));
  $("[data-kart-ad]").textContent = deger("proje") || "Projenin adı";
  $("[data-kart-kim]").textContent = deger("ad") ? `${deger("ad")} anlatıyor` : "Sen anlatıyorsun";
  const olcek = $(".olcek");
  olcek.setAttribute("aria-valuenow", String(Math.min(toplam, 1000)));
  olcek.setAttribute("aria-valuetext", `${toplam} kelime`);
  (olcek.firstElementChild as HTMLElement).style.width = `${Math.min(100, toplam / 10)}%`;
  $("[data-kelime]").textContent = `${toplam} kelime yazdın.${toplam >= 1000 ? "" : " İyi bir röportaj 1.000 kelime civarında, ama şart değil."}`;
  $("[data-kisa]").textContent = `${toplam} kelime`;
  $("[data-git=kunye] b").textContent = kim === 3 ? "Tamam" : `${kim} / 3`;
  for (const b of bolumler) {
    const liste = sorular(b), dolu = liste.filter((s) => deger(s.dataset.soru!)).length;
    $(`[data-git="${b.dataset.bolum}"] b`).textContent = dolu === liste.length ? "Tamam" : `${dolu} / ${liste.length}`;
    const sayac = $("[data-say]", b);
    if (sayac) sayac.textContent = dolu ? `${dolu} / ${liste.length}` : `${liste.length} soru`;
  }
  $$("[data-kalip]").forEach((l) => (l.textContent = l.dataset.kalip!.replace("{X}", () => projeAdi())));
  $("[data-sonraki]").textContent = hazir ? "Gönder" : "Sıradaki";
  $("[data-basla]").textContent = taslakVardi && kim + toplam > 0 ? "Kaldığın yerden devam et" : "Yazmaya başla";
}

/* Sayfa içinde gezinme */
function git(el: HTMLElement, odak = false) {
  const sakin = matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: sakin ? "auto" : "smooth", block: odak ? "center" : "start" });
  if (odak) el.focus({ preventScroll: true });
}
const eksik = () => [...KIMLIK, ...TEMEL].find((k) => !deger(k));
function siradaki() {
  const k = eksik();
  if (k) git(alan[k], true);
  else git($("#gonder"));
}
function ekran(ad: "form" | "bitti" | "eposta") {
  $$("[data-ekran]").forEach((e) => (e.hidden = e.dataset.ekran !== ad));
  if (ad === "form") {
    hepsiniBuyut();
    git($("#kunye"));
  } else {
    const e = $(`[data-ekran=${ad}]`);
    e.focus({ preventScroll: true });
    scrollTo({ top: 0, behavior: "instant" });
  }
}

/* Gönderilecek metin */
const turAdi = () => $(`[data-tur-sec="${tur}"]`)?.textContent ?? "";
const cevaplar = () =>
  bolumler.flatMap(sorular).filter((s) => deger(s.dataset.soru!)).map((s) => ({ soru: $("label", s).textContent!.trim(), cevap: deger(s.dataset.soru!) }));

function metin() {
  const s = [`Ad: ${deger("ad")}`, `E-posta: ${deger("eposta")}`, `Proje: ${deger("proje")}`];
  if (deger("link")) s.push(`Adres: ${deger("link")}`);
  if (tur) s.push(`Tür: ${turAdi()}`);
  if (onay.checked) s.push("Yayın onayı: Verildi");
  cevaplar().forEach((c) => s.push("", c.soru, c.cevap));
  if (deger("gorsel")) s.push("", "Logo ve fotoğraflar", deger("gorsel"));
  if (gelis()) s.push("", `Siteye geldiği yer: ${gelis()}`);
  return s.join("\n");
}

async function panoya(t: string) {
  try {
    await navigator.clipboard.writeText(t);
    return true;
  } catch {
    // Pano izni yoksa eski yol denenir.
    const a = document.createElement("textarea");
    a.value = t;
    a.style.cssText = "position:fixed;top:0;opacity:0";
    document.body.append(a);
    a.select();
    let oldu = false;
    try { oldu = document.execCommand("copy"); } catch {}
    a.remove();
    return oldu;
  }
}
async function kopyala(d: HTMLElement, t: string) {
  const once = (d.dataset.ilk ??= d.textContent!);
  d.textContent = (await panoya(t)) ? "Kopyalandı" : "Kopyalanamadı";
  setTimeout(() => (d.textContent = once), 2500);
}

/* E-posta yolu */
const kodla = (s: string) => encodeURIComponent(s.replace(/\r?\n/g, "\r\n"));
const kisaMi = () => kodla(metin()).length <= GOVDE_SINIRI;

function epostaEkrani() {
  $("[data-yol]").textContent = kisaMi()
    ? "Aşağıdaki düğme e-posta uygulamanı açar, cevapların e-postada hazır olur. Yalnızca göndermen kalır."
    : "Aşağıdaki düğme cevaplarını kopyalar ve e-posta uygulamanı açar. Açılan e-postaya yapıştırıp gönder.";
  $("[data-sonuc]").textContent = "";
  $<HTMLTextAreaElement>("[data-metin]").value = metin();
  ekran("eposta");
  olay("form-eposta", { tur: turAdi() || "belirtilmedi" });
}

async function mektup() {
  const t = metin(), kisa = kisaMi();
  const kopyalandi = await panoya(t);
  $("[data-sonuc]").textContent = kopyalandi
    ? kisa ? "E-postan hazır, göndermeyi unutma. Açılmadıysa cevapların kopyalandı, adresimize yapıştırıp gönder."
      : "Cevapların kopyalandı. Açılan e-postaya yapıştırıp gönder."
    : kisa ? "E-postan hazır, göndermeyi unutma. Açılmadıysa metin dosyasını indirip adresimize gönder."
      : "Cevapların kopyalanamadı. Metin dosyasını indirip e-postaya ekle.";
  const konu = `Fikrin Hayatı Röportajı: ${deger("proje")}`;
  const govde = kisa ? t : "Merhaba,\n\nCevaplarımı aşağıya yapıştırıyorum.\n\n";
  location.href = `mailto:${adres}?subject=${kodla(konu)}&body=${kodla(govde)}`;
}

function indir() {
  const ad = deger("proje").toLocaleLowerCase("tr-TR").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "projem";
  const a = document.createElement("a");
  // Baştaki im, metni Windows'ta da Türkçe karakterleriyle açtırır.
  a.href = URL.createObjectURL(new Blob(["\ufeff" + metin().replace(/\n/g, "\r\n")], { type: "text/plain;charset=utf-8" }));
  a.download = `${ad}-roportaj.txt`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
  $("[data-sonuc]").textContent = "Dosya indirildi. E-postana ekleyip gönder.";
}

/* Gönderme */
function denetle() {
  const kotu: Record<string, string> = {};
  if (!deger("ad")) kotu.ad = "Adını yaz.";
  if (!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(deger("eposta"))) kotu.eposta = deger("eposta") ? "Adres eksik görünüyor, örnek: ad@site.com" : "Sana dönebilmemiz için gerekli.";
  if (!deger("proje")) kotu.proje = "Projenin adını yaz.";
  TEMEL.forEach((k) => { if (!deger(k)) kotu[k] = "Bir cümle bile yeter."; });
  const adlar = Object.keys(kotu);
  adlar.forEach((k) => notYaz(k, kotu[k], true));
  if (adlar.length) {
    const yalnizAdres = adlar.length === 1 && adlar[0] === "eposta" && deger("eposta");
    hata.textContent = yalnizAdres ? "E-posta adresini düzelt, sonra gönder." : adlar.length === 1 ? "1 alan eksik. Doldurup yeniden gönder." : `${adlar.length} alan eksik. İlkinden başlayarak doldur.`;
    git(alan[adlar[0]], true);
    return false;
  }
  if (!onay.checked) {
    hata.textContent = "Yayın onayını işaretle, sonra gönder.";
    onay.setAttribute("aria-invalid", "true");
    git(onay, true);
    return false;
  }
  return true;
}

function gonderilemedi(neden: string) {
  hata.textContent = `${neden} Yazdıkların duruyor. Yeniden dene ya da e-postayla gönder.`;
  $("[data-eposta-yolu]").hidden = false;
}

async function gonder() {
  if (gonderiliyor || !denetle()) return;
  hata.textContent = "";
  sakla();
  if (!endpoint) return epostaEkrani();
  // Gizli alanı insanlar görmez; doluysa yazan büyük olasılıkla bir bottur.
  if (tuzak.value) return gonderilemedi("Form gönderilemedi.");
  gonderiliyor = true;
  gonderDugme.setAttribute("aria-disabled", "true");
  gonderDugme.textContent = "Gönderiliyor";
  const kes = new AbortController();
  const sure = setTimeout(() => kes.abort(), BEKLEME);
  try {
    const y = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      signal: kes.signal,
      body: JSON.stringify({
        ad: deger("ad"), eposta: deger("eposta"), proje: deger("proje"), adres: deger("link"), tur: turAdi(),
        cevaplar: cevaplar(), gorseller: deger("gorsel"), onay: onay.checked, metin: metin(), gelis: gelis(),
      }),
    });
    if (!y.ok) return gonderilemedi("Sunucu cevaplarını alamadı.");
    try { localStorage.removeItem(ANAHTAR); } catch {}
    clearTimeout(bekleyen);
    bekleyen = 0;
    kayitYaz("");
    $("[data-eposta-yolu]").hidden = true;
    $("[data-tesekkur]").textContent = `Teşekkürler ${deger("ad").split(/\s+/)[0]}, cevapların bize ulaştı`;
    $("[data-donus]").textContent = deger("eposta");
    ekran("bitti");
    olay("form-gonderildi", { tur: turAdi() || "belirtilmedi" });
  } catch {
    gonderilemedi(kes.signal.aborted ? "Yanıt gelmedi, cevapların ulaşmamış olabilir." : "Bağlantı kurulamadı.");
  } finally {
    clearTimeout(sure);
    gonderiliyor = false;
    gonderDugme.removeAttribute("aria-disabled");
    gonderDugme.textContent = "Röportajımı gönder";
  }
}

/* Olaylar */
const davetBaglantisi = () => ($<HTMLAnchorElement>("[data-wa]").href = `https://wa.me/?text=${encodeURIComponent(davet.value)}`);

let basladi = false;
alanlar.forEach((a) =>
  a.addEventListener("input", () => {
    if (!basladi && a !== davet) { basladi = true; olay("form-basladi"); }
    if (a.tagName === "TEXTAREA") buyut(a);
    if (a === davet) davetBaglantisi();
    else {
      const s = a.closest<HTMLElement>("[data-soru]");
      if (s) kelimeNotu(s);
      else if (a.name !== "gorsel") notYaz(a.name);
      hata.textContent = "";
      ciz();
    }
    saklaBirazdan();
  }),
);
// Kısa alanlarda Enter formu göndermeye çalışmasın.
$$<HTMLInputElement>("input:not([type=checkbox])", form).forEach((i) => i.addEventListener("keydown", (e) => { if (e.key === "Enter") e.preventDefault(); }));
onay.addEventListener("change", () => { onay.removeAttribute("aria-invalid"); hata.textContent = ""; saklaBirazdan(); });
$$("[data-tur-sec]").forEach((d) => d.addEventListener("click", () => { turSec(tur === d.dataset.turSec ? "" : d.dataset.turSec!); ciz(); saklaBirazdan(); }));
bolumler.forEach((b) => $(".kat", b)?.addEventListener("click", () => { bolumAc(b, !acik(b)); saklaBirazdan(); }));
$$("[data-ornek]").forEach((d) =>
  d.addEventListener("click", () => {
    const ac = d.getAttribute("aria-expanded") !== "true";
    d.setAttribute("aria-expanded", String(ac));
    d.textContent = ac ? "Örneği kapat" : "Örnek cevap göster";
    $(`#${d.getAttribute("aria-controls")}`).hidden = !ac;
  }),
);
$$("[data-git]").forEach((d) =>
  d.addEventListener("click", () => {
    if (d.dataset.git === "kunye") return git($("#kunye"));
    const b = $(`#s-${d.dataset.git}`);
    if ($(".kat", b)) { bolumAc(b, true); saklaBirazdan(); }
    git(b);
  }),
);
$("[data-basla]").addEventListener("click", siradaki);
$("[data-sonraki]").addEventListener("click", siradaki);
$("[data-tanidik]").addEventListener("click", () => git($("#tanidik")));
$("[data-kopyala]").addEventListener("click", (e) => kopyala(e.currentTarget as HTMLElement, metin()));
$("[data-davet-kopyala]").addEventListener("click", (e) => kopyala(e.currentTarget as HTMLElement, davet.value));
$("[data-wa]").addEventListener("click", () => olay("davet", { yer: "whatsapp" }));
$("[data-davet-kopyala]").addEventListener("click", () => olay("davet", { yer: "kopyala" }));
$("[data-eposta-yolu]").addEventListener("click", epostaEkrani);
$("[data-mektup]").addEventListener("click", mektup);
$("[data-indir]").addEventListener("click", indir);
$$("[data-don]").forEach((d) => d.addEventListener("click", () => ekran("form")));
form.addEventListener("submit", (e) => { e.preventDefault(); void gonder(); });

geriGetir();
turSec(tur);
$$("[data-soru]").forEach(kelimeNotu);
davetBaglantisi();
ciz();
hepsiniBuyut();
