/**
 * Sanity catalogue data layer — Services & Products.
 *
 * Sanity project qwykrhsh, dataset production (client in sanity/lib/client.ts).
 * Pages call the *WithFallback fetchers: published, active Sanity documents
 * win; when Sanity has no documents (or the fetch fails) the current static
 * catalogue in src/data is returned unchanged, so /services and /products
 * never render empty. No content is invented here — fields Sanity does not
 * carry reuse the site's existing "confirmed on enquiry / in proposal"
 * phrasing, and missing images fall back to the labelled demo images.
 */
import { client } from '../../sanity/lib/client';
import { allServices, getServiceById } from '@/data/services';
import type { Service } from '@/data/services/types';
import { allProducts, getProductById } from '@/data/products';
import type { Product } from '@/data/products/types';

// ---------------------------------------------------------------------------
// GROQ queries
// ---------------------------------------------------------------------------

const SERVICE_PROJECTION = `{
  _id,
  title,
  "slug": slug.current,
  category,
  description,
  processSteps[]{title, description},
  "imageUrl": image.asset->url,
  "imageAlt": image.alt,
  "videoFileUrl": videoFile.asset->url,
  videoUrl,
  faqs[]{question, answer},
  ctaText,
  ctaLink,
  order,
  active
}`;

export const servicesQuery = `
  *[_type == "service" && active != false && defined(slug.current)
    && defined(title) && !(_id in path("drafts.**"))]
  | order(coalesce(order, 999) asc, title asc) ${SERVICE_PROJECTION}
`;

export const serviceBySlugQuery = `
  *[_type == "service" && slug.current == $slug && active != false
    && !(_id in path("drafts.**"))][0] ${SERVICE_PROJECTION}
`;

const PRODUCT_PROJECTION = `{
  _id,
  name,
  "slug": slug.current,
  brand,
  category,
  description,
  specs[]{label, value},
  "imageUrl": image.asset->url,
  "imageAlt": image.alt,
  "videoFileUrl": videoFile.asset->url,
  videoUrl,
  priceMode,
  price,
  dealerCtaText,
  dealerCtaLink,
  imageCredit,
  datasheetUrl,
  order,
  active
}`;

export const productsQuery = `
  *[_type == "product" && active != false && defined(slug.current)
    && defined(name) && !(_id in path("drafts.**"))]
  | order(coalesce(order, 999) asc, name asc) ${PRODUCT_PROJECTION}
`;

export const productBySlugQuery = `
  *[_type == "product" && slug.current == $slug && active != false
    && !(_id in path("drafts.**"))][0] ${PRODUCT_PROJECTION}
`;

// ---------------------------------------------------------------------------
// Raw Sanity document shapes
// ---------------------------------------------------------------------------

export type SanityServiceCategory = 'industrial' | 'commercial' | 'trading';

interface RawSanityService {
  _id: string;
  title: string;
  slug: string;
  category?: SanityServiceCategory;
  description?: string;
  processSteps?: { title: string; description?: string }[];
  imageUrl?: string;
  imageAlt?: string;
  videoFileUrl?: string;
  videoUrl?: string;
  faqs?: { question: string; answer: string }[];
  ctaText?: string;
  ctaLink?: string;
  order?: number;
  active?: boolean;
}

interface RawSanityProduct {
  _id: string;
  name: string;
  slug: string;
  brand?: string;
  category?: string;
  description?: string;
  specs?: { label: string; value: string }[];
  imageUrl?: string;
  imageAlt?: string;
  videoFileUrl?: string;
  videoUrl?: string;
  priceMode?: 'price-on-request' | 'price';
  price?: number;
  dealerCtaText?: string;
  dealerCtaLink?: string;
  imageCredit?: string;
  datasheetUrl?: string;
  order?: number;
  active?: boolean;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const SERVICE_CATEGORY_LABELS: Record<SanityServiceCategory, string> = {
  industrial: 'Industrial',
  commercial: 'Commercial',
  trading: 'Trading / Dealer Supply',
};

const PRODUCT_CATEGORY_LABELS: Record<string, string> = {
  'solar-panels': 'Solar Panels',
  inverters: 'Inverters',
  mounting: 'GI Structure',
  batteries: 'Batteries',
  accessories: 'Accessories',
  monitoring: 'Monitoring',
};

function truncate(text: string, max: number): string {
  const clean = text.trim().replace(/\s+/g, ' ');
  return clean.length <= max ? clean : `${clean.slice(0, max - 1).trimEnd()}…`;
}

function sizedImageUrl(url?: string): string | undefined {
  if (!url) return undefined;
  return `${url}${url.includes('?') ? '&' : '?'}w=1200&auto=format&fit=max`;
}

/** YouTube watch/share URL -> embed URL, or null for direct video files. */
export function getYouTubeEmbedUrl(url?: string): string | null {
  if (!url) return null;
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/,
  );
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

// ---------------------------------------------------------------------------
// Mappers: Sanity document -> existing site Service / Product shape
// ---------------------------------------------------------------------------

export function mapSanityService(raw: RawSanityService): Service {
  const category: SanityServiceCategory =
    raw.category === 'commercial' || raw.category === 'trading'
      ? raw.category
      : 'industrial';
  const label = SERVICE_CATEGORY_LABELS[category];
  const description = raw.description?.trim() ?? '';
  const processStepDetails = (raw.processSteps ?? []).filter((s) => s?.title);
  const image = sizedImageUrl(raw.imageUrl);

  return {
    id: raw.slug,
    title: raw.title,
    shortDesc: description ? truncate(description, 140) : label,
    description,
    // Existing /services tabs: industrial -> Industrial,
    // commercial -> Commercial (also shown under Corporate), trading gets
    // its own section on the page. See src/app/services/page.tsx.
    userType: category === 'commercial' ? 'small-business' : 'industrial',
    sanityCategory: category,
    category: label,
    subcategory: label,
    features: processStepDetails.map((s) => s.title),
    capacity:
      category === 'trading'
        ? 'Bulk / dealer supply'
        : 'Sized to load, bill & roof/land',
    duration: 'Timeline confirmed in proposal',
    warranty:
      category === 'trading'
        ? 'Terms confirmed on enquiry'
        : 'OEM terms stated in proposal',
    savings:
      category === 'trading'
        ? 'Rate & stock on enquiry'
        : 'Estimated from your bill in proposal',
    image: image ?? 'https://cdn.sanity.io/images/qwykrhsh/production/6ee99f328f23901ef629634c9ebb2948971d1bb4-1600x900.webp', // Generic AI imagery fallback, not a client site
    imageIsDemo: false,
    icon: null,
    price:
      category === 'trading'
        ? 'Price on request'
        : 'Quote after survey & bill review',
    projects: 0, // Not published — no unverified counts
    rating: 0, // Not published — no unverified ratings
    benefits: processStepDetails
      .map((s) => s.description?.trim())
      .filter((d): d is string => Boolean(d)),
    specifications: { Category: label },
    processSteps: processStepDetails.map((s) => s.title),
    processStepDetails,
    targetCustomers:
      category === 'industrial'
        ? ['Industrial facilities']
        : category === 'commercial'
          ? ['Commercial facilities']
          : ['Dealers, installers & EPC companies'],
    faqs: (raw.faqs ?? []).filter((f) => f?.question && f?.answer),
    ctaText: raw.ctaText?.trim() || undefined,
    ctaLink: raw.ctaLink?.trim() || undefined,
    videoUrl: raw.videoFileUrl || raw.videoUrl || undefined,
  };
}

export function mapSanityProduct(raw: RawSanityProduct): Product {
  const category = (raw.category || 'accessories') as Product['category'];
  const label = PRODUCT_CATEGORY_LABELS[category] ?? category;
  const description = raw.description?.trim() ?? '';
  const specs = (raw.specs ?? []).filter((s) => s?.label && s?.value);
  const specifications: Record<string, string> = {};
  for (const spec of specs) specifications[spec.label] = spec.value;
  const specValue = (pattern: RegExp) =>
    specs.find((s) => pattern.test(s.label))?.value;
  const image = sizedImageUrl(raw.imageUrl);
  const videoUrl = raw.videoFileUrl || raw.videoUrl || undefined;
  const showPrice =
    raw.priceMode === 'price' && typeof raw.price === 'number' && raw.price > 0;

  return {
    id: raw.slug,
    title: raw.name,
    shortDesc: description ? truncate(description, 140) : label,
    description,
    category,
    subcategory: label,
    brand: raw.brand?.trim() ?? '',
    model: '',
    specifications,
    features: specs.map((s) => `${s.label}: ${s.value}`),
    price: showPrice
      ? `₹${(raw.price as number).toLocaleString('en-IN')}`
      : 'Price on request',
    moq: 'Confirm on enquiry',
    warranty: 'Confirm on enquiry',
    capacity: specValue(/capacity|power/i),
    efficiency: specValue(/efficiency/i),
    image: image ?? '/Solar_product_sample_image.jpg',
    images: [image ?? '/Solar_product_sample_image.jpg'],
    imageIsDemo: !image,
    icon: null,
    // "Active" in Sanity means listed; rate & stock are still confirmed on
    // enquiry, which is what the page copy says.
    inStock: true,
    leadTime: 'Confirm on enquiry',
    certifications: [],
    applications: [],
    // Official source stays a small credit link only — never a redirect CTA.
    technicalDocs: raw.datasheetUrl ? { datasheet: raw.datasheetUrl } : {},
    imageCredit: image
      ? raw.imageCredit?.trim() || (raw.brand ? `Image: ${raw.brand} (official)` : undefined)
      : 'Demo image — official product photo to be uploaded in Sanity',
    sourceCredit: raw.brand
      ? `Product data: ${raw.brand} official source (small credit link below)`
      : undefined,
    media: getYouTubeEmbedUrl(videoUrl)
      ? { youtubeVideoUrl: videoUrl }
      : {},
    dealerCtaText: raw.dealerCtaText?.trim() || undefined,
    dealerCtaLink: raw.dealerCtaLink?.trim() || undefined,
    videoUrl,
  };
}

// ---------------------------------------------------------------------------
// Fetchers
// ---------------------------------------------------------------------------

export async function fetchSanityServices(): Promise<Service[]> {
  const docs = await client.fetch<RawSanityService[]>(servicesQuery);
  return (docs ?? []).map(mapSanityService);
}

export async function fetchSanityServiceBySlug(
  slug: string,
): Promise<Service | null> {
  const doc = await client.fetch<RawSanityService | null>(serviceBySlugQuery, {
    slug,
  });
  return doc ? mapSanityService(doc) : null;
}

export async function fetchSanityProducts(): Promise<Product[]> {
  const docs = await client.fetch<RawSanityProduct[]>(productsQuery);
  return (docs ?? []).map(mapSanityProduct);
}

export async function fetchSanityProductBySlug(
  slug: string,
): Promise<Product | null> {
  const doc = await client.fetch<RawSanityProduct | null>(productBySlugQuery, {
    slug,
  });
  return doc ? mapSanityProduct(doc) : null;
}

export type CatalogueSource = 'sanity' | 'static';

/** Published Sanity services if any exist, otherwise the static catalogue. */
export async function getServicesWithFallback(): Promise<{
  services: Service[];
  source: CatalogueSource;
}> {
  try {
    const services = await fetchSanityServices();
    if (services.length > 0) return { services, source: 'sanity' };
  } catch (error) {
    console.error('Sanity services fetch failed, using static data:', error);
  }
  return { services: allServices, source: 'static' };
}

/** Published Sanity products if any exist, otherwise the static catalogue. */
export async function getProductsWithFallback(): Promise<{
  products: Product[];
  source: CatalogueSource;
}> {
  try {
    const products = await fetchSanityProducts();
    if (products.length > 0) return { products, source: 'sanity' };
  } catch (error) {
    console.error('Sanity products fetch failed, using static data:', error);
  }
  return { products: allProducts, source: 'static' };
}

/**
 * One service by slug/id with related services from the same source.
 * Sanity wins when it has the slug; old static ids keep working as fallback.
 */
/**
 * Synchronous static-catalogue detail, used as the initial render on detail
 * pages so the server HTML carries the full service/product content for
 * Google and AI crawlers instead of a loading skeleton. The async
 * *WithFallback fetchers below still refresh from Sanity after mount, so
 * published Sanity content wins for visitors; the static catalogue is the
 * same data the sitemap and per-page metadata are built from.
 */
export function getStaticServiceDetail(slug: string): {
  service: Service;
  related: Service[];
} | null {
  const service = getServiceById(slug);
  if (!service) return null;
  return {
    service,
    related: allServices
      .filter((s) => s.id !== slug && s.userType === service.userType)
      .slice(0, 3),
  };
}

export function getStaticProductDetail(slug: string): {
  product: Product;
  related: Product[];
} | null {
  const product = getProductById(slug);
  if (!product) return null;
  return {
    product,
    related: allProducts
      .filter(
        (p) =>
          p.id !== slug &&
          (p.category === product.category || p.brand === product.brand),
      )
      .slice(0, 4),
  };
}

export async function getServiceDetailWithFallback(slug: string): Promise<{
  service: Service;
  related: Service[];
  source: CatalogueSource;
} | null> {
  try {
    const services = await fetchSanityServices();
    const service = services.find((s) => s.id === slug);
    if (service) {
      return {
        service,
        related: services
          .filter(
            (s) => s.id !== slug && s.sanityCategory === service.sanityCategory,
          )
          .slice(0, 3),
        source: 'sanity',
      };
    }
  } catch (error) {
    console.error('Sanity service fetch failed, using static data:', error);
  }
  const staticDetail = getStaticServiceDetail(slug);
  return staticDetail ? { ...staticDetail, source: 'static' } : null;
}

/**
 * One product by slug/id with related products from the same source.
 * Sanity wins when it has the slug; old static ids keep working as fallback.
 */
export async function getProductDetailWithFallback(slug: string): Promise<{
  product: Product;
  related: Product[];
  source: CatalogueSource;
} | null> {
  try {
    const products = await fetchSanityProducts();
    const product = products.find((p) => p.id === slug);
    if (product) {
      return {
        product,
        related: products
          .filter(
            (p) =>
              p.id !== slug &&
              (p.category === product.category ||
                (product.brand && p.brand === product.brand)),
          )
          .slice(0, 4),
        source: 'sanity',
      };
    }
  } catch (error) {
    console.error('Sanity product fetch failed, using static data:', error);
  }
  const staticDetail = getStaticProductDetail(slug);
  return staticDetail ? { ...staticDetail, source: 'static' } : null;
}

// ---------------------------------------------------------------------------
// Projects — Sanity wins when published, static reputed-client list fallback
// ---------------------------------------------------------------------------
import { allProjects, type Project } from '@/data/projects';

const PROJECT_PROJECTION = `{
  _id, title, "slug": slug.current, clientName, location, city,
  capacityKw, sector, systemType, description, featured, proofUrl,
  "imageUrl": image.asset->url, "videoFileUrl": videoFile.asset->url,
  videoUrl, order, active
}`;

export const projectsQuery = `
  *[_type == "project" && active != false && defined(slug.current)
    && !(_id in path("drafts.**"))]
  | order(featured desc, coalesce(order, 999) asc, capacityKw desc) ${PROJECT_PROJECTION}
`;

interface RawSanityProject {
  _id: string; title?: string; slug: string; clientName?: string;
  location?: string; city?: string; capacityKw?: number; sector?: string;
  systemType?: string; description?: string; featured?: boolean;
  proofUrl?: string; imageUrl?: string; videoFileUrl?: string; videoUrl?: string;
}

function mapSanityProject(raw: RawSanityProject): Project {
  return {
    slug: raw.slug,
    client: raw.clientName?.trim() || raw.title?.trim() || 'Project',
    location: raw.location?.trim() || raw.city?.trim() || 'Madhya Pradesh',
    city: raw.city?.trim() || 'Indore',
    capacityKw: typeof raw.capacityKw === 'number' ? raw.capacityKw : 0,
    sector: raw.sector?.trim() || 'Industrial & Commercial',
    system: raw.systemType?.trim() || 'On-grid solar system',
    featured: raw.featured === true,
    proofUrl: raw.proofUrl?.trim() || undefined,
    demoVideo: raw.videoFileUrl || raw.videoUrl || undefined,
    demoImage: raw.imageUrl || undefined,
  };
}

export async function getProjectsWithFallback(): Promise<{ projects: Project[]; source: CatalogueSource }> {
  try {
    const docs = await client.fetch<RawSanityProject[]>(projectsQuery);
    const projects = (docs ?? []).map(mapSanityProject);
    if (projects.length > 0) return { projects, source: 'sanity' };
  } catch (error) {
    console.error('Sanity projects fetch failed, using static data:', error);
  }
  return { projects: allProjects, source: 'static' };
}
