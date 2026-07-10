import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Footer } from "@/components/home/Footer";
import { Navbar } from "@/components/home/Navbar";
import { Container } from "@/components/ui/Container";

export type ServiceDetailContent = {
  title: string;
  eyebrow: string;
  intro: string;
  overview: string;
  icon: LucideIcon;
  outcomes: string[];
  capabilities: Array<{
    title: string;
    description: string;
  }>;
  process: Array<{
    title: string;
    description: string;
  }>;
  bestFor: string[];
  highlights: Array<{
    value: string;
    label: string;
  }>;
};

type RelatedService = {
  title: string;
  description: string;
  href: string;
};

type ServiceDetailPageProps = {
  content: ServiceDetailContent;
  relatedServices: RelatedService[];
};

export function ServiceDetailPage({
  content,
  relatedServices
}: ServiceDetailPageProps) {
  const Icon = content.icon;

  return (
    <>
      <Navbar />
      <main className="bg-[#f7fcfd] pt-24 sm:pt-28">
        <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
          <div className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_20%_20%,rgba(22,135,199,0.14),transparent_32%),linear-gradient(180deg,#eff6ff_0%,transparent_100%)]" />

          <Container className="relative">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-black text-brand-purple transition hover:text-brand-ink"
            >
              <ArrowLeft className="size-4" />
              All Services
            </Link>

            <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
              <div>
                <span className="inline-flex items-center rounded-full border border-brand-border bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-brand-purple shadow-sm">
                  {content.eyebrow}
                </span>

                <h1 className="mt-6 max-w-4xl text-4xl font-black leading-tight text-brand-ink sm:text-6xl">
                  {content.title}
                </h1>

                <p className="mt-6 max-w-3xl text-lg font-semibold leading-8 text-brand-body">
                  {content.intro}
                </p>

                <div className="mt-9 flex flex-wrap gap-4">
                  <Link
                    href="/#contact"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-ink px-6 text-sm font-black text-white transition hover:bg-brand-purple"
                  >
                    Start a Project
                    <ArrowRight className="size-4" />
                  </Link>
                  <Link
                    href="/#services"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-brand-border bg-white px-6 text-sm font-black text-brand-ink transition hover:border-brand-purple hover:text-brand-purple"
                  >
                    Back to Home Services
                  </Link>
                </div>
              </div>

              <div className="rounded-xl border border-brand-border bg-white p-7 shadow-card">
                <div className="grid size-14 place-items-center rounded-lg bg-brand-gradient text-white shadow-glow">
                  <Icon className="size-6" aria-hidden="true" />
                </div>

                <h2 className="mt-7 text-xl font-black text-brand-ink">
                  What You Get
                </h2>

                <ul className="mt-5 grid gap-4">
                  {content.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex gap-3 text-sm font-semibold leading-6 text-brand-body"
                    >
                      <span className="mt-2 size-2 shrink-0 rounded-full bg-brand-purple" />
                      {outcome}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>

        <section className="pb-16 sm:pb-20 lg:pb-24">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.18em] text-brand-purple">
                  Service Overview
                </p>
                <h2 className="mt-4 text-3xl font-black leading-tight text-brand-ink sm:text-4xl">
                  Built around practical business outcomes
                </h2>
                <p className="mt-5 text-base font-semibold leading-8 text-brand-body">
                  {content.overview}
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                  {content.highlights.map((highlight) => (
                    <div
                      key={highlight.label}
                      className="rounded-lg border border-brand-border bg-white p-5 shadow-sm"
                    >
                      <p className="text-2xl font-black text-brand-ink">
                        {highlight.value}
                      </p>
                      <p className="mt-1 text-sm font-bold text-brand-body">
                        {highlight.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {content.capabilities.map((capability) => (
                  <article
                    key={capability.title}
                    className="rounded-lg border border-brand-border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-brand-purple/40 hover:shadow-card"
                  >
                    <CheckCircle2
                      className="size-5 text-brand-purple"
                      aria-hidden="true"
                    />
                    <h3 className="mt-5 text-lg font-black text-brand-ink">
                      {capability.title}
                    </h3>
                    <p className="mt-3 text-sm font-semibold leading-7 text-brand-body">
                      {capability.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <section className="bg-white py-16 sm:py-20 lg:py-24">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[0.76fr_1.24fr] lg:items-start">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.18em] text-brand-purple">
                  Delivery Flow
                </p>
                <h2 className="mt-4 text-3xl font-black leading-tight text-brand-ink sm:text-4xl">
                  A clear path from planning to launch
                </h2>
                <p className="mt-5 text-base font-semibold leading-8 text-brand-body">
                  This page has its own editable service content, so you can
                  change the copy without touching the other service pages.
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {content.bestFor.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-brand-border bg-brand-paper px-4 py-2 text-sm font-black text-brand-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid gap-4">
                {content.process.map((step, index) => (
                  <article
                    key={step.title}
                    className="grid gap-4 rounded-lg border border-brand-border bg-brand-paper p-5 shadow-sm sm:grid-cols-[auto_1fr] sm:p-6"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-brand-gradient text-sm font-black text-white shadow-glow">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-lg font-black text-brand-ink">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm font-semibold leading-7 text-brand-body">
                        {step.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <section className="py-16 sm:py-20 lg:py-24">
          <Container>
            <div className="border-t border-brand-border pt-10">
              <h2 className="text-2xl font-black text-brand-ink">
                Related Services
              </h2>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {relatedServices.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group rounded-lg border border-brand-border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-brand-purple/40 hover:shadow-card"
                  >
                    <p className="text-sm font-black text-brand-purple">
                      {item.title}
                    </p>
                    <p className="mt-3 text-sm font-semibold leading-6 text-brand-body">
                      {item.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-brand-ink transition group-hover:text-brand-purple">
                      View service
                      <ArrowRight className="size-4" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
