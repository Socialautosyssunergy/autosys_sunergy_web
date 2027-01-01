import type { Metadata } from 'next';
import PageSchema from "@/components/seo/PageSchema";

export const metadata: Metadata = {
  title: 'Privacy Policy | Autosys Sunergy',
  description: 'How Autosys Sunergy Pvt. Ltd., Indore handles enquiry and website data. Contact: +91 8818880540.',
  alternates: { canonical: 'https://www.autosyssunergy.com/privacy' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageSchema name='Privacy Policy | Autosys Sunergy' description='How Autosys Sunergy Pvt. Ltd., Indore handles enquiry and website data. Contact: +91 8818880540.' path="/privacy" />
      {children}
    </>
  );
}
