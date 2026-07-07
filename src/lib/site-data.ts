import {
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Bot,
  Brush,
  CheckCircle2,
  Cloud,
  Code2,
  DatabaseZap,
  Facebook,
  Headphones,
  HeartPulse,
  Instagram,
  Laptop,
  LayoutDashboard,
  Linkedin,
  Mail,
  Megaphone,
  MessageCircle,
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
  description: string;
  icon: LucideIcon;
  href: string;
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

export const navigationItems: NavigationItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#why-us" },
  { label: "Services", href: "#services" },
  { label: "Clients", href: "#clients" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" }
];

export const heroStats: Stat[] = [
  {
    value: "1520+",
    label: "Projects Done",
    detail: "Digital products, support systems, and service programs shipped."
  },
  {
    value: "11",
    label: "Service Lines",
    detail: "From websites and apps to billing, staffing, cloud, and support."
  },
  {
    value: "24/7",
    label: "Support Mindset",
    detail: "Technical, voice, and email support built around customer care."
  }
];

export const clientLogos = [
  "Xyz Infra Tech",
  "betaQsolutions",
  "KGI Groups",
  "InvestXtramoney",
  "bqsclicks",
  "newsheadlinesodisha.com",
  "RM Infra"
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
    title: "Website Development",
    description:
      "Beautiful, responsive, dynamic websites that create a powerful web presence for customers.",
    icon: LayoutDashboard,
    href: "#contact"
  },
  {
    title: "Desktop Application",
    description:
      "Custom software for Windows and macOS workflows with stable interfaces and practical automation.",
    icon: Laptop,
    href: "#contact"
  },
  {
    title: "Mobile App Development",
    description:
      "High-quality mobile app solutions designed for speed, clarity, and lasting customer engagement.",
    icon: Smartphone,
    href: "#contact"
  },
  {
    title: "Medical Billing",
    description:
      "Full-cycle medical billing administration that supports accuracy, coordination, and cleaner operations.",
    icon: HeartPulse,
    href: "#contact"
  },
  {
    title: "Digital Marketing",
    description:
      "Campaigns and content systems focused on qualified traffic, better engagement, and measurable growth.",
    icon: Megaphone,
    href: "#contact"
  },
  {
    title: "Graphic Design",
    description:
      "Visual communication, brand assets, and creative systems that make your message easier to remember.",
    icon: Brush,
    href: "#contact"
  },
  {
    title: "Technical Support",
    description:
      "Technical help, application support, and issue resolution built to keep your users confident.",
    icon: Headphones,
    href: "#contact"
  },
  {
    title: "Voice Support",
    description:
      "Human, brand-aware voice process services that turn customer conversations into trust.",
    icon: MessageCircle,
    href: "#contact"
  },
  {
    title: "Cloud Services",
    description:
      "On-demand computing, storage, and infrastructure support for scalable business operations.",
    icon: Cloud,
    href: "#contact"
  },
  {
    title: "Staffing Services",
    description:
      "Skilled and qualified personnel for organizations that need dependable team capacity.",
    icon: UsersRound,
    href: "#contact"
  },
  {
    title: "Email Support",
    description:
      "Clear, timely email assistance that keeps customers informed and issues moving to resolution.",
    icon: Mail,
    href: "#contact"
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
    category: "Website Development",
    description:
      "A fast, polished digital presence with responsive layouts, conversion-focused content, and clear service paths.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80",
    metric: "Web launch"
  },
  {
    title: "Mobile Growth Platform",
    category: "App Development",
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
    title: "Cloud Support Desk",
    category: "Cloud & Support",
    description:
      "A support-ready cloud operating model for technical help, application support, and scalable service delivery.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80",
    metric: "Support layer"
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
    title: "They are here to PRove IT",
    category: "Web Development",
    excerpt:
      "How a stronger digital presence helps service businesses communicate, convert, and support customers.",
    date: "Jan 14",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1000&q=80"
  },
  {
    title: "The App Development Advantage",
    category: "App Development",
    excerpt:
      "Reasons why focused mobile experiences can become one of the clearest growth channels for a brand.",
    date: "Feb 08",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1000&q=80"
  },
  {
    title: "The Best Medical Billing Workflow",
    category: "Software",
    excerpt:
      "What healthcare teams need from complete billing support, service visibility, and dependable follow-through.",
    date: "Mar 21",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80"
  }
];

export const footerColumns = [
  {
    title: "Company",
    links: [
      { label: "About us", href: "#why-us" },
      { label: "Clients", href: "#clients" },
      { label: "Blog", href: "#blog" },
      { label: "Contact Us", href: "#contact" }
    ]
  },
  {
    title: "Services",
    links: [
      { label: "Website Development", href: "#services" },
      { label: "Mobile App Development", href: "#services" },
      { label: "Medical Billing", href: "#services" },
      { label: "Cloud Services", href: "#services" }
    ]
  },
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "#home" },
      { label: "Services", href: "#services" },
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
