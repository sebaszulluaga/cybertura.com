"use client";

import { PackageId, packageIds } from "@/lib/packages";
import { useTranslations } from "@/lib/i18n/i18n-provider";

type PackageSelectorProps = {
  selectedPackage: PackageId;
  onChange: (packageId: PackageId) => void;
};

export function PackageSelector({ selectedPackage, onChange }: PackageSelectorProps) {
  const { t } = useTranslations();
  const dictionary = t as (path: string) => string;

  return (
    <div className="rounded-[1.5rem] border border-border bg-card-muted p-4 sm:p-6">
      <div className="mb-5">
        <p className="text-sm font-black uppercase tracking-[0.22em] text-text-subtle">
          {t("order.packageLabel")}
        </p>
        <h3 className="mt-3 text-xl font-black tracking-tight text-text">
          {t("order.packageTitle")}
        </h3>
        <p className="mt-2 text-sm leading-6 text-text-muted">
          {t("order.packageDescription")}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {packageIds.map((packageId) => {
          const active = selectedPackage === packageId;

          return (
            <button
              key={packageId}
              type="button"
              onClick={() => onChange(packageId)}
              aria-pressed={active}
              className={`flex min-h-28 flex-col rounded-2xl border p-4 text-left transition focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 ${
                active
                  ? "border-primary bg-primary/10 text-text shadow-glow"
                  : "border-border bg-card text-text hover:border-primary/60 hover:bg-card-muted"
              }`}
            >
              <span className="text-base font-black text-text">
                {dictionary(`packages.${packageId}.name`)}
              </span>
              <span className="mt-2 text-sm leading-5 text-text-muted">
                {dictionary(`packages.${packageId}.short`)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
