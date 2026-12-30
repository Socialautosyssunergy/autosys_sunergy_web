/**
 * Autosys Sunergy — reputed client projects (client-provided list, 2026-12-30).
 * Only name, location and on-grid capacity from that list. proofUrl is the
 * client's own official website, verified by web search 2026-12-30; absent
 * where no official site could be verified. Featured projects show demo
 * media (labelled) until real project photos/videos are uploaded in Sanity.
 */
export interface Project {
  slug: string;
  client: string;
  location: string;
  city: string;
  capacityKw: number;
  sector: string;
  system: string;
  featured?: boolean;
  proofUrl?: string;
  demoVideo?: string;
  demoImage?: string;
  facilityImage?: string;
  mediaSource?: string;
  mediaSourceUrl?: string;
}

const p = (
  client: string, location: string, city: string, capacityKw: number,
  sector: string, extra: Partial<Project> = {},
): Project => ({
  slug: client.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + city.toLowerCase(),
  client, location, city, capacityKw, sector,
  system: 'On-grid solar system',
  ...extra,
});

export const allProjects: Project[] = [
  p('Trident Group Ltd', 'Budani, Madhya Pradesh', 'Budani', 5420, 'Textile & Paper Manufacturing', { featured: true, proofUrl: 'https://www.TridentIndia.com/home', demoVideo: '/videos/Industrial_solar.mp4', demoImage: '/sample_solar_image.jpg', facilityImage: 'https://www.tridentindia.com/static/65cb75cf83bc6b783e26969fdeefba4c/f8e7c/product_energy_3d7a0f4ad5.jpg', mediaSource: 'Client facility photo — Trident Group official website', mediaSourceUrl: 'https://www.tridentindia.com/zh/energy/' }),
  p('Medicaps University', 'Indore, Madhya Pradesh', 'Indore', 465, 'Education', { featured: true, proofUrl: 'https://www.medicaps.ac.in/', demoVideo: '/videos/commercial_solar.mp4', demoImage: '/Solar_services_sample_image.jpg', facilityImage: 'https://www.medicaps.ac.in/public/frontend/images/central-library-img.webp', mediaSource: 'Client campus photo — Medicaps University official website', mediaSourceUrl: 'https://www.medicaps.ac.in/academic-facilities' }),
  p('Kanika Sales', 'Jabalpur, Madhya Pradesh', 'Jabalpur', 450, 'Trading & Distribution', { featured: true, demoVideo: '/videos/demo-project.mp4', demoImage: '/Solar_product_sample_image.jpg' }),
  p('Pushp Masale Pvt Ltd', 'Indore, Madhya Pradesh', 'Indore', 225, 'Food & Spices Manufacturing', { featured: true, proofUrl: 'https://www.pushpmasale.com/', demoVideo: '/videos/Industrial_solar.mp4', demoImage: '/sample_solar_image.jpg' }),
  p('Bonton Furniture', 'Indore, Madhya Pradesh', 'Indore', 200, 'Furniture Manufacturing', { featured: true, proofUrl: 'https://www.bontonfurniture.net/', demoVideo: '/videos/commercial_solar.mp4', demoImage: '/Solar_services_sample_image.jpg' }),
  p('Sanwariya Packaging', 'Rau, Indore, Madhya Pradesh', 'Indore', 160, 'Packaging Manufacturing'),
  p('Shri Ganesh Mandir', 'Khajrana, Indore, Madhya Pradesh', 'Indore', 120, 'Temple & Community'),
  p('Shri Maruti Cold Storage', 'Hatpipliya, Madhya Pradesh', 'Hatpipliya', 120, 'Cold Storage'),
  p('Venus Sport Arena', 'Indore, Madhya Pradesh', 'Indore', 120, 'Sports & Recreation'),
  p('S.R. Agro Industries', 'Ratlam, Madhya Pradesh', 'Ratlam', 120, 'Agro Industry'),
  p('Apalto Electronics', 'Indore, Madhya Pradesh', 'Indore', 118, 'Electronics Manufacturing'),
  p('Ultratech Cement', 'Indore, Madhya Pradesh', 'Indore', 100, 'Cement & Building Materials', { proofUrl: 'https://www.ultratechcement.com/' }),
  p('Schon Pharmaceuticals', 'Pitra Parvat, Indore, Madhya Pradesh', 'Indore', 100, 'Pharmaceuticals', { proofUrl: 'https://schonpharma.in/', facilityImage: 'https://schonpharma.in/wp-content/uploads/2019/07/Schon-buildng-new-photo.jpg', mediaSource: 'Client facility photo — Schon Pharmaceuticals official website', mediaSourceUrl: 'https://schonpharma.in/' }),
  p('Star Trading', 'Ratlam, Madhya Pradesh', 'Ratlam', 100, 'Trading & Distribution'),
  p('Chhatra Karan Cold Storage', 'Indore, Madhya Pradesh', 'Indore', 95, 'Cold Storage'),
  p('Nayan Udhyog', 'Palda, Indore, Madhya Pradesh', 'Indore', 70, 'Manufacturing'),
  p('B.R. Resort', 'Sonkatch, Madhya Pradesh', 'Sonkatch', 70, 'Hospitality'),
  p('Navkar Iron Pvt Ltd', 'Indore, Madhya Pradesh', 'Indore', 65, 'Iron & Steel'),
  p('Play Hotel', 'Indore, Madhya Pradesh', 'Indore', 62.5, 'Hospitality'),
  p('Royal College', 'Ratlam, Madhya Pradesh', 'Ratlam', 60, 'Education', { proofUrl: 'https://www.royalcollegeratlam.org/' }),
  p('Sun Rise Food', 'Ratlam, Madhya Pradesh', 'Ratlam', 60, 'Food Processing'),
  p('Ashirwad Nursing Homes', 'Ratlam, Madhya Pradesh', 'Ratlam', 60, 'Healthcare'),
  p('New South Valley International School', 'Betma, Madhya Pradesh', 'Betma', 50, 'Education'),
  p('Ashish Flexipack Industries Ltd', 'Sanver Road, Indore, Madhya Pradesh', 'Indore', 50, 'Flexible Packaging'),
  p('Hotel The CLAN', 'Indore, Madhya Pradesh', 'Indore', 40, 'Hospitality'),
  p('Labhmuni Netralaya', 'Mandsaur, Madhya Pradesh', 'Mandsaur', 40, 'Healthcare'),
  p('Surya Mandir', 'CAT Road, Rau, Indore, Madhya Pradesh', 'Indore', 25, 'Temple & Community'),
  p('Techmission', 'Sanwer Road, Indore, Madhya Pradesh', 'Indore', 20, 'Manufacturing'),
];

export const totalCapacityKw = allProjects.reduce((s, x) => s + x.capacityKw, 0);
export const getProjectBySlug = (slug: string) => allProjects.find((x) => x.slug === slug);
export const formatCapacity = (kw: number) =>
  kw >= 1000 ? `${(kw / 1000).toFixed(2).replace(/\.?0+$/, '')} MW (${kw.toLocaleString('en-IN')} kW)` : `${kw} kW`;
