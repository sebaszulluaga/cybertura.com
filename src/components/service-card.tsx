"use client";

import { Button } from "./button";
import { Card } from "./card";
import { PackageId } from "@/lib/packages";
import { useTranslations } from "@/lib/i18n/i18n-provider";

type ServiceCardProps = {
  id: PackageId;
  featured?: boolean;
};

export function ServiceCard({ id, featured = false }: ServiceCardProps) {
  const { t } = useTranslations();
  const dictionary = t as unknown as (path: string) => string | string[];
  const includes = dictionary(`packages.${id}.includes`);
  const includeItems = Array.isArray(includes) ? includes : String(includes).split("||");

  return (
    <Card
      as="article"
      className={`relative flex h-full flex-col sm:p-8 ${
        featured
          ? "border-primary/70 bg-gradient-to-b from-card-muted to-card shadow-glow"
          : "hover:-translate-y-1 hover:shadow-glow"
      }`}
    >
      {featured && (
        <span className="absolute right-6 top-6 rounded-full bg-accent px-3 py-1 text-xs font-black uppercase tracking-wide text-background">
          {t("services.bestValue")}
        </span>
      )}

      <div className="mb-8">
        <p
          className={`text-sm font-black uppercase tracking-[0.24em] ${
            featured ? "text-accent" : "text-accent"
          }`}
        >
          {dictionary(`packages.${id}.tagline`)}
        </p>
        <h3 className="mt-4 text-3xl font-black tracking-tight text-text">
          {dictionary(`packages.${id}.name`)}
        </h3>
        <p className="mt-5 text-base leading-7 text-text-muted">
          {dictionary(`packages.${id}.description`)}
        </p>
      </div>

      <div className="mb-8 space-y-3">
        <p className="text-sm font-black uppercase tracking-[0.2em] text-text-subtle">
          {t("services.includes")}
        </p>
        {includeItems.map((item) => (
          <div key={item} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            <span className="text-sm leading-6 text-text-muted">{item}</span>
          </div>
        ))}
      </div>

      <Button href={`/order?package=${id}`} variant="primary" size="md" className="mt-auto w-full">
        {t("services.choose")}
      </Button>
    </Card>
  );
}
