/**
 * Dinamik sitemap — ana sayfalar + dergi/blog/çalışma içerikleri
 * Google sitelink / indeksleme için kritik
 */
import { listFirestoreDocs } from "../utils/firestoreRest";

type SitemapEntry = {
  url: string;
  changefreq: string;
  priority: string;
  lastmod?: string;
};

function escapeXml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const siteUrl = (config.public.siteUrl as string) || "https://semanur-tufan.vercel.app";
  const today = new Date().toISOString().slice(0, 10);

  const entries: SitemapEntry[] = [
    { url: "/", changefreq: "daily", priority: "1.0", lastmod: today },
    { url: "/dergiler", changefreq: "weekly", priority: "0.95", lastmod: today },
    { url: "/bloglar", changefreq: "weekly", priority: "0.9", lastmod: today },
    { url: "/calismalar", changefreq: "weekly", priority: "0.9", lastmod: today },
    { url: "/hakkimizda", changefreq: "monthly", priority: "0.85", lastmod: today },
    { url: "/eser-gonder", changefreq: "monthly", priority: "0.8", lastmod: today },
    { url: "/abone-ol", changefreq: "monthly", priority: "0.75", lastmod: today },
  ];

  const [journals, blogs, works] = await Promise.all([
    listFirestoreDocs("journals"),
    listFirestoreDocs("blogs"),
    listFirestoreDocs("works"),
  ]);

  for (const j of journals) {
    if (!j.id) continue;
    const lastmod =
      typeof j.fields.created_at === "string"
        ? String(j.fields.created_at).slice(0, 10)
        : today;
    entries.push({
      url: `/dergi/${j.id}`,
      changefreq: "monthly",
      priority: "0.7",
      lastmod,
    });
  }

  for (const b of blogs) {
    if (!b.id) continue;
    const lastmod =
      typeof b.fields.created_at === "string"
        ? String(b.fields.created_at).slice(0, 10)
        : today;
    entries.push({
      url: `/bloglar/${b.id}`,
      changefreq: "monthly",
      priority: "0.65",
      lastmod,
    });
  }

  for (const w of works) {
    if (!w.id) continue;
    const lastmod =
      typeof w.fields.created_at === "string"
        ? String(w.fields.created_at).slice(0, 10)
        : today;
    entries.push({
      url: `/calismalar/${w.id}`,
      changefreq: "monthly",
      priority: "0.65",
      lastmod,
    });
  }

  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

  for (const page of entries) {
    xml += `
  <url>
    <loc>${escapeXml(`${siteUrl}${page.url}`)}</loc>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
    <lastmod>${page.lastmod || today}</lastmod>
  </url>`;
  }

  xml += "\n</urlset>";

  setHeader(event, "Content-Type", "application/xml; charset=utf-8");
  setHeader(event, "Cache-Control", "public, max-age=1800, s-maxage=3600");
  return xml;
});
