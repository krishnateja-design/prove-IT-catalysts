"use client";

import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { navigationItems } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const scrolledRef = useRef(false);
  const scrollFrameRef = useRef<number | null>(null);

  useEffect(() => {
    function updateScrollState() {
      scrollFrameRef.current = null;
      const nextScrolled = window.scrollY > 18;

      if (nextScrolled !== scrolledRef.current) {
        scrolledRef.current = nextScrolled;
        setScrolled(nextScrolled);
      }
    }

    function onScroll() {
      if (scrollFrameRef.current === null) {
        scrollFrameRef.current = window.requestAnimationFrame(updateScrollState);
      }
    }

    updateScrollState();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);

      if (scrollFrameRef.current !== null) {
        window.cancelAnimationFrame(scrollFrameRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const updateHash = () => {
      setActiveHash(window.location.hash || (pathname === "/" ? "#home" : ""));
    };

    updateHash();
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const isActiveItem = (href: string) => {
    const [itemPath, hash] = href.split("#");
    const normalizedPath = itemPath || "/";

    if (hash) {
      return pathname === normalizedPath && activeHash === `#${hash}`;
    }

    return (
      pathname === normalizedPath ||
      (normalizedPath !== "/" && pathname.startsWith(`${normalizedPath}/`))
    );
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-gray-200 bg-white shadow-sm"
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
            {navigationItems.map((item) => {
              const isActive = isActiveItem(item.href);

              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "group relative px-4 py-3 text-sm font-bold transition-colors duration-300 hover:text-brand-purple",
                    isActive ? "text-brand-purple" : "text-brand-body"
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute inset-x-4 bottom-2 h-0.5 origin-left rounded-full bg-brand-gradient transition-transform duration-300 group-hover:scale-x-100",
                      isActive ? "scale-x-100" : "scale-x-0"
                    )}
                  />
                </a>
              );
            })}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <MagneticButton href="/#contact" className="min-h-11 px-5">
              Start a Project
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
          "absolute inset-x-0 top-full max-h-[calc(100vh-5rem)] overflow-y-auto border-b border-brand-border bg-white shadow-[0_24px_60px_rgba(8,50,71,0.14)] transition-[opacity,transform,visibility] duration-300 lg:hidden",
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible pointer-events-none -translate-y-2 opacity-0"
        )}
      >
        <Container className="py-3">
          <div className="grid gap-1">
            {navigationItems.map((item) => {
              const isActive = isActiveItem(item.href);

              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-xl px-4 py-2.5 text-[15px] font-bold transition hover:bg-brand-wash hover:text-brand-purple",
                    isActive
                      ? "bg-brand-wash text-brand-purple"
                      : "text-brand-body"
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
          <div className="mt-3 border-t border-brand-border pt-3" onClickCapture={() => setOpen(false)}>
            <MagneticButton href="/#contact" className="min-h-12 w-full sm:min-h-12">
              Start a Project
            </MagneticButton>
          </div>
        </Container>
      </div>
    </header>
  );
}
