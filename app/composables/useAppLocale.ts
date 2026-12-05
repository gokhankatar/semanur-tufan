import tr from "~/locales/tr";
import en from "~/locales/en";

export type LocaleCode = "tr" | "en";

const LOCALE_KEY = "semanur-tufan-locale";

const messages = { tr, en } as const;

const locale = ref<LocaleCode>("tr");
let initialized = false;

type Dict = Record<string, unknown>;

function getByPath(obj: Dict, path: string): string | undefined {
  const parts = path.split(".");
  let cur: unknown = obj;
  for (const p of parts) {
    if (!cur || typeof cur !== "object") return undefined;
    cur = (cur as Dict)[p];
  }
  return typeof cur === "string" ? cur : undefined;
}

function interpolate(str: string, params?: Record<string, string | number>) {
  if (!params) return str;
  return str.replace(/\{(\w+)\}/g, (_, key: string) =>
    params[key] !== undefined ? String(params[key]) : `{${key}}`,
  );
}

export const localeOptions = [
  {
    code: "tr" as const,
    labelKey: "lang.tr",
    short: "TR",
    flag: "https://flagcdn.com/w40/tr.png",
    flag2x: "https://flagcdn.com/w80/tr.png",
  },
  {
    code: "en" as const,
    labelKey: "lang.en",
    short: "EN",
    flag: "https://flagcdn.com/w40/gb.png",
    flag2x: "https://flagcdn.com/w80/gb.png",
  },
] as const;

/** App i18n — named useAppLocale to avoid clashing with Vuetify's useLocale */
export function useAppLocale() {
  const t = (key: string, params?: Record<string, string | number>) => {
    const fromCurrent = getByPath(messages[locale.value] as Dict, key);
    const fromFallback = getByPath(messages.tr as Dict, key);
    const raw = fromCurrent ?? fromFallback ?? key;
    return interpolate(raw, params);
  };

  const applyDocumentLang = (code: LocaleCode) => {
    if (!import.meta.client || typeof document === "undefined") return;
    document.documentElement.lang = code === "tr" ? "tr" : "en";
  };

  const setLocale = (code: LocaleCode) => {
    locale.value = code;
    if (import.meta.client) {
      localStorage.setItem(LOCALE_KEY, code);
      applyDocumentLang(code);
    }
  };

  const initLocale = () => {
    if (!import.meta.client || initialized) return;
    initialized = true;
    const saved = localStorage.getItem(LOCALE_KEY);
    if (saved === "tr" || saved === "en") {
      locale.value = saved;
    } else {
      locale.value = "tr";
      localStorage.setItem(LOCALE_KEY, "tr");
    }
    applyDocumentLang(locale.value);
  };

  const currentOption = computed(
    () => localeOptions.find((o) => o.code === locale.value) ?? localeOptions[0],
  );

  return {
    locale: readonly(locale),
    setLocale,
    initLocale,
    t,
    currentOption,
    options: localeOptions,
  };
}
