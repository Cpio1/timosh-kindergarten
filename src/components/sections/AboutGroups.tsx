"use client";

import Image from "next/image";
import { Baby, Clock, Heart as HeartIcon, Languages, MessageCircle, Users } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { groups, localize, photoCaption, photoFocus, site, whatsappUrl } from "@/lib/site-data";
import type { MediaImage } from "@/lib/media";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Balloon, Cloud, Dots, Flower, Heart, Squiggle, Sparkle, Star, Swirl } from "@/components/ui/DecorativeShapes";

type Props = { photos: MediaImage[] };

const kidColors = ["#FF8071", "#FFD65A", "#5FBF98", "#9D7FE0"];

/** Маленькое «детское личико» — декоративный символ группы. */
function KidFace({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className="size-full">
      <circle cx="24" cy="26" r="18" fill="#FFE7D1" stroke="#29334A" strokeWidth="2.4" />
      <path d="M8 22c2-12 12-16 18-15 8 0 14 6 14 13-6-1-12-4-15-9-3 6-10 10-17 11z" fill={color} stroke="#29334A" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="18" cy="27" r="2" fill="#29334A" />
      <circle cx="30" cy="27" r="2" fill="#29334A" />
      <path d="M19 33q5 4 10 0" fill="none" stroke="#29334A" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function AboutGroups({ photos }: Props) {
  const { t, locale } = useI18n();
  const f = t.about.facts;

  const facts = [
    { icon: Baby, label: f.age, value: f.ageValue, cls: "bg-coral-soft rounded-[26px_26px_26px_8px]" },
    { icon: Users, label: f.groups, value: f.groupsValue, cls: "bg-lilac rounded-[8px_26px_26px_26px]" },
    { icon: Languages, label: f.language, value: f.languageValue, cls: "bg-mint rounded-[26px_8px_26px_26px]" },
    { icon: Clock, label: f.hours, value: f.hoursValue, note: f.hoursNote, cls: "bg-sun/55 rounded-[26px_26px_8px_26px]" },
  ];

  const years = Array.from({ length: site.ageRange.to - site.ageRange.from + 1 }, (_, i) => site.ageRange.from + i);

  return (
    <section id="about" aria-labelledby="about-title" className="relative isolate overflow-hidden py-10 sm:py-14 lg:py-16">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Flower className="absolute top-10 right-[4%] w-10 animate-sway sm:w-12" petal="#FFE1DC" />
        <Swirl className="absolute bottom-10 left-[2%] hidden w-12 lg:block" />
        <Cloud className="absolute top-[40%] -right-10 hidden w-32 opacity-70 md:block" fill="#DDF3FF" />
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-2 md:gap-8 lg:grid-cols-[1.08fr_1fr] lg:items-center lg:gap-14 lg:px-8">
        {/* ---------- О садике ---------- */}
        <div>
          <Reveal>
            <SectionHeading id="about-title" eyebrow={t.about.eyebrow} title={t.about.title} icon={HeartIcon} tone="coral" />
            <p className="mt-4 max-w-xl font-display text-lg leading-snug font-bold text-ink sm:text-xl">{t.about.lead}</p>
            <p className="mt-2 max-w-xl text-base leading-relaxed text-ink-soft md:text-[1.0625rem]">{t.about.text}</p>
          </Reveal>

          <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
            {facts.map((fact, i) => (
              <Reveal as="li" key={fact.label} delay={i * 70} className={`relative min-w-0 p-3.5 sm:p-4 lg:p-4 ${fact.cls}`}>
                <span className="grid size-8 place-items-center rounded-full bg-white shadow-sm sm:size-9">
                  <fact.icon aria-hidden className="size-[18px] sm:size-5" strokeWidth={2.3} />
                </span>
                <p className="mt-2 text-[0.8125rem] font-semibold text-ink-soft sm:text-sm">{fact.label}</p>
                <p className="mt-0.5 font-display text-base leading-tight font-extrabold break-words min-[380px]:text-[1.0625rem] sm:text-xl">
                  {fact.value}
                </p>
                {fact.note ? <p className="text-[0.8125rem] font-bold text-ink-soft">{fact.note}</p> : null}
              </Reveal>
            ))}
          </ul>
        </div>

        {/* ---------- Группы ---------- */}
        <div className="relative">
          {photos.length > 0 ? (
            <Reveal className="relative z-10 mx-auto mb-[-1.25rem] w-[94%] max-w-[30rem] rotate-[-2deg] sm:mb-[-1.75rem] lg:w-[84%]">
              <Dots className="absolute -top-5 -left-4 z-10 w-10" />
              <Star className="absolute -top-4 -right-3 z-10 size-7 animate-twinkle" />
              <Sparkle className="absolute -bottom-2 -left-3 z-10 size-4 animate-twinkle" fill="#9D7FE0" />
              <div
                className={`grid gap-1.5 rounded-[26px_26px_26px_10px] border-[3px] border-ink bg-white p-1.5 shadow-[0_6px_0_#29334A] sm:gap-2 sm:p-2 ${
                  photos.length >= 3 ? "grid-cols-[2fr_1fr] grid-rows-2" : photos.length === 2 ? "grid-cols-2" : "grid-cols-1"
                }`}
              >
                {photos.slice(0, 3).map((img, i) => {
                  const caption = photoCaption(img.name, locale) ?? t.about.photoAlt;
                  const main = i === 0;
                  return (
                    <figure
                      key={img.src}
                      className={`group relative overflow-hidden bg-sky ${
                        main
                          ? `${photos.length >= 3 ? "row-span-2 h-full" : "aspect-[4/3]"} rounded-[20px_20px_20px_6px]`
                          : `aspect-[4/3] ${i === 1 ? "rounded-[6px_18px_18px_18px]" : "rounded-[18px_18px_18px_6px]"}`
                      }`}
                    >
                      <Image
                        src={img.src}
                        alt={caption}
                        fill
                        sizes={main ? "(min-width: 1024px) 320px, 62vw" : "(min-width: 1024px) 160px, 31vw"}
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                        style={{ objectPosition: photoFocus(img.name) }}
                      />
                      <figcaption className={`pointer-events-none absolute inset-x-1.5 bottom-1.5 ${main ? "" : "hidden sm:block"} truncate rounded-full bg-white/90 px-2.5 py-0.5 text-center text-[0.6875rem] font-bold text-ink shadow-sm sm:text-xs`}>
                        {caption}
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </Reveal>
          ) : null}

          <Reveal delay={100} className="relative overflow-hidden rounded-[34px_34px_34px_12px] border-[3px] border-ink bg-white p-5 shadow-[0_6px_0_#29334A] sm:p-6">
            <Balloon className="absolute top-3 right-4 w-7 animate-float sm:w-8" fill="#E8DAFF" />
            <div className="flex items-center gap-4">
              <div className="relative grid size-16 shrink-0 place-items-center sm:size-20">
                <svg viewBox="0 0 80 80" aria-hidden className="absolute inset-0 size-full animate-[spin_40s_linear_infinite]">
                  <path
                    d="M40 2l7 10 12-4 2 12 12 2-4 12 10 7-10 7 4 12-12 2-2 12-12-4-7 10-7-10-12 4-2-12-12-2 4-12-10-7 10-7-4-12 12-2 2-12 12 4z"
                    fill="#FFD65A"
                    stroke="#29334A"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="relative font-display text-3xl font-black sm:text-4xl">{site.groupsCount}</span>
              </div>
              <div className="min-w-0">
                <h3 className="text-[1.375rem] leading-tight font-extrabold sm:text-2xl">{t.about.groups.title}</h3>
                <Squiggle className="mt-1 h-2.5 w-24" stroke="#9D7FE0" />
              </div>
            </div>

            <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft sm:text-base">{t.about.groups.text}</p>

            {groups.length > 0 ? (
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {groups.map((g, i) => (
                  <li key={i} className="flex items-center gap-3 rounded-2xl bg-cream p-3">
                    <span className="size-10 shrink-0">
                      <KidFace color={kidColors[i % kidColors.length]} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display font-extrabold">{localize(g.name, locale)}</span>
                      {g.ages ? <span className="block text-sm text-ink-soft">{localize(g.ages, locale)}</span> : null}
                      {g.description ? <span className="block text-sm text-ink-soft">{localize(g.description, locale)}</span> : null}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-4 rounded-3xl bg-cream px-4 pt-3 pb-3 sm:px-5">
                <div aria-hidden className="flex justify-around">
                  {kidColors.map((c, i) => (
                    <span key={c} className="size-10 animate-float sm:size-12" style={{ animationDelay: `${i * 0.6}s` }}>
                      <KidFace color={c} />
                    </span>
                  ))}
                </div>
                <div className="mt-3" role="img" aria-label={`${t.about.groups.scaleLabel}: ${site.ageRange.from}–${site.ageRange.to} ${t.about.groups.years}`}>
                  <div className="h-3 rounded-full bg-[linear-gradient(90deg,#FF8071,#FFD65A,#5FBF98,#A9DCF7,#9D7FE0)]" />
                  <div aria-hidden className="mt-1.5 flex justify-between px-0.5 text-sm font-extrabold">
                    {years.map((y) => (
                      <span key={y} className="flex w-4 flex-col items-center">
                        <span className="-mt-[1.1rem] mb-1 h-2 w-0.5 rounded bg-ink/40" />
                        {y}
                      </span>
                    ))}
                  </div>
                  <p aria-hidden className="mt-0.5 text-center text-xs font-semibold text-ink-soft">
                    {t.about.groups.scaleLabel}, {t.about.groups.years}
                  </p>
                </div>
              </div>
            )}

            <a
              href={whatsappUrl(t.whatsapp.message)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary mt-4 w-full sm:w-auto"
            >
              <MessageCircle aria-hidden className="size-4" strokeWidth={2.6} />
              {t.about.groups.ask}
            </a>
            <Heart className="absolute right-5 bottom-5 hidden size-6 rotate-12 sm:block" fill="#FFE1DC" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
