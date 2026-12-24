import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { DEFAULT_LANG, LANG_STORAGE_KEY } from "@/data/site";
import { TRANSLATIONS, type Lang } from "@/data/translations";

type LanguageValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Interface copy in the active language. */
  t: (typeof TRANSLATIONS)[Lang];
};

const LanguageContext = createContext<LanguageValue | null>(null);

function isLang(value: unknown): value is Lang {
  return value === "en" || value === "id";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  // The saved choice is read after hydration so server and first client render match.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (isLang(saved)) setLangState(saved);
    } catch {
      // Storage can be blocked; the default language stays.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Not persisted; the switch still applies for this visit.
    }
  }, []);

  const value = useMemo<LanguageValue>(
    () => ({ lang, setLang, t: TRANSLATIONS[lang] }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageValue {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside LanguageProvider");
  return value;
}
