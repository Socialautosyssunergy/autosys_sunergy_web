import { Wrench } from 'lucide-react';
import { Product } from './types';

// GI structure is a trading / bulk-supply line. No model, price, MOQ, stock or
// lead-time is published here — rate, specification and availability are
// confirmed against each dealer / installer enquiry.
export const giStructureProducts: Product[] = [
  {
    id: 'gi-structure',
    title: 'GI Solar Mounting Structure',
    shortDesc: 'GI structure supply for solar dealers, installers and EPC companies — price on request',
    description:
      'Galvanised iron (GI) mounting structure supplied on a trading / bulk basis for solar dealers, installers and EPC companies in Madhya Pradesh. Share your panel count, layout and city on enquiry so the structure requirement, current rate and stock position can be confirmed before dispatch. Price on request.',
    category: 'mounting',
    subcategory: 'gi-structure',
    brand: 'GI Structure',
    model: '',
    specifications: {
      'Material': 'GI (galvanised iron)',
      'Supply Type': 'Bulk / dealer enquiry',
      'Pricing': 'Price on request',
      'Availability': 'Confirm on enquiry',
      'Requirement Details': 'Share panel count, layout and city on enquiry'
    },
    features: [
      'Bulk supply for dealers and installers',
      'Requirement confirmed against your layout',
      'Rate and stock confirmed on enquiry',
      'Price on request'
    ],
    price: 'Price on request',
    moq: 'Confirm on enquiry',
    warranty: 'Confirm on enquiry',
    image: '/Solar_product_sample_image.jpg',
    images: [
      '/Solar_product_sample_image.jpg',
      '/sample_solar_image.jpg'
    ],
    icon: Wrench,
    isPopular: false,
    isFeatured: true,
    inStock: false,
    leadTime: 'Confirm on enquiry',
    certifications: [],
    applications: ['Solar dealer supply', 'Installer projects', 'EPC company projects'],
    compatibleWith: [],
    technicalDocs: {},
    imageIsDemo: true,
    imageCredit: 'Demo image — real structure photo to be uploaded in Sanity',
    media: {
      productImages: ['/Solar_product_sample_image.jpg', '/sample_solar_image.jpg']
    }
  }
];
