"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/lib/site-data";

export function ProjectsSection() {
  const [featured, ...otherProjects] = projects;

  return (
    <section id="projects" className="bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Featured Projects"
          title="Digital work shaped for websites, apps, billing, cloud, and support"
          description="A modern showcase inspired by the service areas PRove IT Catalysts already offers."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
          <motion.a
            href="#contact"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="group overflow-hidden rounded-lg border border-brand-border bg-brand-ink shadow-card outline-none focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:ring-offset-4"
          >
            <article className="relative min-h-[520px] overflow-hidden">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(min-width: 1024px) 65vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/36 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-10">
                <div className="mb-5 flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-brand-purple">
                    {featured.category}
                  </span>
                  <span className="rounded-full border border-white/24 bg-white/12 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-white backdrop-blur">
                    {featured.metric}
                  </span>
                </div>
                <h3 className="max-w-2xl text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
                  {featured.title}
                </h3>
                <p className="mt-5 max-w-2xl text-base leading-8 text-white/78">
                  {featured.description}
                </p>
                <span className="mt-7 inline-flex items-center gap-2 text-sm font-black text-white">
                  Start a similar project
                  <ArrowUpRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </article>
          </motion.a>

          <div className="grid gap-5">
            {otherProjects.map((project, index) => (
              <motion.a
                key={project.title}
                href="#contact"
                initial={{ opacity: 0, x: 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.62,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1]
                }}
                className="group overflow-hidden rounded-lg border border-brand-border bg-white shadow-sm outline-none transition duration-300 hover:-translate-y-1 hover:shadow-card focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:ring-offset-4"
              >
                <article className="grid min-h-44 grid-cols-[0.88fr_1.12fr]">
                  <div className="relative overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(min-width: 1024px) 22vw, 40vw"
                      className="object-cover transition duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-brand-purple">
                      {project.category}
                    </p>
                    <h3 className="mt-3 text-lg font-black leading-tight text-brand-ink">
                      {project.title}
                    </h3>
                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-brand-body">
                      {project.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-black text-brand-orange">
                      {project.metric}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </span>
                  </div>
                </article>
              </motion.a>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
