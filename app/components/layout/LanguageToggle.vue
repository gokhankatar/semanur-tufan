<template>
  <v-menu
    v-model="open"
    location="bottom end"
    :offset="8"
    transition="fade-transition"
  >
    <template #activator="{ props: menuProps }">
      <button
        v-bind="menuProps"
        type="button"
        class="lang-toggle"
        :class="{ 'lang-toggle--compact': compact }"
        :title="t('lang.current', { label: t(currentOption.labelKey) })"
        :aria-label="t('lang.current', { label: `${t(currentOption.labelKey)} — ${currentOption.short}` })"
        :aria-expanded="open"
        aria-haspopup="menu"
      >
        <img
          class="lang-toggle__flag"
          :src="currentOption.flag"
          :srcset="`${currentOption.flag2x} 2x`"
          :alt="t(currentOption.labelKey)"
          width="20"
          height="14"
          loading="lazy"
          decoding="async"
        />
        <span class="lang-toggle__meta">
          <span class="lang-toggle__name">{{ t(currentOption.labelKey) }}</span>
          <span class="lang-toggle__code">{{ currentOption.short }}</span>
        </span>
        <v-icon icon="mdi-chevron-down" size="16" class="lang-toggle__chevron" />
      </button>
    </template>

    <v-list
      class="lang-toggle__menu"
      density="compact"
      nav
      role="menu"
      :aria-label="t('lang.select')"
    >
      <v-list-item
        v-for="opt in options"
        :key="opt.code"
        :active="locale === opt.code"
        role="menuitemradio"
        :aria-checked="locale === opt.code"
        rounded="lg"
        @click="select(opt.code)"
      >
        <template #prepend>
          <img
            class="lang-toggle__menu-flag"
            :src="opt.flag"
            :srcset="`${opt.flag2x} 2x`"
            :alt="t(opt.labelKey)"
            width="22"
            height="16"
            loading="lazy"
            decoding="async"
          />
        </template>
        <v-list-item-title>
          {{ t(opt.labelKey) }}
          <span class="lang-toggle__menu-code">— {{ opt.short }}</span>
        </v-list-item-title>
      </v-list-item>
    </v-list>
  </v-menu>
</template>

<script setup lang="ts">
import type { LocaleCode } from "~/composables/useAppLocale";

withDefaults(
  defineProps<{
    compact?: boolean;
  }>(),
  { compact: false },
);

const open = ref(false);
const { locale, setLocale, t, currentOption, options } = useAppLocale();

const select = (code: LocaleCode) => {
  setLocale(code);
  open.value = false;
};
</script>

<style scoped>
.lang-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.35rem 0.55rem 0.35rem 0.4rem;
  border: 1px solid rgb(var(--v-theme-on-surface) / 0.12);
  border-radius: 12px;
  background: rgb(var(--v-theme-on-surface) / 0.04);
  color: rgb(var(--v-theme-on-surface));
  cursor: pointer;
  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    transform 0.2s ease;
}

.lang-toggle:hover {
  background: rgb(var(--v-theme-on-surface) / 0.08);
  border-color: rgb(var(--v-theme-primary) / 0.35);
}

.lang-toggle__flag {
  display: block;
  width: 20px;
  height: 14px;
  object-fit: cover;
  border-radius: 3px;
  box-shadow: 0 0 0 1px rgb(var(--v-theme-on-surface) / 0.12);
  flex-shrink: 0;
}

.lang-toggle__meta {
  display: flex;
  align-items: baseline;
  gap: 0.35rem;
  min-width: 0;
}

.lang-toggle__name {
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.82rem;
  font-weight: 650;
  letter-spacing: -0.01em;
  white-space: nowrap;
}

.lang-toggle__code {
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: rgb(var(--v-theme-on-surface) / 0.55);
}

.lang-toggle__chevron {
  opacity: 0.55;
  flex-shrink: 0;
}

.lang-toggle--compact .lang-toggle__name {
  display: none;
}

.lang-toggle__menu {
  min-width: 176px;
  padding: 0.35rem;
  border-radius: 12px !important;
  border: 1px solid rgb(var(--v-theme-on-surface) / 0.1);
  background: rgb(var(--v-theme-surface)) !important;
}

.lang-toggle__menu-flag {
  display: block;
  width: 22px;
  height: 16px;
  object-fit: cover;
  border-radius: 3px;
  margin-inline-end: 0.35rem;
  box-shadow: 0 0 0 1px rgb(var(--v-theme-on-surface) / 0.12);
}

.lang-toggle__menu :deep(.v-list-item-title) {
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.9rem;
  font-weight: 600;
}

.lang-toggle__menu-code {
  color: rgb(var(--v-theme-on-surface) / 0.5);
  font-weight: 600;
}

.lang-toggle__menu :deep(.v-list-item--active) {
  color: rgb(var(--v-theme-primary));
}
</style>
