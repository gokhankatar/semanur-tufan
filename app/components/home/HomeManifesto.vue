<template>
  <section class="home-manifesto">
    <div class="home-manifesto__inner">
      <p class="home-manifesto__eyebrow">{{ t("manifesto.eyebrow") }}</p>
      <h2 class="home-manifesto__title">
        {{ t("manifesto.titleBefore") }}
        <em>{{ t("manifesto.titleEm") }}</em>
      </h2>
      <p class="home-manifesto__text">
        {{ t("manifesto.text") }}
      </p>
      <div class="home-manifesto__actions">
        <v-btn
          to="/dergiler"
          color="primary"
          variant="flat"
          rounded="lg"
          prepend-icon="mdi-book-open-page-variant-outline"
        >
          {{ t("manifesto.seeJournals") }}
        </v-btn>
        <v-btn
          to="/eser-gonder"
          variant="outlined"
          rounded="lg"
          prepend-icon="mdi-fountain-pen-tip"
          class="home-manifesto__ghost"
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
.home-manifesto {
  position: relative;
  isolation: isolate;
  margin: 1rem 0;
  padding: 3.5rem 1.25rem;
  overflow: hidden;
  background:
    radial-gradient(ellipse 70% 80% at 15% 20%, rgb(120 145 210 / 0.22) 0%, transparent 55%),
    radial-gradient(ellipse 50% 60% at 90% 80%, rgb(105 240 174 / 0.08) 0%, transparent 55%),
    linear-gradient(165deg, #0b1528 0%, #121f38 55%, #182746 100%);
  color: #f2efe8;
}

.v-theme--light .home-manifesto {
  background:
    radial-gradient(ellipse 70% 80% at 15% 20%, rgb(120 145 210 / 0.2) 0%, transparent 55%),
    linear-gradient(165deg, #eef3fb 0%, #d7e1f2 100%);
  color: #14203a;
}

.home-manifesto__inner {
  position: relative;
  z-index: 1;
  max-width: 40rem;
  margin: 0 auto;
  text-align: center;
}

.home-manifesto__eyebrow {
  margin: 0 0 0.85rem;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: rgb(186 200 235 / 0.9);
}

.v-theme--light .home-manifesto__eyebrow {
  color: #4a5f9a;
}

.home-manifesto__title {
  margin: 0 0 1rem;
  font-family: "Fraunces", "Times New Roman", serif;
  font-size: clamp(2rem, 4.5vw, 3rem);
  font-weight: 800;
  letter-spacing: -0.035em;
  line-height: 1.1;
}

.home-manifesto__title em {
  display: block;
  font-style: italic;
  font-weight: 600;
  color: #bac8eb;
}

.v-theme--light .home-manifesto__title em {
  color: #4a5f9a;
}

.home-manifesto__text {
  margin: 0 auto 1.5rem;
  max-width: 34rem;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 1.05rem;
  line-height: 1.6;
  color: rgb(242 239 232 / 0.8);
}

.v-theme--light .home-manifesto__text {
  color: rgb(20 32 58 / 0.72);
}

.home-manifesto__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.7rem;
}

.home-manifesto__actions .v-btn {
  font-family: "Outfit", system-ui, sans-serif !important;
  font-weight: 600 !important;
  text-transform: none !important;
}

.home-manifesto__ghost {
  color: #f2efe8 !important;
  border-color: rgb(242 239 232 / 0.35) !important;
  background: rgb(7 16 24 / 0.25) !important;
}

.v-theme--light .home-manifesto__ghost {
  color: #14203a !important;
  border-color: rgb(20 32 58 / 0.25) !important;
  background: rgb(255 255 255 / 0.45) !important;
}
</style>
