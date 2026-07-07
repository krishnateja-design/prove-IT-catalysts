"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Container } from "@/components/ui/Container";

const heroSlides = [
  {
    title: "Make your Website",
    text: "Create beautiful, responsive and dynamic websites for modern businesses.",
    label: "Website",
    video: "/videos/website.mp4",
    button: "View service",
    services: [
      "Website Development",
      "UI/UX Design",
      "SEO Friendly",
      "CMS Development",
      "Landing Pages",
      "Website Support",
    ],
  },
  {
    title: "Make Your App",
    text: "High quality mobile app solutions for Android and iOS platforms.",
    label: "Mobile App",
    video: "/videos/app.mp4",
    button: "View service",
    services: [
      "Mobile App Development",
      "Android Apps",
      "iOS Apps",
      "React Native",
      "API Integration",
      "App Support",
    ],
  },
  {
    title: "Tech Support To Your Users",
    text: "Reliable technical support that helps your users stay satisfied.",
    label: "Tech Support",
    video: "/videos/tech-support.mp4",
    button: "View service",
    services: [
      "Technical Support",
      "Voice Support",
      "Email Support",
      "Help Desk",
      "Customer Care",
      "24/7 Support",
    ],
  },
];

export function Hero() {
  const [active, setActive] = useState(1);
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

      if (index === active) {
        video.currentTime = 0;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [active]);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % heroSlides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.10),transparent_24%),radial-gradient(circle_at_20%_80%,rgba(14,165,233,0.08),transparent_22%),linear-gradient(180deg,#ffffff_0%,#eff6ff_100%)] pb-14 pt-24 sm:pb-16 sm:pt-32 lg:min-h-screen"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[440px] overflow-hidden">
        <motion.div
          className="absolute left-10 top-10 h-72 w-72 rounded-full bg-brand-purple/15 blur-3xl"
          animate={{ y: [0, -18, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-10 top-24 h-56 w-56 rounded-full bg-sky-400/10 blur-3xl"
          animate={{ y: [0, 16, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute left-[46%] top-28 h-80 w-80 -translate-x-1/2 rounded-full bg-white/70 opacity-40 blur-3xl"
          animate={{ y: [0, -12, 0] }}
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
                className={`relative overflow-hidden rounded-xl text-white ${
                  isActive
                    ? "h-[620px] w-full flex-[1_1_auto] sm:h-[640px]"
                    : "hidden h-[640px] w-[92px] shrink-0 cursor-pointer lg:block"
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
                  preload="auto"
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                    isActive
                      ? "scale-100 opacity-100 blur-0"
                      : "scale-125 opacity-35 blur-[5px]"
                  }`}
                >
                  <source src={slide.video} type="video/mp4" />
                </video>

                <div
                  className={`absolute inset-0 ${
                    isActive ? "bg-black/45" : "bg-black/55"
                  }`}
                />

                {isActive ? (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-r from-brand-ink/95 via-brand-ink/70 to-brand-ink/15" />

                    <div className="relative z-10 flex h-full flex-col justify-between px-5 py-6 sm:px-10 sm:py-10 lg:justify-center lg:px-24">
                      <div>
                        <p className="flex items-center gap-3 text-sm font-black text-white lg:absolute lg:right-8 lg:top-8">
                          <span className="inline-block size-3 rounded-full border border-white" />
                          {slide.label}
                        </p>

                        <AnimatePresence mode="wait">
                          <motion.div
                            key={slide.title}
                            initial={{ opacity: 0, y: 26 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -18 }}
                            transition={{ duration: 0.45 }}
                          >
                            <h1 className="mt-8 max-w-3xl text-4xl font-black leading-[1.08] tracking-[-0.03em] sm:text-6xl lg:mt-0 lg:text-7xl">
                              {slide.title}
                            </h1>

                            <p className="mt-6 max-w-xl text-sm font-bold leading-7 text-white/90 sm:text-lg sm:leading-8">
                              {slide.text}
                            </p>

                            <a
                              href="#services"
                              className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-black text-brand-ink transition hover:bg-brand-purple hover:text-white"
                            >
                              {slide.button}
                              <ArrowUpRight className="size-4" />
                            </a>

                            <div className="mt-20 hidden max-w-4xl border-t border-white/45 pt-6 lg:block">
                              <h3 className="mb-5 text-base font-black">
                                Services
                              </h3>

                              <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
                                {slide.services.map((service) => (
                                  <p
                                    key={service}
                                    className="text-sm font-black text-white/90"
                                  >
                                    {service}
                                  </p>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>

                    <div className="absolute bottom-6 left-5 z-20 flex gap-3 lg:left-auto lg:right-8">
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
                    <div className="absolute inset-0 bg-gradient-to-b from-brand-purple/20 via-brand-ink/10 to-black/50" />

                    <span className="absolute left-1/2 top-10 z-10 size-3 -translate-x-1/2 rounded-full border border-white" />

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
      </Container>
    </section>
  );
}