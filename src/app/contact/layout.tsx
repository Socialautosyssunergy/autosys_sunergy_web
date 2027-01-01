import type { Metadata } from "next";
import PageSchema from "@/components/seo/PageSchema";
// Per-page canonical + OG: without these the root layout's homepage
// canonical/OG url is inherited, which tells Google this page is a
// duplicate of the homepage and suppresses its indexing.
export const metadata: Metadata = {
  title: 'Contact Autosys Sunergy — Industrial Solar Enquiry',
  description: 'Share your facility type, monthly electricity bill and roof area for an industrial or commercial solar proposal. Call/WhatsApp +91 88188 80540, Indore.',
  alternates: { canonical: 'https://www.autosyssunergy.com/contact' },
  openGraph: { title: 'Contact Autosys Sunergy — Industrial Solar Enquiry', description: 'Share your facility type, monthly electricity bill and roof area for an industrial or commercial solar proposal. Call/WhatsApp +91 88188 80540, Indore.', url: 'https://www.autosyssunergy.com/contact', siteName: 'Autosys Sunergy', type: 'website', locale: 'en_IN' },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageSchema name='Contact Autosys Sunergy — Industrial Solar Enquiry' description='Share your facility type, monthly electricity bill and roof area for an industrial or commercial solar proposal. Call/WhatsApp +91 88188 80540, Indore.' path="/contact" type="ContactPage" />
      {children}
    </>
  );
}
