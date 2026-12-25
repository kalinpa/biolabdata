
import { MetadataRoute } from 'next';
import prisma from '@/lib/prisma';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://biolabdata.com';
  
  // Static pages
  const staticPages = [
    '',
    '/services',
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

  // Blog posts
  const posts = await prisma.post.findMany({
    where: { published: true },
    select: { slug: true, updatedAt: true },
  });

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
