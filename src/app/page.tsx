import type { Metadata } from "next";
import { preload } from "react-dom";
import HomePageClient from "@/components/home/HomePageClient";
import { SITE, whatsappLink } from "@/config/site";
import { HOME_FAQS } from "@/data/homeFaqs";

export const metadata: Metadata = {
  title: "Industrial & Commercial Solar EPC Company in Madhya Pradesh | Autosys Sunergy",
  description:
    "Autosys Sunergy Pvt. Ltd. designs and installs industrial and commercial solar plants in Indore and across Madhya Pradesh — factories, warehouses, hospitals and schools. EPC, O&M and solar distribution. Call +91 88188 80540.",
  alternates: { canonical: SITE.url, languages: { 'en-IN': SITE.url, 'x-default': SITE.url } },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  // Same @id as the root-layout LocalBusiness so Google reads one entity,
  // not two competing organisations for Autosys Sunergy.
  "@id": "https://www.autosyssunergy.com/#organization",
  name: SITE.legalName,
  url: SITE.url,
  telephone: SITE.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "A-1/C, Pologround Industrial Area",
    addressLocality: "Indore",
    addressRegion: "Madhya Pradesh",
    postalCode: SITE.postalCode,
    addressCountry: "IN",
  },
  areaServed: "Madhya Pradesh",
  knowsAbout: ["Industrial solar EPC", "Commercial rooftop solar", "Solar O&M", "Solar panel and inverter distribution"],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  // Built from the same HOME_FAQS the visitor sees, so schema never drifts.
  mainEntity: HOME_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function HomePage() {
  // Hero poster is the LCP paint while the 4.9MB hero video loads.
  preload("/videos/hero-sunergy-team-poster.jpg", { as: "image", fetchPriority: "high" });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      {/* Screen-reader / crawler summary. Headings are <p> on purpose: the
          visible hero already carries the page's single H1, and a second
          H1 here split the heading outline. Text is unchanged. */}
      <section aria-label="Industrial and commercial solar EPC in Madhya Pradesh" className="sr-only">
        <p><strong>Industrial &amp; Commercial Solar EPC Company in Madhya Pradesh</strong></p>
        <p>Autosys Sunergy Pvt. Ltd., based at Pologround Industrial Area, Indore, designs, installs and maintains solar power plants for factories, warehouses, hospitals, schools and commercial buildings across Madhya Pradesh.</p>
        <p><strong>What we do</strong></p>
        <ul>
          <li>Industrial solar EPC — rooftop and ground-mounted plants for manufacturing units</li>
          <li>Commercial rooftop solar — warehouses, hospitals, schools, showrooms and offices</li>
          <li>Solar O&amp;M and AMC — cleaning, monitoring and maintenance</li>
          <li>Trading and distribution — solar panels, inverters and structures for partners</li>
        </ul>
        <p><strong>Start with your electricity bill</strong></p>
        <p>Share your monthly bill, facility type and roof area, and we will size the plant and share a proposal. Call {SITE.phoneDisplay} or message us on WhatsApp.</p>
        <p>
          <a href={whatsappLink("Hello Autosys Sunergy, I want a solar plant for my factory/business. My monthly electricity bill is around Rs ____ and roof area is ____ sq ft.")}>WhatsApp enquiry</a>
          {" · "}<a href="/services">Industrial solar services</a>{" · "}<a href="/projects">Projects</a>{" · "}<a href="/contact">Contact</a>
        </p>
        <p>{SITE.sisterCompany.line} <a href={SITE.sisterCompany.url}>{SITE.sisterCompany.name}</a></p>
      </section>
      <HomePageClient />
    </>
  );
}
