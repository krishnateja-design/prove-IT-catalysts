"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Eye,
  Flag,
  Gem,
  Lightbulb,
  Rocket,
  ShieldCheck,
  Target,
} from "lucide-react";
import { motion, useInView } from "motion/react";
import { Footer } from "@/components/home/Footer";
import { Navbar } from "@/components/home/Navbar";
import { Container } from "@/components/ui/Container";

const stats = [
  {
    value: 1520,
    label: "Projects Delivered",
    suffix: "+",
    ticker: true,
  },
  {
    value: 200,
    label: "Active Clients",
    suffix: "+",
    ticker: true,
  },
  {
    value: "9",
    label: "Service Domains",
    ticker: false,
  },
  {
    value: "4.9/5",
    label: "Average Rating",
    ticker: false,
  },
];

const values = [
  {
    title: "Client Outcomes First",
    text: "We measure success by measurable business impact — not hours billed or deliverables shipped.",
    icon: Target,
  },
  {
    title: "Intellectual Honesty",
    text: "We give honest assessment, direct communication, and transparent reporting at every step.",
    icon: ShieldCheck,
  },
  {
    title: "Engineering Excellence",
    text: "Every solution is built with architectural integrity, maintainability, and long-term scalability.",
    icon: Gem,
  },
  {
    title: "Radical Accountability",
    text: "We own commitments completely. When obstacles appear, we solve them — not explain them.",
    icon: CheckCircle2,
  },
  {
    title: "Continuous Learning",
    text: "We keep learning so our clients benefit from modern practices and emerging capabilities.",
    icon: Lightbulb,
  },
];

const milestones = [
  {
    title: "Founded",
    text: "Established with a core team of engineers and strategists.",
  },
  {
    title: "First 100 Clients",
    text: "Reached 100 active clients across web, staffing, and medical billing verticals.",
  },
  {
    title: "AI Division Launch",
    text: "Dedicated AI engineering practice launched with autonomous agent deployments.",
  },
  {
    title: "1,500+ Projects",
    text: "Surpassed 1,500 delivered projects across nine specialized service domains.",
  },
  {
    title: "Global Expansion",
    text: "Operations established across the United States and India.",
  },
];

function NumberTicker({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = 1800;
    let frame = 0;
    let startTime: number | null = null;

    const tick = (time: number) => {
      if (startTime === null) {
        startTime = time;
      }

      const progress = Math.min((time - startTime) / duration, 1);
      setCount(Math.floor(progress * value));

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setCount(value);
      }
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export function AboutPageClient() {
  return (
    <>
      <Navbar />

      <main className="relative overflow-hidden bg-[#FCFEFF] pt-24">
        <section className="relative overflow-hidden bg-[#EEF7FD] pb-14 pt-8 sm:pb-16 sm:pt-10 lg:pb-20 lg:pt-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(10,111,168,0.12),transparent_55%)]" />

            <div className="absolute -left-56 top-10 h-[500px] w-[500px] rounded-full bg-[#0A6FA8]/12 blur-[120px]" />

            <div className="absolute -right-56 bottom-0 h-[450px] w-[450px] rounded-full bg-[#4DB6E8]/12 blur-[120px]" />
            <Container>
                <motion.div
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="relative mx-auto max-w-6xl text-center"
                >
                <div className="mx-auto inline-flex rounded-full border border-[#0a6fa8]/20 bg-white px-5 py-2 text-xs font-black uppercase tracking-[0.22em] text-[#0a6fa8] shadow-sm">
                    About PRove IT Catalysts
                </div>

                <h1 className="mx-auto mt-6 max-w-5xl text-4xl font-black leading-[1.05] tracking-[-0.04em] text-slate-950 sm:text-6xl lg:text-7xl">
                    Built on Expertise.
                    <span className="block bg-gradient-to-r from-[#0A6FA8] via-[#1A88D8] to-[#4DB6E8] bg-clip-text text-transparent">
                    Driven by Outcomes.
                    </span>
                    <span className="block">Accountable at Every Step.</span>
                </h1>

                <p className="mx-auto mt-7 max-w-3xl text-base font-semibold leading-8 text-slate-600 sm:text-lg">
                    We are a team of technologists, strategists, and operators who have
                    built and scaled technology businesses — and now apply that experience
                    on behalf of our clients.
                </p>

                <p className="mx-auto mt-4 max-w-4xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                    PRove IT Catalysts delivers Fortune-caliber technology execution to
                    organizations that need to move quickly, spend wisely, and build to
                    last.
                </p>

                <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
                    <MagneticButton href="/contact" className="min-h-12 px-7">
                    Schedule a Strategy Call
                    </MagneticButton>

                    <Link
                    href="/services"
                    className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-300 bg-white px-7 text-sm font-black text-slate-950 transition-all duration-300 hover:-translate-y-1 hover:border-[#0a6fa8] hover:text-[#0a6fa8] hover:shadow-sm"
                    >
                    Explore Services
                    </Link>
                </div>
                </motion.div>

                <motion.div
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="relative mx-auto mt-14 max-w-6xl rounded-[34px] border border-slate-200 bg-white p-4 shadow-[0_24px_70px_rgba(6,31,51,0.08)]"
                >
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="group rounded-[24px] bg-[#F1FAFF] p-7 text-center transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_45px_rgba(6,31,51,0.10)]"
                    >
                        <p className="text-4xl font-black text-[#0a6fa8]">
                            {stat.ticker ? (
                                <NumberTicker
                                value={stat.value as number}
                                suffix={stat.suffix}
                                />
                            ) : (
                                stat.value
                            )}
                        </p>
                        <p className="mt-2 text-sm font-bold text-slate-600">
                        {stat.label}
                        </p>
                    </div>
                    ))}
                </div>
                </motion.div>
            </Container>
        </section>

       <section className="bg-white py-14 sm:py-20">
        <Container>
        <div className="grid items-stretch gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65 }}
        className="relative overflow-hidden rounded-[34px] bg-gradient-to-br from-[#0A6FA8] via-[#1685B8] to-[#3BB5E8] p-8 text-white shadow-[0_30px_80px_rgba(10,111,168,0.25)] sm:p-10"
        >
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-white/10 blur-3xl" />

        <div className="relative">
            <Award className="size-12 text-white" />

            <h2 className="mt-6 text-3xl font-black leading-tight">
            Technology Leadership with Measurable Accountability
            </h2>

            <p className="mt-5 leading-8 text-white/90">
            We combine strategy, engineering, AI, operations, and disciplined
            delivery to help ambitious businesses build durable competitive
            advantage.
            </p>
        </div>
        </motion.div>

            <div className="grid gap-6">
                {[
                {
                    title: "Mission Statement",
                    text: "To empower ambitious businesses with the technology, intelligence, and talent they need to build durable competitive advantage in an increasingly complex digital world.",
                    icon: Flag,
                },
                {
                    title: "Vision Statement",
                    text: "To be the most trusted technology partner for growth-stage companies globally — known not for what we build, but for the business outcomes we enable.",
                    icon: Eye,
                },
                ].map((item, index) => (
                <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.08 }}
                    className="group rounded-[32px] border border-slate-200 bg-[#F6FBFE] p-8 shadow-[0_18px_55px_rgba(6,31,51,0.06)] transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_24px_70px_rgba(6,31,51,0.10)]"
                >
                    <div className="flex flex-col gap-5 sm:flex-row">
                    <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white text-[#0a6fa8] shadow-sm ring-1 ring-[#0a6fa8]/10 transition group-hover:bg-[#0a6fa8] group-hover:text-white">
                        <item.icon className="size-7" />
                    </div>

                    <div>
                        <h3 className="text-2xl font-black text-slate-950">
                        {item.title}
                        </h3>

                        <p className="mt-3 text-base leading-8 text-slate-600">
                        {item.text}
                        </p>
                    </div>
                    </div>
                </motion.div>
                ))}
            </div>
            </div>
        </Container>
        </section>

        <section className="relative overflow-hidden py-16 sm:py-24">
            <div className="absolute inset-0 bg-[#f8fbfd]" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#0a6fa8]/20 to-transparent" />

            <Container>
                <div className="relative mx-auto max-w-3xl text-center">
                <p className="text-sm font-black uppercase tracking-[0.24em] text-[#0a6fa8]">
                    Our Values
                </p>

                <h2 className="mt-4 text-3xl font-black leading-tight text-slate-950 sm:text-5xl">
                    The operating system behind our work
                </h2>

                <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                    Our values guide how we think, build, communicate, and deliver every
                    solution with consistency and accountability.
                </p>
                </div>

                <div className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {values.map((value, index) => (
                    <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{
                        duration: 0.55,
                        delay: index * 0.06,
                        ease: "easeOut",
                    }}
                    className="group relative overflow-hidden rounded-[28px] border border-slate-200/80 bg-white p-7 shadow-[0_18px_50px_rgba(15,23,42,0.06)] transition-all duration-500 hover:-translate-y-2 hover:border-[#0a6fa8]/30 hover:shadow-[0_26px_70px_rgba(10,111,168,0.12)]"
                    >
                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0a6fa8] via-[#75d1ff] to-[#0a6fa8] opacity-0 transition duration-500 group-hover:opacity-100" />

                    <div className="flex items-start gap-5">
                        <div className="grid size-14 shrink-0 place-items-center rounded-2xl border border-[#0a6fa8]/10 bg-[#f0f9ff] text-[#0a6fa8] transition-all duration-500 group-hover:bg-[#0a6fa8] group-hover:text-white group-hover:shadow-[0_14px_30px_rgba(10,111,168,0.22)]">
                        <value.icon className="size-6" />
                        </div>

                        <div>
                        <h3 className="text-xl font-black text-slate-950">
                            {value.title}
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-slate-600">
                            {value.text}
                        </p>
                        </div>
                    </div>

                    <div className="mt-7 h-px w-full bg-slate-100" />

                    <div className="mt-5 flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                        PRove IT Standard
                        </span>

                        <span className="h-2 w-2 rounded-full bg-[#0a6fa8]/40 transition duration-500 group-hover:bg-[#0a6fa8]" />
                    </div>
                    </motion.div>
                ))}
                </div>
            </Container>
            </section>

        <section className="relative overflow-hidden bg-slate-950 py-16 text-white sm:py-20">
  <div className="absolute left-[-120px] top-0 h-[350px] w-[350px] rounded-full bg-[#0a6fa8]/30 blur-3xl" />
  <div className="absolute right-[-120px] bottom-0 h-[350px] w-[350px] rounded-full bg-orange-400/20 blur-3xl" />

  <Container>
    {/* Heading */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mx-auto mb-16 max-w-3xl text-center"
    >
      <p className="text-sm font-black uppercase tracking-[0.22em] text-[#75d1ff]">
        Company Milestones
      </p>

      <h2 className="mt-4 text-3xl font-black sm:text-5xl">
        Growth Built Step by Step
      </h2>

      <p className="mt-6 text-base leading-8 text-slate-300">
        Every milestone reflects our commitment to client outcomes,
        disciplined delivery, and long-term partnerships that create
        measurable business value.
      </p>
    </motion.div>

    {/* Timeline */}
    <div className="relative mx-auto max-w-6xl">
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 0, opacity: 0 }}
        whileInView={{ scaleY: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-0 left-6 top-0 w-px origin-top bg-gradient-to-b from-[#75d1ff]/20 via-[#00a4c8] to-[#75d1ff]/20 md:left-1/2 md:-ml-px"
      />

      <div className="space-y-8 md:space-y-10">
        {milestones.map((item, index) => {
          const isLeft = index % 2 === 0;

          return (
            <div
              key={item.title}
              className="relative md:grid md:min-h-[150px] md:grid-cols-[minmax(0,1fr)_96px_minmax(0,1fr)] md:items-center"
            >
              <motion.div
                initial={{ opacity: 0, x: isLeft ? -64 : 64, y: 18 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.11,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`ml-16 md:ml-0 ${
                  isLeft
                    ? "md:col-start-1 md:pr-5"
                    : "md:col-start-3 md:pl-5"
                }`}
              >
                <motion.article
                  whileHover={{ y: -6, scale: 1.012 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] p-6 shadow-[0_18px_55px_rgba(0,0,0,0.16)] backdrop-blur-sm transition-[border-color,background-color,box-shadow] duration-300 hover:border-cyan-300/35 hover:bg-white/10 hover:shadow-[0_24px_70px_rgba(0,164,200,0.12)] sm:p-7 ${
                    isLeft ? "md:text-right" : "md:text-left"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 h-1 w-20 bg-gradient-to-r from-[#006d92] via-[#00a4c8] to-[#75d1ff] transition-all duration-500 group-hover:w-32 ${
                      isLeft ? "right-0" : "left-0"
                    }`}
                  />

                  <p className="text-xs font-black uppercase tracking-[0.18em] text-[#75d1ff]">
                    Milestone
                  </p>
                  <h3 className="mt-3 text-xl font-black sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 leading-8 text-slate-300">
                    {item.text}
                  </p>
                </motion.article>
              </motion.div>

              <div className="absolute left-0 top-1/2 z-10 -translate-y-1/2 md:left-1/2 md:-translate-x-1/2">
                <motion.div
                  initial={{ opacity: 0, scale: 0.45 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{
                    type: "spring",
                    stiffness: 220,
                    damping: 17,
                    delay: index * 0.11 + 0.1,
                  }}
                  className="grid size-12 place-items-center rounded-full border-4 border-slate-950 bg-[linear-gradient(135deg,#006d92,#00a4c8)] text-sm font-black text-white shadow-[0_0_0_6px_rgba(0,164,200,0.10),0_12px_30px_rgba(0,164,200,0.24)]"
                >
                  {String(index + 1).padStart(2, "0")}
                </motion.div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </Container>
</section>

        <section className="py-16 sm:py-20">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative overflow-hidden rounded-[36px] bg-[#0a6fa8] p-8 text-center text-white shadow-[0_30px_90px_rgba(10,111,168,0.25)] sm:p-12"
            >
              <div className="absolute left-[-80px] top-[-80px] h-52 w-52 rounded-full bg-white/15 blur-2xl" />
              <div className="absolute bottom-[-90px] right-[-90px] h-60 w-60 rounded-full bg-orange-300/25 blur-2xl" />

              <div className="relative">
                <div className="mx-auto grid size-16 place-items-center rounded-2xl bg-white/15">
                  <Rocket className="size-9" />
                </div>

                <h2 className="mt-6 text-3xl font-black sm:text-4xl">
                  Ready to build with a trusted technology partner?
                </h2>

                <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-white/85">
                  We combine strategy, engineering, intelligence, and execution
                  to help ambitious businesses move faster and build stronger.
                </p>

                <Link
                  href="/contact"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-black text-[#0a6fa8] transition hover:-translate-y-1 hover:shadow-xl"
                >
                  Start a Conversation
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </motion.div>
          </Container>
        </section>
      </main>

      <Footer />
    </>
  );
}
