import type { Metadata } from 'next';
import { getServiceById } from '@/data/services';

// Per-service SEO: the detail page itself is a client component, so title,
// description and canonical live here. Without this all 18 service URLs
// shared the generic /services metadata, so Google saw near-duplicate
// titles on the exact pages meant to rank for industrial/commercial
// intent (kept separate from Autosys Indore residential pages).
export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> },
): Promise<Metadata> {
  const { id } = await params;
  const service = getServiceById(id);
  if (!service) return { title: 'Service | Autosys Sunergy' };
  const title = `${service.title} in Indore, Madhya Pradesh | Autosys Sunergy`;
  const description = `${service.shortDesc}. Industrial and commercial solar by Autosys Sunergy Pvt. Ltd., Indore — sized from your bill, load and roof survey. Enquiry: +91 8818880540.`;
  return {
    title,
    description,
    alternates: { canonical: `https://www.autosyssunergy.com/services/${service.id}` },
    openGraph: { title, description, type: 'website' },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
