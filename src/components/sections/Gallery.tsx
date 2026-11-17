"use client";

import Image from "next/image";
import { useState } from "react";
import { Camera, ChevronsUp, Expand, Images, MoveHorizontal, Plus } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { format } from "@/lib/translations";
import { site } from "@/lib/site-data";
import type { MediaImage, MediaVideo } from "@/lib/media";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Lightbox } from "@/components/ui/Lightbox";
import { VideoCard } from "@/components/ui/VideoCard";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { Cloud, Flower, Heart, Rainbow, Sparkle, Sun } from "@/components/ui/DecorativeShapes";

type Props = { images: MediaImage[]; video: MediaVideo | null };

const PREVIEW_DESKTOP = 5;
const PREVIEW_MOBILE = 8;
const PAGE = 12;

const radii = [
  "rounded-[32px_32px_32px_12px]",
  "rounded-[12px_28px_28px_28px]",
  "rounded-[28px_12px_28px_28px]",
  "rounded-[28px_28px_12px_28px]",
  "rounded-[28px_28px_28px_12px]",
];

/** Раскладка бенто-сетки для десктопа в зависимости от числа фото */
function bentoLayout(count: number): { grid: string; tiles: string[] } {
  switch (count) {
    case 1:
      return { grid: "grid-cols-1", tiles: [""] };
    case 2:
      return { grid: "grid-cols-2", tiles: ["", ""] };
    case 3:
      return { grid: "grid-cols-3 grid-rows-2", tiles: ["col-span-2 row-span-2", "", ""] };
    case 4:
      return { grid: "grid-cols-4 grid-rows-2", tiles: ["col-span-2 row-span-2", "col-span-2", "", ""] };
    default:
      return { grid: "grid-cols-4 grid-rows-2", tiles: ["col-span-2 row-span-2", "", "", "", ""] };
  }
}

function Tile({
  image,
  n,
  onOpen,
  className = "",
  sizes,
  overlay,
}: {
  image: MediaImage;
  n: number;
  onOpen: () => void;
  className?: string;
  sizes: string;
  overlay?: React.ReactNode;
}) {
  const { t } = useI18n();
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={format(t.gallery.openPhoto, { n })}
      className={`group relative block overflow-hidden border-[2.5px] border-ink bg-sky ${className}`}
    >
      <Image
        src={image.src}
        alt={format(t.gallery.photoAlt, { n })}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
      />
      {overlay ?? (
        <span
          aria-hidden
          className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full bg-white/90 text-ink opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <Expand className="size-4" strokeWidth={2.6} />
        </span>
      )}
    </button>
  );
}

function EmptyState() {
  const { t } = useI18n();
  const frames = [
    { rot: "-rotate-6", bg: "bg-sky", Art: () => <Sun className="w-14" /> },
    { rot: "rotate-3", bg: "bg-coral-soft", Art: () => <Rainbow className="w-16" /> },
    { rot: "-rotate-2", bg: "bg-mint", Art: () => <Flower className="w-12" petal="#E8DAFF" /> },
  ];
  return (
    <Reveal className="mt-8 grid items-center gap-8 rounded-[36px] border-[2.5px] border-dashed border-ink/25 bg-white/70 p-6 sm:p-8 md:grid-cols-[1fr_1.1fr] lg:mt-10 lg:p-10">
      <div aria-hidden className="flex justify-center gap-2 sm:gap-3">
        {frames.map(({ rot, bg, Art }, i) => (
          <div
            key={i}
            className={`w-[30%] max-w-[9rem] rounded-2xl border-2 border-ink bg-white p-1.5 pb-5 shadow-[0_4px_0_#29334A] sm:p-2 sm:pb-7 ${rot} ${i === 1 ? "-translate-y-3" : ""}`}
          >
            <div className={`grid aspect-square place-items-center rounded-xl ${bg}`}>
              <Art />
            </div>
          </div>
        ))}
      </div>
      <div className="text-center md:text-left">
        <span className="inline-grid size-12 place-items-center rounded-2xl bg-sun/70">
          <Camera aria-hidden className="size-6" strokeWidth={2.4} />
        </span>
        <h3 className="mt-3 text-xl font-extrabold sm:text-2xl">{t.gallery.emptyTitle}</h3>
        <p className="mt-2 text-ink-soft">{t.gallery.emptyText}</p>
        <a
          href={site.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary mt-5"
        >
          <InstagramIcon className="size-5" />
          {site.instagram.handle}
        </a>
      </div>
    </Reveal>
  );
}

export function Gallery({ images, video }: Props) {
  const { t } = useI18n();
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [visible, setVisible] = useState(PAGE);
  const total = images.length;

  const preview = images.slice(0, PREVIEW_DESKTOP);
  const layout = bentoLayout(preview.length);
  const hiddenCount = total - PREVIEW_DESKTOP;
  const mobilePreview = images.slice(0, PREVIEW_MOBILE);

  const openAll = () => {
    setShowAll(true);
    setVisible(PAGE);
    requestAnimationFrame(() =>
      document.getElementById("gallery-all")?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
  };
  const collapse = () => {
    setShowAll(false);
    document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative isolate overflow-hidden bg-sky/45 py-11 sm:py-14 lg:py-16">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Cloud className="absolute top-8 right-[8%] w-24 animate-float-slow sm:w-32" />
        <Cloud className="absolute bottom-12 -left-8 hidden w-28 opacity-80 md:block" />
        <Heart className="absolute top-[22%] left-[46%] hidden size-6 -rotate-12 lg:block" fill="#FFE1DC" />
        <Sparkle className="absolute bottom-[18%] right-4 size-5 animate-twinkle" fill="#9D7FE0" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading
              id="gallery-title"
              eyebrow={t.gallery.eyebrow}
              title={t.gallery.title}
              text={t.gallery.text}
              icon={Images}
              tone="sky"
            />
          </Reveal>
          {total > PREVIEW_DESKTOP && !showAll ? (
            <button type="button" onClick={openAll} className="btn btn-secondary hidden shrink-0 md:inline-flex">
              <Images aria-hidden className="size-4" strokeWidth={2.6} />
              {t.gallery.viewAll} ({total})
            </button>
          ) : null}
        </div>

        {total === 0 ? (
          <EmptyState />
        ) : (
          <>
            {/* ---------- Десктоп / планшет: компактная бенто-сетка ---------- */}
            <Reveal className={`mt-8 hidden h-[clamp(300px,34vw,400px)] gap-3 md:grid lg:mt-10 lg:gap-4 ${layout.grid}`}>
              {preview.map((img, i) => {
                const isLast = i === preview.length - 1 && hiddenCount > 0;
                return (
                  <Tile
                    key={img.src}
                    image={img}
                    n={i + 1}
                    onOpen={() => (isLast ? openAll() : setLightbox(i))}
                    className={`h-full w-full ${layout.tiles[i]} ${radii[i % radii.length]}`}
                    sizes={i === 0 ? "(min-width: 1280px) 620px, 50vw" : "(min-width: 1280px) 310px, 25vw"}
                    overlay={
                      isLast ? (
                        <span className="absolute inset-0 grid place-items-center bg-ink/55 font-display text-2xl font-black text-white transition-colors group-hover:bg-ink/65">
                          <span className="flex items-center gap-1">
                            <Plus aria-hidden className="size-6" strokeWidth={3} />
                            {hiddenCount}
                          </span>
                        </span>
                      ) : undefined
                    }
                  />
                );
              })}
            </Reveal>

            {/* ---------- Телефон: горизонтальная лента ---------- */}
            <div className="mt-6 md:hidden">
              <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2">
                {mobilePreview.map((img, i) => (
                  <li key={img.src} className={`shrink-0 snap-start ${total === 1 ? "w-full" : "w-[78%] min-[480px]:w-[60%]"}`}>
                    <Tile
                      image={img}
                      n={i + 1}
                      onOpen={() => setLightbox(i)}
                      className={`aspect-[4/4.4] w-full ${radii[i % radii.length]}`}
                      sizes="(min-width: 480px) 60vw, 78vw"
                    />
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex items-center justify-between gap-3">
                {total > 2 && !showAll ? (
                  <button type="button" onClick={openAll} className="btn btn-secondary !min-h-11 !px-4 !text-sm whitespace-nowrap">
                    <Images aria-hidden className="size-4" strokeWidth={2.6} />
                    {t.gallery.viewAllShort} ({total})
                  </button>
                ) : (
                  <span />
                )}
                {total > 1 ? (
                  <span className="mr-16 hidden items-center gap-1.5 text-sm font-semibold text-ink-soft min-[380px]:inline-flex">
                    <MoveHorizontal aria-hidden className="size-4" />
                    {t.gallery.swipeHint}
                  </span>
                ) : null}
              </div>
            </div>

            {/* ---------- Все фотографии (по страницам) ---------- */}
            {showAll ? (
              <div id="gallery-all" className="animate-fade-in mt-8">
                <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
                  {images.slice(0, visible).map((img, i) => (
                    <li key={img.src}>
                      <Tile
                        image={img}
                        n={i + 1}
                        onOpen={() => setLightbox(i)}
                        className={`aspect-[4/3] w-full ${radii[i % radii.length]}`}
                        sizes="(min-width: 1024px) 300px, (min-width: 640px) 33vw, 50vw"
                      />
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  {visible < total ? (
                    <button type="button" onClick={() => setVisible((v) => v + PAGE)} className="btn btn-primary">
                      <Plus aria-hidden className="size-4" strokeWidth={2.8} />
                      {t.gallery.showMore}
                    </button>
                  ) : null}
                  <button type="button" onClick={collapse} className="btn btn-secondary">
                    <ChevronsUp aria-hidden className="size-4" strokeWidth={2.6} />
                    {t.gallery.collapse}
                  </button>
                </div>
              </div>
            ) : null}
          </>
        )}

        {video ? (
          <Reveal className="mt-10 lg:mt-12">
            <VideoCard video={video} />
          </Reveal>
        ) : null}
      </div>

      <Lightbox images={images} index={lightbox} onChange={setLightbox} />
    </section>
  );
}
