"use client";

import { ArrowRight } from "lucide-react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { type MouseEvent, type ReactNode, useRef } from "react";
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
  const boundsRef = useRef<DOMRect | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springConfig = { stiffness: 170, damping: 16, mass: 0.35 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);

  function handleMouseEnter(event: MouseEvent<HTMLAnchorElement>) {
    boundsRef.current = event.currentTarget.getBoundingClientRect();
  }

  function handleMouseMove(event: MouseEvent<HTMLAnchorElement>) {
    const rect =
      boundsRef.current ?? event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    rawX.set(x * 0.16);
    rawY.set(y * 0.16);
  }

  function handleMouseLeave() {
    boundsRef.current = null;
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <motion.a
      href={href}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
      className={cn(
        "group inline-flex min-h-12 transform-gpu items-center justify-center gap-2 rounded-full px-6 text-sm font-extrabold tracking-normal transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 sm:min-h-14 sm:px-7",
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
