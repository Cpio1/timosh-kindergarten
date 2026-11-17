"use client";

import { useI18n } from "@/lib/i18n";
import type { Locale } from "@/lib/site-data";

const options: Array<{ value: Locale; short: string }> = [
  { value: "ru", short: "RU" },
  { value: "kk", short: "KZ" },
];

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { locale, setLocale, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t.language.label}
      className={`inline-flex shrink-0 items-center rounded-full border-2 border-ink/10 bg-white p-0.5 ${className}`}
    >
      {options.map((option) => {
        const active = locale === option.value;
        return (
          <button
            key={option.value}
            type="button"
            lang={option.value}
            aria-pressed={active}
            aria-label={t.language[option.value]}
            onClick={() => setLocale(option.value)}
            className={`min-h-9 min-w-10 rounded-full px-2.5 text-[0.8125rem] font-extrabold transition-colors ${
              active ? "bg-ink text-white" : "text-ink-soft hover:bg-sky hover:text-ink"
            }`}
          >
            {option.short}
          </button>
        );
      })}
    </div>
  );
}
