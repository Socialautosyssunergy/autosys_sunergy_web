import type { Metadata } from "next";
// Per-page canonical + OG: without these the root layout's homepage
// canonical/OG url is inherited (list/detail pages override their own).
export const metadata: Metadata = {
  title: 'Industrial & Commercial Solar Projects | Autosys Sunergy',
  description: 'Commercial and industrial solar installations by Autosys Sunergy Pvt. Ltd. in Indore and Madhya Pradesh.',
  alternates: { canonical: 'https://www.autosyssunergy.com/projects' },
  openGraph: { title: 'Industrial & Commercial Solar Projects | Autosys Sunergy', description: 'Commercial and industrial solar installations by Autosys Sunergy Pvt. Ltd. in Indore and Madhya Pradesh.', url: 'https://www.autosyssunergy.com/projects', siteName: 'Autosys Sunergy', type: 'website', locale: 'en_IN', images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Autosys Sunergy — industrial and commercial solar EPC, Indore' }]  },
  twitter: { card: 'summary_large_image', title: 'Industrial & Commercial Solar Projects | Autosys Sunergy', description: 'Commercial and industrial solar installations by Autosys Sunergy Pvt. Ltd. in Indore and Madhya Pradesh.', images: ['/opengraph-image'] },
};
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
