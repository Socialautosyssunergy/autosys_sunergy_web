import type { Metadata } from 'next';
import { allServices, getServiceById } from '@/data/services';

// Per-service SEO: the detail page itself is a client component, so title,
// description and canonical live here. Without this all 18 service URLs
// shared the generic /services metadata, so Google saw near-duplicate
// titles on the exact pages meant to rank for industrial/commercial
// intent (kept separate from Autosys Indore residential pages).
// Prerender every catalogue service so its full content is in the static
// HTML (SEO/AEO); Sanity-only slugs still render on demand (dynamicParams
// defaults to true) and refresh client-side after mount.
export function generateStaticParams() {
  return allServices.map((s) => ({ id: s.id }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> },
): Promise<Metadata> {
  const { id } = await params;
  const service = getServiceById(id);
  // Unknown slug = soft-404 shell (generic title, no catalogue content).
  // Keep it out of the index so junk/renamed URLs never dilute the real
  // industrial/commercial service pages; valid catalogue slugs unaffected.
  if (!service) return { title: 'Service | Autosys Sunergy', robots: { index: false, follow: false } };
  const title = `${service.title} in Indore | Autosys Sunergy`;
  // shortDesc is shared across the industrial/commercial/corporate variants
  // of each service, so prefix the segment title — otherwise 18 pages carry
  // only 6 distinct meta descriptions and Google sees duplicates.
  const description = `${service.title} in Indore: ${service.shortDesc} — Autosys Sunergy (industrial/commercial EPC, MP). Call 8818880540.`;
  return {
    title,
    description,
    alternates: { canonical: `https://www.autosyssunergy.com/services/${service.id}`, languages: { 'en-IN': `https://www.autosyssunergy.com/services/${service.id}`, 'x-default': `https://www.autosyssunergy.com/services/${service.id}` } },
    openGraph: { title, description, url: `https://www.autosyssunergy.com/services/${service.id}`, siteName: 'Autosys Sunergy', type: 'website', locale: 'en_IN', images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Autosys Sunergy — industrial and commercial solar EPC, Indore' }] },
    twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image'] },
  };
}

export default async function Layout(
  { children, params }: { children: React.ReactNode; params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const service = getServiceById(id);
  if (!service) return children;
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.autosyssunergy.com' },
      { '@type': 'ListItem', position: 2, name: 'Industrial & Commercial Solar Services', item: 'https://www.autosyssunergy.com/services' },
      { '@type': 'ListItem', position: 3, name: service.title, item: `https://www.autosyssunergy.com/services/${service.id}` },
    ],
  };
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `https://www.autosyssunergy.com/services/${service.id}#service`,
    name: service.title,
    // Same unique-description rule as the meta description above:
    // shortDesc alone is shared across industrial/commercial/corporate
    // variants, so prefix the segment title and add the enquiry phone.
    description: `${service.title} in Indore: ${service.shortDesc} — Autosys Sunergy (industrial/commercial EPC, MP). Call 8818880540.`,
    serviceType: 'Industrial and commercial solar EPC',
    provider: { '@id': 'https://www.autosyssunergy.com/#organization' },
    areaServed: [
      { '@type': 'City', name: 'Indore' },
      { '@type': 'State', name: 'Madhya Pradesh' },
    ],
    url: `https://www.autosyssunergy.com/services/${service.id}`,
    telephone: '+91 8818880540',
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      {children}
    </>
  );
}
