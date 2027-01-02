import type { Metadata } from "next";
import { allServices } from "@/data/services";
import { SERVICES_FAQS } from "@/data/servicesFaqs";
// Per-page canonical + OG: without these the root layout's homepage
// canonical/OG url is inherited, which tells Google this page is a
// duplicate of the homepage and suppresses its indexing.
export const metadata: Metadata = {
  title: 'Industrial & Commercial Solar Services in Madhya Pradesh | Autosys Sunergy',
  description: 'Industrial solar EPC, commercial rooftop solar, O&M/AMC and solar distribution for factories, warehouses, hospitals and schools in Madhya Pradesh. Call 8818880540.',
  alternates: { canonical: 'https://www.autosyssunergy.com/services', languages: { 'en-IN': 'https://www.autosyssunergy.com/services', 'x-default': 'https://www.autosyssunergy.com/services' } },
  openGraph: { title: 'Industrial & Commercial Solar Services in Madhya Pradesh | Autosys Sunergy', description: 'Industrial solar EPC, commercial rooftop solar, O&M/AMC and solar distribution for factories, warehouses, hospitals and schools in Madhya Pradesh. Call 8818880540.', url: 'https://www.autosyssunergy.com/services', siteName: 'Autosys Sunergy', type: 'website', locale: 'en_IN', images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Autosys Sunergy — industrial and commercial solar EPC, Indore' }]  },
  twitter: { card: 'summary_large_image', title: 'Industrial & Commercial Solar Services in Madhya Pradesh | Autosys Sunergy', description: 'Industrial solar EPC, commercial rooftop solar, O&M/AMC and solar distribution for factories, warehouses, hospitals and schools in Madhya Pradesh. Call 8818880540.', images: ['/opengraph-image'] },
};
const itemList = {
  '@context': 'https://schema.org', '@type': 'ItemList',
  name: 'Industrial and commercial solar services — Autosys Sunergy',
  itemListElement: allServices.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.title, url: `https://www.autosyssunergy.com/services/${s.id}` })),
};
const faq = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: SERVICES_FAQS.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
};
const breadcrumb = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.autosyssunergy.com' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://www.autosyssunergy.com/services' },
  ],
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<>
    {[itemList, faq, breadcrumb].map((s, i) => (
      <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
    ))}
    {children}
  </>);
}
