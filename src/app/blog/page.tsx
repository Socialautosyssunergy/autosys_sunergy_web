import { Metadata } from 'next';
import { client } from '@/lib/sanity';
import { blogPostsQuery, featuredBlogPostsQuery, categoriesQuery } from '@/lib/sanity';
import { BlogPost, Category } from '@/types/blog';
import BlogListingContent from './BlogListingContent';

// Sanity edits/new posts must go live without a redeploy: hourly ISR
// (the Sanity webhook is not configured on the new project, and fetch
// calls carry no cache tags, so time-based revalidation is the route).
export const revalidate = 3600;
// Generate metadata for SEO
export const metadata: Metadata = {
  title: 'Industrial Solar Blog | Autosys Sunergy, Indore',
  description: 'Industrial and commercial solar guides for Madhya Pradesh — factory plant sizing and cost factors, net metering, AMC and dealer supply. Call +91 88188 80540.',
  keywords: [
    'solar energy blog',
    'renewable energy news',
    'solar installation guides',
    'solar maintenance tips',
    'government solar policies',
    'solar ROI analysis',
    'Autosys Sunergy',
    'solar technology updates'
  ],
  authors: [{ name: 'Autosys Sunergy Team' }],
  openGraph: {
    type: 'website',
    title: 'Industrial Solar Blog | Autosys Sunergy, Indore',
    description: 'Expert insights on solar energy, installation guides, maintenance tips, and industry updates from Autosys Sunergy.',
    images: [
      {
        url: 'https://www.autosyssunergy.com/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Autosys Sunergy Solar Blog - Latest Solar Energy Insights',
      }
    ],
    url: 'https://www.autosyssunergy.com/blog',
    siteName: 'Autosys Sunergy',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Solar Energy Blog | Autosys Sunergy',
    description: 'Expert insights on solar energy, installation guides, and industry updates.',
    images: ['https://www.autosyssunergy.com/opengraph-image'],
  },
  alternates: {
    canonical: 'https://www.autosyssunergy.com/blog',
    languages: { 'en-IN': 'https://www.autosyssunergy.com/blog', 'x-default': 'https://www.autosyssunergy.com/blog' },
    types: {
      'application/rss+xml': [
        { url: 'https://www.autosyssunergy.com/feed.xml', title: 'Autosys Sunergy — Industrial & Commercial Solar Blog' },
      ],
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

// Fetch data with ISR (Incremental Static Regeneration)
async function getBlogData() {
  try {
    // Fetch all blog posts
    const allPosts: BlogPost[] = await client.fetch(blogPostsQuery);
    // Junk/placeholder Sanity posts stay out of the listing and its
    // ItemList schema, same gate as sitemap.xml and feed.xml; a
    // placeholder post must never be presented as a real guide.
    const junkSlugs = new Set(['title', 'test', 'untitled', 'hello-world']);
    const posts = allPosts.filter((post) => post.slug?.current && !junkSlugs.has(post.slug.current.toLowerCase()));
    
    // Fetch featured posts
    const allFeatured: BlogPost[] = await client.fetch(featuredBlogPostsQuery);
    const featuredPosts = allFeatured.filter((post) => post.slug?.current && !junkSlugs.has(post.slug.current.toLowerCase()));
    
    // Fetch categories
    const categories: Category[] = await client.fetch(categoriesQuery);

    return {
      posts,
      featuredPosts,
      categories
    };
  } catch (error) {
    console.error('Error fetching blog data:', error);
    return {
      posts: [],
      featuredPosts: [],
      categories: []
    };
  }
}

export default async function BlogPage() {
  const { posts, featuredPosts, categories } = await getBlogData();

  // Generate structured data for the blog listing page
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Industrial & Commercial Solar Blog | Autosys Sunergy, Indore',
    description: 'Industrial and commercial solar guides for Madhya Pradesh by Autosys Sunergy Pvt. Ltd., Indore — factory plant sizing and cost factors, net metering, AMC and dealer supply. Home rooftop solar belongs to sister company Autosys Indore (autosyssolar.com). Call +91 88188 80540.',
    url: 'https://www.autosyssunergy.com/blog',
    publisher: {
      '@type': 'Organization',
      '@id': 'https://www.autosyssunergy.com/#organization',
      name: 'Autosys Sunergy Pvt. Ltd.',
      url: 'https://www.autosyssunergy.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.autosyssunergy.com/opengraph-image'
      }
    },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: posts.slice(0, 10).map((post, index) => ({
        '@type': 'BlogPosting',
        position: index + 1,
        headline: post.title,
        description: post.excerpt,
        url: `https://www.autosyssunergy.com/blog/${post.slug.current}`,
        datePublished: post.publishDate,
        author: {
          '@type': 'Person',
          name: typeof post.author === 'string' ? post.author : post.author?.name || 'Autosys Sunergy Team'
        }
      }))
    }
  };

  const breadcrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.autosyssunergy.com/' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.autosyssunergy.com/blog' },
  ] };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData)
        }}
      />
      
      <BlogListingContent
        posts={posts}
        featuredPosts={featuredPosts}
        categories={categories}
      />
    </>
  );
}
