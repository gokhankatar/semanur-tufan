<template>
  <Transition name="loading-fade">
    <div
      v-if="visible"
      class="loading"
      :class="{ 'loading--light': isLight }"
      role="status"
      aria-live="polite"
      :aria-label="t('common.loading')"
    >
      <div class="loading__sky" aria-hidden="true" />
      <div class="loading__glow" aria-hidden="true" />

      <div class="loading__content">
        <div class="loading__mark">
          <div class="loading__ring" aria-hidden="true" />
          <img
            src="/images/logo_small.png"
            alt=""
            class="loading__logo"
            width="88"
            height="88"
          />
        </div>

        <div class="loading__brand">
          <span class="loading__name">{{ t("brand.short") }}</span>
          <span class="loading__sub">{{ t("hero.titleSub") }}</span>
        </div>

        <div class="loading__progress" aria-hidden="true">
          <span class="loading__progress-bar" />
        </div>

        <p class="loading__text">{{ t("common.loading") }}</p>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
const { t, initLocale } = useAppLocale();
const visible = ref(true);
const isLight = ref(false);

onMounted(() => {
  initLocale();
  const saved = localStorage.getItem("semanur-tufan-theme");
  if (saved === "light") {
    isLight.value = true;
  } else if (saved === "dark") {
    isLight.value = false;
  } else {
    isLight.value = !window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  setTimeout(() => {
    visible.value = false;
  }, 900);
});
</script>

<style scoped>
.loading {
  --ink: #0b1528;
  --cream: #f2efe8;
  --sky: #7f93d0;
  --mint: #69f0ae;

  position: fixed;
  inset: 0;
  z-index: 9999;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: var(--ink);
  color: var(--cream);
}

.loading--light {
  --ink: #e8eef8;
  --cream: #14203a;
  --sky: #5f78c4;
  background: #e8eef8;
}

.loading__sky {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 55% 45% at 50% 42%, rgb(127 147 208 / 0.28) 0%, transparent 68%),
    radial-gradient(ellipse 40% 30% at 20% 80%, rgb(105 240 174 / 0.08) 0%, transparent 70%),
    linear-gradient(165deg, #0b1528 0%, #121f38 55%, #182746 100%);
}

.loading--light .loading__sky {
  background:
    radial-gradient(ellipse 55% 45% at 50% 42%, rgb(127 147 208 / 0.3) 0%, transparent 68%),
    linear-gradient(165deg, #eef2fa 0%, #dce5f5 55%, #cdd8ef 100%);
}

.loading__glow {
  position: absolute;
  width: min(70vw, 420px);
  height: min(70vw, 420px);
  border-radius: 50%;
  background: radial-gradient(circle, rgb(127 147 208 / 0.22) 0%, transparent 70%);
  filter: blur(20px);
  animation: glowPulse 2.4s ease-in-out infinite;
}

.loading__content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.15rem;
  padding: 1.5rem;
  animation: contentIn 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.loading__mark {
  position: relative;
  width: 112px;
  height: 112px;
  display: grid;
  place-items: center;
}

.loading__ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 1.5px solid rgb(186 200 235 / 0.25);
  border-top-color: var(--mint);
  border-right-color: rgb(127 147 208 / 0.7);
  animation: ringSpin 1.1s linear infinite;
}

.loading--light .loading__ring {
  border-color: rgb(20 32 58 / 0.12);
  border-top-color: #3156fa;
  border-right-color: rgb(95 120 196 / 0.65);
}

.loading__logo {
  width: 72px;
  height: 72px;
  object-fit: contain;
  border-radius: 50%;
  background: rgb(255 255 255 / 0.92);
  padding: 6px;
  box-shadow: 0 12px 32px rgb(0 0 0 / 0.25);
  animation: logoBreath 2.2s ease-in-out infinite;
}

.loading--light .loading__logo {
  box-shadow: 0 12px 28px rgb(20 32 58 / 0.12);
}

.loading__brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.1rem;
  text-align: center;
}

.loading__name {
  font-family: "Fraunces", "Times New Roman", serif;
  font-size: clamp(1.85rem, 4vw, 2.35rem);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1;
}

.loading__sub {
  font-family: "Fraunces", "Times New Roman", serif;
  font-size: 1.05rem;
  font-weight: 500;
  font-style: italic;
  letter-spacing: -0.01em;
  color: rgb(186 200 235 / 0.95);
}

.loading--light .loading__sub {
  color: #4a5f9a;
}

.loading__progress {
  width: 132px;
  height: 2px;
  margin-top: 0.15rem;
  border-radius: 999px;
  background: rgb(255 255 255 / 0.12);
  overflow: hidden;
}

.loading--light .loading__progress {
  background: rgb(20 32 58 / 0.12);
}

.loading__progress-bar {
  display: block;
  width: 40%;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, transparent, var(--mint), transparent);
  animation: progressSlide 1.15s ease-in-out infinite;
}

.loading--light .loading__progress-bar {
  background: linear-gradient(90deg, transparent, #3156fa, transparent);
}

.loading__text {
  margin: 0;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: rgb(242 239 232 / 0.62);
}

.loading--light .loading__text {
  color: rgb(20 32 58 / 0.55);
}

@keyframes ringSpin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes logoBreath {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.04);
  }
}

@keyframes glowPulse {
  0%,
  100% {
    transform: scale(1);
    opacity: 0.75;
  }
  50% {
    transform: scale(1.08);
    opacity: 1;
  }
}

@keyframes progressSlide {
  0% {
    transform: translateX(-120%);
  }
  100% {
    transform: translateX(320%);
  }
}

@keyframes contentIn {
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.loading-fade-enter-active {
  transition: opacity 0.35s ease;
}

.loading-fade-leave-active {
  transition: opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1), transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.loading-fade-enter-from,
.loading-fade-leave-to {
  opacity: 0;
}

.loading-fade-leave-to {
  transform: scale(1.015);
}

@media (prefers-reduced-motion: reduce) {
  .loading__ring,
  .loading__logo,
  .loading__glow,
  .loading__progress-bar,
  .loading__content {
    animation: none !important;
  }
}
</style>
