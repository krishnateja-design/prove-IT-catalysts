import { Mail, PhoneCall, Send } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { contact, footerColumns, services, socialLinks } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="border-t border-brand-border bg-[linear-gradient(180deg,#f7fcfd_0%,#e8f7fa_100%)]">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1.85fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-7 text-brand-body">
              PRove IT Catalysts builds custom web platforms, mobile apps,
              medical billing systems, AI agents, staffing, content, consulting,
              generative AI and digital marketing solutions.
            </p>
            <div className="mt-6 flex gap-3">
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-label={item.label}
                    className="grid size-10 place-items-center rounded-full border border-brand-border bg-white text-brand-purple shadow-sm transition hover:-translate-y-1 hover:border-brand-purple/30 hover:bg-brand-purple hover:text-white"
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h2 className="text-sm font-black uppercase tracking-[0.16em] text-brand-ink">
                  {column.title}
                </h2>
                <ul className="mt-5 grid gap-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm font-semibold text-brand-body transition hover:text-brand-purple"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <h2 className="text-sm font-black uppercase tracking-[0.16em] text-brand-ink">
              Contact
            </h2>
            <div className="mt-5 grid gap-3">
              <a
                href={`tel:${contact.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-3 text-sm font-bold text-brand-body transition hover:text-brand-purple"
              >
                <PhoneCall className="size-4 text-brand-purple" aria-hidden="true" />
                {contact.phone}
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-3 text-sm font-bold text-brand-body transition hover:text-brand-purple"
              >
                <Mail className="size-4 text-brand-purple" aria-hidden="true" />
                {contact.email}
              </a>
            </div>

            <form className="mt-7">
              <label
                htmlFor="newsletter"
                className="text-sm font-black uppercase tracking-[0.16em] text-brand-ink"
              >
                Newsletter
              </label>
              <div className="mt-3 flex overflow-hidden rounded-full border border-brand-border bg-white p-1 shadow-sm">
                <input
                  id="newsletter"
                  type="email"
                  placeholder="Enter your email"
                  className="min-w-0 flex-1 bg-transparent px-4 text-sm font-semibold text-brand-ink outline-none placeholder:text-brand-body/60"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-gradient text-white shadow-glow transition hover:scale-105"
                >
                  <Send className="size-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-brand-border pt-6 text-sm font-semibold text-brand-body sm:flex-row sm:items-center sm:justify-between">
          <p>{contact.copyright}</p>
          <p>{services.length} services. One premium delivery partner.</p>
        </div>
      </Container>
    </footer>
  );
}
