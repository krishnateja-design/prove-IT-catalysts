"use client";

import Image from "next/image";
import { Quote, Star } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const testimonial = testimonials[active];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % testimonials.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="bg-brand-wash py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Testimonial"
          title="What our clients say"
          description="Real feedback from teams that trusted PRove IT Catalysts for development, support, and business delivery."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-14 max-w-5xl rounded-lg border border-brand-border bg-white p-5 shadow-card sm:p-8 lg:p-10"
        >
          <div className="absolute right-6 top-6 text-brand-purple/10 sm:right-10 sm:top-8">
            <Quote className="size-28" aria-hidden="true" />
          </div>

          <AnimatePresence mode="wait">
            <motion.article
              key={testimonial.name}
              initial={{ opacity: 0, x: 40, filter: "blur(10px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: -40, filter: "blur(10px)" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-center"
            >
              <div className="relative mx-auto w-full max-w-xs overflow-hidden rounded-lg border border-brand-border bg-brand-paper p-3 shadow-sm lg:mx-0">
                <div className="relative aspect-square overflow-hidden rounded-lg">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    sizes="(min-width: 1024px) 280px, 70vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div>
                <div className="flex gap-1 text-brand-yellow" aria-label="5 star rating">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="size-5 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="mt-6 text-2xl font-black leading-snug text-brand-ink sm:text-3xl">
                  “{testimonial.quote}”
                </blockquote>
                <div className="mt-8">
                  <p className="text-lg font-black text-brand-ink">
                    {testimonial.name}
                  </p>
                  <p className="mt-1 text-sm font-bold text-brand-body">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {testimonials.map((item, index) => (
              <button
                key={item.name}
                type="button"
                aria-label={`Show testimonial from ${item.name}`}
                onClick={() => setActive(index)}
                className={cn(
                  "h-2.5 rounded-full transition-all duration-300",
                  index === active
                    ? "w-10 bg-brand-gradient"
                    : "w-2.5 bg-brand-border hover:bg-brand-purple/40"
                )}
              />
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
