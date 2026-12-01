"use client";

import { Cloud as CloudIcon, ExternalLink, FileText, FolderOpen, Link2, type LucideIcon } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { withBasePath } from "@/lib/base-path";
import { documents, documentsFolder, localize, site, type KindergartenDocument } from "@/lib/site-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Pencil, Sparkle, Star } from "@/components/ui/DecorativeShapes";

const typeStyle: Record<KindergartenDocument["type"], { icon: LucideIcon; tone: string }> = {
  pdf: { icon: FileText, tone: "bg-coral-soft text-coral-strong" },
  doc: { icon: FileText, tone: "bg-sky text-[#1d5f8a]" },
  link: { icon: Link2, tone: "bg-mint text-[#1f6b4b]" },
};

/** Небольшая «стопка» листов-иконок — декоративный символ папки с документами. */
function DocStack() {
  const sheets = [
    { cls: "bg-sky -rotate-12 -translate-x-3", icon: "text-[#1d5f8a]" },
    { cls: "bg-mint rotate-[10deg] translate-x-3", icon: "text-[#1f6b4b]" },
    { cls: "bg-coral-soft", icon: "text-coral-strong" },
  ];
  return (
    <span aria-hidden className="relative grid size-16 shrink-0 place-items-center sm:size-20">
      {sheets.map((s, i) => (
        <span
          key={i}
          className={`absolute grid h-12 w-10 place-items-center rounded-[10px_14px_10px_10px] border-2 border-ink sm:h-14 sm:w-11 ${s.cls}`}
        >
          <FileText className={`size-5 ${s.icon}`} strokeWidth={2.3} />
        </span>
      ))}
      <Sparkle className="absolute -top-1 -right-1 size-3.5 animate-twinkle" fill="#FFD65A" />
    </span>
  );
}

export function Documents() {
  const { t, locale } = useI18n();
  const hasFolder = Boolean(documentsFolder.url);

  return (
    <section id="documents" aria-labelledby="documents-title" className="relative isolate overflow-hidden py-10 sm:py-12 lg:py-14">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Pencil className="absolute top-14 right-[6%] hidden w-24 -rotate-[20deg] sm:block" />
        <Sparkle className="absolute bottom-10 left-[8%] size-5 animate-twinkle" fill="#FFD65A" />
        <Star className="absolute top-10 right-4 size-5 animate-twinkle sm:hidden" />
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

        {hasFolder ? (
          <Reveal className="relative mt-6 lg:mt-8 lg:max-w-4xl">
            {/* цветная подложка-«тень» */}
            <div aria-hidden className="absolute inset-0 translate-x-2 translate-y-2 rounded-[30px_30px_30px_12px] bg-sun sm:translate-x-3 sm:translate-y-3" />
            <div className="relative flex flex-col gap-4 rounded-[30px_30px_30px_12px] border-[3px] border-ink bg-white p-5 sm:grid sm:grid-cols-[auto_1fr] sm:items-center sm:gap-x-5 sm:p-6 lg:grid-cols-[auto_1fr_auto] lg:gap-x-7 lg:px-8">
              <div className="flex items-center gap-4 sm:contents">
                <DocStack />
                <h3 className="text-xl leading-tight font-extrabold sm:hidden">{t.documents.folderTitle}</h3>
              </div>

              <div className="min-w-0">
                <h3 className="hidden text-2xl leading-tight font-extrabold sm:block">{t.documents.folderTitle}</h3>
                <p className="text-[0.9375rem] leading-relaxed text-ink-soft sm:mt-1.5 sm:text-base">{t.documents.folderText}</p>
                <p className="mt-3 flex flex-wrap gap-2 text-xs font-bold text-ink-soft sm:text-sm">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sky px-3 py-1">
                    <CloudIcon aria-hidden className="size-3.5 text-[#1d5f8a] sm:size-4" strokeWidth={2.4} />
                    {documentsFolder.host}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-cream-deep px-3 py-1">
                    <ExternalLink aria-hidden className="size-3.5 sm:size-4" strokeWidth={2.4} />
                    {t.documents.folderHint}
                  </span>
                </p>
              </div>

              <a
                href={documentsFolder.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t.documents.openFolder} (${t.documents.newTab})`}
                className="btn btn-primary w-full sm:col-span-2 sm:w-fit sm:justify-self-start lg:col-span-1 lg:justify-self-end"
              >
                <FolderOpen aria-hidden className="size-5" strokeWidth={2.4} />
                {t.documents.openFolder}
                <ExternalLink aria-hidden className="size-4" strokeWidth={2.6} />
              </a>
            </div>
          </Reveal>
        ) : null}

        {documents.length > 0 ? (
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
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
                      href={withBasePath(doc.url)}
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
        ) : !hasFolder ? (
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
        ) : null}
      </div>
    </section>
  );
}
