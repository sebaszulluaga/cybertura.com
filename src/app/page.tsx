"use client";

import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { SectionHeading } from "@/components/section-heading";
import { useTranslations } from "@/lib/i18n/i18n-provider";

const homeCards = [0, 1, 2, 3] as const;
const processSteps = [0, 1, 2] as const;

export default function HomePage() {
  const { t } = useTranslations();
  const label = (path: string) => t(path as never);

  return (
    <main className="flex-1">
      <section className="relative overflow-hidden">
        <div className="hero-glow absolute inset-x-0 top-0 -z-10 h-[34rem]" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 md:grid-cols-2 md:py-28 lg:px-8">
          <div className="animate-fade-in-up">
            <div className="mb-6 inline-flex rounded-full border border-border bg-card-muted px-4 py-2 text-sm font-black text-text shadow-card">
              {t("home.eyebrow")}
            </div>
            <h1 className="max-w-4xl text-5xl font-black tracking-tight text-text sm:text-7xl">
              {t("home.title")}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-text-muted sm:text-xl">
              {t("home.subtitle")}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="/order" variant="primary" size="lg">
                {t("home.primaryCta")}
              </Button>
              <Button href="/services" variant="secondary" size="lg">
                {t("home.secondaryCta")}
              </Button>
            </div>
            <p className="mt-6 text-sm font-bold text-text-subtle">
              {t("home.trustLabel")}
            </p>
          </div>

          <div className="relative animate-float hidden md:block">
            <div className="absolute -inset-8 -z-10 rounded-full bg-primary/20 blur-3xl" />
            <Card className="p-5">
              <div className="rounded-[1.5rem] border border-border bg-card-muted p-5">
                <div className="h-3 w-24 rounded-full bg-primary" />
                <div className="mt-8 space-y-3">
                  {[0, 1, 2, 3, 4].map((line) => (
                    <div key={line} className="h-3 rounded-full bg-border" />
                  ))}
                </div>
                <div className="mt-8 grid grid-cols-3 gap-3">
                  {[0, 1, 2].map((item) => (
                    <div key={item} className="h-16 rounded-2xl bg-primary/15" />
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>

        <div className="mx-auto grid max-w-7xl gap-4 px-4 pb-20 sm:grid-cols-3 sm:px-6 lg:px-8">
          {[
            {
              value: t("home.stats.speedValue"),
              label: t("home.stats.speedLabel"),
            },
            {
              value: t("home.stats.designValue"),
              label: t("home.stats.designLabel"),
            },
            {
              value: t("home.stats.seoValue"),
              label: t("home.stats.seoLabel"),
            },
          ].map((stat) => (
            <Card key={stat.label} className="p-6">
              <p className="text-3xl font-black tracking-tight text-text">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-black uppercase tracking-[0.18em] text-text-subtle">
                {stat.label}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("home.sectionEyebrow")}
          title={t("home.sectionTitle")}
          description={t("home.sectionDescription")}
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {homeCards.map((index) => (
            <Card
              key={index}
              className="group p-7 hover:-translate-y-1 hover:shadow-glow"
            >
              <div className="mb-6 grid h-12 w-12 place-items-center rounded-2xl bg-primary text-primary-foreground transition group-hover:scale-110">
                {index + 1}
              </div>
              <h3 className="text-xl font-black tracking-tight text-text">
                {label(`home.cards.${index}.title`)}
              </h3>
              <p className="mt-4 text-sm leading-7 text-text-muted">
                {label(`home.cards.${index}.description`)}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-card-muted py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t("home.processEyebrow")}
            title={t("home.processTitle")}
            description={t("home.processDescription")}
          />

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {processSteps.map((index) => (
              <Card key={index} className="p-8">
                <p className="text-sm font-black uppercase tracking-[0.24em] text-accent">
                  0{index + 1}
                </p>
                <h3 className="mt-6 text-2xl font-black tracking-tight text-text">
                  {label(`home.process.${index}.title`)}
                </h3>
                <p className="mt-4 text-base leading-8 text-text-muted">
                  {label(`home.process.${index}.description`)}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <Card className="overflow-hidden bg-gradient-to-br from-card-muted via-card to-primary/10 p-6 text-center sm:p-12 lg:p-16">
          <p className="text-sm font-black uppercase tracking-[0.28em] text-accent">
            CYBERTURA
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-black tracking-tight text-text sm:text-6xl">
            {t("home.cta.title")}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-text-muted">
            {t("home.cta.description")}
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/order" variant="primary" size="lg">
              {t("home.cta.primaryCta")}
            </Button>
            <Button href="/services" variant="secondary" size="lg">
              {t("home.cta.secondaryCta")}
            </Button>
          </div>
        </Card>
      </section>
    </main>
  );
}
