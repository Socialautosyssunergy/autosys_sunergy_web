import type { Metadata } from "next";
import PageSchema from "@/components/seo/PageSchema";
// Per-page canonical + OG: without these the root layout's homepage
// canonical/OG url is inherited, which tells Google this page is a
// duplicate of the homepage and suppresses its indexing.
export const metadata: Metadata = {
  title: 'Project Gallery | Autosys Sunergy',
  description: 'Industrial and commercial solar project photos by Autosys Sunergy Pvt. Ltd., Madhya Pradesh.',
  alternates: { canonical: 'https://www.autosyssunergy.com/gallery' },
  openGraph: { title: 'Project Gallery | Autosys Sunergy', description: 'Industrial and commercial solar project photos by Autosys Sunergy Pvt. Ltd., Madhya Pradesh.', url: 'https://www.autosyssunergy.com/gallery', siteName: 'Autosys Sunergy', type: 'website', locale: 'en_IN' },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageSchema name='Project Gallery | Autosys Sunergy' description='Industrial and commercial solar project photos by Autosys Sunergy Pvt. Ltd., Madhya Pradesh.' path="/gallery" type="CollectionPage" />
      {children}
    </>
  );
}
