"use client";

import { FormEvent, useState } from "react";
import { Button } from "./button";
import { Card } from "./card";
import { Input, Textarea } from "./input";
import { PackageSelector } from "./package-selector";
import { PackageId } from "@/lib/packages";
import { useTranslations } from "@/lib/i18n/i18n-provider";

type OrderFormData = {
  name: string;
  email: string;
  country: string;
  packageId: PackageId;
  description: string;
};

type OrderErrors = Partial<Record<keyof OrderFormData, string>>;

type OrderPageProps = {
  selectedPackage?: PackageId;
};

const initialForm = (selectedPackage?: PackageId): OrderFormData => ({
  name: "",
  email: "",
  country: "",
  packageId: selectedPackage || "business",
  description: "",
});

export function OrderForm({ selectedPackage }: OrderPageProps) {
  const { t } = useTranslations();
  const [form, setForm] = useState<OrderFormData>(() => initialForm(selectedPackage));
  const [errors, setErrors] = useState<OrderErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [success, setSuccess] = useState(false);

  const updateField = (field: keyof OrderFormData, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = (): OrderErrors => {
    const nextErrors: OrderErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = t("order.validation.name");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = t("order.validation.email");
    }

    if (!form.packageId) {
      nextErrors.packageId = t("order.validation.packageId");
    }

    if (form.description.trim().length < 12) {
      nextErrors.description = t("order.validation.description");
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/telegram", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          country: form.country.trim(),
          packageId: form.packageId,
          description: form.description.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("Telegram request failed");
      }

      setSuccess(true);
      setForm(initialForm(form.packageId));
    } catch {
      setStatus("error");
    } finally {
      setStatus("idle");
    }
  };

  if (success) {
    return (
      <Card className="text-center">
        <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-primary text-3xl font-black text-primary-foreground shadow-glow">
          ✓
        </div>
        <h2 className="text-3xl font-black tracking-tight text-text sm:text-4xl">
          {t("order.successTitle")}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-8 text-text-muted">
          {t("order.successDescription")}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:mx-auto sm:max-w-md sm:flex-row">
          <Button href="/order" variant="primary" size="lg" className="w-full">
            {t("order.successAction")}
          </Button>
          <Button href="/services" variant="secondary" size="lg" className="w-full">
            {t("order.backToServices")}
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card as="form" onSubmit={handleSubmit} className="sm:p-8" noValidate>
      <div className="mb-8">
        <p className="text-sm font-black uppercase tracking-[0.22em] text-accent">
          {t("order.eyebrow")}
        </p>
        <h2 className="mt-4 text-3xl font-black tracking-tight text-text sm:text-4xl">
          {t("order.formTitle")}
        </h2>
        <p className="mt-4 text-base leading-8 text-text-muted">
          {t("order.formDescription")}
        </p>
      </div>

      <div className="grid gap-5">
        <Input
          id="name"
          label={t("order.nameLabel")}
          value={form.name}
          onChange={(event) => updateField("name", event.target.value)}
          placeholder={t("order.namePlaceholder")}
          autoComplete="name"
          error={errors.name}
        />

        <Input
          id="email"
          type="email"
          label={t("order.emailLabel")}
          value={form.email}
          onChange={(event) => updateField("email", event.target.value)}
          placeholder={t("order.emailPlaceholder")}
          autoComplete="email"
          error={errors.email}
        />

        <Input
          id="country"
          label={t("order.countryLabel")}
          value={form.country}
          onChange={(event) => updateField("country", event.target.value)}
          placeholder={t("order.countryPlaceholder")}
          autoComplete="country-name"
          hint={t("order.countryHint")}
        />

        <PackageSelector
          selectedPackage={form.packageId}
          onChange={(packageId) => setForm((current) => ({ ...current, packageId }))}
        />
        {errors.packageId && (
          <p className="-mt-3 text-sm font-semibold text-destructive">{errors.packageId}</p>
        )}

        <Textarea
          id="description"
          label={t("order.descriptionLabel")}
          value={form.description}
          onChange={(event) => updateField("description", event.target.value)}
          placeholder={t("order.descriptionPlaceholder")}
          rows={6}
          error={errors.description}
        />

        {status === "error" && (
          <div className="rounded-2xl border border-destructive bg-destructive/10 px-4 py-3 text-sm font-semibold text-destructive">
            {t("order.error")}
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={status === "submitting"}
          className="mt-2 w-full"
        >
          {status === "submitting" ? t("order.sending") : t("order.submit")}
        </Button>
      </div>
    </Card>
  );
}
