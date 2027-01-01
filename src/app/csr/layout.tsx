import type { Metadata } from "next";
import PageSchema from "@/components/seo/PageSchema";
// Per-page canonical + OG: without these the root layout's homepage
// canonical/OG url is inherited, which tells Google this page is a
// duplicate of the homepage and suppresses its indexing.
export const metadata: Metadata = {
  title: 'Responsibility & Community | Autosys Sunergy',
  description: 'Safe installation practice, local employment and solar awareness by Autosys Sunergy Pvt. Ltd., Indore.',
  alternates: { canonical: 'https://www.autosyssunergy.com/csr' },
  openGraph: { title: 'Responsibility & Community | Autosys Sunergy', description: 'Safe installation practice, local employment and solar awareness by Autosys Sunergy Pvt. Ltd., Indore.', url: 'https://www.autosyssunergy.com/csr', siteName: 'Autosys Sunergy', type: 'website', locale: 'en_IN' },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageSchema name='Responsibility & Community | Autosys Sunergy' description='Safe installation practice, local employment and solar awareness by Autosys Sunergy Pvt. Ltd., Indore.' path="/csr" type="WebPage" />
      {children}
    </>
  );
}
