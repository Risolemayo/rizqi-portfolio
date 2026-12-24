import { X } from "lucide-react";
import { useRef, useState } from "react";

import type { Project } from "@/data/projects";
import { A11Y_LABELS } from "@/data/site";
import { useLanguage } from "@/hooks/use-language";
import { useBodyScrollLock, useOverlay } from "@/hooks/use-overlay";
import { cn } from "@/lib/utils";

import { ImageFrame } from "./ImageFrame";
import { Lightbox, type LightboxImage } from "./Lightbox";

type Props = {
  project: Project;
  onClose: () => void;
};

type Tab = "final" | "process";

const labelClass = "text-[0.6875rem] uppercase tracking-[0.12em] text-ink-secondary";

export function CaseStudyModal({ project, onClose }: Props) {
  const { lang, t } = useLanguage();
  const [tab, setTab] = useState<Tab>("final");
  const [lightbox, setLightbox] = useState<{ images: LightboxImage[]; index: number } | null>(
    null,
  );
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useOverlay(panelRef, { active: lightbox === null, onClose });
  useBodyScrollLock();

  const finalImages: LightboxImage[] = project.finalImages.map((image) => ({
    src: image.src,
    caption: image.caption[lang],
  }));
  const steps = project.processSteps.map((step, position) => ({
    number: String(position + 1).padStart(2, "0"),
    title: step.title[lang],
    description: step.description[lang],
    image: step.image ? { src: step.image, caption: step.caption?.[lang] ?? "" } : null,
  }));
  const processImages: LightboxImage[] = steps.flatMap((step) => (step.image ? [step.image] : []));

  const tabs: { id: Tab; label: string }[] = [
    { id: "final", label: t.modal.tabFinal },
    { id: "process", label: t.modal.tabProcess },
  ];
  const meta = [
    { label: t.modal.clientLabel, value: project.client },
    { label: t.modal.roleLabel, value: project.roleTitle[lang] },
    { label: t.modal.scopeLabel, value: project.roleMeta[lang] },
  ];

  function selectTab(next: Tab) {
    setTab(next);
    scrollRef.current?.scrollTo({ top: 0 });
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        aria-hidden="true"
        data-testid="modal-backdrop"
        onClick={onClose}
        className="absolute inset-0 bg-ink/40 duration-200 animate-in fade-in motion-reduce:animate-none"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        tabIndex={-1}
        className="relative flex h-full w-full max-w-4xl flex-col border-l border-hairline bg-background outline-hidden duration-300 animate-in slide-in-from-right motion-reduce:animate-none"
      >
        <header className="shrink-0 border-b border-hairline">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 px-5 pt-5 md:px-8 md:pt-6">
            <div className="min-w-0">
              <p className="text-xs font-medium tabular-nums text-ink-secondary">
                {project.index} <span aria-hidden="true">/</span> {project.category[lang]}{" "}
                <span aria-hidden="true">·</span> {project.year}
              </p>
              <h2
                id="case-study-title"
                className="mt-2 font-serif text-3xl leading-[1.05] text-ink text-balance md:text-4xl"
              >
                {project.title}
              </h2>
            </div>
            <button
              type="button"
              data-autofocus=""
              onClick={onClose}
              aria-label={t.modal.close}
              className="flex size-10 shrink-0 items-center justify-center rounded-xs border border-hairline text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>

          <dl className="mt-4 border-t border-hairline px-5 text-sm sm:grid sm:grid-cols-3 md:px-8">
            {meta.map((item, position) => (
              <div
                key={item.label}
                className={cn(
                  "grid min-w-0 grid-cols-[4.5rem_minmax(0,1fr)] items-baseline gap-3 py-1.5 sm:block sm:py-3",
                  position > 0 && "sm:border-l sm:border-hairline sm:pl-4",
                )}
              >
                <dt className={labelClass}>{item.label}</dt>
                <dd className="text-ink sm:mt-1">{item.value}</dd>
              </div>
            ))}
          </dl>

          <div
            role="tablist"
            aria-label={project.title}
            className="grid grid-cols-2 border-t border-hairline"
          >
            {tabs.map((item, position) => {
              const selected = item.id === tab;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`case-study-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls="case-study-panel"
                  onClick={() => selectTab(item.id)}
                  className={cn(
                    "relative px-5 py-3 text-left text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink md:px-8",
                    position > 0 && "border-l border-hairline",
                    selected
                      ? "bg-surface text-accent-text"
                      : "text-ink-secondary hover:text-ink",
                  )}
                >
                  <span className="mr-2 tabular-nums">{String(position + 1).padStart(2, "0")}</span>
                  {item.label}
                  {selected ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-accent-text"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </header>

        <div
          ref={scrollRef}
          role="tabpanel"
          id="case-study-panel"
          aria-labelledby={`case-study-tab-${tab}`}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-8 md:px-8 md:py-10"
        >
          {tab === "final" ? (
            <div className="space-y-10">
              <section className="grid gap-y-3 md:grid-cols-12 md:gap-x-8">
                <h3 className={cn(labelClass, "md:col-span-3 md:pt-1.5")}>
                  {t.modal.summaryHeading}
                </h3>
                <p className="text-lg leading-relaxed text-ink md:col-span-9">
                  {project.summary[lang]}
                </p>
              </section>

              <section className="grid rounded-xs border border-hairline bg-surface sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
                <div className="p-5">
                  <h3 className={labelClass}>{t.modal.deliverablesHeading}</h3>
                  <p className="mt-2 leading-relaxed text-ink">
                    {project.finalDeliverables[lang]}
                  </p>
                </div>
                <div className="border-t border-hairline p-5 sm:border-l sm:border-t-0">
                  <h3 className={cn(labelClass, "flex items-center gap-2")}>
                    <span aria-hidden="true" className="size-2 rounded-full bg-accent-fill" />
                    {t.works.outcomeLabel}
                  </h3>
                  <p className="mt-2 leading-relaxed text-ink">{project.cardOutcome[lang]}</p>
                </div>
              </section>

              {finalImages.length > 0 ? (
                <section>
                  <p className="border-b border-hairline pb-3 text-xs text-ink-secondary">
                    {t.modal.zoomHint}
                  </p>
                  <ul
                    className={cn(
                      "mt-5 grid gap-x-5 gap-y-8",
                      finalImages.length > 1 && "sm:grid-cols-2",
                    )}
                  >
                    {finalImages.map((image, position) => (
                      <li key={image.src}>
                        <ZoomFigure
                          image={image}
                          hint={t.modal.zoomHint}
                          onOpen={() => setLightbox({ images: finalImages, index: position })}
                        />
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
            </div>
          ) : (
            <div className="space-y-10">
              <section className="grid gap-y-3 md:grid-cols-12 md:gap-x-8">
                <h3 className={cn(labelClass, "md:col-span-3 md:pt-1.5")}>{t.modal.roleLabel}</h3>
                <p className="text-lg leading-relaxed text-ink md:col-span-9">
                  {project.roleDescription[lang]}
                </p>
              </section>

              <section>
                <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-3">
                  <h3 className={labelClass}>{t.modal.processHeading}</h3>
                  {processImages.length > 0 ? (
                    <p className="text-xs text-ink-secondary">{t.modal.zoomHint}</p>
                  ) : null}
                </div>
                <ol>
                  {steps.map((step) => (
                    <li
                      key={step.number}
                      className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 border-b border-hairline py-6 md:grid-cols-12 md:gap-x-8"
                    >
                      <span className="font-serif text-4xl leading-none text-ink-secondary tabular-nums md:col-span-3">
                        {step.number}
                      </span>
                      <div className="min-w-0 md:col-span-9">
                        <h4 className="font-serif text-2xl leading-tight text-ink">
                          {step.title}
                        </h4>
                        <p className="mt-2 leading-relaxed text-ink-secondary">
                          {step.description}
                        </p>
                        {step.image ? (
                          <div className="mt-5">
                            <ZoomFigure
                              image={step.image}
                              hint={t.modal.zoomHint}
                              onOpen={() =>
                                setLightbox({
                                  images: processImages,
                                  index: processImages.findIndex(
                                    (item) => item.src === step.image?.src,
                                  ),
                                })
                              }
                            />
                          </div>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            </div>
          )}
        </div>
      </div>

      {lightbox ? (
        <Lightbox
          title={project.title}
          images={lightbox.images}
          index={lightbox.index}
          onIndexChange={(index) => setLightbox({ images: lightbox.images, index })}
          onClose={() => setLightbox(null)}
          labels={{
            close: t.modal.close,
            zoomHint: t.modal.zoomHint,
            previous: A11Y_LABELS[lang].previousImage,
            next: A11Y_LABELS[lang].nextImage,
          }}
        />
      ) : null}
    </div>
  );
}

function ZoomFigure({
  image,
  hint,
  onOpen,
}: {
  image: LightboxImage;
  hint: string;
  onOpen: () => void;
}) {
  return (
    <figure>
      <button
        type="button"
        onClick={onOpen}
        aria-label={image.caption ? `${image.caption} — ${hint}` : hint}
        className="block w-full cursor-zoom-in overflow-hidden rounded-xs border border-hairline transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        <ImageFrame src={image.src} alt="" />
      </button>
      {image.caption ? (
        <figcaption className="mt-2 text-xs text-ink-secondary">{image.caption}</figcaption>
      ) : null}
    </figure>
  );
}
