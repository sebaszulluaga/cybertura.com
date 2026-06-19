"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "./button";
import { LanguageToggle } from "./language-toggle";
import { useTranslations } from "@/lib/i18n/i18n-provider";

export function Navbar() {
  const pathname = usePathname();
  const { t } = useTranslations();

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-full text-base font-black tracking-tight text-text transition hover:opacity-80"
          aria-label="CYBERTURA"
        >
          <span className="grid h-8 w-12 shrink-0 place-items-center sm:h-10 sm:w-[60px]">
            <Image
              src="/logocybertura.png"
              alt="CYBERTURA logo"
              fill
              sizes="(max-width: 640px) 48px, 60px"
              className="object-contain"
              priority
            />
          </span>
          <span className="hidden text-base font-black tracking-tight text-text sm:inline">CYBERTURA</span>
        </Link>

        <nav className="flex items-center gap-2">
          <Link
            href="/services"
            className={`rounded-full px-4 py-2 text-sm font-bold transition ${
              pathname === "/services"
                ? "bg-primary text-primary-foreground"
                : "text-text-muted hover:bg-card-muted hover:text-text"
            }`}
          >
            {t("nav.services")}
          </Link>
          <Button href="/order" variant="secondary" size="md" className="hidden sm:inline-flex">
            {t("nav.order")}
          </Button>
          <LanguageToggle />
        </nav>
      </div>
    </header>
  );
}
