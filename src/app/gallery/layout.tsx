import type { Metadata } from "next";
import PageSchema from "@/components/seo/PageSchema";
// Per-page canonical + OG: without these the root layout's homepage
// canonical/OG url is inherited, which tells Google this page is a
// duplicate of the homepage and suppresses its indexing.
export const metadata: Metadata = {
  title: 'Project Gallery | Autosys Sunergy',
  description: '28 industrial and commercial solar projects by Autosys Sunergy Pvt. Ltd. across Madhya Pradesh — factory, warehouse and institution photos. Call 8818880540.',
  alternates: { canonical: 'https://www.autosyssunergy.com/gallery', languages: { 'en-IN': 'https://www.autosyssunergy.com/gallery', 'x-default': 'https://www.autosyssunergy.com/gallery' } },
  openGraph: { title: 'Project Gallery | Autosys Sunergy', description: '28 industrial and commercial solar projects by Autosys Sunergy Pvt. Ltd. across Madhya Pradesh — factory, warehouse and institution photos. Call 8818880540.', url: 'https://www.autosyssunergy.com/gallery', siteName: 'Autosys Sunergy', type: 'website', locale: 'en_IN', images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Autosys Sunergy — industrial and commercial solar EPC, Indore' }]  },
  twitter: { card: 'summary_large_image', title: 'Project Gallery | Autosys Sunergy', description: '28 industrial and commercial solar projects by Autosys Sunergy Pvt. Ltd. across Madhya Pradesh — factory, warehouse and institution photos. Call 8818880540.', images: ['/opengraph-image'] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageSchema name='Project Gallery | Autosys Sunergy' description='28 industrial and commercial solar projects by Autosys Sunergy Pvt. Ltd. across Madhya Pradesh — factory, warehouse and institution photos. Call 8818880540.' path="/gallery" type="CollectionPage" />
      {children}
    </>
  );
}
