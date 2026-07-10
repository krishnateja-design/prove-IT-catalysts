"use client";

import { FileText, HelpCircle, Rocket, type LucideIcon } from "lucide-react";
import { motion, useInView, type Variants } from "motion/react";
import { useRef } from "react";
import { Container } from "@/components/ui/Container";

type FaqItem = {
  title: string;
  text: string;
  icon: LucideIcon;
};

const frequentlyAsked: FaqItem[] = [
  {
    title: "First Meeting",
    text: "Our initial discovery call is always complimentary and carries no obligation. It typically runs 30–45 minutes.",
    icon: HelpCircle,
  },
  {
    title: "Proposal Timeline",
    text: "Following a discovery call, you will receive a detailed written proposal within 48 business hours.",
    icon: FileText,
  },
  {
    title: "Getting Started",
    text: "Most engagements can begin within one to two weeks of a signed agreement, depending on scope and team requirements.",
    icon: Rocket,
  },
];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 34, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] },
  },
};

export function ContactFaqSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isSectionInView = useInView(sectionRef, { amount: 0.05 });

  return (
    <section ref={sectionRef} className="render-optimized relative overflow-hidden border-t border-brand-border/70 bg-white/70 py-16 backdrop-blur sm:py-20 lg:py-24">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 size-72 rounded-full bg-[#00a4c8]/10 blur-3xl"
        animate={isSectionInView ? { y: [0, -16, 0], scale: [1, 1.05, 1] } : { y: 0, scale: 1 }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <Container className="relative">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#008fb2]">
              Frequently Asked
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-[-0.02em] text-brand-ink sm:text-4xl">
              What happens after you reach out?
            </h2>
            <p className="mt-4 text-base font-semibold leading-7 text-brand-body">
              A clear, low-pressure process designed to help both teams
              determine the right path forward.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.14, delayChildren: 0.08 },
              },
            }}
            className="mt-10 grid gap-5 md:grid-cols-3"
          >
            {frequentlyAsked.map((item) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  variants={cardVariants}
                  whileHover={{
                    y: -7,
                    scale: 1.012,
                    transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
                  }}
                  className="group relative overflow-hidden rounded-[24px] border border-slate-200 bg-white p-7 shadow-[0_16px_45px_rgba(8,50,71,0.06)] transition-[border-color,box-shadow] duration-300 hover:border-[#9ddde9] hover:shadow-[0_26px_65px_rgba(8,50,71,0.11)]"
                >
                  <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand-gradient transition-transform duration-500 group-hover:scale-x-100" />

                  <div className="relative">
                    <motion.span
                      whileHover={{ rotate: -5, scale: 1.08 }}
                      transition={{ type: "spring", stiffness: 280, damping: 18 }}
                      className="grid size-12 place-items-center rounded-2xl border border-[#bce7ef] bg-[#effafd] text-[#006d92] shadow-sm transition-colors duration-300 group-hover:border-[#006d92] group-hover:bg-[#006d92] group-hover:text-white"
                    >
                      <Icon className="size-6" aria-hidden="true" />
                    </motion.span>

                    <h3 className="mt-7 text-xl font-black text-brand-ink">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-sm font-semibold leading-7 text-brand-body">
                      {item.text}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
