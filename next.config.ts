import type { NextConfig } from "next";

/**
 * GITHUB_PAGES=true — статический экспорт для GitHub Pages с собственным доменом
 * https://timoshka-kids.edu.kz/. Сайт публикуется в корне домена, поэтому basePath не нужен.
 * Без этой переменной (локальная разработка, Vercel и т.п.) всё работает как обычно.
 */
const isGithubPages = process.env.GITHUB_PAGES === "true";

/** Префикс путей сайта. Собственный домен — корень, поэтому пустая строка. */
const basePath = "";

const nextConfig: NextConfig = {
  ...(isGithubPages
    ? {
        output: "export",
        trailingSlash: true,
      }
    : {}),
  images: isGithubPages
    ? // На статическом хостинге нет сервера оптимизации изображений.
      { unoptimized: true }
    : { formats: ["image/avif", "image/webp"] },
  // Используется в withBasePath() для путей к файлам из public/. Для собственного домена — "".
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
