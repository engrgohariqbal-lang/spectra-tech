"use client";

import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { siteConfig } from "@/lib/data/content";

const message = encodeURIComponent(
  "Hello Spectra Tech, I would like a quote / more information about your analyzers.",
);

export function FloatingContact() {
  const phone = siteConfig.contact.phone.replace(/[^+\d]/g, "");
  return (
    <div className="fixed bottom-5 left-4 z-50 flex flex-col items-start gap-3">
      <a
        href={`tel:${phone}`}
        aria-label="Call Spectra Tech"
        className="md:hidden flex items-center justify-center w-12 h-12 rounded-full bg-primary text-white shadow-lg"
      >
        <Phone className="w-5 h-5" />
      </a>
      <a
        href={`${siteConfig.contact.whatsapp}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get a quote on WhatsApp"
        className="flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1ebe5a] text-white shadow-lg transition-colors h-12 px-3 md:px-5"
      >
        <FaWhatsapp className="w-7 h-7" />
        <span className="hidden md:inline text-sm font-bold">
          Get a Quote on WhatsApp
        </span>
      </a>
    </div>
  );
}
