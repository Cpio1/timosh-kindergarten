"use client";

import { ArrowUpRight, Music2, Shapes, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/site-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Balloon, MusicNote, Pencil, Sparkle, Star, Swirl } from "@/components/ui/DecorativeShapes";

/** Хореография: танцующая фигурка, ноты и ленточка движения */
function DanceArt() {
  return (
    <svg viewBox="0 0 160 120" aria-hidden className="size-full">
      <path d="M14 92c22-30 52-38 76-26s44 4 58-16" fill="none" stroke="#FF8071" strokeWidth="5" strokeLinecap="round" strokeDasharray="1 10" />
      <g stroke="#29334A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <circle cx="80" cy="26" r="11" fill="#FFE7D1" />
        <path d="M80 37v28" />
        <path d="M80 44l-20-14M80 44l22-6" />
        <path d="M80 65l-14 26M80 65l18 20" />
        <path d="M66 63h28l-6-20H72z" fill="#E8DAFF" />
      </g>
      <path d="M102 38c10-6 20-4 26 4-10 0-18 4-24 2" fill="#FF8071" opacity=".75" />
      <g transform="translate(118 14) scale(.55)">
        <path d="M14 36V8l20-5v28" fill="none" stroke="#9D7FE0" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="9" cy="37" rx="7" ry="5.5" fill="#9D7FE0" />
        <ellipse cx="29" cy="32" rx="7" ry="5.5" fill="#9D7FE0" />
      </g>
      <g transform="translate(26 22) scale(.45)">
        <path d="M14 36V8l20-5v28" fill="none" stroke="#FF8071" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="9" cy="37" rx="7" ry="5.5" fill="#FF8071" />
        <ellipse cx="29" cy="32" rx="7" ry="5.5" fill="#FF8071" />
      </g>
    </svg>
  );
}

/** Каратэ: кимоно с поясом и линии движения */
function KarateArt() {
  return (
    <svg viewBox="0 0 160 120" aria-hidden className="size-full">
      <g stroke="#5FBF98" strokeWidth="4" strokeLinecap="round">
        <path d="M16 40h22M10 54h28M18 68h18" />
      </g>
      <g stroke="#29334A" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        <path d="M58 22l22 10 22-10 18 22-12 10-6-6v52H58V48l-6 6-12-10z" fill="#fff" />
        <path d="M80 32l-10 30M80 32l10 30" fill="none" />
        <rect x="56" y="62" width="48" height="10" rx="3" fill="#FFD65A" />
        <path d="M78 72l-10 22M84 72l8 22" fill="none" stroke="#F5B82E" strokeWidth="6" />
        <path d="M78 72l-10 22M84 72l8 22" fill="none" />
      </g>
      <path d="M128 26l4 8 9 1-7 6 2 9-8-4-8 4 2-9-7-6 9-1z" fill="#A9DCF7" stroke="#29334A" strokeWidth="2" strokeLinejoin="round" />
      <rect x="126" y="80" width="16" height="16" rx="3" transform="rotate(18 134 88)" fill="#BCEAD5" stroke="#29334A" strokeWidth="2" />
    </svg>
  );
}

/** Логопед: речевые облачка и буквы */
function SpeechArt() {
  return (
    <svg viewBox="0 0 160 120" aria-hidden className="size-full">
      <g stroke="#29334A" strokeWidth="3" strokeLinejoin="round">
        <path d="M22 22h62a12 12 0 0 1 12 12v20a12 12 0 0 1-12 12H48l-14 12 2-12H22a12 12 0 0 1-12-12V34a12 12 0 0 1 12-12z" fill="#fff" />
        <path d="M86 58h50a10 10 0 0 1 10 10v16a10 10 0 0 1-10 10h-8l2 10-12-10H86a10 10 0 0 1-10-10V68a10 10 0 0 1 10-10z" fill="#FFD65A" />
      </g>
      <text x="53" y="53" textAnchor="middle" style={{ fontFamily: "var(--font-display)" }} fontWeight="900" fontSize="26" fill="#FF8071">
        А Б В
      </text>
      <text x="111" y="85" textAnchor="middle" style={{ fontFamily: "var(--font-display)" }} fontWeight="900" fontSize="24" fill="#29334A">
        Ә Қ Ө
      </text>
      <circle cx="140" cy="28" r="6" fill="#9D7FE0" />
      <circle cx="152" cy="42" r="3.5" fill="#FF8071" />
    </svg>
  );
}

export function Activities() {
  const { t } = useI18n();
  const items = t.activities.items;

  const cards = [
    {
      key: "dance",
      ...items.dance,
      icon: Music2,
      Art: DanceArt,
      card: "bg-[linear-gradient(150deg,#ffe1dc_0%,#f3e6ff_100%)] rounded-[40px_40px_40px_14px]",
      badge: "bg-coral",
      deco: <MusicNote className="absolute top-5 right-6 w-6 rotate-12 opacity-70" fill="#FF8071" />,
    },
    {
      key: "karate",
      ...items.karate,
      icon: Shapes,
      Art: KarateArt,
      card: "bg-[linear-gradient(150deg,#ddf3ff_0%,#d6f3e6_100%)] rounded-[14px_40px_40px_40px]",
      badge: "bg-mint-deep",
      deco: <Sparkle className="absolute top-6 right-7 size-6 animate-twinkle" fill="#5FBF98" />,
    },
    {
      key: "speech",
      ...items.speech,
      icon: Sparkles,
      Art: SpeechArt,
      card: "bg-[linear-gradient(150deg,#fff2c7_0%,#fff8e3_100%)] rounded-[40px_14px_40px_40px]",
      badge: "bg-sun-deep",
      deco: <Star className="absolute top-5 right-6 size-6 animate-twinkle" fill="#FFF9EF" />,
    },
  ];

  return (
    <section id="activities" aria-labelledby="activities-title" className="relative isolate overflow-hidden py-11 sm:py-14 lg:py-16">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Balloon className="absolute top-12 right-[5%] w-8 animate-float sm:w-10" fill="#FFD65A" />
        <Pencil className="absolute bottom-8 left-[4%] hidden w-24 rotate-[8deg] md:block" />
        <Swirl className="absolute top-16 left-[40%] hidden w-10 opacity-70 lg:block" stroke="#FF8071" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="activities-title"
            eyebrow={t.activities.eyebrow}
            title={t.activities.title}
            text={t.activities.text}
            icon={Sparkles}
            tone="lilac"
          />
        </Reveal>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-10 lg:grid-cols-3 lg:gap-6">
          {cards.map((c, i) => (
            <Reveal
              as="li"
              key={c.key}
              delay={i * 90}
              className={`min-w-0 ${i === 2 ? "sm:col-span-2 lg:col-span-1" : ""}`}
            >
              <article
                className={`group relative flex h-full flex-col overflow-hidden border-[2.5px] border-ink p-5 shadow-[0_5px_0_#29334A] transition-[translate,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_9px_0_#29334A] sm:p-6 ${c.card}`}
              >
                {c.deco}
                <div className="flex items-center gap-3 sm:block">
                  <div className="relative h-20 w-24 shrink-0 min-[380px]:h-24 min-[380px]:w-32 transition-transform duration-500 group-hover:rotate-[-3deg] sm:mx-auto sm:h-32 sm:w-44 lg:h-36 lg:w-48">
                    <c.Art />
                  </div>
                  <div className="min-w-0 sm:mt-3">
                    <span className={`inline-grid size-9 place-items-center rounded-xl text-white sm:hidden ${c.badge}`}>
                      <c.icon aria-hidden className="size-5" strokeWidth={2.4} />
                    </span>
                    <h3 className="mt-1 flex items-center gap-2 text-xl leading-tight font-extrabold break-words min-[380px]:text-[1.375rem] sm:mt-0 sm:text-2xl">
                      <span className={`hidden size-9 shrink-0 place-items-center rounded-xl text-white sm:inline-grid ${c.badge}`}>
                        <c.icon aria-hidden className="size-5" strokeWidth={2.4} />
                      </span>
                      {c.title}
                    </h3>
                  </div>
                </div>
                <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-ink sm:text-base">{c.text}</p>
                <a
                  href={whatsappUrl(`${t.whatsapp.message} (${c.title})`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-11 items-center gap-1.5 self-start rounded-full bg-white/85 px-4 text-sm font-extrabold text-ink transition-colors hover:bg-white"
                >
                  {t.activities.more}
                  <ArrowUpRight aria-hidden className="size-4" strokeWidth={2.6} />
                </a>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
