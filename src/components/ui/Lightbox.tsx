"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, ImageOff, LoaderCircle, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useScrollLock } from "@/lib/dom";
import { format } from "@/lib/translations";
import { photoCaption } from "@/lib/site-data";
import type { MediaImage } from "@/lib/media";

type Props = {
  images: MediaImage[];
  index: number | null;
  onChange: (index: number | null) => void;
};

const SWIPE_MIN = 50;

export function Lightbox({ images, index, onChange }: Props) {
  const { t, locale } = useI18n();
  const open = index !== null && images.length > 0;
  const total = images.length;
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  useScrollLock(open);

  // Актуальный индекс в ref — быстрые повторные нажатия не «теряют» шаги.
  const indexRef = useRef(index);
  indexRef.current = index;

  const close = useCallback(() => onChange(null), [onChange]);
  const step = useCallback(
    (delta: number) => {
      const current = indexRef.current;
      if (current === null || total === 0) return;
      const nextIndex = (current + delta + total) % total;
      indexRef.current = nextIndex;
      onChange(nextIndex);
    },
    [total, onChange],
  );
  const prev = useCallback(() => step(-1), [step]);
  const next = useCallback(() => step(1), [step]);

  // Фокус на кнопке закрытия при открытии, возврат фокуса при закрытии.
  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => previouslyFocused?.focus?.({ preventScroll: true });
  }, [open]);

  // Клавиатура: Esc, стрелки, ловушка Tab.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      else if (event.key === "ArrowLeft") prev();
      else if (event.key === "ArrowRight") next();
      else if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>("button:not([disabled])");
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
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close, prev, next]);

  if (!open || index === null) return null;
  const image = images[index];
  const n = index + 1;
  const caption = photoCaption(image.name, locale);
  const status = failedSrc === image.src ? "error" : loadedSrc === image.src ? "loaded" : "loading";

  const onTouchStart = (event: React.TouchEvent) => {
    if (event.touches.length !== 1) {
      touch.current = null;
      return;
    }
    touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
  };
  const onTouchEnd = (event: React.TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!start || total < 2) return;
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    // Только уверенный горизонтальный свайп переключает фото.
    if (Math.abs(dx) > SWIPE_MIN && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) next();
      else prev();
    }
  };

  const navBtn =
    "grid size-12 place-items-center rounded-full bg-white text-ink shadow-lg transition-transform hover:scale-105 active:scale-95";

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={t.gallery.dialogLabel}
      className="animate-fade-in fixed inset-0 z-[100] flex flex-col bg-[#1d2436]/95 text-white"
      style={{
        height: "100dvh",
        paddingTop: "env(safe-area-inset-top)",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      {/* верхняя панель */}
      <div className="flex h-16 shrink-0 items-center justify-between gap-3 px-4 sm:px-6">
        <p className="flex min-w-0 items-center gap-2" aria-live="polite">
          <span className="shrink-0 rounded-full bg-white/10 px-3 py-1 font-display text-sm font-bold tabular-nums">
            {format(t.gallery.counter, { n, total })}
          </span>
          {caption ? <span className="truncate text-sm font-semibold text-white/85">{caption}</span> : null}
        </p>
        <button ref={closeRef} type="button" onClick={close} aria-label={t.gallery.close} className={navBtn}>
          <X aria-hidden className="size-6" strokeWidth={2.6} />
        </button>
      </div>

      {/* изображение */}
      <div
        className="relative min-h-0 flex-1 touch-pan-y px-2 sm:px-20"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="relative size-full">
          {status === "loading" ? (
            <LoaderCircle aria-hidden className="absolute top-1/2 left-1/2 size-9 -translate-1/2 animate-spin text-white/70" />
          ) : null}
          {status === "error" ? (
            <p className="absolute inset-0 m-auto flex h-fit flex-col items-center gap-2 text-center text-white/80">
              <ImageOff aria-hidden className="size-9" />
              {t.gallery.loadError}
            </p>
          ) : (
            <Image
              key={image.src}
              src={image.src}
              alt={caption ?? format(t.gallery.photoAlt, { n })}
              fill
              sizes="100vw"
              quality={85}
              priority
              draggable={false}
              onLoad={() => setLoadedSrc(image.src)}
              onError={() => setFailedSrc(image.src)}
              className={`object-contain transition-opacity duration-300 select-none ${
                status === "loaded" ? "opacity-100" : "opacity-0"
              }`}
            />
          )}
        </div>

        {total > 1 ? (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label={t.gallery.prev}
              className={`${navBtn} absolute top-1/2 left-4 hidden -translate-y-1/2 sm:grid`}
            >
              <ChevronLeft aria-hidden className="size-6" strokeWidth={2.6} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={t.gallery.next}
              className={`${navBtn} absolute top-1/2 right-4 hidden -translate-y-1/2 sm:grid`}
            >
              <ChevronRight aria-hidden className="size-6" strokeWidth={2.6} />
            </button>
          </>
        ) : null}
      </div>

      {/* нижняя панель для телефона */}
      {total > 1 ? (
        <div className="flex h-20 shrink-0 items-center justify-center gap-6 sm:hidden">
          <button type="button" onClick={prev} aria-label={t.gallery.prev} className={navBtn}>
            <ChevronLeft aria-hidden className="size-6" strokeWidth={2.6} />
          </button>
          <span className="text-xs font-semibold text-white/60">{t.gallery.swipeHint}</span>
          <button type="button" onClick={next} aria-label={t.gallery.next} className={navBtn}>
            <ChevronRight aria-hidden className="size-6" strokeWidth={2.6} />
          </button>
        </div>
      ) : (
        <div className="h-6 shrink-0 sm:h-10" />
      )}
    </div>,
    document.body,
  );
}
