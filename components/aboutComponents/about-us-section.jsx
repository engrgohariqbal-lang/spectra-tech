import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Award, Users, Target } from "lucide-react";
import { features } from "@/lib/data/content";

const iconMap = [Award, Users, Target];

export function AboutUsSection() {
  return (
    <section className="py-20 bg-[#f5f6fa]">
      <div className="container mx-auto px-4">
        {/* Section label */}
        <div className="flex justify-center mb-2">
          <div className="w-16 h-1 bg-primary rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: real product photos */}
          <div>
            <div className="grid grid-cols-2 gap-4">
              {[
                ["/images/products/oes/w5-oes-main.webp", "OES Spectrometer"],
                ["/images/products/mobile/sp6-mobile-main.webp", "Mobile Metal Analyzer"],
                ["/images/products/handheld-xrf/jx6-xrf-main.webp", "Handheld XRF Analyzer"],
                ["/images/products/elemental/cs8820s-main.webp", "Carbon / Sulfur Analyzer"],
              ].map(([src, label]) => (
                <div
                  key={src}
                  className="relative bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden aspect-square"
                >
                  <Image
                    src={src}
                    alt={label}
                    fill
                    sizes="(max-width: 1024px) 45vw, 22vw"
                    className="object-contain p-4"
                  />
                  <span className="absolute bottom-0 left-0 right-0 bg-slate-900/80 text-white text-xs font-semibold text-center py-2">
                    {label}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-slate-500 text-xs mt-3 text-center">
              Instruments from Wuxi Jinyibo, supplied and supported in Pakistan by SpectraTech Solutions
            </p>
          </div>

          {/* Right: About text */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              About Us
            </h2>
            <div className="w-16 h-0.5 bg-primary mb-6" />

            <p className="text-slate-700 font-semibold text-lg mb-2">
              Founded in <span className="text-primary">2026</span> as an authorized distributor of{" "}
              <span className="text-primary font-bold">
                high performance analytical instruments.
              </span>
            </p>

            <p className="text-slate-500 mb-8 leading-relaxed">
              SpectraTech Solutions supplies OES spectrometers, XRF analyzers
              and carbon/sulfur/ONH analyzers from Wuxi Jinyibo, together with
              installation, training, spare parts and annual maintenance
              contracts, so Pakistani labs and factories get accurate results
              with local support.
            </p>

            {/* Feature sub-items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {features.map((feature, idx) => {
                const Icon = iconMap[idx] || Award;
                return (
                  <div key={feature.title} className="flex items-start gap-3">
                    <div className="shrink-0 w-12 h-12 rounded-full border-2 border-primary/30 flex items-center justify-center text-primary">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wide mb-1">
                        {feature.title}
                      </h3>
                      <p className="text-slate-500 text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <Link
              href="/contact"
              className="inline-block bg-primary text-white font-bold tracking-widest text-xs px-8 py-3.5 mr-3 hover:opacity-90 transition-all duration-300 uppercase"
            >
              Get a Quote
            </Link>
            <Link
              href="/about"
              className="inline-block border-2 border-primary text-primary font-bold tracking-widest text-xs px-8 py-3.5 hover:bg-primary hover:text-white transition-all duration-300 uppercase"
            >
              Explore More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
