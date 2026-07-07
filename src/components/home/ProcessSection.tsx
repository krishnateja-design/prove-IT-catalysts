"use client";

import { motion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/lib/site-data";

export function ProcessSection() {
  return (
    <section id="process" className="bg-brand-wash py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="It is a perfect way"
          title="How PRove IT Catalysts works"
          description="A cleaner delivery rhythm for planning, design, development, launch, and support."
        />

        <div className="relative mt-16">
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 top-12 hidden h-1 w-full origin-left rounded-full bg-brand-gradient lg:block"
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.28 }}
                  transition={{
                    duration: 0.62,
                    delay: index * 0.09,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  whileHover={{ y: -8 }}
                  className="group relative rounded-lg border border-brand-border bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-card"
                >
                  <div className="relative z-10 flex items-center justify-between gap-4">
                    <span className="text-sm font-black uppercase tracking-[0.18em] text-brand-orange">
                      {item.step}
                    </span>
                    <span className="grid size-14 place-items-center rounded-lg bg-brand-wash text-brand-purple transition duration-300 group-hover:bg-brand-gradient group-hover:text-white group-hover:shadow-glow">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-8 text-xl font-black text-brand-ink">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-brand-body">
                    {item.description}
                  </p>
                  <div className="mt-6 h-1 w-12 rounded-full bg-brand-gradient transition-all duration-300 group-hover:w-24" />
                </motion.article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
