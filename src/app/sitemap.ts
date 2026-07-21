import { MetadataRoute } from 'next';
import prisma from '@/lib/prisma';
import { locales } from '@/i18n';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://biolabdata.com';

// Regenerate hourly so newly published posts show up without a rebuild
export const revalidate = 3600;

const staticPaths = [
  '',
  '/about',
  '/services',
  '/methods',
  '/process',
  '/blog',
  '/contact',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];

  for (const path of staticPaths) {
    for (const locale of locales) {
      entries.push({
        url: `${siteUrl}/${locale}${path}`,
        changeFrequency: path === '/blog' ? 'weekly' : 'monthly',
        priority: path === '' ? 1 : 0.7,
      });
    }
  }

  try {
    const posts = await prisma.post.findMany({
      where: { published: true },
      select: { slug: true, updatedAt: true },
    });

    for (const post of posts) {
      for (const locale of locales) {
        entries.push({
          url: `${siteUrl}/${locale}/blog/${post.slug}`,
          lastModified: post.updatedAt,
          changeFrequency: 'monthly',
          priority: 0.6,
        });
      }
    }
  } catch (error) {
    console.error('Sitemap: could not load posts', error);
  }

  return entries;
}
