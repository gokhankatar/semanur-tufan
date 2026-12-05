/**
 * robots.txt — indeksleme + sitemap
 */
export default defineEventHandler((event) => {
  const config = useRuntimeConfig();
  const siteUrl = (config.public.siteUrl as string) || "https://semanur-tufan.vercel.app";

  const robots = `User-agent: *
Allow: /
Disallow: /admin
Disallow: /admin/

User-agent: Googlebot
Allow: /
Disallow: /admin
Disallow: /admin/

Sitemap: ${siteUrl}/sitemap.xml
`;

  setHeader(event, "Content-Type", "text/plain; charset=utf-8");
  setHeader(event, "Cache-Control", "public, max-age=86400");
  return robots;
});
