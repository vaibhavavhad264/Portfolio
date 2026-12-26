import {
  PORTFOLIO_PROFILE,
  type ActivityDayItem,
  type ActivityProviderSummary,
  type ActivityResponse,
} from "@vaibhav-portfolio/shared";
import { isDatabaseReady } from "../config/db.js";
import { ActivityCacheModel } from "../models/ActivityCache.js";
import { addDaysToIsoDate, getIstDateString, getRecentIstDates } from "./istDate.js";

const GITHUB_USERNAME = "vaibhavavhad264";
const CACHE_TTL_MS = 5 * 60 * 1000;
const DEFAULT_TIMEOUT_MS = 5000;

export interface CacheEntry {
  cacheKey: string;
  provider: "github" | "leetcode";
  localDate: string;
  payload: ActivityProviderSummary;
  fetchedAt: Date;
  expiresAt: Date;
}

export interface ActivityCacheStore {
  get(cacheKey: string): Promise<CacheEntry | null>;
  set(entry: CacheEntry): Promise<void>;
}

export class HybridActivityCacheStore implements ActivityCacheStore {
  private readonly memory = new Map<string, CacheEntry>();

  async get(cacheKey: string): Promise<CacheEntry | null> {
    if (isDatabaseReady()) {
      try {
        const doc = await ActivityCacheModel.findOne({ cacheKey }).lean();
        if (doc) {
          const entry: CacheEntry = {
            cacheKey: doc.cacheKey,
            provider: doc.provider,
            localDate: doc.localDate,
            payload: doc.payload,
            fetchedAt: new Date(doc.fetchedAt),
            expiresAt: new Date(doc.expiresAt),
          };
          this.memory.set(cacheKey, entry);
          return entry;
        }
      } catch {
        // Fall through to memory cache
      }
    }
    return this.memory.get(cacheKey) ?? null;
  }

  async set(entry: CacheEntry): Promise<void> {
    this.memory.set(entry.cacheKey, entry);
    if (isDatabaseReady()) {
      try {
        await ActivityCacheModel.findOneAndUpdate(
          { cacheKey: entry.cacheKey },
          { $set: entry },
          { upsert: true, new: true }
        );
      } catch {
        // Memory cache already updated
      }
    }
  }
}

export interface ActivityServiceOptions {
  fetchFn?: typeof fetch;
  nowFn?: () => Date;
  cacheStore?: ActivityCacheStore;
  githubToken?: string;
  leetcodeLogRepo?: string;
  timeoutMs?: number;
  cacheTtlMs?: number;
}

function makeUnavailableDays(dates: string[]): ActivityDayItem[] {
  const today = dates[dates.length - 1];
  return dates.map((date) => ({
    date,
    status: "unavailable",
    count: null,
    isToday: date === today,
  }));
}

function buildUnavailableSummary(
  provider: "github" | "leetcode",
  todayIst: string,
  dates: string[],
  configured: boolean
): ActivityProviderSummary {
  const isGithub = provider === "github";
  return {
    provider,
    label: isGithub ? "GitHub contributions" : "LeetCode · solutions logged",
    note: isGithub
      ? "GitHub determines the contribution day and eligibility."
      : "Based on saved solutions, not verified submissions.",
    profileUrl: isGithub ? PORTFOLIO_PROFILE.contact.github : PORTFOLIO_PROFILE.contact.leetcode,
    configured,
    available: false,
    stale: false,
    statusText: "Activity unavailable",
    lastRefreshAt: null,
    todayDateIst: todayIst,
    days: makeUnavailableDays(dates),
  };
}

function formatSummaryStatus(
  provider: "github" | "leetcode",
  days: ActivityDayItem[]
): string {
  const today = days[days.length - 1];
  const activeCount = days.filter((d) => d.status === "active").length;
  const todayCount = today?.count ?? 0;

  if (provider === "github") {
    if (today?.status === "active") {
      return `${todayCount} contribution${todayCount === 1 ? "" : "s"} today · ${activeCount}/14 active days`;
    }
    return `0 contributions today · ${activeCount}/14 active days`;
  }

  if (today?.status === "active") {
    return `${todayCount} solution${todayCount === 1 ? "" : "s"} logged today · ${activeCount}/14 active days`;
  }
  return `0 solutions logged today · ${activeCount}/14 active days`;
}

async function fetchWithTimeout(
  fetchFn: typeof fetch,
  url: string,
  init: RequestInit,
  timeoutMs: number
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetchFn(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

interface GitHubGraphQLResponse {
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: {
          weeks?: Array<{
            contributionDays?: Array<{
              date?: string;
              contributionCount?: number;
            }>;
          }>;
        };
      };
    } | null;
  };
  errors?: Array<{ message?: string }>;
}

interface GitHubContentItem {
  name?: string;
  path?: string;
  type?: string;
}

export function createActivityService(options: ActivityServiceOptions = {}) {
  const fetchFn = options.fetchFn ?? fetch;
  const nowFn = options.nowFn ?? (() => new Date());
  const cacheStore = options.cacheStore ?? new HybridActivityCacheStore();
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const cacheTtlMs = options.cacheTtlMs ?? CACHE_TTL_MS;
  const inFlight = new Map<string, Promise<ActivityProviderSummary>>();

  const getGithubToken = () => (options.githubToken ?? process.env.GITHUB_TOKEN ?? "").trim();
  const getLeetcodeRepo = () =>
    (options.leetcodeLogRepo ?? process.env.LEETCODE_LOG_REPO ?? "").trim();

  async function fetchGithubProvider(todayIst: string, dates: string[]): Promise<ActivityProviderSummary> {
    const token = getGithubToken();
    if (!token) {
      return buildUnavailableSummary("github", todayIst, dates, false);
    }

    const fromIso = `${addDaysToIsoDate(dates[0], -2)}T00:00:00Z`;
    const toIso = `${addDaysToIsoDate(todayIst, 2)}T23:59:59Z`;

    const query = `
      query($login: String!, $from: DateTime!, $to: DateTime!) {
        user(login: $login) {
          contributionsCollection(from: $from, to: $to) {
            contributionCalendar {
              weeks {
                contributionDays {
                  date
                  contributionCount
                }
              }
            }
          }
        }
      }
    `;

    const response = await fetchWithTimeout(
      fetchFn,
      "https://api.github.com/graphql",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          "User-Agent": "vaibhav-portfolio",
        },
        body: JSON.stringify({
          query,
          variables: {
            login: GITHUB_USERNAME,
            from: fromIso,
            to: toIso,
          },
        }),
      },
      timeoutMs
    );

    if (!response.ok) {
      throw new Error(`GitHub GraphQL returned HTTP ${response.status}`);
    }

    const json = (await response.json()) as GitHubGraphQLResponse;
    if (json.errors && json.errors.length > 0) {
      throw new Error(json.errors[0]?.message ?? "GitHub GraphQL error");
    }

    const weeks = json.data?.user?.contributionsCollection?.contributionCalendar?.weeks;
    if (!Array.isArray(weeks)) {
      throw new Error("GitHub contribution calendar missing");
    }

    const dayMap = new Map<string, number>();
    for (const week of weeks) {
      for (const item of week.contributionDays ?? []) {
        if (typeof item.date === "string" && typeof item.contributionCount === "number") {
          dayMap.set(item.date, item.contributionCount);
        }
      }
    }

    const days: ActivityDayItem[] = dates.map((date) => {
      const count = dayMap.get(date);
      if (count === undefined) {
        return { date, status: "unavailable", count: null, isToday: date === todayIst };
      }
      return {
        date,
        status: count > 0 ? "active" : "zero",
        count,
        isToday: date === todayIst,
      };
    });

    const available = days.some((d) => d.status !== "unavailable");
    const refreshIso = nowFn().toISOString();

    return {
      provider: "github",
      label: "GitHub contributions",
      note: "GitHub determines the contribution day and eligibility.",
      profileUrl: PORTFOLIO_PROFILE.contact.github,
      configured: true,
      available,
      stale: false,
      statusText: available ? formatSummaryStatus("github", days) : "Activity unavailable",
      lastRefreshAt: available ? refreshIso : null,
      todayDateIst: todayIst,
      days,
    };
  }

  async function fetchLeetcodeProvider(todayIst: string, dates: string[]): Promise<ActivityProviderSummary> {
    const repo = getLeetcodeRepo();
    if (!repo || !/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repo)) {
      return buildUnavailableSummary("leetcode", todayIst, dates, false);
    }

    const token = getGithubToken();
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "User-Agent": "vaibhav-portfolio",
    };
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    // 1. Verify repository exists and resolve its default branch
    const repoRes = await fetchWithTimeout(
      fetchFn,
      `https://api.github.com/repos/${repo}`,
      { headers },
      timeoutMs
    );
    if (!repoRes.ok) {
      throw new Error(`LeetCode log repo check failed (HTTP ${repoRes.status})`);
    }
    const repoMeta = (await repoRes.json()) as { default_branch?: string };
    const defaultBranch = repoMeta.default_branch || "main";

    // 2. Verify fixed leetcode/ root directory exists before treating missing day folders as zero
    const rootRes = await fetchWithTimeout(
      fetchFn,
      `https://api.github.com/repos/${repo}/contents/leetcode?ref=${encodeURIComponent(defaultBranch)}`,
      { headers },
      timeoutMs
    );
    if (!rootRes.ok) {
      throw new Error(`LeetCode log root directory check failed (HTTP ${rootRes.status})`);
    }
    const rootEntries = (await rootRes.json()) as unknown;
    if (!Array.isArray(rootEntries)) {
      throw new Error("LeetCode log root is not a directory");
    }

    const existingDateDirs = new Set<string>();
    for (const entry of rootEntries as GitHubContentItem[]) {
      if (
        entry.type === "dir" &&
        typeof entry.name === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(entry.name)
      ) {
        existingDateDirs.add(entry.name);
      }
    }

    const targetDirs = dates.filter((d) => existingDateDirs.has(d));
    const countsByDate = new Map<string, number>();

    const dirResults = await Promise.allSettled(
      targetDirs.map(async (dateStr) => {
        const dirRes = await fetchWithTimeout(
          fetchFn,
          `https://api.github.com/repos/${repo}/contents/leetcode/${dateStr}?ref=${encodeURIComponent(defaultBranch)}`,
          { headers },
          timeoutMs
        );
        if (!dirRes.ok) {
          throw new Error(`Failed reading leetcode/${dateStr} (HTTP ${dirRes.status})`);
        }
        const items = (await dirRes.json()) as unknown;
        if (!Array.isArray(items)) {
          throw new Error(`Unexpected response for leetcode/${dateStr}`);
        }
        const validCount = (items as GitHubContentItem[]).filter(
          (item) =>
            item.type === "file" &&
            typeof item.name === "string" &&
            /^[a-z0-9-]+\.json$/.test(item.name)
        ).length;
        return { dateStr, validCount };
      })
    );

    const failedDirs = new Set<string>();
    dirResults.forEach((result, index) => {
      const dateStr = targetDirs[index];
      if (result.status === "fulfilled") {
        countsByDate.set(result.value.dateStr, result.value.validCount);
      } else {
        failedDirs.add(dateStr);
      }
    });

    const days: ActivityDayItem[] = dates.map((date) => {
      if (failedDirs.has(date)) {
        return { date, status: "unavailable", count: null, isToday: date === todayIst };
      }
      const count = existingDateDirs.has(date) ? (countsByDate.get(date) ?? 0) : 0;
      return {
        date,
        status: count > 0 ? "active" : "zero",
        count,
        isToday: date === todayIst,
      };
    });

    const refreshIso = nowFn().toISOString();

    return {
      provider: "leetcode",
      label: "LeetCode · solutions logged",
      note: "Based on saved solutions, not verified submissions.",
      profileUrl: PORTFOLIO_PROFILE.contact.leetcode,
      configured: true,
      available: true,
      stale: false,
      statusText: formatSummaryStatus("leetcode", days),
      lastRefreshAt: refreshIso,
      todayDateIst: todayIst,
      days,
    };
  }

  async function resolveProvider(
    provider: "github" | "leetcode",
    todayIst: string,
    dates: string[]
  ): Promise<ActivityProviderSummary> {
    const cacheKey = `${provider}:${todayIst}`;
    const now = nowFn();
    const cached = await cacheStore.get(cacheKey);

    if (cached && cached.localDate === todayIst && cached.expiresAt.getTime() > now.getTime()) {
      return cached.payload;
    }

    const existingFlight = inFlight.get(cacheKey);
    if (existingFlight) {
      return existingFlight;
    }

    const task = (async (): Promise<ActivityProviderSummary> => {
      try {
        const fresh =
          provider === "github"
            ? await fetchGithubProvider(todayIst, dates)
            : await fetchLeetcodeProvider(todayIst, dates);

        if (fresh.available) {
          await cacheStore.set({
            cacheKey,
            provider,
            localDate: todayIst,
            payload: fresh,
            fetchedAt: now,
            expiresAt: new Date(now.getTime() + cacheTtlMs),
          });
        }
        return fresh;
      } catch {
        // Only serve stale cache if it belongs to the SAME IST day (never carry yesterday's green into today)
        if (cached && cached.localDate === todayIst && cached.payload.available) {
          return {
            ...cached.payload,
            stale: true,
            statusText: `${cached.payload.statusText} (cached)`,
          };
        }
        const configured =
          provider === "github" ? Boolean(getGithubToken()) : Boolean(getLeetcodeRepo());
        return buildUnavailableSummary(provider, todayIst, dates, configured);
      } finally {
        inFlight.delete(cacheKey);
      }
    })();

    inFlight.set(cacheKey, task);
    return task;
  }

  async function getActivity(): Promise<ActivityResponse> {
    const now = nowFn();
    const todayIst = getIstDateString(now);
    const dates = getRecentIstDates(14, now);

    const [githubResult, leetcodeResult] = await Promise.allSettled([
      resolveProvider("github", todayIst, dates),
      resolveProvider("leetcode", todayIst, dates),
    ]);

    const github =
      githubResult.status === "fulfilled"
        ? githubResult.value
        : buildUnavailableSummary("github", todayIst, dates, Boolean(getGithubToken()));

    const leetcode =
      leetcodeResult.status === "fulfilled"
        ? leetcodeResult.value
        : buildUnavailableSummary("leetcode", todayIst, dates, Boolean(getLeetcodeRepo()));

    return {
      todayDateIst: todayIst,
      timezone: "Asia/Kolkata",
      providers: {
        github,
        leetcode,
      },
    };
  }

  return { getActivity };
}
