import type { Metadata } from "next";
import { BlogPageClient } from "@/components/blog/BlogPageClient";
import { Footer } from "@/components/home/Footer";
import { Navbar } from "@/components/home/Navbar";

export const metadata: Metadata = {
  title: "Blogs | PRove IT Catalysts",
  description:
    "In-depth analysis, practical guides and strategic perspectives from PRove IT Catalysts across technology, AI, healthcare, and digital growth.",
};

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <BlogPageClient />
      <Footer />
    </>
  );
}
