<template>
  <NuxtLink
    :to="`/dergi/${journal.id}`"
    class="journal-card"
    :class="{
      'journal-card--mobile': isMobile,
      'journal-card--hovered': isHovered,
      'journal-card--empty': !journal.journal_cover_img,
    }"
    @mouseenter="setHover(!isMobile)"
    @mouseleave="setHover(false)"
    @focusin="setHover(!isMobile)"
    @focusout="setHover(false)"
  >
    <div class="journal-card__frame">
      <div class="journal-card__media">
        <v-img
          v-if="journal.journal_cover_img"
          :src="journal.journal_cover_img"
          :alt="journal.journal_title"
          cover
          class="journal-card__img"
        >
          <template #placeholder>
            <div class="journal-card__skeleton">
              <v-progress-circular indeterminate size="28" width="2" color="primary" />
            </div>
          </template>
        </v-img>
        <div v-else class="journal-card__placeholder">
          <span class="journal-card__placeholder-volume">{{ journal.journal_volume_number }}</span>
          <span class="journal-card__placeholder-label">Kapak yakında</span>
        </div>

        <div class="journal-card__shine" aria-hidden="true" />
        <div class="journal-card__scrim" aria-hidden="true" />

        <div class="journal-card__top">
          <span class="journal-card__volume">Sayı {{ journal.journal_volume_number }}</span>
          <div class="journal-card__top-actions">
            <span class="journal-card__views" :title="`${journal.view_count ?? 0} görüntülenme`">
              <v-icon icon="mdi-eye-outline" size="14" />
              {{ journal.view_count ?? 0 }}
            </span>
            <button
              v-if="journal.pdf_url"
              type="button"
              class="journal-card__download"
              title="PDF indir"
              aria-label="PDF indir"
              @click.prevent.stop="openPdf"
            >
              <v-icon icon="mdi-download" size="16" />
              <span class="journal-card__download-text">İndir</span>
            </button>
          </div>
        </div>

        <div v-if="!isMobile" class="journal-card__body">
          <p class="journal-card__publisher">{{ journal.publisher_name }}</p>
          <h3 class="journal-card__title">{{ truncatedTitle }}</h3>
          <p v-if="journal.journal_summary" class="journal-card__summary">
            {{ journal.journal_summary }}
          </p>
          <div
            v-if="journal.journal_keywords?.length"
            class="journal-card__keywords"
          >
            <span
              v-for="kw in journal.journal_keywords.slice(0, 3)"
              :key="kw"
              class="journal-card__tag"
            >
              {{ kw }}
            </span>
          </div>
          <span class="journal-card__cta">
            Oku
            <v-icon icon="mdi-arrow-right" size="16" />
          </span>
        </div>
      </div>
    </div>

    <div v-if="isMobile" class="journal-card__meta">
      <div class="journal-card__meta-row">
        <span class="journal-card__volume journal-card__volume--meta">
          Sayı {{ journal.journal_volume_number }}
        </span>
        <span class="journal-card__views journal-card__views--meta">
          <v-icon icon="mdi-eye-outline" size="13" />
          {{ journal.view_count ?? 0 }}
        </span>
      </div>
      <h3 class="journal-card__title journal-card__title--meta">{{ truncatedTitle }}</h3>
      <p class="journal-card__publisher journal-card__publisher--meta">
        {{ journal.publisher_name }}
      </p>
      <button
        v-if="journal.pdf_url"
        type="button"
        class="journal-card__download journal-card__download--meta"
        @click.prevent.stop="openPdf"
      >
        <v-icon icon="mdi-download" size="15" />
        PDF İndir
      </button>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { Journal } from "~/interfaces";

const display = useDisplay();

const props = defineProps<{
  journal: Journal;
}>();

const TITLE_MAX_LENGTH = 52;
const isMobile = computed(() => display.smAndDown.value);

const truncatedTitle = computed(() => {
  const t = props.journal.journal_title || "";
  return t.length > TITLE_MAX_LENGTH ? `${t.slice(0, TITLE_MAX_LENGTH)}…` : t;
});

const isHovered = ref(false);
const setHover = (v: boolean) => {
  isHovered.value = v;
};

const openPdf = () => {
  if (!props.journal.pdf_url || typeof window === "undefined") return;
  window.open(props.journal.pdf_url, "_blank", "noopener,noreferrer");
};
</script>

<style scoped>
.journal-card {
  --card-radius: 18px;
  --card-ink: #0b1528;
  --card-cream: #f4f1ea;
  --card-sky: #7f93d0;

  display: block;
  position: relative;
  text-decoration: none;
  color: inherit;
  isolation: isolate;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.journal-card:not(.journal-card--mobile):hover,
.journal-card:not(.journal-card--mobile):focus-visible {
  transform: translateY(-10px);
}

.journal-card:focus-visible {
  outline: 2px solid rgb(var(--v-theme-primary));
  outline-offset: 4px;
}

.journal-card__frame {
  position: relative;
  border-radius: var(--card-radius);
  overflow: hidden;
  background: rgb(var(--v-theme-surface));
  box-shadow:
    0 1px 0 rgb(255 255 255 / 0.04) inset,
    0 10px 28px rgb(0 0 0 / 0.18);
  transition:
    box-shadow 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.journal-card:not(.journal-card--mobile):hover .journal-card__frame,
.journal-card:not(.journal-card--mobile):focus-visible .journal-card__frame {
  box-shadow:
    0 1px 0 rgb(255 255 255 / 0.06) inset,
    0 24px 48px rgb(0 0 0 / 0.32),
    0 0 0 1px rgb(127 147 208 / 0.28);
}

.v-theme--light .journal-card__frame {
  box-shadow:
    0 1px 0 rgb(255 255 255 / 0.8) inset,
    0 12px 28px rgb(20 32 58 / 0.1);
}

.v-theme--light .journal-card:not(.journal-card--mobile):hover .journal-card__frame,
.v-theme--light .journal-card:not(.journal-card--mobile):focus-visible .journal-card__frame {
  box-shadow:
    0 1px 0 rgb(255 255 255 / 0.9) inset,
    0 22px 44px rgb(20 32 58 / 0.16),
    0 0 0 1px rgb(95 120 196 / 0.22);
}

.journal-card__media {
  position: relative;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  background: linear-gradient(160deg, #182746 0%, #101b31 100%);
}

.journal-card__img {
  width: 100%;
  height: 100%;
  transform: scale(1.001);
  transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), filter 0.45s ease;
  will-change: transform;
}

.journal-card:not(.journal-card--mobile):hover .journal-card__img,
.journal-card:not(.journal-card--mobile):focus-visible .journal-card__img {
  transform: scale(1.06);
  filter: brightness(0.62) saturate(0.92);
}

.journal-card__skeleton,
.journal-card__placeholder {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  gap: 0.35rem;
  background:
    radial-gradient(circle at 50% 35%, rgb(127 147 208 / 0.35), transparent 55%),
    linear-gradient(165deg, #1a2b4f 0%, #101b31 100%);
}

.journal-card__placeholder-volume {
  font-family: "Fraunces", "Times New Roman", serif;
  font-size: 3.5rem;
  font-weight: 700;
  line-height: 1;
  color: rgb(242 239 232 / 0.9);
}

.journal-card__placeholder-label {
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgb(186 200 235 / 0.75);
}

.journal-card__shine {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    115deg,
    transparent 40%,
    rgb(255 255 255 / 0.08) 50%,
    transparent 60%
  );
  transform: translateX(-120%) skewX(-12deg);
  pointer-events: none;
  opacity: 0;
  z-index: 1;
}

.journal-card:not(.journal-card--mobile):hover .journal-card__shine,
.journal-card:not(.journal-card--mobile):focus-visible .journal-card__shine {
  opacity: 1;
  animation: cardShine 0.9s ease forwards;
}

.journal-card__scrim {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      180deg,
      rgb(11 21 40 / 0.28) 0%,
      rgb(11 21 40 / 0.08) 22%,
      rgb(11 21 40 / 0.35) 48%,
      rgb(11 21 40 / 0.82) 70%,
      rgb(7 14 26 / 0.96) 100%
    );
  pointer-events: none;
  transition: background 0.4s ease, backdrop-filter 0.4s ease;
}

.journal-card:not(.journal-card--mobile):hover .journal-card__scrim,
.journal-card:not(.journal-card--mobile):focus-visible .journal-card__scrim {
  background:
    linear-gradient(
      180deg,
      rgb(7 14 26 / 0.45) 0%,
      rgb(7 14 26 / 0.4) 28%,
      rgb(7 14 26 / 0.78) 48%,
      rgb(7 14 26 / 0.94) 68%,
      rgb(5 10 20 / 0.98) 100%
    );
}

.journal-card__top {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 2;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.85rem;
  pointer-events: none;
}

.journal-card__top-actions {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  pointer-events: auto;
}

.journal-card__volume {
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--card-ink);
  background: rgb(244 241 234 / 0.92);
  padding: 0.4rem 0.65rem;
  border-radius: 999px;
  backdrop-filter: blur(8px);
  box-shadow: 0 6px 16px rgb(0 0 0 / 0.18);
}

.journal-card__views {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.7rem;
  font-weight: 600;
  color: #f4f1ea;
  background: rgb(11 21 40 / 0.45);
  border: 1px solid rgb(255 255 255 / 0.12);
  padding: 0.35rem 0.55rem;
  border-radius: 999px;
  backdrop-filter: blur(10px);
}

.journal-card__download {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--card-ink);
  background: rgb(var(--v-theme-primary));
  border: none;
  padding: 0.38rem 0.65rem;
  border-radius: 999px;
  cursor: pointer;
  opacity: 0;
  transform: translateY(-6px);
  transition:
    opacity 0.28s ease,
    transform 0.28s ease,
    background 0.2s ease;
}

.journal-card:not(.journal-card--mobile):hover .journal-card__download,
.journal-card:not(.journal-card--mobile):focus-visible .journal-card__download,
.journal-card__download:focus-visible {
  opacity: 1;
  transform: translateY(0);
}

.journal-card__download:hover {
  filter: brightness(1.05);
}

.journal-card__download-text {
  display: none;
}

@media (min-width: 1280px) {
  .journal-card__download-text {
    display: inline;
  }
}

.journal-card__body {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 2;
  padding: 1.25rem 1rem 1.1rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.25rem;
  background: linear-gradient(
    180deg,
    transparent 0%,
    rgb(7 14 26 / 0.55) 28%,
    rgb(7 14 26 / 0.88) 100%
  );
  transition: background 0.35s ease;
}

.journal-card:not(.journal-card--mobile):hover .journal-card__body,
.journal-card:not(.journal-card--mobile):focus-visible .journal-card__body {
  background: linear-gradient(
    180deg,
    transparent 0%,
    rgb(5 10 20 / 0.82) 18%,
    rgb(5 10 20 / 0.96) 100%
  );
}

.journal-card__publisher {
  margin: 0;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #c5d0ef;
  text-shadow: 0 1px 8px rgb(0 0 0 / 0.65);
}

.journal-card__title {
  margin: 0;
  font-family: "Fraunces", "Times New Roman", serif;
  font-weight: 700;
  font-size: clamp(0.95rem, 1.1vw, 1.12rem);
  line-height: 1.3;
  letter-spacing: -0.02em;
  color: #fff;
  text-shadow: 0 2px 12px rgb(0 0 0 / 0.75);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.journal-card__summary {
  margin: 0.35rem 0 0;
  max-height: 0;
  opacity: 0;
  overflow: hidden;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.8rem;
  line-height: 1.45;
  color: #f0ebe3;
  text-shadow: 0 1px 10px rgb(0 0 0 / 0.7);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  transform: translateY(8px);
  transition:
    max-height 0.4s ease,
    opacity 0.35s ease,
    transform 0.35s ease,
    margin 0.35s ease;
}

.journal-card:not(.journal-card--mobile):hover .journal-card__summary,
.journal-card:not(.journal-card--mobile):focus-visible .journal-card__summary {
  max-height: 4.6em;
  opacity: 1;
  transform: translateY(0);
  margin-top: 0.45rem;
}

.journal-card__keywords {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  margin-top: 0.55rem;
  max-height: 0;
  opacity: 0;
  overflow: hidden;
  transition: max-height 0.35s ease, opacity 0.3s ease, margin 0.3s ease;
}

.journal-card:not(.journal-card--mobile):hover .journal-card__keywords,
.journal-card:not(.journal-card--mobile):focus-visible .journal-card__keywords {
  max-height: 3rem;
  opacity: 1;
  margin-top: 0.65rem;
}

.journal-card__tag {
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: #f4f1ea;
  background: rgb(0 0 0 / 0.45);
  border: 1px solid rgb(255 255 255 / 0.22);
  padding: 0.2rem 0.5rem;
  border-radius: 999px;
  backdrop-filter: blur(6px);
}

.journal-card__cta {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  margin-top: 0.7rem;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: rgb(var(--v-theme-primary));
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.journal-card:not(.journal-card--mobile):hover .journal-card__cta,
.journal-card:not(.journal-card--mobile):focus-visible .journal-card__cta {
  opacity: 1;
  transform: translateY(0);
}

/* Mobile */
.journal-card--mobile {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.journal-card--mobile:hover {
  transform: none;
}

.journal-card--mobile .journal-card__frame {
  box-shadow: 0 8px 20px rgb(0 0 0 / 0.16);
}

.journal-card--mobile .journal-card__scrim {
  background: linear-gradient(
    180deg,
    rgb(11 21 40 / 0.08) 0%,
    transparent 40%,
    transparent 100%
  );
}

.journal-card--mobile .journal-card__top-actions .journal-card__download {
  display: none;
}

.journal-card__meta {
  padding: 0 0.15rem 0.15rem;
}

.journal-card__meta-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.35rem;
}

.journal-card__volume--meta {
  box-shadow: none;
  background: rgb(var(--v-theme-primary) / 0.14);
  color: rgb(var(--v-theme-primary));
}

.journal-card__views--meta {
  background: transparent;
  border: none;
  color: rgb(var(--v-theme-on-surface) / 0.65);
  padding: 0;
  backdrop-filter: none;
}

.journal-card__title--meta {
  color: rgb(var(--v-theme-on-surface));
  font-size: 0.95rem;
  -webkit-line-clamp: 2;
  line-clamp: 2;
}

.journal-card__publisher--meta {
  margin-top: 0.2rem;
  color: rgb(var(--v-theme-on-surface) / 0.55);
  letter-spacing: 0.04em;
}

.journal-card__download--meta {
  margin-top: 0.55rem;
  opacity: 1;
  transform: none;
  width: 100%;
  justify-content: center;
  padding: 0.5rem 0.75rem;
  border-radius: 10px;
}

@keyframes cardShine {
  from {
    transform: translateX(-120%) skewX(-12deg);
  }
  to {
    transform: translateX(120%) skewX(-12deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .journal-card,
  .journal-card__img,
  .journal-card__summary,
  .journal-card__keywords,
  .journal-card__cta,
  .journal-card__download,
  .journal-card__shine {
    transition: none !important;
    animation: none !important;
  }

  .journal-card:not(.journal-card--mobile):hover {
    transform: none;
  }
}
</style>
