import type { Metadata } from "next";
import { Megaphone } from "lucide-react";
import {
  ServiceDetailPage,
  type ServiceDetailContent
} from "@/components/services/ServiceDetailPage";
import { services } from "@/lib/site-data";

const content: ServiceDetailContent = {
  title: "Digital Marketing",
  eyebrow: "Measurable full-funnel growth",
  intro:
    "Connect SEO, paid media, social strategy, email automation, and analytics into a growth system with accountable outcomes.",
  overview:
    "Digital marketing works best when channels are connected. We help businesses attract, convert, and retain customers through search, campaigns, content, automation, reporting, and continuous optimization.",
  icon: Megaphone,
  outcomes: [
    "SEO and paid media",
    "Social and email automation",
    "Analytics and ROI tracking",
    "Campaign planning and optimization"
  ],
  capabilities: [
    {
      title: "SEO Growth",
      description:
        "Technical SEO, keyword planning, content optimization, local search, and organic visibility work."
    },
    {
      title: "Paid Campaigns",
      description:
        "Search, social, remarketing, landing pages, conversion tracking, and campaign refinement."
    },
    {
      title: "Social Strategy",
      description:
        "Content calendars, platform messaging, creative direction, and audience engagement planning."
    },
    {
      title: "Email and Analytics",
      description:
        "Email flows, lead nurturing, dashboards, attribution tracking, and performance reporting."
    }
  ],
  process: [
    {
      title: "Audit",
      description:
        "We review current channels, analytics, campaigns, audience, and conversion gaps."
    },
    {
      title: "Strategy",
      description:
        "A channel plan is built around goals, budget, messaging, and funnel stages."
    },
    {
      title: "Execution",
      description:
        "Campaigns, content, landing pages, automation, and tracking are launched."
    },
    {
      title: "Optimization",
      description:
        "Performance is monitored and improved through testing, reporting, and iteration."
    }
  ],
  bestFor: [
    "Lead generation",
    "SEO growth",
    "Paid acquisition",
    "Social campaigns",
    "Email funnels"
  ],
  highlights: [
    { value: "SEO", label: "Organic growth" },
    { value: "Ads", label: "Paid acquisition" },
    { value: "ROI", label: "Tracked performance" }
  ]
};

export const metadata: Metadata = {
  title: `${content.title} | PRove IT Catalysts`,
  description: content.intro
};

const relatedSlugs = ["content", "web-dev", "consulting"];
const relatedServices = services.filter((service) =>
  relatedSlugs.includes(service.slug)
);

export default function DigitalMarketingServicePage() {
  return <ServiceDetailPage content={content} relatedServices={relatedServices} />;
}
