"use client";

import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className
}: SectionHeadingProps) {
  return (
    <Reveal
      direction="blur"
      className={cn(
        "mx-auto max-w-3xl",
        align === "center" ? "text-center" : "mx-0 text-left",
        className
      )}
    >
      <span className="mb-4 inline-flex rounded-full border border-brand-border bg-white/75 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-purple shadow-sm backdrop-blur">
        {eyebrow}
      </span>
      <h2 className="text-3xl font-black leading-tight tracking-normal text-brand-ink sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-base leading-8 text-brand-body sm:text-lg">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
