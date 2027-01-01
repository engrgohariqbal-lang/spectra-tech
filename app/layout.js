import { Inter } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/layoutComponents/navbar";
import { Footer } from "@/components/layoutComponents/footer";
import { ContactSlidePanel } from "@/components/contactComponents/contact-slide-panel";
import { FloatingContact } from "@/components/contactComponents/floating-contact";
import { RouteLoader } from "@/components/layoutComponents/route-loader";
import { siteConfig } from "@/lib/data/content";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://www.spectratechsolution.com"),
  keywords: [
    "OES spectrometer Pakistan",
    "optical emission spectrometer Lahore",
    "XRF analyzer Pakistan",
    "carbon sulfur analyzer",
    "metal analyzer Pakistan",
    "Jinyibo Pakistan",
    "AMC spectrometer service",
  ],
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    url: "./",
    images: ["/images/spectratech-logo.webp"],
  },
  title: {
    default: `OES Spectrometers & XRF Analyzers in Pakistan | ${siteConfig.name}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  // Relative, so every page points to its own address.
  alternates: { canonical: "./" },
  // Google Search Console ownership (public code). Keep it, or access is lost.
  verification: { google: "-2LN9ojybK2ALsMNdGeN4ATUC3d64W5FXPZmntRx49M" },
};

import { JsonLd } from "@/components/layoutComponents/json-ld";
import { businessData } from "@/lib/structured-data";
import ChatbaseWidget from "../components/layoutComponents/chatbaseWidget";

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <JsonLd data={businessData} />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <Navbar />
        <ContactSlidePanel />
        {/* <RouteLoader /> */}
        <main className="flex-1 pt-[72px] md:pt-[120px]">{children}</main>
        <Footer />
        <FloatingContact />
        <ChatbaseWidget />
        <Toaster />
      </body>
    </html>
  );
}
