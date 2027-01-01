import type { Metadata } from "next";
import PageSchema from "@/components/seo/PageSchema";
// Per-page canonical + OG: without these the root layout's homepage
// canonical/OG url is inherited, which tells Google this page is a
// duplicate of the homepage and suppresses its indexing.
export const metadata: Metadata = {
  title: 'Certifications & Empanelments | Autosys Sunergy',
  description: 'Certifications and empanelments of Autosys Sunergy Pvt. Ltd., industrial solar EPC company, Indore.',
  alternates: { canonical: 'https://www.autosyssunergy.com/certifications' },
  openGraph: { title: 'Certifications & Empanelments | Autosys Sunergy', description: 'Certifications and empanelments of Autosys Sunergy Pvt. Ltd., industrial solar EPC company, Indore.', url: 'https://www.autosyssunergy.com/certifications', siteName: 'Autosys Sunergy', type: 'website', locale: 'en_IN' },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageSchema name='Certifications & Empanelments | Autosys Sunergy' description='Certifications and empanelments of Autosys Sunergy Pvt. Ltd., industrial solar EPC company, Indore.' path="/certifications" type="WebPage" />
      {children}
    </>
  );
}
