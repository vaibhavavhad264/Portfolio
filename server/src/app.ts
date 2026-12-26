import express, { type Request, type Response } from "express";
import fs from "node:fs";
import path from "node:path";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { contactRequestSchema, PORTFOLIO_PROFILE } from "@vaibhav-portfolio/shared";
import { isDatabaseReady } from "./config/db.js";
import { ContactMessageModel } from "./models/ContactMessage.js";
import { createActivityService } from "./services/activityService.js";
import { getOrderedProjects, type ProjectRepository } from "./services/projectsService.js";

export interface ContactStore {
  save(entry: { name: string; email: string; message: string }): Promise<void>;
}

const defaultContactStore: ContactStore = {
  async save(entry) {
    await ContactMessageModel.create({
      name: entry.name,
      email: entry.email,
      message: entry.message,
      createdAt: new Date(),
    });
  },
};

export interface CreateAppOptions {
  projectRepo?: ProjectRepository;
  dbReadyFn?: () => boolean;
  activityService?: ReturnType<typeof createActivityService>;
  contactStore?: ContactStore;
  contactRateLimitMax?: number;
  clientDistDir?: string;
}

export function createApp(options: CreateAppOptions = {}) {
  const app = express();
  const dbReadyFn = options.dbReadyFn ?? isDatabaseReady;
  const activityService = options.activityService ?? createActivityService();
  const contactStore = options.contactStore ?? defaultContactStore;
  const contactRateLimitMax = options.contactRateLimitMax ?? 5;

  app.set("trust proxy", 1);

  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'"],
          imgSrc: ["'self'", "data:"],
          fontSrc: ["'self'", "data:"],
          connectSrc: ["'self'"],
          objectSrc: ["'none'"],
          frameAncestors: ["'none'"],
        },
      },
      crossOriginEmbedderPolicy: false,
    })
  );

  app.use(express.json({ limit: "16kb" }));

  // Malformed JSON error handler
  app.use((err: unknown, _req: Request, res: Response, next: express.NextFunction) => {
    if (err instanceof SyntaxError && "body" in err) {
      res.status(400).json({ error: "Invalid JSON request body." });
      return;
    }
    next(err);
  });

  app.get("/api/health", (_req, res) => {
    res.json({
      ok: true,
      service: "vaibhav-portfolio-api",
      dbConnected: dbReadyFn(),
      timestamp: new Date().toISOString(),
    });
  });

  app.get("/api/projects", async (_req, res) => {
    const result = await getOrderedProjects(options.projectRepo, dbReadyFn);
    res.json(result);
  });

  app.get("/api/activity", async (_req, res) => {
    const payload = await activityService.getActivity();
    res.setHeader("Cache-Control", "no-store");
    res.json(payload);
  });

  const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: contactRateLimitMax,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (_req, res) => {
      res.status(429).json({
        error: `Too many messages sent from this connection. Please wait a few minutes or email ${PORTFOLIO_PROFILE.contact.email}.`,
      });
    },
  });

  app.post("/api/contact", contactLimiter, async (req, res) => {
    const parsed = contactRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      res.status(400).json({
        error: "Please check the highlighted fields.",
        fieldErrors,
      });
      return;
    }

    // Honeypot triggered: pretend success without storing or logging
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      res.status(200).json({
        ok: true,
        message: "Message received.",
      });
      return;
    }

    if (!dbReadyFn()) {
      res.status(503).json({
        error: `Message storage is temporarily unavailable. Your draft is preserved—please email ${PORTFOLIO_PROFILE.contact.email} directly.`,
      });
      return;
    }

    try {
      await contactStore.save({
        name: parsed.data.name,
        email: parsed.data.email,
        message: parsed.data.message,
      });
      res.status(201).json({
        ok: true,
        message: "Message saved privately. Thank you for reaching out.",
      });
    } catch {
      res.status(503).json({
        error: `Could not save your message right now. Your draft is preserved—please email ${PORTFOLIO_PROFILE.contact.email}.`,
      });
    }
  });

  // Unknown API routes return JSON 404 before static serving
  app.use("/api", (_req, res) => {
    res.status(404).json({ error: "API endpoint not found." });
  });

  const distDir = options.clientDistDir;
  if (distDir && fs.existsSync(distDir)) {
    app.use(
      express.static(distDir, {
        index: false,
        maxAge: "1h",
      })
    );

    app.get("/", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.use((_req, res) => {
    res.status(404).type("text/plain").send("Not found");
  });

  return app;
}
