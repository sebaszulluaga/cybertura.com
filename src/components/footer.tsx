"use client";

import Link from "next/link";
import { useTranslations } from "@/lib/i18n/i18n-provider";

export function Footer() {
  const { t } = useTranslations();

  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <Link
            href="/"
            className="text-lg font-black tracking-tight text-text"
          >
            CYBERTURA
          </Link>
          <p className="mt-3 max-w-md text-sm leading-6 text-text-muted">
            {t("footer.description")}
          </p>
        </div>

        <div className="flex flex-col gap-3 text-sm font-medium text-text-muted sm:flex-row sm:items-center">
          <Link href="/services" className="hover:text-text">
            {t("footer.services")}
          </Link>
          <Link href="/order" className="hover:text-text">
            {t("footer.order")}
          </Link>
          <span className="text-text-subtle">cybertura.com</span>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl px-4 text-xs font-medium text-text-subtle sm:px-6 lg:px-8">
        {t("footer.copyright")}
      </div>
    </footer>
  );
}
