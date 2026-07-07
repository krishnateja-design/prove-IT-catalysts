"use client";

import Image from "next/image";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { blogPosts } from "@/lib/site-data";

export function BlogSection() {
  return (
    <section id="blog" className="bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Latest Articles"
          title="Our blog post highlights"
          description="A premium editorial layout for the existing PRove IT Catalysts article themes."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {blogPosts.map((post, index) => (
            <motion.a
              key={post.title}
              href="#"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.22 }}
              transition={{
                duration: 0.62,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1]
              }}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-lg border border-brand-border bg-white shadow-sm outline-none transition-shadow duration-300 hover:shadow-card focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:ring-offset-4"
            >
              <article>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute left-4 top-4 rounded-full bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-brand-purple shadow-sm">
                    {post.category}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.12em] text-brand-body">
                    <span>{post.date}</span>
                    <span className="h-1 w-1 rounded-full bg-brand-orange" />
                    <span className="inline-flex items-center gap-1">
                      <Clock3 className="size-3.5" aria-hidden="true" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-black leading-tight text-brand-ink">
                    {post.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-brand-body">
                    {post.excerpt}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-brand-purple">
                    Read article
                    <ArrowUpRight
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </article>
            </motion.a>
          ))}
        </div>
      </Container>
    </section>
  );
}
