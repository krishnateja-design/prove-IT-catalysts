"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { services } from "@/lib/site-data";

const serviceImages = [
  "/images/service-1.jpg",
  "/images/service-2.jpg",
  "/images/service-3.jpg",
  "/images/service-4.jpg",
  "/images/service-5.jpg",
  "/images/service-6.jpg",
];

export function ServicesSection() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState<number | null>(null);

  const scroll = (direction: "left" | "right") => {
    scrollRef.current?.scrollBy({
      left: direction === "right" ? 390 : -390,
      behavior: "smooth",
    });
  };

  return (
    <section id="services" className="overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="mb-12 flex items-end justify-between gap-6">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-brand-purple">
              Our Services
            </p>
            <h2 className="mt-4 max-w-3xl text-4xl font-black leading-tight text-brand-ink sm:text-5xl">
              Explore our digital services
            </h2>
          </div>

          <div className="hidden gap-3 sm:flex">
            <button
              type="button"
              onClick={() => scroll("left")}
              className="grid size-12 place-items-center rounded-full border border-brand-border text-brand-ink transition hover:bg-brand-ink hover:text-white"
            >
              <ArrowLeft className="size-5" />
            </button>

            <button
              type="button"
              onClick={() => scroll("right")}
              className="grid size-12 place-items-center rounded-full border border-brand-border text-brand-ink transition hover:bg-brand-ink hover:text-white"
            >
              <ArrowRight className="size-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto scroll-smooth pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {services.map((service, index) => {
            const isActive = active === index;
            const image = serviceImages[index % serviceImages.length];

            return (
              <motion.a
                key={service.title}
                href={service.href}
                onMouseEnter={() => setActive(index)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(index)}
                onBlur={() => setActive(null)}
                layout
                transition={{
                  layout: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                }}
                className={`group relative flex h-[500px] shrink-0 flex-col overflow-hidden rounded-xl border p-7 transition-all duration-500 ${
                  isActive
                    ? "w-[360px] border-[#1b1a25] bg-[#1b1a25] text-white"
                    : "w-[360px] border-[#cfd5e6] bg-white text-brand-ink"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`size-3 rounded-full border ${
                      isActive ? "border-white" : "border-brand-ink"
                    }`}
                  />
                  <p className="text-sm font-black">{service.title}</p>
                </div>

                <div className="mt-32">
                  <h3 className="text-3xl font-medium leading-tight">
                    {service.title}
                  </h3>

                  <p
                    className={`mt-4 text-sm font-semibold leading-7 ${
                      isActive ? "text-white/80" : "text-brand-body"
                    }`}
                  >
                    {service.description}
                  </p>
                </div>

                <div className="mt-auto pt-8">
                  <div className="relative h-[120px] overflow-hidden rounded-full border border-[#cfd5e6]">
                    <img
                      src={image}
                      alt={service.title}
                      className="absolute inset-0 h-full w-full scale-110 object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-100 group-hover:opacity-100"
                    />

                    <div className="absolute inset-0 bg-black/0 transition-all duration-700 group-hover:bg-black/35" />

                    <span className="absolute left-8 right-[92px] top-1/2 h-px -translate-y-1/2 bg-[#cfd5e6] transition-all duration-700 ease-out group-hover:opacity-0" />

                    <span className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-sm font-black text-white opacity-0 transition-all duration-500 ease-out group-hover:opacity-100">
                      View service
                    </span>

                    <span className="absolute left-8 top-1/2 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-[#cfd5e6] bg-white text-[#1b1a25] transition-[left,background-color,border-color,color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:left-[calc(100%-80px)] group-hover:border-white group-hover:bg-white group-hover:text-[#1b1a25]">
                      <ArrowRight className="size-5" />
                    </span>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>

        <div className="mt-4 flex gap-3 sm:hidden">
          <button
            type="button"
            onClick={() => scroll("left")}
            className="grid size-12 place-items-center rounded-full border border-brand-border text-brand-ink"
          >
            <ArrowLeft className="size-5" />
          </button>

          <button
            type="button"
            onClick={() => scroll("right")}
            className="grid size-12 place-items-center rounded-full border border-brand-border text-brand-ink"
          >
            <ArrowRight className="size-5" />
          </button>
        </div>
      </Container>
    </section>
  );
}