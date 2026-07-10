"use client";

import Image from "next/image";
import {
  ArrowRight,
  Bot,
  Code2,
  DatabaseZap,
  HeartPulse,
  Megaphone,
  Network,
  Smartphone,
  Sparkles,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { motion, type Variants } from "motion/react";
import { cn } from "@/lib/utils";

type ServiceCardItem = {
  title: string;
  description: string;
  href: string;
  icon?: string;
  image: string;
};

type ServiceCardsGridProps = {
  items: ServiceCardItem[];
  className?: string;
  reveal?: boolean;
};

const serviceImages = [
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=72",
  "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=72",
  "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=72",
  "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=72",
  "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=72",
  "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=72",
  "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=72",
  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=72",
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=72",
];

const cardAccents = [
  "from-[#006d92] via-[#00a4c8] to-[#5fe3f0]",
  "from-[#7c3aed] via-[#00a4c8] to-[#5fe3f0]",
  "from-[#0f766e] via-[#14b8a6] to-[#5fe3f0]",
  "from-[#8b5cf6] via-[#ec4899] to-[#f59e0b]",
  "from-[#0f766e] via-[#3b82f6] to-[#22d3ee]",
  "from-[#e11d48] via-[#f97316] to-[#fde68a]",
];

const iconMap: Record<string, LucideIcon> = {
  "web-dev": Code2,
  "medical-billing": HeartPulse,
  "ai-agents": Bot,
  "mobile-apps": Smartphone,
  staffing: UsersRound,
  content: Sparkles,
  consulting: Network,
  "generative-ai": DatabaseZap,
  "digital-marketing": Megaphone,
};

const gridReveal: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.08,
    },
  },
};

const cardReveal: Variants = {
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
};

export function ServiceCardsGrid({
  items,
  className,
  reveal = false,
}: ServiceCardsGridProps) {
  return (
    <motion.div
      initial={reveal ? "hidden" : false}
      whileInView={reveal ? "show" : undefined}
      viewport={reveal ? { once: true, margin: "-90px" } : undefined}
      variants={reveal ? gridReveal : undefined}
      className={cn("grid gap-6", className)}
    >
      {items.map((service, index) => {
        const image = service.image || serviceImages[index % serviceImages.length];
        const Icon = iconMap[service.icon ?? ""] ?? Sparkles;
        const accent = cardAccents[index % cardAccents.length];

        return (
          <motion.a
            key={service.title}
            href={service.href}
            variants={reveal ? cardReveal : undefined}
            whileHover={{
              y: -4,
              scale: 1.01,
              transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
            }}
            whileTap={{ scale: 0.985 }}
            className="group relative flex min-h-[460px] w-full transform-gpu flex-col overflow-hidden rounded-xl border border-white/20 bg-[#1b1a25] p-7 text-white shadow-[0_18px_45px_rgba(8,50,71,0.08)] outline-none transition duration-300 ease-out hover:z-10 focus-visible:border-[#1b1a25] focus-visible:bg-[#1b1a25] focus-visible:text-white focus-visible:ring-4 focus-visible:ring-brand-purple/20 sm:h-[500px] sm:border-[#cfd5e6] sm:bg-white sm:text-brand-ink sm:hover:border-white/70 sm:hover:bg-white sm:hover:text-white sm:hover:shadow-[0_28px_70px_rgba(8,50,71,0.16)]"
          >
            <div className="service-card-image-reveal pointer-events-none absolute inset-0 transform-gpu overflow-hidden transition-transform duration-300 ease-out">
              <Image
                src={image}
                alt=""
                aria-hidden="true"
                fill
                sizes="(min-width: 1280px) 30vw, (min-width: 768px) 50vw, 100vw"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="service-card-overlay pointer-events-none absolute inset-0" />

            <span className={`absolute inset-x-0 top-0 h-1.5 origin-left scale-x-75 bg-gradient-to-r ${accent} transition duration-700 group-hover:scale-x-100`} />
            <span className={`pointer-events-none absolute right-[-36px] top-14 h-16 w-44 rotate-45 bg-gradient-to-r ${accent} opacity-[0.10] transition duration-700 group-hover:translate-x-2 group-hover:opacity-[0.18]`} />

            <span className="absolute right-7 top-7 z-10 grid size-12 place-items-center rounded-xl border border-white/20 bg-white/15 text-white shadow-[0_14px_30px_rgba(8,50,71,0.08)] backdrop-blur transition duration-300 group-hover:border-white/70 group-hover:bg-white/10 group-hover:text-white group-focus-visible:border-white/70 group-focus-visible:bg-white/10 group-focus-visible:text-white sm:border-[#cfd5e6] sm:bg-[#eff6ff] sm:text-[#1687c7]">
              <Icon className="size-7" strokeWidth={2.2} />
            </span>

            <div className="relative z-10 flex items-center gap-4 pr-16 transition duration-300 sm:group-hover:text-white sm:group-focus-visible:text-white">
              <span className="size-3 rounded-full border border-white transition group-hover:border-white group-focus-visible:border-white sm:border-brand-ink" />
              <p className="text-sm font-black">{service.title}</p>
            </div>

            <div className="relative z-10 mt-32 transform-gpu transition-transform duration-300 ease-out group-hover:translate-y-10 group-focus-visible:translate-y-10 sm:mt-20">
              <h3 className="text-3xl font-medium leading-tight transition duration-300 sm:group-hover:text-white sm:group-focus-visible:text-white">{service.title}</h3>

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
  );
}
