import "server-only";

import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";

export type MediaImage = {
  src: string;
  width: number;
  height: number;
};

export type MediaVideo = {
  src: string;
  type: string;
  poster: string | null;
};

const PUBLIC_DIR = path.join(process.cwd(), "public");
const IMAGE_EXT = [".avif", ".webp", ".jpg", ".jpeg", ".png"];
const VIDEO_EXT: Record<string, string> = { ".mp4": "video/mp4", ".webm": "video/webm" };

/** Файлы, которые никогда не попадают в галерею. */
const EXCLUDED = /^(main-page|logo|favicon|icon|apple-icon|og|opengraph|poster)|-poster\./i;

function toPublicUrl(absPath: string): string {
  const rel = path.relative(PUBLIC_DIR, absPath).split(path.sep).map(encodeURIComponent).join("/");
  return `/${rel}`;
}

function readImage(absPath: string): MediaImage | null {
  try {
    const buffer = fs.readFileSync(absPath);
    const size = imageSize(buffer);
    if (!size.width || !size.height) return null;
    // Учитываем EXIF-поворот у фотографий с телефона.
    const rotated = size.orientation !== undefined && size.orientation >= 5;
    return {
      src: toPublicUrl(absPath),
      width: rotated ? size.height : size.width,
      height: rotated ? size.width : size.height,
    };
  } catch {
    return null;
  }
}

function findFirst(dir: string, baseName: string, extensions: string[]): string | null {
  for (const ext of extensions) {
    for (const variant of [ext, ext.toUpperCase()]) {
      const candidate = path.join(dir, baseName + variant);
      if (fs.existsSync(candidate)) return candidate;
    }
  }
  return null;
}

/** Фото для первого экрана: public/main-page.* или public/images/main-page.* */
export function getHeroImage(): MediaImage | null {
  for (const dir of [PUBLIC_DIR, path.join(PUBLIC_DIR, "images")]) {
    const found = findFirst(dir, "main-page", IMAGE_EXT);
    if (found) return readImage(found);
  }
  return null;
}

/** Видео public/main-page2.mp4|webm с необязательным постером main-page2-poster.* */
export function getHeroVideo(): MediaVideo | null {
  for (const dir of [PUBLIC_DIR, path.join(PUBLIC_DIR, "images")]) {
    const found = findFirst(dir, "main-page2", Object.keys(VIDEO_EXT));
    if (found) {
      const poster = findFirst(dir, "main-page2-poster", IMAGE_EXT);
      return {
        src: toPublicUrl(found),
        type: VIDEO_EXT[path.extname(found).toLowerCase()] ?? "video/mp4",
        poster: poster ? toPublicUrl(poster) : null,
      };
    }
  }
  return null;
}

/** Все фотографии из public/gallery (включая вложенные папки), отсортированные по имени. */
export function getGalleryImages(): MediaImage[] {
  const root = path.join(PUBLIC_DIR, "gallery");
  if (!fs.existsSync(root)) return [];

  const files: string[] = [];
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith(".")) continue;
      const abs = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(abs);
      else if (IMAGE_EXT.includes(path.extname(entry.name).toLowerCase()) && !EXCLUDED.test(entry.name)) {
        files.push(abs);
      }
    }
  };
  walk(root);

  const collator = new Intl.Collator("ru", { numeric: true, sensitivity: "base" });
  return files
    .sort((a, b) => collator.compare(a, b))
    .map(readImage)
    .filter((img): img is MediaImage => img !== null);
}
