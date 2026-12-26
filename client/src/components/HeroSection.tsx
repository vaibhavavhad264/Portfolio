import { PORTFOLIO_PROFILE } from "@vaibhav-portfolio/shared";
import { WaterlineHeroSvg } from "./EditorialIllustrations";

interface HeroSectionProps {
  hasResumePdf?: boolean;
}

export function HeroSection({ hasResumePdf = true }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="pt-8 pb-10 md:pt-14 md:pb-14 lg:pt-16 lg:pb-16"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-4 gap-5 md:grid-cols-8 md:gap-6 lg:grid-cols-12 lg:gap-6 lg:items-center">
          {/* Copy: 4 cols mobile, 8 cols tablet, 7 cols desktop */}
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <p
              className="font-mono-label text-xs md:text-sm tracking-wide uppercase mb-3 md:mb-4"
              style={{ color: "var(--accent)" }}
            >
              {PORTFOLIO_PROFILE.eyebrow}
            </p>

            <h1 className="hero-h1 mb-3 md:mb-4" style={{ color: "var(--ink)" }}>
              {PORTFOLIO_PROFILE.displayName}
            </h1>

            <p
              className="text-lg md:text-xl font-medium mb-4"
              style={{ color: "var(--ink)" }}
            >
              {PORTFOLIO_PROFILE.role}
            </p>

            <p
              className="max-w-[46ch] text-base md:text-lg mb-6 md:mb-7"
              style={{ color: "var(--ink-muted)" }}
            >
              {PORTFOLIO_PROFILE.intro}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg px-5 py-2.5 text-sm md:text-base font-semibold ui-transition"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-ink)",
                }}
              >
                View projects
              </a>

              {hasResumePdf && (
                <a
                  href={PORTFOLIO_PROFILE.resumeFilePath}
                  download={PORTFOLIO_PROFILE.resumeDownloadName}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-4 py-2.5 text-sm md:text-base font-medium ui-transition"
                  style={{
                    borderColor: "var(--rule)",
                    color: "var(--ink)",
                    backgroundColor: "var(--surface)",
                  }}
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  >
                    <path
                      d="M10 3.5V12.5M10 12.5L6.5 9M10 12.5L13.5 9M4 15.5H16"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Download résumé</span>
                </a>
              )}
            </div>
          </div>

          {/* Original SVG composition: compact on mobile below actions, 5 cols on desktop */}
          <div className="col-span-4 md:col-span-8 lg:col-span-5 mt-3 lg:mt-0">
            <a
              href="#project-mumbai-water-resource-management-system"
              className="group block rounded-xl border p-3 sm:p-4 ui-transition"
              style={{
                borderColor: "var(--rule)",
                backgroundColor: "var(--surface)",
              }}
              aria-label="From chat patterns to city water systems — jump to Mumbai Water Resource Management System"
            >
              <WaterlineHeroSvg compact />
              <div
                className="mt-2 flex items-center justify-between gap-2 border-t pt-2 text-xs"
                style={{ borderColor: "var(--rule)", color: "var(--ink-muted)" }}
              >
                <span>From chat patterns to city water systems</span>
                <span className="font-mono-label" style={{ color: "var(--accent)" }}>
                  01 →
                </span>
              </div>
            </a>
          </div>
        </div>

        {/* Thin rule and three typeset facts */}
        <div
          className="mt-8 md:mt-10 border-t pt-5 md:pt-6 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6"
          style={{ borderColor: "var(--rule)" }}
        >
          {PORTFOLIO_PROFILE.facts.map((fact) => (
            <div key={fact.label} className="flex items-baseline gap-3 sm:block">
              <span
                className="font-mono-label text-xl md:text-2xl font-semibold tracking-tight"
                style={{ color: "var(--ink)" }}
              >
                {fact.value}
              </span>
              <span
                className="sm:block sm:mt-1 text-sm"
                style={{ color: "var(--ink-muted)" }}
              >
                {fact.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
