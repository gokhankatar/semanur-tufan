export type ThemePreference = "system" | "dark" | "light";

const THEME_KEY = "semanur-tufan-theme";

const preference = ref<ThemePreference>("system");
let mediaQuery: MediaQueryList | null = null;
let mediaHandler: ((e: MediaQueryListEvent) => void) | null = null;
let initialized = false;

function resolveTheme(pref: ThemePreference): "dark" | "light" {
  if (pref === "dark" || pref === "light") return pref;
  if (import.meta.client && typeof window !== "undefined") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  return "dark";
}

function readStored(): ThemePreference {
  if (!import.meta.client) return "system";
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === "system" || saved === "dark" || saved === "light") return saved;
  return "system";
}

export function useThemePreference() {
  const theme = useTheme();
  const { loadStoredPrimary } = useThemeColor();

  const applyPreference = (pref: ThemePreference) => {
    preference.value = pref;
    const resolved = resolveTheme(pref);
    theme.change(resolved);
    if (import.meta.client) {
      localStorage.setItem(THEME_KEY, pref);
      loadStoredPrimary();
    }
  };

  const detachSystemListener = () => {
    if (mediaQuery && mediaHandler) {
      mediaQuery.removeEventListener("change", mediaHandler);
    }
    mediaQuery = null;
    mediaHandler = null;
  };

  const attachSystemListener = () => {
    detachSystemListener();
    if (!import.meta.client || typeof window === "undefined") return;
    mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    mediaHandler = () => {
      if (preference.value === "system") {
        theme.change(resolveTheme("system"));
        loadStoredPrimary();
      }
    };
    mediaQuery.addEventListener("change", mediaHandler);
  };

  const init = () => {
    if (!import.meta.client || initialized) return;
    initialized = true;
    const stored = readStored();
    applyPreference(stored);
    attachSystemListener();
  };

  const setPreference = (pref: ThemePreference) => {
    applyPreference(pref);
    if (pref === "system") attachSystemListener();
  };

  const themeIcon = computed(() => {
    if (preference.value === "system") return "mdi-theme-light-dark";
    if (preference.value === "dark") return "mdi-weather-night";
    return "mdi-weather-sunny";
  });

  const themeLabel = computed(() => {
    if (preference.value === "system") return "Sistem";
    if (preference.value === "dark") return "Koyu";
    return "Açık";
  });

  return {
    preference: readonly(preference),
    setPreference,
    init,
    themeIcon,
    themeLabel,
    options: [
      { value: "system" as const, label: "Sistem", icon: "mdi-theme-light-dark" },
      { value: "dark" as const, label: "Koyu", icon: "mdi-weather-night" },
      { value: "light" as const, label: "Açık", icon: "mdi-weather-sunny" },
    ],
  };
}
