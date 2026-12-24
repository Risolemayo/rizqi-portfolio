import { ArrowUpRight } from "lucide-react";

import type { Project } from "@/data/projects";
import { useLanguage } from "@/hooks/use-language";

import { ImageFrame } from "./ImageFrame";

type Props = {
  project: Project;
  onOpen: (project: Project) => void;
};

export function ProjectCard({ project, onOpen }: Props) {
  const { lang, t } = useLanguage();

  return (
    <article className="group relative flex h-full flex-col rounded-xs border border-hairline bg-background transition-colors duration-200 hover:border-ink">
      <div className="aspect-[4/3] overflow-hidden border-b border-hairline bg-surface transition-colors duration-200 group-hover:border-ink">
        <ImageFrame src={project.coverImage} alt="" fit="cover" />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 text-xs text-ink-secondary">
          <span className="font-medium tabular-nums text-ink">{project.index}</span>
          <span className="truncate uppercase tracking-[0.12em]">{project.category[lang]}</span>
          <span className="tabular-nums">{project.year}</span>
        </div>

        <h3 className="mt-5 font-serif text-3xl leading-[1.08] text-ink text-balance">
          {/* The button's ::after covers the whole card, so the card is one click target. */}
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="text-left outline-hidden after:absolute after:inset-0 after:rounded-xs focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ink"
          >
            {project.title}
          </button>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
          {project.cardSummary[lang]}
        </p>

        <dl className="mt-6 grid grid-cols-2 rounded-xs border border-hairline text-sm">
          <div className="min-w-0 p-3">
            <dt className="text-[0.6875rem] uppercase tracking-[0.12em] text-ink-secondary">
              {t.works.roleLabel}
            </dt>
            <dd className="mt-1 text-ink">{project.cardRole[lang]}</dd>
          </div>
          <div className="min-w-0 border-l border-hairline p-3">
            <dt className="text-[0.6875rem] uppercase tracking-[0.12em] text-ink-secondary">
              {t.works.outcomeLabel}
            </dt>
            <dd className="mt-1 text-ink">{project.cardOutcome[lang]}</dd>
          </div>
        </dl>

        <p
          aria-hidden="true"
          className="mt-auto flex items-center justify-between pt-5 text-sm font-medium text-ink-secondary transition-colors duration-200 group-hover:text-accent-text"
        >
          {t.works.viewCaseStudy}
          <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </p>
      </div>
    </article>
  );
}
