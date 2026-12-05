<template>
  <div class="collection-page">
    <header class="collection-page__intro">
      <div class="collection-page__intro-text">
        <p class="collection-page__eyebrow">{{ t("collection.journalsEyebrow") }}</p>
        <h1 class="collection-page__title">{{ t("collection.journalsTitle") }}</h1>
        <p class="collection-page__lede">
          {{ t("collection.journalsLede") }}
        </p>
        <p v-if="!loading && journals.length" class="collection-page__count">
          {{ t("collection.journalsCount", { n: journals.length }) }}
        </p>
      </div>
      <v-btn
        to="/eser-gonder"
        color="primary"
        variant="flat"
        prepend-icon="mdi-fountain-pen-tip"
        rounded="lg"
        class="collection-page__cta"
      >
        {{ t("nav.submit") }}
      </v-btn>
    </header>

    <v-row v-if="loading" density="compact">
      <v-col v-for="n in 8" :key="n" cols="6" md="4" lg="3">
        <div class="collection-skel collection-skel--portrait" />
      </v-col>
    </v-row>

    <div v-else-if="journals.length === 0" class="collection-page__empty">
      <v-icon icon="mdi-book-open-variant" size="56" />
      <p>{{ t("collection.journalsEmpty") }}</p>
    </div>

    <v-row v-else density="compact">
      <v-col v-for="journal in journals" :key="journal.id" cols="6" md="4" lg="3">
        <CommonJournal_Card :journal="journal" />
      </v-col>
    </v-row>
  </div>
</template>

<script setup lang="ts">
const { t } = useAppLocale();

import type { Journal } from "~/interfaces";

useSeo({
  title: t("nav.journals"),
  description:
    "Gökgerdan Dergisi arşivi — tüm sayıları okuyun, indirin ve keşfedin. Bağımsız edebiyat ve sanat dergisi koleksiyonu.",
  url: "/dergiler",
  keywords: ["Gökgerdan Dergisi", "dergi arşivi", "edebiyat dergisi", "dergi sayıları"],
  breadcrumbs: [
    { name: "Anasayfa", url: "/" },
    { name: "Dergiler", url: "/dergiler" },
  ],
  jsonLd: {
    "@type": "CollectionPage",
    name: "Dergiler",
    description: "Gökgerdan Dergisi sayı arşivi",
    url: "/dergiler",
    isPartOf: { "@type": "WebSite", name: "Gökgerdan Dergisi" },
    inLanguage: "tr-TR",
  },
});

const { fetchJournals } = useJournals();
const journals = ref<Journal[]>([]);
const loading = ref(true);

onMounted(async () => {
  try {
    journals.value = await fetchJournals();
  } catch (e) {
    console.error("Dergiler yüklenemedi:", e);
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.collection-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1.5rem 1.15rem 3rem;
}

.collection-page__intro {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.25rem;
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid rgb(var(--v-theme-primary) / 0.14);
}

.collection-page__eyebrow {
  margin: 0 0 0.45rem;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgb(var(--v-theme-primary));
}

.collection-page__title {
  margin: 0 0 0.45rem;
  font-family: "Fraunces", "Times New Roman", serif;
  font-size: clamp(2.2rem, 4vw, 3rem);
  font-weight: 800;
  letter-spacing: -0.035em;
  line-height: 1;
}

.collection-page__lede {
  margin: 0;
  max-width: 34rem;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 1.02rem;
  line-height: 1.5;
  color: rgb(var(--v-theme-on-surface) / 0.68);
}

.collection-page__count {
  margin: 0.75rem 0 0;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.85rem;
  font-weight: 600;
  color: rgb(var(--v-theme-on-surface) / 0.5);
}

.collection-page__cta {
  font-family: "Outfit", system-ui, sans-serif !important;
  font-weight: 600 !important;
  text-transform: none !important;
}

.collection-page__empty {
  display: grid;
  place-items: center;
  gap: 0.75rem;
  padding: 4rem 1rem;
  text-align: center;
  color: rgb(var(--v-theme-on-surface) / 0.55);
  font-family: "Outfit", system-ui, sans-serif;
}

.collection-skel {
  border-radius: 18px;
  background: linear-gradient(
    110deg,
    rgb(var(--v-theme-surface)) 25%,
    rgb(var(--v-theme-primary) / 0.08) 40%,
    rgb(var(--v-theme-surface)) 60%
  );
  background-size: 200% 100%;
  animation: skel 1.2s ease-in-out infinite;
}

.collection-skel--portrait {
  aspect-ratio: 3 / 4;
}

@keyframes skel {
  0% {
    background-position: 100% 0;
  }
  100% {
    background-position: -100% 0;
  }
}
</style>
