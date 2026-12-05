<template>
  <footer class="site-footer">
    <div class="site-footer__inner">
      <div class="site-footer__brand">
        <NuxtLink to="/" class="site-footer__name">{{ t("brand.name") }}</NuxtLink>
        <span class="site-footer__tagline">{{ t("brand.tagline") }}</span>
      </div>

      <nav class="site-footer__nav" :aria-label="t('nav.footerNav')">
        <NuxtLink to="/hakkimizda" class="site-footer__link">{{ t("nav.about") }}</NuxtLink>
        <NuxtLink to="/dergiler" class="site-footer__link">{{ t("nav.journals") }}</NuxtLink>
        <NuxtLink to="/bloglar" class="site-footer__link">{{ t("nav.blogs") }}</NuxtLink>
        <NuxtLink to="/calismalar" class="site-footer__link">{{ t("nav.works") }}</NuxtLink>
        <NuxtLink to="/eser-gonder" class="site-footer__link">{{ t("nav.submit") }}</NuxtLink>
        <NuxtLink to="/abone-ol" class="site-footer__link">{{ t("nav.subscribe") }}</NuxtLink>
        <NuxtLink to="/#iletisim" class="site-footer__link">{{ t("nav.contact") }}</NuxtLink>
      </nav>

      <div class="site-footer__social">
        <v-btn
          href="https://x.com/gokgerdandergi?s=11"
          target="_blank"
          rel="noopener noreferrer"
          icon="mdi-twitter"
          variant="text"
          color="primary"
          size="small"
          aria-label="X (Twitter)"
        />
        <v-btn
          href="https://www.instagram.com/gokgerdandergisi"
          target="_blank"
          rel="noopener noreferrer"
          icon="mdi-instagram"
          variant="text"
          color="primary"
          size="small"
          aria-label="Instagram"
        />
        <v-btn
          :href="`mailto:${config.public.adminEmail}`"
          icon="mdi-email-outline"
          variant="text"
          color="primary"
          size="small"
          :aria-label="config.public.adminEmail"
        />
      </div>
      <p class="site-footer__copy">
        {{ config.public.adminEmail }} · © {{ new Date().getFullYear() }} {{ t("brand.name") }}
      </p>
    </div>
  </footer>
</template>

<script setup lang="ts">
const config = useRuntimeConfig();
const { t } = useAppLocale();
</script>

<style scoped>
.site-footer {
  margin-top: auto;
  padding: 2.75rem 1.5rem 2rem;
  background: rgb(var(--v-theme-surface));
  border-top: 1px solid rgb(var(--v-theme-primary) / 0.18);
}

.site-footer__inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.15rem;
  text-align: center;
}

.site-footer__brand {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.site-footer__name {
  font-family: "Fraunces", "Times New Roman", serif;
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: rgb(var(--v-theme-on-surface));
  text-decoration: none;
}

.site-footer__tagline {
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.85rem;
  color: rgb(var(--v-theme-on-surface) / 0.6);
}

.site-footer__nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.35rem 1rem;
}

.site-footer__link {
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.9rem;
  font-weight: 600;
  color: rgb(var(--v-theme-primary));
  text-decoration: none;
}

.site-footer__link:hover {
  text-decoration: underline;
}

.site-footer__social {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
}

.site-footer__copy {
  margin: 0;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.75rem;
  color: rgb(var(--v-theme-on-surface) / 0.55);
}
</style>
