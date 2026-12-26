import type { ProjectItem } from "@vaibhav-portfolio/shared";
import {
  CampusCareDiagramSvg,
  CarRentalDiagramSvg,
  InteractUpDiagramSvg,
  RentoDiagramSvg,
  WyzerDiagramSvg,
} from "./EditorialIllustrations";

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

function ProjectVisual({ project }: { project: ProjectItem }) {
  if (project.visualType === "screenshot" && project.screenshotPath) {
    return (
      <div
        className="aspect-[16/10] w-full overflow-hidden rounded-lg border"
        style={{ borderColor: "var(--rule)", backgroundColor: "var(--bg-elevated)" }}
      >
        <img
          src={project.screenshotPath}
          alt={project.screenshotAlt ?? `${project.title} interface preview`}
          width={1200}
          height={750}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div
      className="aspect-[16/10] w-full overflow-hidden rounded-lg border"
      style={{ borderColor: "var(--rule)", backgroundColor: "var(--bg-elevated)" }}
    >
      {project.visualType === "interactup-svg" && <InteractUpDiagramSvg />}
      {project.visualType === "wyzer-svg" && <WyzerDiagramSvg />}
      {project.visualType === "car-rental-svg" && <CarRentalDiagramSvg />}
      {project.visualType === "campuscare-svg" && <CampusCareDiagramSvg />}
      {project.visualType === "rento-svg" && <RentoDiagramSvg />}
    </div>
  );
}

function ProjectActionLinks({ project }: { project: ProjectItem }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={project.repositoryUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${project.title} source code on GitHub`}
        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-4 py-2 text-sm font-medium ui-transition"
        style={{
          borderColor: "var(--rule)",
          backgroundColor: "var(--surface)",
          color: "var(--ink)",
        }}
      >
        <span>Code</span>
        <span aria-hidden="true" className="text-xs">↗</span>
      </a>

      {project.demoUrl && (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title} live demo`}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold ui-transition"
          style={{
            backgroundColor: "var(--accent)",
            color: "var(--accent-ink)",
          }}
        >
          <span>Live demo</span>
          <span aria-hidden="true" className="text-xs">↗</span>
        </a>
      )}
    </div>
  );
}

function ProjectCaseStudy({ project }: { project: ProjectItem }) {
  const remainingTech = project.technologies.filter(
    (tech) => !project.visibleTechnologies.includes(tech)
  );

  return (
    <details
      className="mt-4 rounded-lg border p-3.5"
      style={{
        borderColor: "var(--rule)",
        backgroundColor: "var(--bg-elevated)",
      }}
    >
      <summary
        className="flex flex-wrap min-h-[44px] cursor-pointer items-center justify-between gap-2 text-sm font-medium select-none"
        style={{ color: "var(--ink)" }}
      >
        <span>Technical breakdown &amp; scope</span>
        <span className="font-mono-label text-xs" style={{ color: "var(--accent)" }}>
          Read details
        </span>
      </summary>

      <div
        className="mt-3 space-y-3 border-t pt-3 text-sm"
        style={{ borderColor: "var(--rule)", color: "var(--ink-muted)" }}
      >
        <p>
          <strong style={{ color: "var(--ink)" }}>Architecture:</strong>{" "}
          {project.caseStudy.architecture}
        </p>

        <ul className="list-disc pl-5 space-y-1.5">
          {project.caseStudy.verifiedHighlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        {remainingTech.length > 0 && (
          <p>
            <strong style={{ color: "var(--ink)" }}>Additional stack:</strong>{" "}
            <span className="font-mono-label text-xs">{remainingTech.join(" · ")}</span>
          </p>
        )}

        <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
          <strong style={{ color: "var(--ink)" }}>Scope note:</strong>{" "}
          {project.caseStudy.scopeNote}
        </p>

        {project.relatedProjectSlug && (
          <p className="text-xs">
            Related domain work:{" "}
            <a
              href={`#project-${project.relatedProjectSlug}`}
              className="underline underline-offset-4 font-medium"
              style={{ color: "var(--accent)" }}
            >
              {project.relatedProjectSlug === "rento"
                ? "Compare with BCA capstone Rento"
                : "Compare with MCA Semester 1 Car Rental System"}
            </a>
          </p>
        )}
      </div>
    </details>
  );
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const featured = projects.find((p) => p.featured) ?? projects[0];
  const pairProjects = projects.filter((p) => !p.featured).slice(0, 2);
  const compactProjects = projects.filter((p) => !p.featured).slice(2);

  return (
    <section
      id="work"
      className="section-anchor border-t py-12 md:py-20 lg:py-24"
      style={{ borderColor: "var(--rule)" }}
    >
      <div className="editorial-container">
        <div className="mb-8 md:mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p
              className="font-mono-label text-xs uppercase tracking-wider mb-2"
              style={{ color: "var(--accent)" }}
            >
              02 / Selected work
            </p>
            <h2 className="section-h2" style={{ color: "var(--ink)" }}>
              Full-stack systems, ML pipelines &amp; data tools
            </h2>
          </div>
          <p className="max-w-[42ch] text-sm md:text-base" style={{ color: "var(--ink-muted)" }}>
            All six projects remain visible without filters. Every claim is verified against the linked repository.
          </p>
        </div>

        {/* Featured full-width project */}
        {featured && (
          <article
            id={`project-${featured.slug}`}
            className="section-anchor rounded-xl border p-5 md:p-7 mb-8 md:mb-10"
            style={{
              borderColor: "var(--rule)",
              backgroundColor: "var(--surface)",
            }}
          >
            {/* Mobile-first heading & one-line purpose BEFORE image */}
            <div className="lg:hidden mb-4">
              <p
                className="font-mono-label text-xs uppercase tracking-wider mb-1"
                style={{ color: "var(--accent)" }}
              >
                Featured · {featured.stage}
              </p>
              <h3 className="text-2xl font-semibold tracking-tight mb-2" style={{ color: "var(--ink)" }}>
                {featured.title}
              </h3>
              <p className="text-sm" style={{ color: "var(--ink-muted)" }}>
                {featured.shortDescription}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8 lg:items-start">
              <div className="lg:col-span-7">
                <ProjectVisual project={featured} />
                <p
                  className="mt-2 font-mono-label text-xs"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Captured UI from repository showcase · Independent MCA project (no official BMC affiliation)
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="hidden lg:block">
                  <p
                    className="font-mono-label text-xs uppercase tracking-wider mb-1.5"
                    style={{ color: "var(--accent)" }}
                  >
                    Featured · {featured.stage}
                  </p>
                  <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-3" style={{ color: "var(--ink)" }}>
                    {featured.title}
                  </h3>
                  <p className="text-sm md:text-base mb-4" style={{ color: "var(--ink-muted)" }}>
                    {featured.shortDescription}
                  </p>
                </div>

                <div className="space-y-2.5 text-sm md:text-base mb-5" style={{ color: "var(--ink-muted)" }}>
                  <p>
                    <strong style={{ color: "var(--ink)" }}>Problem:</strong>{" "}
                    {featured.problemStatement}
                  </p>
                  <p>
                    <strong style={{ color: "var(--ink)" }}>Technical decision:</strong>{" "}
                    {featured.technicalDecision}
                  </p>
                </div>

                <ul className="mb-5 flex flex-wrap gap-2" aria-label="Core technologies">
                  {featured.visibleTechnologies.slice(0, 4).map((tech) => (
                    <li
                      key={tech}
                      className="font-mono-label rounded-md border px-2.5 py-1 text-xs"
                      style={{
                        borderColor: "var(--rule)",
                        backgroundColor: "var(--bg-elevated)",
                        color: "var(--ink)",
                      }}
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <ProjectActionLinks project={featured} />
                <ProjectCaseStudy project={featured} />
              </div>
            </div>
          </article>
        )}

        {/* Side-by-side 2-column grid for InteractUP and Wyzer */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 mb-8 md:mb-10">
          {pairProjects.map((project) => (
            <article
              key={project.slug}
              id={`project-${project.slug}`}
              className="section-anchor flex flex-col justify-between rounded-xl border p-5 md:p-6"
              style={{
                borderColor: "var(--rule)",
                backgroundColor: "var(--surface)",
              }}
            >
              <div>
                <div className="mb-4">
                  <p
                    className="font-mono-label text-xs uppercase tracking-wider mb-1"
                    style={{ color: "var(--accent)" }}
                  >
                    {project.stage}
                  </p>
                  <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-2" style={{ color: "var(--ink)" }}>
                    {project.title}
                  </h3>
                  <p className="text-sm" style={{ color: "var(--ink-muted)" }}>
                    {project.shortDescription}
                  </p>
                </div>

                <div className="mb-4">
                  <ProjectVisual project={project} />
                </div>

                <div className="space-y-2 text-sm mb-4" style={{ color: "var(--ink-muted)" }}>
                  <p>
                    <strong style={{ color: "var(--ink)" }}>Problem:</strong>{" "}
                    {project.problemStatement}
                  </p>
                  <p>
                    <strong style={{ color: "var(--ink)" }}>Decision:</strong>{" "}
                    {project.technicalDecision}
                  </p>
                </div>

                {project.demoNote && (
                  <p className="mb-4 font-mono-label text-xs" style={{ color: "var(--ink-muted)" }}>
                    {project.demoNote}
                  </p>
                )}
              </div>

              <div>
                <ul className="mb-4 flex flex-wrap gap-2" aria-label="Core technologies">
                  {project.visibleTechnologies.slice(0, 4).map((tech) => (
                    <li
                      key={tech}
                      className="font-mono-label rounded-md border px-2.5 py-1 text-xs"
                      style={{
                        borderColor: "var(--rule)",
                        backgroundColor: "var(--bg-elevated)",
                        color: "var(--ink)",
                      }}
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <ProjectActionLinks project={project} />
                <ProjectCaseStudy project={project} />
              </div>
            </article>
          ))}
        </div>

        {/* Three compact rows for Car Rental System, CampusCare, and Rento */}
        <div className="border-t" style={{ borderColor: "var(--rule)" }}>
          {compactProjects.map((project, index) => (
            <article
              key={project.slug}
              id={`project-${project.slug}`}
              className="section-anchor border-b py-6 md:py-8"
              style={{ borderColor: "var(--rule)" }}
            >
              <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-start">
                <div className="md:col-span-4">
                  <p
                    className="font-mono-label text-xs uppercase tracking-wider mb-1"
                    style={{ color: "var(--accent)" }}
                  >
                    0{index + 4} · {project.stage}
                  </p>
                  <h3 className="text-xl font-semibold tracking-tight mb-3" style={{ color: "var(--ink)" }}>
                    {project.title}
                  </h3>
                  <div className="max-w-[340px]">
                    {project.visualType === "car-rental-svg" && <CarRentalDiagramSvg />}
                    {project.visualType === "campuscare-svg" && <CampusCareDiagramSvg />}
                    {project.visualType === "rento-svg" && <RentoDiagramSvg />}
                  </div>
                </div>

                <div className="md:col-span-8">
                  <p className="text-sm md:text-base mb-2.5" style={{ color: "var(--ink)" }}>
                    {project.shortDescription}
                  </p>
                  <p className="text-sm mb-2" style={{ color: "var(--ink-muted)" }}>
                    <strong style={{ color: "var(--ink)" }}>Problem:</strong>{" "}
                    {project.problemStatement}
                  </p>
                  <p className="text-sm mb-4" style={{ color: "var(--ink-muted)" }}>
                    <strong style={{ color: "var(--ink)" }}>Technical decision:</strong>{" "}
                    {project.technicalDecision}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <ul className="flex flex-wrap gap-2" aria-label="Core technologies">
                      {project.visibleTechnologies.slice(0, 4).map((tech) => (
                        <li
                          key={tech}
                          className="font-mono-label rounded-md border px-2.5 py-1 text-xs"
                          style={{
                            borderColor: "var(--rule)",
                            backgroundColor: "var(--bg-elevated)",
                            color: "var(--ink)",
                          }}
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <ProjectActionLinks project={project} />
                  </div>

                  <ProjectCaseStudy project={project} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
