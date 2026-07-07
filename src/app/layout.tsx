import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PRove IT Catalysts | Web, App, Support & Cloud Services",
  description:
    "PRove IT Catalysts creates responsive websites, mobile apps, technical support, medical billing, cloud services, staffing, and digital growth solutions.",
  keywords: [
    "PRove IT Catalysts",
    "website development",
    "mobile app development",
    "technical support",
    "medical billing",
    "cloud services"
  ],
  metadataBase: new URL("https://www.proveitcatalysts.com"),
  openGraph: {
    title: "PRove IT Catalysts",
    description:
      "Modern technology services for websites, mobile apps, support, billing, cloud, staffing, and digital marketing.",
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
