<template>
  <div class="abone-page">
    <div class="abone-page__shell">
      <aside class="abone-page__aside">
        <div class="abone-page__aside-bg" aria-hidden="true">
          <div class="abone-page__sky" />
          <div class="abone-page__orb abone-page__orb--a" />
          <div class="abone-page__orb abone-page__orb--b" />
          <div class="abone-page__grid" />
          <div class="abone-page__veil" />
        </div>

        <div class="abone-page__aside-content">
          <NuxtLink to="/" class="abone-page__back">
            <v-icon icon="mdi-arrow-left" size="18" />
            {{ t("abone.back") }}
          </NuxtLink>

          <p class="abone-page__eyebrow">{{ t("abone.eyebrow") }}</p>
          <h1 class="abone-page__title">
            {{ t("abone.titleBefore") }}
            <em>{{ t("abone.titleEm") }}</em>
          </h1>
          <p class="abone-page__lede">
            {{ t("abone.lede") }}
          </p>

          <ul class="abone-page__points">
            <li>
              <v-icon icon="mdi-book-open-page-variant-outline" size="18" />
              <span>{{ t("abone.point1") }}</span>
            </li>
            <li>
              <v-icon icon="mdi-post-outline" size="18" />
              <span>{{ t("abone.point2") }}</span>
            </li>
            <li>
              <v-icon icon="mdi-palette-outline" size="18" />
              <span>{{ t("abone.point3") }}</span>
            </li>
          </ul>

          <div class="abone-page__quote">
            <p>{{ t("abone.quote") }}</p>
            <span>{{ t("abone.quoteMeta") }}</span>
          </div>
        </div>
      </aside>

      <section class="abone-page__main">
        <div v-if="submitted" class="abone-page__success">
          <div class="abone-page__success-icon">
            <v-icon icon="mdi-check" size="36" />
          </div>
          <h2>{{ t("abone.successTitle") }}</h2>
          <p>
            {{ t("abone.successText") }}
          </p>
          <div class="abone-page__success-actions">
            <v-btn
              to="/"
              color="primary"
              variant="flat"
              rounded="lg"
              prepend-icon="mdi-home-outline"
            >
              {{ t("abone.backHome") }}
            </v-btn>
            <v-btn
              to="/dergiler"
              variant="outlined"
              rounded="lg"
              prepend-icon="mdi-book-open-variant"
            >
              {{ t("abone.goJournals") }}
            </v-btn>
          </div>
        </div>

        <template v-else>
          <header class="abone-page__form-head">
            <h2>{{ t("abone.formTitle") }}</h2>
            <p>{{ t("abone.formLede") }}</p>
          </header>

          <v-form ref="formRef" class="abone-page__form" @submit.prevent="handleSubmit">
            <div class="abone-page__grid">
              <v-text-field
                v-model="form.name"
                :label="t('abone.name')"
                variant="outlined"
                prepend-inner-icon="mdi-account-outline"
                :rules="[rules.required]"
                rounded="lg"
                hide-details="auto"
              />
              <v-text-field
                v-model="form.surname"
                :label="t('abone.surname')"
                variant="outlined"
                prepend-inner-icon="mdi-account-outline"
                :rules="[rules.required]"
                rounded="lg"
                hide-details="auto"
              />
            </div>

            <v-text-field
              v-model="form.email"
              :label="t('abone.email')"
              type="email"
              variant="outlined"
              prepend-inner-icon="mdi-email-outline"
              :rules="[rules.required, rules.email]"
              rounded="lg"
              hide-details="auto"
            />

            <v-btn
              type="submit"
              color="primary"
              variant="flat"
              prepend-icon="mdi-email-check-outline"
              :loading="loading"
              rounded="lg"
              size="large"
              class="abone-page__submit"
              block
            >
              {{ t("abone.submit") }}
            </v-btn>

            <p class="abone-page__note">
              Bilgilerin yalnızca duyuru için kullanılır.
            </p>
          </v-form>
        </template>
      </section>
    </div>

    <v-snackbar
      v-model="snackbar.show"
      :color="snackbar.type"
      :timeout="snackbar.timeout"
      location="bottom"
      rounded="lg"
    >
      {{ snackbar.message }}
    </v-snackbar>
  </div>
</template>

<script setup lang="ts">
const formRef = ref();
const form = reactive({
  name: "",
  surname: "",
  email: "",
});

const loading = ref(false);
const submitted = ref(false);
const snackbar = reactive({
  show: false,
  type: "success" as "success" | "error",
  message: "",
  timeout: 3500,
});

const { t } = useAppLocale();

const rules = {
  required: (v: string) => !!v || t("contact.required"),
  email: (v: string) => /.+@.+\..+/.test(v) || t("contact.emailInvalid"),
};

useSeo({
  title: t("nav.subscribe"),
  description:
    "Gökgerdan Dergisi’ne abone ol — yeni dergi sayıları, blog yazıları ve sanatsal çalışmalardan e-posta ile haberdar ol.",
  url: "/abone-ol",
  breadcrumbs: [
    { name: "Anasayfa", url: "/" },
    { name: "Abone Ol", url: "/abone-ol" },
  ],
});

const { addSubscriber } = useSubscribers();

const handleSubmit = async () => {
  const result = await formRef.value?.validate();
  if (!result || !result.valid) return;

  loading.value = true;
  try {
    await addSubscriber({
      name: form.name,
      surname: form.surname,
      email: form.email,
    });

    submitted.value = true;
    formRef.value?.reset();
  } catch (e: unknown) {
    const err = e as { message?: string };
    snackbar.type = "error";
    snackbar.message = err?.message || "Bir hata oluştu. Lütfen tekrar deneyin.";
    snackbar.show = true;
    console.error(e);
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.abone-page {
  min-height: calc(100vh - 65px);
}

.abone-page__shell {
  display: grid;
  grid-template-columns: minmax(280px, 0.95fr) minmax(320px, 1.05fr);
  min-height: calc(100vh - 65px);
}

.abone-page__aside {
  position: relative;
  overflow: hidden;
  color: #f2efe8;
  background: #101b31;
}

.abone-page__aside-bg {
  position: absolute;
  inset: 0;
}

.abone-page__sky {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 80% 55% at 30% 0%, rgb(120 145 210 / 0.42) 0%, transparent 60%),
    radial-gradient(ellipse 50% 40% at 90% 70%, rgb(95 120 196 / 0.22) 0%, transparent 65%),
    linear-gradient(165deg, #071018 0%, #101b31 48%, #182746 100%);
}

.abone-page__orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(50px);
}

.abone-page__orb--a {
  width: 280px;
  height: 280px;
  top: 12%;
  right: -40px;
  background: rgb(111 138 210 / 0.3);
}

.abone-page__orb--b {
  width: 220px;
  height: 220px;
  bottom: 18%;
  left: -50px;
  background: rgb(105 240 174 / 0.12);
}

.abone-page__grid {
  position: absolute;
  inset: 0;
  opacity: 0.08;
  background-image:
    linear-gradient(rgb(242 239 232 / 0.4) 1px, transparent 1px),
    linear-gradient(90deg, rgb(242 239 232 / 0.4) 1px, transparent 1px);
  background-size: 56px 56px;
  mask-image: radial-gradient(ellipse 80% 70% at 40% 60%, #000 10%, transparent 75%);
}

.abone-page__veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgb(11 21 40 / 0.2) 0%,
    rgb(11 21 40 / 0.35) 40%,
    rgb(11 21 40 / 0.78) 100%
  );
}

.abone-page__aside-content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 0.85rem;
  min-height: 100%;
  padding: 2rem 2rem 2.5rem;
}

.abone-page__back {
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

.abone-page__back:hover {
  color: #fff;
}

.abone-page__eyebrow {
  margin: 0;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: rgb(186 200 235 / 0.9);
}

.abone-page__title {
  margin: 0;
  max-width: 11ch;
  font-family: "Fraunces", "Times New Roman", serif;
  font-size: clamp(2.4rem, 4vw, 3.5rem);
  font-weight: 800;
  line-height: 1.02;
  letter-spacing: -0.035em;
}

.abone-page__title em {
  display: block;
  font-style: italic;
  font-weight: 600;
  color: #bac8eb;
}

.abone-page__lede {
  margin: 0;
  max-width: 28rem;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 1.05rem;
  line-height: 1.55;
  color: rgb(242 239 232 / 0.82);
}

.abone-page__points {
  list-style: none;
  margin: 0.75rem 0 0;
  padding: 0;
  display: grid;
  gap: 0.65rem;
}

.abone-page__points li {
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.9rem;
  line-height: 1.4;
  color: rgb(242 239 232 / 0.88);
}

.abone-page__points .v-icon {
  color: rgb(var(--v-theme-primary));
  margin-top: 0.1rem;
}

.abone-page__quote {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid rgb(255 255 255 / 0.14);
}

.abone-page__quote p {
  margin: 0 0 0.35rem;
  font-family: "Fraunces", "Times New Roman", serif;
  font-size: 1.15rem;
  font-style: italic;
  color: #f7f4ee;
}

.abone-page__quote span {
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgb(186 200 235 / 0.8);
}

.abone-page__main {
  padding: 2rem 1.5rem 2.5rem;
  background: rgb(var(--v-theme-background));
  display: flex;
  flex-direction: column;
  justify-content: center;
}

@media (min-width: 960px) {
  .abone-page__main {
    padding: 2.5rem 2.75rem 3rem;
  }
}

.abone-page__form-head {
  margin-bottom: 1.5rem;
}

.abone-page__form-head h2 {
  margin: 0 0 0.35rem;
  font-family: "Fraunces", "Times New Roman", serif;
  font-size: 1.85rem;
  font-weight: 700;
  letter-spacing: -0.03em;
}

.abone-page__form-head p {
  margin: 0;
  font-family: "Outfit", system-ui, sans-serif;
  color: rgb(var(--v-theme-on-surface) / 0.65);
}

.abone-page__form {
  display: grid;
  gap: 0.95rem;
  max-width: 460px;
}

.abone-page__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.95rem;
}

@media (min-width: 700px) {
  .abone-page__grid {
    grid-template-columns: 1fr 1fr;
  }
}

.abone-page__submit {
  margin-top: 0.25rem;
  font-family: "Outfit", system-ui, sans-serif !important;
  font-weight: 700 !important;
  letter-spacing: 0.01em;
  text-transform: none !important;
  box-shadow: 0 10px 28px rgb(105 240 174 / 0.2);
}

.abone-page__note {
  margin: 0.15rem 0 0;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 0.8rem;
  color: rgb(var(--v-theme-on-surface) / 0.5);
  text-align: center;
}

.abone-page__success {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.85rem;
  max-width: 34rem;
}

.abone-page__success-icon {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: rgb(var(--v-theme-primary) / 0.16);
  color: rgb(var(--v-theme-primary));
}

.abone-page__success h2 {
  margin: 0;
  font-family: "Fraunces", "Times New Roman", serif;
  font-size: 2.2rem;
  letter-spacing: -0.03em;
}

.abone-page__success p {
  margin: 0;
  font-family: "Outfit", system-ui, sans-serif;
  font-size: 1.05rem;
  line-height: 1.55;
  color: rgb(var(--v-theme-on-surface) / 0.72);
}

.abone-page__success-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
  margin-top: 0.5rem;
}

.abone-page__success-actions .v-btn {
  font-family: "Outfit", system-ui, sans-serif !important;
  font-weight: 600 !important;
  text-transform: none !important;
}

@media (max-width: 959px) {
  .abone-page__shell {
    grid-template-columns: 1fr;
  }

  .abone-page__aside {
    min-height: 340px;
  }

  .abone-page__aside-content {
    padding: 4.5rem 1.35rem 1.75rem;
  }

  .abone-page__title {
    max-width: none;
  }

  .abone-page__points,
  .abone-page__quote {
    display: none;
  }
}
</style>
