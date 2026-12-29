/**
 * Sanity CMS Integration - Blog + Site Media
 * 
 * This module provides access to Sanity CMS for blog content management.
 * 
 * ⚠️ IMPORTANT:
 * - Sanity: blog posts, categories, authors, siteMedia photos/videos
 * - Products/services/projects data is static in code; demo media fallback in src/config/demoMedia.ts
 * - Do NOT add product/service schemas to Sanity
 */

// Re-export from the organized Sanity directory
export { client, urlFor, previewClient, getPreviewPostBySlug } from '../../sanity/lib/client';
export * from '../../sanity/lib/queries';
export * from '../../sanity/lib/utils';
export type * from '../../sanity/lib/types';