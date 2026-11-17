"use client";

import { useCallback, useEffect, useState } from "react";
import { Menu, Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { scrollToId } from "@/lib/dom";
import { sectionIds, type SectionId } from "@/lib/site-data";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { Logo } from "./Logo";
import { MobileNavigation } from "./MobileNavigation";

/** Подсвечивает пункт меню раздела, который сейчас на экране. */
function useActiveSection(): SectionId | null {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!elements.length || typeof IntersectionObserver === "undefined") return;

    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.boundingClientRect.top);
          else visible.delete(entry.target.id);
        }
        const first = sectionIds.find((id) => visible.has(id));
        setActive(first ?? null);
      },
      // Раздел «активен», когда он пересекает полосу под шапкой.
      { rootMargin: "-90px 0px -55% 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return active;
}

export function Header() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection();
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    scrollToId(id);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
          scrolled
            ? "bg-cream/92 shadow-[0_6px_24px_-14px_rgba(41,51,74,0.35)] backdrop-blur-md"
            : "bg-cream/70 backdrop-blur-sm"
        }`}
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <div className="mx-auto flex h-[var(--header-h)] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:gap-6 lg:px-8">
          <a
            href="#home"
            onClick={(e) => go(e, "home")}
            aria-label={t.header.logoLabel}
            className="shrink-0 rounded-xl"
          >
            <Logo subtitle={t.hero.eyebrow} />
          </a>

          <nav aria-label={t.header.mainNav} className="hidden lg:block">
            <ul className="flex items-center gap-0.5 xl:gap-1">
              {sectionIds.map((id) => {
                const isActive = active === id;
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={(e) => go(e, id)}
                      aria-current={isActive ? "location" : undefined}
                      className={`relative inline-flex min-h-10 items-center rounded-full px-3 text-[0.9375rem] font-bold whitespace-nowrap transition-colors xl:px-3.5 ${
                        isActive ? "bg-white text-ink shadow-sm" : "text-ink-soft hover:bg-white/70 hover:text-ink"
                      }`}
                    >
                      {t.nav[id]}
                      {isActive ? (
                        <span aria-hidden className="absolute -bottom-0.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-coral" />
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageSwitcher />
            <a
              href="#contacts"
              onClick={(e) => go(e, "contacts")}
              className="btn btn-primary hidden !min-h-11 !px-4 !text-[0.9375rem] xl:inline-flex"
            >
              <Phone aria-hidden className="size-4" strokeWidth={2.6} />
              {t.header.contact}
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t.header.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid size-11 place-items-center rounded-2xl border-2 border-ink bg-sun text-ink shadow-[0_3px_0_#29334A] transition-transform active:translate-y-0.5 lg:hidden"
            >
              <Menu aria-hidden className="size-5" strokeWidth={2.6} />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation open={menuOpen} onClose={closeMenu} active={active} />
    </>
  );
}
