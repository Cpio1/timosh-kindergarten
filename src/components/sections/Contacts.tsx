"use client";

import { Clock, Map as MapIcon, MapPin, Navigation, Phone, PhoneCall } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { site, whatsappUrl } from "@/lib/site-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Cloud, Flower, Star } from "@/components/ui/DecorativeShapes";

/** Стилизованная схема-иллюстрация (не настоящая карта) с меткой садика. */
function MapIllustration() {
  return (
    <svg viewBox="0 0 400 300" aria-hidden className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="300" fill="#EEF8F1" />
      <g fill="#D6EFE1">
        <rect x="20" y="20" width="110" height="80" rx="14" />
        <rect x="160" y="20" width="90" height="60" rx="14" />
        <rect x="280" y="30" width="100" height="90" rx="14" />
        <rect x="20" y="200" width="120" height="80" rx="14" />
        <rect x="280" y="190" width="110" height="90" rx="14" />
      </g>
      <circle cx="210" cy="250" r="34" fill="#BCEAD5" />
      <path d="M-10 150 C 90 130, 170 175, 260 150 S 380 120, 420 140" fill="none" stroke="#fff" strokeWidth="26" strokeLinecap="round" />
      <path d="M-10 150 C 90 130, 170 175, 260 150 S 380 120, 420 140" fill="none" stroke="#FFD65A" strokeWidth="3" strokeDasharray="10 12" />
      <path d="M150 -10 C 160 80, 140 200, 165 310" fill="none" stroke="#fff" strokeWidth="18" strokeLinecap="round" />
      <path d="M262 -10 C 255 60, 270 120, 262 310" fill="none" stroke="#fff" strokeWidth="14" />
      <path d="M330 300c-20-40-60-40-80-80" fill="none" stroke="#A9DCF7" strokeWidth="10" strokeLinecap="round" opacity=".8" />
    </svg>
  );
}

export function Contacts() {
  const { t } = useI18n();
  const c = t.contacts;

  const actions: Array<{ href: string; label: string; short?: string; icon: React.ReactNode; cls: string; external: boolean }> = [
    { href: site.mainPhone.href, label: c.call, icon: <PhoneCall aria-hidden className="size-5" strokeWidth={2.4} />, cls: "btn-primary", external: false },
    { href: whatsappUrl(t.whatsapp.message), label: c.whatsapp, icon: <WhatsAppIcon className="size-5" />, cls: "btn-whatsapp", external: true },
    { href: site.instagram.url, label: c.instagram, short: "Instagram", icon: <InstagramIcon className="size-5" />, cls: "btn-secondary", external: true },
    { href: site.map.searchUrl, label: c.map, short: c.mapShort, icon: <MapIcon aria-hidden className="size-5" strokeWidth={2.4} />, cls: "btn-secondary", external: true },
  ];

  return (
    <section id="contacts" aria-labelledby="contacts-title" className="relative isolate overflow-hidden pt-6 pb-16 sm:pt-8 sm:pb-20 lg:pb-24">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Flower className="absolute top-6 right-[4%] w-10 animate-sway" petal="#BCEAD5" />
        <Star className="absolute bottom-16 left-[48%] hidden size-6 animate-twinkle lg:block" fill="#E8DAFF" />
      </div>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:items-stretch lg:gap-12 lg:px-8">
        {/* ---------- Контакты ---------- */}
        <div>
          <Reveal>
            <SectionHeading id="contacts-title" eyebrow={c.eyebrow} title={c.title} text={c.text} icon={Phone} tone="coral" />
          </Reveal>

          <Reveal delay={80}>
            <dl className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-3">
              <div className="col-span-2 rounded-[22px_22px_22px_8px] bg-white p-4 sm:col-span-1 shadow-[0_2px_0_rgba(41,51,74,0.08)] ring-2 ring-ink/5">
                <dt className="flex items-center gap-2 text-sm font-bold text-ink-soft">
                  <MapPin aria-hidden className="size-4 text-coral-strong" strokeWidth={2.4} />
                  {c.address}
                </dt>
                <dd className="mt-1 font-display text-[1.0625rem] leading-snug font-extrabold">{c.addressValue}</dd>
                <dd className="text-sm text-ink-soft">{c.postal}</dd>
              </div>
              <div className="col-span-2 rounded-[8px_22px_22px_22px] bg-white p-4 sm:col-span-1 shadow-[0_2px_0_rgba(41,51,74,0.08)] ring-2 ring-ink/5">
                <dt className="flex items-center gap-2 text-sm font-bold text-ink-soft">
                  <Phone aria-hidden className="size-4 text-coral-strong" strokeWidth={2.4} />
                  {c.phones}
                </dt>
                {site.phones.map((p) => (
                  <dd key={p.href}>
                    <a href={p.href} className="inline-block py-0.5 font-display text-[1.0625rem] font-extrabold whitespace-nowrap hover:text-coral-strong">
                      {p.display}
                    </a>
                  </dd>
                ))}
              </div>
              <div className="min-w-0 rounded-[22px_8px_22px_22px] bg-white p-3.5 sm:p-4 shadow-[0_2px_0_rgba(41,51,74,0.08)] ring-2 ring-ink/5">
                <dt className="flex items-center gap-2 text-sm font-bold text-ink-soft">
                  <Clock aria-hidden className="size-4 text-coral-strong" strokeWidth={2.4} />
                  {c.schedule}
                </dt>
                <dd className="mt-1 font-display text-[0.9375rem] leading-snug font-extrabold sm:text-[1.0625rem]">
                  {c.scheduleDays},{" "}
                  <span className="whitespace-nowrap">
                    {site.hours.open}–{site.hours.close}
                  </span>
                </dd>
                <dd className="text-sm text-ink-soft">{c.weekend}</dd>
              </div>
              <div className="min-w-0 rounded-[22px_22px_8px_22px] bg-white p-3.5 sm:p-4 shadow-[0_2px_0_rgba(41,51,74,0.08)] ring-2 ring-ink/5">
                <dt className="flex items-center gap-2 text-sm font-bold text-ink-soft">
                  <InstagramIcon className="size-4 text-coral-strong" />
                  Instagram
                </dt>
                <dd className="mt-1">
                  <a
                    href={site.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display text-[0.9375rem] font-extrabold hover:text-coral-strong sm:text-[1.0625rem]"
                  >
                    @timoshka_<wbr />sad
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={140} className="mt-5 grid grid-cols-2 gap-2.5">
            {actions.map((a) => (
              <a
                key={a.label}
                href={a.href}
                {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                aria-label={a.short ? a.label : undefined}
                className={`btn ${a.cls} !px-3 !text-[0.9375rem] ${a.short ? "" : "col-span-2 sm:col-span-1"}`}
              >
                {a.icon}
                {a.short ? (
                  <>
                    <span className="sm:hidden">{a.short}</span>
                    <span className="hidden sm:inline">{a.label}</span>
                  </>
                ) : (
                  a.label
                )}
              </a>
            ))}
          </Reveal>
        </div>

        {/* ---------- Карта ---------- */}
        <Reveal delay={120} className="relative min-h-[300px] sm:min-h-[360px] lg:min-h-0">
          <div className="absolute -inset-0 translate-x-2.5 translate-y-2.5 rounded-[36px_36px_36px_14px] bg-mint sm:translate-x-3.5 sm:translate-y-3.5" aria-hidden />
          <div className="relative h-full min-h-[300px] overflow-hidden rounded-[36px_36px_36px_14px] border-[3px] border-ink bg-[#EEF8F1] sm:min-h-[360px]">
            {site.map.embedUrl ? (
              <iframe
                src={site.map.embedUrl}
                title={c.mapFrameTitle}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 size-full border-0"
              />
            ) : (
              <>
                <MapIllustration />
                <Cloud className="absolute top-3 right-4 w-20 opacity-90" />
                <div className="absolute inset-0 grid place-items-center p-4">
                  <div className="flex w-full max-w-xs flex-col items-center text-center">
                    <span className="relative grid size-14 place-items-center rounded-full border-[3px] border-ink bg-coral text-white shadow-[0_4px_0_#29334A] animate-float">
                      <MapPin aria-hidden className="size-7" strokeWidth={2.4} />
                    </span>
                    <div className="mt-4 w-full rounded-3xl border-2 border-ink bg-white/95 p-4 shadow-[0_4px_0_#29334A]">
                      <p className="font-display text-lg font-extrabold">{c.mapTitle}</p>
                      <p className="mt-0.5 font-bold">{c.addressValue}</p>
                      <p className="mt-1 text-sm text-ink-soft">{c.mapText}</p>
                      <a
                        href={site.map.searchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary mt-3 w-full !min-h-11 !text-[0.9375rem]"
                      >
                        <Navigation aria-hidden className="size-4" strokeWidth={2.6} />
                        {c.mapButton}
                      </a>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
