import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import request from "supertest";
import { describe, expect, it, vi } from "vitest";
import { PORTFOLIO_PROJECTS } from "@vaibhav-portfolio/shared";
import { createApp } from "../src/app.js";
import { createActivityService } from "../src/services/activityService.js";

function buildTestApp(overrides: {
  dbReady?: boolean;
  saveImpl?: (entry: { name: string; email: string; message: string }) => Promise<void>;
  rateLimitMax?: number;
  projectDocs?: typeof PORTFOLIO_PROJECTS;
  clientDistDir?: string;
} = {}) {
  const dbReadyFn = () => overrides.dbReady ?? true;
  const save = overrides.saveImpl ?? vi.fn(async () => {});
  const activityService = createActivityService({
    githubToken: "",
    leetcodeLogRepo: "",
  });

  const projectRepo = {
    async findOrdered() {
      return overrides.projectDocs ?? PORTFOLIO_PROJECTS;
    },
  };

  return {
    save,
    app: createApp({
      dbReadyFn,
      contactStore: { save },
      activityService,
      projectRepo,
      contactRateLimitMax: overrides.rateLimitMax ?? 50,
      clientDistDir: overrides.clientDistDir,
    }),
  };
}

describe("Portfolio REST API", () => {
  it("GET /api/health returns status without disclosing secrets", async () => {
    const { app } = buildTestApp({ dbReady: false });
    const res = await request(app).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
    expect(res.body.dbConnected).toBe(false);
    expect(JSON.stringify(res.body)).not.toMatch(/MONGODB_URI|GITHUB_TOKEN/);
  });

  it("GET /api/projects falls back cleanly when MongoDB is unavailable", async () => {
    const { app } = buildTestApp({ dbReady: false });
    const res = await request(app).get("/api/projects");
    expect(res.status).toBe(200);
    expect(res.body.source).toBe("fallback");
    expect(res.body.projects).toHaveLength(6);
    expect(res.body.projects[0].slug).toBe("mumbai-water-resource-management-system");
  });

  it("GET /api/projects returns database source when connected and seeded", async () => {
    const { app } = buildTestApp({ dbReady: true });
    const res = await request(app).get("/api/projects");
    expect(res.status).toBe(200);
    expect(res.body.source).toBe("database");
    expect(res.body.projects).toHaveLength(6);
  });

  it("POST /api/contact validates fields and rejects invalid payloads", async () => {
    const { app, save } = buildTestApp({ dbReady: true });
    const res = await request(app).post("/api/contact").send({
      name: "",
      email: "not-an-email",
      message: "hi",
    });

    expect(res.status).toBe(400);
    expect(res.body.fieldErrors.name).toBeTruthy();
    expect(res.body.fieldErrors.email).toBeTruthy();
    expect(res.body.fieldErrors.message).toBeTruthy();
    expect(save).not.toHaveBeenCalled();
  });

  it("POST /api/contact persists valid message without echoing personal details", async () => {
    const { app, save } = buildTestApp({ dbReady: true });
    const res = await request(app).post("/api/contact").send({
      name: "Recruiter Test",
      email: "recruiter@example.com",
      message: "Interested in discussing your water forecasting and MERN work.",
      website: "",
    });

    expect(res.status).toBe(201);
    expect(res.body.ok).toBe(true);
    expect(JSON.stringify(res.body)).not.toContain("recruiter@example.com");
    expect(JSON.stringify(res.body)).not.toContain("Recruiter Test");
    expect(save).toHaveBeenCalledTimes(1);
  });

  it("POST /api/contact silently drops honeypot submissions", async () => {
    const { app, save } = buildTestApp({ dbReady: true });
    const res = await request(app).post("/api/contact").send({
      name: "Bot",
      email: "bot@example.com",
      message: "Automated spam payload over ten characters.",
      website: "https://spam.example",
    });

    expect(res.status).toBe(200);
    expect(save).not.toHaveBeenCalled();
  });

  it("POST /api/contact returns 503 during database outage", async () => {
    const { app } = buildTestApp({ dbReady: false });
    const res = await request(app).post("/api/contact").send({
      name: "Engineer",
      email: "eng@example.com",
      message: "Checking outage handling when MongoDB is disconnected.",
    });

    expect(res.status).toBe(503);
    expect(res.body.error).toContain("vaibhavavhad264@gmail.com");
  });

  it("POST /api/contact enforces rate limits", async () => {
    const { app } = buildTestApp({ dbReady: true, rateLimitMax: 2 });
    const payload = {
      name: "Visitor",
      email: "visitor@example.com",
      message: "Testing rate limit handling cleanly on contact endpoint.",
    };

    const r1 = await request(app).post("/api/contact").send(payload);
    const r2 = await request(app).post("/api/contact").send(payload);
    const r3 = await request(app).post("/api/contact").send(payload);

    expect(r1.status).toBe(201);
    expect(r2.status).toBe(201);
    expect(r3.status).toBe(429);
  });

  it("returns JSON 404 for unknown /api routes and real 404 for unknown static paths", async () => {
    const tmpDist = fs.mkdtempSync(path.join(os.tmpdir(), "dist-test-"));
    try {
      fs.writeFileSync(path.join(tmpDist, "index.html"), "<!doctype html><html><body>OK</body></html>");
      const { app } = buildTestApp({ clientDistDir: tmpDist });

      const api404 = await request(app).get("/api/does-not-exist");
      expect(api404.status).toBe(404);
      expect(api404.headers["content-type"]).toContain("application/json");

      const pageOk = await request(app).get("/");
      expect(pageOk.status).toBe(200);

      const file404 = await request(app).get("/nonexistent-page");
      expect(file404.status).toBe(404);
    } finally {
      fs.rmSync(tmpDist, { recursive: true, force: true });
    }
  });
});
