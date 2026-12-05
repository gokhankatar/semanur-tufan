<template>
  <header class="navbar" :class="{ 'navbar--scrolled': isScrolled }">
    <div class="navbar__inner">
      <NuxtLink to="/" class="navbar__logo">
        <img
          src="/images/logo_small.png"
          :alt="t('brand.name')"
          class="navbar__logo-img rounded-lg"
        />
        <span v-if="!display.xs.value" class="navbar__logo-text">{{ t("brand.name") }}</span>
      </NuxtLink>

      <nav v-if="!display.mdAndDown.value" class="navbar__center">
        <div class="navbar__nav-list">
          <NuxtLink
            to="/"
            class="navbar__nav-link"
            :class="{ 'navbar__nav-link--active': route.path === '/' && route.hash !== '#hakkimizda' }"
          >
            <v-icon icon="mdi-home" size="small" />
            <span>{{ t("nav.home") }}</span>
          </NuxtLink>
          <NuxtLink
            to="/#hakkimizda"
            class="navbar__nav-link"
            :class="{ 'navbar__nav-link--active': isHakkimizdaNavActive }"
          >
            <v-icon icon="mdi-information-variant" size="small" />
            <span>{{ t("nav.about") }}</span>
          </NuxtLink>
          <NuxtLink
            to="/dergiler"
            class="navbar__nav-link"
            :class="{ 'navbar__nav-link--active': route.path === '/dergiler' }"
          >
            <v-icon icon="mdi-book-open-variant" size="small" />
            <span>{{ t("nav.journals") }}</span>
          </NuxtLink>
          <NuxtLink
            to="/bloglar"
            class="navbar__nav-link"
            :class="{ 'navbar__nav-link--active': route.path === '/bloglar' }"
          >
            <v-icon icon="mdi-post" size="small" />
            <span>{{ t("nav.blogs") }}</span>
          </NuxtLink>
          <NuxtLink
            to="/calismalar"
            class="navbar__nav-link"
            :class="{ 'navbar__nav-link--active': route.path === '/calismalar' }"
          >
            <v-icon icon="mdi-briefcase" size="small" />
            <span>{{ t("nav.works") }}</span>
          </NuxtLink>
        </div>
      </nav>

      <div class="navbar__actions d-flex align-center ga-2">
        <LayoutLanguageToggle
          v-if="display.mdAndDown.value"
          compact
          class="navbar__lang-mobile"
        />
        <LayoutThemeToggle
          v-if="display.mdAndDown.value"
          size="small"
          class="navbar__theme-mobile"
        />
        <v-btn
          v-if="display.mdAndDown.value"
          :icon="mobileMenuOpen ? 'mdi-close' : 'mdi-menu'"
          variant="text"
          :ripple="false"
          :aria-label="mobileMenuOpen ? t('nav.menuClose') : t('nav.menuOpen')"
          class="navbar__menu-btn"
          @click="mobileMenuOpen = !mobileMenuOpen"
        />
        <template v-if="!display.mdAndDown.value">
          <LayoutLanguageToggle />
          <LayoutThemeToggle />
          <NuxtLink to="/abone-ol" class="abone-cta" :aria-label="t('subscribeCta.aria')">
            <span class="abone-cta__glow" aria-hidden="true" />
            <span class="abone-cta__icon" aria-hidden="true">
              <v-icon icon="mdi-email-newsletter" size="18" />
            </span>
            <span class="abone-cta__copy">
              <span class="abone-cta__eyebrow">{{ t("subscribeCta.eyebrow") }}</span>
              <span class="abone-cta__label">{{ t("subscribeCta.label") }}</span>
            </span>
            <span class="abone-cta__arrow" aria-hidden="true">
              <v-icon icon="mdi-arrow-right" size="16" />
            </span>
          </NuxtLink>
        </template>
      </div>
    </div>

    <Teleport to="body">
      <Transition name="mobile-menu">
        <div
          v-if="display.mdAndDown.value && mobileMenuOpen"
          class="mobile-menu"
          role="dialog"
          aria-modal="true"
          :aria-label="t('nav.menuOpen')"
          @click.self="mobileMenuOpen = false"
        >
          <div class="mobile-menu__top-left">
            <LayoutLanguageToggle compact />
            <LayoutThemeToggle size="large" />
          </div>
          <v-btn
            icon="mdi-close"
            variant="text"
            :ripple="false"
            size="large"
            class="mobile-menu__close"
            :aria-label="t('nav.menuClose')"
            @click="mobileMenuOpen = false"
          />
          <div class="mobile-menu__content">
            <nav class="mobile-menu__nav">
              <NuxtLink
                to="/"
                class="mobile-menu__link"
                :class="{ 'mobile-menu__link--active': route.path === '/' && route.hash !== '#hakkimizda' }"
                @click="mobileMenuOpen = false"
              >
                <v-icon icon="mdi-home" size="large" />
                <span>{{ t("nav.home") }}</span>
              </NuxtLink>
              <NuxtLink
                to="/#hakkimizda"
                class="mobile-menu__link"
                :class="{ 'mobile-menu__link--active': isHakkimizdaNavActive }"
                @click="mobileMenuOpen = false"
              >
                <v-icon icon="mdi-information-variant" size="large" />
                <span>{{ t("nav.about") }}</span>
              </NuxtLink>
              <NuxtLink
                to="/dergiler"
                class="mobile-menu__link"
                :class="{ 'mobile-menu__link--active': route.path === '/dergiler' }"
                @click="mobileMenuOpen = false"
              >
                <v-icon icon="mdi-book-open-variant" size="large" />
                <span>{{ t("nav.journals") }}</span>
              </NuxtLink>
              <NuxtLink
                to="/bloglar"
                class="mobile-menu__link"
                :class="{ 'mobile-menu__link--active': route.path === '/bloglar' }"
                @click="mobileMenuOpen = false"
              >
                <v-icon icon="mdi-post" size="large" />
                <span>{{ t("nav.blogs") }}</span>
              </NuxtLink>
              <NuxtLink
                to="/calismalar"
                class="mobile-menu__link"
                :class="{ 'mobile-menu__link--active': route.path === '/calismalar' }"
                @click="mobileMenuOpen = false"
              >
                <v-icon icon="mdi-briefcase" size="large" />
                <span>{{ t("nav.works") }}</span>
              </NuxtLink>
            </nav>

            <div class="mobile-menu__actions">
              <NuxtLink
                to="/abone-ol"
                class="abone-cta abone-cta--block"
                :aria-label="t('subscribeCta.aria')"
                @click="mobileMenuOpen = false"
              >
                <span class="abone-cta__glow" aria-hidden="true" />
                <span class="abone-cta__icon" aria-hidden="true">
                  <v-icon icon="mdi-email-newsletter" size="20" />
                </span>
                <span class="abone-cta__copy">
                  <span class="abone-cta__eyebrow">{{ t("subscribeCta.eyebrow") }}</span>
                  <span class="abone-cta__label">{{ t("subscribeCta.label") }}</span>
                </span>
                <span class="abone-cta__arrow" aria-hidden="true">
                  <v-icon icon="mdi-arrow-right" size="18" />
                </span>
              </NuxtLink>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </header>
</template>

<script setup lang="ts">
const display = useDisplay();
const route = useRoute();
const { t } = useAppLocale();
const mobileMenuOpen = ref(false);
const isScrolled = ref(false);

const isHakkimizdaNavActive = computed(
  () =>
    route.path.startsWith("/hakkimizda") ||
    (route.path === "/" && route.hash === "#hakkimizda"),
);

const handleScroll = () => {
  isScrolled.value = typeof window !== "undefined" && window.scrollY > 10;
};

onMounted(() => {
  if (typeof window !== "undefined") {
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
  }
});

watch(mobileMenuOpen, (open) => {
  if (typeof document !== "undefined") {
    document.body.style.overflow = open ? "hidden" : "";
  }
});

onBeforeUnmount(() => {
  if (typeof window !== "undefined") {
    window.removeEventListener("scroll", handleScroll);
  }
  if (typeof document !== "undefined") {
    document.body.style.overflow = "";
  }
});
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  transition: background 0.3s ease, backdrop-filter 0.3s ease, box-shadow 0.3s ease;
}

.navbar--scrolled {
  background: rgb(var(--v-theme-surface, 33 33 33) / 0.7);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  box-shadow: 0 1px 0 rgb(255 255 255 / 0.06);
}

.v-theme--light .navbar--scrolled {
  background: rgb(var(--v-theme-surface, 255 255 255) / 0.8);
  box-shadow: 0 1px 0 rgb(0 0 0 / 0.06);
}

.navbar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0.75rem 1.25rem;
  min-height: 64px;
}

.navbar__logo {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  text-decoration: none;
  color: inherit;
  flex-shrink: 0;
}

.navbar__logo-img {
  width: 36px;
  height: 36px;
  object-fit: cover;
}

.navbar__logo-text {
  font-family: "Fraunces", "Times New Roman", serif;
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #f2efe8;
}

.v-theme--light .navbar__logo-text {
  color: #14203a;
}

.navbar__center {
  flex: 1;
  display: flex;
  justify-content: center;
}

.navbar__nav-list {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.navbar__nav-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.5rem 0.85rem;
  border-radius: 10px;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.9rem;
  font-weight: 600;
  color: rgb(242 239 232 / 0.78);
  text-decoration: none;
  transition: background 0.2s ease, color 0.2s ease;
}

.v-theme--light .navbar__nav-link {
  color: rgb(20 32 58 / 0.72);
}

.navbar__nav-link:hover {
  color: #f2efe8;
  background: rgb(255 255 255 / 0.06);
}

.v-theme--light .navbar__nav-link:hover {
  color: #14203a;
  background: rgb(20 32 58 / 0.05);
}

.navbar__nav-link--active {
  color: rgb(var(--v-theme-primary, 105 240 174));
}

.v-theme--light .navbar__nav-link--active {
  color: rgb(var(--v-theme-primary, 105 240 174));
}

.navbar__actions {
  flex-shrink: 0;
}

.navbar__menu-btn {
  margin-inline-start: auto;
}

.abone-cta {
  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.45rem 0.85rem 0.45rem 0.5rem;
  border-radius: 14px;
  text-decoration: none;
  color: #071018;
  background: linear-gradient(135deg, #8ff5c4 0%, #69f0ae 42%, #4de0a0 100%);
  border: 1px solid rgb(255 255 255 / 0.28);
  box-shadow:
    0 1px 0 rgb(255 255 255 / 0.35) inset,
    0 8px 22px rgb(105 240 174 / 0.22);
  overflow: hidden;
  transition:
    transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.25s ease;
}

.abone-cta__glow {
  position: absolute;
  inset: 0;
  z-index: 0;
  background: linear-gradient(
    105deg,
    transparent 35%,
    rgb(255 255 255 / 0.45) 48%,
    transparent 62%
  );
  transform: translateX(-120%);
  pointer-events: none;
}

.abone-cta:hover {
  transform: translateY(-2px);
  box-shadow:
    0 1px 0 rgb(255 255 255 / 0.4) inset,
    0 12px 28px rgb(105 240 174 / 0.32);
}

.abone-cta:hover .abone-cta__glow {
  animation: aboneSheen 0.85s ease;
}

.abone-cta:hover .abone-cta__arrow {
  transform: translateX(3px);
}

.abone-cta:active {
  transform: translateY(0);
}

.abone-cta__icon {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  border-radius: 10px;
  background: rgb(7 16 24 / 0.12);
  color: #071018;
  flex-shrink: 0;
}

.abone-cta__copy {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.05rem;
  line-height: 1.1;
}

.abone-cta__eyebrow {
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgb(7 16 24 / 0.62);
}

.abone-cta__label {
  font-family: "Fraunces", "Times New Roman", serif;
  font-size: 0.98rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #071018;
}

.abone-cta__arrow {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  margin-left: 0.15rem;
  color: rgb(7 16 24 / 0.7);
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.abone-cta--block {
  width: 100%;
  justify-content: flex-start;
  padding: 0.85rem 1rem 0.85rem 0.7rem;
  border-radius: 16px;
}

.abone-cta--block .abone-cta__icon {
  width: 2.4rem;
  height: 2.4rem;
  border-radius: 12px;
}

.abone-cta--block .abone-cta__label {
  font-size: 1.15rem;
}

.abone-cta--block .abone-cta__arrow {
  margin-left: auto;
}

.v-theme--light .abone-cta {
  background: linear-gradient(135deg, #4d6fff 0%, #3156fa 48%, #2746d4 100%);
  color: #f7f8ff;
  border-color: rgb(255 255 255 / 0.22);
  box-shadow:
    0 1px 0 rgb(255 255 255 / 0.25) inset,
    0 8px 22px rgb(49 86 250 / 0.28);
}

.v-theme--light .abone-cta:hover {
  box-shadow:
    0 1px 0 rgb(255 255 255 / 0.3) inset,
    0 12px 28px rgb(49 86 250 / 0.36);
}

.v-theme--light .abone-cta__icon {
  background: rgb(255 255 255 / 0.16);
  color: #f7f8ff;
}

.v-theme--light .abone-cta__eyebrow {
  color: rgb(247 248 255 / 0.72);
}

.v-theme--light .abone-cta__label,
.v-theme--light .abone-cta__arrow {
  color: #f7f8ff;
}

@keyframes aboneSheen {
  from {
    transform: translateX(-120%);
  }
  to {
    transform: translateX(120%);
  }
}

.mobile-menu {
  position: fixed;
  inset: 0;
  z-index: 1100;
  background: rgb(var(--v-theme-surface, 33 33 33));
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem;
  padding-top: 4rem;
  overflow-y: auto;
}

.mobile-menu__top-left {
  position: absolute;
  top: 1rem;
  left: 1rem;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.mobile-menu__close {
  position: absolute !important;
  top: 1rem;
  right: 1rem;
  z-index: 10;
}

.mobile-menu__content {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  width: 100%;
  max-width: 380px;
  flex: 1;
  gap: 0;
  position: relative;
  z-index: 1;
}

.mobile-menu__nav {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: auto;
  padding-top: 1rem;
}

.mobile-menu__link {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 1rem;
  width: 100%;
  padding: 1.25rem 1.5rem;
  font-size: 1.125rem;
  font-weight: 600;
  color: rgb(var(--v-theme-on-surface, 209 209 209));
  text-decoration: none;
  border-radius: 16px;
  opacity: 0.95;
  transition: all 0.2s ease;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.v-theme--light .mobile-menu__link {
  background: rgba(0, 0, 0, 0.03);
  border-color: rgba(0, 0, 0, 0.08);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.mobile-menu__link:hover {
  opacity: 1;
  background: rgba(255, 255, 255, 0.08);
  transform: translateY(-1px);
}

.v-theme--light .mobile-menu__link:hover {
  background: rgba(0, 0, 0, 0.05);
}

.mobile-menu__link--active {
  color: rgb(var(--v-theme-primary, 105 240 174));
  border-color: rgb(var(--v-theme-primary, 105 240 174) / 0.35);
}

.v-theme--light .mobile-menu__link--active {
  color: rgb(var(--v-theme-primary, 105 240 174));
}

.mobile-menu__actions {
  margin-top: 2rem;
  padding-bottom: 1rem;
}

.v-theme--light .mobile-menu__actions {
  border-top: none;
}

.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: opacity 0.25s ease;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
}
</style>
