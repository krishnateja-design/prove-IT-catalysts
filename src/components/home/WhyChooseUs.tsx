"use client";

import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { heroStats, reasons } from "@/lib/site-data";

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-brand-paper py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="lg:sticky lg:top-28"
          >
            <div className="relative overflow-hidden rounded-lg border border-brand-border bg-white p-3 shadow-card">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80"
                  alt="PRove IT Catalysts team planning a digital project"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                  priority={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/62 via-brand-ink/8 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 rounded-lg border border-white/24 bg-white/86 p-4 shadow-card backdrop-blur">
                  <p className="text-sm font-black uppercase tracking-[0.18em] text-brand-purple">
                    Best Ever Services
                  </p>
                  <p className="mt-2 text-2xl font-black text-brand-ink">
                    1520+ projects done
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <div>
            <SectionHeading
              align="left"
              eyebrow="Why Choose Us"
              title="A practical technology partner for product, support, and growth teams"
              description="PRove IT Catalysts combines modern digital delivery with the support discipline businesses need after launch."
            />

            <div className="mt-10 grid gap-4">
              {reasons.map((reason, index) => {
                const Icon = reason.icon;
                return (
                  <motion.article
                    key={reason.title}
                    initial={{ opacity: 0, x: 32 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.62,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1]
                    }}
                    className="group rounded-lg border border-brand-border bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-card"
                  >
                    <div className="flex gap-4">
                      <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-brand-wash text-brand-purple transition duration-300 group-hover:bg-brand-gradient group-hover:text-white">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-lg font-black text-brand-ink">
                          {reason.title}
                        </h3>
                        <p className="mt-2 text-sm leading-7 text-brand-body">
                          {reason.description}
                        </p>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {heroStats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.58,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  className="rounded-lg border border-brand-border bg-white p-5 shadow-sm"
                >
                  <CheckCircle2 className="size-5 text-brand-orange" aria-hidden="true" />
                  <p className="mt-4 text-3xl font-black text-brand-ink">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm font-black text-brand-purple">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
