import { Zap } from 'lucide-react';
import type { Product } from './types';
import { catalogueProduct } from './shared';

/**
 * Solar panels — Novasys and Avaada, supplied by Autosys Sunergy as
 * authorised distributor. Only manufacturer-published models/specs, each
 * with its official source as a small credit link (technicalDocs.datasheet);
 * catalogue and detail stay on this site and every enquiry comes to
 * Autosys. Price on request — rate & stock on enquiry.
 */

const NOVASYS_DATASHEET =
  'https://novasysgreen.com/wp-content/uploads/2026/09/Alpha-Plus-144-Cell-New.pdf';
const NOVASYS_WARRANTY =
  'https://novasysgreen.com/wp-content/uploads/2025/10/Warranty-Policy.pdf';
const AVAADA_PORTFOLIO = 'https://avaadaelectro.com/solar-module-portfolio/';
const AVAADA_G12_DATASHEET =
  'https://avaadaelectro.com/wp-content/uploads/2025/07/AVN66G12_G2TB.pdf';

const novasysAlphaPlus: Product = catalogueProduct({
  id: 'novasys-alpha-plus-144-cell-520-550wp',
  title: 'Novasys Alpha Plus 144-Cell MonoPERC Half-Cut 520–550 Wp',
  shortDesc:
    'Alpha Plus 144-cell MBB M10 MonoPERC half-cut module, 520–550 Wp — authorised distributor supply, price on request',
  description:
    'Novasys Alpha Plus 144-cell MBB M10 MonoPERC half-cut solar module in the 520–550 Wp range ' +
    '(models NOVA520-550MP144), supplied by Autosys Sunergy as authorised distributor for solar dealers, ' +
    'installers and EPC companies. Module efficiency 20.13–21.29% across the range as per the official ' +
    'Novasys datasheet credited below. Price on request — share quantity and city on WhatsApp or the ' +
    'enquiry form and rate and stock are confirmed on your enquiry.',
  category: 'solar-panels',
  subcategory: 'monoperc-half-cut',
  brand: 'Novasys',
  model: 'NOVA520-550MP144',
  capacity: '520–550 Wp',
  efficiency: '20.13–21.29%',
  specifications: {
    Brand: 'Novasys',
    Series: 'Alpha Plus',
    Model: 'NOVA520-550MP144',
    'Power Range': '520–550 Wp',
    'Cell Type': '144-cell MBB M10 MonoPERC half-cut',
    Efficiency: '20.13–21.29%',
    Warranty: 'Per official Novasys warranty policy (credited below) — confirm on enquiry',
    Supply: 'Authorised distributor — bulk / dealer enquiry',
    Pricing: 'Price on request',
    Availability: 'Confirm on enquiry',
    Source: 'Official Novasys Alpha Plus datasheet (credited below)',
  },
  features: [
    'Authorised distributor supply',
    '144-cell MBB M10 MonoPERC half-cut',
    '520–550 Wp range, 20.13–21.29% module efficiency',
    'Bulk supply for dealers, installers and EPC companies',
    'Rate and stock confirmed on enquiry',
    'Price on request',
  ],
  warranty: 'Per official warranty policy — confirm on enquiry',
  icon: Zap,
  isFeatured: true,
  isPopular: true,
  image: '/products/novasys/alpha-plus-144-cell.jpg',
  images: ['/products/novasys/alpha-plus-144-cell.jpg'],
  imageIsDemo: false,
  imageCredit: 'Image: Novasys (official datasheet)',
  media: { productImages: ['/products/novasys/alpha-plus-144-cell.jpg'] },
  technicalDocs: {
    datasheet: NOVASYS_DATASHEET,
    additionalDocs: [
      { title: 'Novasys official warranty policy', url: NOVASYS_WARRANTY, type: 'pdf' },
    ],
  },
});

const AVAADA_IMAGES: Record<string, { image: string; credit: string }> = {
  'avaada-enlume-g12-720wp': { image: '/products/avaada/enlume-g12.jpg', credit: 'Image: Avaada (official datasheet)' },
  'avaada-enlume-g12r-630wp': { image: '/products/avaada/enlume-g12.jpg', credit: 'Image: Avaada Enlume series (official datasheet, representative)' },
  'avaada-integlow-m10l-610wp': { image: '/products/avaada/integlow-m10l.jpg', credit: 'Image: Avaada (official datasheet)' },
};

function avaadaModule(input: {
  id: string;
  model: string;
  capacity: string;
  cellFormat: string;
  datasheet: string;
  featured?: boolean;
}): Product {
  return catalogueProduct({
    id: input.id,
    title: `Avaada ${input.model} ${input.capacity} N-Type TOPCon Bifacial Module`,
    shortDesc: `${input.model} ${input.capacity} N-Type TOPCon bifacial, ALMM listed — authorised distributor supply, price on request`,
    description:
      `Avaada ${input.model} ${input.capacity} N-Type TOPCon bifacial solar module (${input.cellFormat}), ` +
      'ALMM listed with a 30-year performance warranty as per Avaada, supplied by Autosys Sunergy as ' +
      'authorised distributor for solar dealers, installers and EPC companies. Price on request — share ' +
      'quantity and city on WhatsApp or the enquiry form and rate and stock are confirmed on your enquiry.',
    category: 'solar-panels',
    subcategory: 'n-type-topcon-bifacial',
    brand: 'Avaada',
    model: input.model,
    capacity: input.capacity,
    specifications: {
      Brand: 'Avaada',
      Model: input.model,
      'Power Output': input.capacity,
      'Cell Format': input.cellFormat,
      Technology: 'N-Type TOPCon bifacial',
      Listing: 'ALMM listed',
      Warranty: '30-year performance warranty (Avaada)',
      Supply: 'Authorised distributor — bulk / dealer enquiry',
      Pricing: 'Price on request',
      Availability: 'Confirm on enquiry',
      Source: 'Official Avaada module portfolio (credited below)',
    },
    features: [
      'Authorised distributor supply',
      'N-Type TOPCon bifacial technology',
      'ALMM listed',
      '30-year performance warranty (Avaada)',
      'Bulk supply for dealers, installers and EPC companies',
      'Rate and stock confirmed on enquiry',
      'Price on request',
    ],
    warranty: '30-year performance warranty',
    certifications: ['ALMM listed'],
    icon: Zap,
    isFeatured: input.featured ?? false,
    isPopular: input.featured ?? false,
    image: AVAADA_IMAGES[input.id].image,
    images: [AVAADA_IMAGES[input.id].image],
    imageIsDemo: false,
    imageCredit: AVAADA_IMAGES[input.id].credit,
    media: { productImages: [AVAADA_IMAGES[input.id].image] },
    technicalDocs: {
      datasheet: input.datasheet,
      additionalDocs:
        input.datasheet === AVAADA_PORTFOLIO
          ? undefined
          : [{ title: 'Avaada official module portfolio', url: AVAADA_PORTFOLIO, type: 'other' }],
    },
  });
}

export const solarPanelsProducts: Product[] = [
  novasysAlphaPlus,
  avaadaModule({
    id: 'avaada-enlume-g12-720wp',
    model: 'Enlume G12',
    capacity: '720 Wp',
    cellFormat: 'G12',
    datasheet: AVAADA_G12_DATASHEET,
    featured: true,
  }),
  avaadaModule({
    id: 'avaada-enlume-g12r-630wp',
    model: 'Enlume G12R',
    capacity: '630 Wp',
    cellFormat: 'G12R',
    datasheet: AVAADA_PORTFOLIO,
    featured: true,
  }),
  avaadaModule({
    id: 'avaada-integlow-m10l-610wp',
    model: 'Integlow M10L',
    capacity: '610 Wp',
    cellFormat: 'M10L',
    datasheet: AVAADA_PORTFOLIO,
  }),
];
