<template>
  <section class="home-hero">
    <div class="home-hero__visual" aria-hidden="true">
      <div class="home-hero__sky" />
      <div class="home-hero__orb home-hero__orb--a" />
      <div class="home-hero__orb home-hero__orb--b" />
      <div class="home-hero__orb home-hero__orb--c" />
      <div class="home-hero__grid" />
      <svg class="home-hero__lines" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        <path
          d="M80 620C220 540 340 500 480 520C640 545 760 610 920 560C1040 522 1120 450 1180 380"
          fill="none"
          stroke="currentColor"
          stroke-width="1.25"
          opacity="0.22"
        />
        <path
          d="M40 240C180 180 320 210 460 190C620 165 740 90 900 120C1020 142 1100 200 1160 260"
          fill="none"
          stroke="currentColor"
          stroke-width="1"
          opacity="0.14"
        />
      </svg>
      <div class="home-hero__grain" />
    </div>

    <div class="home-hero__shell">
      <div class="home-hero__content">
        <p class="home-hero__eyebrow">{{ t("hero.eyebrow") }}</p>
        <h1 class="home-hero__title">
          <span class="home-hero__title-main">{{ t("brand.short") }}</span>
          <span class="home-hero__title-sub">{{ t("hero.titleSub") }}</span>
        </h1>
        <p class="home-hero__subtitle">
          {{ t("hero.subtitle") }}
        </p>
        <div class="home-hero__actions">
          <v-btn
            href="#dergiler"
            class="home-hero__cta home-hero__cta--primary"
            color="primary"
            variant="flat"
            size="large"
            prepend-icon="mdi-book-open-page-variant-outline"
            rounded="lg"
          >
            {{ t("hero.exploreJournals") }}
          </v-btn>
          <v-btn
            to="/eser-gonder"
            class="home-hero__cta home-hero__cta--ghost"
            variant="outlined"
            size="large"
            prepend-icon="mdi-fountain-pen-tip"
            rounded="lg"
          >
            {{ t("hero.submitWork") }}
          </v-btn>
        </div>
      </div>
    </div>

    <a href="#dergiler" class="home-hero__scroll" :aria-label="t('hero.scrollAria')">
      <span class="home-hero__scroll-text">{{ t("hero.scroll") }}</span>
      <span class="home-hero__scroll-line" />
    </a>
  </section>
</template>

<script setup lang="ts">
const { t } = useAppLocale();
</script>

<style scoped>
.home-hero {
  position: relative;
  isolation: isolate;
  min-height: 100vh;
  min-height: 100dvh;
  width: 100vw;
  max-width: 100vw;
  margin-left: calc(-50vw + 50%);
  margin-right: calc(-50vw + 50%);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  color: #f2efe8;
  background: #0b1528;
}

.home-hero__visual {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}

.home-hero__sky {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 90% 70% at 50% -10%, rgb(120 145 210 / 0.45) 0%, transparent 58%),
    radial-gradient(ellipse 50% 40% at 85% 70%, rgb(95 120 196 / 0.22) 0%, transparent 65%),
    radial-gradient(ellipse 45% 35% at 10% 80%, rgb(105 240 174 / 0.08) 0%, transparent 60%),
    linear-gradient(165deg, #071018 0%, #0f1c34 42%, #152647 78%, #1a2d52 100%);
}

.v-theme--light .home-hero {
  color: #14203a;
  background: #dce5f4;
}

.v-theme--light .home-hero__sky {
  background:
    radial-gradient(ellipse 90% 70% at 50% -10%, rgb(255 255 255 / 0.7) 0%, transparent 55%),
    radial-gradient(ellipse 50% 40% at 85% 70%, rgb(127 147 208 / 0.28) 0%, transparent 65%),
    linear-gradient(165deg, #eef3fb 0%, #d7e1f2 45%, #c5d2e8 100%);
}

.home-hero__orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(60px);
  animation: orbFloat 18s ease-in-out infinite;
}

.home-hero__orb--a {
  width: min(48vw, 460px);
  height: min(48vw, 460px);
  top: 8%;
  left: 55%;
  background: rgb(111 138 210 / 0.28);
}

.home-hero__orb--b {
  width: min(36vw, 340px);
  height: min(36vw, 340px);
  bottom: 12%;
  left: 12%;
  background: rgb(158 176 224 / 0.16);
  animation-delay: -6s;
}

.home-hero__orb--c {
  width: min(28vw, 260px);
  height: min(28vw, 260px);
  top: 42%;
  right: 8%;
  background: rgb(105 240 174 / 0.1);
  animation-delay: -11s;
}

.v-theme--light .home-hero__orb--a {
  background: rgb(111 138 210 / 0.22);
}

.v-theme--light .home-hero__orb--b {
  background: rgb(255 255 255 / 0.55);
}

.v-theme--light .home-hero__orb--c {
  background: rgb(49 86 250 / 0.1);
}

.home-hero__grid {
  position: absolute;
  inset: 0;
  opacity: 0.09;
  background-image:
    linear-gradient(rgb(242 239 232 / 0.35) 1px, transparent 1px),
    linear-gradient(90deg, rgb(242 239 232 / 0.35) 1px, transparent 1px);
  background-size: 72px 72px;
  mask-image: radial-gradient(ellipse 70% 60% at 50% 45%, #000 20%, transparent 75%);
}

.v-theme--light .home-hero__grid {
  opacity: 0.12;
  background-image:
    linear-gradient(rgb(20 32 58 / 0.25) 1px, transparent 1px),
    linear-gradient(90deg, rgb(20 32 58 / 0.25) 1px, transparent 1px);
}

.home-hero__lines {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  color: #bac8eb;
}

.v-theme--light .home-hero__lines {
  color: #5f78c4;
}

.home-hero__grain {
  position: absolute;
  inset: 0;
  opacity: 0.04;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

.home-hero__shell {
  position: relative;
  z-index: 1;
  width: min(100% - 2.5rem, 720px);
  margin-inline: auto;
  padding: calc(72px + 1.5rem) 0 5.5rem;
  display: flex;
  justify-content: center;
}

.home-hero__content {
  width: 100%;
  max-width: 36rem;
  text-align: center;
  animation: contentIn 0.95s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both;
}

.home-hero__eyebrow {
  margin: 0 0 1rem;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: rgb(186 200 235 / 0.92);
}

.v-theme--light .home-hero__eyebrow {
  color: rgb(40 58 110 / 0.72);
}

.home-hero__title {
  margin: 0 0 1.05rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.12rem;
  line-height: 0.92;
}

.home-hero__title-main {
  font-family: "Fraunces", "Times New Roman", serif;
  font-optical-sizing: auto;
  font-weight: 800;
  font-size: clamp(3.2rem, 8vw, 5.8rem);
  letter-spacing: -0.045em;
  color: #f7f4ee;
}

.v-theme--light .home-hero__title-main {
  color: #14203a;
}

.home-hero__title-sub {
  font-family: "Fraunces", "Times New Roman", serif;
  font-weight: 500;
  font-style: italic;
  font-size: clamp(1.55rem, 3.4vw, 2.3rem);
  letter-spacing: -0.02em;
  color: rgb(186 200 235 / 0.95);
}

.v-theme--light .home-hero__title-sub {
  color: #4a5f9a;
}

.home-hero__subtitle {
  margin: 0 auto 1.75rem;
  max-width: 26rem;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: clamp(1rem, 2vw, 1.15rem);
  font-weight: 400;
  line-height: 1.55;
  color: rgb(242 239 232 / 0.8);
}

.v-theme--light .home-hero__subtitle {
  color: rgb(20 32 58 / 0.7);
}

.home-hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
}

.home-hero__cta {
  font-family: "Outfit", system-ui, sans-serif !important;
  font-weight: 600 !important;
  letter-spacing: 0.01em;
  text-transform: none !important;
  transition: transform 0.25s ease, box-shadow 0.25s ease !important;
}

.home-hero__cta--primary {
  box-shadow: 0 10px 28px rgb(105 240 174 / 0.22);
}

.home-hero__cta--primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 34px rgb(105 240 174 / 0.3);
}

.home-hero__cta--ghost {
  color: #f2efe8 !important;
  border-color: rgb(242 239 232 / 0.4) !important;
  background: rgb(16 27 49 / 0.28) !important;
  backdrop-filter: blur(10px);
}

.home-hero__cta--ghost:hover {
  transform: translateY(-2px);
  border-color: rgb(242 239 232 / 0.7) !important;
  background: rgb(16 27 49 / 0.42) !important;
}

.v-theme--light .home-hero__cta--ghost {
  color: #14203a !important;
  border-color: rgb(20 32 58 / 0.28) !important;
  background: rgb(255 255 255 / 0.45) !important;
}

.v-theme--light .home-hero__cta--ghost:hover {
  border-color: rgb(20 32 58 / 0.5) !important;
  background: rgb(255 255 255 / 0.7) !important;
}

.home-hero__anchors {
  font-size: 0.875rem;
}

.home-hero__anchors-sep {
  opacity: 0.45;
  user-select: none;
}

.home-hero__anchor-link {
  color: rgb(var(--v-theme-on-background) / 0.75);
  text-decoration: none;
  font-weight: 600;
  letter-spacing: 0.02em;
  border-bottom: 1px solid transparent;
  transition: color 0.2s, border-color 0.2s;
}

.home-hero__anchor-link:hover {
  color: rgb(var(--v-theme-primary));
  border-bottom-color: rgb(var(--v-theme-primary) / 0.5);
}

.home-hero__scroll {
  position: absolute;
  z-index: 1;
  left: 50%;
  bottom: 1.5rem;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.55rem;
  text-decoration: none;
  color: rgb(242 239 232 / 0.7);
  animation: scrollPulse 2.4s ease-in-out infinite;
}

.v-theme--light .home-hero__scroll {
  color: rgb(20 32 58 / 0.55);
}

.home-hero__scroll-text {
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

.home-hero__scroll-line {
  width: 1px;
  height: 36px;
  background: linear-gradient(180deg, currentColor, transparent);
  transform-origin: top;
  animation: lineGrow 2.4s ease-in-out infinite;
}

@keyframes orbFloat {
  0%,
  100% {
    transform: translate(0, 0) scale(1);
  }
  50% {
    transform: translate(-3%, 4%) scale(1.06);
  }
}

@keyframes contentIn {
  from {
    opacity: 0;
    transform: translateY(22px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes scrollPulse {
  0%,
  100% {
    opacity: 0.55;
  }
  50% {
    opacity: 1;
  }
}

@keyframes lineGrow {
  0%,
  100% {
    transform: scaleY(0.55);
    opacity: 0.4;
  }
  50% {
    transform: scaleY(1);
    opacity: 1;
  }
}

@media (max-width: 600px) {
  .home-hero__shell {
    width: min(100% - 2rem, 720px);
    padding-bottom: 6rem;
  }

  .home-hero__actions {
    width: 100%;
    flex-direction: column;
  }

  .home-hero__cta {
    width: 100%;
  }
}
</style>
