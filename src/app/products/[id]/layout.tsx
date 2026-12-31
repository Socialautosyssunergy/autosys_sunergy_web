import type { Metadata } from 'next';
import { getProductById } from '@/data/products';

// Per-product SEO: the detail page itself is a client component, so title,
// description and canonical live here. Without this every product URL shared
// the generic /products metadata and none were in the sitemap.
export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> },
): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) return { title: 'Product | Autosys Sunergy' };
  const title = `${product.title} — Dealer & Bulk Supply | Autosys Sunergy`;
  const description = `${product.shortDesc} Authorised distributor supply for dealers, installers and EPC companies in Madhya Pradesh. Rate and stock on enquiry: +91 8818880540.`;
  return {
    title,
    description,
    alternates: { canonical: `https://www.autosyssunergy.com/products/${product.id}` },
    openGraph: { title, description, type: 'website' },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
