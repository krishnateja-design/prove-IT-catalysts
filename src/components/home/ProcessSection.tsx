"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Container } from "@/components/ui/Container";

const steps = [
  {
    step: "01",
    title: "Discovery & Alignment",
    text: "We invest time understanding your business model, objectives, competitive landscape and success metrics before a single line of work begins.",
    icon: "📋",
  },
  {
    step: "02",
    title: "Strategy & Architecture",
    text: "We architect a precise roadmap — technology stack, team structure, timeline, milestones and risk mitigation — reviewed and approved by you.",
    icon: "🧭",
  },
  {
    step: "03",
    title: "Execution & Iteration",
    text: "Our specialist teams build, test and refine in structured sprints, with weekly demos, transparent reporting and zero surprises.",
    icon: "⚙️",
  },
  {
    step: "04",
    title: "Launch & Continuous Optimization",
    text: "We deploy with confidence, then monitor, optimize and support your solution with dedicated post-launch partnership.",
    icon: "🚀",
  },
];

const stats = [
  { value: "1,520+", label: "Projects Delivered" },
  { value: "200+", label: "Clients Worldwide" },
  { value: "9", label: "Specialized Domains" },
  { value: "4.9/5", label: "Rated" },
];

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isSectionInView = useInView(sectionRef, { amount: 0.05 });

  return (
    <section
      ref={sectionRef}
      id="process"
      className="render-optimized relative overflow-hidden bg-[#eaf8fb] py-14 sm:py-16 lg:py-20"
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#f2fbfd_0%,#eaf8fb_45%,#dff3f8_100%)]" />

      <motion.div
        className="motion-smooth absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-[#5fe3f0]/25 blur-[110px]"
        animate={isSectionInView ? { x: [0, 35, 0], y: [0, -25, 0], scale: [1, 1.08, 1] } : { x: 0, y: 0, scale: 1 }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="motion-smooth absolute -right-40 bottom-0 h-[460px] w-[460px] rounded-full bg-[#1687c7]/18 blur-[120px]"
        animate={isSectionInView ? { x: [0, -35, 0], y: [0, 25, 0], scale: [1, 1.1, 1] } : { x: 0, y: 0, scale: 1 }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="motion-smooth absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#dff8ff]/45 blur-[130px]"
        animate={isSectionInView ? { scale: [1, 1.12, 1], opacity: [0.45, 0.7, 0.45] } : { scale: 1, opacity: 0.45 }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="absolute inset-0 opacity-[0.16] bg-[radial-gradient(circle,_rgba(22,135,199,.18)_1px,_transparent_1px)] [background-size:26px_26px]" />

      <motion.div
        className="motion-smooth absolute left-0 top-28 h-px w-full bg-gradient-to-r from-transparent via-[#1687c7]/25 to-transparent"
        animate={isSectionInView ? { x: ["-100%", "100%"] } : { x: "-100%" }}
        transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
      />

      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="text-xs font-black uppercase tracking-[0.3em] text-[#1687c7] sm:text-sm">
            Our Process
          </p>

          <h2 className="mx-auto mt-3 max-w-4xl text-3xl font-black leading-tight text-brand-ink sm:text-4xl lg:text-5xl">
            A Proven Methodology. Consistent Outcomes.
          </h2>
        </motion.div>

        <div className="relative mt-10 min-h-[860px] sm:min-h-[760px] lg:min-h-[360px]">
          <svg
            className="absolute left-0 top-0 hidden h-[230px] w-full lg:block"
            viewBox="0 0 1200 230"
            fill="none"
            preserveAspectRatio="none"
          >
            <motion.path
              d="M40 185 C 170 60, 300 190, 430 98 C 560 8, 690 205, 820 110 C 950 18, 1045 82, 1160 28"
              stroke="url(#processGradient)"
              strokeWidth="5"
              strokeDasharray="10 13"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.9, ease: "easeInOut" }}
            />

            <motion.path
              d="M40 185 C 170 60, 300 190, 430 98 C 560 8, 690 205, 820 110 C 950 18, 1045 82, 1160 28"
              stroke="#ffffff"
              strokeWidth="2"
              strokeDasharray="4 18"
              strokeLinecap="round"
              animate={isSectionInView ? { strokeDashoffset: [0, -80] } : { strokeDashoffset: 0 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            />

            <defs>
              <linearGradient
                id="processGradient"
                x1="0"
                y1="0"
                x2="1200"
                y2="0"
              >
                <stop stopColor="#006d92" />
                <stop offset="0.45" stopColor="#00a4c8" />
                <stop offset="1" stopColor="#5fe3f0" />
              </linearGradient>
            </defs>

            <motion.circle
              cx="40"
              cy="185"
              r="10"
              fill="#1687c7"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.45 }}
            />

            <motion.circle
              cx="40"
              cy="185"
              r="22"
              fill="#1687c7"
              opacity="0.16"
              animate={isSectionInView ? {
                scale: [1, 1.35, 1],
                opacity: [0.16, 0.28, 0.16],
              } : { scale: 1, opacity: 0.16 }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            <motion.path
              d="M1138 18 L1166 28 L1150 56"
              stroke="#1687c7"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              initial={{ opacity: 0, x: -14, y: 14 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1.45, duration: 0.5 }}
            />
          </svg>

          <div className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-[#1687c7] via-[#5fe3f0] to-[#1687c7] lg:hidden" />

          <div className="relative grid gap-10 lg:grid-cols-4 lg:gap-8">
            {steps.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 38, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative pl-16 text-left lg:pl-0 lg:text-center ${
                  index === 0
                    ? "lg:mt-[125px]"
                    : index === 1
                      ? "lg:mt-[35px]"
                      : index === 2
                        ? "lg:mt-[105px]"
                        : "lg:mt-[10px]"
                }`}
              >
                <motion.div
                  animate={isSectionInView ? {
                    y: [0, -9, 0],
                    rotate: [0, 2, -2, 0],
                  } : { y: 0, rotate: 0 }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    delay: index * 0.35,
                    ease: "easeInOut",
                  }}
                  whileHover={{ scale: 1.08, rotate: 0 }}
                  className="absolute left-0 top-0 z-10 grid size-12 place-items-center rounded-full border border-white/70 bg-white/90 text-2xl shadow-[0_18px_45px_rgba(22,135,199,0.2)] backdrop-blur-xl transition duration-300 hover:shadow-[0_26px_70px_rgba(22,135,199,0.28)] lg:relative lg:left-auto lg:top-auto lg:mx-auto lg:size-28 lg:rounded-[42%_58%_55%_45%] lg:bg-[linear-gradient(180deg,#ffffff_0%,#f4fbff_100%)] lg:text-5xl lg:shadow-[0_25px_60px_rgba(22,135,199,0.2)] sm:lg:size-32"
                >
                  <motion.span
                    animate={isSectionInView ? { scale: [1, 1.08, 1] } : { scale: 1 }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.3,
                      ease: "easeInOut",
                    }}
                  >
                    {item.icon}
                  </motion.span>
                </motion.div>

                <motion.h3
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.14 + 0.2,
                    duration: 0.55,
                  }}
                  className="text-xl font-black leading-tight tracking-wide text-brand-ink lg:mt-7 lg:text-2xl"
                >
                  {item.step}. {item.title}
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.14 + 0.3,
                    duration: 0.55,
                  }}
                  className="mt-3 max-w-[340px] text-sm font-semibold leading-7 text-brand-body lg:mx-auto lg:mt-4 lg:max-w-[285px]"
                >
                  {item.text}
                </motion.p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-2 overflow-hidden rounded-lg border border-brand-border/60 bg-white/[0.95] shadow-[0_24px_80px_rgba(22,135,199,0.12)] backdrop-blur"
        >
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#006d92] via-[#00a4c8] to-[#5fe3f0]" />

          <div className="relative grid grid-cols-2 lg:grid-cols-4">
            {stats.map((item) => (
              <div
                key={item.label}
                className="group relative border-brand-border/60 px-5 py-7 text-center transition-all duration-300 hover:bg-[#f4fbff]/80 lg:border-r last:lg:border-r-0 [&:nth-child(1)]:border-b [&:nth-child(2)]:border-b lg:[&:nth-child(1)]:border-b-0 lg:[&:nth-child(2)]:border-b-0"
              >
                <div className="mx-auto mb-4 h-2 w-10 rounded-full bg-[#1687c7]/20 transition-all duration-300 group-hover:w-16 group-hover:bg-[#1687c7]" />

                <h3 className="text-3xl font-black text-brand-ink transition-colors duration-300 group-hover:text-[#1687c7] sm:text-4xl">
                  {item.value}
                </h3>

                <p className="mt-2 text-xs font-black uppercase text-brand-body">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
