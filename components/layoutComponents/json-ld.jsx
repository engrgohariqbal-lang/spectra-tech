import React from "react";
import { siteConfig } from "@/lib/data/content";

export function JsonLd() {
  const organizationData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": siteConfig.name,
    "url": "https://www.spectratechsolution.com",
    "logo": "https://www.spectratechsolution.com/images/spectratech-logo.webp",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": siteConfig.contact.phone,
      "contactType": "sales",
      "email": siteConfig.contact.email,
      "availableLanguage": ["English", "Urdu"]
    },
    "sameAs": [
      siteConfig.social.facebook,
      siteConfig.social.instagram,
      siteConfig.social.linkedin,
      siteConfig.social.youtube
    ].filter(link => link !== "#")
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationData) }}
    />
  );
}
