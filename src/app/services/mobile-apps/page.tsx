import type { Metadata } from "next";
import { Smartphone } from "lucide-react";
import {
  ServiceDetailPage,
  type ServiceDetailContent
} from "@/components/services/ServiceDetailPage";
import { services } from "@/lib/site-data";

const content: ServiceDetailContent = {
  title: "Mobile Apps",
  eyebrow: "Mobile products from MVP to scale",
  intro:
    "Create native and cross-platform iOS and Android applications with smooth user flows and product-ready implementation.",
  overview:
    "We help teams turn mobile ideas into usable products, from early MVPs to full-scale app ecosystems. The focus is simple onboarding, fast performance, stable integrations, and a product experience users can trust.",
  icon: Smartphone,
  outcomes: [
    "iOS and Android delivery",
    "Cross-platform product builds",
    "Launch and scale support",
    "API-connected mobile workflows"
  ],
  capabilities: [
    {
      title: "MVP Apps",
      description:
        "Focused first versions with the core workflows needed to validate, launch, and learn."
    },
    {
      title: "Cross-platform Apps",
      description:
        "Efficient mobile builds for iOS and Android with consistent user experience across devices."
    },
    {
      title: "Native Features",
      description:
        "Push notifications, camera, location, payments, authentication, and device-level capabilities."
    },
    {
      title: "App Integrations",
      description:
        "Backend APIs, admin portals, analytics, subscriptions, and third-party service connections."
    }
  ],
  process: [
    {
      title: "Product Planning",
      description:
        "We define user roles, app flows, feature priorities, and the release plan."
    },
    {
      title: "UX and Interface",
      description:
        "Mobile-first screens, states, navigation, onboarding, and empty states are shaped."
    },
    {
      title: "Development",
      description:
        "Core features, APIs, authentication, notifications, and mobile interactions are implemented."
    },
    {
      title: "Release Support",
      description:
        "We support testing, store readiness, launch checks, and post-release improvements."
    }
  ],
  bestFor: [
    "Startup MVPs",
    "Service apps",
    "Customer portals",
    "Marketplace apps",
    "Internal mobile tools"
  ],
  highlights: [
    { value: "iOS", label: "Apple-ready builds" },
    { value: "Android", label: "Google-ready builds" },
    { value: "MVP", label: "Launch-focused scope" }
  ]
};

export const metadata: Metadata = {
  title: `${content.title} | PRove IT Catalysts`,
  description: content.intro
};

const relatedSlugs = ["web-dev", "ai-agents", "digital-marketing"];
const relatedServices = services.filter((service) =>
  relatedSlugs.includes(service.slug)
);

export default function MobileAppsServicePage() {
  return <ServiceDetailPage content={content} relatedServices={relatedServices} />;
}
