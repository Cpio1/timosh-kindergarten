import type { Metadata, Viewport } from "next";
import { Manrope, Nunito } from "next/font/google";
import { I18nProvider } from "@/lib/i18n";
import "./globals.css";

// cyrillic-ext содержит казахские буквы: Ә Ғ Қ Ң Ө Ұ Ү Һ І
const nunito = Nunito({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-nunito",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const title = "Тимошка — детский сад в Алматы | Дети от 2 до 6 лет";
const description =
  "Детский сад „Тимошка“ в Алматы, ул. Гете, 306. Четыре возрастные группы для детей от 2 до 6 лет, пятиразовое питание, хореография, каратэ и занятия с логопедом.";

export const metadata: Metadata = {
  title,
  description,
  applicationName: "Тимошка",
  keywords: ["детский сад Алматы", "Тимошка", "детский сад Гете 306", "балабақша Алматы", "садик Алматы"],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "ru_KZ",
    alternateLocale: ["kk_KZ"],
    siteName: "Тимошка",
    title,
    description,
  },
  twitter: { card: "summary", title, description },
  formatDetection: { telephone: false },
  // Canonical URL и metadataBase будут добавлены после подключения реального домена.
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFF9EF",
  colorScheme: "only light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${nunito.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        {/* Включает анимации появления только при работающем JS; без JS контент виден сразу. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');try{if(localStorage.getItem('timoshka-locale')==='kk')document.documentElement.lang='kk'}catch(e){}",
          }}
        />
      </head>
      <body className="min-h-dvh">
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
