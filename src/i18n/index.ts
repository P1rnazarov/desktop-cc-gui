import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { getClientStoreSync, writeClientStoreValue } from "../services/clientStorage";

export type SupportedLanguage = "zh" | "en" | "ru";

const supportedLanguages = new Set<SupportedLanguage>(["zh", "en", "ru"]);

const localeLoaders: Record<SupportedLanguage, () => Promise<{ default: Record<string, unknown> }>> = {
  en: () => import("./locales/en"),
  zh: () => import("./locales/zh"),
  ru: () => import("./locales/ru"),
};

const loadedLanguages = new Set<SupportedLanguage>();
const loadedResources: Partial<Record<SupportedLanguage, Record<string, unknown>>> = {};

function detectSystemLanguage(): SupportedLanguage {
  const candidates: string[] = [];
  if (typeof navigator !== "undefined") {
    if (Array.isArray(navigator.languages)) {
      candidates.push(...navigator.languages);
    }
    if (navigator.language) {
      candidates.push(navigator.language);
    }
  }
  for (const candidate of candidates) {
    const lower = candidate.toLowerCase();
    if (lower === "ru" || lower.startsWith("ru-")) {
      return "ru";
    }
    if (lower === "zh" || lower.startsWith("zh-")) {
      return "zh";
    }
  }
  return "en";
}

export function normalizeLanguage(lang: string | undefined): SupportedLanguage {
  if (!lang) {
    return detectSystemLanguage();
  }
  const lower = lang.toLowerCase();
  if (supportedLanguages.has(lower as SupportedLanguage)) {
    return lower as SupportedLanguage;
  }
  if (lower.startsWith("ru")) {
    return "ru";
  }
  if (lower.startsWith("zh")) {
    return "zh";
  }
  if (lower.startsWith("en")) {
    return "en";
  }
  return detectSystemLanguage();
}

const getStoredLanguage = (): string => {
  const stored = getClientStoreSync<string>("app", "language");
  if (stored && supportedLanguages.has(stored as SupportedLanguage)) {
    return stored;
  }
  return detectSystemLanguage();
};

export const saveLanguage = (lang: string): void => {
  writeClientStoreValue("app", "language", normalizeLanguage(lang));
};

if (initReactI18next && typeof initReactI18next === "object") {
  i18n.use(initReactI18next);
}

const i18nInstance = i18n;

async function loadLanguageResource(lang: string | undefined): Promise<SupportedLanguage> {
  const normalized = normalizeLanguage(lang);
  if (loadedLanguages.has(normalized)) {
    return normalized;
  }
  const resource = await localeLoaders[normalized]();
  loadedResources[normalized] = resource.default;
  if (i18nInstance.isInitialized && typeof i18nInstance.addResourceBundle === "function") {
    i18nInstance.addResourceBundle(normalized, "translation", resource.default, true, true);
  }
  loadedLanguages.add(normalized);
  return normalized;
}

const originalChangeLanguage = i18nInstance.changeLanguage.bind(i18nInstance);

i18nInstance.changeLanguage = (async (
  lang?: string,
  callback?: Parameters<typeof i18nInstance.changeLanguage>[1],
) => {
  const normalized = await loadLanguageResource(lang ?? getStoredLanguage());
  return originalChangeLanguage(normalized, callback);
}) as typeof i18nInstance.changeLanguage;

export const i18nReady = (async () => {
  const initialLanguage = await loadLanguageResource(getStoredLanguage());
  await i18nInstance.init({
    resources: {
      [initialLanguage]: {
        translation: loadedResources[initialLanguage] ?? {},
      },
    },
    lng: initialLanguage,
    fallbackLng: "en",
    interpolation: {
      escapeValue: false,
    },
  });
  return i18nInstance;
})();

export default i18n;
