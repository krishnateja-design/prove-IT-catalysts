import type { Metadata } from "next";
import { UsersRound } from "lucide-react";
import {
  ServiceDetailPage,
  type ServiceDetailContent
} from "@/components/services/ServiceDetailPage";
import { services } from "@/lib/site-data";

const content: ServiceDetailContent = {
  title: "Staffing",
  eyebrow: "Specialized talent placement",
  intro:
    "Place IT and healthcare professionals for contract, permanent, and remote roles with a faster onboarding path.",
  overview:
    "We help businesses find dependable talent without slowing down delivery. Our staffing support is built around role clarity, practical screening, fast coordination, and smoother onboarding for technical and healthcare teams.",
  icon: UsersRound,
  outcomes: [
    "Contract and permanent staffing",
    "Remote team support",
    "IT and healthcare talent matching",
    "Faster candidate shortlisting"
  ],
  capabilities: [
    {
      title: "IT Staffing",
      description:
        "Developers, support specialists, QA, cloud talent, analysts, and technical operations roles."
    },
    {
      title: "Healthcare Staffing",
      description:
        "Billing, coding, administrative, support, and operations profiles for healthcare teams."
    },
    {
      title: "Remote Teams",
      description:
        "Distributed professionals coordinated around communication, accountability, and delivery rhythm."
    },
    {
      title: "Screening Support",
      description:
        "Profile review, skill alignment, interview coordination, and onboarding preparation."
    }
  ],
  process: [
    {
      title: "Role Definition",
      description:
        "We clarify responsibilities, skills, schedule, budget, and success expectations."
    },
    {
      title: "Talent Search",
      description:
        "Profiles are sourced and filtered based on skill fit, availability, and team needs."
    },
    {
      title: "Shortlist and Interview",
      description:
        "You receive aligned candidates with coordination support for selection."
    },
    {
      title: "Onboarding",
      description:
        "We help organize start dates, communication flow, and early delivery expectations."
    }
  ],
  bestFor: [
    "IT teams",
    "Healthcare operations",
    "Remote delivery",
    "Contract roles",
    "Permanent hiring"
  ],
  highlights: [
    { value: "IT", label: "Technical hiring" },
    { value: "HC", label: "Healthcare support" },
    { value: "Remote", label: "Distributed talent" }
  ]
};

export const metadata: Metadata = {
  title: `${content.title} | PRove IT Catalysts`,
  description: content.intro
};

const relatedSlugs = ["medical-billing", "consulting", "content"];
const relatedServices = services.filter((service) =>
  relatedSlugs.includes(service.slug)
);

export default function StaffingServicePage() {
  return <ServiceDetailPage content={content} relatedServices={relatedServices} />;
}
