"use client";

import { useEffect } from "react";

let lockCount = 0;

/** Блокирует прокрутку страницы под модальными окнами (поддерживает вложенность). */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const root = document.documentElement;
    lockCount += 1;
    if (lockCount === 1) {
      const scrollbar = window.innerWidth - root.clientWidth;
      root.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    }
    return () => {
      lockCount -= 1;
      if (lockCount === 0) {
        root.style.overflow = "";
        document.body.style.overflow = "";
        document.body.style.paddingRight = "";
      }
    };
  }, [active]);
}

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Плавная прокрутка к разделу с учётом scroll-margin-top и обновлением адреса. */
export function scrollToId(id: string) {
  const el = id === "home" ? document.getElementById("home") : document.getElementById(id);
  if (!el) return;
  if (id === "home") {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  } else {
    el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  }
  const hash = `#${id}`;
  if (window.location.hash !== hash) window.history.pushState(null, "", hash);
}
