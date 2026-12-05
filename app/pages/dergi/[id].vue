<template>
  <div class="dergi-page">
    <div v-if="loading" class="dergi-page__boot">
      <v-progress-circular indeterminate color="primary" size="48" width="3" />
      <p>Dergi hazırlanıyor…</p>
    </div>

    <template v-else-if="journal">
      <div class="dergi-page__top">
        <v-btn
          variant="text"
          prepend-icon="mdi-arrow-left"
          size="small"
          class="dergi-page__back"
          @click="router.back()"
        >
          Geri dön
        </v-btn>

        <header class="dergi-hero">
          <div class="dergi-hero__cover">
            <v-img
              v-if="journal.journal_cover_img"
              :src="journal.journal_cover_img"
              :alt="journal.journal_title"
              cover
              class="dergi-hero__cover-img"
            />
            <div v-else class="dergi-hero__cover-fallback">
              <span>{{ journal.journal_volume_number }}</span>
            </div>
          </div>

          <div class="dergi-hero__body">
            <p class="dergi-hero__eyebrow">
              Sayı {{ journal.journal_volume_number }}
              <span v-if="journal.view_count != null">· {{ journal.view_count }} görüntülenme</span>
            </p>
            <h1 class="dergi-hero__title">{{ journal.journal_title }}</h1>
            <p class="dergi-hero__meta">{{ journal.publisher_name }}</p>
            <p v-if="journal.journal_summary" class="dergi-hero__summary">
              {{ journal.journal_summary }}
            </p>

            <div v-if="journal.journal_keywords?.length" class="dergi-hero__tags">
              <span v-for="kw in journal.journal_keywords.slice(0, 6)" :key="kw">{{ kw }}</span>
            </div>

            <div class="dergi-hero__actions">
              <v-btn
                :href="downloadHref"
                target="_blank"
                rel="noopener"
                download
                color="primary"
                variant="flat"
                rounded="lg"
                prepend-icon="mdi-download"
              >
                PDF İndir
              </v-btn>

              <v-menu location="bottom" :close-on-content-click="true">
                <template #activator="{ props }">
                  <v-btn
                    v-bind="props"
                    variant="outlined"
                    rounded="lg"
                    prepend-icon="mdi-share-variant"
                  >
                    Paylaş
                  </v-btn>
                </template>
                <v-card min-width="220" rounded="lg" class="share-menu">
                  <v-card-text class="pa-3">
                    <p class="text-body-small text-medium-emphasis mb-3">Platformda paylaş</p>
                    <div class="d-flex flex-wrap ga-2">
                      <v-btn icon variant="tonal" size="small" title="X" @click="shareTo('twitter')">
                        <v-icon>mdi-twitter</v-icon>
                      </v-btn>
                      <v-btn icon variant="tonal" size="small" title="Facebook" @click="shareTo('facebook')">
                        <v-icon>mdi-facebook</v-icon>
                      </v-btn>
                      <v-btn icon variant="tonal" size="small" title="WhatsApp" @click="shareTo('whatsapp')">
                        <v-icon>mdi-whatsapp</v-icon>
                      </v-btn>
                      <v-btn icon variant="tonal" size="small" title="LinkedIn" @click="shareTo('linkedin')">
                        <v-icon>mdi-linkedin</v-icon>
                      </v-btn>
                    </div>
                    <v-divider class="my-2" />
                    <v-btn block variant="text" size="small" prepend-icon="mdi-link-variant" @click="copyShareLink">
                      Linki kopyala
                    </v-btn>
                  </v-card-text>
                </v-card>
              </v-menu>
            </div>
          </div>
        </header>
      </div>

      <section class="dergi-reader">
        <div
          class="dergi-reader__stage"
          @touchstart="onSwipeStart"
          @touchend="onSwipeEnd"
          @mousedown="onSwipeStart"
        >
          <div v-if="pdfLoading" class="dergi-reader__state">
            <v-progress-circular indeterminate color="primary" size="42" width="3" />
            <p>Sayfalar yükleniyor…</p>
            <span>Büyük PDF’lerde bu biraz sürebilir</span>
          </div>

          <div v-else-if="pdfError" class="dergi-reader__state dergi-reader__state--error">
            <v-icon icon="mdi-file-alert-outline" size="42" color="error" />
            <p>{{ pdfError }}</p>
            <v-btn color="primary" variant="flat" rounded="lg" prepend-icon="mdi-refresh" @click="preparePdf">
              Tekrar dene
            </v-btn>
            <v-btn
              v-if="downloadHref"
              :href="downloadHref"
              target="_blank"
              variant="text"
              rounded="lg"
              prepend-icon="mdi-open-in-new"
            >
              PDF’i yeni sekmede aç
            </v-btn>
          </div>

          <ClientOnly v-else>
            <div
              class="pdf-spread"
              :class="{
                'pdf-spread--flipping': isFlipping,
                'pdf-spread--single': !rightPage,
                'pdf-spread--mobile': isMobile,
              }"
            >
              <div class="pdf-spread__page">
                <VuePdfEmbed
                  v-if="pdfSource && leftPage"
                  :source="pdfSource"
                  :page="leftPage"
                  class="pdf-page"
                  @loaded="onPdfDocLoaded"
                  @loading-failed="onPdfFailed"
                />
              </div>
              <div v-if="rightPage" class="pdf-spread__page">
                <VuePdfEmbed
                  :source="pdfSource!"
                  :page="rightPage"
                  class="pdf-page"
                  @loading-failed="onPdfFailed"
                />
              </div>
            </div>
            <template #fallback>
              <div class="dergi-reader__state">
                <v-progress-circular indeterminate color="primary" size="42" width="3" />
                <p>Görüntüleyici açılıyor…</p>
              </div>
            </template>
          </ClientOnly>
        </div>

        <div class="dergi-reader__controls">
          <div class="dergi-reader__nav">
            <button
              type="button"
              class="dergi-reader__arrow"
              :disabled="!canGoPrev || pdfLoading || !!pdfError"
              title="Önceki sayfa"
              @click="goToPrevSpread"
            >
              <v-icon icon="mdi-chevron-left" size="28" />
            </button>

            <div class="dergi-reader__status">
              <span class="dergi-reader__status-label">Sayfa</span>
              <strong>{{ displayPageLabel }}</strong>
              <span class="dergi-reader__status-total">/ {{ pageCount || "…" }}</span>
            </div>

            <button
              type="button"
              class="dergi-reader__arrow"
              :disabled="!canGoNext || pdfLoading || !!pdfError"
              title="Sonraki sayfa"
              @click="goToNextSpread"
            >
              <v-icon icon="mdi-chevron-right" size="28" />
            </button>
          </div>
        </div>
      </section>

      <div class="dergi-page__comments">
        <DergiYorumBolumu
          :comments="journal.comments ?? []"
          :journal-id="journal.id!"
          :journal-title="journal.journal_title"
          @success="onYorumSuccess"
          @error="onYorumError"
        />
      </div>
    </template>

    <v-alert v-else type="error" variant="tonal" rounded="lg" class="ma-4">
      Dergi bulunamadı.
    </v-alert>

    <v-snackbar v-model="copySnackbar" color="success" :timeout="2500" location="bottom" rounded="lg">
      Link panoya kopyalandı
    </v-snackbar>
    <v-snackbar
      v-model="yorumSnackbar"
      :color="yorumSnackbarError ? 'error' : 'success'"
      :timeout="3500"
      location="bottom"
      rounded="lg"
      @update:model-value="(v) => !v && (yorumSnackbarError = false)"
    >
      {{ yorumSnackbarMsg }}
    </v-snackbar>
  </div>
</template>

<script setup lang="ts">
import type { Journal } from "~/interfaces";

const VuePdfEmbed = defineAsyncComponent(() => import("vue-pdf-embed"));

definePageMeta({ ssr: false });

const route = useRoute();
const router = useRouter();
const display = useDisplay();
const { fetchJournalById, incrementJournalView } = useJournals();
const { playPageTurnSound } = usePageTurnSound();

const journal = ref<Journal | null>(null);
const loading = ref(true);
const currentPage = ref(1);
const pageCount = ref<number | null>(null);
const isFlipping = ref(false);
const pdfLoading = ref(false);
const pdfError = ref("");
const pdfSource = ref<string | Uint8Array | null>(null);
let pdfBlobUrl: string | null = null;

const isMobile = computed(() => display.smAndDown.value);
const leftPage = computed(() => currentPage.value);
const rightPage = computed(() => {
  if (isMobile.value) return null;
  const max = pageCount.value || 1;
  const right = currentPage.value + 1;
  return right <= max ? right : null;
});

const rawPdfUrl = computed(() => {
  const url = journal.value?.pdf_url || "";
  if (!url || url.startsWith("file://")) return "";
  return url;
});

const downloadHref = computed(() => rawPdfUrl.value || pdfBlobUrl || "");

const canGoPrev = computed(() => currentPage.value > 1);
const canGoNext = computed(() => {
  const max = pageCount.value || 1;
  if (isMobile.value) return currentPage.value < max;
  return currentPage.value + 2 <= max || currentPage.value < max;
});

const displayPageLabel = computed(() => {
  if (isMobile.value || !rightPage.value) return String(currentPage.value);
  return `${currentPage.value}–${rightPage.value}`;
});

const revokeBlob = () => {
  if (pdfBlobUrl) {
    URL.revokeObjectURL(pdfBlobUrl);
    pdfBlobUrl = null;
  }
};

const preparePdf = async () => {
  const url = rawPdfUrl.value;
  pdfError.value = "";
  pageCount.value = null;
  pdfSource.value = null;
  revokeBlob();

  if (!url) {
    pdfError.value = "Bu dergi için PDF bulunamadı.";
    return;
  }

  pdfLoading.value = true;
  try {
    const isRemote = /^https?:\/\//i.test(url);
    const fetchUrl = isRemote
      ? `/api/pdf-proxy?url=${encodeURIComponent(url)}`
      : url;

    const res = await fetch(fetchUrl);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const buffer = await res.arrayBuffer();
    if (!buffer.byteLength) throw new Error("Boş dosya");

    // Blob URL: tek indirme, iki sayfa bileşeni güvenle paylaşır
    const blob = new Blob([buffer], { type: "application/pdf" });
    pdfBlobUrl = URL.createObjectURL(blob);
    pdfSource.value = pdfBlobUrl;
  } catch (e) {
    console.error("PDF yükleme hatası:", e);
    // Proxy başarısızsa doğrudan orijinal URL dene
    if (/^https?:\/\//i.test(url)) {
      pdfSource.value = url;
      pdfError.value = "";
    } else {
      pdfError.value = "PDF yüklenemedi. İndirip açmayı deneyin.";
    }
  } finally {
    pdfLoading.value = false;
  }
};

const onPdfDocLoaded = (pdf: { numPages: number }) => {
  if (pdf?.numPages) pageCount.value = pdf.numPages;
};

const onPdfFailed = () => {
  pdfError.value = "Sayfalar çizilemedi. Tekrar deneyin veya PDF’i indirin.";
};

const goToPage = (page: number) => {
  const max = pageCount.value || 1;
  const next = Math.max(1, Math.min(max, page));
  if (next === currentPage.value) return;
  isFlipping.value = true;
  playPageTurnSound();
  currentPage.value = next;
  setTimeout(() => {
    isFlipping.value = false;
  }, 380);
};

const goToPrevSpread = () => {
  const step = isMobile.value ? 1 : 2;
  goToPage(Math.max(1, currentPage.value - step));
};
const goToNextSpread = () => {
  const max = pageCount.value || 1;
  const step = isMobile.value ? 1 : 2;
  goToPage(Math.min(max, currentPage.value + step));
};
const goToFirstPage = () => goToPage(1);
const goToLastPage = () => {
  const max = pageCount.value || 1;
  const target = isMobile.value ? max : max % 2 === 1 ? max : Math.max(1, max - 1);
  goToPage(target);
};

const SWIPE_THRESHOLD = 50;
const swipeStart = ref<{ x: number; y: number } | null>(null);

const getPointerCoords = (e: TouchEvent | MouseEvent) => {
  if ("touches" in e) {
    const t = (e as TouchEvent).changedTouches?.[0] ?? (e as TouchEvent).touches[0];
    return t ? { x: t.clientX, y: t.clientY } : { x: 0, y: 0 };
  }
  return { x: (e as MouseEvent).clientX, y: (e as MouseEvent).clientY };
};

const onSwipeStart = (e: TouchEvent | MouseEvent) => {
  if ("touches" in e && e.touches.length > 1) return;
  swipeStart.value = getPointerCoords(e);
  if (!("touches" in e)) {
    document.addEventListener("mouseup", (ev: MouseEvent) => onSwipeEnd(ev), { once: true });
  }
};

const onSwipeEnd = (e: TouchEvent | MouseEvent) => {
  if (!swipeStart.value) return;
  const end = getPointerCoords(e);
  const deltaX = end.x - swipeStart.value.x;
  const deltaY = end.y - swipeStart.value.y;
  swipeStart.value = null;
  if (Math.abs(deltaX) < SWIPE_THRESHOLD) return;
  if (Math.abs(deltaX) < Math.abs(deltaY)) return;
  if (deltaX > 0 && canGoPrev.value) goToPrevSpread();
  else if (deltaX < 0 && canGoNext.value) goToNextSpread();
};

const config = useRuntimeConfig();
const siteUrl = (config.public.siteUrl as string) || "https://semanur-tufan.vercel.app";

watchEffect(() => {
  const j = journal.value;
  if (!j) return;
  const desc =
    j.journal_summary ||
    `${j.journal_title} — Gökgerdan Dergisi Sayı ${j.journal_volume_number}`;
  const img = j.journal_cover_img || `${siteUrl}/images/logo_big.png`;
  useSeo({
    title: j.journal_title,
    description: desc,
    image: img,
    url: `/dergi/${route.params.id}`,
    type: "article",
    keywords: j.journal_keywords?.length
      ? j.journal_keywords
      : ["Gökgerdan Dergisi", `Sayı ${j.journal_volume_number}`],
    breadcrumbs: [
      { name: "Anasayfa", url: "/" },
      { name: "Dergiler", url: "/dergiler" },
      { name: j.journal_title, url: `/dergi/${route.params.id}` },
    ],
    jsonLd: {
      "@type": "Article",
      headline: j.journal_title,
      description: desc,
      image: img,
      author: { "@type": "Organization", name: j.publisher_name || "Gökgerdan Dergisi" },
      publisher: { "@type": "Organization", name: "Gökgerdan Dergisi" },
      isPartOf: { "@type": "Periodical", name: "Gökgerdan Dergisi" },
      inLanguage: "tr-TR",
    },
  });
});

onMounted(async () => {
  const id = route.params.id as string;
  try {
    journal.value = await fetchJournalById(id);
    if (journal.value?.id) {
      const viewedKey = `dergi-viewed-${id}`;
      if (!sessionStorage.getItem(viewedKey)) {
        sessionStorage.setItem(viewedKey, "1");
        await incrementJournalView(id);
        journal.value = {
          ...journal.value!,
          view_count: (journal.value.view_count ?? 0) + 1,
        };
      }
    }
  } catch (e) {
    console.error(e);
  } finally {
    loading.value = false;
  }

  if (journal.value) await preparePdf();

  const keyHandler = (e: KeyboardEvent) => {
    if (!journal.value || pdfLoading.value || pdfError.value) return;
    if (e.key === "ArrowLeft") goToPrevSpread();
    else if (e.key === "ArrowRight") goToNextSpread();
    else if (e.key === "Home") goToFirstPage();
    else if (e.key === "End") goToLastPage();
  };
  window.addEventListener("keydown", keyHandler);
  onUnmounted(() => {
    window.removeEventListener("keydown", keyHandler);
    revokeBlob();
  });
});

const shareData = computed(() => {
  if (!journal.value) return { url: "", title: "", text: "" };
  const url = typeof window !== "undefined" ? window.location.href : "";
  const title = journal.value.journal_title;
  const text = journal.value.journal_summary || `${title} - Gökgerdan Dergisi`;
  return { url, title, text };
});

const shareTo = (platform: "twitter" | "facebook" | "whatsapp" | "linkedin") => {
  const { url, title } = shareData.value;
  if (!url) return;
  const encodedUrl = encodeURIComponent(url);
  const whatsappText = encodeURIComponent(`${title}\n\n${url}`);
  const urls: Record<string, string> = {
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodeURIComponent(title)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    whatsapp: `https://wa.me/?text=${whatsappText}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
  };
  window.open(urls[platform], "_blank", "noopener,noreferrer,width=600,height=500");
};

const copySnackbar = ref(false);
const yorumSnackbar = ref(false);
const yorumSnackbarError = ref(false);
const yorumSnackbarMsg = ref("");

const onYorumSuccess = () => {
  yorumSnackbarMsg.value = "Yorumunuz gönderildi. Onay sonrası yayınlanacaktır.";
  yorumSnackbar.value = true;
};
const onYorumError = (msg: string) => {
  yorumSnackbarMsg.value = msg;
  yorumSnackbarError.value = true;
  yorumSnackbar.value = true;
};

const copyShareLink = async () => {
  const text = shareData.value.url;
  if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(text);
  else {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
    } finally {
      document.body.removeChild(textarea);
    }
  }
  copySnackbar.value = true;
};
</script>

<style scoped>
.dergi-page {
  max-width: 1180px;
  margin: 0 auto;
  padding: 1.25rem 1rem 2.5rem;
}

.dergi-page__boot {
  min-height: 50vh;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 0.85rem;
  font-family: "Outfit", system-ui, sans-serif;
  color: rgb(var(--v-theme-on-surface) / 0.65);
}

.dergi-page__back {
  margin-bottom: 1rem;
  font-family: "Outfit", system-ui, sans-serif !important;
  text-transform: none !important;
}

.dergi-hero {
  display: grid;
  grid-template-columns: 160px 1fr;
  gap: 1.35rem;
  padding: 1.25rem;
  border-radius: 22px;
  background:
    radial-gradient(ellipse 50% 80% at 0% 0%, rgb(127 147 208 / 0.16), transparent 55%),
    rgb(var(--v-theme-surface));
  border: 1px solid rgb(var(--v-theme-primary) / 0.12);
  margin-bottom: 1.25rem;
}

.dergi-hero__cover {
  border-radius: 14px;
  overflow: hidden;
  aspect-ratio: 3 / 4;
  background: #101b31;
  box-shadow: 0 14px 32px rgb(0 0 0 / 0.22);
}

.dergi-hero__cover-img {
  width: 100%;
  height: 100%;
}

.dergi-hero__cover-fallback {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  font-family: "Fraunces", serif;
  font-size: 2.5rem;
  font-weight: 700;
  color: #f2efe8;
  background: linear-gradient(160deg, #1a2b4f, #101b31);
}

.dergi-hero__eyebrow {
  margin: 0 0 0.4rem;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgb(var(--v-theme-primary));
}

.dergi-hero__title {
  margin: 0 0 0.4rem;
  font-family: "Fraunces", "Times New Roman", serif;
  font-size: clamp(1.35rem, 2.4vw, 1.85rem);
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.025em;
}

.dergi-hero__meta {
  margin: 0 0 0.65rem;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.9rem;
  color: rgb(var(--v-theme-on-surface) / 0.6);
}

.dergi-hero__summary {
  margin: 0 0 0.85rem;
  max-width: 52rem;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.95rem;
  line-height: 1.55;
  color: rgb(var(--v-theme-on-surface) / 0.78);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.dergi-hero__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-bottom: 1rem;
}

.dergi-hero__tags span {
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.7rem;
  font-weight: 600;
  padding: 0.25rem 0.55rem;
  border-radius: 999px;
  background: rgb(var(--v-theme-primary) / 0.12);
  color: rgb(var(--v-theme-on-surface) / 0.85);
}

.dergi-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}

.dergi-hero__actions .v-btn {
  font-family: "Outfit", system-ui, sans-serif !important;
  font-weight: 600 !important;
  text-transform: none !important;
}

.dergi-reader {
  border-radius: 22px;
  overflow: hidden;
  border: 1px solid rgb(var(--v-theme-primary) / 0.12);
  background: rgb(var(--v-theme-surface));
  box-shadow: 0 16px 40px rgb(0 0 0 / 0.14);
}

.dergi-reader__stage {
  min-height: 420px;
  padding: 1.25rem;
  background:
    radial-gradient(ellipse 60% 50% at 50% 0%, rgb(127 147 208 / 0.1), transparent 60%),
    rgb(11 21 40 / 0.35);
  cursor: grab;
  user-select: none;
}

.dergi-reader__stage:active {
  cursor: grabbing;
}

.v-theme--light .dergi-reader__stage {
  background:
    radial-gradient(ellipse 60% 50% at 50% 0%, rgb(127 147 208 / 0.12), transparent 60%),
    #eef2f8;
}

.dergi-reader__state {
  min-height: 380px;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 0.55rem;
  text-align: center;
  font-family: "Outfit", system-ui, sans-serif;
}

.dergi-reader__state p {
  margin: 0.35rem 0 0;
  font-weight: 600;
}

.dergi-reader__state span {
  font-size: 0.85rem;
  color: rgb(var(--v-theme-on-surface) / 0.55);
}

.dergi-reader__state--error {
  gap: 0.75rem;
}

.pdf-spread {
  display: flex;
  gap: 1rem;
  width: 100%;
  perspective: 1200px;
}

.pdf-spread__page {
  flex: 1;
  min-width: 0;
  display: flex;
  justify-content: center;
}

.pdf-spread--single .pdf-spread__page,
.pdf-spread--mobile .pdf-spread__page {
  flex: 1 1 100%;
}

.pdf-page {
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 28px rgb(0 0 0 / 0.28);
  background: #fff;
  transition: transform 0.35s ease, opacity 0.35s ease;
}

.pdf-spread--flipping .pdf-page {
  animation: pageFlip 0.38s ease;
}

.pdf-page :deep(canvas) {
  width: 100% !important;
  height: auto !important;
  display: block;
}

@keyframes pageFlip {
  0% {
    opacity: 1;
    transform: perspective(1200px) rotateY(0) scale(1);
  }
  45% {
    opacity: 0.75;
    transform: perspective(1200px) rotateY(-12deg) scale(0.985);
  }
  100% {
    opacity: 1;
    transform: perspective(1200px) rotateY(0) scale(1);
  }
}

.dergi-reader__controls {
  padding: 0.85rem 1rem;
  border-top: 1px solid rgb(var(--v-theme-primary) / 0.1);
  background: rgb(var(--v-theme-surface));
}

.dergi-reader__nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.25rem;
}

.dergi-reader__arrow {
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  border: 1px solid rgb(var(--v-theme-primary) / 0.18);
  border-radius: 14px;
  background: rgb(var(--v-theme-primary) / 0.08);
  color: rgb(var(--v-theme-on-surface));
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease, opacity 0.2s ease;
}

.dergi-reader__arrow:hover:not(:disabled) {
  background: rgb(var(--v-theme-primary) / 0.16);
  border-color: rgb(var(--v-theme-primary) / 0.4);
  transform: translateY(-1px);
}

.dergi-reader__arrow:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.dergi-reader__status {
  min-width: 7.5rem;
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 0.35rem;
  font-family: "Outfit", system-ui, sans-serif;
  user-select: none;
}

.dergi-reader__status-label {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: rgb(var(--v-theme-on-surface) / 0.5);
}

.dergi-reader__status strong {
  font-family: "Fraunces", "Times New Roman", serif;
  font-size: 1.35rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: rgb(var(--v-theme-on-surface));
}

.dergi-reader__status-total {
  font-size: 0.95rem;
  font-weight: 500;
  color: rgb(var(--v-theme-on-surface) / 0.55);
}

.dergi-page__comments {
  margin-top: 1.75rem;
}

.share-menu {
  box-shadow: 0 10px 28px rgb(0 0 0 / 0.2);
}

@media (max-width: 800px) {
  .dergi-hero {
    grid-template-columns: 110px 1fr;
    gap: 1rem;
    padding: 1rem;
  }

  .dergi-hero__summary {
    -webkit-line-clamp: 2;
    line-clamp: 2;
  }

  .dergi-reader__stage {
    padding: 0.75rem;
    min-height: 320px;
  }
}

@media (max-width: 560px) {
  .dergi-hero {
    grid-template-columns: 1fr;
  }

  .dergi-hero__cover {
    max-width: 180px;
    margin: 0 auto;
  }

  .dergi-reader__nav {
    gap: 0.85rem;
  }

  .dergi-reader__arrow {
    width: 44px;
    height: 44px;
  }
}
</style>
