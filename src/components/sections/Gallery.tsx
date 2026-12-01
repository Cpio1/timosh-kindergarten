"use client";

import Image from "next/image";
import { useState } from "react";
import { Camera, ChevronsUp, Expand, Images, Plus } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { format } from "@/lib/translations";
import { photoCaption, photoFocus, site } from "@/lib/site-data";
import type { MediaImage, MediaVideo } from "@/lib/media";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Lightbox } from "@/components/ui/Lightbox";
import { VideoCard } from "@/components/ui/VideoCard";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { Cloud, Flower, Heart, Rainbow, Sparkle, Sun } from "@/components/ui/DecorativeShapes";

type Props = { images: MediaImage[]; video: MediaVideo | null };

/** Сколько фото показывать сразу; остальные — по кнопке «Все фото». */
const PREVIEW = 8;
const PAGE = 12;

const radii = [
  "rounded-[32px_32px_32px_12px]",
  "rounded-[12px_28px_28px_28px]",
  "rounded-[28px_12px_28px_28px]",
  "rounded-[28px_28px_12px_28px]",
  "rounded-[28px_28px_28px_12px]",
];

/**
 * Бенто-сетка для 8 фото.
 * Телефон (2 колонки):  [0 0] [1 2] [1 3] [4 5] [6 7]
 * Планшет/десктоп (4):  [0 0 1 2] [0 0 1 3] [4 5 6 7] — фиксированная высота рядов, всё в один экран.
 */
const bentoTiles = [
  "col-span-2 aspect-[16/10] sm:aspect-auto sm:row-span-2",
  "row-span-2",
  "aspect-[4/3] sm:aspect-auto",
  "aspect-[4/3] sm:aspect-auto",
  "aspect-[4/3] sm:aspect-auto",
  "aspect-[4/3] sm:aspect-auto",
  "aspect-[4/3] sm:aspect-auto",
  "aspect-[4/3] sm:aspect-auto",
];
const bentoSizes = [
  "(min-width: 1280px) 600px, (min-width: 640px) 50vw, 92vw",
  "(min-width: 1280px) 300px, (min-width: 640px) 25vw, 46vw",
];

/** Вертикальное фото ставим во «высокую» ячейку, чтобы не обрезать его лишний раз. */
function arrange(images: MediaImage[]): MediaImage[] {
  const preview = images.slice(0, PREVIEW);
  if (preview.length < PREVIEW) return images;
  const isPortrait = (img: MediaImage) => img.height > img.width;
  if (isPortrait(preview[1])) return images;
  const p = preview.findIndex(isPortrait);
  if (p === -1) return images;
  const result = [...images];
  [result[1], result[p]] = [result[p], result[1]];
  return result;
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
  const { t, locale } = useI18n();
  const caption = photoCaption(image.name, locale);
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={caption ? `${format(t.gallery.openPhoto, { n })}: ${caption}` : format(t.gallery.openPhoto, { n })}
      className={`group relative block size-full overflow-hidden border-[2.5px] border-ink bg-sky transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_6px_0_#29334A] ${className}`}
    >
      <Image
        src={image.src}
        alt={caption ?? format(t.gallery.photoAlt, { n })}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        style={{ objectPosition: photoFocus(image.name) }}
      />
      {overlay ?? (
        <>
          {caption ? (
            <span
              aria-hidden
              className="absolute inset-x-0 bottom-0 hidden translate-y-1 bg-gradient-to-t from-ink/70 to-transparent px-3 pt-8 pb-2.5 text-left text-sm font-bold text-white opacity-0 transition-[opacity,translate] duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:block"
            >
              {caption}
            </span>
          ) : null}
          <span
            aria-hidden
            className="absolute top-2.5 right-2.5 grid size-8 scale-90 place-items-center rounded-full bg-white/90 text-ink opacity-0 shadow transition-[opacity,scale] duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <Expand className="size-4" strokeWidth={2.6} />
          </span>
        </>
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

export function Gallery({ images: source, video }: Props) {
  const { t } = useI18n();
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [visible, setVisible] = useState(PAGE);

  const images = arrange(source);
  const total = images.length;
  const preview = images.slice(0, PREVIEW);
  const rest = images.slice(PREVIEW);
  const bento = preview.length === PREVIEW;
  const hiddenCount = rest.length;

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
    <section id="gallery" aria-labelledby="gallery-title" className="relative isolate overflow-hidden bg-sky/45 py-11 sm:py-14 lg:py-14">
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
          {hiddenCount > 0 && !showAll ? (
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
            <ul
              className={`mt-6 grid gap-2.5 sm:gap-3 lg:mt-8 lg:gap-4 ${
                bento
                  ? "grid-cols-2 sm:grid-cols-4 sm:auto-rows-[clamp(108px,13vw,166px)]"
                  : total === 1
                    ? "grid-cols-1"
                    : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
              }`}
            >
              {preview.map((img, i) => {
                const isLast = i === preview.length - 1 && hiddenCount > 0 && !showAll;
                return (
                  <Reveal
                    as="li"
                    key={img.src}
                    delay={i * 70}
                    className={`min-w-0 ${bento ? bentoTiles[i] : total === 1 ? "aspect-[16/10]" : "aspect-[4/3]"}`}
                  >
                    <Tile
                      image={img}
                      n={i + 1}
                      onOpen={() => (isLast ? openAll() : setLightbox(i))}
                      className={radii[i % radii.length]}
                      sizes={bento ? (bentoSizes[i] ?? "(min-width: 1280px) 300px, (min-width: 640px) 25vw, 46vw") : "(min-width: 1024px) 300px, 50vw"}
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
                  </Reveal>
                );
              })}
            </ul>

            {hiddenCount > 0 && !showAll ? (
              <div className="mt-4 flex justify-center md:hidden">
                <button type="button" onClick={openAll} className="btn btn-secondary !min-h-11 !px-4 !text-sm">
                  <Images aria-hidden className="size-4" strokeWidth={2.6} />
                  {t.gallery.viewAllShort} ({total})
                </button>
              </div>
            ) : null}

            {/* ---------- Остальные фотографии (по страницам) ---------- */}
            {showAll && hiddenCount > 0 ? (
              <div id="gallery-all" className="animate-fade-in mt-3 sm:mt-4">
                <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 lg:gap-4">
                  {rest.slice(0, visible).map((img, i) => (
                    <Reveal as="li" key={img.src} delay={(i % 4) * 60} className="aspect-[4/3] min-w-0">
                      <Tile
                        image={img}
                        n={PREVIEW + i + 1}
                        onOpen={() => setLightbox(PREVIEW + i)}
                        className={radii[i % radii.length]}
                        sizes="(min-width: 1024px) 300px, (min-width: 640px) 33vw, 50vw"
                      />
                    </Reveal>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  {visible < rest.length ? (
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
