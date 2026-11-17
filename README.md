# Детский сад «Тимошка» — сайт

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · lucide-react. Готов к деплою на Vercel.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # продакшн-сборка
npm run lint
npm run typecheck
```

## Как добавить материалы

| Что | Куда положить | Что произойдёт |
|---|---|---|
| Фото первого экрана | `public/main-page.jpg` (или `.jpeg/.png/.webp/.avif`) | Заменит иллюстрацию на главном экране |
| Фотографии галереи | `public/gallery/` (можно подпапки) | Появятся в галерее автоматически, по имени файла. Первое фото также показывается в разделе «О нас» |
| Видео | `public/main-page2.mp4` (+ необязательный постер `public/main-page2-poster.jpg`) | В галерее появится видеоблок (запуск только по нажатию, со звуком, кнопка mute) |
| Документы | файл в `public/documents/` + запись в `documents` в `src/lib/site-data.ts` | Появится карточка документа (PDF / Word / ссылка на Google Drive, Облако Mail.ru и т.д.) |
| Группы | массив `groups` в `src/lib/site-data.ts` | Вместо общего блока появятся карточки групп |
| Карта 2GIS | `map.embedUrl` в `src/lib/site-data.ts` | Вместо иллюстрации появится встроенная карта |

После добавления файлов в `public/` пересоберите проект (`npm run build`) — список фото формируется на этапе сборки.

## Структура

- `src/lib/site-data.ts` — контакты, документы, группы, ссылки
- `src/lib/translations.ts` — все тексты RU / KZ
- `src/lib/media.ts` — поиск фото и видео в `public/` при сборке
- `src/components/layout` — шапка, мобильное меню, футер
- `src/components/sections` — разделы страницы
- `src/components/ui` — общие элементы (lightbox, видео, декор, переключатель языка, WhatsApp)

Сайт всегда в светлой теме (`color-scheme: only light`, без `dark:`-стилей).
Canonical URL и `metadataBase` добавить в `src/app/layout.tsx` после подключения домена.
