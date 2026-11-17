"use client";

import { useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import type { MediaVideo } from "@/lib/media";

/**
 * Видео запускается только после нажатия пользователя — сразу со звуком.
 * Никакого неожиданного автозапуска.
 */
export function VideoCard({ video }: { video: MediaVideo }) {
  const { t } = useI18n();
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState(false);

  const toggle = async () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      try {
        el.muted = muted;
        await el.play();
        setStarted(true);
        setError(false);
      } catch {
        // Некоторые браузеры запрещают звук — пробуем без него.
        try {
          el.muted = true;
          setMuted(true);
          await el.play();
          setStarted(true);
        } catch {
          setError(true);
        }
      }
    } else {
      el.pause();
    }
  };

  const toggleMute = () => {
    const el = ref.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
  };

  return (
    <figure className="relative mx-auto w-full max-w-3xl">
      <div className="relative aspect-video overflow-hidden rounded-[28px] border-[3px] border-ink bg-ink shadow-[0_6px_0_#29334A]">
        <video
          ref={ref}
          className="size-full object-contain"
          playsInline
          preload="metadata"
          poster={video.poster ?? undefined}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onClick={toggle}
        >
          <source src={video.src} type={video.type} />
        </video>

        {!playing ? (
          <button
            type="button"
            onClick={toggle}
            aria-label={t.gallery.video.play}
            className="absolute inset-0 m-auto flex h-fit w-fit items-center gap-2 rounded-full border-2 border-ink bg-sun px-5 py-3 font-display font-extrabold text-ink shadow-[0_4px_0_#29334A] transition-transform hover:scale-105"
          >
            <Play aria-hidden className="size-5 fill-current" />
            {started ? null : t.gallery.video.play}
          </button>
        ) : null}

        {started ? (
          <div className="absolute right-3 bottom-3 flex gap-2">
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? t.gallery.video.pause : t.gallery.video.play}
              className="grid size-11 place-items-center rounded-full bg-white/90 text-ink shadow"
            >
              {playing ? <Pause aria-hidden className="size-5" /> : <Play aria-hidden className="size-5" />}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? t.gallery.video.unmute : t.gallery.video.mute}
              aria-pressed={muted}
              className="grid size-11 place-items-center rounded-full bg-white/90 text-ink shadow"
            >
              {muted ? <VolumeX aria-hidden className="size-5" /> : <Volume2 aria-hidden className="size-5" />}
            </button>
          </div>
        ) : null}
      </div>
      <figcaption className="mt-3 text-center font-display font-bold text-ink-soft">
        {error ? t.gallery.video.error : t.gallery.video.title}
      </figcaption>
    </figure>
  );
}
