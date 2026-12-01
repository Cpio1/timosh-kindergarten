/**
 * Префикс сайта: "" локально и "/timosh-kindergarten" на GitHub Pages (задаётся в next.config.ts).
 *
 * Нужен только для путей к файлам из public/, которые выводятся строкой:
 * next/image со строковым src, <video>/<source>, обычные <a href> на файлы.
 * next/link, next/font и иконка из app/icon.svg добавляют basePath сами — им withBasePath не нужен.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Добавляет basePath к локальному пути "/...". Внешние ссылки и уже префиксованные пути не меняет. */
export function withBasePath(url: string): string {
  if (!basePath || !url.startsWith("/") || url.startsWith("//")) return url;
  if (url === basePath || url.startsWith(`${basePath}/`)) return url;
  return `${basePath}${url}`;
}
