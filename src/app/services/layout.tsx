import type { Metadata } from "next";
// Per-page canonical + OG: without these the root layout's homepage
// canonical/OG url is inherited, which tells Google this page is a
// duplicate of the homepage and suppresses its indexing.
export const metadata: Metadata = {
  title: 'Industrial & Commercial Solar Services in Madhya Pradesh | Autosys Sunergy',
  description: 'Industrial solar EPC, commercial rooftop solar, O&M/AMC and solar distribution for factories, warehouses, hospitals and schools in Madhya Pradesh.',
  alternates: { canonical: 'https://www.autosyssunergy.com/services' },
  openGraph: { title: 'Industrial & Commercial Solar Services in Madhya Pradesh | Autosys Sunergy', description: 'Industrial solar EPC, commercial rooftop solar, O&M/AMC and solar distribution for factories, warehouses, hospitals and schools in Madhya Pradesh.', url: 'https://www.autosyssunergy.com/services', siteName: 'Autosys Sunergy', type: 'website', locale: 'en_IN' },
};
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
