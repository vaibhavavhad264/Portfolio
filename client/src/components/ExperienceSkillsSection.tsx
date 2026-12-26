import {
  PORTFOLIO_CREDENTIALS,
  PORTFOLIO_EDUCATION,
  PORTFOLIO_EXPERIENCE,
  PORTFOLIO_KABADDI,
  PORTFOLIO_SKILL_GROUPS,
} from "@vaibhav-portfolio/shared";
import { KabaddiCourtSvg } from "./EditorialIllustrations";

export function ExperienceSkillsSection() {
  return (
    <>
      {/* 03 / Experience */}
      <section
        id="experience"
        className="section-anchor border-t py-12 md:py-20 lg:py-24"
        style={{ borderColor: "var(--rule)" }}
      >
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p
                className="font-mono-label text-xs uppercase tracking-wider mb-2"
                style={{ color: "var(--accent)" }}
              >
                03 / Experience
              </p>
              <h2 className="section-h2" style={{ color: "var(--ink)" }}>
                Internship
              </h2>
            </div>

            <div className="lg:col-span-8">
              <ol className="border-t" style={{ borderColor: "var(--rule)" }}>
                {PORTFOLIO_EXPERIENCE.map((item) => (
                  <li
                    key={item.id}
                    className="border-b py-6 grid grid-cols-1 gap-2 sm:grid-cols-12 sm:gap-6"
                    style={{ borderColor: "var(--rule)" }}
                  >
                    <div className="sm:col-span-4">
                      <p className="font-mono-label text-xs md:text-sm" style={{ color: "var(--ink)" }}>
                        {item.period}
                      </p>
                      <p className="font-mono-label text-xs mt-0.5" style={{ color: "var(--ink-muted)" }}>
                        {item.duration}
                      </p>
                    </div>
                    <div className="sm:col-span-8">
                      <h3 className="text-lg md:text-xl font-semibold" style={{ color: "var(--ink)" }}>
                        {item.role} · {item.organization}
                      </h3>
                      <p className="mt-2 text-sm md:text-base" style={{ color: "var(--ink-muted)" }}>
                        “{item.summary}”
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 04 / Technical Skills */}
      <section
        id="skills"
        className="section-anchor border-t py-12 md:py-20 lg:py-24"
        style={{ borderColor: "var(--rule)" }}
      >
        <div className="editorial-container">
          <div className="mb-8 md:mb-12 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p
                className="font-mono-label text-xs uppercase tracking-wider mb-2"
                style={{ color: "var(--accent)" }}
              >
                04 / Technical skills
              </p>
              <h2 className="section-h2" style={{ color: "var(--ink)" }}>
                Tools tied to shipped code
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm md:text-base" style={{ color: "var(--ink-muted)" }}>
              Each group links directly to the repository where the stack is used in practice.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PORTFOLIO_SKILL_GROUPS.map((group) => (
              <div
                key={group.id}
                className="rounded-xl border p-5 md:p-6"
                style={{
                  borderColor: "var(--rule)",
                  backgroundColor: "var(--surface)",
                }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <h3 className="text-lg font-semibold" style={{ color: "var(--ink)" }}>
                    {group.title}
                  </h3>
                  <a
                    href={`#project-${group.exampleSlug}`}
                    className="font-mono-label text-xs underline underline-offset-4"
                    style={{ color: "var(--accent)" }}
                  >
                    e.g. {group.exampleLabel}
                  </a>
                </div>
                <p className="text-sm mb-4" style={{ color: "var(--ink-muted)" }}>
                  {group.summary}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill.name}>
                      <a
                        href={`#project-${skill.projectSlug}`}
                        title={`See ${skill.name} in ${skill.projectTitle}`}
                        className="inline-flex min-h-[36px] items-center rounded-md border px-3 py-1 font-mono-label text-xs ui-transition"
                        style={{
                          borderColor: "var(--rule)",
                          backgroundColor: "var(--bg-elevated)",
                          color: "var(--ink)",
                        }}
                      >
                        {skill.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 / Education, Athletics & Credentials */}
      <section
        id="education"
        className="section-anchor border-t py-12 md:py-20 lg:py-24"
        style={{ borderColor: "var(--rule)" }}
      >
        <div className="editorial-container">
          <div className="mb-8 md:mb-12">
            <p
              className="font-mono-label text-xs uppercase tracking-wider mb-2"
              style={{ color: "var(--accent)" }}
            >
              05 / Education &amp; awards
            </p>
            <h2 className="section-h2" style={{ color: "var(--ink)" }}>
              Academic path, certifications &amp; sport
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-8">
              {/* Degrees */}
              <div>
                <h3
                  className="font-mono-label text-xs uppercase tracking-wider mb-3"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Degrees
                </h3>
                <ol className="border-t" style={{ borderColor: "var(--rule)" }}>
                  {PORTFOLIO_EDUCATION.map((edu) => (
                    <li
                      key={edu.id}
                      className="border-b py-4 grid grid-cols-1 gap-1 sm:grid-cols-12 sm:gap-4"
                      style={{ borderColor: "var(--rule)" }}
                    >
                      <div className="sm:col-span-3 font-mono-label text-xs" style={{ color: "var(--ink-muted)" }}>
                        {edu.period}
                      </div>
                      <div className="sm:col-span-9">
                        <p className="font-semibold text-base" style={{ color: "var(--ink)" }}>
                          {edu.degree}
                        </p>
                        <p className="text-sm" style={{ color: "var(--ink-muted)" }}>
                          {edu.institution} · {edu.status}
                        </p>
                        <p className="font-mono-label text-xs mt-1" style={{ color: "var(--accent)" }}>
                          {edu.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Certifications */}
              <div>
                <h3
                  className="font-mono-label text-xs uppercase tracking-wider mb-3"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Certifications
                </h3>
                <ol className="border-t" style={{ borderColor: "var(--rule)" }}>
                  {PORTFOLIO_CREDENTIALS.map((cred) => (
                    <li
                      key={cred.id}
                      className="border-b py-3.5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between"
                      style={{ borderColor: "var(--rule)" }}
                    >
                      <div>
                        <p className="font-medium text-sm md:text-base" style={{ color: "var(--ink)" }}>
                          {cred.title}
                        </p>
                        <p className="text-xs md:text-sm" style={{ color: "var(--ink-muted)" }}>
                          {cred.issuer} · {cred.period}
                        </p>
                      </div>
                      <span className="font-mono-label text-xs shrink-0" style={{ color: "var(--accent)" }}>
                        {cred.score}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Kabaddi personal story with court diagram */}
            <aside
              className="lg:col-span-5 rounded-xl border p-5 md:p-6 self-start"
              style={{
                borderColor: "var(--rule)",
                backgroundColor: "var(--surface)",
              }}
            >
              <p
                className="font-mono-label text-xs uppercase tracking-wider mb-1.5"
                style={{ color: "var(--accent)" }}
              >
                Off the keyboard · {PORTFOLIO_KABADDI.period}
              </p>
              <h3 className="text-xl font-semibold mb-2" style={{ color: "var(--ink)" }}>
                {PORTFOLIO_KABADDI.title}
              </h3>
              <p className="text-sm mb-3" style={{ color: "var(--ink-muted)" }}>
                {PORTFOLIO_KABADDI.summary}
              </p>
              <p className="font-mono-label text-xs mb-5" style={{ color: "var(--ink-muted)" }}>
                {PORTFOLIO_KABADDI.certificatesNote}
              </p>
              <div className="flex justify-center">
                <KabaddiCourtSvg />
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
