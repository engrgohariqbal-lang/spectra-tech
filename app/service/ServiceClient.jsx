"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  Wrench,
  Settings,
  HelpCircle,
  FileText,
  ChevronDown,
} from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const servicesContent = {
  faq: {
    id: "faq",
    title: "FAQs",
    icon: FileText,
    faqs: [
      {
        question: "Which services does SpectraTech provide after the sale?",
        answer:
          "We provide installation and commissioning, operator training, calibration, spare parts supply, and Annual Maintenance Contracts (AMC) for optical emission spectrometers, XRF analyzers and carbon/sulfur and oxygen/nitrogen/hydrogen analyzers.",
      },
      {
        question: "How do I request a quotation?",
        answer:
          "Send us your application (materials to be analyzed and elements required) through the Contact page, by email at info.spectratechsolution@gmail.com, or on WhatsApp at +92-323-4385933. We will recommend a suitable instrument and send a quotation.",
      },
      {
        question: "What affects the accuracy of an optical emission spectrometer?",
        answer:
          "Three things matter most: clean argon of the correct purity and stable pressure and flow, a stable room temperature, and good sample preparation. A poorly prepared sample surface gives unstable results even on an excellent instrument.",
      },
      {
        question: "Why is argon quality important for OES?",
        answer:
          "Oxygen and moisture absorb light in the far-ultraviolet region, which makes results unstable for elements such as carbon, phosphorus and sulfur. Correct argon purity and flow also keep the spark chamber clean and the discharge consistent.",
      },
      {
        question: "Is an XRF analyzer safe to use?",
        answer:
          "XRF analyzers use X-rays, which are ionizing radiation, so they must be used according to the manufacturer's safety instructions and local regulatory requirements. Used correctly, the exposure to the operator is kept within permitted limits.",
      },
      {
        question: "What is the difference between OES and XRF?",
        answer:
          "OES (spark spectrometry) is the standard for accurate analysis of metals including light elements such as carbon in steel. XRF is fast and non-destructive, and suits alloy identification and a wide range of materials, but it is less suited to light elements.",
      },
    ],
  },
  installation: {
    id: "installation",
    title: "Installation & Training",
    icon: Wrench,
    image: "/images/products/service/installation-training.webp",
    content: [
      "A good installation and properly trained operators decide how much value you get from an analytical instrument. We install and commission your instrument and check it against reference materials before handover.",
      "Training covers instrument operation, sample preparation, routine maintenance and basic troubleshooting, so your team can work confidently from day one.",
      "After installation and training, an acceptance report is completed to confirm that installation, commissioning and training were finished successfully.",
    ],
  },
  parts: {
    id: "parts",
    title: "Parts & Maintenance",
    icon: Settings,
    image: "/images/products/cleanliness/cleanliness-analyzer.webp",
    content: [
      "We supply spare parts and consumables for the instruments we sell, and carry out routine maintenance and calibration to keep them performing reliably.",
      "Annual Maintenance Contracts (AMC) are available for optical emission spectrometers, XRF and carbon/sulfur analyzers, so servicing and calibration are planned instead of waiting for a breakdown.",
      "Contact us with your instrument model and the part or service you need, and we will confirm availability and timelines.",
    ],
  },
  support: {
    id: "support",
    title: "Technical Support",
    icon: HelpCircle,
    image: "/images/products/service/technical-support.webp",
    content: [
      "SpectraTech is led by an engineer with more than seven years of hands-on experience with optical emission spectrometers, supported by a field and sales team.",
      "Chemical analysis is critical to production quality. Our engineering team helps with instrument set-up, calibration checks with reference materials, analytical programs and troubleshooting.",
      "Whether you run a foundry, steel mill, recycling unit or testing laboratory, contact us and we will help you keep your instruments configured, verified and running.",
    ],
  },
};

const serviceKeys = Object.keys(servicesContent);

export default function ServiceClient() {
  const [activeTab, setActiveTab] = useState("faq");
  const [openFaq, setOpenFaq] = useState(0);

  const currentContent = servicesContent[activeTab];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <Image
            src="/images/products/banners/hero-banner.webp"
            alt="Service and Support"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="container mx-auto px-4 relative z-20 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-4xl mx-auto"
          >
            <motion.h1
              variants={fadeIn}
              className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight tracking-wide uppercase"
            >
              {currentContent.title}
            </motion.h1>
            <motion.div
              variants={fadeIn}
              className="flex items-center justify-center gap-2 text-sm text-slate-300 font-medium tracking-wider uppercase"
            >
              <span className="hover:text-white cursor-pointer transition-colors">
                Home
              </span>
              <span className="text-primary">/</span>
              <span className="hover:text-white cursor-pointer transition-colors">
                Service
              </span>
              <span className="text-primary">/</span>
              <span className="text-white">{currentContent.title}</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 max-w-7xl mx-auto">
            {/* Left Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="w-full lg:w-1/4 shrink-0"
            >
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden sticky top-44">
                <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
                  <span className="font-bold text-lg italic tracking-wider">
                    Service
                  </span>
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-primary text-xl leading-none">+</span>
                  </div>
                </div>
                <ul className="flex flex-col">
                  {serviceKeys.map((key) => {
                    const tab = servicesContent[key];
                    const isActive = activeTab === key;
                    return (
                      <li
                        key={key}
                        className="border-b border-slate-100 last:border-0"
                      >
                        <button
                          onClick={() => setActiveTab(key)}
                          className={`w-full cursor-pointer text-left p-5 flex items-center justify-between transition-all duration-300 ${isActive ? "bg-slate-200 text-primary font-bold" : "bg-white text-slate-700 hover:text-primary hover:bg-slate-50"}`}
                        >
                          <span className="flex items-center gap-3 text-[15px]">
                            {isActive && (
                              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                            )}
                            {tab.title}
                          </span>
                          <ChevronRight
                            className={`w-4 h-4 transition-transform duration-300 ${isActive ? "translate-x-1 text-primary" : "text-slate-400"}`}
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </motion.div>

            {/* Right Content */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full lg:w-3/4"
            >
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 md:p-12">
                <div className="flex flex-col gap-8">
                  {/* Title Header */}
                  <div className="border-b border-slate-200 pb-6 flex items-center justify-between">
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                      {currentContent.title}
                    </h2>
                    {/* <span className="text-sm text-slate-500 bg-slate-100 px-4 py-1.5 rounded-full">
                      {new Date().toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span> */}
                  </div>

                  {/* Dynamic Content */}
                  <div className="text-slate-600 leading-relaxed text-lg">
                    {activeTab === "faq" ? (
                      <div className="space-y-4">
                        {currentContent.faqs.map((faq, idx) => (
                          <div
                            key={idx}
                            className="bg-slate-50 rounded-xl border border-slate-100 overflow-hidden transition-shadow"
                          >
                            <button
                              onClick={() =>
                                setOpenFaq(openFaq === idx ? null : idx)
                              }
                              className="w-full text-left p-6 flex items-center justify-between focus:outline-none"
                            >
                              <h3
                                className={`font-semibold text-base pr-8 transition-colors ${openFaq === idx ? "text-primary" : "text-slate-800"}`}
                              >
                                {faq.question}
                              </h3>
                              <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${openFaq === idx ? "bg-primary text-white" : "bg-white text-slate-400 border border-slate-200"}`}
                              >
                                <ChevronDown
                                  className={`w-4 h-4 transition-transform duration-300 ${openFaq === idx ? "rotate-180" : ""}`}
                                />
                              </div>
                            </button>
                            <AnimatePresence>
                              {openFaq === idx && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.3 }}
                                >
                                  <div className="text-base px-6 pb-6 text-slate-600 border-t border-slate-200/50 mt-2 pt-4 whitespace-pre-line">
                                    {faq.answer}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {currentContent.image && (
                          <div className="relative w-full aspect-video md:aspect-[21/9] rounded-xl overflow-hidden shadow-md mb-8">
                            <Image
                              src={currentContent.image}
                              alt={currentContent.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                        )}
                        {currentContent.content.map((paragraph, idx) => (
                          <p key={idx}>{paragraph}</p>
                        ))}

                        {/* Example related items for Support tab */}
                        {activeTab === "support" && (
                          <div className="mt-12 pt-8 border-t border-slate-100">
                            <h3 className="text-xl font-bold text-slate-900 mb-6 uppercase">
                              Applicable Products:
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                              {[
                                {
                                  name: "W5 Optical Emission Spectrometer",
                                  img: "/images/products/oes/m5-oes-main.webp",
                                },
                                {
                                  name: "Handheld LIBS Analyzer",
                                  img: "/images/products/service/libs-product.webp",
                                },
                                {
                                  name: "TY9800 XRF Spectrometer",
                                  img: "/images/products/service/ty9800-product.webp",
                                },
                              ].map((item, i) => (
                                <div
                                  key={i}
                                  className="text-center group cursor-pointer"
                                >
                                  <div className="relative aspect-square rounded-xl overflow-hidden border border-slate-100 mb-4 group-hover:border-primary/50 transition-colors">
                                    <Image
                                      src={item.img}
                                      alt={item.name}
                                      fill
                                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                  </div>
                                  <p className="font-semibold text-slate-800 text-sm group-hover:text-primary transition-colors">
                                    {item.name}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
