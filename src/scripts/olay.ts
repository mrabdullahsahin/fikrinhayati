/** İstatistik aracı (Umami) bağlıysa olayı bildirir, değilse hiçbir şey yapmaz. */
type Umami = { track: (ad: string, veri?: Record<string, string | number>) => void };

export function olay(ad: string, veri?: Record<string, string | number>) {
  try { (window as unknown as { umami?: Umami }).umami?.track(ad, veri); } catch {}
}

/** Bu ziyarette siteye hangi paylaşımdan gelindiği; Site.astro saklar. */
export function gelis() {
  try { return sessionStorage.getItem("fikrinhayati-gelis") ?? ""; } catch { return ""; }
}
