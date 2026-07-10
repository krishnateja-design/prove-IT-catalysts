"use client";

import { type FormEvent } from "react";
import { ArrowUpRight, Send, ShieldCheck } from "lucide-react";

const services = [
  "Web Development",
  "Medical Billing",
  "AI Agents",
  "Mobile App Development",
  "Staffing Services",
  "Content Services",
  "Consulting",
  "Generative AI Solutions",
  "Digital Marketing",
  "Multiple Services",
  "Not Sure Yet",
];

const budgets = [
  "Under $5K",
  "$5K–$15K",
  "$15K–$50K",
  "$50K–$150K",
  "$150K+",
  "Prefer to discuss",
];

const fieldClassName =
  "mt-2 min-h-12 w-full rounded-xl border border-slate-200 bg-[#f9fcfd] px-4 text-sm font-semibold text-brand-ink outline-none transition placeholder:text-slate-400 hover:border-[#9ddde9] focus:border-[#008fb2] focus:bg-white focus:ring-4 focus:ring-[#00a4c8]/10";

export function ContactInquiryForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const getValue = (name: string) => String(data.get(name) ?? "").trim();
    const fullName = getValue("fullName");
    const company = getValue("company");
    const subject = `New project inquiry — ${company || fullName}`;
    const body = [
      "Hello PRove IT Catalysts,",
      "",
      "I would like to start a conversation about a potential engagement.",
      "",
      `Name: ${fullName}`,
      `Business email: ${getValue("email")}`,
      `Phone: ${getValue("phone") || "Not provided"}`,
      `Company: ${company}`,
      `Service of interest: ${getValue("service")}`,
      `Estimated budget: ${getValue("budget") || "Prefer to discuss"}`,
      "",
      "Project or challenge:",
      getValue("message"),
    ].join("\n");

    window.location.href = `mailto:hello@proveitcatalysts.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-[0_24px_70px_rgba(8,50,71,0.10)] sm:p-8 lg:p-10"
    >
      <div className="flex flex-col gap-4 border-b border-brand-border pb-7 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#008fb2]">
            Project Inquiry
          </p>
          <h2 className="mt-2 text-2xl font-black text-brand-ink sm:text-3xl">
            Tell us what you&apos;re working on.
          </h2>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-wash px-3 py-2 text-xs font-black text-[#006d92]">
          <ShieldCheck className="size-4" aria-hidden="true" />
          Confidential inquiry
        </span>
      </div>

      <div className="mt-7 grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <label className="block text-sm font-black text-brand-ink">
          Full Name <span className="text-[#008fb2]">*</span>
          <input
            type="text"
            name="fullName"
            autoComplete="name"
            required
            placeholder="Your full name"
            className={fieldClassName}
          />
        </label>

        <label className="block text-sm font-black text-brand-ink">
          Business Email Address <span className="text-[#008fb2]">*</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            placeholder="you@company.com"
            className={fieldClassName}
          />
        </label>

        <label className="block text-sm font-black text-brand-ink">
          Phone Number <span className="font-semibold text-brand-body">(Optional)</span>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            placeholder="Your phone number"
            className={fieldClassName}
          />
        </label>

        <label className="block text-sm font-black text-brand-ink">
          Company Name <span className="text-[#008fb2]">*</span>
          <input
            type="text"
            name="company"
            autoComplete="organization"
            required
            placeholder="Your company"
            className={fieldClassName}
          />
        </label>

        <label className="block text-sm font-black text-brand-ink">
          Service of Interest <span className="text-[#008fb2]">*</span>
          <select name="service" required defaultValue="" className={`${fieldClassName} cursor-pointer`}>
            <option value="" disabled>
              Select a service
            </option>
            {services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm font-black text-brand-ink">
          Estimated Project Budget <span className="font-semibold text-brand-body">(Optional)</span>
          <select name="budget" defaultValue="" className={`${fieldClassName} cursor-pointer`}>
            <option value="">Select a budget range</option>
            {budgets.map((budget) => (
              <option key={budget} value={budget}>
                {budget}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm font-black text-brand-ink sm:col-span-2">
          Tell us about your project or challenge <span className="text-[#008fb2]">*</span>
          <textarea
            name="message"
            required
            rows={7}
            placeholder="Share the context, challenge, goals, timing, and anything else that would help us prepare a thoughtful response."
            className={`${fieldClassName} resize-y py-4 leading-6`}
          />
        </label>
      </div>

      <div className="mt-7 flex flex-col gap-4 border-t border-brand-border pt-7 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs font-semibold leading-5 text-brand-body">
          Submitting opens your email app so you can review and securely send
          the completed inquiry.
        </p>
        <button
          type="submit"
          className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-brand-gradient px-7 py-3.5 text-sm font-black text-white shadow-[0_18px_45px_rgba(0,109,146,0.22)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_55px_rgba(0,109,146,0.30)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#008fb2]"
        >
          <Send className="size-4" aria-hidden="true" />
          Send My Inquiry
          <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
