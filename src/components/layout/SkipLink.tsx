"use client";

import { useI18n } from "@/lib/i18n";

export function SkipLink() {
  const { t } = useI18n();
  return (
    <a
      href="#main"
      className="fixed top-2 left-2 z-[70] -translate-y-24 rounded-full bg-ink px-4 py-2 font-bold text-white transition-transform focus:translate-y-0"
    >
      {t.meta.skipLink}
    </a>
  );
}
