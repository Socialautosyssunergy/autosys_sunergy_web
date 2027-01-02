import type { Metadata } from 'next';
import PageSchema from "@/components/seo/PageSchema";

export const metadata: Metadata = {
  title: 'Terms of Use | Autosys Sunergy',
  description: 'Terms for using the Autosys Sunergy Pvt. Ltd. website and industrial/commercial solar enquiry services, Indore. Contact: +91 8818880540.',
  alternates: { canonical: 'https://www.autosyssunergy.com/terms', languages: { 'en-IN': 'https://www.autosyssunergy.com/terms', 'x-default': 'https://www.autosyssunergy.com/terms' } },
  openGraph: { title: 'Terms of Use | Autosys Sunergy', description: 'Terms for using the Autosys Sunergy Pvt. Ltd. website and industrial/commercial solar enquiry services, Indore. Contact: +91 8818880540.', url: 'https://www.autosyssunergy.com/terms', siteName: 'Autosys Sunergy', type: 'website', locale: 'en_IN', images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Autosys Sunergy — industrial and commercial solar EPC, Indore' }] },
  twitter: { card: 'summary_large_image', title: 'Terms of Use | Autosys Sunergy', description: 'Terms for using the Autosys Sunergy Pvt. Ltd. website and industrial/commercial solar enquiry services, Indore. Contact: +91 8818880540.', images: ['/opengraph-image'] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageSchema name='Terms of Use | Autosys Sunergy' description='Terms for using the Autosys Sunergy Pvt. Ltd. website and industrial/commercial solar enquiry services, Indore. Contact: +91 8818880540.' path="/terms" />
      {children}
    </>
  );
}
