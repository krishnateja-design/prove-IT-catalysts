import type { Metadata } from "next";
import { Network } from "lucide-react";
import {
  ServiceDetailPage,
  type ServiceDetailContent
} from "@/components/services/ServiceDetailPage";
import { services } from "@/lib/site-data";

const content: ServiceDetailContent = {
  title: "Consulting",
  eyebrow: "Executive technology advisory",
  intro:
    "Clarify your digital roadmap with practical advisory across AI readiness, product strategy, vendor selection, and transformation planning.",
  overview:
    "Our consulting work helps leaders make better technology decisions before money and time are spent in the wrong direction. We turn unclear ideas into practical roadmaps, priorities, vendor choices, and delivery plans.",
  icon: Network,
  outcomes: [
    "AI readiness planning",
    "Digital transformation roadmaps",
    "Vendor and product strategy",
    "Practical implementation guidance"
  ],
  capabilities: [
    {
      title: "Digital Roadmaps",
      description:
        "Clear plans for systems, products, operations, timelines, and transformation priorities."
    },
    {
      title: "AI Readiness",
      description:
        "Use case discovery, risk review, data readiness, automation planning, and rollout guidance."
    },
    {
      title: "Product Strategy",
      description:
        "MVP scope, feature prioritization, user journey planning, and release strategy."
    },
    {
      title: "Vendor Selection",
      description:
        "Technology evaluation, platform comparison, implementation planning, and decision support."
    }
  ],
  process: [
    {
      title: "Discovery",
      description:
        "We review business goals, systems, blockers, teams, and decision context."
    },
    {
      title: "Assessment",
      description:
        "Opportunities, risks, dependencies, and quick wins are identified."
    },
    {
      title: "Roadmap",
      description:
        "A practical plan is created with priorities, timelines, scope, and expected outcomes."
    },
    {
      title: "Execution Support",
      description:
        "We help translate the plan into build-ready work, partner selection, and next steps."
    }
  ],
  bestFor: [
    "Founders",
    "Growth teams",
    "Operations leaders",
    "AI planning",
    "Digital transformation"
  ],
  highlights: [
    { value: "Plan", label: "Roadmap clarity" },
    { value: "AI", label: "Readiness review" },
    { value: "MVP", label: "Product direction" }
  ]
};

export const metadata: Metadata = {
  title: `${content.title} | PRove IT Catalysts`,
  description: content.intro
};

const relatedSlugs = ["generative-ai", "ai-agents", "web-dev"];
const relatedServices = services.filter((service) =>
  relatedSlugs.includes(service.slug)
);

export default function ConsultingServicePage() {
  return <ServiceDetailPage content={content} relatedServices={relatedServices} />;
}
