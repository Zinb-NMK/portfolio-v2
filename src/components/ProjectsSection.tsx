import { portfolioData } from "@/data/portfolio";
import {
  ProjectsShowcase,
  type ShowcaseProject,
} from "@/components/ProjectsShowcase";

export function ProjectsSection() {
  const { projects } = portfolioData;

  const allProjects: ShowcaseProject[] = [
    ...projects.featuredSap.items.map((project) => ({
      project,
      trackLabel: "SAP ABAP" as const,
    })),
    ...projects.moreSap.items.map((project) => ({
      project,
      trackLabel: "SAP ABAP" as const,
    })),
    ...projects.pythonAi.items.map((project) => ({
      project,
      trackLabel: "Python · AI" as const,
    })),
  ];

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[#26262B]/70"
    >
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2
              id="projects-heading"
              className="font-display text-3xl font-bold tracking-[-0.025em] text-[#F2F2EE] sm:text-4xl lg:text-[2.6rem]"
            >
              {projects.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#9A9DA3]">
              {projects.intro}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#9A9DA3]">
            <span className="rounded-full border border-[#8EF0C0]/25 bg-[#8EF0C0]/10 px-2.5 py-1 text-[#8EF0C0]">
              01–06 SAP ABAP
            </span>
            <span className="rounded-full border border-[#7DD3FC]/25 bg-[#7DD3FC]/10 px-2.5 py-1 text-[#7DD3FC]">
              07–08 Python & AI
            </span>
            <span className="hidden pl-1 lg:inline">
              Hover to preview · Click to jump to details
            </span>
            <span className="pl-1 lg:hidden">Tap any card for details</span>
          </div>
        </div>

        <ProjectsShowcase items={allProjects} />
      </div>
    </section>
  );
}
