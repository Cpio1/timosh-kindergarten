"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Phone, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { scrollToId, useScrollLock } from "@/lib/dom";
import { sectionIds, site, whatsappUrl, type SectionId } from "@/lib/site-data";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Cloud, Star } from "@/components/ui/DecorativeShapes";
import { Logo } from "./Logo";

type Props = { open: boolean; onClose: () => void; active: SectionId | null };

const dotColors = ["bg-coral", "bg-sun", "bg-mint-deep", "bg-lilac-deep", "bg-sky-deep", "bg-coral"];

export function MobileNavigation({ open, onClose, active }: Props) {
  const { t } = useI18n();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      // Простая ловушка фокуса внутри меню.
      if (event.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    // Если окно расширили до десктопа — меню закрывается.
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && onClose();

    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, [open, onClose]);

  if (!open) return null;

  const go = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    onClose();
    // Ждём снятия блокировки прокрутки, затем переходим к разделу.
    requestAnimationFrame(() => requestAnimationFrame(() => scrollToId(id)));
  };

  return (
    <div
      id="mobile-menu"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label={t.header.menuTitle}
      className="animate-fade-in fixed inset-0 z-[60] flex flex-col overflow-hidden bg-cream lg:hidden"
      style={{
        height: "100dvh",
        paddingTop: "env(safe-area-inset-top)",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      <Cloud className="absolute -right-6 bottom-28 w-28 opacity-80" fill="#DDF3FF" />
      <Star className="absolute bottom-16 left-8 size-6 animate-twinkle" />

      <div className="relative flex h-16 shrink-0 items-center justify-between gap-3 px-4 sm:px-6">
        <a href="#home" onClick={(e) => go(e, "home")} aria-label={t.header.logoLabel} className="rounded-xl">
          <Logo />
        </a>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t.header.closeMenu}
            className="grid size-11 place-items-center rounded-2xl border-2 border-ink bg-white text-ink shadow-[0_3px_0_#29334A] active:translate-y-0.5"
          >
            <X aria-hidden className="size-5" strokeWidth={2.8} />
          </button>
        </div>
      </div>

      <nav aria-label={t.header.mainNav} className="animate-menu-in relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-2 pb-4 sm:px-6">
        <ul className="mx-auto flex max-w-md flex-col gap-1.5">
          {sectionIds.map((id, i) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(e) => go(e, id)}
                aria-current={active === id ? "location" : undefined}
                className={`flex min-h-13 items-center gap-3 rounded-2xl border-2 px-4 py-2.5 font-display text-[1.125rem] font-extrabold transition-colors ${
                  active === id ? "border-ink bg-white" : "border-transparent bg-white/60 hover:bg-white"
                }`}
              >
                <span aria-hidden className={`size-3 shrink-0 rounded-full ${dotColors[i]}`} />
                <span className="min-w-0 flex-1">{t.nav[id]}</span>
                <ArrowRight aria-hidden className="size-4 shrink-0 text-ink-soft" />
              </a>
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-4 grid max-w-md grid-cols-2 gap-2">
          <a href={site.mainPhone.href} className="btn btn-primary !px-3 !text-sm whitespace-nowrap">
            <Phone aria-hidden className="size-4" strokeWidth={2.6} />
            {t.contacts.call}
          </a>
          <a
            href={whatsappUrl(t.whatsapp.message)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp !px-3 !text-sm whitespace-nowrap"
          >
            <WhatsAppIcon className="size-5" />
            WhatsApp
          </a>
        </div>
        <a
          href={site.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto mt-3 flex max-w-md items-center justify-center gap-2 py-2 text-sm font-bold text-ink-soft hover:text-ink"
        >
          <InstagramIcon className="size-4" />
          {site.instagram.handle}
        </a>
      </nav>
    </div>
  );
}
