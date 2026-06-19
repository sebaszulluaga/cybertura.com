"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { defaultLocale, dictionaries, Locale } from "./dictionaries";

type TranslationValue = string | number | boolean | null | undefined;
type TranslationPath =
  | "nav.services"
  | "nav.order"
  | "nav.language"
  | "home.eyebrow"
  | "home.title"
  | "home.subtitle"
  | "home.primaryCta"
  | "home.secondaryCta"
  | "home.trustLabel"
  | "home.stats.speedLabel"
  | "home.stats.speedValue"
  | "home.stats.designLabel"
  | "home.stats.designValue"
  | "home.stats.seoLabel"
  | "home.stats.seoValue"
  | "home.sectionEyebrow"
  | "home.sectionTitle"
  | "home.sectionDescription"
  | "home.processEyebrow"
  | "home.processTitle"
  | "home.processDescription"
  | "home.cta.title"
  | "home.cta.description"
  | "home.cta.primaryCta"
  | "home.cta.secondaryCta"
  | "services.eyebrow"
  | "services.title"
  | "services.description"
  | "services.cta"
  | "services.bestValue"
  | "services.includes"
  | "services.choose"
  | "services.detailsTitle"
  | "services.detailsDescription"
  | "order.eyebrow"
  | "order.title"
  | "order.description"
  | "order.formTitle"
  | "order.formDescription"
  | "order.nameLabel"
  | "order.namePlaceholder"
  | "order.emailLabel"
  | "order.emailPlaceholder"
  | "order.countryLabel"
  | "order.countryPlaceholder"
  | "order.countryHint"
  | "order.packageLabel"
  | "order.packageTitle"
  | "order.packageDescription"
  | "order.descriptionLabel"
  | "order.descriptionPlaceholder"
  | "order.required"
  | "order.submit"
  | "order.sending"
  | "order.successTitle"
  | "order.successDescription"
  | "order.successAction"
  | "order.anotherRequest"
  | "order.backToServices"
  | "order.error"
  | "order.validation.name"
  | "order.validation.email"
  | "order.validation.packageId"
  | "order.validation.description"
  | "footer.description"
  | "footer.copyright"
  | "footer.services"
  | "footer.order";

type I18nContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (path: TranslationPath) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

function getStoredLocale(): Locale {
  if (typeof window === "undefined") return defaultLocale;
  const stored = window.localStorage.getItem("cybertura.locale");
  return stored === "en" ? "en" : "es";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => getStoredLocale());

  const setLocale = (nextLocale: Locale) => {
    setLocaleState(nextLocale);
    window.localStorage.setItem("cybertura.locale", nextLocale);
    document.documentElement.lang = nextLocale;
  };

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo<I18nContextValue>(() => {
    const dictionary = dictionaries[locale];

    return {
      locale,
      setLocale,
      t: (path: TranslationPath) => {
        const value = path.split(".").reduce<TranslationValue>(
          (current, key) => {
            if (current && typeof current === "object" && key in current) {
              return (current as Record<string, TranslationValue>)[key];
            }

            return undefined;
          },
          dictionary as unknown as TranslationValue,
        );

        return typeof value === "string" ? value : path;
      },
    };
  }, [locale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useTranslations() {
  const context = useContext(I18nContext);

  if (!context) {
    throw new Error("useTranslations must be used inside LanguageProvider");
  }

  return context;
}
