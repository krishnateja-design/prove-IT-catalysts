"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { type FormEvent, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Clock3,
  Code2,
  HeartPulse,
  Mail,
  Megaphone,
  Send,
  Smartphone,
  Sparkles,
  Target,
  type LucideIcon
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

type BlogArticle = {
  title: string;
  excerpt: string;
  category: string;
  categories: string[];
  image: string;
  readTime: string;
  icon: LucideIcon;
};

const categories = [
  "All",
  "Artificial Intelligence",
  "Web Development",
  "Healthcare & Billing",
  "Digital Marketing",
  "Generative AI",
  "Mobile",
  "Business Strategy"
];

const featuredPost: BlogArticle = {
  title: "How Agentic AI Is Redefining Enterprise Automation in 2026",
  excerpt:
    "Multi-step AI agents - systems that reason, plan and execute complex workflows autonomously - are moving rapidly from research curiosity to production enterprise capability. In this analysis, we examine real-world deployments, quantify the operational ROI, and provide a practical framework for evaluating your organization's readiness to adopt agentic architectures.",
  category: "Artificial Intelligence",
  categories: ["Artificial Intelligence", "Business Strategy"],
  image: "/images/ai-agents.jpg",
  readTime: "9 min read",
  icon: Bot
};

const posts: BlogArticle[] = [
  {
    title:
      "The Revenue Cycle Management Playbook: Five Billing Mistakes Costing Your Practice Thousands",
    excerpt:
      "Practical, evidence-based analysis of the most costly errors in medical billing and how to systematically eliminate them.",
    category: "Healthcare & Billing",
    categories: ["Healthcare & Billing", "Business Strategy"],
    image: "/images/medical-billing.jpg",
    readTime: "7 min read",
    icon: HeartPulse
  },
  {
    title: "SEO After AI Overviews: The Complete 2026 Strategy Guide",
    excerpt:
      "How Google's AI Search is reshaping search result pages, what it means for your organic traffic, and the precise tactical adjustments to make now.",
    category: "Digital Marketing",
    categories: ["Digital Marketing", "Artificial Intelligence"],
    image: "/images/digital-marketing.jpg",
    readTime: "8 min read",
    icon: Megaphone
  },
  {
    title:
      "Building for Scale: Architectural Decisions That Determine Your Product's Future",
    excerpt:
      "A technical deep-dive into the engineering choices that distinguish systems built for growth from those that fail under it.",
    category: "Web Development",
    categories: ["Web Development", "Mobile", "Business Strategy"],
    image: "/images/web-dev.jpg",
    readTime: "10 min read",
    icon: Code2
  },
  {
    title:
      "The Real Cost of a Bad Hire: How Staffing Strategy Affects Technology Project Outcomes",
    excerpt:
      "Data-driven analysis connecting talent acquisition quality to project delivery performance.",
    category: "Business Strategy",
    categories: ["Business Strategy"],
    image: "/images/staffing.jpg",
    readTime: "6 min read",
    icon: Target
  },
  {
    title: "Generative AI ROI: Separating Signal from Hype in 2026",
    excerpt:
      "A rigorous business-case framework for evaluating generative AI investments, with benchmarks from real enterprise deployments.",
    category: "Generative AI",
    categories: ["Generative AI", "Artificial Intelligence", "Business Strategy"],
    image: "/images/generative-ai.jpg",
    readTime: "8 min read",
    icon: Sparkles
  }
];

const intelligenceSignals = [
  "AI and automation",
  "Healthcare operations",
  "Digital growth",
  "Product strategy"
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

export function BlogPageClient() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [subscribed, setSubscribed] = useState(false);

  const filteredPosts = useMemo(() => {
    if (activeCategory === "All") {
      return posts;
    }

    return posts.filter((post) => post.categories.includes(activeCategory));
  }, [activeCategory]);

  function handleNewsletterSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubscribed(true);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[linear-gradient(180deg,#edf8fb_0%,#f7fcfd_38%,#e8f7fa_100%)] pt-24 sm:pt-28">
      <section className="relative isolate pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px] overflow-hidden">
          <motion.div
            className="absolute -left-28 top-12 h-28 w-[620px] rotate-[-8deg] rounded-lg bg-[#00a4c8]/[0.14] blur-3xl"
            animate={{ x: [0, 22, 0], y: [0, -18, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute right-[-120px] top-36 h-24 w-[560px] rotate-[10deg] rounded-lg bg-[#5fe3f0]/[0.16] blur-3xl"
            animate={{ x: [0, -20, 0], y: [0, 16, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-border to-transparent" />
        </div>

        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr]">
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="visible"
              className="max-w-4xl"
            >
              <motion.span
                variants={fadeUp}
                className="inline-flex rounded-full border border-brand-border bg-white/80 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-brand-purple shadow-sm backdrop-blur"
              >
                PRove IT Catalysts Intelligence
              </motion.span>

              <motion.h1
                variants={fadeUp}
                className="mt-6 text-4xl font-black leading-tight text-brand-ink sm:text-5xl lg:text-6xl"
              >
                Intelligence That Keeps You Ahead of the Curve.
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-6 max-w-3xl text-base font-semibold leading-8 text-brand-body sm:text-lg"
              >
                In-depth analysis, practical guides and strategic perspectives
                from PRove IT Catalysts&apos; specialist teams across technology,
                AI, healthcare, and digital growth.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <MagneticButton href="#featured">
                  Read the Featured Insight
                </MagneticButton>
                <MagneticButton href="#newsletter" variant="secondary">
                  Subscribe
                </MagneticButton>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 34 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-lg border border-brand-border bg-white/86 shadow-card backdrop-blur"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#006d92] via-[#00a4c8] to-[#5fe3f0]" />
              <div className="grid gap-0 sm:grid-cols-2">
                <div className="relative min-h-[320px] overflow-hidden sm:min-h-[420px]">
                  <Image
                    src="/images/content.jpg"
                    alt="PRove IT Catalysts content strategy workspace"
                    fill
                    priority
                    sizes="(min-width: 1024px) 38vw, 100vw"
                    className="object-cover transition duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,50,71,0.1)_0%,rgba(8,50,71,0.62)_100%)]" />
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-xs font-black uppercase tracking-[0.18em] text-[#8ff3ff]">
                      Bi-weekly briefing
                    </p>
                    <h2 className="mt-2 text-2xl font-black leading-tight text-white">
                      Curated signal for teams building what comes next.
                    </h2>
                  </div>
                </div>

                <div className="grid content-center gap-5 p-6 sm:p-7">
                  {intelligenceSignals.map((signal, index) => (
                    <motion.div
                      key={signal}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.5,
                        delay: 0.18 + index * 0.08,
                        ease: [0.22, 1, 0.36, 1]
                      }}
                      className="group flex items-center gap-4 border-b border-brand-border/70 pb-5 last:border-b-0 last:pb-0"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-wash text-brand-purple transition group-hover:bg-brand-purple group-hover:text-white">
                        <CheckCircle2 className="size-5" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-black uppercase tracking-[0.12em] text-brand-ink">
                        {signal}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      <section className="border-y border-brand-border bg-white/72 py-7 backdrop-blur">
        <Container>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <p className="shrink-0 text-xs font-black uppercase tracking-[0.18em] text-brand-body">
              Categories
            </p>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => {
                const isActive = activeCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={cn(
                      "min-h-10 rounded-full border px-4 text-sm font-extrabold transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple",
                      isActive
                        ? "border-brand-purple bg-brand-gradient text-white shadow-glow"
                        : "border-brand-border bg-white text-brand-body hover:-translate-y-0.5 hover:border-brand-purple/40 hover:text-brand-purple"
                    )}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      <section id="featured" className="py-16 sm:py-20 lg:py-24">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="grid overflow-hidden rounded-lg border border-brand-border bg-white shadow-card lg:grid-cols-[0.92fr_1.08fr]"
          >
            <div className="relative min-h-[320px] overflow-hidden lg:min-h-[560px]">
              <Image
                src={featuredPost.image}
                alt={featuredPost.title}
                fill
                sizes="(min-width: 1024px) 44vw, 100vw"
                className="object-cover transition duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,50,71,0.08)_0%,rgba(8,50,71,0.7)_100%)]" />
              <div className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-brand-purple shadow-sm">
                Featured Post
              </div>
            </div>

            <div className="relative p-6 sm:p-8 lg:p-12">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#006d92] via-[#00a4c8] to-[#5fe3f0] lg:inset-x-auto lg:bottom-0 lg:left-0 lg:h-auto lg:w-1" />
              <div className="flex flex-wrap items-center gap-3 text-xs font-black uppercase tracking-[0.14em] text-brand-body">
                <span className="inline-flex items-center gap-2 rounded-full bg-brand-wash px-3 py-2 text-brand-purple">
                  <Bot className="size-4" aria-hidden="true" />
                  {featuredPost.category}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock3 className="size-4 text-brand-purple" aria-hidden="true" />
                  {featuredPost.readTime}
                </span>
              </div>

              <h2 className="mt-6 text-3xl font-black leading-tight text-brand-ink sm:text-4xl lg:text-5xl">
                {featuredPost.title}
              </h2>

              <p className="mt-6 text-base font-semibold leading-8 text-brand-body sm:text-lg">
                {featuredPost.excerpt}
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {["Real deployments", "Operational ROI", "Readiness framework"].map(
                  (item) => (
                    <div
                      key={item}
                      className="rounded-lg border border-brand-border bg-brand-wash/55 p-4 text-sm font-black text-brand-ink"
                    >
                      {item}
                    </div>
                  )
                )}
              </div>

              <div className="mt-9">
                <MagneticButton href="#posts" icon={<ArrowUpRight className="size-4" />}>
                  Read Full Article
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      <section
        id="posts"
        className="bg-[linear-gradient(180deg,#f7fcfd_0%,#edf8fb_100%)] py-16 sm:py-20 lg:py-24"
      >
        <Container>
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-purple">
                Sample Blog Posts
              </p>
              <h2 className="mt-3 text-3xl font-black leading-tight text-brand-ink sm:text-4xl">
                Practical analysis for the decisions on your desk.
              </h2>
            </div>
            <p className="max-w-md text-sm font-semibold leading-7 text-brand-body">
              Strategy, implementation and growth perspectives from specialist
              teams who work across product, AI, healthcare and marketing.
            </p>
          </div>

          <motion.div layout className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredPosts.map((post, index) => {
                const Icon = post.icon;

                return (
                  <motion.article
                    layout
                    key={post.title}
                    initial={{ opacity: 0, y: 28, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -18, scale: 0.98 }}
                    transition={{
                      duration: 0.48,
                      delay: index * 0.04,
                      ease: [0.22, 1, 0.36, 1]
                    }}
                    whileHover={{ y: -8 }}
                    className="group overflow-hidden rounded-lg border border-brand-border bg-white shadow-sm transition-shadow duration-300 hover:shadow-card"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        sizes="(min-width: 1280px) 31vw, (min-width: 768px) 47vw, 100vw"
                        className="object-cover transition duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,50,71,0.04)_0%,rgba(8,50,71,0.58)_100%)]" />
                      <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-black uppercase tracking-[0.13em] text-brand-purple shadow-sm">
                        <Icon className="size-4" aria-hidden="true" />
                        {post.category}
                      </span>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.12em] text-brand-body">
                        <Clock3 className="size-4 text-brand-purple" aria-hidden="true" />
                        {post.readTime}
                      </div>
                      <h3 className="mt-4 text-xl font-black leading-tight text-brand-ink">
                        {post.title}
                      </h3>
                      <p className="mt-4 text-sm font-semibold leading-7 text-brand-body">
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
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </Container>
      </section>

      <section id="newsletter" className="py-16 sm:py-20 lg:py-24">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-lg bg-brand-gradient p-6 text-white shadow-glow sm:p-8 lg:p-12"
          >
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.2)_0%,transparent_36%,rgba(95,227,240,0.2)_100%)]" />
            <div className="relative grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[#8ff3ff]">
                  Newsletter CTA
                </p>
                <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
                  Stay Ahead of What&apos;s Coming.
                </h2>
                <p className="mt-5 max-w-3xl text-base font-semibold leading-8 text-white/86 sm:text-lg">
                  Subscribe to our bi-weekly intelligence briefing - curated
                  insights on AI, technology strategy, digital marketing and
                  healthcare innovation. No filler. Just signal.
                </p>
              </div>

              <form
                onSubmit={handleNewsletterSubmit}
                className="rounded-lg border border-white/20 bg-white/12 p-4 backdrop-blur sm:p-5"
              >
                <label
                  htmlFor="blog-newsletter-email"
                  className="text-xs font-black uppercase tracking-[0.16em] text-white/82"
                >
                  Email
                </label>
                <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                  <div className="relative min-w-0 flex-1">
                    <Mail
                      className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-brand-purple"
                      aria-hidden="true"
                    />
                    <input
                      id="blog-newsletter-email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      className="min-h-12 w-full rounded-full border border-white/70 bg-white px-11 text-sm font-bold text-brand-ink outline-none transition placeholder:text-brand-body/60 focus:border-[#5fe3f0] focus:ring-4 focus:ring-[#5fe3f0]/20"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-black text-brand-purple shadow-card transition hover:-translate-y-0.5 hover:text-brand-ink"
                  >
                    Subscribe to the Intelligence Brief
                    <Send className="size-4" aria-hidden="true" />
                  </button>
                </div>

                <AnimatePresence>
                  {subscribed ? (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="mt-4 text-sm font-bold text-white"
                    >
                      You&apos;re on the list.
                    </motion.p>
                  ) : null}
                </AnimatePresence>
              </form>
            </div>
          </motion.div>
        </Container>
      </section>
    </main>
  );
}
