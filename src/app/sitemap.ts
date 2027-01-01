import { MetadataRoute } from 'next';
import { getTool, TOOL_SLUGS } from '@/lib/tools';
import { getPostSlugs, getPost } from '@/lib/blog';
import { getServiceSlugs, getServicePage } from '@/lib/services';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://biolabdata.com';

  // Static pages
  const staticPages = [
    '',
    '/services',
    '/methods',
    '/process',
    '/about',
    '/contact',
    '/blog',
    '/privacy',
    '/terms',
  ];

  const staticUrls = staticPages.flatMap((page) => [
    {
      url: `${baseUrl}/bg${page}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: page === '' ? 1 : 0.8,
    },
    {
      url: `${baseUrl}/en${page}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: page === '' ? 1 : 0.8,
    },
  ]);

  // Blog posts from content/blog
  const blogUrls = getPostSlugs().flatMap((slug) =>
    (['bg', 'en'] as const).flatMap((locale) => {
      const post = getPost(slug, locale);
      if (!post) return [];
      return [
        {
          url: `${baseUrl}/${locale}/blog/${slug}`,
          lastModified: new Date(post.updated ?? post.date),
          changeFrequency: 'monthly' as const,
          priority: 0.6,
        },
      ];
    })
  );

  // Service landing pages from content/services
  const serviceUrls = getServiceSlugs().flatMap((slug) =>
    (['bg', 'en'] as const).flatMap((locale) => {
      const page = getServicePage(slug, locale);
      if (!page) return [];
      return [
        {
          url: `${baseUrl}/${locale}/services/${slug}`,
          lastModified: page.updated ? new Date(page.updated) : new Date(),
          changeFrequency: 'monthly' as const,
          priority: 0.9,
        },
      ];
    })
  );

  // Free tools (calculators)
  const toolUrls = TOOL_SLUGS.flatMap((slug) =>
    (['bg', 'en'] as const).flatMap((locale) => {
      const tool = getTool(slug, locale);
      if (!tool) return [];
      return [
        {
          url: `${baseUrl}/${locale}/tools/${slug}`,
          lastModified: tool.updated ? new Date(tool.updated) : new Date(),
          changeFrequency: 'monthly' as const,
          priority: 0.9,
        },
      ];
    })
  );

  return [...staticUrls, ...serviceUrls, ...toolUrls, ...blogUrls];
}
