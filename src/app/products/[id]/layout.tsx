import type { Metadata } from 'next';
import { allProducts, getProductById } from '@/data/products';

// Per-product SEO: the detail page itself is a client component, so title,
// description and canonical live here. Without this every product URL shared
// the generic /products metadata and none were in the sitemap.
// Prerender every catalogue product so its full content is in the static
// HTML (SEO/AEO); Sanity-only slugs still render on demand (dynamicParams
// defaults to true) and refresh client-side after mount.
export function generateStaticParams() {
  return allProducts.map((p) => ({ id: p.id }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> },
): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  // Unknown slug = soft-404 shell (generic title, no catalogue content).
  // Keep it out of the index so junk/renamed URLs never dilute the real
  // dealer/bulk product pages; valid catalogue slugs unaffected.
  if (!product) return { title: 'Product | Autosys Sunergy', robots: { index: false, follow: false } };
  const title = `${product.title} — Dealer & Bulk Supply | Autosys Sunergy`;
  const description = `${product.shortDesc} Dealer/bulk supply in MP — rate on enquiry: 8818880540.`;
  return {
    title,
    description,
    alternates: { canonical: `https://www.autosyssunergy.com/products/${product.id}`, languages: { 'en-IN': `https://www.autosyssunergy.com/products/${product.id}`, 'x-default': `https://www.autosyssunergy.com/products/${product.id}` } },
    openGraph: { title, description, url: `https://www.autosyssunergy.com/products/${product.id}`, siteName: 'Autosys Sunergy', type: 'website', locale: 'en_IN', images: [{ url: product.image && !product.imageIsDemo ? product.image : '/opengraph-image', alt: `${product.title} — Autosys Sunergy, Indore` }] },
    twitter: { card: 'summary_large_image', title, description, images: [product.image && !product.imageIsDemo ? product.image : '/opengraph-image'] },
  };
}

export default async function Layout(
  { children, params }: { children: React.ReactNode; params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) return children;
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.autosyssunergy.com' },
      { '@type': 'ListItem', position: 2, name: 'Solar Panels, Inverters & Distribution', item: 'https://www.autosyssunergy.com/products' },
      { '@type': 'ListItem', position: 3, name: product.title, item: `https://www.autosyssunergy.com/products/${product.id}` },
    ],
  };
  // No offers/price/rating in schema: dealer rates are enquiry-only
  // (+91 8818880540) and no verified review data exists — schema must
  // never claim what the page cannot prove. Demo/sample images are also
  // excluded (same rule as OG image and sitemap): a placeholder must not
  // be presented to search engines as the real product photo.
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `https://www.autosyssunergy.com/products/${product.id}#product`,
    name: product.title,
    description: product.shortDesc,
    brand: { '@type': 'Brand', name: product.brand },
    model: product.model,
    category: product.category,
    ...(product.image && !product.imageIsDemo ? { image: product.image.startsWith('http') ? product.image : `https://www.autosyssunergy.com${product.image}` } : {}),
    url: `https://www.autosyssunergy.com/products/${product.id}`,
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      {children}
    </>
  );
}
