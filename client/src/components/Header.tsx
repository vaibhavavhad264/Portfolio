import { useEffect, useRef, useState } from "react";
import { VaMonogramSvg } from "./EditorialIllustrations";

export type SectionId = "work" | "experience" | "activity" | "contact";

interface HeaderProps {
  activeSection: SectionId;
  theme: "light" | "dark";
  onToggleTheme: () => void;
}

const NAV_ITEMS: Array<{ id: SectionId; label: string }> = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "activity", label: "Activity" },
  { id: "contact", label: "Contact" },
];

export function Header({ activeSection, theme, onToggleTheme }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (menuOpen) {
      wasOpenRef.current = true;
      firstMenuLinkRef.current?.focus();
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          setMenuOpen(false);
        }
      };
      window.addEventListener("keydown", onKeyDown);
      return () => window.removeEventListener("keydown", onKeyDown);
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      toggleBtnRef.current?.focus();
    }
    return undefined;
  }, [menuOpen]);

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        borderColor: "var(--rule)",
        backgroundColor: "color-mix(in srgb, var(--bg) 90%, transparent)",
      }}
    >
      <div className="editorial-container flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          aria-label="Vaibhav Avhad — Back to top"
          className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg pr-2 text-sm font-semibold tracking-tight ui-transition"
          style={{ color: "var(--ink)" }}
        >
          <VaMonogramSvg className="h-8 w-8 shrink-0" />
          <span className="hidden sm:inline">Vaibhav Avhad</span>
        </a>

        <div className="flex items-center gap-2 md:gap-6">
          <nav aria-label="Primary navigation" className="hidden md:flex md:items-center md:gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className="inline-flex min-h-[44px] items-center border-b-2 px-1 text-sm font-medium ui-transition"
                  style={{
                    color: isActive ? "var(--ink)" : "var(--ink-muted)",
                    borderColor: isActive ? "var(--accent)" : "transparent",
                  }}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={theme === "dark"}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-lg border px-3 text-sm font-medium ui-transition cursor-pointer"
            style={{
              borderColor: "var(--rule)",
              backgroundColor: "var(--surface)",
              color: "var(--ink)",
            }}
          >
            {theme === "dark" ? (
              <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
                <circle cx="10" cy="10" r="4" stroke="currentColor" strokeWidth="1.7" />
                <path
                  d="M10 2V4M10 16V18M2 10H4M16 10H18M4.3 4.3L5.7 5.7M14.3 14.3L15.7 15.7M15.7 4.3L14.3 5.7M5.7 14.3L4.3 15.7"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
                <path
                  d="M16.2 12.6A6.8 6.8 0 0 1 7.4 3.8a6.8 6.8 0 1 0 8.8 8.8Z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
              </svg>
            )}
            <span className="hidden sm:inline">{theme === "dark" ? "Light" : "Dark"}</span>
          </button>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border md:hidden cursor-pointer"
            style={{
              borderColor: "var(--rule)",
              backgroundColor: "var(--surface)",
              color: "var(--ink)",
            }}
          >
            {menuOpen ? (
              <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true">
                <path
                  d="M5 5L15 15M15 5L5 15"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true">
                <path
                  d="M3.5 6H16.5M3.5 10H16.5M3.5 14H16.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-panel"
          className="border-t md:hidden"
          style={{
            borderColor: "var(--rule)",
            backgroundColor: "var(--bg)",
          }}
        >
          <nav aria-label="Mobile navigation" className="editorial-container flex flex-col py-2">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  ref={idx === 0 ? firstMenuLinkRef : undefined}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive ? "location" : undefined}
                  className="inline-flex min-h-[44px] items-center justify-between border-b px-1 text-base font-medium last:border-b-0"
                  style={{
                    borderColor: "var(--rule)",
                    color: isActive ? "var(--accent)" : "var(--ink)",
                  }}
                >
                  <span>{item.label}</span>
                  <span className="font-mono-label text-xs" style={{ color: "var(--ink-muted)" }}>
                    0{idx + 2}
                  </span>
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
