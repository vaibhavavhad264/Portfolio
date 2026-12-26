import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PORTFOLIO_PROJECTS } from "@vaibhav-portfolio/shared";
import { connectDatabase, disconnectDatabase } from "../config/db.js";
import { ProjectModel } from "../models/Project.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../../../.env") });
dotenv.config();

export async function seedProjects(): Promise<{ upserted: number; modified: number; matched: number }> {
  const operations = PORTFOLIO_PROJECTS.map((project) => ({
    updateOne: {
      filter: { slug: project.slug },
      update: { $set: project },
      upsert: true,
    },
  }));

  const result = await ProjectModel.bulkWrite(operations, { ordered: true });
  return {
    upserted: result.upsertedCount ?? 0,
    modified: result.modifiedCount ?? 0,
    matched: result.matchedCount ?? 0,
  };
}

async function run() {
  const connected = await connectDatabase();
  if (!connected) {
    console.error("[seed] Could not connect to MongoDB. Set MONGODB_URI in .env first.");
    process.exitCode = 1;
    return;
  }

  try {
    const summary = await seedProjects();
    console.log(
      `[seed] Projects synced idempotently (matched=${summary.matched}, modified=${summary.modified}, upserted=${summary.upserted}).`
    );
  } finally {
    await disconnectDatabase();
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  run().catch((error) => {
    console.error("[seed] Failed:", error instanceof Error ? error.message : error);
    process.exit(1);
  });
}
