import type { NextConfig } from "next";

/**
 * GITHUB_PAGES=true — статический экспорт для https://cpio1.github.io/timosh-kindergarten/
 * Без этой переменной (локальная разработка, Vercel и т.п.) всё работает как обычно.
 */
const isGithubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGithubPages ? "/timosh-kindergarten" : "";

const nextConfig: NextConfig = {
  ...(isGithubPages
    ? {
        output: "export",
        basePath,
        trailingSlash: true,
      }
    : {}),
  images: isGithubPages
    ? // На статическом хостинге нет сервера оптимизации изображений.
      { unoptimized: true }
    : { formats: ["image/avif", "image/webp"] },
  // Нужен в коде для путей к файлам из public/ (next/image со строковым src и <video> не добавляют basePath сами).
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
