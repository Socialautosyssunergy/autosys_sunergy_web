/**
 * Sanity CMS Integration — Services, Products, Blog, Projects, Site Media
 *
 * Sanity project qepvii24, dataset production.
 * - Services/Products: published Sanity documents win; until any are
 *   published (or if the fetch fails) pages fall back to the static
 *   catalogue in src/data. See src/lib/sanityCatalog.ts.
 * - Blog: posts, categories, authors. Site media: siteMedia photos/videos,
 *   with demo media fallback in src/config/demoMedia.ts.
 * Client guide: SANITY-GUIDE.md
 */

// Re-export from the organized Sanity directory
export { client, urlFor, previewClient, getPreviewPostBySlug } from '../../sanity/lib/client';
export * from '../../sanity/lib/queries';
export * from '../../sanity/lib/utils';
export type * from '../../sanity/lib/types';
export * from './sanityCatalog';
