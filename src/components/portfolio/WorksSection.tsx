import type { Project } from "@/data/projects";
import { site } from "@/data/site";

import { ProjectCard } from "./ProjectCard";

type Props = {
  projects: readonly Project[];
};

export function WorksSection({ projects }: Props) {
  const count = String(projects.length).padStart(2, "0");

  return (
    <section id="work" aria-labelledby="work-title" className="border-b border-hairline">
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <div className="flex items-baseline justify-between gap-4 border-b border-hairline pb-5">
          <h2 id="work-title" className="font-serif text-4xl leading-none text-ink md:text-5xl">
            {site.works.title}
          </h2>
          <p className="text-sm tabular-nums text-ink-secondary">({count})</p>
        </div>

        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {projects.map((project, index) => (
            <li key={project.id}>
              <ProjectCard
                project={project}
                index={index}
                caseStudyLabel={site.works.caseStudyLabel}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
