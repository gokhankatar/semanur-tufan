<template>
  <div class="eser-page">
    <div class="eser-page__shell">
      <aside class="eser-page__aside">
        <div class="eser-page__aside-bg" aria-hidden="true">
          <div class="eser-page__aside-sky" />
          <div class="eser-page__aside-orb eser-page__aside-orb--a" />
          <div class="eser-page__aside-orb eser-page__aside-orb--b" />
          <div class="eser-page__aside-grid" />
          <div class="eser-page__aside-veil" />
        </div>

        <div class="eser-page__aside-content">
          <NuxtLink to="/" class="eser-page__back">
            <v-icon icon="mdi-arrow-left" size="18" />
            {{ t("eser.back") }}
          </NuxtLink>

          <p class="eser-page__eyebrow">{{ t("eser.eyebrow") }}</p>
          <h1 class="eser-page__title">
            {{ t("eser.titleBefore") }}
            <em>{{ t("eser.titleEm") }}</em>
            {{ t("eser.titleAfter") }}
          </h1>
          <p class="eser-page__lede">
            {{ t("eser.lede") }}
          </p>

          <ul class="eser-page__points">
            <li>
              <v-icon icon="mdi-check-circle-outline" size="18" />
              <span>{{ t("eser.point1") }}</span>
            </li>
            <li>
              <v-icon icon="mdi-file-pdf-box" size="18" />
              <span>{{ t("eser.point2") }}</span>
            </li>
            <li>
              <v-icon icon="mdi-spellcheck" size="18" />
              <span>{{ t("eser.point3") }}</span>
            </li>
            <li>
              <v-icon icon="mdi-book-open-page-variant-outline" size="18" />
              <span>{{ t("eser.point4") }}</span>
            </li>
          </ul>

          <div class="eser-page__quote">
            <p>{{ t("eser.quote") }}</p>
            <span>{{ t("brand.name") }}</span>
          </div>
        </div>
      </aside>

      <section class="eser-page__main">
        <div v-if="submitted" class="eser-page__success">
          <div class="eser-page__success-icon">
            <v-icon icon="mdi-check" size="36" />
          </div>
          <h2>{{ t("eser.successTitle") }}</h2>
          <p>
            {{ t("eser.successText") }}
          </p>
          <div class="eser-page__success-actions">
            <v-btn
              to="/"
              color="primary"
              variant="flat"
              rounded="lg"
              prepend-icon="mdi-home-outline"
            >
              {{ t("eser.backHome") }}
            </v-btn>
            <v-btn
              variant="outlined"
              rounded="lg"
              prepend-icon="mdi-plus"
              @click="startAnother"
            >
              {{ t("eser.another") }}
            </v-btn>
          </div>
        </div>

        <template v-else>
          <header class="eser-page__form-head">
            <h2>{{ t("eser.formTitle") }}</h2>
            <p>{{ t("eser.formLede") }}</p>
          </header>

          <details class="eser-page__guide">
            <summary>
              <v-icon icon="mdi-information-outline" size="18" />
              Gönderim kurallarını oku
              <v-icon icon="mdi-chevron-down" size="18" class="eser-page__guide-chevron" />
            </summary>
            <div class="eser-page__guide-body">
              <p>
                <strong>Gökgerdan Dergisi’nin eser alımı formudur.</strong>
                Lütfen açıklamayı dikkatlice okuyunuz.
              </p>
              <p>
                Eserinizi göndermeden önce yazım ve noktalama işaretleri kurallarına
                uygunluğu açısından kontrol ediniz.
              </p>
              <p>
                Eser konusu ve stili serbesttir ancak şu özellikleri taşıyan eserler
                kabul edilecektir: orijinal, ilham verici, kalbe dokunan, faydalı.
              </p>
              <p>
                Lütfen halihazırda başka yayımlarda yayımlanmasını beklediğiniz
                eserleri göndermeyiniz.
              </p>
            </div>
          </details>

          <div class="pdf-upload">
            <input
              ref="pdfInputRef"
              type="file"
              accept=".pdf,application/pdf"
              class="d-none"
              @change="onPdfInputChange"
            />
            <button
              v-if="!pdfFile"
              type="button"
              class="pdf-upload__drop"
              :class="{ 'pdf-upload__drop--drag': pdfDragOver }"
              @click="triggerPdfInput"
              @dragover.prevent="pdfDragOver = true"
              @dragleave="pdfDragOver = false"
              @drop.prevent="onPdfDrop"
            >
              <span class="pdf-upload__icon">
                <v-icon icon="mdi-cloud-upload-outline" size="32" />
              </span>
              <span class="pdf-upload__title">Eser (PDF) yükleyin</span>
              <span class="pdf-upload__hint">Sürükleyip bırakabilir veya tıklayabilirsiniz · max 50MB</span>
            </button>

            <div v-else class="pdf-upload__file">
              <div class="pdf-upload__file-icon">
                <v-icon icon="mdi-file-pdf-box" size="28" />
              </div>
              <div class="pdf-upload__file-info">
                <strong>{{ pdfFile.name }}</strong>
                <span>{{ formatFileSize(pdfFile.size) }}</span>
              </div>
              <div class="pdf-upload__file-actions">
                <v-btn
                  variant="tonal"
                  size="small"
                  rounded="lg"
                  prepend-icon="mdi-refresh"
                  @click="triggerPdfInput"
                >
                  Değiştir
                </v-btn>
                <v-btn
                  variant="text"
                  size="small"
                  rounded="lg"
                  color="error"
                  prepend-icon="mdi-close"
                  @click="pdfFile = null"
                >
                  Kaldır
                </v-btn>
              </div>
            </div>
            <p v-if="pdfError" class="eser-page__error">{{ pdfError }}</p>
          </div>

          <v-form ref="formRef" class="eser-page__form" @submit.prevent="handleSubmit">
            <div class="eser-page__grid">
              <v-text-field
                v-model="form.name"
                label="Ad Soyad"
                variant="outlined"
                prepend-inner-icon="mdi-account-outline"
                :rules="[rules.required]"
                rounded="lg"
                hide-details="auto"
              />
              <v-text-field
                v-model="form.email"
                label="E-posta"
                type="email"
                variant="outlined"
                prepend-inner-icon="mdi-email-outline"
                :rules="[rules.required, rules.email]"
                rounded="lg"
                hide-details="auto"
              />
            </div>

            <div class="eser-page__grid">
              <v-select
                v-model="form.eser_turu"
                label="Eser Türü"
                :items="ESER_TURLERI"
                item-title="title"
                item-value="value"
                variant="outlined"
                :prepend-inner-icon="getEserTuruIcon(form.eser_turu)"
                :rules="[rules.required]"
                rounded="lg"
                hide-details="auto"
              >
                <template #item="{ item, props: itemProps }">
                  <v-list-item v-bind="itemProps" :prepend-icon="selectItemIcon(item)">
                    {{ selectItemTitle(item) }}
                  </v-list-item>
                </template>
                <template #selection="{ item }">
                  <span class="d-flex align-center">
                    <v-icon :icon="selectItemIcon(item)" size="small" class="mr-2" />
                    {{ selectItemTitle(item) }}
                  </span>
                </template>
              </v-select>
              <v-text-field
                v-model="form.eser_baslik"
                label="Eser Başlığı"
                variant="outlined"
                prepend-inner-icon="mdi-format-title"
                :rules="[rules.required]"
                rounded="lg"
                hide-details="auto"
              />
            </div>

            <v-textarea
              v-model="form.aciklama"
              label="Eser Hakkında Kısa Açıklama"
              variant="outlined"
              prepend-inner-icon="mdi-text"
              :rules="[rules.required]"
              rows="3"
              rounded="lg"
              hide-details="auto"
              no-resize
              auto-grow
            />
            <v-textarea
              v-model="form.ozgecmis"
              label="Kısa Özgeçmiş"
              variant="outlined"
              prepend-inner-icon="mdi-account-details-outline"
              :rules="[rules.required]"
              rows="3"
              rounded="lg"
              hide-details="auto"
              no-resize
              auto-grow
              placeholder="Kendinizi ve çalışmalarınızı kısaca tanıtın."
            />

            <v-checkbox
              v-model="form.riza"
              :rules="[rules.requiredCheck]"
              color="primary"
              hide-details="auto"
              class="eser-page__consent"
            >
              <template #label>
                <span>Eserimin dergide yayımlanmasına izin veriyorum.</span>
              </template>
            </v-checkbox>

            <v-btn
              type="submit"
              color="primary"
              variant="flat"
              prepend-icon="mdi-send"
              :loading="loading"
              rounded="lg"
              size="large"
              class="eser-page__submit"
              block
            >
              Gönder
            </v-btn>
          </v-form>
        </template>
      </section>
    </div>

    <v-snackbar
      v-model="errorSnackbar"
      color="error"
      :timeout="4500"
      location="bottom"
      rounded="lg"
    >
      {{ errorMessage }}
    </v-snackbar>
  </div>
</template>

<script setup lang="ts">
import { ESER_TURLERI, getEserTuruIcon } from "~/utils/eserTurleri";

const { t } = useAppLocale();

useSeo({
  title: t("nav.submit"),
  description:
    "Gökgerdan Dergisi’ne eser gönder — yazı, şiir veya görsel çalışmalarınızı PDF olarak iletin. Bağımsız edebiyat ve sanat dergisine katılın.",
  url: "/eser-gonder",
  keywords: ["eser gönder", "dergi başvurusu", "şiir gönder", "yazı gönder"],
  breadcrumbs: [
    { name: "Anasayfa", url: "/" },
    { name: "Eser Gönder", url: "/eser-gonder" },
  ],
});

const MAX_PDF_MB = 50;

const formRef = ref();
const pdfInputRef = ref<HTMLInputElement | null>(null);
const pdfFile = ref<File | null>(null);
const pdfDragOver = ref(false);
const pdfError = ref("");
const loading = ref(false);
const submitted = ref(false);
const errorSnackbar = ref(false);
const errorMessage = ref("");

const form = reactive({
  name: "",
  email: "",
  eser_turu: "",
  eser_baslik: "",
  aciklama: "",
  ozgecmis: "",
  riza: false,
});

const selectItemRaw = (item: unknown) =>
  (item as { raw?: { icon?: string; title?: string } })?.raw ??
  (item as { icon?: string; title?: string });
const selectItemIcon = (item: unknown) =>
  selectItemRaw(item)?.icon ?? "mdi-file-document-outline";
const selectItemTitle = (item: unknown) => selectItemRaw(item)?.title ?? "";

const rules = {
  required: (v: string) => !!v || "Bu alan zorunludur",
  email: (v: string) => /.+@.+\..+/.test(v) || "Geçerli bir e-posta girin",
  requiredCheck: (v: boolean) => v === true || "Bu onay zorunludur",
};

const triggerPdfInput = () => pdfInputRef.value?.click();

const setPdf = (file?: File | null) => {
  pdfError.value = "";
  if (!file) {
    pdfFile.value = null;
    return;
  }
  if (file.type !== "application/pdf") {
    pdfError.value = "Yalnızca PDF dosyası yükleyebilirsiniz.";
    return;
  }
  if (file.size > MAX_PDF_MB * 1024 * 1024) {
    pdfError.value = `PDF en fazla ${MAX_PDF_MB}MB olabilir.`;
    return;
  }
  pdfFile.value = file;
};

const onPdfInputChange = (e: Event) => {
  const input = e.target as HTMLInputElement;
  setPdf(input.files?.[0] ?? null);
  input.value = "";
};

const onPdfDrop = (e: DragEvent) => {
  pdfDragOver.value = false;
  setPdf(e.dataTransfer?.files?.[0] ?? null);
};

const formatFileSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const resetForm = () => {
  form.name = "";
  form.email = "";
  form.eser_turu = "";
  form.eser_baslik = "";
  form.aciklama = "";
  form.ozgecmis = "";
  form.riza = false;
  pdfFile.value = null;
  pdfError.value = "";
  formRef.value?.reset();
};

const startAnother = () => {
  submitted.value = false;
  resetForm();
};

const handleSubmit = async () => {
  if (!pdfFile.value) {
    pdfError.value = "Lütfen PDF dosyası yükleyin.";
    return;
  }

  const result = await formRef.value?.validate();
  if (!result || !result.valid) return;

  loading.value = true;
  try {
    const { uploadFile } = useProfileUpload();
    const { addArtworkRequest } = useArtworkRequests();

    const pdfUrl = await uploadFile("requested_artworks", pdfFile.value);

    await addArtworkRequest({
      name: form.name,
      email: form.email,
      eser_turu: form.eser_turu,
      eser_baslik: form.eser_baslik,
      aciklama: form.aciklama,
      ozgecmis: form.ozgecmis,
      pdf_url: pdfUrl,
    });

    submitted.value = true;
    resetForm();
  } catch (e: unknown) {
    const err = e as { message?: string };
    console.error(e);
    errorMessage.value = err?.message || "Bir hata oluştu. Lütfen tekrar deneyin.";
    errorSnackbar.value = true;
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.eser-page {
  min-height: calc(100vh - 65px);
  margin: 0;
  padding: 0;
}

.eser-page__shell {
  display: grid;
  grid-template-columns: minmax(280px, 0.95fr) minmax(320px, 1.05fr);
  min-height: calc(100vh - 65px);
}

.eser-page__aside {
  position: relative;
  overflow: hidden;
  color: #f2efe8;
  background: #101b31;
}

.eser-page__aside-bg {
  position: absolute;
  inset: 0;
}

.eser-page__aside-sky {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 80% 55% at 30% 0%, rgb(120 145 210 / 0.42) 0%, transparent 60%),
    radial-gradient(ellipse 50% 40% at 90% 70%, rgb(95 120 196 / 0.22) 0%, transparent 65%),
    linear-gradient(165deg, #071018 0%, #101b31 48%, #182746 100%);
}

.eser-page__aside-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(50px);
}

.eser-page__aside-orb--a {
  width: 280px;
  height: 280px;
  top: 12%;
  right: -40px;
  background: rgb(111 138 210 / 0.3);
}

.eser-page__aside-orb--b {
  width: 220px;
  height: 220px;
  bottom: 18%;
  left: -50px;
  background: rgb(105 240 174 / 0.1);
}

.eser-page__aside-grid {
  position: absolute;
  inset: 0;
  opacity: 0.08;
  background-image:
    linear-gradient(rgb(242 239 232 / 0.4) 1px, transparent 1px),
    linear-gradient(90deg, rgb(242 239 232 / 0.4) 1px, transparent 1px);
  background-size: 56px 56px;
  mask-image: radial-gradient(ellipse 80% 70% at 40% 60%, #000 10%, transparent 75%);
}

.eser-page__aside-veil {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgb(11 21 40 / 0.2) 0%, rgb(11 21 40 / 0.35) 40%, rgb(11 21 40 / 0.78) 100%);
}

.eser-page__aside-content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 0.85rem;
  min-height: 100%;
  padding: 2rem 2rem 2.5rem;
}

.eser-page__back {
  position: absolute;
  top: 1.25rem;
  left: 1.5rem;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.85rem;
  font-weight: 600;
  color: rgb(242 239 232 / 0.85);
  text-decoration: none;
  transition: color 0.2s ease;
}

.eser-page__back:hover {
  color: #fff;
}

.eser-page__eyebrow {
  margin: 0;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: rgb(186 200 235 / 0.9);
}

.eser-page__title {
  margin: 0;
  max-width: 12ch;
  font-family: "Fraunces", "Times New Roman", serif;
  font-size: clamp(2.4rem, 4vw, 3.6rem);
  font-weight: 800;
  line-height: 1.02;
  letter-spacing: -0.035em;
}

.eser-page__title em {
  font-style: italic;
  font-weight: 600;
  color: #bac8eb;
}

.eser-page__lede {
  margin: 0;
  max-width: 28rem;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 1.05rem;
  line-height: 1.55;
  color: rgb(242 239 232 / 0.82);
}

.eser-page__points {
  list-style: none;
  margin: 0.75rem 0 0;
  padding: 0;
  display: grid;
  gap: 0.65rem;
}

.eser-page__points li {
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.9rem;
  line-height: 1.4;
  color: rgb(242 239 232 / 0.88);
}

.eser-page__points .v-icon {
  color: rgb(var(--v-theme-primary));
  margin-top: 0.1rem;
}

.eser-page__quote {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid rgb(255 255 255 / 0.14);
}

.eser-page__quote p {
  margin: 0 0 0.35rem;
  font-family: "Fraunces", "Times New Roman", serif;
  font-size: 1.15rem;
  font-style: italic;
  color: #f7f4ee;
}

.eser-page__quote span {
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgb(186 200 235 / 0.8);
}

.eser-page__main {
  padding: 2rem 1.5rem 2.5rem;
  background: rgb(var(--v-theme-background));
}

@media (min-width: 960px) {
  .eser-page__main {
    padding: 2.5rem 2.5rem 3rem;
    overflow-y: auto;
  }
}

.eser-page__form-head {
  margin-bottom: 1.25rem;
}

.eser-page__form-head h2 {
  margin: 0 0 0.35rem;
  font-family: "Fraunces", "Times New Roman", serif;
  font-size: 1.85rem;
  font-weight: 700;
  letter-spacing: -0.03em;
}

.eser-page__form-head p {
  margin: 0;
  font-family: "Outfit", system-ui, sans-serif;
  color: rgb(var(--v-theme-on-surface) / 0.65);
}

.eser-page__guide {
  margin-bottom: 1.25rem;
  border: 1px solid rgb(var(--v-theme-primary) / 0.22);
  border-radius: 16px;
  background: rgb(var(--v-theme-primary) / 0.06);
  overflow: hidden;
}

.eser-page__guide summary {
  list-style: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.9rem 1rem;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.92rem;
  font-weight: 600;
  user-select: none;
}

.eser-page__guide summary::-webkit-details-marker {
  display: none;
}

.eser-page__guide-chevron {
  margin-left: auto;
  transition: transform 0.25s ease;
}

.eser-page__guide[open] .eser-page__guide-chevron {
  transform: rotate(180deg);
}

.eser-page__guide-body {
  padding: 0 1rem 1rem;
  display: grid;
  gap: 0.65rem;
}

.eser-page__guide-body p {
  margin: 0;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.88rem;
  line-height: 1.55;
  color: rgb(var(--v-theme-on-surface) / 0.78);
}

.pdf-upload {
  margin-bottom: 1.25rem;
}

.pdf-upload__drop {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35rem;
  padding: 1.75rem 1.25rem;
  border: 1.5px dashed rgb(var(--v-theme-primary) / 0.4);
  border-radius: 18px;
  background: rgb(var(--v-theme-primary) / 0.04);
  color: inherit;
  cursor: pointer;
  transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;
}

.pdf-upload__drop:hover,
.pdf-upload__drop--drag {
  border-color: rgb(var(--v-theme-primary));
  background: rgb(var(--v-theme-primary) / 0.08);
  transform: translateY(-1px);
}

.pdf-upload__icon {
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  margin-bottom: 0.35rem;
  border-radius: 50%;
  background: rgb(var(--v-theme-primary) / 0.14);
  color: rgb(var(--v-theme-primary));
}

.pdf-upload__title {
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 1rem;
  font-weight: 700;
}

.pdf-upload__hint {
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.8rem;
  color: rgb(var(--v-theme-on-surface) / 0.6);
}

.pdf-upload__file {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.85rem;
  padding: 1rem 1.1rem;
  border-radius: 18px;
  border: 1px solid rgb(var(--v-theme-primary) / 0.28);
  background: rgb(var(--v-theme-surface));
}

.pdf-upload__file-icon {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: rgb(var(--v-theme-primary) / 0.12);
  color: rgb(var(--v-theme-primary));
}

.pdf-upload__file-info {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  min-width: 0;
  flex: 1;
  font-family: "Outfit", system-ui, sans-serif;
}

.pdf-upload__file-info strong {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pdf-upload__file-info span {
  font-size: 0.8rem;
  color: rgb(var(--v-theme-on-surface) / 0.6);
}

.pdf-upload__file-actions {
  display: flex;
  gap: 0.35rem;
}

.eser-page__error {
  margin: 0.55rem 0 0;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.85rem;
  color: rgb(var(--v-theme-error));
}

.eser-page__form {
  display: grid;
  gap: 0.9rem;
}

.eser-page__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.9rem;
}

@media (min-width: 700px) {
  .eser-page__grid {
    grid-template-columns: 1fr 1fr;
  }
}

.eser-page__consent {
  margin-top: 0.15rem;
}

.eser-page__consent :deep(.v-label) {
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.9rem;
  opacity: 1;
}

.eser-page__submit {
  margin-top: 0.35rem;
  font-family: "Outfit", system-ui, sans-serif !important;
  font-weight: 700 !important;
  letter-spacing: 0.01em;
  text-transform: none !important;
  box-shadow: 0 10px 28px rgb(105 240 174 / 0.2);
}

.eser-page__success {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 0.85rem;
  min-height: min(70vh, 520px);
  max-width: 34rem;
}

.eser-page__success-icon {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: rgb(var(--v-theme-primary) / 0.16);
  color: rgb(var(--v-theme-primary));
}

.eser-page__success h2 {
  margin: 0;
  font-family: "Fraunces", "Times New Roman", serif;
  font-size: 2.2rem;
  letter-spacing: -0.03em;
}

.eser-page__success p {
  margin: 0;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 1.05rem;
  line-height: 1.55;
  color: rgb(var(--v-theme-on-surface) / 0.72);
}

.eser-page__success-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
  margin-top: 0.5rem;
}

@media (max-width: 959px) {
  .eser-page__shell {
    grid-template-columns: 1fr;
  }

  .eser-page__aside {
    min-height: 380px;
  }

  .eser-page__aside-content {
    padding: 4.5rem 1.35rem 1.75rem;
  }

  .eser-page__title {
    max-width: none;
  }

  .eser-page__points {
    display: none;
  }

  .eser-page__quote {
    display: none;
  }
}
</style>
