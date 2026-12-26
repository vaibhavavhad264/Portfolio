import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";
import { createActivityService, type ActivityCacheStore, type CacheEntry } from "../src/services/activityService.js";
import { getIstDateString } from "../src/services/istDate.js";
import { writeSolveMarker } from "../src/scripts/logSolve.js";

class MemoryCacheStore implements ActivityCacheStore {
  public readonly map = new Map<string, CacheEntry>();

  async get(cacheKey: string): Promise<CacheEntry | null> {
    return this.map.get(cacheKey) ?? null;
  }

  async set(entry: CacheEntry): Promise<void> {
    this.map.set(entry.cacheKey, entry);
  }
}

function makeGitHubGraphqlFetch(days: Array<{ date: string; contributionCount: number }>) {
  return vi.fn(async () => {
    return new Response(
      JSON.stringify({
        data: {
          user: {
            contributionsCollection: {
              contributionCalendar: {
                weeks: [{ contributionDays: days }],
              },
            },
          },
        },
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  });
}

describe("activityService & IST boundaries", () => {
  it("handles the 18:30 UTC midnight IST boundary cleanly", () => {
    const beforeMidnightIst = new Date("2026-12-26T18:29:59Z"); // 23:59:59 IST on Dec 26
    const atMidnightIst = new Date("2026-12-26T18:30:00Z"); // 00:00:00 IST on Dec 27

    expect(getIstDateString(beforeMidnightIst)).toBe("2026-12-26");
    expect(getIstDateString(atMidnightIst)).toBe("2026-12-27");
  });

  it("reports green for verified today activity and confirmed zero for explicit 0 days", async () => {
    const fixedNow = new Date("2026-12-26T10:00:00Z"); // 15:30 IST on 2026-12-26
    const fetchFn = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("api.github.com/graphql")) {
        return new Response(
          JSON.stringify({
            data: {
              user: {
                contributionsCollection: {
                  contributionCalendar: {
                    weeks: [
                      {
                        contributionDays: [
                          { date: "2026-12-25", contributionCount: 0 },
                          { date: "2026-12-26", contributionCount: 4 },
                        ],
                      },
                    ],
                  },
                },
              },
            },
          }),
          { status: 200 }
        );
      }
      if (url === "https://api.github.com/repos/vaibhavavhad264/dsa-log") {
        return new Response(JSON.stringify({ default_branch: "main" }), { status: 200 });
      }
      if (url.includes("/contents/leetcode?ref=main")) {
        return new Response(
          JSON.stringify([{ name: "2026-12-26", type: "dir" }]),
          { status: 200 }
        );
      }
      if (url.includes("/contents/leetcode/2026-12-26?ref=main")) {
        return new Response(
          JSON.stringify([{ name: "two-sum.json", type: "file" }]),
          { status: 200 }
        );
      }
      return new Response("Not found", { status: 404 });
    });

    const service = createActivityService({
      fetchFn: fetchFn as unknown as typeof fetch,
      nowFn: () => fixedNow,
      cacheStore: new MemoryCacheStore(),
      githubToken: "test-token",
      leetcodeLogRepo: "vaibhavavhad264/dsa-log",
    });

    const result = await service.getActivity();
    expect(result.todayDateIst).toBe("2026-12-26");

    const ghToday = result.providers.github.days[13];
    const ghYesterday = result.providers.github.days[12];
    expect(ghToday).toEqual({ date: "2026-12-26", status: "active", count: 4, isToday: true });
    expect(ghYesterday).toEqual({ date: "2026-12-25", status: "zero", count: 0, isToday: false });

    const lcToday = result.providers.leetcode.days[13];
    const lcYesterday = result.providers.leetcode.days[12];
    expect(lcToday).toEqual({ date: "2026-12-26", status: "active", count: 1, isToday: true });
    expect(lcYesterday).toEqual({ date: "2026-12-25", status: "zero", count: 0, isToday: false });
  });

  it("returns confirmed zero when GitHub reports 0 and LeetCode root exists with no folders", async () => {
    const fixedNow = new Date("2026-12-26T10:00:00Z");
    const fetchFn = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("graphql")) {
        return new Response(
          JSON.stringify({
            data: {
              user: {
                contributionsCollection: {
                  contributionCalendar: {
                    weeks: [{ contributionDays: [{ date: "2026-12-26", contributionCount: 0 }] }],
                  },
                },
              },
            },
          }),
          { status: 200 }
        );
      }
      if (url === "https://api.github.com/repos/vaibhavavhad264/dsa-log") {
        return new Response(JSON.stringify({ default_branch: "main" }), { status: 200 });
      }
      if (url.includes("/contents/leetcode?ref=main")) {
        return new Response(JSON.stringify([]), { status: 200 });
      }
      return new Response("Not found", { status: 404 });
    });

    const service = createActivityService({
      fetchFn: fetchFn as unknown as typeof fetch,
      nowFn: () => fixedNow,
      cacheStore: new MemoryCacheStore(),
      githubToken: "test-token",
      leetcodeLogRepo: "vaibhavavhad264/dsa-log",
    });

    const result = await service.getActivity();
    expect(result.providers.github.days[13].status).toBe("zero");
    expect(result.providers.leetcode.days[13].status).toBe("zero");
    expect(result.providers.leetcode.available).toBe(true);
  });

  it("marks providers unavailable when credentials are missing and never treats missing as zero", async () => {
    const service = createActivityService({
      nowFn: () => new Date("2026-12-26T10:00:00Z"),
      cacheStore: new MemoryCacheStore(),
      githubToken: "",
      leetcodeLogRepo: "",
    });

    const result = await service.getActivity();
    expect(result.providers.github.configured).toBe(false);
    expect(result.providers.github.available).toBe(false);
    expect(result.providers.github.statusText).toBe("Activity unavailable");
    expect(result.providers.github.days.every((d) => d.status === "unavailable")).toBe(true);

    expect(result.providers.leetcode.configured).toBe(false);
    expect(result.providers.leetcode.available).toBe(false);
    expect(result.providers.leetcode.statusText).toBe("Activity unavailable");
    expect(result.providers.leetcode.days.every((d) => d.status === "unavailable")).toBe(true);
  });

  it("isolates one failing provider from the healthy provider and handles timeouts", async () => {
    const fixedNow = new Date("2026-12-26T10:00:00Z");
    const fetchFn = vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (url.includes("graphql")) {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              data: {
                user: {
                  contributionsCollection: {
                    contributionCalendar: {
                      weeks: [{ contributionDays: [{ date: "2026-12-26", contributionCount: 2 }] }],
                    },
                  },
                },
              },
            }),
            { status: 200 }
          )
        );
      }
      // Simulate LeetCode hanging until AbortController fires
      return new Promise<Response>((_resolve, reject) => {
        init?.signal?.addEventListener("abort", () => {
          reject(new DOMException("Aborted", "AbortError"));
        });
      });
    });

    const service = createActivityService({
      fetchFn: fetchFn as unknown as typeof fetch,
      nowFn: () => fixedNow,
      cacheStore: new MemoryCacheStore(),
      githubToken: "test-token",
      leetcodeLogRepo: "vaibhavavhad264/dsa-log",
      timeoutMs: 30,
    });

    const result = await service.getActivity();
    expect(result.providers.github.available).toBe(true);
    expect(result.providers.github.days[13].status).toBe("active");
    expect(result.providers.leetcode.available).toBe(false);
    expect(result.providers.leetcode.days.every((d) => d.status === "unavailable")).toBe(true);
  });

  it("never carries yesterday's green across the 18:30 UTC midnight IST boundary", async () => {
    let currentTime = new Date("2026-12-26T18:29:00Z"); // 23:59 IST on Dec 26
    const cache = new MemoryCacheStore();
    const fetchFn = makeGitHubGraphqlFetch([
      { date: "2026-12-26", contributionCount: 5 },
      { date: "2026-12-27", contributionCount: 0 },
    ]);

    const service = createActivityService({
      fetchFn: fetchFn as unknown as typeof fetch,
      nowFn: () => currentTime,
      cacheStore: cache,
      githubToken: "test-token",
      leetcodeLogRepo: "",
      cacheTtlMs: 5 * 60 * 1000,
    });

    const dec26 = await service.getActivity();
    expect(dec26.todayDateIst).toBe("2026-12-26");
    expect(dec26.providers.github.days[13]).toMatchObject({
      date: "2026-12-26",
      status: "active",
      count: 5,
      isToday: true,
    });

    // Advance 2 minutes across 18:30 UTC -> 00:01 IST Dec 27 (within 5-min TTL of prior fetch!)
    currentTime = new Date("2026-12-26T18:31:00Z");
    const dec27 = await service.getActivity();
    expect(dec27.todayDateIst).toBe("2026-12-27");
    expect(dec27.providers.github.days[13]).toMatchObject({
      date: "2026-12-27",
      status: "zero",
      count: 0,
      isToday: true,
    });
    expect(dec27.providers.github.days[12]).toMatchObject({
      date: "2026-12-26",
      status: "active",
      count: 5,
      isToday: false,
    });
  });

  it("coalesces concurrent requests for the same provider and IST date", async () => {
    const fetchFn = makeGitHubGraphqlFetch([{ date: "2026-12-26", contributionCount: 3 }]);
    const service = createActivityService({
      fetchFn: fetchFn as unknown as typeof fetch,
      nowFn: () => new Date("2026-12-26T10:00:00Z"),
      cacheStore: new MemoryCacheStore(),
      githubToken: "test-token",
      leetcodeLogRepo: "",
    });

    const [a, b, c] = await Promise.all([
      service.getActivity(),
      service.getActivity(),
      service.getActivity(),
    ]);

    expect(fetchFn).toHaveBeenCalledTimes(1);
    expect(a.providers.github.days[13].count).toBe(3);
    expect(b.providers.github.days[13].count).toBe(3);
    expect(c.providers.github.days[13].count).toBe(3);
  });

  it("writes dated IST solution markers and rejects invalid or duplicate slugs", () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "lc-log-"));
    try {
      const result = writeSolveMarker({
        slug: "two-sum",
        repoDir: tmpDir,
        now: new Date("2026-12-26T18:35:00Z"), // 00:05 IST on 2026-12-27!
      });

      expect(result.dateIst).toBe("2026-12-27");
      expect(fs.existsSync(result.filePath)).toBe(true);
      const saved = JSON.parse(fs.readFileSync(result.filePath, "utf8"));
      expect(saved.slug).toBe("two-sum");
      expect(saved.dateIst).toBe("2026-12-27");

      // Duplicate rejected
      expect(() =>
        writeSolveMarker({
          slug: "two-sum",
          repoDir: tmpDir,
          now: new Date("2026-12-26T18:35:00Z"),
        })
      ).toThrow(/Duplicate marker/);

      // Invalid slug rejected
      expect(() =>
        writeSolveMarker({
          slug: "../evil",
          repoDir: tmpDir,
        })
      ).toThrow(/Invalid LeetCode problem slug/);
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });
});
