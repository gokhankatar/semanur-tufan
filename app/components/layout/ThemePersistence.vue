<template>
  <div v-show="false" />
</template>

<script setup lang="ts">
const { init: initTheme } = useThemePreference();
const { initLocale } = useAppLocale();

onMounted(() => {
  initTheme();
  initLocale();
});
</script>
