import { siteConfig } from "@/lib/data/content";
import { faqs } from "@/lib/data/faqs";
import { modelSlug, modelTitle } from "@/lib/products";

// schema.org data for search engines. Only facts that the pages also show:
// no prices, ratings or certificates.
const BASE_URL = "https://www.spectratechsolution.com";
const BUSINESS_ID = `${BASE_URL}/#business`;
const MANUFACTURER = {
  "@type": "Organization",
  name: "Wuxi Jinyibo Instrument Technology Co., Ltd.",
  url: "https://www.jinyibo.com/",
};

const { contact, social } = siteConfig;

export const businessData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": BUSINESS_ID,
  name: siteConfig.name,
  alternateName: "Spectra Tech Solutions",
  description: siteConfig.description,
  url: BASE_URL,
  logo: `${BASE_URL}/images/spectratech-logo.webp`,
  image: `${BASE_URL}/images/spectratech-logo.webp`,
  telephone: contact.phone,
  email: contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot 16, Nawaz Park, Multan Road",
    addressLocality: "Lahore",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  // Same hours as siteConfig.contact.hours
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "18:00",
  },
  areaServed: { "@type": "Country", name: "Pakistan" },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: contact.phone,
    contactType: "sales",
    email: contact.email,
    availableLanguage: ["English", "Urdu"],
  },
  sameAs: Object.values(social).filter((link) => link !== "#"),
};

export const faqData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

const services = [
  ["Installation & Training", "Installation and commissioning of analytical instruments, with operator training."],
  ["Calibration", "Calibration of optical emission spectrometers, XRF and carbon/sulfur analyzers."],
  ["Annual Maintenance Contracts (AMC)", "Planned servicing and calibration for optical emission spectrometers, XRF and carbon/sulfur analyzers."],
  ["Spare Parts & Consumables", "Spare parts and consumables for the instruments we sell."],
  ["Technical Support", "Help with instrument set-up, calibration checks, analytical programs and troubleshooting."],
];

export const servicesData = {
  "@context": "https://schema.org",
  "@graph": services.map(([name, description]) => ({
    "@type": "Service",
    name,
    description,
    url: `${BASE_URL}/service`,
    provider: { "@id": BUSINESS_ID },
    areaServed: { "@type": "Country", name: "Pakistan" },
  })),
};

const modelUrl = (product, model) =>
  `${BASE_URL}/products/${product.slug}/${modelSlug(model)}`;

export const categoryData = (product) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: product.name,
  description: product.description,
  itemListElement: product.models.map((model, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: modelTitle(product, model),
    url: modelUrl(product, model),
  })),
});

export const modelData = (product, model) => {
  // Reference materials and consumables come from several makers.
  const madeByPartner =
    product.slug !== "crms-consumables" || model.name === "OES Spare Parts";

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: modelTitle(product, model),
    description: model.description || product.description,
    category: product.name,
    url: modelUrl(product, model),
    ...(model.image && { image: `${BASE_URL}${model.image}` }),
    ...(product.slug !== "crms-consumables" && { model: model.name }),
    ...(madeByPartner && {
      brand: { "@type": "Brand", name: "Jinyibo" },
      manufacturer: MANUFACTURER,
    }),
  };
};
