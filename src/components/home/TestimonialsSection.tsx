"use client";

import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    quote:
      "PRove IT Catalysts rebuilt our entire platform in six weeks. The quality of engineering, communication, and final results were exceptional.",
    person: "CEO",
    company: "Fitme Inc.",
    avatar: "👩🏽‍💼",
    role: "Platform Engineering",
  },
  {
    quote:
      "Their AI agent cut our support ticket volume by over 60% within 30 days of launch. The ROI was immediate and undeniable.",
    person: "CTO",
    company: "NovaTech Solutions",
    avatar: "👨🏻‍💻",
    role: "AI Automation",
  },
  {
    quote:
      "Our billing accuracy jumped from 87% to 98.5%. Denial rates dropped sharply. The team is knowledgeable and responsive.",
    person: "Director of Operations",
    company: "Sunrise Medical Group",
    avatar: "👩🏾‍⚕️",
    role: "Medical Billing",
  },
  {
    quote:
      "From SEO strategy to paid media execution — they tripled our organic traffic in five months.",
    person: "Founder",
    company: "GrowthBase",
    avatar: "👨🏼‍💼",
    role: "Digital Marketing",
  },
];

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isSectionInView = useInView(sectionRef, { amount: 0.05 });
  const [active, setActive] = useState(0);
  const testimonial = testimonials[active];

  const next = () => setActive((prev) => (prev + 1) % testimonials.length);

  const prev = () =>
    setActive((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));

  useEffect(() => {
    if (!isSectionInView) return;

    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [isSectionInView]);

  return (
    <section ref={sectionRef} className="render-optimized relative overflow-hidden bg-[linear-gradient(135deg,#f5fbff_0%,#eef8ff_40%,#f7fbff_100%)] py-16 sm:py-20 lg:py-24">
      <div className="absolute left-[-10%] top-56 h-52 w-[42%] rounded-full bg-[#4ea8de]/[0.14] blur-3xl" />
      <div className="absolute right-[-12%] top-64 h-64 w-[46%] rounded-full bg-[#0a6fa8]/[0.10] blur-3xl" />
      <Container>
        <SectionHeading
          eyebrow="Client Testimonials"
          title="What Our Clients Say About Working With Us."
          description="Trusted feedback from clients who partnered with PRove IT Catalysts for engineering, AI automation, medical billing, and digital growth."
        />

        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-12 grid max-w-5xl overflow-hidden rounded-[28px] border border-slate-200/80 bg-white/90 shadow-[0_24px_70px_rgba(15,23,42,0.10)] backdrop-blur lg:grid-cols-[35%_65%]"
        >
          <div className="relative min-h-[300px] overflow-hidden bg-[linear-gradient(135deg,#0a6fa8_0%,#0f83b8_55%,#0b5a86_100%)] p-7 text-white sm:p-8 lg:min-h-[430px]">
            <Quote className="absolute right-6 top-6 size-16 text-white/15" />

            <div className="relative z-10 flex h-full flex-col justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.22em] text-white/70">
                  Client Voice
                </p>

                <h3 className="mt-4 text-3xl font-black leading-tight">
                  Real stories. Real business results.
                </h3>

                <p className="mt-4 text-sm font-medium leading-7 text-white/75">
                  We help brands move faster with technology, automation, and
                  measurable execution.
                </p>
              </div>

              <div className="mt-8">
                <motion.div
                  animate={isSectionInView ? { y: [0, -10, 0] } : { y: 0 }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="mx-auto grid size-28 place-items-center rounded-full bg-white/15 text-6xl backdrop-blur-md"
                >
                  👥
                </motion.div>

                <div className="mt-6 flex justify-center -space-x-4">
                  {testimonials.map((item, index) => (
                    <button
                      key={item.company}
                      type="button"
                      onClick={() => setActive(index)}
                      className={cn(
                        "grid size-12 place-items-center rounded-full border-4 text-2xl transition duration-300",
                        index === active
                          ? "z-20 scale-110 border-white bg-white"
                          : "border-[#0a6fa8] bg-white/90"
                      )}
                    >
                      {item.avatar}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden p-7 sm:p-9 lg:p-10">
            <Quote className="absolute right-8 top-8 size-24 text-brand-purple/10" />

            <AnimatePresence mode="wait">
              <motion.article
                key={testimonial.company}
                initial={{ opacity: 0, x: 70 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -70 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <div className="flex items-center gap-4">
                  <motion.div
                    animate={isSectionInView ? { y: [0, -6, 0] } : { y: 0 }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="grid size-16 place-items-center rounded-full bg-brand-gradient text-3xl shadow-card"
                  >
                    {testimonial.avatar}
                  </motion.div>

                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-[#0a6fa8]">
                      {testimonial.role}
                    </p>
                    <h3 className="mt-1 text-xl font-black text-brand-ink">
                      {testimonial.company}
                    </h3>
                  </div>
                </div>

                <div className="mt-7 flex gap-1 text-brand-yellow">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, scale: 0.4 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.06 }}
                    >
                      <Star className="size-4 fill-current" />
                    </motion.span>
                  ))}
                </div>

                <blockquote className="mt-6 min-h-[150px] text-xl font-black leading-snug text-brand-ink sm:text-2xl lg:text-[2rem]">
                  “{testimonial.quote}”
                </blockquote>

                <div className="mt-7 border-t border-brand-border pt-5">
                  <p className="text-base font-black text-brand-ink">
                    {testimonial.person}
                  </p>
                  <p className="mt-1 text-sm font-bold text-brand-body">
                    {testimonial.company}
                  </p>
                </div>
              </motion.article>
            </AnimatePresence>

            <div className="mt-7 flex items-center justify-between gap-5">
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="grid size-10 place-items-center rounded-full border border-brand-border bg-white text-brand-ink transition hover:border-[#0a6fa8] hover:text-[#0a6fa8]"
                >
                  <ArrowLeft className="size-4" />
                </button>

                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  className="grid size-10 place-items-center rounded-full bg-brand-gradient text-white shadow-card transition hover:-translate-y-0.5"
                >
                  <ArrowRight className="size-4" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                {testimonials.map((item, index) => (
                  <button
                    key={item.company}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={`Show testimonial from ${item.company}`}
                    className={cn(
                      "h-2 rounded-full transition-all duration-300",
                      index === active
                        ? "w-8 bg-brand-gradient"
                        : "w-2 bg-brand-border"
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
