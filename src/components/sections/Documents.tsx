"use client";

import { ExternalLink, FileText, FolderOpen, Link2, type LucideIcon } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { documents, localize, site, type KindergartenDocument } from "@/lib/site-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Pencil, Sparkle } from "@/components/ui/DecorativeShapes";

const typeStyle: Record<KindergartenDocument["type"], { icon: LucideIcon; tone: string }> = {
  pdf: { icon: FileText, tone: "bg-coral-soft text-coral-strong" },
  doc: { icon: FileText, tone: "bg-sky text-[#1d5f8a]" },
  link: { icon: Link2, tone: "bg-mint text-[#1f6b4b]" },
};

export function Documents() {
  const { t, locale } = useI18n();

  return (
    <section id="documents" aria-labelledby="documents-title" className="relative isolate overflow-hidden py-11 sm:py-14 lg:py-16">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Pencil className="absolute top-14 right-[6%] hidden w-24 -rotate-[20deg] sm:block" />
        <Sparkle className="absolute bottom-10 left-[8%] size-5 animate-twinkle" fill="#FFD65A" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="documents-title"
            eyebrow={t.documents.eyebrow}
            title={t.documents.title}
            text={t.documents.text}
            icon={FolderOpen}
            tone="sun"
          />
        </Reveal>

        {documents.length === 0 ? (
          <Reveal className="mt-7 flex flex-col items-start gap-4 rounded-[28px] border-[2.5px] border-dashed border-ink/25 bg-white/70 p-5 sm:flex-row sm:items-center sm:p-6 lg:max-w-3xl">
            <span aria-hidden className="relative grid size-14 shrink-0 place-items-center rounded-2xl bg-sun/60">
              <FolderOpen className="size-7" strokeWidth={2.2} />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-lg font-extrabold sm:text-xl">{t.documents.emptyTitle}</h3>
              <p className="mt-1 text-[0.9375rem] text-ink-soft">{t.documents.emptyText}</p>
            </div>
            <a href={site.mainPhone.href} className="btn btn-secondary !min-h-11 shrink-0 !text-[0.9375rem]">
              {site.mainPhone.display}
            </a>
          </Reveal>
        ) : (
          <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            {documents.map((doc, i) => {
              const { icon: Icon, tone } = typeStyle[doc.type];
              const title = localize(doc.title, locale);
              const external = /^https?:\/\//.test(doc.url);
              return (
                <Reveal as="li" key={`${doc.url}-${i}`} delay={i * 60}>
                  <article className="flex h-full items-center gap-4 rounded-[24px] border-2 border-ink/10 bg-white p-4 transition-[border-color,translate] hover:-translate-y-0.5 hover:border-ink/30">
                    <span className={`grid size-12 shrink-0 place-items-center rounded-2xl ${tone}`}>
                      <Icon aria-hidden className="size-6" strokeWidth={2.2} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display leading-snug font-extrabold break-words">{title}</h3>
                      <p className="text-sm text-ink-soft">{t.documents.types[doc.type]}</p>
                    </div>
                    <a
                      href={doc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary !min-h-11 shrink-0 !px-3.5 !text-sm"
                      aria-label={`${t.documents.open}: ${title} (${t.documents.newTab})`}
                    >
                      {t.documents.open}
                      {external ? <ExternalLink aria-hidden className="size-4" /> : null}
                    </a>
                  </article>
                </Reveal>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
