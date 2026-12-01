/**
 * Официальные данные детского сада «Тимошка».
 * Здесь хранится всё, что не зависит от языка интерфейса.
 * Тексты интерфейса — в translations.ts.
 */

export type Locale = "ru" | "kk";

/** Текст, который может отличаться для RU и KZ. Строка — одинаковая для обоих языков. */
export type LocalizedText = string | Record<Locale, string>;

export function localize(text: LocalizedText, locale: Locale): string {
  return typeof text === "string" ? text : text[locale];
}

export const site = {
  name: "Тимошка",
  legalName: "ТОО «Детский сад „Тимошка“»",
  city: "Алматы",
  postalCode: "050054",
  phones: [
    { display: "+7 727 338 43 17", href: "tel:+77273384317" },
    { display: "+7 705 228 28 87", href: "tel:+77052282887" },
  ],
  /** Основной номер для WhatsApp и кнопки «Позвонить». */
  mainPhone: { display: "+7 705 228 28 87", href: "tel:+77052282887" },
  whatsappNumber: "77052282887",
  instagram: {
    handle: "@timoshka_sad",
    url: "https://www.instagram.com/timoshka_sad/",
  },
  hours: { open: "08:00", close: "18:00" },
  ageRange: { from: 2, to: 6 },
  groupsCount: 4,
  mealsPerDay: 5,
  map: {
    /**
     * Ссылка на поиск адреса в 2GIS. Точные координаты не подтверждены,
     * поэтому используется поиск по адресу, а не выдуманная точка на карте.
     */
    searchUrl: `https://2gis.kz/almaty/search/${encodeURIComponent("Алматы, улица Гете, 306")}`,
    /**
     * Когда будет подтверждено точное место (карточка организации или координаты в 2GIS),
     * вставьте сюда ссылку для iframe — карта появится автоматически.
     * Пример: "https://widgets.2gis.com/widget?type=firmsonmap&options=..."
     */
    embedUrl: null as string | null,
  },
} as const;

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/* -------------------------------------------------------------------------- */
/*                                 Фотографии                                 */
/* -------------------------------------------------------------------------- */

/**
 * Реальные фотографии садика лежат в public/images (и/или public/gallery).
 * Здесь — только порядок, подписи и точка кадрирования (object-position) по имени файла.
 * Новые файлы попадут в галерею автоматически, даже без записи в этом списке.
 */
export type PhotoMeta = {
  caption: LocalizedText;
  /** Какая часть кадра остаётся видимой при object-fit: cover. */
  focus?: string;
};

export const photoMeta: Record<string, PhotoMeta> = {
  "main-page.jpeg": { caption: { ru: "Вход в детский сад «Тимошка»", kk: "«Тимошка» балабақшасына кіреберіс" }, focus: "50% 64%" },
  "image1.jpeg": { caption: { ru: "Игровая комната", kk: "Ойын бөлмесі" }, focus: "50% 60%" },
  "image2.jpeg": { caption: { ru: "Учебный класс", kk: "Оқу сыныбы" }, focus: "50% 55%" },
  "image3.jpeg": { caption: { ru: "Класс для занятий", kk: "Сабақ бөлмесі" }, focus: "50% 60%" },
  "image4.jpeg": { caption: { ru: "Помещения детского сада", kk: "Балабақша бөлмелері" }, focus: "45% 55%" },
  "image5.jpeg": { caption: { ru: "Осенний праздник", kk: "Күзгі мереке" }, focus: "50% 62%" },
  "image6.jpeg": { caption: { ru: "Новогодний утренник", kk: "Жаңажылдық ертеңгілік" }, focus: "50% 62%" },
  "image7.jpeg": { caption: { ru: "Прогулка во дворе", kk: "Аулада серуен" }, focus: "50% 62%" },
  "image8.jpeg": { caption: { ru: "Новогодний праздник", kk: "Жаңа жыл мерекесі" }, focus: "50% 58%" },
};

export function photoCaption(name: string, locale: Locale): string | null {
  const meta = photoMeta[name];
  return meta ? localize(meta.caption, locale) : null;
}

export function photoFocus(name: string): string {
  return photoMeta[name]?.focus ?? "50% 50%";
}

/** Порядок в галерее: 1-я — крупная, 2-я — высокая (лучше вертикальная), остальные — по порядку. */
export const galleryOrder = [
  "image6.jpeg",
  "image5.jpeg",
  "image8.jpeg",
  "image7.jpeg",
  "image1.jpeg",
  "image2.jpeg",
  "image3.jpeg",
  "image4.jpeg",
];

/** Фотографии для раздела «О нас»: главная + две маленькие. */
export const aboutPhotos = ["image7.jpeg", "image1.jpeg", "image2.jpeg"];

/* -------------------------------------------------------------------------- */
/*                                 Документы                                  */
/* -------------------------------------------------------------------------- */

export type KindergartenDocument = {
  title: LocalizedText;
  /** Путь к файлу в public (например, "/documents/ustav.pdf") или внешняя ссылка (Google Drive, Mail.ru Cloud и т.д.). */
  url: string;
  type: "pdf" | "doc" | "link";
};

/**
 * Чтобы добавить документ:
 * 1. Положите файл в public/documents/ (или возьмите ссылку на Google Drive / Облако Mail.ru).
 * 2. Добавьте запись в массив, например:
 *    { title: { ru: "Правила приёма", kk: "Қабылдау ережелері" }, url: "/documents/rules.pdf", type: "pdf" },
 */
export const documents: KindergartenDocument[] = [];

/** Общая папка с документами садика на Облаке Mail.ru. */
export const documentsFolder = {
  url: "https://cloud.mail.ru/public/Hvjn/32jKAAngT",
  host: "Облако Mail.ru",
} as const;

/* -------------------------------------------------------------------------- */
/*                                   Группы                                   */
/* -------------------------------------------------------------------------- */

export type KindergartenGroup = {
  name: LocalizedText;
  /** Например: { ru: "3–4 года", kk: "3–4 жас" } */
  ages?: LocalizedText;
  description?: LocalizedText;
};

/**
 * Официальные названия и возрасты групп пока не предоставлены.
 * Когда данные появятся — заполните массив, и в разделе «О нас и группы»
 * автоматически появятся карточки групп.
 */
export const groups: KindergartenGroup[] = [];

/* -------------------------------------------------------------------------- */
/*                                 Навигация                                  */
/* -------------------------------------------------------------------------- */

export const sectionIds = [
  "about",
  "nutrition",
  "activities",
  "gallery",
  "documents",
  "contacts",
] as const;

export type SectionId = (typeof sectionIds)[number];
