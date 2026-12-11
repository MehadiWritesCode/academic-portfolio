import fs from "node:fs";
import path from "node:path";

// Reads public/projects/<slug>/ and returns every numbered image it finds
// (1.png, 2.png, 3.webp, … any count), sorted by number.
export function getShots(folder: string): string[] {
  const dir = path.join(process.cwd(), "public", "projects", folder);
  let files: string[] = [];
  try {
    files = fs.readdirSync(dir);
  } catch {
    return []; // folder doesn't exist yet
  }
  return files
    .map((f) => /^(\d+)\.(png|webp|jpe?g|avif|gif)$/i.exec(f))
    .filter((m): m is RegExpExecArray => m !== null)
    .sort((a, b) => Number(a[1]) - Number(b[1]))
    .map((m) => `/projects/${folder}/${m[0]}`);
}
