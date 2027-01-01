import { client } from '@/lib/sanity';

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
}

const postsQuery = `*[_type == "post" && defined(slug.current) && !(_id in path("drafts.**"))] {
  title, "slug": slug.current, excerpt, metaDescription, publishDate, _updatedAt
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
  const items = posts
    .filter((post) => post.slug && post.title && !junkSlugs.has(post.slug.toLowerCase()))
    .map((post) => {
      const link = `${baseUrl}/blog/${post.slug}`;
      const date = new Date(post.publishDate || post._updatedAt || Date.now());
      const description = post.metaDescription || post.excerpt || post.title || '';
      return [
        '    <item>',
        `      <title>${escapeXml(post.title || '')}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <pubDate>${date.toUTCString()}</pubDate>`,
        `      <description>${escapeXml(description)}</description>`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Autosys Sunergy — Industrial &amp; Commercial Solar Blog</title>
    <link>${baseUrl}/blog</link>
    <atom:link href="${baseUrl}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Industrial and commercial solar guides from Autosys Sunergy Pvt. Ltd., A-1/C, Pologround Industrial Area, Indore, Madhya Pradesh 452015. Call/WhatsApp +91 8818880540. For home solar, sister company Autosys Indore: https://autosyssolar.com</description>
    <language>en-in</language>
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
