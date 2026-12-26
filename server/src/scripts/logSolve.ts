import dotenv from "dotenv";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getIstDateString } from "../services/istDate.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../../../.env") });
dotenv.config();

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export interface LogSolveOptions {
  slug: string;
  repoDir: string;
  now?: Date;
}

export function writeSolveMarker(options: LogSolveOptions): {
  filePath: string;
  dateIst: string;
  slug: string;
} {
  const slug = options.slug.trim().toLowerCase();
  if (!SLUG_REGEX.test(slug)) {
    throw new Error(
      `Invalid LeetCode problem slug "${options.slug}". Use lowercase kebab-case (e.g., two-sum).`
    );
  }

  const repoDir = path.resolve(options.repoDir);
  if (!fs.existsSync(repoDir)) {
    throw new Error(`Solution log directory does not exist: ${repoDir}`);
  }

  const now = options.now ?? new Date();
  const dateIst = getIstDateString(now);
  const dayDir = path.join(repoDir, "leetcode", dateIst);
  fs.mkdirSync(dayDir, { recursive: true });

  const markerPath = path.join(dayDir, `${slug}.json`);
  if (fs.existsSync(markerPath)) {
    throw new Error(`Duplicate marker already exists for today (${dateIst}): ${markerPath}`);
  }

  const payload = {
    slug,
    loggedAt: now.toISOString(),
    dateIst,
    source: "leetcode-solution-log-cli",
  };

  fs.writeFileSync(markerPath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  return { filePath: markerPath, dateIst, slug };
}

function parseArgs(argv: string[]): { slug: string; dir?: string } {
  let dir: string | undefined;
  let slug = "";

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--dir" && argv[i + 1]) {
      dir = argv[i + 1];
      i += 1;
    } else if (!arg.startsWith("-") && !slug) {
      slug = arg;
    }
  }

  return { slug, dir };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { slug, dir } = parseArgs(process.argv.slice(2));
  const repoDir = (dir ?? process.env.LEETCODE_LOG_LOCAL_PATH ?? "").trim();

  if (!slug) {
    console.error("Usage: npm run log-solve -- <problem-slug> [--dir <local-repo-path>]");
    process.exit(1);
  }
  if (!repoDir) {
    console.error(
      "Missing local repo path. Pass --dir <path> or set LEETCODE_LOG_LOCAL_PATH in .env."
    );
    process.exit(1);
  }

  try {
    const result = writeSolveMarker({ slug, repoDir });
    console.log(`Logged ${result.slug} for ${result.dateIst} -> ${result.filePath}`);
    console.log("Next: review and git add / commit / push from your solution log repository.");
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exit(1);
  }
}
