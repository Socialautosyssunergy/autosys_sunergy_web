import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/admin/', '/studio/', '/video-test'] }],
    sitemap: 'https://www.autosyssunergy.com/sitemap.xml',
  };
}
