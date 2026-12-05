<template>
  <v-menu
    v-model="open"
    location="bottom end"
    :offset="8"
    transition="fade-transition"
  >
    <template #activator="{ props: menuProps }">
      <v-btn
        v-bind="menuProps"
        :icon="themeIcon"
        variant="text"
        :ripple="false"
        :size="size"
        :title="`${t('theme.title')}: ${themeLabelTranslated}`"
        :aria-label="t('theme.current', { label: themeLabelTranslated })"
        :aria-expanded="open"
        aria-haspopup="menu"
        class="theme-toggle"
      />
    </template>

    <v-list
      class="theme-toggle__menu"
      density="compact"
      nav
      role="menu"
      :aria-label="t('theme.select')"
    >
      <v-list-item
        v-for="opt in themeOptions"
        :key="opt.value"
        :active="preference === opt.value"
        :prepend-icon="opt.icon"
        :title="opt.label"
        role="menuitemradio"
        :aria-checked="preference === opt.value"
        rounded="lg"
        @click="select(opt.value)"
      />
    </v-list>
  </v-menu>
</template>

<script setup lang="ts">
import type { ThemePreference } from "~/composables/useThemePreference";

withDefaults(
  defineProps<{
    size?: string | number;
  }>(),
  { size: "default" },
);

const open = ref(false);
const { preference, setPreference, themeIcon } = useThemePreference();
const { t, locale } = useAppLocale();

const themeOptions = computed(() => {
  void locale.value;
  return [
    { value: "system" as const, label: t("theme.system"), icon: "mdi-theme-light-dark" },
    { value: "dark" as const, label: t("theme.dark"), icon: "mdi-weather-night" },
    { value: "light" as const, label: t("theme.light"), icon: "mdi-weather-sunny" },
  ];
});

const themeLabelTranslated = computed(() => {
  if (preference.value === "system") return t("theme.system");
  if (preference.value === "dark") return t("theme.dark");
  return t("theme.light");
});

const select = (value: ThemePreference) => {
  setPreference(value);
  open.value = false;
};
</script>

<style scoped>
.theme-toggle__menu {
  min-width: 148px;
  padding: 0.35rem;
  border-radius: 12px !important;
  border: 1px solid rgb(var(--v-theme-on-surface) / 0.1);
  background: rgb(var(--v-theme-surface)) !important;
}

.theme-toggle__menu :deep(.v-list-item-title) {
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.9rem;
  font-weight: 600;
}

.theme-toggle__menu :deep(.v-list-item--active) {
  color: rgb(var(--v-theme-primary));
}
</style>
