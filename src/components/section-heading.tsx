"use client";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={`mx-auto max-w-3xl ${
        align === "center" ? "text-center" : "text-left"
      }`}
    >
      <p className="mb-3 text-sm font-black uppercase tracking-[0.28em] text-accent">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-black tracking-tight text-text sm:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-8 text-text-muted sm:text-lg">
        {description}
      </p>
    </div>
  );
}
