<template>
  <div class="collection-page">
    <header class="collection-page__intro">
      <div class="collection-page__intro-text">
        <p class="collection-page__eyebrow">{{ t("collection.worksEyebrow") }}</p>
        <h1 class="collection-page__title">{{ t("collection.worksTitle") }}</h1>
        <p class="collection-page__lede">
          {{ t("collection.worksLede") }}
        </p>
        <p v-if="!loading && works.length" class="collection-page__count">
          {{ t("collection.worksCount", { n: works.length }) }}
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
      <v-col v-for="n in 6" :key="n" cols="12" sm="6" md="4" lg="3">
        <div class="collection-skel collection-skel--landscape" />
      </v-col>
    </v-row>

    <div v-else-if="works.length === 0" class="collection-page__empty">
      <v-icon icon="mdi-palette-outline" size="56" />
      <p>{{ t("collection.worksEmpty") }}</p>
    </div>

    <v-row v-else density="compact">
      <v-col v-for="work in works" :key="work.id" cols="12" sm="6" md="4" lg="3">
        <NuxtLink :to="`/calismalar/${work.id}`" class="entry-card">
          <div class="entry-card__media">
            <v-img
              v-if="work.cover_img"
              :src="work.cover_img"
              :alt="work.work_title"
              cover
              class="entry-card__img"
            />
            <div v-else class="entry-card__placeholder">
              <v-icon icon="mdi-palette-outline" size="36" />
            </div>
          </div>
          <div class="entry-card__body">
            <h2 class="entry-card__title">{{ work.work_title }}</h2>
            <div v-if="work.work_keywords?.length" class="entry-card__tags">
              <span v-for="kw in work.work_keywords.slice(0, 3)" :key="kw">{{ kw }}</span>
            </div>
            <span class="entry-card__cta">
              {{ t("collection.view") }}
              <v-icon icon="mdi-arrow-right" size="16" />
            </span>
          </div>
        </NuxtLink>
      </v-col>
    </v-row>
  </div>
</template>

<script setup lang="ts">
const { t } = useAppLocale();

import type { Work } from "~/interfaces";

useSeo({
  title: t("nav.works"),
  description:
    "Gökgerdan Dergisi sanatsal çalışmalar — görsel üretimler, yaratıcı işler ve sanat denemeleri.",
  url: "/calismalar",
  keywords: ["Gökgerdan çalışmalar", "sanatsal çalışmalar", "görsel sanat"],
  breadcrumbs: [
    { name: "Anasayfa", url: "/" },
    { name: "Çalışmalar", url: "/calismalar" },
  ],
  jsonLd: {
    "@type": "CollectionPage",
    name: "Çalışmalar",
    description: "Gökgerdan Dergisi sanatsal çalışmalar",
    isPartOf: { "@type": "WebSite", name: "Gökgerdan Dergisi" },
    inLanguage: "tr-TR",
  },
});

const { fetchWorks } = useWorks();
const works = ref<Work[]>([]);
const loading = ref(true);

onMounted(async () => {
  try {
    works.value = await fetchWorks();
  } catch (e) {
    console.error("Çalışmalar yüklenemedi:", e);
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

.entry-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  text-decoration: none;
  color: inherit;
  border-radius: 18px;
  overflow: hidden;
  background: rgb(var(--v-theme-surface));
  border: 1px solid rgb(var(--v-theme-primary) / 0.12);
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease,
    border-color 0.35s ease;
}

.entry-card:hover {
  transform: translateY(-8px);
  border-color: rgb(var(--v-theme-primary) / 0.28);
  box-shadow: 0 18px 36px rgb(0 0 0 / 0.2);
}

.entry-card__media {
  position: relative;
  aspect-ratio: 16 / 11;
  overflow: hidden;
  background: #101b31;
}

.entry-card__img {
  width: 100%;
  height: 100%;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.entry-card:hover .entry-card__img {
  transform: scale(1.06);
}

.entry-card__placeholder {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  color: rgb(186 200 235 / 0.7);
  background: linear-gradient(160deg, #1a2b4f, #101b31);
}

.entry-card__body {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  padding: 1rem 1.05rem 1.1rem;
  flex: 1;
}

.entry-card__title {
  margin: 0;
  font-family: "Fraunces", "Times New Roman", serif;
  font-size: 1.12rem;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.02em;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.entry-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
}

.entry-card__tags span {
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.68rem;
  font-weight: 600;
  padding: 0.2rem 0.5rem;
  border-radius: 999px;
  background: rgb(var(--v-theme-primary) / 0.12);
  color: rgb(var(--v-theme-on-surface) / 0.75);
}

.entry-card__cta {
  margin-top: auto;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding-top: 0.35rem;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: rgb(var(--v-theme-primary));
  opacity: 0.85;
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.entry-card:hover .entry-card__cta {
  opacity: 1;
  transform: translateX(2px);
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

.collection-skel--landscape {
  aspect-ratio: 4 / 5;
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
