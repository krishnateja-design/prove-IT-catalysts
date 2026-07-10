"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { services } from "@/lib/site-data";



const cardAccents = [
  "from-[#006d92] via-[#00a4c8] to-[#5fe3f0]",
  "from-[#9b1b68] via-[#00a4c8] to-[#5fe3f0]",
  "from-[#008f72] via-[#00a4c8] to-[#5fe3f0]",
];

export function ServicesSection() {
  const homeServices = services.slice(0, 3);

  return (
    <section
      id="services"
      className="render-optimized relative overflow-hidden bg-[linear-gradient(180deg,#0b6f88_0%,#0f829e_48%,#dff3f8_100%)] py-20 sm:py-24 lg:py-28"
    >
      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-12 max-w-4xl text-center"
        >
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#bdf7ff]">
              What We Do
            </p>
            <h2 className="mx-auto mt-4 max-w-4xl text-4xl font-black leading-tight text-white sm:text-5xl">
              Nine Specialized Domains. One Trusted Partner.
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-base font-semibold leading-8 text-white/[0.82] sm:text-lg">
              Whether you're launching a product, scaling operations, or
              transforming your entire digital infrastructure &mdash; we have
              the expertise, the team, and the track record to deliver.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-90px" }}
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.14,
                delayChildren: 0.08,
              },
            },
          }}
          className="flex flex-col gap-5 pb-5 lg:flex-row lg:justify-center"
        >
          {homeServices.map((service, index) => {
            const image = service.image;
            const Icon = service.icon;
            const accent = cardAccents[index % cardAccents.length];

            return (
              <motion.a
                key={service.title}
                href={service.href}
                variants={{
                  hidden: {
                    opacity: 0,
                    y: 42,
                    scale: 0.97,
                  },
                  show: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: {
                      duration: 0.7,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  },
                }}
                whileHover={{
                  y: -6,
                  scale: 1.025,
                  transition: {
                    duration: 0.25,
                    ease: [0.22, 1, 0.36, 1],
                  },
                }}
                whileTap={{ scale: 0.985 }}
                className="group relative flex min-h-[460px] w-full transform-gpu flex-col overflow-hidden rounded-xl border border-white/20 bg-[#1b1a25] p-7 text-white shadow-[0_18px_45px_rgba(8,50,71,0.08)] outline-none transition duration-300 ease-out hover:z-10 focus-visible:border-[#1b1a25] focus-visible:bg-[#1b1a25] focus-visible:text-white focus-visible:ring-4 focus-visible:ring-brand-purple/20 sm:h-[500px] sm:border-[#cfd5e6] sm:bg-white sm:text-brand-ink sm:hover:border-[#0b5b77] sm:hover:bg-[linear-gradient(135deg,#0b5b77_0%,#0f7aa6_55%,#21b7d4_100%)] sm:hover:text-white sm:hover:shadow-[0_28px_70px_rgba(8,50,71,0.16)] lg:min-w-0 lg:max-w-[360px] lg:flex-1 lg:basis-0"
              >
                <div className="service-card-image-reveal pointer-events-none absolute inset-0 transform-gpu overflow-hidden rounded-xl transition-transform duration-300 ease-out">
                  <Image
                    src={image}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="(min-width: 640px) 360px, 100vw"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="service-card-overlay home-service-card-overlay pointer-events-none absolute inset-0 rounded-xl" />

                <span className={`absolute inset-x-0 top-0 h-1.5 origin-left scale-x-75 bg-gradient-to-r ${accent} transition duration-700 group-hover:scale-x-100`} />
                <span className={`pointer-events-none absolute right-[-36px] top-14 h-16 w-44 rotate-45 bg-gradient-to-r ${accent} opacity-[0.10] transition duration-700 group-hover:translate-x-2 group-hover:opacity-[0.18]`} />

                <span className="absolute right-7 top-7 z-20 grid size-12 place-items-center rounded-xl border border-white/20 bg-white/15 text-white shadow-[0_14px_30px_rgba(8,50,71,0.08)] backdrop-blur transition duration-300 group-hover:border-white/70 group-hover:bg-white/10 group-hover:text-white group-focus-visible:border-white/70 group-focus-visible:bg-white/10 group-focus-visible:text-white sm:border-[#cfd5e6] sm:bg-[#eff6ff] sm:text-[#1687c7]">
                  <Icon className="size-7" strokeWidth={2.2} />
                </span>

                <div className="relative z-10 flex items-center gap-4 pr-16 transition duration-300 sm:group-hover:text-white sm:group-focus-visible:text-white">
                  <span className="size-3 rounded-full border border-white transition group-hover:border-white group-focus-visible:border-white sm:border-brand-ink" />
                  <p className="text-sm font-black">{service.title}</p>
                </div>

                <div className="relative z-10 mt-32 transform-gpu transition-transform duration-300 ease-out group-hover:translate-y-10 group-focus-visible:translate-y-10 sm:mt-20">
                  <h3 className="text-3xl font-medium leading-tight transition duration-300 sm:group-hover:text-white sm:group-focus-visible:text-white">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm font-semibold leading-7 text-white/[0.86] transition duration-300 group-hover:text-white/90 group-focus-visible:text-white/90 sm:text-brand-body sm:group-hover:text-white/90 sm:group-focus-visible:text-white/90">
                    {service.description}
                  </p>
                </div>

                <span className="absolute bottom-7 right-7 z-10 grid size-12 translate-y-0 place-items-center rounded-full border border-white/60 bg-white text-[#083247] opacity-100 shadow-[0_14px_30px_rgba(8,50,71,0.20)] transition duration-300 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-visible:translate-y-0 lg:group-focus-visible:opacity-100">
                  <ArrowRight className="size-5 -rotate-45" />
                </span>
              </motion.a>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex justify-center"
        >
          <Link
            href="/services"
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-[linear-gradient(135deg,#083247,#006d92_55%,#00a4c8)] px-6 text-sm font-black text-white shadow-[0_18px_42px_rgba(0,109,146,0.24)] transition hover:-translate-y-0.5 hover:shadow-[0_24px_58px_rgba(0,109,146,0.30)]"
          >
            Explore All Services
            <ArrowRight className="size-4 transition group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}
