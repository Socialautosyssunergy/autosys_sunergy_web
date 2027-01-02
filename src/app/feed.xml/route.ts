import { client } from '@/lib/sanity';

// Sanity edits/new posts must go live without a redeploy: hourly ISR
// (the Sanity webhook is not configured on the new project, and fetch
// calls carry no cache tags, so time-based revalidation is the route).
export const revalidate = 3600;
// RSS feed for the industrial/commercial blog — feed readers and AEO
// aggregators had no machine-readable article list to subscribe to.
// Residential/home solar stays with sister company Autosys Indore
// (autosyssolar.com); this feed is Sunergy commercial/industrial only.
const baseUrl = 'https://www.autosyssunergy.com';

interface FeedPost {
  title?: string;
  slug?: string;
  excerpt?: string;
  metaDescription?: string;
  publishDate?: string;
  _updatedAt?: string;
  coverImageUrl?: string;
}

// Cover image rides along as media:content so feed readers/AEO aggregators
// show the article thumbnail instead of a text-only item (same real cover
// the blog page and image sitemap use; never a demo/sample image).
const postsQuery = `*[_type == "post" && defined(slug.current) && !(_id in path("drafts.**"))] {
  title, "slug": slug.current, excerpt, metaDescription, publishDate, _updatedAt,
  "coverImageUrl": coverImage.asset->url
} | order(publishDate desc)[0...50]`;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  let posts: FeedPost[] = [];
  try {
    posts = await client.fetch(postsQuery);
  } catch {
    posts = [];
  }
  const junkSlugs = new Set(['title', 'test', 'untitled', 'hello-world']);
  const visiblePosts = posts.filter(
    (post) => post.slug && post.title && !junkSlugs.has(post.slug.toLowerCase()),
  );
  // lastBuildDate = newest post date, not request time: claiming the feed
  // changed on every crawl is false freshness readers learn to ignore.
  const latestDate = visiblePosts
    .map((post) => new Date(post._updatedAt || post.publishDate || 0).getTime())
    .filter((time) => Number.isFinite(time) && time > 0)
    .sort((a, b) => b - a)[0];
  const items = visiblePosts
    .map((post) => {
      const link = `${baseUrl}/blog/${post.slug}`;
      const date = new Date(post.publishDate || post._updatedAt || Date.now());
      const description = post.metaDescription || post.excerpt || post.title || '';
      const image = post.coverImageUrl
        ? [`      <media:content url="${escapeXml(post.coverImageUrl)}" medium="image" />`]
        : [];
      return [
        '    <item>',
        `      <title>${escapeXml(post.title || '')}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <pubDate>${date.toUTCString()}</pubDate>`,
        `      <description>${escapeXml(description)}</description>`,
        ...image,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>Autosys Sunergy — Industrial &amp; Commercial Solar Blog</title>
    <link>${baseUrl}/blog</link>
    <atom:link href="${baseUrl}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Industrial and commercial solar guides from Autosys Sunergy Pvt. Ltd., A-1/C, Pologround Industrial Area, Indore, Madhya Pradesh 452015. Call/WhatsApp +91 8818880540. For home solar, sister company Autosys Indore: https://autosyssolar.com</description>
    <language>en-in</language>
    <image>
      <url>${baseUrl}/icon</url>
      <title>Autosys Sunergy — Industrial &amp; Commercial Solar Blog</title>
      <link>${baseUrl}/blog</link>
    </image>${latestDate ? `\n    <lastBuildDate>${new Date(latestDate).toUTCString()}</lastBuildDate>` : ''}
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  });
}
