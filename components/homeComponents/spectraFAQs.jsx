"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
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
];

const SpectraFAQs = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-16 md:py-20 bg-slate-200 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 -left-24 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block"
          >
            Got Questions?
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6"
          >
            Spectra Tech FAQs
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-600"
          >
            Frequently asked questions about our analytical instruments and
            services.
          </motion.p>
        </div>

        <div className="max-w-5xl mx-auto">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                key={index}
                className={`mb-4 rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "bg-white border-primary/20 shadow-lg shadow-primary/5"
                    : "bg-white border-slate-200 hover:border-primary/30"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-6 py-5 md:px-8 md:py-6 flex items-center justify-between focus:outline-none"
                >
                  <span
                    className={`text-left font-semibold text-base md:text-lg pr-4 transition-colors ${
                      isOpen ? "text-primary" : "text-slate-800"
                    }`}
                  >
                    {faq.question}
                  </span>
                  <div
                    className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isOpen
                        ? "bg-primary text-white rotate-180"
                        : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                    }`}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 md:px-8 md:pb-8 text-slate-600 leading-relaxed text-base md:text-lg whitespace-pre-line">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SpectraFAQs;
