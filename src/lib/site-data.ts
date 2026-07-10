import {
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Bot,
  CheckCircle2,
  Code2,
  DatabaseZap,
  Facebook,
  HeartPulse,
  Instagram,
  Linkedin,
  Megaphone,
  MousePointerClick,
  Network,
  PhoneCall,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Target,
  Twitter,
  UsersRound,
  Workflow,
  type LucideIcon
} from "lucide-react";

export type NavigationItem = {
  label: string;
  href: string;
};

export type Stat = {
  value: string;
  label: string;
  detail: string;
};

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export type Service = {
  title: string;
  slug: string;
  description: string;
  icon: LucideIcon;
  href: string;
  image: string;
};

export type Reason = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type Project = {
  title: string;
  category: string;
  description: string;
  image: string;
  metric: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  image: string;
};

export type BlogPost = {
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
};

export const contact = {
  phone: "088866 61674",
  email: "contact@proveitcatalysts.com",
  copyright: "©Copyrights 2026 PRove IT Catalysts"
};

export const clientLogos = [
  "Northstar Labs",
  "Apex Health",
  "Vertex AI",
  "Lumen Studio",
  "BluePeak",
  "Nova Commerce"
];

export const navigationItems: NavigationItem[] = [
  { label: "Home", href: "/#home" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Case Studies", href: "/#clients" },
  { label: "Blogs", href: "/blog" },
  { label: "Contact", href: "/contact" }
];

export const heroStats: Stat[] = [
  {
    value: "1520+",
    label: "Projects Done",
    detail: "Digital products, support systems, and service programs shipped."
  },
  {
    value: "9",
    label: "Service Lines",
    detail: "Web, apps, billing, AI, staffing, content, consulting, and digital growth."
  },
  {
    value: "24/7",
    label: "Support Mindset",
    detail: "Technical, voice, and email support built around customer care."
  }
];



export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Planning",
    description:
      "We clarify the business goal, audience, technical scope, and launch path before a single pixel moves.",
    icon: Target
  },
  {
    step: "02",
    title: "Experience Blueprint",
    description:
      "Content, workflows, interface states, and service handoffs are shaped into a practical delivery map.",
    icon: Workflow
  },
  {
    step: "03",
    title: "Development",
    description:
      "Designers, engineers, and support specialists build polished experiences with reliable implementation.",
    icon: Code2
  },
  {
    step: "04",
    title: "Launching",
    description:
      "We ship, monitor, refine, and keep the customer experience moving with post-launch support.",
    icon: Rocket
  }
];

export const services: Service[] = [
  {
    title: "Web Dev",
    slug: "web-dev",
    description:
      "Custom web applications, enterprise platforms, eCommerce solutions and CMS-powered websites engineered for performance, security, and growth.",
    icon: Code2,
    href: "/services/web-dev",
    image: "/images/web-dev.jpg",
  },
  {
    title: "Medical Billing",
    slug: "medical-billing",
    description:
      "HIPAA-compliant revenue cycle management - accurate claims processing, AR follow-up, credentialing and ICD-10 medical coding that maximizes your reimbursements.",
    icon: HeartPulse,
    href: "/services/medical-billing",
    image: "/images/medical-billing.jpg",
  },
  {
    title: "AI Agents",
    slug: "ai-agents",
    description:
      "Intelligent, autonomous agents that automate workflows, serve customers 24/7, and process complex data - built on GPT-4, Claude and Gemini.",
    icon: Bot,
    href: "/services/ai-agents",
    image: "/images/ai-agents.jpg",
  },
  {
    title: "Mobile Apps",
    slug: "mobile-apps",
    description:
      "Native and cross-platform iOS and Android applications that deliver seamless user experiences - from MVP to full-scale product launch.",
    icon: Smartphone,
    href: "/services/mobile-apps",
    image: "/images/mobile-apps.jpg", 
  },
  {
    title: "Staffing",
    slug: "staffing",
    description:
      "Precision talent placement for IT and healthcare organizations - contract, permanent and remote professionals onboarded within days.",
    icon: UsersRound,
    href: "/services/staffing",
    image: "/images/staffing.jpg",
  },
  {
    title: "Content",
    slug: "content",
    description:
      "Strategic content that establishes authority and drives organic growth - SEO-optimized blogs, technical documentation, and conversion-focused copy.",
    icon: Sparkles,
    href: "/services/content",
    image: "/images/content.jpg",
  },
  {
    title: "Consulting",
    slug: "consulting",
    description:
      "Executive-level technology advisory - AI readiness, digital transformation roadmaps, vendor selection and product strategy for growth-stage companies.",
    icon: Network,
    href: "/services/consulting",
    image: "/images/consulting.jpg",
  },
  {
    title: "Generative AI",
    slug: "generative-ai",
    description:
      "Custom large language model applications, Document AI, image generation pipelines and voice AI that create genuine competitive advantage.",
    icon: DatabaseZap,
    href: "/services/generative-ai",
    image: "/images/generative-ai.jpg",
  },
  {
    title: "Digital Marketing",
    slug: "digital-marketing",
    description:
      "Full-funnel digital growth - SEO, paid media, social strategy, email automation and analytics that generate measurable, attributable ROI.",
    icon: Megaphone,
    href: "/services/digital-marketing",
    image: "/images/digital-marketing.jpg",
  }
];

export const reasons: Reason[] = [
  {
    title: "Full-cycle delivery",
    description:
      "Strategy, design, engineering, support, staffing, and marketing stay connected from kickoff to launch.",
    icon: Network
  },
  {
    title: "Project experience",
    description:
      "A 1520+ project track record gives every brief a more practical plan and clearer execution rhythm.",
    icon: BadgeCheck
  },
  {
    title: "Support that stays close",
    description:
      "Technical, voice, and email teams keep users supported after the product is live.",
    icon: PhoneCall
  },
  {
    title: "Quality-led process",
    description:
      "Every engagement is shaped around dependable communication, polished interfaces, and maintainable work.",
    icon: ShieldCheck
  }
];

export const projects: Project[] = [
  {
    title: "Responsive Website Experience",
    category: "Web Dev",
    description:
      "A fast, polished web platform with responsive layouts, conversion-focused content, and clear service paths.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=72",
    metric: "Web launch"
  },
  {
    title: "Mobile Growth Platform",
    category: "Mobile Apps",
    description:
      "A high-quality app experience shaped around smooth onboarding, customer engagement, and measurable adoption.",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1000&q=80",
    metric: "App system"
  },
  {
    title: "Medical Billing Operations",
    category: "Medical Billing",
    description:
      "A structured billing workflow for cleaner administration, better visibility, and dependable resolution.",
    image:
      "https://images.unsplash.com/photo-1550831107-1553da8c8464?auto=format&fit=crop&w=1000&q=80",
    metric: "Ops workflow"
  },
  {
    title: "AI Agent Operations",
    category: "AI Agents",
    description:
      "An intelligent automation layer for workflow triage, customer handling, and complex data processing.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80",
    metric: "Automation layer"
  }
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "It has been a pleasure working with the entire ProveITcatalysts development team. The company is thorough, hard working and devoted to the goals of any given project.",
    name: "Pankaj Trilochan",
    role: "CEO - Xyz Infra Tech",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80"
  },
  {
    quote:
      "Thank you for the services your team has provided. Your team has been a pleasure to work with, professional and timely. Job well done and I hope we can continue to grow together.",
    name: "Jasmita Das",
    role: "CEO - betaQsolutions",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80"
  },
  {
    quote:
      "They provide great quality for the best prices that I have found in the business. I have been very happy with their work to date and recommend them highly.",
    name: "Debnath Swarnkar",
    role: "Project Head - KGI Groups",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80"
  },
  {
    quote:
      "During the project flow we were very pleased by the work of proveitcatalysts business analysts and developers, who demonstrated high levels of skill and competence.",
    name: "Biswajit Swain",
    role: "MD - InvestXtramoney",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80"
  }
];

export const blogPosts: BlogPost[] = [
  {
    title: "How Agentic AI Is Redefining Enterprise Automation in 2026",
    category: "Agentic AI",
    excerpt:
      "A practical analysis of multi-step AI agents, their real-world ROI, and how to evaluate readiness.",
    date: "2026",
    readTime: "7 min read",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80"
  },
  {
    title:
      "The Revenue Cycle Management Playbook: Five Billing Mistakes Costing Your Practice Thousands",
    category: "Medical Billing",
    excerpt:
      "An evidence-based breakdown of common billing errors and systematic fixes.",
    date: "2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80"
  },
  {
    title:
      "SEO After AI Overviews: The 2026 Strategy for Ranking, Visibility and Conversion",
    category: "SEO Strategy",
    excerpt:
      "How Google's AI Search is reshaping organic strategy and what to do about it.",
    date: "2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80"
  }
];

export const footerColumns = [
  {
    title: "Company",
    links: [
      { label: "About us", href: "/#why-us" },
      { label: "Clients", href: "/#clients" },
      { label: "Blogs", href: "/blog" },
      { label: "Contact Us", href: "/#contact" }
    ]
  },
  {
    title: "Services",
    links: [
      { label: "Web Dev", href: "/services/web-dev" },
      { label: "Medical Billing", href: "/services/medical-billing" },
      { label: "AI Agents", href: "/services/ai-agents" },
      { label: "Mobile Apps", href: "/services/mobile-apps" },
      { label: "Staffing", href: "/services/staffing" },
      { label: "Content", href: "/services/content" },
      { label: "Consulting", href: "/services/consulting" },
      { label: "Generative AI", href: "/services/generative-ai" },
      { label: "Digital Marketing", href: "/services/digital-marketing" }
    ]
  },
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/#home" },
      { label: "Services", href: "/#services" },
      { label: "Terms and Conditions", href: "#" },
      { label: "Privacy Policy", href: "#" }
    ]
  }
];

export const socialLinks = [
  { label: "Facebook", href: "#", icon: Facebook },
  { label: "Twitter", href: "#", icon: Twitter },
  { label: "LinkedIn", href: "#", icon: Linkedin },
  { label: "Instagram", href: "#", icon: Instagram }
];

export const dashboardSignals = [
  { label: "Web", value: "98%", icon: MousePointerClick },
  { label: "Apps", value: "42", icon: Smartphone },
  { label: "Support", value: "24/7", icon: Bot },
  { label: "Billing", value: "Live", icon: DatabaseZap }
];

export const capabilityBadges = [
  { label: "Quality checked", icon: CheckCircle2 },
  { label: "Growth-ready", icon: BarChart3 },
  { label: "Premium UX", icon: Sparkles },
  { label: "Clear handoff", icon: ArrowUpRight },
  { label: "5-star support", icon: Star }
];
