import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";

export type Lang = "id" | "en";
export type L = { id: string; en: string };

type I18n = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  tr: (text: L) => string;
  t: (id: string, en: string) => string;
  date: (iso: string) => string;
};

const STORAGE_KEY = "ykantor-lang";
const I18nContext = createContext<I18n | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("id");

  // Read the saved choice after hydration so the server and first client render match.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "id" || saved === "en") setLangState(saved);
    } catch {
      toast.error("Preferensi bahasa tidak dapat dibaca.");
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      toast.error(next === "id" ? "Bahasa tidak tersimpan." : "Language could not be saved.");
    }
  }, []);

  const value = useMemo<I18n>(
    () => ({
      lang,
      setLang,
      tr: (text) => text[lang],
      t: (id, en) => (lang === "id" ? id : en),
      date: (iso) =>
        new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
          timeZone: "UTC",
        }).format(new Date(iso)),
    }),
    [lang, setLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18n {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside I18nProvider");
  return value;
}
