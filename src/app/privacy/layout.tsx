import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | Autosys Sunergy',
  description: 'How Autosys Sunergy Pvt. Ltd., Indore handles enquiry and website data. Contact: +91 8818880540.',
  alternates: { canonical: 'https://www.autosyssunergy.com/privacy' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
