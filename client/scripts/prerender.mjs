import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDir = path.resolve(__dirname, "..");
const distDir = path.join(clientDir, "dist");
const ssrDir = path.join(clientDir, "dist-ssr");
const publicDir = path.join(clientDir, "public");

const resumeExists = fs.existsSync(path.join(publicDir, "Vaibhav_Avhad_Resume.pdf"));
if (!resumeExists) {
  console.warn("[prerender] Warning: client/public/Vaibhav_Avhad_Resume.pdf not found. Download button hidden.");
}

const ssrModulePath = path.join(ssrDir, "entry-server.js");
const { render } = await import(pathToFileURL(ssrModulePath).href);
const appHtml = render(resumeExists);

const rawSiteUrl = (process.env.SITE_URL ?? "").trim().replace(/\/+$/, "");
const hasDeployedUrl = /^https?:\/\//i.test(rawSiteUrl);

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Vaibhav Sanjay Avhad",
  alternateName: "Vaibhav Avhad",
  description:
    "MCA student at Sardar Patel Institute of Technology, Mumbai. Full-Stack (MERN) Developer, Data Science, Analytics & Machine Learning.",
  email: "mailto:vaibhavavhad264@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mumbai",
    addressCountry: "IN",
  },
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "Sardar Patel Institute of Technology, Mumbai",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "Tilak Maharashtra Vidyapeeth, Pune",
    },
  ],
  sameAs: [
    "https://github.com/vaibhavavhad264",
    "https://www.linkedin.com/in/vaibhav-avhad-9b4884233",
    "https://leetcode.com/u/vaibhavavhad264",
  ],
  ...(hasDeployedUrl ? { url: rawSiteUrl } : {}),
};

const canonicalTag = hasDeployedUrl
  ? `<link rel="canonical" href="${rawSiteUrl}/" />\n    <meta property="og:url" content="${rawSiteUrl}/" />`
  : "";

const jsonLdTag = `<script type="application/ld+json">${JSON.stringify(personJsonLd)}</script>`;

const templatePath = path.join(distDir, "index.html");
let html = fs.readFileSync(templatePath, "utf8");
html = html
  .replace("<!--HAS_RESUME-->", resumeExists ? "true" : "false")
  .replace("<!--APP_HTML-->", appHtml)
  .replace("<!--CANONICAL_PLACEHOLDER-->", canonicalTag)
  .replace("<!--JSONLD_PLACEHOLDER-->", jsonLdTag);

fs.writeFileSync(templatePath, html, "utf8");

// Generate robots.txt and sitemap.xml from actual SITE_URL when available
const baseForSeo = hasDeployedUrl ? rawSiteUrl : "http://localhost:5000";
const robotsTxt = [
  "User-agent: *",
  "Allow: /",
  hasDeployedUrl ? `Sitemap: ${rawSiteUrl}/sitemap.xml` : "# Set SITE_URL during build to emit absolute Sitemap URL",
  "",
].join("\n");
fs.writeFileSync(path.join(distDir, "robots.txt"), robotsTxt, "utf8");

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseForSeo}/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf8");

// Remove temporary SSR bundle directory
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`[prerender] Built prerendered index.html, robots.txt, and sitemap.xml (resume=${resumeExists}).`);
