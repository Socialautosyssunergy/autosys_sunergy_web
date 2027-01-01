/**
 * DEMO MEDIA — placeholder only, replace with real client media.
 * Source of truth for site media is Sanity (project qwykrhsh, dataset production,
 * schema `siteMedia`); these local files are fallback until real assets are
 * uploaded in Sanity Studio. Every entry must stay marked demo:true and be
 * shown with a DEMO badge in UI. Replace list: see DEMO_MEDIA_REPLACEMENT below.
 */
export interface DemoMedia { id: string; src: string; alt: string; demo: true; replaceWith: string }
export const demoMedia: DemoMedia[] = [
  { id: 'demo-industrial-rooftop', src: '/Solar_services_sample_image.jpg', alt: 'DEMO image — industrial rooftop solar (placeholder)', demo: true, replaceWith: 'Real factory/warehouse rooftop photo from Sanity siteMedia' },
  { id: 'demo-solar-panels', src: '/sample_solar_image.jpg', alt: 'DEMO image — solar panels (placeholder)', demo: true, replaceWith: 'Real installation photo from Sanity siteMedia' },
  { id: 'demo-solar-products', src: '/Solar_product_sample_image.jpg', alt: 'DEMO image — solar products (placeholder)', demo: true, replaceWith: 'Real product/trading photo from Sanity siteMedia' },
];
export const DEMO_MEDIA_REPLACEMENT = demoMedia.map(m => `${m.id}: ${m.replaceWith}`);
