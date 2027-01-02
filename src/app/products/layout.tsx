import type { Metadata } from "next";
import { allProducts } from "@/data/products";
// Per-page canonical + OG: without these the root layout's homepage
// canonical/OG url is inherited, which tells Google this page is a
// duplicate of the homepage and suppresses its indexing.
export const metadata: Metadata = {
  title: 'Solar Panels, Inverters & Distribution | Autosys Sunergy',
  description: 'Solar panels, inverters and structures for industrial projects and trade partners. Dealer and bulk enquiries: +91 88188 80540.',
  alternates: { canonical: 'https://www.autosyssunergy.com/products', languages: { 'en-IN': 'https://www.autosyssunergy.com/products', 'x-default': 'https://www.autosyssunergy.com/products' } },
  openGraph: { title: 'Solar Panels, Inverters & Distribution | Autosys Sunergy', description: 'Solar panels, inverters and structures for industrial projects and trade partners. Dealer and bulk enquiries: +91 88188 80540.', url: 'https://www.autosyssunergy.com/products', siteName: 'Autosys Sunergy', type: 'website', locale: 'en_IN', images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Autosys Sunergy — industrial and commercial solar EPC, Indore' }]  },
  twitter: { card: 'summary_large_image', title: 'Solar Panels, Inverters & Distribution | Autosys Sunergy', description: 'Solar panels, inverters and structures for industrial projects and trade partners. Dealer and bulk enquiries: +91 88188 80540.', images: ['/opengraph-image'] },
};
const itemList = {
  '@context': 'https://schema.org', '@type': 'ItemList',
  name: 'Solar products and distribution catalogue — Autosys Sunergy',
  itemListElement: allProducts.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.title, url: `https://www.autosyssunergy.com/products/${p.id}` })),
};
const breadcrumb = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.autosyssunergy.com' },
    { '@type': 'ListItem', position: 2, name: 'Products', item: 'https://www.autosyssunergy.com/products' },
  ],
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<>
    {[itemList, breadcrumb].map((s, i) => (
      <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
    ))}
    {children}
  </>);
}
