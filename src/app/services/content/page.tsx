import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import {
  ServiceDetailPage,
  type ServiceDetailContent
} from "@/components/services/ServiceDetailPage";
import { services } from "@/lib/site-data";

const content: ServiceDetailContent = {
  title: "Content",
  eyebrow: "Authority-building content systems",
  intro:
    "Create SEO-ready blogs, documentation, and conversion-focused copy that helps prospects understand and trust your offer.",
  overview:
    "Strong content makes services easier to understand and easier to buy. We create content systems that support search visibility, product education, sales conversations, and customer confidence.",
  icon: Sparkles,
  outcomes: [
    "SEO-optimized articles",
    "Technical documentation",
    "Conversion-focused website copy",
    "Content calendars and messaging systems"
  ],
  capabilities: [
    {
      title: "Website Copy",
      description:
        "Clear home, service, landing, about, and conversion copy aligned with your audience."
    },
    {
      title: "SEO Content",
      description:
        "Keyword-led blogs, topic clusters, service articles, and content briefs for organic growth."
    },
    {
      title: "Documentation",
      description:
        "Technical docs, help content, process guides, knowledge bases, and user-facing explainers."
    },
    {
      title: "Content Strategy",
      description:
        "Messaging, editorial plans, audience mapping, and content structures that support business goals."
    }
  ],
  process: [
    {
      title: "Message Discovery",
      description:
        "We clarify your audience, offers, positioning, keywords, and conversion goals."
    },
    {
      title: "Content Planning",
      description:
        "Topics, page outlines, article plans, and content priorities are mapped."
    },
    {
      title: "Writing and Editing",
      description:
        "Copy is drafted, refined, optimized, and shaped for readability."
    },
    {
      title: "Publishing Support",
      description:
        "We help prepare content for CMS publishing, SEO metadata, and updates."
    }
  ],
  bestFor: [
    "Service pages",
    "SEO blogs",
    "Knowledge bases",
    "Product docs",
    "Landing pages"
  ],
  highlights: [
    { value: "SEO", label: "Search-focused writing" },
    { value: "Copy", label: "Conversion clarity" },
    { value: "Docs", label: "Support content" }
  ]
};

export const metadata: Metadata = {
  title: `${content.title} | PRove IT Catalysts`,
  description: content.intro
};

const relatedSlugs = ["digital-marketing", "web-dev", "consulting"];
const relatedServices = services.filter((service) =>
  relatedSlugs.includes(service.slug)
);

export default function ContentServicePage() {
  return <ServiceDetailPage content={content} relatedServices={relatedServices} />;
}
