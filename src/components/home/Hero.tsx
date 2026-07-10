"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { Container } from "@/components/ui/Container";

const heroSlides = [
  {
    title: "Launch digital products",
    highlight: "with confidence",
    text: "Build web platforms, mobile apps, and AI agents that move from idea to market with clear planning and measurable business value.",
    label: "Product Launch",
    video: "/videos/website.mp4",
    button: "View services",
    services: [
      "Web Dev",
      "Mobile Apps",
      "AI Agents",
      "eCommerce",
      "CMS Websites",
      "MVP Launch",
    ],
  },
  {
    title: "Scale operations",
    highlight: "with reliable support",
    text: "Strengthen the systems behind your business with billing accuracy, focused staffing, and content that builds trust.",
    label: "Operations",
    video: "/videos/app.mp4",
    button: "View services",
    services: [
      "Medical Billing",
      "Staffing",
      "Content",
      "Claims Processing",
      "Credentialing",
      "SEO Content",
    ],
  },
  {
    title: "Transform with AI",
    highlight: "and digital growth",
    text: "Turn consulting, generative AI, and marketing into practical workflows your team can launch, manage, and improve.",
    label: "AI & Growth",
    video: "/videos/tech-support.mp4",
    button: "View services",
    services: [
      "Consulting",
      "Generative AI",
      "Digital Marketing",
      "Document AI",
      "Voice AI",
      "Paid Media",
    ],
  },
];

function Counter({ end, suffix = "" }: { end: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = 1600;
    let startTime: number | null = null;
    let frame = 0;

    const updateCount = (time: number) => {
      startTime ??= time;
      const progress = Math.min((time - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(end * easedProgress));

      if (progress < 1) {
        frame = window.requestAnimationFrame(updateCount);
      }
    };

    frame = window.requestAnimationFrame(updateCount);
    return () => window.cancelAnimationFrame(frame);
  }, [isInView, end]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const isHeroInView = useInView(heroRef, { amount: 0.05 });
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const nextSlide = () => {
    setActive((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setActive((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;

      if (index === active && isHeroInView) {
        video.currentTime = 0;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [active, isHeroInView]);

  useEffect(() => {
    if (isPaused || !isHeroInView) return;

    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % heroSlides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [isPaused, isHeroInView]);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#eef9fb_0%,#f8fdff_48%,#e2f4f8_100%)] pb-14 pt-24 sm:pb-16 sm:pt-32 lg:min-h-screen"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] overflow-hidden">
        <motion.div
          className="motion-smooth absolute -left-28 top-16 h-28 w-[620px] rotate-[-9deg] rounded-lg bg-[#00a4c8]/[0.14] blur-3xl"
          animate={isHeroInView ? { x: [0, 24, 0], y: [0, -18, 0] } : { x: 0, y: 0 }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="motion-smooth absolute -right-20 top-28 h-24 w-[520px] rotate-[12deg] rounded-lg bg-[#5fe3f0]/[0.16] blur-3xl"
          animate={isHeroInView ? { x: [0, -20, 0], y: [0, 16, 0] } : { x: 0, y: 0 }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="motion-smooth absolute left-[36%] top-36 h-20 w-[460px] -translate-x-1/2 rotate-3 rounded-lg bg-white/80 opacity-70 blur-3xl"
          animate={isHeroInView ? { x: [0, 18, 0], y: [0, -12, 0] } : { x: 0, y: 0 }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <Container className="relative">
        <div
          className="flex gap-4 overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {heroSlides.map((slide, index) => {
            const isActive = index === active;

            return (
              <motion.div
                layout
                key={slide.label}
                transition={{
                  layout: {
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  },
                }}
                className={`relative overflow-hidden rounded-lg text-white shadow-[0_34px_100px_rgba(8,50,71,0.18)] ring-1 ring-white/40 ${
                  isActive
                    ? "h-[720px] w-full flex-[1_1_auto] sm:h-[680px] lg:h-[690px]"
                    : "hidden h-[690px] w-[98px] shrink-0 cursor-pointer lg:block"
                }`}
                onClick={() => !isActive && setActive(index)}
              >
                <video
                  ref={(el) => {
                    videoRefs.current[index] = el;
                  }}
                  muted
                  loop
                  playsInline
                  preload={isActive ? "metadata" : "none"}
                  className={`absolute inset-0 h-full w-full object-cover contrast-[1.04] saturate-[1.08] transition-all duration-700 ${
                    isActive
                      ? "scale-100 opacity-100 blur-0"
                      : "scale-125 opacity-35 blur-[5px]"
                  }`}
                >
                  <source src={slide.video} type="video/mp4" />
                </video>

                <div
                  className={`absolute inset-0 ${
                    isActive ? "bg-black/35" : "bg-black/60"
                  }`}
                />

                {isActive ? (
                  <>
                    <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(8,50,71,0.96)_0%,rgba(8,50,71,0.78)_44%,rgba(8,50,71,0.22)_100%)]" />
                    <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/55 to-transparent" />
                    <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-[#5fe3f0] via-[#00a4c8] to-[#006d92]" />

                    <div className="relative z-10 flex h-full flex-col justify-between px-5 py-6 sm:px-10 sm:py-10 lg:justify-center lg:px-20 xl:px-24">
                      <div>
                        <div className="flex flex-wrap items-center gap-3 text-sm font-black text-white/[0.92] lg:absolute lg:right-8 lg:top-8">
                          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/12 px-4 py-2 backdrop-blur">
                            <span className="inline-block size-2 rounded-full bg-[#5fe3f0]" />
                            {slide.label}
                          </span>
                        </div>

                        <AnimatePresence mode="wait">
                          <motion.div
                            key={slide.title}
                            initial={{ opacity: 0, y: 26 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -18 }}
                            transition={{ duration: 0.45 }}
                          >
                            <p className="mb-4 mt-8 text-xs font-black uppercase tracking-[0.18em] text-[#8ff3ff] sm:text-sm lg:mt-0">
                              PRove IT Catalysts
                            </p>

                            <h1 className="max-w-3xl text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
                              {slide.title}
                              <span className="text-[#8ff3ff]">
                                {" "}
                                {slide.highlight}
                              </span>
                            </h1>

                            <p className="mt-5 max-w-2xl text-sm font-semibold leading-7 text-white/[0.86] sm:text-base sm:leading-8">
                              {slide.text}
                            </p>

                            <div className="mt-8 flex flex-wrap items-center gap-3">
                              <a
                                href="/#contact"
                                className="inline-flex min-h-12 w-fit items-center gap-2 rounded-full border border-white/70 bg-white px-6 text-sm font-black text-brand-ink shadow-[0_18px_45px_rgba(255,255,255,0.22)] transition duration-300 hover:-translate-y-0.5 hover:border-[#5fe3f0] hover:bg-[#5fe3f0] hover:shadow-[0_24px_58px_rgba(95,227,240,0.28)]"
                              >
                                Schedule a Free Strategy Call
                                <ArrowUpRight className="size-4" />
                              </a>

                              <a
                                href="/services"
                                className="inline-flex min-h-12 w-fit items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 text-sm font-black text-white backdrop-blur transition hover:border-white hover:bg-white hover:text-brand-ink"
                              >
                                {slide.button}
                                <ArrowRight className="size-4" />
                              </a>
                            </div>

                            <div className="hidden sm:block mt-10 max-w-4xl border-t border-white/20 pt-6 lg:mt-16">
                              <div className="mb-5 flex items-center justify-between gap-4">
                                <h3 className="text-xs font-black uppercase tracking-[0.16em] text-white/90 sm:text-sm">
                                  Service focus
                                </h3>
                                <span className="hidden h-px flex-1 bg-white/[0.16] sm:block" />
                              </div>

                              <div className="flex flex-wrap gap-2.5">
                                {slide.services.map((service, serviceIndex) => (
                                  <span
                                    key={service}
                                    className={`inline-flex items-center gap-2 pr-3 text-xs font-black text-white/[0.86] sm:text-sm ${
                                      serviceIndex > 3
                                        ? "hidden sm:inline-flex"
                                        : "inline-flex"
                                    }`}
                                  >
                                    <span className="size-1.5 rounded-full bg-[#5fe3f0]" />
                                    {service}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>

                    <div className="absolute bottom-6 left-1/2 z-20 flex w-[calc(100%-2rem)] -translate-x-1/2 items-center justify-between gap-5 px-2 sm:left-5 sm:w-auto sm:translate-x-0 sm:justify-start sm:px-0 lg:left-auto lg:right-8">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          prevSlide();
                        }}
                        className="grid size-11 place-items-center rounded-full border border-white/70 text-white transition hover:bg-white hover:text-brand-ink"
                      >
                        <ArrowLeft className="size-5" />
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          nextSlide();
                        }}
                        className="grid size-11 place-items-center rounded-full border border-white/70 text-white transition hover:bg-white hover:text-brand-ink"
                      >
                        <ArrowRight className="size-5" />
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-b from-[#00a4c8]/[0.24] via-brand-ink/20 to-black/60" />
                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#5fe3f0] to-[#00a4c8]" />

                    <span className="absolute left-1/2 top-10 z-10 size-3 -translate-x-1/2 rounded-full bg-[#5fe3f0]" />

                    <p className="absolute left-1/2 top-36 z-10 -translate-x-1/2 -rotate-90 whitespace-nowrap text-sm font-black">
                      {slide.label}
                    </p>

                    <span className="absolute bottom-8 left-1/2 z-10 grid size-11 -translate-x-1/2 place-items-center rounded-full border border-white/70">
                      <Plus className="size-5" />
                    </span>
                  </>
                )}
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-8 overflow-hidden rounded-lg border border-brand-border/60 bg-white/[0.92] shadow-[0_24px_80px_rgba(22,135,199,0.12)] backdrop-blur"
        >
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#006d92] via-[#00a4c8] to-[#5fe3f0]" />

          <div className="relative grid grid-cols-2 gap-0 lg:grid-cols-4">
            {[
              {
                value: <Counter end={1520} suffix="+" />,
                label: "Projects Delivered",
              },
              {
                value: <Counter end={200} suffix="+" />,
                label: "Clients Worldwide",
              },
              {
                value: "9",
                label: "Specialized Domains",
              },
              {
                value: "4.9/5",
                label: "Rated",
              },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -5 }}
                className="group relative border-brand-border/60 px-5 py-7 text-center transition-all duration-300 hover:bg-[#f4fbff]/80 lg:border-r last:lg:border-r-0 [&:nth-child(1)]:border-b [&:nth-child(2)]:border-b lg:[&:nth-child(1)]:border-b-0 lg:[&:nth-child(2)]:border-b-0"
              >
                <div className="mx-auto mb-4 h-2 w-10 rounded-full bg-[#1687c7]/20 transition-all duration-300 group-hover:w-16 group-hover:bg-[#1687c7]" />

                <h3 className="text-3xl font-black text-brand-ink transition-colors duration-300 group-hover:text-[#1687c7] sm:text-4xl">
                  {item.value}
                </h3>

                <p className="mt-2 text-xs font-black uppercase text-brand-body">
                  {item.label}
                </p>

                <motion.div
                  className="pointer-events-none absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-[#1687c7]/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  initial={false}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
