<script setup lang="ts">
import { SEO_NAV_LINKS } from "~/composables/useSeo";

const route = useRoute();
const isAdminRoute = computed(() => route.path.startsWith("/admin"));

const config = useRuntimeConfig();
const siteUrl = (config.public.siteUrl as string) || "https://semanur-tufan.vercel.app";
const adminEmail = (config.public.adminEmail as string) || "gokgerdandergisi@gmail.com";

const SITE_DESC =
  "Gökgerdan Dergisi — bağımsız edebiyat ve sanat dergisi. Dergi sayıları, blog yazıları, sanatsal çalışmalar ve eser başvuruları.";

useHead({
  titleTemplate: (title?: string) =>
    title ? `${title} | Gökgerdan Dergisi` : "Gökgerdan Dergisi | Bağımsız Edebiyat ve Sanat",
  htmlAttrs: { lang: "tr" },
  meta: [
    { charset: "utf-8" },
    { name: "viewport", content: "width=device-width, initial-scale=1" },
    { name: "description", content: SITE_DESC },
    {
      name: "keywords",
      content:
        "Gökgerdan Dergisi, gökgerdan dergisi, bağımsız edebiyat dergisi, Türk edebiyatı, şiir, blog, sanat, Semanur Tufan, eser gönder",
    },
    {
      name: "robots",
      content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    { name: "googlebot", content: "index, follow" },
    { name: "author", content: "Gökgerdan Dergisi" },
    { name: "theme-color", content: "#0D1421" },
    { name: "application-name", content: "Gökgerdan Dergisi" },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Gökgerdan Dergisi" },
    { property: "og:title", content: "Gökgerdan Dergisi | Bağımsız Edebiyat ve Sanat" },
    { property: "og:description", content: SITE_DESC },
    { property: "og:image", content: `${siteUrl}/images/logo_big.png` },
    { property: "og:image:alt", content: "Gökgerdan Dergisi" },
    { property: "og:url", content: siteUrl },
    { property: "og:locale", content: "tr_TR" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Gökgerdan Dergisi" },
    { name: "twitter:description", content: SITE_DESC },
    { name: "twitter:image", content: `${siteUrl}/images/logo_big.png` },
  ],
  link: [
    { rel: "canonical", href: siteUrl },
    { rel: "sitemap", type: "application/xml", href: `${siteUrl}/sitemap.xml` },
    { rel: "alternate", hreflang: "tr", href: siteUrl },
    { rel: "alternate", hreflang: "x-default", href: siteUrl },
  ],
});

// Zengin yapısal veri — sitelink / bilgi paneli adaylığı için
useHead({
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": ["Organization", "Periodical", "NewsMediaOrganization"],
            "@id": `${siteUrl}/#organization`,
            name: "Gökgerdan Dergisi",
            alternateName: ["Gökgerdan", "gokgerdan dergisi", "gokgerdandergisi"],
            url: siteUrl,
            logo: {
              "@type": "ImageObject",
              url: `${siteUrl}/images/logo_big.png`,
              width: 1600,
              height: 1600,
            },
            image: `${siteUrl}/images/logo_big.png`,
            description: SITE_DESC,
            email: adminEmail,
            sameAs: [
              "https://www.instagram.com/gokgerdandergisi",
              "https://x.com/gokgerdandergi",
            ],
            publishingPrinciples: `${siteUrl}/eser-gonder`,
            inLanguage: "tr-TR",
          },
          {
            "@type": "WebSite",
            "@id": `${siteUrl}/#website`,
            url: siteUrl,
            name: "Gökgerdan Dergisi",
            alternateName: ["gokgerdan dergisi", "gokgerdandergisi"],
            description: SITE_DESC,
            publisher: { "@id": `${siteUrl}/#organization` },
            inLanguage: "tr-TR",
            potentialAction: {
              "@type": "ReadAction",
              target: `${siteUrl}/dergiler`,
            },
          },
          {
            "@type": "ItemList",
            "@id": `${siteUrl}/#sitenav`,
            name: "Ana menü",
            itemListOrder: "https://schema.org/ItemListOrderAscending",
            numberOfItems: SEO_NAV_LINKS.length,
            itemListElement: SEO_NAV_LINKS.map((link, i) => ({
              "@type": "SiteNavigationElement",
              position: i + 1,
              name: link.name,
              description: link.description,
              url: `${siteUrl}${link.url === "/" ? "" : link.url}`,
            })),
          },
        ],
      }),
    },
  ],
});
</script>

<template>
  <v-app :class="{ 'admin-route': isAdminRoute }">
    <v-container v-if="!isAdminRoute" class="main-container">
      <NuxtLayout />
    </v-container>
    <NuxtLayout v-else :key="'admin'" />
  </v-app>
</template>

<style>
html, body {
  width: 100%;
  max-width: 100%;
}
html {
  scroll-behavior: smooth;
}

* {
  scrollbar-width: thin;
  scrollbar-color: rgba(128, 128, 128, 0.5) rgb(var(--v-theme-background));
}
*::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}
*::-webkit-scrollbar-track {
  background: rgb(var(--v-theme-background));
}
*::-webkit-scrollbar-thumb {
  background: rgba(128, 128, 128, 0.5);
  border-radius: 4px;
}
*::-webkit-scrollbar-thumb:hover {
  background: rgba(128, 128, 128, 0.65);
}

@media (min-width: 1800px) {
  .main-container {
    padding: 0 13rem 2rem 13rem;
  }
}

@media (min-width: 1200px) and (max-width: 1799px) {
  .main-container {
    padding: 0 7rem 2rem 7rem;
  }
}

@media (min-width: 900px) and (max-width: 1199px) {
  .main-container {
    padding: 0 3rem 2rem 3rem;
  }
}

@media (min-width: 600px) and (max-width: 899px) {
  .main-container {
    padding: 0 2rem 1rem 2rem;
  }
}

@media (max-width: 599px) {
  .main-container {
    padding: 0 1rem 1rem 1rem;
  }
}

.v-application.admin-route {
  width: 100% !important;
  min-width: 100% !important;
  max-width: none !important;
}
.v-application.admin-route .v-application__wrap {
  width: 100% !important;
  min-width: 100% !important;
  max-width: none !important;
  flex: 1 1 auto !important;
}
.v-application.admin-route .v-main,
.v-application.admin-route .v-main__scroller,
.v-application.admin-route .admin-main,
.v-application.admin-route .admin-main-inner,
.v-application.admin-route .admin-content {
  width: 100% !important;
  max-width: none !important;
  min-width: 0 !important;
  flex: 1 1 auto !important;
}
</style>
