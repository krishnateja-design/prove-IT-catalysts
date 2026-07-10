import type { Metadata } from "next";
import { HeartPulse } from "lucide-react";
import {
  ServiceDetailPage,
  type ServiceDetailContent
} from "@/components/services/ServiceDetailPage";
import { services } from "@/lib/site-data";

const content: ServiceDetailContent = {
  title: "Medical Billing",
  eyebrow: "Cleaner revenue operations",
  intro:
    "Improve claims accuracy, AR follow-up, credentialing, and ICD-10 coding with a billing workflow built around reimbursement clarity.",
  overview:
    "Our medical billing support helps healthcare teams reduce administrative friction and keep the revenue cycle moving. We focus on accurate claims, organized follow-up, dependable documentation, and clearer visibility across the billing workflow.",
  icon: HeartPulse,
  outcomes: [
    "HIPAA-conscious workflows",
    "Claims and AR process support",
    "Credentialing and coding coordination",
    "Cleaner reporting for billing teams"
  ],
  capabilities: [
    {
      title: "Claims Processing",
      description:
        "Claim preparation, submission coordination, clearinghouse checks, and status tracking for smoother billing."
    },
    {
      title: "AR Follow-up",
      description:
        "Structured follow-up for unpaid claims, denials, pending items, and payer communication."
    },
    {
      title: "Coding Support",
      description:
        "ICD-10, CPT, documentation checks, and coding coordination to reduce avoidable claim issues."
    },
    {
      title: "Credentialing",
      description:
        "Provider enrollment, credentialing task tracking, payer documentation, and renewal support."
    }
  ],
  process: [
    {
      title: "Workflow Review",
      description:
        "We review current billing steps, payer mix, documentation flow, and gaps that slow reimbursement."
    },
    {
      title: "Process Setup",
      description:
        "We organize claim queues, follow-up rhythms, reporting formats, and team communication."
    },
    {
      title: "Execution",
      description:
        "Claims, denials, credentialing tasks, and coding coordination are handled with clear status updates."
    },
    {
      title: "Reporting",
      description:
        "You get practical visibility into open items, trends, blockers, and next actions."
    }
  ],
  bestFor: [
    "Clinics",
    "Specialty practices",
    "Healthcare startups",
    "Billing teams",
    "Provider groups"
  ],
  highlights: [
    { value: "RCM", label: "Revenue cycle focus" },
    { value: "AR", label: "Follow-up discipline" },
    { value: "ICD-10", label: "Coding coordination" }
  ]
};

export const metadata: Metadata = {
  title: `${content.title} | PRove IT Catalysts`,
  description: content.intro
};

const relatedSlugs = ["web-dev", "staffing", "content"];
const relatedServices = services.filter((service) =>
  relatedSlugs.includes(service.slug)
);

export default function MedicalBillingServicePage() {
  return <ServiceDetailPage content={content} relatedServices={relatedServices} />;
}
