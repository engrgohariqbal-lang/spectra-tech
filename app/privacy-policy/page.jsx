import { siteConfig } from "@/lib/data/content";

export const metadata = {
  title: "Privacy Policy",
  description:
    "How SpectraTech Solutions collects, uses and protects the information you share with us.",
};

const { email, phone, address } = siteConfig.contact;

const sections = [
  {
    title: "Information you give us",
    body: [
      "When you fill in the contact form, we receive your name, company, email address, phone or WhatsApp number, the material you want to test, your city and your message. We also receive whatever you choose to send us by email, phone or WhatsApp.",
    ],
  },
  {
    title: "Information collected automatically",
    body: [
      "Our hosting provider processes technical data such as your IP address and browser type in order to deliver the website and keep it secure. The contact form also uses your IP address for a short time to limit spam.",
      "We do not run advertising trackers on this website. Some pages show content from other services, such as Google Maps, which may set their own cookies under their own privacy policies.",
    ],
  },
  {
    title: "How we use your information",
    body: [
      "We use it to answer your enquiry, prepare quotations, deliver products, and provide installation, calibration, maintenance and support. We may use software tools, including AI assistants, to organise enquiries and prepare replies.",
    ],
  },
  {
    title: "Who we share it with",
    body: [
      "We do not sell your personal information. We share it only with service providers that help us run our business, such as hosting, email and software providers, with our manufacturing partner when this is needed for your quotation, order or service, and with authorities when the law requires it.",
    ],
  },
  {
    title: "Use of Google data",
    body: [
      "Our internal application \"Spectra Marketing\" connects to our own Google Search Console account with read-only access. It reads search statistics about this website, such as search terms, clicks, impressions and average position, and saves them in our internal business system so that we can improve the website. It is used only by our company and does not access the Google accounts of our visitors or customers.",
      "We do not sell this data, use it for advertising or share it with others, except with the service providers that run our systems. The application's use of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements. Access can be removed at any time in the Google Account settings.",
    ],
  },
  {
    title: "How long we keep it",
    body: [
      "We keep enquiries and customer records for as long as we need them to serve you and to meet our legal and accounting duties.",
    ],
  },
  {
    title: "Your choices",
    body: [
      "You can ask us to show, correct or delete the personal information we hold about you. Write to us at the email address below.",
    ],
  },
  {
    title: "Changes to this policy",
    body: [
      "If we change this policy, we will publish the new version on this page with a new date.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-extrabold text-primary">Privacy Policy</h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: 1 January 2027</p>
      <p className="mt-6 leading-relaxed text-slate-700">
        This policy explains how {siteConfig.name} handles information on
        www.spectratechsolution.com and in our internal systems.
      </p>
      {sections.map(({ title, body }) => (
        <section key={title} className="mt-8">
          <h2 className="text-xl font-bold text-slate-900">{title}</h2>
          {body.map((text) => (
            <p key={text} className="mt-3 leading-relaxed text-slate-700">
              {text}
            </p>
          ))}
        </section>
      ))}
      <section className="mt-8">
        <h2 className="text-xl font-bold text-slate-900">Contact</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          {siteConfig.name}, {address}
          <br />
          Email:{" "}
          <a href={`mailto:${email}`} className="text-primary underline">
            {email}
          </a>
          <br />
          Phone / WhatsApp: {phone}
        </p>
      </section>
    </div>
  );
}
