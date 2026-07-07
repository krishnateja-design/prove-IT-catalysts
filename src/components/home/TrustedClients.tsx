"use client";

import { motion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { clientLogos } from "@/lib/site-data";

const marqueeLogos = [...clientLogos, ...clientLogos];

export function TrustedClients() {
  return (
    <section id="clients" className="relative overflow-hidden bg-white py-8">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"
        >
          <p className="text-sm font-black uppercase tracking-[0.18em] text-brand-purple">
            Trusted Clients
          </p>
          <p className="max-w-xl text-sm leading-6 text-brand-body">
            Product, support, and business teams have relied on PRove IT
            Catalysts for dependable execution.
          </p>
        </motion.div>
      </Container>

      <div className="group relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />
        <div className="flex overflow-hidden border-y border-brand-border bg-brand-paper/60 py-4">
          <div className="flex min-w-full shrink-0 animate-marquee gap-4 pr-4 group-hover:[animation-play-state:paused]">
            {marqueeLogos.map((logo, index) => (
              <div
                key={`${logo}-${index}`}
                className="flex h-16 min-w-56 items-center justify-center rounded-lg border border-brand-border bg-white px-6 shadow-sm"
              >
                <span className="text-center text-base font-black text-brand-ink">
                  {logo}
                </span>
              </div>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="flex min-w-full shrink-0 animate-marquee gap-4 pr-4 group-hover:[animation-play-state:paused]"
          >
            {marqueeLogos.map((logo, index) => (
              <div
                key={`${logo}-duplicate-${index}`}
                className="flex h-16 min-w-56 items-center justify-center rounded-lg border border-brand-border bg-white px-6 shadow-sm"
              >
                <span className="text-center text-base font-black text-brand-ink">
                  {logo}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
