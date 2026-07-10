import type { Metadata } from "next";
import {
  CheckCircle2,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { ContactFaqSection } from "@/components/ContactFaqSection";
import { ContactInquiryForm } from "@/components/ContactInquiryForm";
import { Footer } from "@/components/home/Footer";
import { Navbar } from "@/components/home/Navbar";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Contact Us | PRove IT Catalysts",
  description:
    "Start a focused conversation with a senior PRove IT Catalysts consultant about your business, challenge, and goals.",
};

const contactDetails = [
  {
    label: "Call or WhatsApp",
    value: "+1 (000) 000-0000",
    href: "tel:+10000000000",
    icon: Phone,
  },
  {
    label: "Email",
    value: "hello@proveitcatalysts.com",
    href: "mailto:hello@proveitcatalysts.com",
    icon: Mail,
  },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="relative min-h-screen overflow-hidden bg-[linear-gradient(135deg,#f4fbfd_0%,#ffffff_45%,#e8f7fa_100%)] pt-24 sm:pt-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_8%_10%,rgba(0,164,200,0.12),transparent_28%),radial-gradient(circle_at_92%_30%,rgba(0,109,146,0.10),transparent_30%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.22] [background-image:linear-gradient(rgba(0,109,146,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(0,109,146,0.08)_1px,transparent_1px)] [background-size:54px_54px] [mask-image:linear-gradient(to_bottom,black,transparent_72%)]" />

        <section className="relative pb-16 pt-14 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20">
          <Container>
            <div className="mx-auto max-w-5xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#bce7ef] bg-white/85 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#006d92] shadow-sm backdrop-blur">
                <Sparkles className="size-4" aria-hidden="true" />
                Start a Conversation
              </div>

              <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-black leading-[1.08] tracking-[-0.03em] text-brand-ink sm:text-5xl lg:text-6xl">
                Let&apos;s Start a Focused Conversation.
              </h1>

              <p className="mx-auto mt-6 max-w-3xl text-base font-semibold leading-8 text-brand-body sm:text-lg">
                Tell us about your business, your challenge, and your goals.
                We&apos;ll respond within one business day with a thoughtful,
                specific proposal for the right next step.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-white px-4 py-2 text-sm font-bold text-brand-ink shadow-sm">
                  <Clock3 className="size-4 text-[#008fb2]" aria-hidden="true" />
                  Response within one business day
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-white px-4 py-2 text-sm font-bold text-brand-ink shadow-sm">
                  <UsersRound className="size-4 text-[#008fb2]" aria-hidden="true" />
                  Reviewed by a senior consultant
                </span>
              </div>
            </div>

            <div className="mx-auto mt-12 max-w-6xl overflow-hidden rounded-[28px] border border-[#b8e0e8] bg-[linear-gradient(135deg,#083247_0%,#075f79_52%,#008fb2_100%)] p-6 text-white shadow-[0_30px_90px_rgba(8,50,71,0.18)] sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl border border-white/15 bg-white/10 text-[#8ff3ff] backdrop-blur">
                  <ShieldCheck className="size-7" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-[#8ff3ff]">
                    A direct, senior-led conversation
                  </p>
                  <p className="mt-2 max-w-4xl text-base font-semibold leading-7 text-white/85 sm:text-lg">
                    We don&apos;t route you through a generic sales process. Your
                    initial inquiry goes directly to a senior consultant who
                    reviews your situation personally before responding.
                  </p>
                </div>
              </div>
            </div>

            <div className="mx-auto mt-8 grid max-w-6xl items-start gap-7 lg:grid-cols-[minmax(0,1.45fr)_minmax(300px,0.75fr)]">
              <ContactInquiryForm />

              <aside className="space-y-6 lg:sticky lg:top-28">
                <div className="overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_24px_70px_rgba(8,50,71,0.10)]">
                  <div className="border-b border-brand-border bg-[#f2fbfd] p-6 sm:p-7">
                    <div className="flex items-center gap-3">
                      <span className="grid size-11 place-items-center rounded-xl bg-brand-gradient text-white shadow-sm">
                        <MessageCircle className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-black uppercase tracking-[0.18em] text-[#008fb2]">
                          Direct Contact
                        </p>
                        <h2 className="mt-1 text-xl font-black text-brand-ink">
                          Speak with our team
                        </h2>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-5 p-6 sm:p-7">
                    {contactDetails.map((detail) => {
                      const Icon = detail.icon;

                      return (
                        <a
                          key={detail.label}
                          href={detail.href}
                          className="group flex items-start gap-4 rounded-2xl border border-transparent p-2 transition hover:border-brand-border hover:bg-brand-wash"
                        >
                          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-wash text-[#006d92] transition group-hover:bg-[#006d92] group-hover:text-white">
                            <Icon className="size-5" aria-hidden="true" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-xs font-black uppercase tracking-[0.14em] text-brand-body">
                              {detail.label}
                            </span>
                            <span className="mt-1 block break-words text-sm font-black text-brand-ink">
                              {detail.value}
                            </span>
                          </span>
                        </a>
                      );
                    })}

                    <div className="border-t border-brand-border pt-5">
                      <div className="flex gap-4">
                        <MapPin className="mt-0.5 size-5 shrink-0 text-[#008fb2]" aria-hidden="true" />
                        <div>
                          <p className="text-sm font-black text-brand-ink">
                            Global Offices
                          </p>
                          <p className="mt-1 text-sm font-semibold leading-6 text-brand-body">
                            United States (Primary)
                            <br />
                            India (Delivery Center)
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-brand-border pt-5">
                      <div className="flex gap-4">
                        <Clock3 className="mt-0.5 size-5 shrink-0 text-[#008fb2]" aria-hidden="true" />
                        <div>
                          <p className="text-sm font-black text-brand-ink">
                            Business Hours
                          </p>
                          <p className="mt-1 text-sm font-semibold leading-6 text-brand-body">
                            Monday–Friday
                            <br />
                            9:00 AM–6:00 PM EST
                            <br />
                            9:00 AM–6:00 PM IST
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-[24px] border border-[#bce7ef] bg-[#eaf9fc] p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#008fb2]" aria-hidden="true" />
                    <div>
                      <h3 className="text-sm font-black text-brand-ink">
                        Our response commitment
                      </h3>
                      <p className="mt-2 text-sm font-semibold leading-6 text-brand-body">
                        We respond to every inquiry within one business day. For
                        urgent matters, please mention the timing in your message.
                      </p>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </Container>
        </section>

        <ContactFaqSection />
      </main>
      <Footer />
    </>
  );
}
