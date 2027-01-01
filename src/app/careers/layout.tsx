import type { Metadata } from "next";
import PageSchema from "@/components/seo/PageSchema";
// Per-page canonical + OG: without these the root layout's homepage
// canonical/OG url is inherited, which tells Google this page is a
// duplicate of the homepage and suppresses its indexing.
export const metadata: Metadata = {
  title: 'Careers | Autosys Sunergy',
  description: 'Open roles at Autosys Sunergy Pvt. Ltd., industrial solar EPC, Indore.',
  alternates: { canonical: 'https://www.autosyssunergy.com/careers' },
  openGraph: { title: 'Careers | Autosys Sunergy', description: 'Open roles at Autosys Sunergy Pvt. Ltd., industrial solar EPC, Indore.', url: 'https://www.autosyssunergy.com/careers', siteName: 'Autosys Sunergy', type: 'website', locale: 'en_IN' },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageSchema name='Careers | Autosys Sunergy' description='Open roles at Autosys Sunergy Pvt. Ltd., industrial solar EPC, Indore.' path="/careers" type="WebPage" />
      {children}
    </>
  );
}
