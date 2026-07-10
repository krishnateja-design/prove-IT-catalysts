import type { Metadata } from "next";
import { CalendarDays, CheckCircle2, Sparkles } from "lucide-react";
import { Footer } from "@/components/home/Footer";
import { Navbar } from "@/components/home/Navbar";
import { ServiceCardsGrid } from "@/components/services/ServiceCardsGrid";
import { Container } from "@/components/ui/Container";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { services } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services | PRove IT Catalysts",
  description:
    "Explore all nine specialized service domains from PRove IT Catalysts, including web development, medical billing, AI agents, mobile apps, staffing, content, consulting, generative AI, and digital marketing.",
};

const serviceCards = services.map(({ title, description, href, slug, image }) => ({
  title,
  description,
  href,
  icon: slug,
  image,
}));

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="relative overflow-hidden bg-[linear-gradient(135deg,#f5fbff_0%,#eef8ff_42%,#f7fbff_100%)] pt-24 sm:pt-28">
        <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top_left,rgba(0,122,191,0.16),transparent_58%)]" />
        <div className="absolute bottom-0 right-[-10%] h-64 w-[40%] rounded-full bg-[rgba(0,122,191,0.08)] blur-3xl" />
        <section className="relative py-16 sm:py-20 lg:py-24">
          <Container>
            <div className="mx-auto mb-10 max-w-4xl rounded-[32px] border border-slate-200/80 bg-white/80 p-8 text-center shadow-[0_25px_70px_rgba(6,31,51,0.08)] backdrop-blur sm:p-10 lg:p-12">
              <div className="mb-6 inline-flex items-center justify-center gap-2 rounded-full border border-[#c2dff5] bg-[#f2f9ff] px-3 py-2 text-sm font-black uppercase tracking-[0.22em] text-[#0a6fa8]">
                <Sparkles className="size-4" />
                Our Services
              </div>

              <div className="mx-auto max-w-4xl">
                <h1 className="text-4xl font-black leading-tight text-brand-ink sm:text-5xl">
                  Strategic services designed to move your business forward
                </h1>
                <p className="mx-auto mt-5 max-w-3xl text-base font-semibold leading-8 text-brand-body sm:text-lg">
                  From strategy and product design to build, launch, and growth,
                  we create digital experiences that feel polished, practical, and
                  built for lasting impact.
                </p>
              </div>
            </div>

            <ServiceCardsGrid
              items={serviceCards}
              className="md:grid-cols-2 xl:grid-cols-3"
              reveal
            />
          </Container>
        </section>

        <section className="render-optimized relative pb-16 sm:pb-20 lg:pb-24">
          <Container>
            <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[32px] border border-white/15 bg-[linear-gradient(135deg,#083247_0%,#006d92_52%,#00a4c8_100%)] px-6 py-12 text-white shadow-[0_30px_90px_rgba(8,50,71,0.22)] sm:px-10 sm:py-14 lg:px-14 lg:py-16">
              <div className="pointer-events-none absolute -left-24 -top-28 size-80 rounded-full bg-[#5fe3f0]/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-36 right-[-5%] h-72 w-[55%] rotate-6 rounded-full bg-white/10 blur-3xl" />
              <div className="pointer-events-none absolute inset-0 opacity-[0.14] [background-image:linear-gradient(rgba(255,255,255,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.16)_1px,transparent_1px)] [background-size:42px_42px] [mask-image:linear-gradient(to_right,black,transparent)]" />

              <div className="relative grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-14">
                <div className="max-w-3xl">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#a7f5ff] backdrop-blur">
                    <Sparkles className="size-4" aria-hidden="true" />
                    Complimentary Discovery Session
                  </div>

                  <h2 className="mt-6 text-3xl font-black leading-tight tracking-[-0.02em] sm:text-4xl lg:text-5xl">
                    Not Sure Where to Start?
                  </h2>

                  <p className="mt-5 max-w-3xl text-base font-semibold leading-8 text-white/80 sm:text-lg">
                    Book a complimentary 30-minute discovery session. We&apos;ll
                    assess your current state, identify the highest-leverage
                    opportunities, and recommend the right service mix—with zero
                    commitment required.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold text-white/85">
                    {[
                      "30 focused minutes",
                      "Senior consultant",
                      "No obligation",
                    ].map((benefit) => (
                      <span key={benefit} className="inline-flex items-center gap-2">
                        <CheckCircle2 className="size-4 text-[#8ff3ff]" aria-hidden="true" />
                        {benefit}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:min-w-[260px]">
                  <MagneticButton
                    href="/contact"
                    variant="light"
                    icon={<CalendarDays className="size-4" aria-hidden="true" />}
                    className="w-full px-7"
                  >
                    Book a Free Consultation
                  </MagneticButton>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
