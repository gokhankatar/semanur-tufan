<template>
  <section class="home-cta">
    <div class="home-cta__inner">
      <div class="home-cta__copy">
        <p class="home-cta__eyebrow">{{ t("homeCta.eyebrow") }}</p>
        <h2 class="home-cta__title">{{ t("homeCta.title") }}</h2>
        <p class="home-cta__text">
          {{ t("homeCta.text") }}
        </p>
      </div>
      <div class="home-cta__actions">
        <v-btn
          to="/abone-ol"
          color="primary"
          variant="flat"
          rounded="lg"
          size="large"
          prepend-icon="mdi-email-newsletter"
        >
          {{ t("nav.subscribe") }}
        </v-btn>
        <v-btn
          to="/eser-gonder"
          variant="outlined"
          rounded="lg"
          size="large"
          prepend-icon="mdi-fountain-pen-tip"
          class="home-cta__ghost"
        >
          {{ t("nav.submit") }}
        </v-btn>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useAppLocale();
</script>

<style scoped>
.home-cta {
  margin: 2rem 1rem 1rem;
}

.home-cta__inner {
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding: 1.75rem 1.5rem;
  border-radius: 22px;
  border: 1px solid rgb(var(--v-theme-primary) / 0.16);
  background:
    radial-gradient(ellipse 50% 80% at 0% 50%, rgb(127 147 208 / 0.14), transparent 60%),
    rgb(var(--v-theme-surface));
}

.home-cta__eyebrow {
  margin: 0 0 0.4rem;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgb(var(--v-theme-primary));
}

.home-cta__title {
  margin: 0 0 0.4rem;
  font-family: "Fraunces", "Times New Roman", serif;
  font-size: clamp(1.55rem, 3vw, 2rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.15;
}

.home-cta__text {
  margin: 0;
  max-width: 28rem;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.98rem;
  line-height: 1.5;
  color: rgb(var(--v-theme-on-surface) / 0.68);
}

.home-cta__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}

.home-cta__actions .v-btn {
  font-family: "Outfit", system-ui, sans-serif !important;
  font-weight: 600 !important;
  text-transform: none !important;
}

.home-cta__ghost {
  border-color: rgb(var(--v-theme-primary) / 0.35) !important;
}

@media (max-width: 700px) {
  .home-cta__inner {
    padding: 1.35rem 1.15rem;
  }

  .home-cta__actions {
    width: 100%;
  }

  .home-cta__actions .v-btn {
    flex: 1;
  }
}
</style>
