import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PRove IT Catalysts | Web, App, AI & Digital Growth Services",
  description:
    "PRove IT Catalysts creates custom web platforms, mobile apps, medical billing systems, AI agents, staffing, content, consulting, generative AI, and digital marketing solutions.",
  keywords: [
    "PRove IT Catalysts",
    "web development",
    "mobile apps",
    "medical billing",
    "AI agents",
    "generative AI",
    "digital marketing",
    "staffing"
  ],
  metadataBase: new URL("https://www.proveitcatalysts.com"),
  openGraph: {
    title: "PRove IT Catalysts",
    description:
      "Modern technology services for web platforms, mobile apps, billing, AI, staffing, content, consulting, and digital growth.",
    url: "https://www.proveitcatalysts.com",
    siteName: "PRove IT Catalysts",
    locale: "en_US",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
