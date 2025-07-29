import { useLanguage } from "@/context/LanguageContext";
import enCommon from "@/locales/en/common.json";
import arCommon from "@/locales/ar/common.json";

const translations = {
  en: { common: enCommon },
  ar: { common: arCommon },
};

export function useTranslation() {
  const { currentLanguage } = useLanguage();
  const t = (key: string) => {
    if (!currentLanguage || !translations[currentLanguage as keyof typeof translations]) {
      return key;
    }
    const namespaceObj = translations[currentLanguage as keyof typeof translations].common;
    if (!namespaceObj) return key;
    const keys = key.split('.');
    let value: unknown = namespaceObj;
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = (value as Record<string, unknown>)[k];
      } else {
        return key;
      }
    }
    return (value as string) || key;
  };
  return { t, currentLanguage };
}
