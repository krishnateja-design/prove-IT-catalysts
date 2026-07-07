"use client";

import { Menu, PhoneCall, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { contact, navigationItems } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 18);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white border-b border-gray-200 shadow-sm"
          : "bg-transparent"
      )}
    >
      <Container>
        <nav
          aria-label="Primary navigation"
          className="flex min-h-20 items-center justify-between gap-6"
        >
          <Logo />

          <div className="hidden items-center gap-1 lg:flex">
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative px-4 py-3 text-sm font-bold text-brand-body transition-colors duration-300 hover:text-brand-purple"
              >
                {item.label}
                <span className="absolute inset-x-4 bottom-2 h-0.5 origin-left scale-x-0 rounded-full bg-brand-gradient transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={`tel:${contact.phone.replace(/\s/g, "")}`}
              className="group inline-flex items-center gap-2 rounded-full border border-brand-border bg-white/70 px-4 py-2.5 text-sm font-extrabold text-brand-ink shadow-sm backdrop-blur transition hover:border-brand-purple/30 hover:text-brand-purple"
            >
              <PhoneCall
                className="size-4 text-brand-purple transition-transform duration-300 group-hover:rotate-12"
                aria-hidden="true"
              />
              {contact.phone}
            </a>
            <MagneticButton href="#contact" className="min-h-11 px-5">
              Get Started
            </MagneticButton>
          </div>

          <button
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="grid size-11 place-items-center rounded-full border border-brand-border bg-white/80 text-brand-ink shadow-sm transition hover:text-brand-purple lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>
      </Container>

      <div
        className={cn(
          "overflow-hidden border-brand-border bg-white/94 shadow-card backdrop-blur-xl transition-all duration-300 lg:hidden",
          open ? "max-h-[520px] border-y" : "max-h-0 border-y-0"
        )}
      >
        <Container className="py-4">
          <div className="grid gap-2">
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-base font-bold text-brand-body transition hover:bg-brand-wash hover:text-brand-purple"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <a
              href={`tel:${contact.phone.replace(/\s/g, "")}`}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-brand-border bg-white text-sm font-extrabold text-brand-ink"
            >
              <PhoneCall className="size-4 text-brand-purple" />
              {contact.phone}
            </a>
            <MagneticButton href="#contact" className="w-full">
              Get Started
            </MagneticButton>
          </div>
        </Container>
      </div>
    </header>
  );
}
