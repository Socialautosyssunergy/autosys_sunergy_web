import type { Metadata } from "next";
import { preload } from "react-dom";
import HomePageClient from "@/components/home/HomePageClient";
import { SITE, whatsappLink } from "@/config/site";

export const metadata: Metadata = {
  title: "Industrial & Commercial Solar EPC Company in Madhya Pradesh | Autosys Sunergy",
  description:
    "Autosys Sunergy Pvt. Ltd. designs and installs industrial and commercial solar plants in Indore and across Madhya Pradesh — factories, warehouses, hospitals and schools. EPC, O&M and solar distribution. Call +91 88188 80540.",
  alternates: { canonical: SITE.url },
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
  mainEntity: [
    { "@type": "Question", name: "What does Autosys Sunergy do?", acceptedAnswer: { "@type": "Answer", text: "Autosys Sunergy Pvt. Ltd. is a commercial and industrial solar EPC company in Indore, Madhya Pradesh. We design, install and maintain solar plants for factories, warehouses, hospitals, schools and other businesses, and distribute solar panels and inverters." } },
    { "@type": "Question", name: "How is a factory solar plant sized and priced?", acceptedAnswer: { "@type": "Answer", text: "Plant size depends on your monthly electricity bill, sanctioned load and available roof or ground area. Share your latest bill and roof details on WhatsApp at +91 88188 80540 and we will prepare a site-specific proposal with generation and payback estimates." } },
    { "@type": "Question", name: "Do you handle net metering and DISCOM paperwork?", acceptedAnswer: { "@type": "Answer", text: "Yes. We handle the MPPKVVCL net-metering application and liaison as part of the EPC scope for projects in Madhya Pradesh." } },
    { "@type": "Question", name: "What is the payback period for industrial solar in Madhya Pradesh?", acceptedAnswer: { "@type": "Answer", text: "Payback depends on your electricity tariff, daytime consumption, plant size and actual generation. We calculate generation, savings and payback from your electricity bill in the proposal." } },
    { "@type": "Question", name: "What does solar AMC / O&M cover?", acceptedAnswer: { "@type": "Answer", text: "AMC typically covers scheduled module cleaning, generation monitoring, preventive maintenance, inverter and structure checks, and fault response, with scope fixed in the agreement by plant size and location." } },
    { "@type": "Question", name: "How much does a factory solar plant cost in Madhya Pradesh?", acceptedAnswer: { "@type": "Answer", text: "Cost depends on plant size, structure, panel and inverter selection and net-metering scope. Share your latest electricity bill and roof area on WhatsApp at +91 88188 80540 for a site-specific proposal." } },
    { "@type": "Question", name: "I need solar for my home. Whom should I contact?", acceptedAnswer: { "@type": "Answer", text: "Home rooftop solar and PM Surya Ghar subsidy work is handled by our sister company Autosys Indore at autosyssolar.com." } },
  ],
};

export default function HomePage() {
  // Hero poster is the LCP paint while the 4.9MB hero video loads.
  preload("/videos/hero-sunergy-team-poster.jpg", { as: "image", fetchPriority: "high" });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <section aria-label="Industrial and commercial solar EPC in Madhya Pradesh" className="sr-only">
        <h1>Industrial &amp; Commercial Solar EPC Company in Madhya Pradesh</h1>
        <p>Autosys Sunergy Pvt. Ltd., based at Pologround Industrial Area, Indore, designs, installs and maintains solar power plants for factories, warehouses, hospitals, schools and commercial buildings across Madhya Pradesh.</p>
        <h2>What we do</h2>
        <ul>
          <li>Industrial solar EPC — rooftop and ground-mounted plants for manufacturing units</li>
          <li>Commercial rooftop solar — warehouses, hospitals, schools, showrooms and offices</li>
          <li>Solar O&amp;M and AMC — cleaning, monitoring and maintenance</li>
          <li>Trading and distribution — solar panels, inverters and structures for partners</li>
        </ul>
        <h2>Start with your electricity bill</h2>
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
