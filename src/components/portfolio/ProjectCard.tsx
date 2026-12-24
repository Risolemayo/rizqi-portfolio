import { ArrowUpRight } from "lucide-react";

import type { Project } from "@/data/projects";

type Props = {
  project: Project;
  /** Zero-based position in the list. */
  index: number;
  caseStudyLabel: string;
};

export function ProjectCard({ project, index, caseStudyLabel }: Props) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="group flex h-full flex-col rounded-xs border border-hairline bg-background transition-colors duration-200 hover:border-ink">
      <div className="relative aspect-[4/3] overflow-hidden border-b border-hairline bg-surface transition-colors duration-200 group-hover:border-ink">
        {project.cover ? (
          <img
            src={project.cover.src}
            alt={project.cover.alt}
            loading="lazy"
            decoding="async"
            className="size-full object-cover"
          />
        ) : (
          <div aria-hidden="true" className="flex size-full items-end justify-between p-4">
            <span className="font-serif text-6xl leading-none text-hairline">{number}</span>
            <span className="text-[0.6875rem] uppercase tracking-[0.14em] text-ink-secondary">
              Cover pending
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 text-xs text-ink-secondary">
          <span className="font-medium tabular-nums text-ink">{number}</span>
          <span className="truncate uppercase tracking-[0.12em]">{project.category}</span>
          <span className="tabular-nums">{project.year}</span>
        </div>

        <h3 className="mt-5 font-serif text-3xl leading-[1.08] text-ink text-balance">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{project.summary}</p>

        <dl className="mt-6 grid grid-cols-2 rounded-xs border border-hairline text-sm">
          <div className="min-w-0 p-3">
            <dt className="text-[0.6875rem] uppercase tracking-[0.12em] text-ink-secondary">
              Role
            </dt>
            <dd className="mt-1 text-ink">{project.role}</dd>
          </div>
          <div className="min-w-0 border-l border-hairline p-3">
            <dt className="text-[0.6875rem] uppercase tracking-[0.12em] text-ink-secondary">
              Outcome
            </dt>
            <dd className="mt-1 text-ink">{project.outcome}</dd>
          </div>
        </dl>

        <p className="mt-auto flex items-center justify-between pt-5 text-sm font-medium text-ink-secondary transition-colors duration-200 group-hover:text-accent-text">
          {caseStudyLabel}
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </p>
      </div>
    </article>
  );
}
