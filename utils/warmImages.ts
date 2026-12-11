// Starts downloading images early (e.g. when the pointer is over a project
// card), so they are already in the browser cache when the page opens.

const warmed = new Set<string>();

export function warmImages(urls?: string[]) {
  if (typeof window === "undefined" || !urls) return;

  // Respect "Data Saver" mode.
  const conn = (
    navigator as Navigator & { connection?: { saveData?: boolean } }
  ).connection;
  if (conn?.saveData) return;

  for (const url of urls) {
    if (warmed.has(url)) continue;
    warmed.add(url);
    const img = new Image();
    img.decoding = "async";
    img.src = url;
  }
}
