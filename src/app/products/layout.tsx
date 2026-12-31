import type { Metadata } from "next";
// Per-page canonical + OG: without these the root layout's homepage
// canonical/OG url is inherited, which tells Google this page is a
// duplicate of the homepage and suppresses its indexing.
export const metadata: Metadata = {
  title: 'Solar Panels, Inverters & Distribution | Autosys Sunergy',
  description: 'Solar panels, inverters and structures for industrial projects and trade partners. Dealer and bulk enquiries: +91 88188 80540.',
  alternates: { canonical: 'https://www.autosyssunergy.com/products' },
  openGraph: { title: 'Solar Panels, Inverters & Distribution | Autosys Sunergy', description: 'Solar panels, inverters and structures for industrial projects and trade partners. Dealer and bulk enquiries: +91 88188 80540.', url: 'https://www.autosyssunergy.com/products', siteName: 'Autosys Sunergy', type: 'website', locale: 'en_IN' },
};
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
