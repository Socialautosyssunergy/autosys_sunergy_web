import type { Product } from './types';

/**
 * Authorised-distributor catalogue rules (static fallback; Sanity wins when
 * published — see src/lib/sanityCatalog.ts):
 * - Only manufacturer-listed models/specs, each with its official source
 *   link in technicalDocs.datasheet. Nothing invented: no prices, stock,
 *   ratings, certifications or warranty years beyond the official source.
 * - Price on request; rate & stock confirmed on enquiry (WhatsApp
 *   8818880540 / enquiry form) against quantity and city.
 * - Images: official manufacturer product photos (Microtek CMS /
 *   Novasys & Avaada official datasheets), hosted on this site with
 *   credit; Sanity upload can replace them. Series-representative
 *   images are labelled as such in imageCredit.
 */
export const DEMO_PRODUCT_IMAGE = '/Solar_product_sample_image.jpg';
export const DEMO_PANEL_IMAGE = '/sample_solar_image.jpg';

type ProductInput = Pick<
  Product,
  | 'id'
  | 'title'
  | 'shortDesc'
  | 'description'
  | 'category'
  | 'subcategory'
  | 'brand'
  | 'model'
  | 'specifications'
  | 'features'
  | 'warranty'
  | 'technicalDocs'
> &
  Partial<
    Pick<
      Product,
      | 'efficiency'
      | 'capacity'
      | 'certifications'
      | 'applications'
      | 'isPopular'
      | 'isFeatured'
      | 'icon'
      | 'image'
      | 'images'
      | 'imageIsDemo'
      | 'imageCredit'
      | 'media'
    >
  >;

export function catalogueProduct(input: ProductInput): Product {
  return {
    price: 'Price on request',
    moq: 'Confirm on enquiry',
    image: DEMO_PRODUCT_IMAGE,
    images: [DEMO_PRODUCT_IMAGE, DEMO_PANEL_IMAGE],
    imageIsDemo: true,
    imageCredit: 'Demo image — official product photo to be uploaded in Sanity',
    sourceCredit: `Product data: ${input.brand} official source (small credit link below)`,
    icon: null,
    inStock: false, // stock is confirmed on enquiry, never published
    leadTime: 'Confirm on enquiry',
    certifications: [],
    applications: ['Solar dealer supply', 'Installer projects', 'EPC company projects'],
    media: { productImages: [DEMO_PRODUCT_IMAGE, DEMO_PANEL_IMAGE] },
    ...input,
  };
}
