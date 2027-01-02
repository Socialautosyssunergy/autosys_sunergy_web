import type { Metadata } from "next";
import PageSchema from "@/components/seo/PageSchema";
// Per-page canonical + OG: without these the root layout's homepage
// canonical/OG url is inherited, which tells Google this page is a
// duplicate of the homepage and suppresses its indexing.
export const metadata: Metadata = {
  title: 'Responsibility & Community | Autosys Sunergy',
  description: 'Safe installation practice, local employment and solar awareness by Autosys Sunergy Pvt. Ltd., Indore — industrial/commercial solar EPC. Call 8818880540.',
  alternates: { canonical: 'https://www.autosyssunergy.com/csr', languages: { 'en-IN': 'https://www.autosyssunergy.com/csr', 'x-default': 'https://www.autosyssunergy.com/csr' } },
  openGraph: { title: 'Responsibility & Community | Autosys Sunergy', description: 'Safe installation practice, local employment and solar awareness by Autosys Sunergy Pvt. Ltd., Indore — industrial/commercial solar EPC. Call 8818880540.', url: 'https://www.autosyssunergy.com/csr', siteName: 'Autosys Sunergy', type: 'website', locale: 'en_IN', images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Autosys Sunergy — industrial and commercial solar EPC, Indore' }]  },
  twitter: { card: 'summary_large_image', title: 'Responsibility & Community | Autosys Sunergy', description: 'Safe installation practice, local employment and solar awareness by Autosys Sunergy Pvt. Ltd., Indore — industrial/commercial solar EPC. Call 8818880540.', images: ['/opengraph-image'] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageSchema name='Responsibility & Community | Autosys Sunergy' description='Safe installation practice, local employment and solar awareness by Autosys Sunergy Pvt. Ltd., Indore — industrial/commercial solar EPC. Call 8818880540.' path="/csr" type="WebPage" />
      {children}
    </>
  );
}
