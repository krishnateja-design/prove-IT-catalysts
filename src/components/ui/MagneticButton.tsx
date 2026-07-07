"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { type MouseEvent, type ReactNode, useState } from "react";
import { cn } from "@/lib/utils";

type MagneticButtonProps = {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "light";
  icon?: ReactNode;
};

const variants = {
  primary:
    "bg-brand-gradient text-white shadow-glow hover:shadow-orangeGlow focus-visible:outline-brand-purple",
  secondary:
    "border border-brand-border bg-white/80 text-brand-ink shadow-card backdrop-blur hover:border-brand-purple/30 hover:text-brand-purple focus-visible:outline-brand-purple",
  light:
    "bg-white text-brand-purple shadow-card hover:text-brand-ink focus-visible:outline-white"
};

export function MagneticButton({
  href,
  children,
  className,
  variant = "primary",
  icon
}: MagneticButtonProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function handleMouseMove(event: MouseEvent<HTMLAnchorElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    setOffset({ x: x * 0.16, y: y * 0.16 });
  }

  return (
    <motion.a
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      animate={offset}
      transition={{ type: "spring", stiffness: 170, damping: 16, mass: 0.35 }}
      className={cn(
        "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-extrabold tracking-normal transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 sm:min-h-14 sm:px-7",
        variants[variant],
        className
      )}
    >
      <span>{children}</span>
      <span className="grid size-7 place-items-center rounded-full bg-white/18 transition-transform duration-300 group-hover:translate-x-1">
        {icon ?? <ArrowRight className="size-4" aria-hidden="true" />}
      </span>
    </motion.a>
  );
}
