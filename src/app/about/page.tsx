import type { Metadata } from "next";
import { AboutPageClient } from "@/components/about/AboutPageClient";

export const metadata: Metadata = {
  title: "About Us | PRove IT Catalysts",
  description: "About PRove IT Catalysts and the team behind the company.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}