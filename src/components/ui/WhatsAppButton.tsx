"use client";

import { useI18n } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/site-data";
import { WhatsAppIcon } from "./BrandIcons";

/** Плавающая кнопка WhatsApp. z-40: ниже шапки (50), мобильного меню (60) и lightbox (100). */
export function WhatsAppButton() {
  const { t } = useI18n();

  return (
    <a
      href={whatsappUrl(t.whatsapp.message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsapp.label}
      title={t.whatsapp.label}
      className="group fixed z-40 grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_8px_24px_-6px_rgba(31,168,85,0.65)] ring-4 ring-white transition-transform hover:-translate-y-1 hover:scale-105 focus-visible:outline-offset-4 lg:size-15"
      style={{
        right: "max(16px, env(safe-area-inset-right))",
        bottom: "calc(16px + env(safe-area-inset-bottom))",
      }}
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
