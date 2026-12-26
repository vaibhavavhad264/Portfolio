import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { connectDatabase } from "./config/db.js";
import { createApp } from "./app.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootEnvPath = path.resolve(__dirname, "../../.env");
dotenv.config({ path: rootEnvPath });
dotenv.config();

const port = Number.parseInt(process.env.PORT ?? "5000", 10) || 5000;
const clientDistDir = path.resolve(__dirname, "../../client/dist");

async function main() {
  await connectDatabase();

  const app = createApp({
    clientDistDir,
  });

  app.listen(port, "0.0.0.0", () => {
    console.log(`[server] Listening on http://0.0.0.0:${port}`);
  });
}

main().catch((err) => {
  console.error("[server] Fatal startup error:", err instanceof Error ? err.message : err);
  process.exit(1);
});
