import { useCallback, useEffect, useState } from "react";
import {
  PORTFOLIO_PROFILE,
  type ActivityDayItem,
  type ActivityProviderSummary,
  type ActivityResponse,
} from "@vaibhav-portfolio/shared";

const REFRESH_INTERVAL_MS = 5 * 60 * 1000;

function getIstDateFallback(): string {
  try {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

function createSkeletonDays(todayIst: string): ActivityDayItem[] {
  const [y, m, d] = todayIst.split("-").map(Number);
  const items: ActivityDayItem[] = [];
  for (let offset = 13; offset >= 0; offset -= 1) {
    const date = new Date(Date.UTC(y, m - 1, d - offset)).toISOString().slice(0, 10);
    items.push({
      date,
      status: "unavailable",
      count: null,
      isToday: offset === 0,
    });
  }
  return items;
}

function createFallbackActivity(): ActivityResponse {
  const todayIst = getIstDateFallback();
  const days = createSkeletonDays(todayIst);
  return {
    todayDateIst: todayIst,
    timezone: "Asia/Kolkata",
    providers: {
      github: {
        provider: "github",
        label: "GitHub contributions",
        note: "GitHub determines the contribution day and eligibility.",
        profileUrl: PORTFOLIO_PROFILE.contact.github,
        configured: false,
        available: false,
        stale: false,
        statusText: "Activity unavailable",
        lastRefreshAt: null,
        todayDateIst: todayIst,
        days,
      },
      leetcode: {
        provider: "leetcode",
        label: "LeetCode · solutions logged",
        note: "Based on saved solutions, not verified submissions.",
        profileUrl: PORTFOLIO_PROFILE.contact.leetcode,
        configured: false,
        available: false,
        stale: false,
        statusText: "Activity unavailable",
        lastRefreshAt: null,
        todayDateIst: todayIst,
        days,
      },
    },
  };
}

function msUntilNextMidnightIst(): number {
  const now = new Date();
  const istNowMs = now.getTime() + 330 * 60 * 1000;
  const istDate = new Date(istNowMs);
  const nextMidnightIstUtcMs =
    Date.UTC(
      istDate.getUTCFullYear(),
      istDate.getUTCMonth(),
      istDate.getUTCDate() + 1,
      0,
      0,
      2
    ) -
    330 * 60 * 1000;
  return Math.max(1000, nextMidnightIstUtcMs - now.getTime());
}

function formatRefreshTime(iso: string | null): string {
  if (!iso) return "Not yet refreshed";
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date(iso)) + " IST";
  } catch {
    return iso;
  }
}

function describeDay(providerLabel: string, day: ActivityDayItem): string {
  if (day.status === "unavailable") {
    return `${day.date} · ${providerLabel}: unavailable`;
  }
  if (day.status === "zero") {
    return `${day.date} · ${providerLabel}: confirmed 0`;
  }
  return `${day.date} · ${providerLabel}: ${day.count ?? "verified"} logged`;
}

function ProviderCard({
  summary,
  loading,
}: {
  summary: ActivityProviderSummary;
  loading: boolean;
}) {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const activeDay = summary.days.find((d) => d.date === selectedDate) ?? null;

  return (
    <article
      className="flex min-h-[250px] flex-col justify-between rounded-xl border p-5 md:p-6"
      style={{
        borderColor: "var(--rule)",
        backgroundColor: "var(--surface)",
      }}
    >
      <div>
        <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
          <div>
            <h3 className="text-lg font-semibold" style={{ color: "var(--ink)" }}>
              {summary.label}
            </h3>
            <p className="font-mono-label text-xs mt-0.5" style={{ color: "var(--ink-muted)" }}>
              Today (Asia/Kolkata): {summary.todayDateIst}
            </p>
          </div>

          <a
            href={summary.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border px-3 py-1.5 font-mono-label text-xs ui-transition"
            style={{
              borderColor: "var(--rule)",
              color: "var(--ink)",
              backgroundColor: "var(--bg-elevated)",
            }}
          >
            <span>Profile</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <p className="text-sm font-medium" style={{ color: "var(--ink)" }}>
            {loading && !summary.lastRefreshAt ? "Checking activity…" : summary.statusText}
          </p>
          {summary.stale && (
            <span
              className="font-mono-label rounded border px-2 py-0.5 text-[11px]"
              style={{ borderColor: "var(--rule)", color: "var(--ink-muted)" }}
            >
              Stale cache
            </span>
          )}
        </div>

        {/* 14 daily dots */}
        <div
          className="mt-5 flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label={`${summary.label} — last 14 days`}
        >
          {summary.days.map((day) => {
            const label = describeDay(summary.label, day);
            const isSelected = selectedDate === day.date;

            let bg = "var(--activity-unavailable-bg)";
            let border = "1.5px solid var(--ink-muted)";
            let textColor = "var(--ink-muted)";

            if (day.status === "active") {
              bg = "var(--activity-green)";
              border = "1.5px solid var(--activity-green)";
              textColor = "#101918";
            } else if (day.status === "zero") {
              bg = "var(--activity-zero)";
              border = "1.5px solid var(--rule)";
              textColor = "var(--ink-muted)";
            }

            return (
              <button
                key={day.date}
                type="button"
                aria-label={label}
                aria-pressed={isSelected}
                onMouseEnter={() => setSelectedDate(day.date)}
                onMouseLeave={() => setSelectedDate(null)}
                onFocus={() => setSelectedDate(day.date)}
                onBlur={() => setSelectedDate(null)}
                onClick={() =>
                  setSelectedDate((prev) => (prev === day.date ? null : day.date))
                }
                className="relative flex h-7 w-7 items-center justify-center rounded-full font-mono-label text-[11px] font-semibold cursor-pointer ui-transition"
                style={{
                  backgroundColor: bg,
                  border,
                  color: textColor,
                  boxShadow: day.isToday
                    ? "0 0 0 2px var(--surface), 0 0 0 4px var(--accent)"
                    : undefined,
                }}
              >
                {day.status === "unavailable" && <span aria-hidden="true">?</span>}
                {day.status === "zero" && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: "var(--ink-muted)", opacity: 0.6 }}
                  />
                )}
                {day.status === "active" && (
                  <span aria-hidden="true" className="sr-only">
                    Active
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Focus/tap accessible tooltip readout (fixed height avoids layout shift) */}
        <div
          className="mt-3 min-h-[20px] font-mono-label text-xs"
          aria-live="polite"
          style={{ color: activeDay ? "var(--ink)" : "var(--ink-muted)" }}
        >
          {activeDay
            ? describeDay(summary.label, activeDay)
            : "Focus or tap any day to inspect date and count."}
        </div>
      </div>

      <div
        className="mt-4 border-t pt-3 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between text-xs"
        style={{ borderColor: "var(--rule)", color: "var(--ink-muted)" }}
      >
        <span>{summary.note}</span>
        <span className="font-mono-label shrink-0">
          Refresh: {formatRefreshTime(summary.lastRefreshAt)}
        </span>
      </div>
    </article>
  );
}

export function ActivitySection() {
  const [activity, setActivity] = useState<ActivityResponse>(() => createFallbackActivity());
  const [loading, setLoading] = useState<boolean>(true);
  const [offlineNote, setOfflineNote] = useState<string | null>(null);

  const loadActivity = useCallback(async () => {
    try {
      const response = await fetch("/api/activity", { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = (await response.json()) as ActivityResponse;
      setActivity(data);
      setOfflineNote(null);
    } catch {
      setOfflineNote("Live activity service is currently unreachable; showing unavailable state.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadActivity();

    const intervalId = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        void loadActivity();
      }
    }, REFRESH_INTERVAL_MS);

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        void loadActivity();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    let midnightTimer: number;
    const scheduleMidnight = () => {
      midnightTimer = window.setTimeout(() => {
        void loadActivity();
        scheduleMidnight();
      }, msUntilNextMidnightIst());
    };
    scheduleMidnight();

    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(midnightTimer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [loadActivity]);

  return (
    <section
      id="activity"
      className="section-anchor border-t py-12 md:py-20 lg:py-24"
      style={{ borderColor: "var(--rule)" }}
    >
      <div className="editorial-container">
        <div className="mb-8 md:mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p
              className="font-mono-label text-xs uppercase tracking-wider mb-2"
              style={{ color: "var(--accent)" }}
            >
              06 / Real daily activity
            </p>
            <h2 className="section-h2" style={{ color: "var(--ink)" }}>
              14-day coding log (IST)
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-4 font-mono-label text-xs"
            style={{ color: "var(--ink-muted)" }}
          >
            <span className="inline-flex items-center gap-1.5">
              <span
                className="inline-block h-3.5 w-3.5 rounded-full"
                style={{ backgroundColor: "var(--activity-green)" }}
                aria-hidden="true"
              />
              Verified activity
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full border"
                style={{ backgroundColor: "var(--activity-zero)", borderColor: "var(--rule)" }}
                aria-hidden="true"
              >
                <span className="h-1 w-1 rounded-full" style={{ backgroundColor: "var(--ink-muted)" }} />
              </span>
              Confirmed zero
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full border text-[9px]"
                style={{ borderColor: "var(--ink-muted)" }}
                aria-hidden="true"
              >
                ?
              </span>
              Unavailable
            </span>
          </div>
        </div>

        {offlineNote && (
          <p className="mb-4 font-mono-label text-xs" style={{ color: "var(--ink-muted)" }}>
            {offlineNote}
          </p>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <ProviderCard summary={activity.providers.github} loading={loading} />
          <ProviderCard summary={activity.providers.leetcode} loading={loading} />
        </div>
      </div>
    </section>
  );
}
