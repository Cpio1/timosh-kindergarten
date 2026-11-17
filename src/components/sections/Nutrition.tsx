"use client";

import { Info, UtensilsCrossed } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Cloud, Dots, Sparkle, Star } from "@/components/ui/DecorativeShapes";
import { foodIllustrations } from "./FoodIllustrations";

const plateTones = ["bg-sun/60", "bg-coral-soft", "bg-sky", "bg-lilac", "bg-mint"];
const plateShapes = ["blob-a", "blob-b", "blob-c", "blob-b", "blob-a"];

export function Nutrition() {
  const { t } = useI18n();

  return (
    <section id="nutrition" aria-labelledby="nutrition-title" className="relative py-6 sm:py-8 lg:py-10">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="relative isolate overflow-hidden rounded-[32px] bg-[#e9f8f0] px-4 py-10 sm:rounded-[44px] sm:px-8 sm:py-12 lg:px-12 lg:py-14">
          <div aria-hidden className="absolute inset-0 -z-10">
            <div className="bg-dots absolute inset-0 opacity-50" />
            <Cloud className="absolute -top-3 right-[6%] w-24 opacity-90 sm:w-28" />
            <Dots className="absolute bottom-6 left-4 hidden w-12 sm:block" />
            <Sparkle className="absolute top-[38%] right-4 size-5 animate-twinkle" fill="#5FBF98" />
          </div>

          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <Reveal>
              <SectionHeading
                id="nutrition-title"
                eyebrow={t.nutrition.eyebrow}
                title={t.nutrition.title}
                text={t.nutrition.text}
                icon={UtensilsCrossed}
                tone="mint"
              />
            </Reveal>
            <Reveal delay={100} className="lg:max-w-sm">
              <p className="flex gap-2.5 rounded-2xl border-2 border-dashed border-mint-deep/60 bg-white/70 p-3.5 text-sm leading-relaxed text-ink-soft">
                <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-mint-deep" strokeWidth={2.6} />
                {t.nutrition.note}
              </p>
            </Reveal>
          </div>

          {/* ---------- Пять приёмов пищи ---------- */}
          <div className="relative mt-8 lg:mt-12">
            {/* соединительная волнистая линия (десктоп) */}
            <svg
              aria-hidden
              viewBox="0 0 1000 40"
              preserveAspectRatio="none"
              className="pointer-events-none absolute top-[52px] left-[10%] hidden h-8 w-[80%] lg:block"
            >
              <path
                d="M0 20 C 60 0, 140 0, 200 20 S 340 40, 400 20 S 540 0, 600 20 S 740 40, 800 20 S 940 0, 1000 20"
                fill="none"
                stroke="#5FBF98"
                strokeWidth="3"
                strokeDasharray="2 10"
                strokeLinecap="round"
              />
            </svg>
            {/* вертикальная пунктирная линия (телефон) */}
            <span aria-hidden className="absolute top-8 bottom-8 left-[31px] w-0 border-l-[3px] border-dotted border-mint-deep/70 sm:hidden" />

            <ol className="relative grid gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5 lg:gap-4">
              {t.nutrition.meals.map((meal, i) => {
                const Food = foodIllustrations[i];
                return (
                  <Reveal
                    as="li"
                    key={i}
                    delay={i * 80}
                    className={`group flex items-center gap-4 sm:flex-col sm:gap-3 sm:text-center ${
                      i === 3 ? "sm:col-start-1 sm:translate-x-1/2 lg:col-start-auto lg:translate-x-0" : ""
                    } ${i === 4 ? "sm:translate-x-1/2 lg:translate-x-0" : ""}`}
                  >
                    <span
                      className={`relative grid size-16 shrink-0 place-items-center border-[2.5px] border-ink bg-white p-2.5 shadow-[0_4px_0_#29334A] transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-[-4deg] sm:size-24 sm:p-4 lg:size-[6.75rem] ${plateShapes[i]}`}
                    >
                      <span aria-hidden className={`absolute inset-1.5 -z-0 ${plateShapes[i]} ${plateTones[i]}`} />
                      <span className="relative size-full">
                        <Food />
                      </span>
                      <span className="absolute -top-1.5 -right-1.5 grid size-6 place-items-center rounded-full border-2 border-ink bg-white font-display text-xs font-black sm:-top-1 sm:-right-1 sm:size-7 sm:text-sm">
                        {i + 1}
                      </span>
                    </span>
                    <span className="min-w-0 rounded-2xl bg-white/80 px-3.5 py-2 sm:bg-transparent sm:p-0">
                      <span className="block text-xs font-semibold text-ink-soft">
                        {t.nutrition.mealNumber} {i + 1}
                      </span>
                      <span className="block font-display text-[1.0625rem] leading-tight font-extrabold sm:text-lg">{meal}</span>
                    </span>
                  </Reveal>
                );
              })}
            </ol>
          </div>

          <p className="mt-8 flex items-center gap-2 text-sm font-semibold text-ink-soft sm:justify-center lg:mt-10">
            <Star className="size-4 shrink-0" />
            {t.nutrition.ask}
          </p>
        </div>
      </div>
    </section>
  );
}
