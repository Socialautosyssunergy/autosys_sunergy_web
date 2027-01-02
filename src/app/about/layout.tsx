import type { Metadata } from "next";
import PageSchema from "@/components/seo/PageSchema";
// Per-page canonical + OG: without these the root layout's homepage
// canonical/OG url is inherited, which tells Google this page is a
// duplicate of the homepage and suppresses its indexing.
export const metadata: Metadata = {
  title: 'About Autosys Sunergy Pvt. Ltd. — Industrial Solar EPC, Indore',
  description: 'Autosys Sunergy Pvt. Ltd. is the commercial and industrial solar arm based in Pologround Industrial Area, Indore. Sister company of Autosys Indore. Call 8818880540.',
  alternates: { canonical: 'https://www.autosyssunergy.com/about', languages: { 'en-IN': 'https://www.autosyssunergy.com/about', 'x-default': 'https://www.autosyssunergy.com/about' } },
  openGraph: { title: 'About Autosys Sunergy Pvt. Ltd. — Industrial Solar EPC, Indore', description: 'Autosys Sunergy Pvt. Ltd. is the commercial and industrial solar arm based in Pologround Industrial Area, Indore. Sister company of Autosys Indore. Call 8818880540.', url: 'https://www.autosyssunergy.com/about', siteName: 'Autosys Sunergy', type: 'website', locale: 'en_IN', images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Autosys Sunergy — industrial and commercial solar EPC, Indore' }]  },
  twitter: { card: 'summary_large_image', title: 'About Autosys Sunergy Pvt. Ltd. — Industrial Solar EPC, Indore', description: 'Autosys Sunergy Pvt. Ltd. is the commercial and industrial solar arm based in Pologround Industrial Area, Indore. Sister company of Autosys Indore. Call 8818880540.', images: ['/opengraph-image'] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageSchema name='About Autosys Sunergy Pvt. Ltd. — Industrial Solar EPC, Indore' description='Autosys Sunergy Pvt. Ltd. is the commercial and industrial solar arm based in Pologround Industrial Area, Indore. Sister company of Autosys Indore. Call 8818880540.' path="/about" type="AboutPage" />
      {children}
    </>
  );
}
