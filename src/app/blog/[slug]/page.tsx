import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { client, urlFor } from '@/lib/sanity';
import { singleBlogPostQuery } from '@/lib/sanity';
import { BlogPost } from '@/types/blog';
import BlogPostContent from './BlogPostContent';

// Sanity edits/new posts must go live without a redeploy: hourly ISR
// (the Sanity webhook is not configured on the new project, and fetch
// calls carry no cache tags, so time-based revalidation is the route).
export const revalidate = 3600;
interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Fetch blog post data with ISR
async function getBlogPost(slug: string): Promise<BlogPost | null> {
  try {
    const post = await client.fetch<BlogPost | null>(singleBlogPostQuery, { slug });
    return post;
  } catch (error) {
    console.error('Error fetching blog post:', error);
    return null;
  }
}

// coverImage is a Sanity image object, not a path — stringifying it into
// the OG/Twitter URL produced "...com[object Object]" and broke every
// blog share preview. Build the real CDN URL (1200x630 share crop).
function coverImageUrl(post: BlogPost): string | null {
  if (!post.coverImage) return null;
  try {
    return urlFor(post.coverImage).width(1200).height(630).fit('crop').url();
  } catch {
    return null;
  }
}

// Generate metadata for SEO
export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  
  if (!post) {
    return {
      title: 'Blog Post Not Found | Autosys Sunergy',
      description: 'The requested blog post was not found.',
      robots: { index: false, follow: false },
    };
  }

  const authorName = typeof post.author === 'string' ? post.author : post.author.name;
  const shareImage = coverImageUrl(post) || 'https://www.autosyssunergy.com/opengraph-image';

  return {
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    keywords: post.tags,
    authors: [{ name: authorName }],
    openGraph: {
      type: 'article',
      title: post.metaTitle || post.title,
      description: post.metaDescription || post.excerpt,
      images: [
        {
          url: shareImage,
          width: 1200,
          height: 630,
          alt: (post.coverImage as { alt?: string })?.alt || post.title,
        }
      ],
      url: `https://www.autosyssunergy.com/blog/${post.slug.current}`,
      siteName: 'Autosys Sunergy',
      authors: [authorName],
      publishedTime: post.publishDate,
      modifiedTime: post.lastModified || post.publishDate,
      section: post.category?.name,
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.metaTitle || post.title,
      description: post.metaDescription || post.excerpt,
      images: [shareImage],
    },
    alternates: {
      canonical: `https://www.autosyssunergy.com/blog/${post.slug.current}`,
      languages: { 'en-IN': `https://www.autosyssunergy.com/blog/${post.slug.current}`, 'x-default': `https://www.autosyssunergy.com/blog/${post.slug.current}` },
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
}

// Generate static params for static generation
export async function generateStaticParams() {
  try {
    const posts = await client.fetch<{ slug: { current: string } }[]>(`
      *[_type == "post" && !(_id in path("drafts.**"))] {
        slug
      }
    `);
    
    return posts.map((post: { slug: { current: string } }) => ({
      slug: post.slug.current,
    }));
  } catch (error) {
    console.error('Error generating static params:', error);
    return [];
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const url = `https://www.autosyssunergy.com/blog/${post.slug.current}`;
  const authorName = typeof post.author === 'string' ? post.author : post.author?.name;
  // BlogPosting schema was missing entirely — AEO/Google had no article entity,
  // publisher or dates to cite. Publisher links to the shared #organization.
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: post.title,
    description: post.metaDescription || post.excerpt || post.title,
    url,
    mainEntityOfPage: url,
    ...(coverImageUrl(post) ? { image: [coverImageUrl(post)] } : {}),
    datePublished: post.publishDate,
    dateModified: post.lastModified || post.publishDate,
    ...(post.category?.name ? { articleSection: post.category.name } : {}),
    ...(post.tags?.length ? { keywords: post.tags.join(', ') } : {}),
    author: authorName
      ? { '@type': 'Person', name: authorName }
      : { '@id': 'https://www.autosyssunergy.com/#organization' },
    publisher: { '@id': 'https://www.autosyssunergy.com/#organization' },
    inLanguage: 'en-IN',
  };
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.autosyssunergy.com' },
      { '@type': 'ListItem', position: 2, name: 'Industrial Solar Blog', item: 'https://www.autosyssunergy.com/blog' },
      { '@type': 'ListItem', position: 3, name: post.title, item: url },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <BlogPostContent post={post} />
    </>
  );
}
