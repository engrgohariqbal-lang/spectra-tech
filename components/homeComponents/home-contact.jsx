import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { siteConfig } from "@/lib/data/content";
import { ContactForm } from "@/components/contactComponents/contact-form";

export function HomeContact() {
  const items = [
    { Icon: MapPin, title: "Office", body: siteConfig.contact.address },
    {
      Icon: Phone,
      title: "Phone / WhatsApp",
      body: siteConfig.contact.phone,
      href: `tel:${siteConfig.contact.phone.replace(/[^+\d]/g, "")}`,
    },
    {
      Icon: Mail,
      title: "Email",
      body: siteConfig.contact.email,
      href: `mailto:${siteConfig.contact.email}`,
    },
    { Icon: Clock, title: "Business Hours", body: "Mon - Fri: 9:00 AM - 6:00 PM" },
  ];
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            Get a Quote
          </h2>
          <div className="w-16 h-0.5 bg-primary mx-auto mb-4" />
          <p className="text-slate-600">
            Tell us what you test and we will recommend the right analyzer.
            Your request reaches us by email and we reply within one business
            day.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 max-w-6xl mx-auto">
          <div className="lg:col-span-2 space-y-6">
            {items.map(({ Icon, title, body, href }) => (
              <div key={title} className="flex items-start gap-4">
                <div className="w-12 h-12 shrink-0 rounded-xl bg-slate-50 border border-slate-100 text-primary flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wide mb-1">
                    {title}
                  </h3>
                  {href ? (
                    <a href={href} className="text-slate-600 hover:text-primary break-all">
                      {body}
                    </a>
                  ) : (
                    <p className="text-slate-600">{body}</p>
                  )}
                </div>
              </div>
            ))}
            <a
              href={siteConfig.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white font-semibold px-5 py-3 rounded-lg hover:opacity-90 transition-opacity"
            >
              <FaWhatsapp className="w-5 h-5" />
              Chat on WhatsApp
            </a>
          </div>
          <div className="lg:col-span-3 bg-[#f5f6fa] rounded-2xl border border-slate-100 p-6 md:p-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
