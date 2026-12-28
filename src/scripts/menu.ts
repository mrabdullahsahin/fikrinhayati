/**
 * Okuma sayfasında ana menü: aşağı okurken gizlenir, yukarı kaydırınca okuma çubuğunun
 * üstünde belirir. Bağlantıyla bir soruya atlanırken açılmaz, başlığın üstünü örtmez.
 */
const kok = document.documentElement;
const ust = document.querySelector<HTMLElement>(".site-ust")!;
const ESIK = 12;

let son = scrollY, birikim = 0, kilit = 0;

/** Menü ekranda dururken kapladığı yükseklik, gizliyken 0. */
export const menuBoyu = () => (kok.classList.contains("menu-gizli") ? 0 : ust.offsetHeight);

function goster(ac: boolean) {
  kok.classList.toggle("menu-gizli", !ac);
  kok.style.setProperty("--menu", `${ac ? ust.offsetHeight : 0}px`);
}

/** Bir yere atlanacağı zaman çağrılır: menüyü kapatır, kaydırma bitene kadar kapalı tutar. */
export function menuKapat() {
  kilit = performance.now() + 1200;
  birikim = 0;
  if (scrollY > ust.offsetHeight) goster(false);
}

function izle() {
  const y = Math.max(0, Math.min(scrollY, kok.scrollHeight - innerHeight)), fark = y - son;
  son = y;
  if (y <= ust.offsetHeight) return goster(true);
  if (performance.now() < kilit) return goster(false);
  if (ust.querySelector("details[open]")) return;
  if (ust.contains(document.activeElement) && ust.matches(":focus-within:has(:focus-visible)")) return;
  birikim = Math.sign(fark) === Math.sign(birikim) ? birikim + fark : fark;
  if (Math.abs(birikim) > ESIK) goster(birikim < 0);
}

kok.classList.add("menu-oynar");
goster(scrollY <= ust.offsetHeight);
addEventListener("scroll", izle, { passive: true });
addEventListener("scrollend", () => { if (kilit) { kilit = 0; son = scrollY; birikim = 0; } });
addEventListener("resize", () => goster(!kok.classList.contains("menu-gizli")));
addEventListener("popstate", menuKapat);
document.addEventListener("click", (e) => {
  if ((e.target as Element).closest?.('a[href^="#"]')) menuKapat();
});
// Klavyeyle menüye geçen okur onu görmeli.
ust.addEventListener("focusin", () => goster(true));
