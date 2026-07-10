import type { Metadata } from "next";
import { Bot } from "lucide-react";
import {
  ServiceDetailPage,
  type ServiceDetailContent
} from "@/components/services/ServiceDetailPage";
import { services } from "@/lib/site-data";

const content: ServiceDetailContent = {
  title: "AI Agents",
  eyebrow: "Autonomous workflow automation",
  intro:
    "Deploy intelligent agents that handle repetitive work, support customers, and process business data across your operations.",
  overview:
    "AI agents can reduce repetitive work and make support, operations, and data workflows faster. We design agents around real tasks, clear guardrails, useful integrations, and measurable automation outcomes.",
  icon: Bot,
  outcomes: [
    "Workflow automation",
    "Customer support assistance",
    "Structured data processing",
    "Human-in-the-loop controls"
  ],
  capabilities: [
    {
      title: "Support Agents",
      description:
        "AI assistants for FAQs, triage, routing, summaries, and guided customer conversations."
    },
    {
      title: "Operations Agents",
      description:
        "Task automation for intake, follow-up, reminders, approvals, and internal workflow handoffs."
    },
    {
      title: "Data Agents",
      description:
        "Extraction, classification, summarization, reporting, and structured output from messy inputs."
    },
    {
      title: "Tool Integrations",
      description:
        "Agents connected to CRMs, ticketing tools, spreadsheets, databases, and internal systems."
    }
  ],
  process: [
    {
      title: "Use Case Selection",
      description:
        "We identify high-value tasks where automation saves time without adding unnecessary risk."
    },
    {
      title: "Agent Design",
      description:
        "Prompts, tools, memory, permissions, fallback behavior, and escalation paths are defined."
    },
    {
      title: "Build and Test",
      description:
        "The agent is tested against realistic tasks, edge cases, and business-specific expectations."
    },
    {
      title: "Deploy and Monitor",
      description:
        "We launch with feedback loops, usage checks, and improvement cycles for reliability."
    }
  ],
  bestFor: [
    "Customer support",
    "Lead qualification",
    "Document workflows",
    "Internal help desks",
    "Operations teams"
  ],
  highlights: [
    { value: "24/7", label: "Always-on assistance" },
    { value: "API", label: "Tool-connected agents" },
    { value: "Human", label: "Escalation controls" }
  ]
};

export const metadata: Metadata = {
  title: `${content.title} | PRove IT Catalysts`,
  description: content.intro
};

const relatedSlugs = ["generative-ai", "consulting", "web-dev"];
const relatedServices = services.filter((service) =>
  relatedSlugs.includes(service.slug)
);

export default function AiAgentsServicePage() {
  return <ServiceDetailPage content={content} relatedServices={relatedServices} />;
}
