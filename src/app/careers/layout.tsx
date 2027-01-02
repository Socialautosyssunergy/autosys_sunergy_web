import type { Metadata } from "next";
import PageSchema from "@/components/seo/PageSchema";
// Per-page canonical + OG: without these the root layout's homepage
// canonical/OG url is inherited, which tells Google this page is a
// duplicate of the homepage and suppresses its indexing.
export const metadata: Metadata = {
  title: 'Careers in Industrial Solar, Indore | Autosys Sunergy',
  description: 'Work with Autosys Sunergy Pvt. Ltd., industrial solar EPC in Indore — engineering, sales, operations and service. Share your resume on WhatsApp 8818880540.',
  alternates: { canonical: 'https://www.autosyssunergy.com/careers', languages: { 'en-IN': 'https://www.autosyssunergy.com/careers', 'x-default': 'https://www.autosyssunergy.com/careers' } },
  openGraph: { title: 'Careers in Industrial Solar, Indore | Autosys Sunergy', description: 'Work with Autosys Sunergy Pvt. Ltd., industrial solar EPC in Indore — engineering, sales, operations and service. Share your resume on WhatsApp 8818880540.', url: 'https://www.autosyssunergy.com/careers', siteName: 'Autosys Sunergy', type: 'website', locale: 'en_IN', images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Autosys Sunergy — industrial and commercial solar EPC, Indore' }]  },
  twitter: { card: 'summary_large_image', title: 'Careers in Industrial Solar, Indore | Autosys Sunergy', description: 'Work with Autosys Sunergy Pvt. Ltd., industrial solar EPC in Indore — engineering, sales, operations and service. Share your resume on WhatsApp 8818880540.', images: ['/opengraph-image'] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageSchema name='Careers in Industrial Solar, Indore | Autosys Sunergy' description='Work with Autosys Sunergy Pvt. Ltd., industrial solar EPC in Indore — engineering, sales, operations and service. Share your resume on WhatsApp 8818880540.' path="/careers" type="WebPage" />
      {children}
    </>
  );
}
