# Vaibhav Sanjay Avhad — Portfolio

Personal portfolio built with the **MERN stack** (MongoDB Atlas + Mongoose, Express, React 18 + Vite + strict TypeScript + Tailwind CSS, Node.js) in an npm workspaces monorepo (`shared/`, `server/`, `client/`).

- **Positioning:** Full-Stack (MERN) Developer · Data Science, Analytics & Machine Learning
- **Build-time prerendering:** `client` prerenders the initial HTML at build time (`client/scripts/prerender.mjs`) and hydrates on load, so core content, projects, and email contact remain usable without JavaScript or when the API is offline.

---

## Workspace Structure

```text
vaibhav-portfolio/
├── shared/          # Validated Zod schemas, projects, skills, education, contact metadata
├── server/          # Express API, Mongoose models, seed script, activity cache, log-solve CLI
├── client/          # React + Vite + Tailwind CSS + Geist fonts + build-time prerender
├── render.yaml      # Single Render Node web service configuration
├── .env.example     # Blank environment variable template
└── package.json     # Root workspace scripts
```

---

## Local Development

### 1. Install dependencies
```bash
npm install
```
*(In CI / Render, use `npm ci --include=dev` so TypeScript and Vite build tools are installed even when `NODE_ENV=production`.)*

### 2. Configure environment variables
Copy `.env.example` to `.env` in the repository root and fill in values as needed (never commit `.env`):

```bash
cp .env.example .env
```

| Variable | Scope | Purpose |
|---|---|---|
| `NODE_ENV` | Server | `development` locally, `production` on Render |
| `PORT` | Server | Port for Express (`5000` locally; assigned automatically on Render) |
| `SITE_URL` | Build / Server | Canonical public URL (e.g. `https://vaibhav-portfolio.onrender.com`) |
| `MONGODB_URI` | Server only | MongoDB Atlas connection string |
| `GITHUB_TOKEN` | Server only | Fine-grained GitHub PAT for GraphQL contribution calendar & optional API quota |
| `LEETCODE_LOG_REPO` | Server only | `owner/repo` holding `leetcode/YYYY-MM-DD/<slug>.json` markers |
| `LEETCODE_LOG_LOCAL_PATH` | Local CLI only | Local filesystem path to your checkout of `LEETCODE_LOG_REPO` |

### 3. Seed MongoDB (idempotent)
Run once against the target database (safe to re-run; upserts by unique `slug` and preserves unrelated records):
```bash
npm run seed
```
If MongoDB is unreachable or unseeded, `GET /api/projects` falls back cleanly to the validated `shared` dataset.

### 4. Run development servers
Starts Express (`:5000`) and Vite (`:5173`, proxying `/api` to Express) together:
```bash
npm run dev
```

### 5. Quality checks & production build
```bash
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

---

## Activity Sources Setup

`GET /api/activity` evaluates both providers independently (`Promise.allSettled` + per-provider `AbortController` timeouts), caches successful results for 5 minutes in MongoDB (`activitycaches`) with an in-memory fallback, keys caches by the current **`Asia/Kolkata` (IST)** date, coalesces concurrent requests, marks stale cache responses explicitly, and never treats errors or missing credentials as zero.

### 1. GitHub Contributions (`GITHUB_TOKEN`)
1. Open GitHub → **Settings → Developer settings → Personal access tokens → Fine-grained tokens**.
2. Create a token with **no private repository write permissions** (public profile / read-only public data access).
3. Add `GITHUB_TOKEN=<your-token>` to `.env` locally and to your Render environment variables. Never prefix it with `VITE_`.
4. Note: GitHub’s GraphQL API updates on GitHub’s schedule and determines contribution eligibility.

### 2. LeetCode Solutions Log (`LEETCODE_LOG_REPO` + `npm run log-solve`)
To avoid scraping LeetCode or relying on fragile session cookies, the portfolio reads a dedicated GitHub repository containing dated solve markers under `leetcode/YYYY-MM-DD/<slug>.json` on the repository’s default branch.

1. Create a public GitHub repository (e.g. `vaibhavavhad264/dsa-solutions`) with a `leetcode/` directory committed on its default branch (for example `leetcode/.gitkeep`).
   - If the repository or `leetcode/` root folder does not exist yet, visitors see **Activity unavailable** and a link to your LeetCode profile (missing setup is never shown as `0`).
2. Clone that repository locally and set:
   - `LEETCODE_LOG_REPO=vaibhavavhad264/dsa-solutions` (in `.env` and Render)
   - `LEETCODE_LOG_LOCAL_PATH=C:\path\to\dsa-solutions` (local `.env` only)
3. After solving a problem, run:
   ```bash
   npm run log-solve -- two-sum
   ```
   This validates the slug, uses the current `Asia/Kolkata` date, prevents duplicates, and writes `leetcode/YYYY-MM-DD/two-sum.json`.
4. Review, commit, and push from your solution log repository:
   ```bash
   git add leetcode/
   git commit -m "Log LeetCode solve: two-sum"
   git push
   ```
   Once pushed, the portfolio picks up the new marker automatically within the 5-minute cache window (or immediately on the next uncached refresh) without editing portfolio code. Upstream GitHub Contents API updates are typically visible within seconds of push.

---

## MongoDB Atlas & Private Contact Messages

1. In MongoDB Atlas, create a cluster and database (e.g. `vaibhav_portfolio`).
2. Under **Database Access**, create a dedicated application user scoped to **readWrite** on that database only (do not use an organization/project admin key).
3. Under **Network Access**, allow your local development IP for seeding/testing and allow the Render service’s static outbound IP addresses (available in the Render dashboard under **Networking → Outbound IP Addresses**).
4. **Reading contact messages:** Submissions from `POST /api/contact` are stored privately in the `contactmessages` collection with a **90-day TTL index** on `createdAt`. Open MongoDB Atlas → **Browse Collections** → `contactmessages` to read incoming messages. Nothing in the API exposes or logs message contents.

---

## Deploying to Render

1. Push this repository to a dedicated GitHub repository (after verifying `.env` and any local secrets are excluded by `.gitignore`).
2. On Render, choose **New → Blueprint** (using `render.yaml`) or **New → Web Service**:
   - **Build Command:** `npm ci --include=dev && npm run build`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/api/health`
3. Configure environment variables on Render:
   - `NODE_ENV=production`
   - `SITE_URL=https://<your-service>.onrender.com`
   - `MONGODB_URI=<your-atlas-uri>`
   - `GITHUB_TOKEN=<your-fine-grained-token>`
   - `LEETCODE_LOG_REPO=vaibhavavhad264/<your-log-repo>`
4. Run `npm run seed` once against your production `MONGODB_URI` (or from a local shell pointing to the production URI before locking down IPs). Never reset data on server restart.
5. Verify in a signed-out browser:
   - Homepage (`/`) and dark mode toggle
   - Résumé PDF (`/Vaibhav_Avhad_Resume.pdf`)
   - `/api/health`, `/api/projects`, `/api/activity`
   - Contact form with a clearly labeled test message, then verify it appears in Atlas `contactmessages`.
"# Portfolio" 
