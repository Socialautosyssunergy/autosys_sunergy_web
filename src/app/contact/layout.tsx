import type { Metadata } from "next";
import PageSchema from "@/components/seo/PageSchema";
// Per-page canonical + OG: without these the root layout's homepage
// canonical/OG url is inherited, which tells Google this page is a
// duplicate of the homepage and suppresses its indexing.
export const metadata: Metadata = {
  title: 'Contact Autosys Sunergy — Industrial Solar Enquiry',
  description: 'Share your facility type, monthly electricity bill and roof area for an industrial or commercial solar proposal. Call/WhatsApp +91 88188 80540, Indore.',
  alternates: { canonical: 'https://www.autosyssunergy.com/contact', languages: { 'en-IN': 'https://www.autosyssunergy.com/contact', 'x-default': 'https://www.autosyssunergy.com/contact' } },
  openGraph: { title: 'Contact Autosys Sunergy — Industrial Solar Enquiry', description: 'Share your facility type, monthly electricity bill and roof area for an industrial or commercial solar proposal. Call/WhatsApp +91 88188 80540, Indore.', url: 'https://www.autosyssunergy.com/contact', siteName: 'Autosys Sunergy', type: 'website', locale: 'en_IN', images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Autosys Sunergy — industrial and commercial solar EPC, Indore' }]  },
  twitter: { card: 'summary_large_image', title: 'Contact Autosys Sunergy — Industrial Solar Enquiry', description: 'Share your facility type, monthly electricity bill and roof area for an industrial or commercial solar proposal. Call/WhatsApp +91 88188 80540, Indore.', images: ['/opengraph-image'] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageSchema name='Contact Autosys Sunergy — Industrial Solar Enquiry' description='Share your facility type, monthly electricity bill and roof area for an industrial or commercial solar proposal. Call/WhatsApp +91 88188 80540, Indore.' path="/contact" type="ContactPage" />
      {children}
    </>
  );
}
