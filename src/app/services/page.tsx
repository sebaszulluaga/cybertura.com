"use client";

import { Card } from "@/components/card";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { useTranslations } from "@/lib/i18n/i18n-provider";
import { packageIds } from "@/lib/packages";

const detailCards = [0, 1, 2] as const;

export default function ServicesPage() {
  const { t } = useTranslations();
  const label = (path: string) => t(path as never);

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("services.eyebrow")}
          title={t("services.title")}
          description={t("services.description")}
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {packageIds.map((packageId) => (
            <ServiceCard key={packageId} id={packageId} featured={packageId === "business"} />
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-card-muted py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="CYBERTURA"
            title={t("services.detailsTitle")}
            description={t("services.detailsDescription")}
          />

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {detailCards.map((index) => (
              <Card key={index} className="p-8">
                <div className="mb-6 h-10 w-10 rounded-2xl bg-primary" />
                <h3 className="text-2xl font-black tracking-tight text-text">
                  {label(`services.detailCards.${index}.title`)}
                </h3>
                <p className="mt-4 text-base leading-8 text-text-muted">
                  {label(`services.detailCards.${index}.description`)}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
