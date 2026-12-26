import { useEffect, useState } from "react";
import {
  PORTFOLIO_PROFILE,
  PORTFOLIO_PROJECTS,
  type ProjectItem,
} from "@vaibhav-portfolio/shared";
import { Header, type SectionId } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { ExperienceSkillsSection } from "./components/ExperienceSkillsSection";
import { ActivitySection } from "./components/ActivitySection";
import { ContactSection } from "./components/ContactSection";

interface AppProps {
  hasResumePdf?: boolean;
}

export function App({ hasResumePdf = true }: AppProps) {
  const [projects, setProjects] = useState<ProjectItem[]>(PORTFOLIO_PROJECTS);
  const [activeSection, setActiveSection] = useState<SectionId>("work");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    if (current === "dark" || current === "light") {
      setTheme(current);
    }

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = (event: MediaQueryListEvent) => {
      try {
        if (!window.localStorage.getItem("vaibhav-theme")) {
          const next = event.matches ? "dark" : "light";
          document.documentElement.setAttribute("data-theme", next);
          document.documentElement.style.colorScheme = next;
          setTheme(next);
        }
      } catch {
        // Ignore storage errors
      }
    };

    mediaQuery.addEventListener("change", onSystemChange);
    return () => mediaQuery.removeEventListener("change", onSystemChange);
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/projects")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { projects?: ProjectItem[] } | null) => {
        if (!cancelled && data?.projects && Array.isArray(data.projects) && data.projects.length > 0) {
          setProjects(data.projects);
        }
      })
      .catch(() => {
        // Keep initial shared projects visible when API is offline
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const sectionIds: SectionId[] = ["work", "experience", "activity", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          const id = visible[0].target.id as SectionId;
          if (sectionIds.includes(id)) {
            setActiveSection(id);
          }
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  function handleToggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    document.documentElement.style.colorScheme = next;
    try {
      window.localStorage.setItem("vaibhav-theme", next);
    } catch {
      // Ignore storage errors
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main" className="skip-link">
        Skip to main content
      </a>

      <Header
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main id="main" className="flex-1">
        <HeroSection hasResumePdf={hasResumePdf} />
        <ProjectsSection projects={projects} />
        <ExperienceSkillsSection />
        <ActivitySection />
        <ContactSection />
      </main>

      <footer
        className="border-t py-8"
        style={{ borderColor: "var(--rule)", color: "var(--ink-muted)" }}
      >
        <div className="editorial-container flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs">
          <p>
            © {new Date().getFullYear()} {PORTFOLIO_PROFILE.fullName} · {PORTFOLIO_PROFILE.location}
          </p>
          <p className="font-mono-label">
            Built with React, TypeScript, Express &amp; MongoDB
          </p>
        </div>
      </footer>
    </div>
  );
}
