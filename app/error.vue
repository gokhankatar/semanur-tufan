<template>
  <div class="error-page" :class="{ 'error-page--404': is404 }">
    <div class="error-page__visual" aria-hidden="true">
      <div class="error-page__sky" />
      <div class="error-page__orb error-page__orb--a" />
      <div class="error-page__orb error-page__orb--b" />
      <div class="error-page__orb error-page__orb--c" />
      <div class="error-page__grid" />
      <svg class="error-page__lines" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        <path
          d="M80 620C220 540 340 500 480 520C640 545 760 610 920 560C1040 522 1120 450 1180 380"
          fill="none"
          stroke="currentColor"
          stroke-width="1.25"
          opacity="0.2"
        />
        <path
          d="M40 240C180 180 320 210 460 190C620 165 740 90 900 120C1020 142 1100 200 1160 260"
          fill="none"
          stroke="currentColor"
          stroke-width="1"
          opacity="0.12"
        />
      </svg>
      <div class="error-page__grain" />
    </div>

    <div class="error-page__shell">
      <NuxtLink to="/" class="error-page__brand" @click.prevent="handleGoHome">
        {{ t("brand.short") }}
      </NuxtLink>

      <p class="error-page__code" aria-hidden="true">{{ statusCode }}</p>

      <h1 class="error-page__title">{{ errorTitle }}</h1>
      <p class="error-page__lead">{{ errorLead }}</p>

      <div class="error-page__actions">
        <v-btn
          class="error-page__cta error-page__cta--primary"
          color="primary"
          variant="flat"
          size="large"
          prepend-icon="mdi-home-outline"
          rounded="lg"
          @click="handleGoHome"
        >
          {{ t("error.home") }}
        </v-btn>
        <v-btn
          class="error-page__cta error-page__cta--ghost"
          variant="outlined"
          size="large"
          prepend-icon="mdi-refresh"
          rounded="lg"
          @click="handleRetry"
        >
          {{ t("error.retry") }}
        </v-btn>
      </div>

      <nav v-if="is404" class="error-page__nav" :aria-label="t('error.suggested')">
        <NuxtLink
          v-for="link in helpfulLinks"
          :key="link.to"
          :to="link.to"
          class="error-page__nav-link"
          @click.prevent="clearError({ redirect: link.to })"
        >
          <span class="error-page__nav-name">{{ link.name }}</span>
          <span class="error-page__nav-desc">{{ link.description }}</span>
        </NuxtLink>
      </nav>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{ error: NuxtError }>();
const { t, initLocale } = useAppLocale();

onMounted(() => initLocale());

const statusCode = computed(() => props.error?.statusCode ?? 500);
const is404 = computed(() => statusCode.value === 404);

const errorTitle = computed(() => {
  if (is404.value) return t("error.title404");
  if (statusCode.value === 403) return t("error.title403");
  if (statusCode.value >= 500) return t("error.title500");
  return t("error.titleGeneric");
});

const errorLead = computed(() => {
  if (is404.value) return t("error.lead404");
  if (statusCode.value === 403) return t("error.lead403");
  if (statusCode.value >= 500) return t("error.lead500");
  return props.error?.message || t("error.titleGeneric");
});

const helpfulLinks = computed(() => [
  { name: t("nav.journals"), to: "/dergiler", description: t("error.journalsDesc") },
  { name: t("nav.blogs"), to: "/bloglar", description: t("error.blogsDesc") },
  { name: t("nav.works"), to: "/calismalar", description: t("error.worksDesc") },
  { name: t("nav.submit"), to: "/eser-gonder", description: t("error.submitDesc") },
]);

const handleGoHome = () => {
  clearError({ redirect: "/" });
};

const handleRetry = () => {
  clearError();
  window.location.reload();
};

useHead({
  title: () =>
    is404.value
      ? t("error.notFoundTitle")
      : t("error.errorTitle", { code: statusCode.value }),
  meta: [{ name: "robots", content: "noindex, follow" }],
});
</script>

<style scoped>
.error-page {
  position: relative;
  isolation: isolate;
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2.5rem 1.5rem 3rem;
  overflow: hidden;
  color: #f2efe8;
  background: #0b1528;
}

.error-page__visual {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}

.error-page__sky {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 90% 70% at 50% -10%, rgb(120 145 210 / 0.42) 0%, transparent 58%),
    radial-gradient(ellipse 50% 40% at 85% 70%, rgb(95 120 196 / 0.2) 0%, transparent 65%),
    radial-gradient(ellipse 45% 35% at 12% 78%, rgb(105 240 174 / 0.1) 0%, transparent 60%),
    linear-gradient(165deg, #071018 0%, #0f1c34 42%, #152647 78%, #1a2d52 100%);
}

.error-page__orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(60px);
  animation: errorOrb 18s ease-in-out infinite;
}

.error-page__orb--a {
  width: min(48vw, 420px);
  height: min(48vw, 420px);
  top: 6%;
  left: 52%;
  background: rgb(111 138 210 / 0.26);
}

.error-page__orb--b {
  width: min(34vw, 300px);
  height: min(34vw, 300px);
  bottom: 14%;
  left: 10%;
  background: rgb(158 176 224 / 0.14);
  animation-delay: -7s;
}

.error-page__orb--c {
  width: min(26vw, 240px);
  height: min(26vw, 240px);
  top: 48%;
  right: 8%;
  background: rgb(105 240 174 / 0.1);
  animation-delay: -12s;
}

.error-page__grid {
  position: absolute;
  inset: 0;
  opacity: 0.08;
  background-image:
    linear-gradient(rgb(242 239 232 / 0.35) 1px, transparent 1px),
    linear-gradient(90deg, rgb(242 239 232 / 0.35) 1px, transparent 1px);
  background-size: 72px 72px;
  mask-image: radial-gradient(ellipse 70% 60% at 50% 45%, #000 20%, transparent 75%);
}

.error-page__lines {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  color: #bac8eb;
}

.error-page__grain {
  position: absolute;
  inset: 0;
  opacity: 0.045;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 180px;
}

.error-page__shell {
  position: relative;
  z-index: 1;
  width: min(100%, 560px);
  text-align: center;
  animation: errorIn 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.error-page__brand {
  display: inline-block;
  margin-bottom: 1.75rem;
  font-family: "Fraunces", "Times New Roman", serif;
  font-size: clamp(1.35rem, 3.5vw, 1.75rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  color: #f2efe8;
  text-decoration: none;
  animation: errorIn 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.05s both;
}

.error-page__code {
  margin: 0 0 0.35rem;
  font-family: "Fraunces", "Times New Roman", serif;
  font-size: clamp(5.5rem, 22vw, 9rem);
  font-weight: 700;
  line-height: 0.9;
  letter-spacing: -0.06em;
  background: linear-gradient(145deg, #69f0ae 0%, #9eb8e8 55%, #f2efe8 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: errorIn 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.08s both;
}

.error-page__title {
  margin: 0 0 0.65rem;
  font-family: "Fraunces", "Times New Roman", serif;
  font-size: clamp(1.55rem, 4vw, 2.15rem);
  font-weight: 600;
  letter-spacing: -0.03em;
  color: #f2efe8;
  animation: errorIn 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.12s both;
}

.error-page__lead {
  margin: 0 auto 1.85rem;
  max-width: 36ch;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 1.02rem;
  line-height: 1.55;
  color: rgb(242 239 232 / 0.72);
  animation: errorIn 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.16s both;
}

.error-page__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  justify-content: center;
  margin-bottom: 2.25rem;
  animation: errorIn 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both;
}

.error-page__cta {
  font-family: "Outfit", system-ui, sans-serif !important;
  font-weight: 600 !important;
  letter-spacing: 0.01em;
  text-transform: none !important;
}

.error-page__cta--ghost {
  border-color: rgb(242 239 232 / 0.28) !important;
  color: #f2efe8 !important;
}

.error-page__cta--ghost:hover {
  border-color: rgb(105 240 174 / 0.55) !important;
  background: rgb(105 240 174 / 0.08) !important;
}

.error-page__nav {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.65rem;
  text-align: left;
  animation: errorIn 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.28s both;
}

.error-page__nav-link {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding: 0.85rem 1rem;
  border-radius: 12px;
  border: 1px solid rgb(242 239 232 / 0.12);
  background: rgb(242 239 232 / 0.04);
  text-decoration: none;
  transition:
    border-color 0.2s ease,
    background 0.2s ease,
    transform 0.2s ease;
}

.error-page__nav-link:hover {
  border-color: rgb(105 240 174 / 0.35);
  background: rgb(105 240 174 / 0.08);
  transform: translateY(-2px);
}

.error-page__nav-name {
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.95rem;
  font-weight: 650;
  color: #69f0ae;
}

.error-page__nav-desc {
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.78rem;
  color: rgb(242 239 232 / 0.55);
}

@keyframes errorIn {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes errorOrb {
  0%,
  100% {
    transform: translate(0, 0) scale(1);
  }
  50% {
    transform: translate(-18px, 12px) scale(1.06);
  }
}

@media (max-width: 520px) {
  .error-page__nav {
    grid-template-columns: 1fr;
  }

  .error-page__actions {
    flex-direction: column;
    align-items: stretch;
  }

  .error-page__cta {
    width: 100%;
  }
}
</style>
