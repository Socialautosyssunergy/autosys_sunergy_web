import type { Metadata } from 'next';
import PageSchema from "@/components/seo/PageSchema";

export const metadata: Metadata = {
  title: 'Privacy Policy | Autosys Sunergy',
  description: 'How Autosys Sunergy Pvt. Ltd., Indore (industrial/commercial solar EPC) handles enquiry and website data. Contact: +91 8818880540.',
  alternates: { canonical: 'https://www.autosyssunergy.com/privacy', languages: { 'en-IN': 'https://www.autosyssunergy.com/privacy', 'x-default': 'https://www.autosyssunergy.com/privacy' } },
  openGraph: { title: 'Privacy Policy | Autosys Sunergy', description: 'How Autosys Sunergy Pvt. Ltd., Indore (industrial/commercial solar EPC) handles enquiry and website data. Contact: +91 8818880540.', url: 'https://www.autosyssunergy.com/privacy', siteName: 'Autosys Sunergy', type: 'website', locale: 'en_IN', images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Autosys Sunergy — industrial and commercial solar EPC, Indore' }] },
  twitter: { card: 'summary_large_image', title: 'Privacy Policy | Autosys Sunergy', description: 'How Autosys Sunergy Pvt. Ltd., Indore (industrial/commercial solar EPC) handles enquiry and website data. Contact: +91 8818880540.', images: ['/opengraph-image'] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageSchema name='Privacy Policy | Autosys Sunergy' description='How Autosys Sunergy Pvt. Ltd., Indore (industrial/commercial solar EPC) handles enquiry and website data. Contact: +91 8818880540.' path="/privacy" />
      {children}
    </>
  );
}
