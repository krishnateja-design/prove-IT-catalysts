"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const caseStudies = [
  {
    tag: "CASE STUDY • E-COMMERCE",
    title: "E-Commerce Platform Overhaul",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=72",
    description:
      "Helping a leading US retailer achieve measurable digital growth through a faster, high-performance commerce experience.",
    result: "3.2×",
    resultLabel: "Conversion Growth",
    secondResult: "68%",
    secondLabel: "Faster Page Load",
  },
  {
    tag: "CASE STUDY • HEALTHCARE",
    title: "Medical Billing Transformation",
    image:
      "https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=900&q=72",
    description:
      "40% faster claims processing and 62% reduction in denial rates for a multi-specialty healthcare group.",
    result: "40%",
    resultLabel: "Faster Claims",
    secondResult: "62%",
    secondLabel: "Lower Denials",
  },
  {
    tag: "CASE STUDY • AI AUTOMATION",
    title: "AI Customer Support Agent",
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=72",
    description:
      "60% reduction in support ticket volume with 24/7 autonomous Tier-1 resolution for a SaaS platform.",
    result: "60%",
    resultLabel: "Fewer Tickets",
    secondResult: "24/7",
    secondLabel: "Tier-1 Resolution",
  },
];

export function WhyChooseUs() {
  const [featured, ...sideCases] = caseStudies;

  return (
    <section id="case-studies" className="render-optimized bg-[linear-gradient(180deg,#e8f7fa_0%,#f7fcfd_52%,#eef9fb_100%)] py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading
            align="center"
            eyebrow="Our Work"
            title="Results That Define Our Reputation."
            description="Measurable outcomes across commerce, healthcare operations, and AI-powered automation."
          />
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          {/* FEATURED CARD */}
          <motion.a
  href="/case-studies"
  initial={{ opacity: 0, y: 34 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
  className="group h-full overflow-hidden rounded-lg border border-brand-border bg-white shadow-sm outline-none transition duration-300 hover:-translate-y-1 hover:shadow-card focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:ring-offset-4 lg:bg-brand-ink lg:shadow-card lg:duration-500"
>
  <article className="grid min-h-[267px] grid-cols-[0.9fr_1.1fr] lg:hidden">
    <div className="relative overflow-hidden">
      <Image
        src={featured.image}
        alt={featured.title}
        fill
        sizes="40vw"
        className="object-cover transition duration-700 group-hover:scale-110"
      />
    </div>

    <div className="p-5">
      <p className="text-xs font-black uppercase tracking-[0.16em] text-brand-purple">
        {featured.tag}
      </p>

      <h3 className="mt-3 text-lg font-black leading-tight text-brand-ink">
        {featured.title}
      </h3>

      <p className="mt-3 line-clamp-3 text-sm leading-6 text-brand-body">
        {featured.description}
      </p>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div>
          <p className="text-2xl font-black text-brand-ink">
            {featured.result}
          </p>
          <p className="mt-1 text-xs font-bold leading-5 text-brand-body">
            {featured.resultLabel}
          </p>
        </div>

        <div>
          <p className="text-2xl font-black text-brand-orange">
            {featured.secondResult}
          </p>
          <p className="mt-1 text-xs font-bold leading-5 text-brand-body">
            {featured.secondLabel}
          </p>
        </div>
      </div>

      <span className="mt-4 inline-flex items-center gap-2 text-sm font-black text-brand-orange transition duration-300 group-hover:gap-3">
        View Case Study
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </span>
    </div>
  </article>

  <article className="relative hidden h-full min-h-[560px] overflow-hidden lg:block">
    <Image
      src={featured.image}
      alt={featured.title}
      fill
      sizes="(min-width: 1024px) 65vw, 100vw"
      className="object-cover transition duration-700 group-hover:scale-105"
    />

    {/* Light Bottom Gradient */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />

    {/* Tag */}
    <div className="absolute left-6 top-6 z-20">
      <span className="rounded-full bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-brand-purple shadow-sm">
        {featured.tag}
      </span>
    </div>

    {/* Content */}
    <div className="absolute inset-x-0 bottom-0 z-20 p-8 sm:p-10">
      <h3 className="max-w-xl text-4xl font-black leading-tight text-white sm:text-5xl">
        {featured.title}
      </h3>

      <p className="mt-5 max-w-xl text-lg leading-8 text-gray-100">
        {featured.description}
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        <div className="rounded-lg bg-white/15 px-6 py-5 backdrop-blur-md">
          <p className="text-4xl font-black text-white">
            {featured.result}
          </p>

          <p className="mt-2 text-sm font-medium text-gray-200">
            {featured.resultLabel}
          </p>
        </div>

        <div className="rounded-lg bg-white/15 px-6 py-5 backdrop-blur-md">
          <p className="text-4xl font-black text-white">
            {featured.secondResult}
          </p>

          <p className="mt-2 text-sm font-medium text-gray-200">
            {featured.secondLabel}
          </p>
        </div>
      </div>

      <span className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-white transition duration-300 group-hover:gap-3">
        View Case Study
        <ArrowUpRight className="size-4" />
      </span>
    </div>
  </article>
</motion.a>

          <div className="grid gap-6">
            {sideCases.map((item, index) => (
              <motion.a
                key={item.title}
                href="/case-studies"
                initial={{ opacity: 0, x: 34 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group overflow-hidden rounded-lg border border-brand-border bg-white shadow-sm outline-none transition duration-300 hover:-translate-y-1 hover:shadow-card focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:ring-offset-4"
              >
                <article className="grid min-h-[267px] grid-cols-[0.9fr_1.1fr]">
                  <div className="relative overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(min-width: 1024px) 22vw, 40vw"
                      className="object-cover transition duration-700 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-5">
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-brand-purple">
                      {item.tag}
                    </p>

                    <h3 className="mt-3 text-lg font-black leading-tight text-brand-ink">
                      {item.title}
                    </h3>

                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-brand-body">
                      {item.description}
                    </p>

                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-2xl font-black text-brand-ink">
                          {item.result}
                        </p>
                        <p className="mt-1 text-xs font-bold leading-5 text-brand-body">
                          {item.resultLabel}
                        </p>
                      </div>

                      <div>
                        <p className="text-2xl font-black text-brand-orange">
                          {item.secondResult}
                        </p>
                        <p className="mt-1 text-xs font-bold leading-5 text-brand-body">
                          {item.secondLabel}
                        </p>
                      </div>
                    </div>

                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-black text-brand-orange transition duration-300 group-hover:gap-3">
                      View Case Study
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </span>
                  </div>
                </article>
              </motion.a>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 flex justify-center"
        >
          <a
            href="/case-studies"
            className="inline-flex items-center gap-2 rounded-full bg-brand-gradient px-8 py-4 text-sm font-black text-white shadow-card transition duration-300 hover:-translate-y-1 hover:gap-3"
          >
            View All Case Studies
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
