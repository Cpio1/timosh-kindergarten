"use client";

import Image from "next/image";
import { ArrowDown, Baby, Clock, MapPin, Phone, Soup, Users } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { photoCaption, photoFocus } from "@/lib/site-data";
import { scrollToId } from "@/lib/dom";
import type { MediaImage } from "@/lib/media";
import { Balloon, Cloud, Dots, Heart, Pencil, Rainbow, Sparkle, Star, Sun, Wave } from "@/components/ui/DecorativeShapes";
import { HeroIllustration } from "./HeroIllustration";

type Props = { image: MediaImage | null };

export function Hero({ image }: Props) {
  const { t, locale } = useI18n();

  const stats = [
    { icon: Baby, value: t.hero.stats.age, label: t.hero.stats.ageLabel, tone: "bg-coral-soft" },
    { icon: Users, value: t.hero.stats.groups, label: t.hero.stats.groupsLabel, tone: "bg-lilac" },
    { icon: Soup, value: t.hero.stats.meals, label: t.hero.stats.mealsLabel, tone: "bg-mint" },
  ];

  const go = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    scrollToId(id);
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-gradient-to-b from-sky to-[#f3fbff]"
      style={{ paddingTop: "calc(var(--header-h) + env(safe-area-inset-top))" }}
    >
      {/* ---------- Декор фона ---------- */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="bg-dots absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
        <Cloud className="absolute top-[14%] -left-8 w-24 opacity-90 animate-float-slow sm:w-32 lg:top-[18%] lg:left-[2%]" />
        <Cloud className="absolute top-[9%] right-[30%] hidden w-20 opacity-80 animate-float lg:block" />
        <Sun className="absolute top-[11%] right-3 w-14 animate-sway max-[359px]:hidden sm:w-16 lg:hidden" />
        <Sparkle className="absolute bottom-[26%] left-[46%] hidden size-5 animate-twinkle lg:block" fill="#9D7FE0" />
        <Star className="absolute top-[30%] left-[44%] hidden size-6 animate-twinkle lg:block" />
        <Pencil className="absolute bottom-16 left-[3%] hidden w-24 -rotate-12 xl:block" />
        <Dots className="absolute bottom-24 left-[36%] hidden w-12 lg:block" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 pt-6 pb-6 sm:px-6 sm:pt-10 sm:pb-10 md:grid-cols-[1.05fr_1fr] md:gap-8 lg:grid-cols-[1.02fr_1fr] lg:gap-10 lg:px-8 lg:pt-8 lg:pb-16 xl:gap-16">
        {/* ---------- Текстовая колонка ---------- */}
        <div className="relative max-w-xl">
          <p className="inline-flex items-center gap-2 rounded-full border-2 border-ink/10 bg-white/80 px-3 py-1 text-sm font-bold text-ink shadow-sm">
            <MapPin aria-hidden className="size-4 text-coral-strong" strokeWidth={2.4} />
            {t.hero.eyebrow}
          </p>

          <h1
            id="hero-title"
            className="relative mt-4 block w-fit font-display text-[clamp(3.1rem,14vw,4.25rem)] leading-[0.95] font-black tracking-[-0.035em] text-ink sm:text-[clamp(4rem,9vw,5.75rem)] md:text-[clamp(3.6rem,7.4vw,5.75rem)]"
          >
            Тим<span className="text-coral-strong">о</span>шка
            <Star className="absolute -top-4 -right-7 size-7 rotate-12 animate-twinkle sm:-right-9 sm:size-9" />
            <svg
              aria-hidden
              viewBox="0 0 300 18"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -bottom-3 left-1 h-3 w-[96%] sm:h-4"
            >
              <path d="M3 12C60 2 140 2 297 9" fill="none" stroke="#FFD65A" strokeWidth="7" strokeLinecap="round" />
            </svg>
          </h1>

          <p className="mt-6 max-w-md font-display text-[1.3rem] leading-snug font-bold text-ink sm:text-[1.6rem] md:text-[1.4rem] lg:text-[1.75rem]">
            {t.hero.subtitle}
          </p>

          <p className="mt-3 hidden max-w-lg text-[1.0625rem] leading-relaxed text-ink-soft sm:block">{t.hero.text}</p>

          <div className="mt-6 grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:flex sm:flex-wrap">
            <a href="#contacts" onClick={(e) => go(e, "contacts")} className="btn btn-primary !px-4 sm:!px-6">
              <Phone aria-hidden className="hidden size-4 sm:block" strokeWidth={2.6} />
              {t.hero.primary}
            </a>
            <a href="#about" onClick={(e) => go(e, "about")} className="btn btn-secondary !px-4 sm:!px-6">
              {t.hero.secondary}
              <ArrowDown aria-hidden className="hidden size-4 sm:block" strokeWidth={2.6} />
            </a>
          </div>

          <p className="mt-5 hidden items-center gap-2 text-sm font-semibold text-ink-soft sm:flex">
            <Clock aria-hidden className="size-4 text-ink" strokeWidth={2.4} />
            {t.hero.hours}
          </p>
        </div>

        {/* ---------- Фото / иллюстрация ---------- */}
        <div className="relative mx-auto w-full max-w-[28rem] md:max-w-[34rem] lg:mr-0">
          <Rainbow className="absolute -top-6 -left-3 z-10 w-20 -rotate-12 sm:w-24 lg:-top-8 lg:-left-6 lg:w-28" />
          <Balloon className="absolute -top-8 right-2 z-10 hidden w-9 animate-float lg:block" fill="#BCEAD5" />

          {/* цветные подложки-«тени» необычной формы */}
          <div aria-hidden className="blob-c absolute inset-0 -translate-x-2 -translate-y-2 rotate-[-4deg] bg-mint/80 sm:-translate-x-3 sm:-translate-y-3" />
          <div aria-hidden className="blob-b absolute inset-0 translate-x-3 translate-y-3 bg-coral sm:translate-x-4 sm:translate-y-4" />

          {/* небольшие облака и фигурки вокруг фото */}
          <Cloud className="absolute -bottom-3 -left-4 z-20 w-16 animate-float-slow sm:w-20" />
          <Cloud className="absolute top-[38%] -right-3 z-20 w-12 animate-float sm:w-14 lg:hidden" />
          <Heart className="absolute right-[12%] -bottom-3 z-20 size-6 rotate-12 animate-sway" fill="#FFE1DC" />
          <Sparkle className="absolute top-[6%] right-[18%] z-20 size-4 animate-twinkle" fill="#FFD65A" />

          <div className="hero-photo blob-a relative aspect-[10/8.4] w-full overflow-hidden border-[3px] border-ink bg-sky sm:aspect-[10/8.8]">
            {image ? (
              <Image
                src={image.src}
                alt={photoCaption(image.name, locale) ?? t.hero.photoAlt}
                fill
                priority
                sizes="(min-width: 1280px) 544px, (min-width: 1024px) 45vw, (min-width: 640px) 544px, 92vw"
                className="object-cover"
                style={{ objectPosition: photoFocus(image.name) }}
              />
            ) : (
              <HeroIllustration label={t.hero.illustrationLabel} />
            )}
          </div>

          {/* стикеры с показателями — только на десктопе */}
          <ul className="hidden lg:block">
            {stats.map((s, i) => {
              const pos = [
                "top-[10%] -left-4 xl:-left-12 -rotate-3",
                "top-[44%] -right-4 xl:-right-8 rotate-2",
                "bottom-[6%] -left-3 xl:-left-8 rotate-1",
              ][i];
              return (
                <li
                  key={s.label}
                  className={`absolute z-20 flex items-center gap-2.5 rounded-2xl border-2 border-ink bg-white py-2 pr-4 pl-2 shadow-[0_4px_0_#29334A] ${pos}`}
                >
                  <span className={`grid size-9 place-items-center rounded-xl ${s.tone}`}>
                    <s.icon aria-hidden className="size-5" strokeWidth={2.3} />
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="font-display text-base font-extrabold whitespace-nowrap">{s.value}</span>
                    <span className="text-xs font-semibold whitespace-nowrap text-ink-soft">{s.label}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* показатели на телефоне и планшете */}
        <ul className="-mt-1 grid grid-cols-3 gap-2 sm:gap-3 md:col-span-2 lg:hidden">
          {stats.map((s) => (
            <li
              key={s.label}
              className="flex min-w-0 flex-col items-center gap-1 rounded-2xl border-2 border-ink/10 bg-white/90 px-1.5 py-2.5 text-center sm:flex-row sm:gap-2.5 sm:px-3 sm:text-left"
            >
              <span className={`grid size-8 shrink-0 place-items-center rounded-xl ${s.tone}`}>
                <s.icon aria-hidden className="size-4" strokeWidth={2.4} />
              </span>
              <span className="flex min-w-0 flex-col leading-tight">
                <span className="font-display text-[0.9375rem] font-extrabold sm:text-base">{s.value}</span>
                <span className="text-[0.6875rem] font-semibold text-ink-soft sm:text-xs">{s.label}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <Wave className="h-6 sm:h-10" />
    </section>
  );
}
