/**
 * Gökgerdan Dergisi - SEO composable
 * Meta, Open Graph, Twitter Cards, JSON-LD
 */
const SITE_NAME = "Gökgerdan Dergisi";
const DEFAULT_DESC =
  "Gökgerdan Dergisi — bağımsız edebiyat ve sanat dergisi. Dergi sayıları, blog yazıları ve sanatsal çalışmalar.";
const DEFAULT_IMAGE = "/images/logo_big.png";
const DEFAULT_KEYWORDS = [
  "Gökgerdan Dergisi",
  "gökgerdan dergisi",
  "edebiyat dergisi",
  "bağımsız dergi",
  "Türk edebiyatı",
  "şiir",
  "blog",
  "sanat",
  "Semanur Tufan",
];

type JsonLd = Record<string, unknown> | Record<string, unknown>[];

export function useSeo(options?: {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  keywords?: string[];
  noIndex?: boolean;
  breadcrumbs?: Array<{ name: string; url: string }>;
  jsonLd?: JsonLd;
}) {
  const config = useRuntimeConfig();
  const route = useRoute();
  const siteUrl = (config.public.siteUrl as string) || "https://semanur-tufan.vercel.app";
  const path = options?.url ?? route.path;
  const fullUrl = path.startsWith("http") ? path : `${siteUrl}${path === "/" ? "" : path}`;
  const imageUrl = options?.image?.startsWith("http")
    ? options.image
    : `${siteUrl}${options?.image || DEFAULT_IMAGE}`;

  const title = options?.title;
  const description = options?.description || DEFAULT_DESC;
  const keywords = (options?.keywords?.length ? options.keywords : DEFAULT_KEYWORDS).join(", ");

  const breadcrumbLd =
    options?.breadcrumbs && options.breadcrumbs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: options.breadcrumbs.map((b, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: b.name,
            item: b.url.startsWith("http") ? b.url : `${siteUrl}${b.url}`,
          })),
        }
      : null;

  const scripts: Array<{ type: string; innerHTML: string }> = [];
  if (breadcrumbLd) {
    scripts.push({ type: "application/ld+json", innerHTML: JSON.stringify(breadcrumbLd) });
  }
  if (options?.jsonLd) {
    const payload = Array.isArray(options.jsonLd)
      ? { "@context": "https://schema.org", "@graph": options.jsonLd }
      : options.jsonLd["@context"]
        ? options.jsonLd
        : { "@context": "https://schema.org", ...options.jsonLd };
    scripts.push({ type: "application/ld+json", innerHTML: JSON.stringify(payload) });
  }

  useHead({
    title,
    meta: [
      { name: "description", content: description },
      { name: "keywords", content: keywords },
      {
        name: "robots",
        content: options?.noIndex
          ? "noindex, nofollow"
          : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { name: "author", content: options?.author || SITE_NAME },
      { name: "theme-color", content: "#0D1421" },
      { property: "og:type", content: options?.type || "website" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:title", content: title || SITE_NAME },
      { property: "og:description", content: description },
      { property: "og:image", content: imageUrl },
      { property: "og:image:alt", content: title || SITE_NAME },
      { property: "og:url", content: fullUrl },
      { property: "og:locale", content: "tr_TR" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      ...(options?.publishedTime
        ? [{ property: "article:published_time", content: options.publishedTime }]
        : []),
      ...(options?.modifiedTime
        ? [{ property: "article:modified_time", content: options.modifiedTime }]
        : []),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title || SITE_NAME },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: imageUrl },
    ],
    link: [
      { rel: "canonical", href: fullUrl },
      { rel: "alternate", hreflang: "tr", href: fullUrl },
      { rel: "alternate", hreflang: "x-default", href: fullUrl },
    ],
    script: scripts,
  });

  return { title, description, image: imageUrl, url: fullUrl, siteUrl, siteName: SITE_NAME };
}

export const SEO_NAV_LINKS = [
  { name: "Anasayfa", url: "/", description: "Gökgerdan Dergisi ana sayfa" },
  { name: "Dergiler", url: "/dergiler", description: "Tüm dergi sayıları ve arşiv" },
  { name: "Bloglar", url: "/bloglar", description: "Blog yazıları ve notlar" },
  { name: "Çalışmalar", url: "/calismalar", description: "Sanatsal çalışmalar" },
  { name: "Eser Gönder", url: "/eser-gonder", description: "Dergiye eser başvurusu" },
  { name: "Abone Ol", url: "/abone-ol", description: "Yeni sayılardan haberdar ol" },
] as const;
