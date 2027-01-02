import type { Metadata } from "next";
// Per-page canonical + OG: without these the root layout's homepage
// canonical/OG url is inherited, which tells Google this page is a
// duplicate of the homepage and suppresses its indexing.
export const metadata: Metadata = {
  title: 'Sitemap — Autosys Sunergy, Industrial Solar EPC Indore',
  description: 'All pages of Autosys Sunergy Pvt. Ltd. — industrial and commercial solar EPC services, projects, products and blog, Indore, Madhya Pradesh. Call +91 8818880540.',
  alternates: { canonical: 'https://www.autosyssunergy.com/sitemap', languages: { 'en-IN': 'https://www.autosyssunergy.com/sitemap', 'x-default': 'https://www.autosyssunergy.com/sitemap' } },
  openGraph: { title: 'Sitemap — Autosys Sunergy, Industrial Solar EPC Indore', description: 'All pages of Autosys Sunergy Pvt. Ltd. — industrial and commercial solar EPC services, projects, products and blog, Indore, Madhya Pradesh.', url: 'https://www.autosyssunergy.com/sitemap', siteName: 'Autosys Sunergy', type: 'website', locale: 'en_IN', images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Autosys Sunergy — industrial and commercial solar EPC, Indore' }]  },
  twitter: { card: 'summary_large_image', title: 'Sitemap — Autosys Sunergy, Industrial Solar EPC Indore', description: 'All pages of Autosys Sunergy Pvt. Ltd. — industrial and commercial solar EPC services, projects, products and blog, Indore, Madhya Pradesh.', images: ['/opengraph-image'] },
};
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
