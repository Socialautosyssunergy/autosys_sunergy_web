import { MetadataRoute } from 'next';
import { client } from '@/lib/sanity';
import { allServices } from '@/data/services';
import { allProjects } from '@/data/projects';
import { allProducts } from '@/data/products';

// Sanity edits/new posts must go live without a redeploy: hourly ISR
// (the Sanity webhook is not configured on the new project, and fetch
// calls carry no cache tags, so time-based revalidation is the route).
export const revalidate = 3600;
interface BlogPost { slug: string; _updatedAt?: string; publishDate?: string; coverImageUrl?: string; }
const blogPostsQuery = `*[_type == "post" && defined(slug.current) && !(_id in path("drafts.**"))] { "slug": slug.current, publishDate, _updatedAt, "coverImageUrl": coverImage.asset->url } | order(publishDate desc)`;
// Image sitemap entries help Google Images/AEO discover the real photos on
// each page. Demo/sample media is never submitted; relative paths are made
// absolute. Project facility photos are hosted on client sites, so they are
// left out (cross-domain images need that domain verified in GSC).
const absoluteImage = (src?: string): string[] =>
  src ? [src.startsWith('http') ? src : `${baseUrl}${src}`] : [];
const baseUrl = 'https://www.autosyssunergy.com';
// Stable content date: lastModified = crawl time on every request is false
// freshness and teaches Google to ignore the field. Bump when content changes.
const CONTENT_UPDATED = new Date('2027-01-02T00:00:00+05:30');

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: Array<[string, number, MetadataRoute.Sitemap[number]['changeFrequency']]> = [
    ['/', 1.0, 'weekly'], ['/services', 0.9, 'weekly'], ['/projects', 0.8, 'weekly'],
    ['/products', 0.8, 'weekly'], ['/about', 0.8, 'monthly'], ['/contact', 0.8, 'monthly'],
    ['/blog', 0.7, 'weekly'], ['/certifications', 0.6, 'monthly'], ['/gallery', 0.6, 'monthly'],
    ['/careers', 0.5, 'monthly'], ['/csr', 0.4, 'monthly'], ['/unique', 0.5, 'monthly'],
    ['/privacy', 0.3, 'yearly'], ['/terms', 0.3, 'yearly'], ['/sitemap', 0.3, 'monthly'],
  ];
  const staticPages = pages.map(([path, priority, changeFrequency]) => ({
    url: `${baseUrl}${path}`, lastModified: CONTENT_UPDATED, changeFrequency, priority,
  }));
  const servicePages = allServices.map((s) => ({
    url: `${baseUrl}/services/${s.id}`, lastModified: CONTENT_UPDATED,
    changeFrequency: 'monthly' as const, priority: 0.7,
    images: s.imageIsDemo ? [] : absoluteImage(s.image),
  }));
  let blogPosts: MetadataRoute.Sitemap = [];
  try {
    const posts = await client.fetch(blogPostsQuery);
    // Junk/placeholder Sanity posts (e.g. slug "title") stay out of the
    // sitemap until deleted in Sanity; they must not be submitted to GSC.
    const junkSlugs = new Set(['title', 'test', 'untitled', 'hello-world']);
    blogPosts = posts
      .filter((post: BlogPost) => post.slug && !junkSlugs.has(post.slug.toLowerCase()))
      .map((post: BlogPost) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post._updatedAt || post.publishDate || new Date()),
        changeFrequency: 'monthly' as const, priority: 0.6,
        images: absoluteImage(post.coverImageUrl),
      }));
  } catch { blogPosts = []; }
  const projectPages = allProjects.map((p) => ({
    url: `${baseUrl}/projects/${p.slug}`, lastModified: CONTENT_UPDATED,
    changeFrequency: 'monthly' as const, priority: p.featured ? 0.8 : 0.6,
  }));
  const productPages = allProducts.map((p) => ({
    url: `${baseUrl}/products/${p.id}`, lastModified: CONTENT_UPDATED,
    changeFrequency: 'monthly' as const, priority: p.isFeatured ? 0.7 : 0.6,
    images: p.imageIsDemo ? [] : (p.images?.length ? p.images : [p.image]).flatMap(absoluteImage),
  }));
  return [...staticPages, ...servicePages, ...projectPages, ...productPages, ...blogPosts];
}
