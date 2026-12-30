/**
 * Products Data - STATIC DATA ONLY
 * 
 * ⚠️ All product data is now managed via static files (NO Supabase)
 * Supabase is used ONLY for form submissions (contact, inquiries)
 */

import { Zap, Cpu, Wrench } from 'lucide-react';
import { Product, ProductCategory, ProductFilter } from './types';

// Import static product data
import { solarPanelsProducts } from './solarPanels';
import { invertersProducts } from './inverters';
import { giStructureProducts } from './giStructure';

// ============================================================================
// STATIC PRODUCT DATA (No Supabase)
// ============================================================================

// Authorised-distributor catalogue only: Novasys + Avaada panels, Microtek
// grid-tied inverters and GI structure for dealer / installer / EPC bulk
// enquiries. Catalogue, detail and enquiry stay on this site — brand sites
// are never a redirect CTA, only a small source credit per product.
// Residential installation is handled separately (see /services).
export const allProducts: Product[] = [
  ...solarPanelsProducts,
  ...invertersProducts,
  ...giStructureProducts
];

// Product Categories with icons
export const productCategories: ProductCategory[] = [
  {
    id: 'solar-panels',
    label: 'Solar Panels',
    icon: Zap,
    description: 'Novasys and Avaada solar panels — authorised distributor supply, price on request',
    features: ['Bulk Supply', 'Price on Request', 'Rate & Stock on Enquiry'],
    mainProducts: solarPanelsProducts.slice(0, 3),
    totalProducts: solarPanelsProducts.length
  },
  {
    id: 'inverters',
    label: 'Inverters',
    icon: Cpu,
    description: 'Microtek grid-tied inverters — authorised distributor supply, price on request',
    features: ['Bulk Supply', 'Price on Request', 'Rate & Stock on Enquiry'],
    mainProducts: invertersProducts.slice(0, 3),
    totalProducts: invertersProducts.length
  },
  {
    id: 'mounting',
    label: 'GI Structure',
    icon: Wrench,
    description: 'GI mounting structure for dealers, installers and EPC companies — price on request',
    features: ['Bulk Supply', 'Price on Request', 'Rate & Stock on Enquiry'],
    mainProducts: giStructureProducts.slice(0, 3),
    totalProducts: giStructureProducts.length
  }
];

// ============================================================================
// HELPER FUNCTIONS (Pure JavaScript - No Async)
// ============================================================================

/**
 * Get products by category
 */
export const getProductsByCategory = (category: string): Product[] => {
  return allProducts.filter(product => product.category === category);
};

/**
 * Get featured products
 */
export const getFeaturedProducts = (): Product[] => {
  return allProducts.filter(product => product.isFeatured);
};

/**
 * Get popular products
 */
export const getPopularProducts = (): Product[] => {
  return allProducts.filter(product => product.isPopular);
};

/**
 * Search products by query
 */
export const searchProducts = (query: string): Product[] => {
  const lowerQuery = query.toLowerCase();
  return allProducts.filter(product =>
    product.title?.toLowerCase().includes(lowerQuery) ||
    product.shortDesc?.toLowerCase().includes(lowerQuery) ||
    product.description?.toLowerCase().includes(lowerQuery) ||
    product.brand?.toLowerCase().includes(lowerQuery) ||
    product.features?.some(f => f.toLowerCase().includes(lowerQuery))
  );
};

/**
 * Filter products based on criteria
 */
export const filterProducts = (products: Product[], filters: ProductFilter): Product[] => {
  let filtered = [...products];

  if (filters.category && filters.category !== 'all') {
    filtered = filtered.filter(p => p.category === filters.category);
  }

  if (filters.brand && filters.brand !== 'all') {
    filtered = filtered.filter(p => p.brand === filters.brand);
  }

  return filtered;
};

/**
 * Sort products
 */
export const sortProducts = (products: Product[], sortBy: string): Product[] => {
  const sorted = [...products];

  switch (sortBy) {
    case 'name-asc':
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    case 'name-desc':
      return sorted.sort((a, b) => b.title.localeCompare(a.title));
    case 'popular':
      return sorted.sort((a, b) => (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0));
    case 'featured':
      return sorted.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    default:
      return sorted;
  }
};

/**
 * Get all unique brands
 */
export const getBrands = (): string[] => {
  const brands = new Set(allProducts.map(p => p.brand));
  return Array.from(brands).sort();
};

/**
 * Get product by ID
 */
export const getProductById = (id: string): Product | undefined => {
  return allProducts.find(p => p.id === id);
};

/**
 * Get related products
 */
export const getRelatedProducts = (product: Product, limit: number = 4): Product[] => {
  return allProducts
    .filter(p =>
      p.id !== product.id &&
      (p.category === product.category || p.brand === product.brand)
    )
    .slice(0, limit);
};

/**
 * Get product statistics
 */
export const getProductStats = () => {
  const categories = productCategories.filter(c => c.totalProducts > 0).length;
  const brands = getBrands().length;
  return {
    totalProducts: allProducts.length,
    categories,
    brands,
    avgRating: 0
  };
};

// ============================================================================
// ASYNC WRAPPERS (For Compatibility with Existing Code)
// ============================================================================

/**
 * Async wrappers return promises for backward compatibility
 * but data is served from static files instantly
 */

export const fetchProductCategories = async () => {
  return Promise.resolve(productCategories);
};

export const fetchProductStats = async () => {
  return Promise.resolve(getProductStats());
};

export const getAllProducts = async () => {
  return Promise.resolve(allProducts);
};

// Export static products for direct import
export { solarPanelsProducts, invertersProducts, giStructureProducts };

export { productCategories as default };
export const clearCache = () => {
  // No-op since we're using static data
  console.log('Using static data - no cache to clear');
};
