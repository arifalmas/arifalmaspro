// Server only: lists whatever images are in a folder under public/images, so adding a photo needs no code.
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

export function photos(folder: string): string[] {
  const dir = path.join(process.cwd(), "public", "images", folder);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((file) => /\.(jpe?g|png|webp|avif)$/i.test(file))
    .sort()
    .map((file) => `/images/${folder}/${encodeURIComponent(file)}`);
}
