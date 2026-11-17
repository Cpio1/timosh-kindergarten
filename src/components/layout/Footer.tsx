"use client";

import { ArrowUp, Clock, MapPin, Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { scrollToId } from "@/lib/dom";
import { sectionIds, site } from "@/lib/site-data";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { Cloud, Sparkle, Star } from "@/components/ui/DecorativeShapes";
import { Logo } from "./Logo";

export function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  const go = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    scrollToId(id);
  };

  return (
    <footer className="relative isolate overflow-hidden bg-sky">
      <svg viewBox="0 0 1440 40" preserveAspectRatio="none" aria-hidden className="block h-5 w-full sm:h-8">
        <path d="M0 0h1440v14c-120 18-240 26-360 16S840 4 720 10 480 34 360 32 120 12 0 18z" fill="#FFF9EF" />
      </svg>
      <div aria-hidden className="absolute inset-0 -z-10">
        <Cloud className="absolute top-10 right-[6%] w-24 opacity-90" />
        <Star className="absolute bottom-24 left-[44%] hidden size-5 animate-twinkle md:block" />
        <Sparkle className="absolute top-16 left-[30%] hidden size-4 md:block" fill="#FF8071" />
      </div>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 pt-8 pb-8 sm:px-6 md:grid-cols-[1.3fr_1fr_1.2fr] md:gap-10 md:pb-10 lg:px-8 lg:pt-10">
        <div>
          <a href="#home" onClick={(e) => go(e, "home")} aria-label={t.header.logoLabel} className="inline-block rounded-xl">
            <Logo />
          </a>
          <p className="mt-3 max-w-xs font-display font-bold text-ink">{t.footer.tagline}</p>
          <p className="mt-2 text-sm text-ink-soft">{site.legalName}</p>
        </div>

        <nav aria-label={t.footer.sections}>
          <p className="font-display font-extrabold">{t.footer.sections}</p>
          <ul className="mt-2 grid grid-cols-2 gap-x-4 md:grid-cols-1">
            {sectionIds.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(e) => go(e, id)}
                  className="inline-block py-1.5 text-[0.9375rem] font-semibold text-ink-soft hover:text-ink md:py-1"
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-display font-extrabold">{t.footer.contacts}</p>
          <ul className="mt-2 space-y-2 text-[0.9375rem] text-ink-soft">
            <li className="flex gap-2">
              <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-ink" strokeWidth={2.4} />
              {t.contacts.addressValue}
            </li>
            <li className="flex gap-2">
              <Clock aria-hidden className="mt-0.5 size-4 shrink-0 text-ink" strokeWidth={2.4} />
              {t.footer.hours}
            </li>
            <li className="flex gap-2">
              <Phone aria-hidden className="mt-0.5 size-4 shrink-0 text-ink" strokeWidth={2.4} />
              <a href={site.mainPhone.href} className="font-semibold text-ink hover:text-coral-strong">
                {site.mainPhone.display}
              </a>
            </li>
            <li className="flex gap-2">
              <InstagramIcon className="mt-0.5 size-4 shrink-0 text-ink" />
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink hover:text-coral-strong">
                {site.instagram.handle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t-2 border-ink/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 pr-20 text-sm text-ink-soft sm:px-6 sm:pr-24 lg:px-8 lg:pr-24">
          <p>
            © {year} {site.name}. {t.footer.rights}
          </p>
          <a href="#home" onClick={(e) => go(e, "home")} className="inline-flex min-h-10 items-center gap-1.5 font-bold text-ink hover:text-coral-strong">
            <ArrowUp aria-hidden className="size-4" strokeWidth={2.6} />
            {t.footer.toTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
