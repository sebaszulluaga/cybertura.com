"use client";

import { useTranslations } from "@/lib/i18n/i18n-provider";
import { locales, Locale } from "@/lib/i18n/dictionaries";

export function LanguageToggle() {
  const { locale, setLocale, t } = useTranslations();

  return (
    <div
      className="flex items-center gap-1 rounded-full border border-border bg-card-muted p-1"
      aria-label={t("nav.language")}
    >
      {locales.map((nextLocale) => {
        const active = locale === nextLocale;

        return (
          <button
            key={nextLocale}
            type="button"
            onClick={() => setLocale(nextLocale as Locale)}
            className={`rounded-full px-3 py-1.5 text-xs font-black uppercase tracking-wide transition ${
              active
                ? "bg-primary text-primary-foreground"
                : "text-text-muted hover:bg-card hover:text-text"
            }`}
          >
            {nextLocale}
          </button>
        );
      })}
    </div>
  );
}
