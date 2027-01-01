"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/data/content";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedin,
  FaTiktok,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";

const footerProducts = [
  { label: "OES Spectrometers (W4, W5, W6, M5)", href: "/products/oes-spectrometer" },
  { label: "Mobile Metal Analyzer (SP6, SP6 Pro)", href: "/products/mobile-metal-analyzer" },
  { label: "Handheld XRF Analyzers (JX5, JX6)", href: "/products/handheld-xrf-analyzer" },
  { label: "Carbon / Sulfur / ONH Analyzers", href: "/products/carbon-sulfur-onh-analyzer" },
  { label: "Desktop EDXRF Spectrometers", href: "/products/desktop-edxrf-spectrometer" },
  { label: "ICP Spectrometers", href: "/products/icp-oes" },
  { label: "CRMs & Consumables", href: "/products/crms-consumables" },
  { label: "Service, Spare Parts & AMC", href: "/service" },
];

export function Footer() {
  const info = {
    company: siteConfig.name,
    address: siteConfig.contact.address,
    tel: siteConfig.contact.phone,
    email: siteConfig.contact.email,
  };

  return (
    <footer
      className="text-slate-300"
      style={{
        background:
          "linear-gradient(135deg, #0d3b80 0%, #1a5fad 60%, #1565c0 100%)",
      }}
    >
      <div className="container mx-auto px-4 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* ── Column 1: Contact Us ── */}
          <div>
            <h3 className="text-white text-sm font-extrabold tracking-[0.2em] uppercase mb-5">
              Contact Us
            </h3>

            <div className="space-y-3 text-sm">
              <p className="font-bold text-white text-base">{info.company}</p>
              <p className="text-slate-300 leading-relaxed">
                <span className="text-slate-400">Office:</span> {info.address}
              </p>
              <p className="text-slate-300">
                <span className="text-slate-400">Phone / WhatsApp:</span>{" "}
                <a
                  href={`tel:${info.tel.replace(/[^+\d]/g, "")}`}
                  className="hover:text-white transition-colors"
                >
                  {info.tel}
                </a>
              </p>
              <p className="text-slate-300">
                <span className="text-slate-400">Email:</span>{" "}
                <a
                  href={`mailto:${info.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {info.email}
                </a>
              </p>
              <p className="text-slate-300">
                <span className="text-slate-400">Hours:</span> {siteConfig.contact.hours.replace("Fri:", "Fri,")}
              </p>
            </div>

            {/* Follow us */}
            <div className="mt-8">
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-white/70 mb-3">
                Follow Us :
              </p>
              <div className="flex gap-3">
                {[
                  {
                    icon: FaFacebookF,
                    href: siteConfig.social.facebook,
                    label: "Facebook",
                  },
                  {
                    icon: FaInstagram,
                    href: siteConfig.social.instagram,
                    label: "Instagram",
                  },
                  {
                    icon: FaTiktok,
                    href: siteConfig.social.tiktok,
                    label: "TikTok",
                  },
                  {
                    icon: FaYoutube,
                    href: siteConfig.social.youtube,
                    label: "YouTube",
                  },
                  {
                    icon: FaLinkedin,
                    href: siteConfig.social.linkedin,
                    label: "LinkedIn",
                  },
                ]
                  .filter(({ href }) => href && href !== "#")
                  .map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-9 h-9 rounded-sm border border-white/20 flex items-center justify-center text-white/60 hover:bg-white hover:text-primary transition-all duration-200"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ── Column 2: Hot Tags ── */}
          <div>
            <h3 className="text-white text-sm font-extrabold tracking-[0.2em] uppercase mb-5">
              Our Products
            </h3>
            <ul className="space-y-2.5">
              {footerProducts.map((tag) => (
                <li key={tag.label}>
                  <Link
                    href={tag.href}
                    className="text-sm text-slate-300 hover:text-white transition-colors hover:underline underline-offset-2"
                  >
                    {tag.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Column 3: Get a Quote ── */}
          <div>
            <h3 className="text-white text-sm font-extrabold tracking-[0.2em] uppercase mb-5">
              Get a Quote
            </h3>
            <p className="text-slate-300 text-sm mb-5 leading-relaxed">
              Tell us what you test and how many samples a day. Our Lahore
              team will recommend the right analyzer and reply within one
              business day.
            </p>
            <div className="flex flex-col gap-3 max-w-xs">
              <Link
                href="/contact"
                className="bg-white text-primary font-bold text-sm text-center px-5 py-3 hover:bg-slate-100 transition-colors"
              >
                Get a Quote
              </Link>
              <a
                href={siteConfig.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-white/40 text-white font-semibold text-sm px-5 py-3 hover:bg-white/10 transition-colors"
              >
                <FaWhatsapp className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div
        className="border-t border-white/10 py-5"
        style={{ background: "rgba(0,0,0,0.25)" }}
      >
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Bottom Nav links */}
          <nav className="flex flex-wrap justify-center gap-x-1 text-xs text-white/60 font-semibold tracking-wider uppercase">
            {[
              { label: "HOME", href: "/" },
              { label: "PRODUCTS", href: "/products" },
              { label: "APPLICATION", href: "/application" },
              { label: "ABOUT US", href: "/about" },
              { label: "SOLUTION", href: "/solutions" },
              { label: "CONTACT US", href: "/contact" },
              { label: "PRIVACY POLICY", href: "/privacy-policy" },
            ].map((item, idx, arr) => (
              <React.Fragment key={item.label}>
                <Link
                  href={item.href}
                  className="hover:text-white transition-colors px-2"
                >
                  {item.label}
                </Link>
                {idx < arr.length - 1 && (
                  <span className="text-white/20">|</span>
                )}
              </React.Fragment>
            ))}
          </nav>

          {/* Copyright */}
          <p className="text-xs text-white/40 text-center">
            © Copyright © {new Date().getFullYear()} {siteConfig.name} All
            Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
