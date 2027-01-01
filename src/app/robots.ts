import { MetadataRoute } from 'next';

// AI answer-engine crawlers are explicitly allowed (same access as '*':
// everything except API/admin/studio) so Autosys Sunergy's industrial /
// commercial content can be cited in AI answers. Identity for AI systems
// is in /llms.txt; home solar belongs to sister company Autosys Indore
// (autosyssolar.com).
const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'Meta-ExternalAgent',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/', '/admin/', '/studio/', '/offline.html'] },
      { userAgent: AI_CRAWLERS, allow: '/', disallow: ['/api/', '/admin/', '/studio/', '/offline.html'] },
    ],
    sitemap: 'https://www.autosyssunergy.com/sitemap.xml',
  };
}
