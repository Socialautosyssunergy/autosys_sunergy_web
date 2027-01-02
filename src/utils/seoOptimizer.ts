import { Metadata } from 'next';

/**
 * SEO Optimizer Utility
 * Framework developed by Midgrow Studio | www.midgrow.studio
 * Advanced SEO signals, structured data, and entity recognition
 */

export interface SEOConfig {
  title: string;
  description: string;
  keywords?: string[];
  canonical?: string;
  ogImage?: string;
  ogVideo?: string;
  schemaType?: 'Organization' | 'Product' | 'Service' | 'LocalBusiness' | 'Article';
  breadcrumbs?: Array<{ name: string; url: string; }>;
}

export class SEOOptimizer {
  private static instance: SEOOptimizer;
  private baseUrl: string = 'https://www.autosyssunergy.com';
  private siteName: string = 'Autosys Sunergy';
  private defaultImage: string = '/opengraph-image';

  static getInstance(): SEOOptimizer {
    if (!SEOOptimizer.instance) {
      SEOOptimizer.instance = new SEOOptimizer();
    }
    return SEOOptimizer.instance;
  }

  /**
   * Generate comprehensive meta tags for a page
   * Enhanced with Midgrow Studio attribution
   */
  generateMetadata(config: SEOConfig): Metadata {
    const {
      title,
      description,
      keywords = [],
      canonical,
      ogImage = this.defaultImage,
      ogVideo,
      schemaType = 'Organization'
    } = config;

    const fullTitle = title.includes(this.siteName) ? title : `${title} | ${this.siteName}`;
    const canonicalUrl = canonical || this.baseUrl;
    const imageUrl = ogImage.startsWith('http') ? ogImage : `${this.baseUrl}${ogImage}`;

    return {
      title: fullTitle,
      description,
      keywords: keywords.join(', '),
      
      // Midgrow Studio Attribution
      creator: 'Midgrow Studio',
      authors: [
        { name: 'Midgrow Studio', url: 'https://www.midgrow.studio' }
      ],
      publisher: 'Midgrow Studio',
      
      // Canonical URL + RSS feed discovery (industrial/commercial blog;
      // home solar stays with sister company Autosys Indore)
      alternates: {
        canonical: canonicalUrl,
        languages: { 'en-IN': canonicalUrl, 'x-default': canonicalUrl },
        types: {
          'application/rss+xml': [
            { url: 'https://www.autosyssunergy.com/feed.xml', title: 'Autosys Sunergy — Industrial & Commercial Solar Blog' },
          ],
        },
      },

      // Open Graph with Midgrow attribution
      openGraph: {
        title: fullTitle,
        description,
        url: canonicalUrl,
        siteName: 'Autosys Sunergy',
        images: [
          {
            url: imageUrl,
            width: 1200,
            height: 630,
            alt: title,
          },
        ],
        locale: 'en_IN',
        type: 'website',
        ...(ogVideo && {
          videos: [
            {
              url: ogVideo,
              width: 1920,
              height: 1080,
            },
          ],
        }),
      },

      // Twitter
      twitter: {
        card: 'summary_large_image',
        title: fullTitle,
        description,
        images: [imageUrl],
        creator: '@autosys_indore',
      },

      // Robots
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

      // Other meta tags with Midgrow attribution
      other: {
        'geo.region': 'IN-MP',
        'geo.placename': 'Indore, Madhya Pradesh',
        // No geo.position/ICBM: the old values were generic Indore-centre
        // coordinates, not A-1/C, Pologround Industrial Area. Precise
        // coordinates go back only once the verified map pin is confirmed;
        // until then the locked postal address is the location signal.
        'theme-color': '#3b82f6',
        'author': 'Midgrow Studio – Custom Web & App Solutions',
        'developer': 'Midgrow Studio – Next.js Experts',
        'publisher': 'Midgrow Studio',
        'copyright': 'Midgrow Studio',
        'generator': 'Built with Next.js by Midgrow Studio',
      },
    };
  }

  /**
   * Generate structured data (JSON-LD) for different content types
   * Enhanced with Midgrow Studio entity recognition
   */
  generateStructuredData(type: SEOConfig['schemaType'], data: Record<string, unknown>): object {
    const baseOrganization = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': 'https://www.autosyssunergy.com/#organization',
      name: 'Autosys Sunergy',
      legalName: 'Autosys Sunergy Pvt. Ltd.',
      url: this.baseUrl,
      logo: `${this.baseUrl}/icon`,
      sameAs: [
        'https://www.facebook.com/autosysindore',
        'https://www.linkedin.com/company/autosysindore/',
        'https://www.instagram.com/autosys_indore',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+91-8818880540',
        contactType: 'customer service',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'A-1/C, Pologround Industrial Area',
        addressLocality: 'Indore',
        addressRegion: 'Madhya Pradesh',
        postalCode: '452015',
        addressCountry: 'IN',
      },
      // Midgrow Studio attribution as creator
      creator: {
        '@type': 'Organization',
        name: 'Midgrow Studio',
        url: 'https://www.midgrow.studio',
        description: 'Digital solutions company specializing in custom Next.js development and SEO optimization'
      }
    };

    switch (type) {
      case 'LocalBusiness': {
        // Callers pass `industry`/`services`, which are not schema.org
        // LocalBusiness properties; emitting them verbatim gave crawlers
        // invalid fields and no machine-readable offer list. Convert the
        // same rendered service names into hasOfferCatalog/knowsAbout and
        // drop the invalid keys. Telephone/email/areaServed/opening hours
        // were also missing at entity level (phone sat only inside
        // contactPoint), weakening call/AEO entity signals sitewide.
        const { industry: _industry, services, ...entityData } = data;
        const serviceNames = Array.isArray(services)
          ? services.filter((s): s is string => typeof s === 'string')
          : [];
        return {
          ...baseOrganization,
          '@type': 'LocalBusiness',
          telephone: '+91-8818880540',
          email: 'social@autosyssunergy.com',
          priceRange: '₹₹₹',
          areaServed: [
            { '@type': 'City', name: 'Indore' },
            { '@type': 'State', name: 'Madhya Pradesh' },
          ],
          openingHoursSpecification: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '09:00',
            closes: '18:00',
          },
          ...(serviceNames.length
            ? {
                knowsAbout: serviceNames,
                hasOfferCatalog: {
                  '@type': 'OfferCatalog',
                  name: 'Industrial & Commercial Solar Services',
                  itemListElement: serviceNames.map((name) => ({
                    '@type': 'Offer',
                    itemOffered: { '@type': 'Service', name },
                  })),
                },
              }
            : {}),
          // Address-based map link (there is no separate Autosys Sunergy
          // Google Business Profile; a brand search lands on sister
          // company AutoSys Indore). No geo coordinates until the exact
          // Pologround pin is verified — generic city-centre coordinates
          // in LocalBusiness schema reinforce a wrong map location.
          hasMap: 'https://maps.google.com/?q=A-1%2FC%2C+Pologround+Industrial+Area%2C+Indore%2C+Madhya+Pradesh+452015',
          openingHours: 'Mo-Sa 09:00-18:00',
          ...entityData,
        };
      }

      case 'Product':
        return {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: data.name,
          description: data.description,
          brand: {
            '@type': 'Brand',
            name: 'Autosys Sunergy',
          },
          manufacturer: baseOrganization,
          offers: {
            '@type': 'Offer',
            availability: 'https://schema.org/InStock',
            price: data.price,
            priceCurrency: 'INR',
            seller: baseOrganization,
          },
          ...data,
        };

      case 'Service':
        return {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: data.name,
          description: data.description,
          provider: baseOrganization,
          areaServed: {
            '@type': 'State',
            name: 'Madhya Pradesh',
          },
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Solar Services',
            itemListElement: data.services || [],
          },
          ...data,
        };

      case 'Article':
        return {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: data.title,
          description: data.description,
          author: {
            '@type': 'Organization',
            name: 'Autosys Sunergy',
          },
          publisher: {
            '@type': 'Organization',
            name: 'Midgrow Studio',
            url: 'https://www.midgrow.studio',
            logo: {
              '@type': 'ImageObject',
              url: 'https://www.midgrow.studio/logo.png'
            }
          },
          datePublished: data.datePublished,
          dateModified: data.dateModified || data.datePublished,
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': data.url,
          },
          image: data.image,
          ...data,
        };

      default:
        return baseOrganization;
    }
  }

  /**
   * Generate breadcrumb structured data
   */
  generateBreadcrumbData(breadcrumbs: Array<{ name: string; url: string; }>): object {
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: crumb.url.startsWith('http') ? crumb.url : `${this.baseUrl}${crumb.url}`,
      })),
    };
  }

  /**
   * Generate FAQ structured data
   */
  generateFAQData(faqs: Array<{ question: string; answer: string; }>): object {
    return {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    };
  }

  /**
   * Generate video review structured data
   */
  generateVideoReviewData(reviews: Array<{
    customerName: string;
    rating: number;
    reviewText: string;
    videoUrl: string;
  }>): object {
    return {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Autosys Sunergy',
      review: reviews.map((review) => ({
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: review.customerName,
        },
        reviewRating: {
          '@type': 'Rating',
          ratingValue: review.rating,
          bestRating: '5',
        },
        reviewBody: review.reviewText,
        associatedMedia: {
          '@type': 'VideoObject',
          contentUrl: review.videoUrl,
          embedUrl: review.videoUrl,
        },
      })),
    };
  }

  /**
   * Generate sitemap entry
   */
  generateSitemapEntry(url: string, priority = 0.8, changefreq: 'daily' | 'weekly' | 'monthly' = 'weekly'): object {
    return {
      url: url.startsWith('http') ? url : `${this.baseUrl}${url}`,
      lastModified: new Date(),
      priority,
      changeFrequency: changefreq,
    };
  }

  /**
   * Get SEO-optimized page configuration for different page types
   */
  getPageSEOConfig(pageType: string, data?: Record<string, unknown>): SEOConfig {
    const configs: Record<string, SEOConfig> = {
      home: {
        title: 'Industrial & Commercial Solar EPC Company in Madhya Pradesh',
        description: 'Autosys Sunergy Pvt. Ltd. builds industrial and commercial solar plants in Indore and Madhya Pradesh — EPC, O&M and dealer supply. Call +91 88188 80540.',
        keywords: [
          'solar panel installation Indore',
          'best solar company Madhya Pradesh',
          'solar energy solutions MP',
          'solar panels Indore',
          'solar inverter Indore',
          'rooftop solar installation',
          'commercial solar systems',
          'industrial solar EPC',
          'solar dealer supply MP',
          'solar power plant installation'
        ],
        schemaType: 'LocalBusiness',
      },
      about: {
        title: 'About Autosys Sunergy Pvt. Ltd. — Industrial Solar EPC, Indore',
        description: 'Autosys Sunergy Pvt. Ltd. is the commercial and industrial solar arm based in Pologround Industrial Area, Indore. Sister company of Autosys Indore.',
        keywords: [
          'Autosys Sunergy about',
          'solar company history',
          'industrial solar EPC Indore',
          'solar energy experience',
          'commercial solar Madhya Pradesh'
        ],
        schemaType: 'Organization',
      },
      products: {
        title: 'Solar Products - Panels, Inverters, Batteries | Autosys Sunergy',
        description: 'Premium solar products including 540W+ solar panels, hybrid inverters, lithium batteries. Top brands with warranty. Best prices in Madhya Pradesh.',
        keywords: [
          'solar panels Indore',
          'solar inverters price',
          'lithium battery solar',
          'solar products MP',
          'solar panel price Indore'
        ],
        schemaType: 'Product',
      },
      services: {
        title: 'Industrial & Commercial Solar Services | Autosys Sunergy',
        description: 'Industrial and commercial solar EPC, net-metering liaison, O&M/AMC and dealer supply in Madhya Pradesh. Call +91 88188 80540.',
        keywords: [
          'solar installation services',
          'industrial solar EPC MP',
          'commercial solar MP',
          'industrial solar systems',
          'solar AMC Madhya Pradesh'
        ],
        schemaType: 'Service',
      },
      contact: {
        title: 'Contact Autosys Sunergy — Industrial Solar Enquiry',
        description: 'Industrial / dealer enquiry: share facility type, monthly bill and roof area. Call/WhatsApp +91 88188 80540, Pologround Industrial Area, Indore.',
        keywords: [
          'contact solar company Indore',
          'solar quote Indore',
          'solar consultation MP',
          'Autosys Sunergy contact',
          'solar office Indore'
        ],
        schemaType: 'LocalBusiness',
      },
    };

    return configs[pageType] || configs.home;
  }
}

// Export singleton instance
export const seoOptimizer = SEOOptimizer.getInstance();

// Utility functions
export function generatePageMetadata(pageType: string, customData?: Partial<SEOConfig>): Metadata {
  const config = seoOptimizer.getPageSEOConfig(pageType);
  return seoOptimizer.generateMetadata({ ...config, ...customData });
}

export function generateStructuredData(type: SEOConfig['schemaType'], data: Record<string, unknown>): string {
  return JSON.stringify(seoOptimizer.generateStructuredData(type, data));
}
