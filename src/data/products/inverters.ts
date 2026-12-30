import { Cpu } from 'lucide-react';
import type { Product } from './types';
import { catalogueProduct } from './shared';

/**
 * Microtek grid-tied solar inverters — Autosys Sunergy is an authorised
 * distributor. Models are exactly those on Microtek's official grid-tied
 * listing (source link on every product); the only published spec carried
 * here is the single-phase GTI range efficiency (up to 98.4% across the
 * 1 / 2.2 / 3.3 / 4 / 5 kW single-phase range). Full specs: official listing.
 * Price on request — rate & stock on enquiry.
 */
const MICROTEK_LISTING =
  'https://www.microtek.in/product/solar-solutions/grid-tied-solar-solutions/listing';

const SINGLE_PHASE_RANGE =
  'Single-phase GTI range 1 / 2.2 / 3.3 / 4 / 5 kW — efficiency up to 98.4% (range spec, Microtek catalogue)';

const MICROTEK_IMAGES: Record<string, { images: string[]; credit: string }> = {
  'microtek-solar-grid-tie-1kw-m11': { images: ['/products/microtek/gti-1kw-m11.jpg', '/products/microtek/gti-1kw-m11-2.jpg'], credit: 'Image: Microtek (official product photo)' },
  'microtek-solar-grid-tie-5kw-m12': { images: ['/products/microtek/gti-5kw-m12.jpg', '/products/microtek/gti-5kw-m12-2.jpg'], credit: 'Image: Microtek (official product photo)' },
  'microtek-mtk-gti-10kw-d32': { images: ['/products/microtek/gti-10kw-d32.jpg', '/products/microtek/gti-10kw-d32-2.jpg'], credit: 'Image: Microtek (official product photo)' },
  'microtek-mtk-gti-15kw-d32': { images: ['/products/microtek/gti-15kw-d32.jpg', '/products/microtek/gti-15kw-d32-2.jpg'], credit: 'Image: Microtek (official product photo)' },
  'microtek-mtk-gti-20kw-d32': { images: ['/products/microtek/gti-20kw-d32.jpg', '/products/microtek/gti-20kw-d32-2.jpg'], credit: 'Image: Microtek (official product photo)' },
  'microtek-mtk-gti-30kw-d32': { images: ['/products/microtek/gti-30kw-d32.jpg', '/products/microtek/gti-30kw-d32-2.jpg'], credit: 'Image: Microtek (official product photo)' },
  'microtek-solar-grid-tie-8-8kw-3ph-m32': { images: ['/products/microtek/gti-10kw-d32.jpg', '/products/microtek/gti-10kw-d32-2.jpg'], credit: 'Image: Microtek GTI series (official, representative)' },
  'microtek-solar-grid-tie-50kw-3ph-m32': { images: ['/products/microtek/gti-50kw-m32.jpg', '/products/microtek/gti-50kw-m32-2.jpg'], credit: 'Image: Microtek (official product photo)' },
  'microtek-gt-100kw': { images: ['/products/microtek/gti-50kw-m32.jpg', '/products/microtek/gti-50kw-m32-2.jpg'], credit: 'Image: Microtek GT series (official, representative)' },
  'microtek-gt-250kw': { images: ['/products/microtek/gti-50kw-m32.jpg', '/products/microtek/gti-50kw-m32-2.jpg'], credit: 'Image: Microtek GT series (official, representative)' },
};

function microtekGti(input: {
  id: string;
  model: string;
  capacity: string;
  phase: string;
  featured?: boolean;
}): Product {
  const img = MICROTEK_IMAGES[input.id];
  const singlePhase = input.phase === 'Single phase';
  return catalogueProduct({
    id: input.id,
    title: `Microtek ${input.model} Grid-Tied Solar Inverter`,
    shortDesc: `${input.capacity} ${input.phase.toLowerCase()} grid-tied inverter — authorised distributor supply, price on request`,
    description:
      `Microtek ${input.model} grid-tied solar inverter (${input.capacity}, ${input.phase.toLowerCase()}), ` +
      'supplied by Autosys Sunergy as authorised distributor for solar dealers, installers and EPC companies. ' +
      'Full specifications are on the official Microtek listing linked below. Price on request — share quantity ' +
      'and city on WhatsApp or the enquiry form and rate and stock are confirmed on your enquiry.',
    category: 'inverters',
    subcategory: 'grid-tied-inverter',
    brand: 'Microtek',
    model: input.model,
    capacity: input.capacity,
    efficiency: singlePhase ? 'Up to 98.4% (range)' : undefined,
    specifications: {
      Brand: 'Microtek',
      Model: input.model,
      Capacity: input.capacity,
      Phase: input.phase,
      Type: 'Grid-tied solar inverter (GTI)',
      ...(singlePhase ? { 'Range Efficiency': SINGLE_PHASE_RANGE } : {}),
      Supply: 'Authorised distributor — bulk / dealer enquiry',
      Pricing: 'Price on request',
      Availability: 'Confirm on enquiry',
      Source: 'Official Microtek grid-tied listing (linked below)',
    },
    features: [
      'Authorised distributor supply',
      ...(singlePhase ? [SINGLE_PHASE_RANGE] : []),
      'Bulk supply for dealers, installers and EPC companies',
      'Rate and stock confirmed on enquiry',
      'Price on request',
    ],
    warranty: 'Confirm on enquiry',
    certifications: [],
    icon: Cpu,
    isFeatured: input.featured ?? false,
    isPopular: input.featured ?? false,
    technicalDocs: { datasheet: MICROTEK_LISTING },
    ...(img
      ? {
          image: img.images[0],
          images: img.images,
          imageIsDemo: false,
          imageCredit: img.credit,
          media: { productImages: img.images },
        }
      : {}),
  });
}

export const invertersProducts: Product[] = [
  microtekGti({ id: 'microtek-solar-grid-tie-1kw-m11', model: 'Solar Grid Tie 1KW-M11', capacity: '1 kW', phase: 'Single phase' }),
  microtekGti({ id: 'microtek-solar-grid-tie-5kw-m12', model: 'Solar Grid Tie 5KW-M12', capacity: '5 kW', phase: 'Single phase', featured: true }),
  microtekGti({ id: 'microtek-mtk-gti-10kw-d32', model: 'MTK GTI 10KW D32', capacity: '10 kW', phase: 'As per official listing', featured: true }),
  microtekGti({ id: 'microtek-mtk-gti-15kw-d32', model: 'MTK GTI 15KW D32', capacity: '15 kW', phase: 'As per official listing' }),
  microtekGti({ id: 'microtek-mtk-gti-20kw-d32', model: 'MTK GTI 20KW D32', capacity: '20 kW', phase: 'As per official listing' }),
  microtekGti({ id: 'microtek-mtk-gti-30kw-d32', model: 'MTK GTI 30KW D32', capacity: '30 kW', phase: 'As per official listing' }),
  microtekGti({ id: 'microtek-solar-grid-tie-8-8kw-3ph-m32', model: 'Solar Grid Tie 8.8KW 3-PH-M32', capacity: '8.8 kW', phase: 'Three phase' }),
  microtekGti({ id: 'microtek-solar-grid-tie-50kw-3ph-m32', model: 'Solar Grid Tie 50KW 3-PH-M32', capacity: '50 kW', phase: 'Three phase', featured: true }),
  microtekGti({ id: 'microtek-gt-100kw', model: 'GT 100KW', capacity: '100 kW', phase: 'As per official listing' }),
  microtekGti({ id: 'microtek-gt-250kw', model: 'GT 250KW', capacity: '250 kW', phase: 'As per official listing' }),
];
