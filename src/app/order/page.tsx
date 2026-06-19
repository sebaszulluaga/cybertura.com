"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Card } from "@/components/card";
import { OrderForm } from "@/components/order-form";
import { SectionHeading } from "@/components/section-heading";
import { isPackageId, PackageId } from "@/lib/packages";
import { useTranslations } from "@/lib/i18n/i18n-provider";

function OrderPageContent() {
  const searchParams = useSearchParams();
  const packageParam = searchParams.get("package");
  const selectedPackage: PackageId | undefined = isPackageId(packageParam)
    ? packageParam
    : undefined;
  const { t } = useTranslations();

  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 md:grid-cols-[0.9fr_1.1fr] md:items-start sm:px-6 lg:px-8">
      <div className="md:sticky md:top-28">
        <SectionHeading
          eyebrow={t("order.eyebrow")}
          title={t("order.title")}
          description={t("order.description")}
          align="left"
        />

        <Card className="mt-10 p-6">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-text-subtle">
            CYBERTURA
          </p>
          <p className="mt-4 text-base leading-8 text-text-muted">
            {t("order.formDescription")}
          </p>
        </Card>
      </div>

      <OrderForm key={selectedPackage || "none"} selectedPackage={selectedPackage} />
    </section>
  );
}

function OrderPageSkeleton() {
  const { t } = useTranslations();

  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 md:grid-cols-[0.9fr_1.1fr] md:items-start sm:px-6 lg:px-8">
      <div className="md:sticky md:top-28">
        <SectionHeading
          eyebrow={t("order.eyebrow")}
          title={t("order.title")}
          description={t("order.description")}
          align="left"
        />

        <Card className="mt-10 p-6">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-text-subtle">
            CYBERTURA
          </p>
          <p className="mt-4 text-base leading-8 text-text-muted">
            {t("order.formDescription")}
          </p>
        </Card>
      </div>

      <Card className="p-8">
        <div className="h-6 w-40 rounded-full bg-border" />
        <div className="mt-8 space-y-4">
          <div className="h-12 rounded-2xl bg-card-muted" />
          <div className="h-12 rounded-2xl bg-card-muted" />
          <div className="h-12 rounded-2xl bg-card-muted" />
          <div className="h-40 rounded-2xl bg-card-muted" />
          <div className="h-32 rounded-2xl bg-card-muted" />
        </div>
      </Card>
    </section>
  );
}

export default function OrderPage() {
  return (
    <main className="flex-1">
      <Suspense fallback={<OrderPageSkeleton />}>
        <OrderPageContent />
      </Suspense>
    </main>
  );
}
