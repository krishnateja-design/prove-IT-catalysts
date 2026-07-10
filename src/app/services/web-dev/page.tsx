import type { Metadata } from "next";
import { Code2 } from "lucide-react";
import {
  ServiceDetailPage,
  type ServiceDetailContent
} from "@/components/services/ServiceDetailPage";
import { services } from "@/lib/site-data";

const content: ServiceDetailContent = {
  title: "Web Dev",
  eyebrow: "Web platforms built for performance",
  intro:
    "Launch reliable web applications, eCommerce experiences, CMS websites, and enterprise platforms with a strong foundation for scale.",
  overview:
    "We build web experiences that are fast, responsive, secure, and easy to grow. From marketing websites to custom operational platforms, every build is shaped around clear user journeys, maintainable code, and measurable business outcomes.",
  icon: Code2,
  outcomes: [
    "Custom application architecture",
    "Responsive user experience",
    "Performance and security focused delivery",
    "Launch support with clean handoff"
  ],
  capabilities: [
    {
      title: "Custom Websites",
      description:
        "Brand websites, landing pages, CMS builds, and service pages designed for clarity, speed, and conversion."
    },
    {
      title: "Web Applications",
      description:
        "Dashboards, portals, booking systems, internal tools, and business workflows built around real operations."
    },
    {
      title: "eCommerce",
      description:
        "Product catalogs, checkout flows, campaign pages, and storefront experiences tuned for buyer confidence."
    },
    {
      title: "Optimization",
      description:
        "Technical SEO, accessibility, page speed, security, analytics, and release-readiness improvements."
    }
  ],
  process: [
    {
      title: "Scope and Architecture",
      description:
        "We define pages, workflows, integrations, technical stack, and launch milestones before build starts."
    },
    {
      title: "Interface Build",
      description:
        "Responsive screens, components, content states, and interaction patterns are built for desktop and mobile."
    },
    {
      title: "Integrations",
      description:
        "Forms, APIs, CMS, payments, analytics, and third-party tools are connected with a practical handoff plan."
    },
    {
      title: "Launch and Improve",
      description:
        "We test, deploy, monitor, and refine the site so it keeps supporting the business after release."
    }
  ],
  bestFor: [
    "Company websites",
    "SaaS platforms",
    "eCommerce stores",
    "Internal portals",
    "Lead generation sites"
  ],
  highlights: [
    { value: "Fast", label: "Performance-first build" },
    { value: "SEO", label: "Search-ready structure" },
    { value: "Secure", label: "Reliable implementation" }
  ]
};

export const metadata: Metadata = {
  title: `${content.title} | PRove IT Catalysts`,
  description: content.intro
};

const relatedSlugs = ["medical-billing", "ai-agents", "mobile-apps"];
const relatedServices = services.filter((service) =>
  relatedSlugs.includes(service.slug)
);

export default function WebDevServicePage() {
  return <ServiceDetailPage content={content} relatedServices={relatedServices} />;
}
