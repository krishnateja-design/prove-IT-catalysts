"use client";

import { ArrowRight, CalendarDays } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function CTASection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isSectionInView = useInView(sectionRef, { amount: 0.1 });

  return (
    <section ref={sectionRef} id="contact" className="render-optimized bg-[linear-gradient(180deg,#dff3f8_0%,#eef9fb_100%)] pb-20 sm:pb-24 lg:pb-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="relative isolate overflow-hidden rounded-lg bg-[linear-gradient(135deg,#0b5f78_0%,#0a7892_50%,#00a4c8_100%)] px-6 py-14 shadow-card sm:px-10 sm:py-16 lg:px-16"
        >
          <motion.div
            aria-hidden="true"
            animate={isSectionInView ? { x: [0, 16, 0], y: [0, -10, 0] } : { x: 0, y: 0 }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-[-10%] top-[-12rem] h-72 rotate-[-5deg] bg-[linear-gradient(100deg,rgba(8,50,71,0.58),rgba(0,109,146,0.50),rgba(0,164,200,0.44),rgba(95,227,240,0.22))] blur-3xl"
          />
          <motion.div
            aria-hidden="true"
            animate={isSectionInView ? { x: [0, -18, 0], y: [0, 12, 0] } : { x: 0, y: 0 }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-[-8%] bottom-[-12rem] h-72 rotate-[4deg] bg-[linear-gradient(90deg,rgba(95,227,240,0.24),rgba(0,109,146,0.46),rgba(0,164,200,0.34))] blur-3xl"
          />
          <div className="relative mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-white backdrop-blur">
              Let's Discuss
            </span>
            <h2 className="mt-6 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
              Ready to Transform Your Business?
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/78 sm:text-lg">
              Let&apos;s have a focused conversation about your goals. No
              obligation. No boilerplate pitch. Just a strategic discussion
              about what&apos;s possible.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <MagneticButton
                href="/contact"
                variant="light"
                icon={<CalendarDays className="size-4" aria-hidden="true" />}
              >
                Schedule a Free Strategy Call
              </MagneticButton>
              <MagneticButton
                href="/services"
                variant="secondary"
                icon={<ArrowRight className="size-4" aria-hidden="true" />}
                className="border-white/24 bg-white/12 text-white hover:text-white"
              >
                View All Services
              </MagneticButton>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
