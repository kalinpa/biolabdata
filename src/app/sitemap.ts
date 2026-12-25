import { MetadataRoute } from 'next';
import prisma from '@/lib/prisma';

// Regenerate hourly so newly published posts appear without a redeploy
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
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

  // Blog posts. If the database is unreachable (e.g. during a build without
  // DB access), still return the static pages instead of failing.
  let posts: { slug: string; updatedAt: Date }[] = [];
  try {
    posts = await prisma.post.findMany({
      where: { published: true },
      select: { slug: true, updatedAt: true },
    });
  } catch (error) {
    console.error('Sitemap: could not load posts', error);
  }

  const blogUrls = posts.flatMap((post) => [
    {
      url: `${baseUrl}/bg/blog/${post.slug}`,
      lastModified: post.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    },
    {
      url: `${baseUrl}/en/blog/${post.slug}`,
      lastModified: post.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    },
  ]);

  return [...staticUrls, ...blogUrls];
}
