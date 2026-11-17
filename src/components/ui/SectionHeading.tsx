import type { LucideIcon } from "lucide-react";
import { Sparkle } from "./DecorativeShapes";

type Props = {
  eyebrow: string;
  title: string;
  text?: string;
  icon?: LucideIcon;
  align?: "left" | "center";
  /** Цвет фона метки над заголовком */
  tone?: "sun" | "coral" | "mint" | "lilac" | "sky";
  id?: string;
};

const tones = {
  sun: "bg-sun/70",
  coral: "bg-coral-soft",
  mint: "bg-mint",
  lilac: "bg-lilac",
  sky: "bg-sky",
} as const;

export function SectionHeading({ eyebrow, title, text, icon: Icon, align = "left", tone = "sun", id }: Props) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold text-ink ${tones[tone]}`}
      >
        {Icon ? <Icon aria-hidden className="size-4" strokeWidth={2.4} /> : null}
        {eyebrow}
      </p>
      <h2
        id={id}
        className="relative mt-3 text-[clamp(1.75rem,1.25rem+2.2vw,2.6rem)] leading-[1.12] font-extrabold tracking-[-0.01em] text-ink"
      >
        {title}
        <Sparkle className="ml-2 inline-block size-5 -translate-y-3 align-middle animate-twinkle md:size-6" />
      </h2>
      {text ? (
        <p className="mt-3 text-base leading-relaxed text-ink-soft md:text-[1.0625rem]">{text}</p>
      ) : null}
    </div>
  );
}
