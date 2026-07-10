import type { Metadata } from "next";
import { DatabaseZap } from "lucide-react";
import {
  ServiceDetailPage,
  type ServiceDetailContent
} from "@/components/services/ServiceDetailPage";
import { services } from "@/lib/site-data";

const content: ServiceDetailContent = {
  title: "Generative AI",
  eyebrow: "Custom generative AI applications",
  intro:
    "Build LLM applications, Document AI workflows, image generation systems, and voice AI that support real business use cases.",
  overview:
    "Generative AI is strongest when it is tied to practical workflows. We help teams build AI applications that generate, extract, summarize, assist, and automate with the right controls and integrations.",
  icon: DatabaseZap,
  outcomes: [
    "LLM application development",
    "Document AI workflows",
    "Voice and image AI pipelines",
    "Guardrails and evaluation plans"
  ],
  capabilities: [
    {
      title: "LLM Applications",
      description:
        "Chat interfaces, knowledge assistants, copilots, internal tools, and structured generation workflows."
    },
    {
      title: "Document AI",
      description:
        "Extraction, classification, summarization, review workflows, and searchable document systems."
    },
    {
      title: "Voice AI",
      description:
        "Voice assistants, call summaries, conversation routing, and speech-enabled service workflows."
    },
    {
      title: "Creative AI",
      description:
        "Image generation pipelines, campaign assets, content generation tools, and brand-aware workflows."
    }
  ],
  process: [
    {
      title: "Use Case Mapping",
      description:
        "We identify where generative AI can create useful output with manageable risk."
    },
    {
      title: "Prototype",
      description:
        "A working proof is built around prompts, data, retrieval, tools, and user workflow."
    },
    {
      title: "Evaluation",
      description:
        "Outputs are tested for quality, consistency, safety, and business usefulness."
    },
    {
      title: "Production Build",
      description:
        "The AI workflow is integrated, monitored, and prepared for real team usage."
    }
  ],
  bestFor: [
    "Knowledge assistants",
    "Document automation",
    "AI copilots",
    "Voice workflows",
    "Creative operations"
  ],
  highlights: [
    { value: "LLM", label: "Custom AI apps" },
    { value: "Docs", label: "Document workflows" },
    { value: "Voice", label: "Speech-enabled tools" }
  ]
};

export const metadata: Metadata = {
  title: `${content.title} | PRove IT Catalysts`,
  description: content.intro
};

const relatedSlugs = ["ai-agents", "consulting", "digital-marketing"];
const relatedServices = services.filter((service) =>
  relatedSlugs.includes(service.slug)
);

export default function GenerativeAiServicePage() {
  return <ServiceDetailPage content={content} relatedServices={relatedServices} />;
}
