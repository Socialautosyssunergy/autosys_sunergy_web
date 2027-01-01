import type { Metadata } from 'next';
import PageSchema from "@/components/seo/PageSchema";

export const metadata: Metadata = {
  title: 'Terms of Use | Autosys Sunergy',
  description: 'Terms for using the Autosys Sunergy Pvt. Ltd. website and industrial/commercial solar enquiry services, Indore. Contact: +91 8818880540.',
  alternates: { canonical: 'https://www.autosyssunergy.com/terms' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageSchema name='Terms of Use | Autosys Sunergy' description='Terms for using the Autosys Sunergy Pvt. Ltd. website and industrial/commercial solar enquiry services, Indore. Contact: +91 8818880540.' path="/terms" />
      {children}
    </>
  );
}
