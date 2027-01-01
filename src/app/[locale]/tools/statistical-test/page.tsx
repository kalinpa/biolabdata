import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { unstable_setRequestLocale } from 'next-intl/server';
import TestChooser from '@/components/tools/TestChooser';
import ToolPageLayout from '@/components/tools/ToolPageLayout';
import { getTool } from '@/lib/tools';
import { getPost } from '@/lib/blog';
import { pageMetadata } from '@/lib/seo';
import { RESULTS } from '@/lib/tools/test-chooser';
import { SERVICE_LINKS } from '@/lib/service-links';

const SLUG = 'statistical-test';

export function generateMetadata({ params: { locale } }: { params: { locale: string } }): Metadata {
  const tool = getTool(SLUG, locale);
  if (!tool) return {};
  return {
    ...pageMetadata({ locale, path: `/tools/${SLUG}`, title: tool.title, description: tool.description }),
    keywords: tool.keywords,
  };
}

export default function StatisticalTestPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const tool = getTool(SLUG, locale);
  if (!tool) notFound();

  // Titles for the "further reading" links in results (client component cannot read content/)
  const slugs = Array.from(new Set(Object.values(RESULTS).flatMap((r) => r.blog)));
  const blogTitles: Record<string, string> = {};
  for (const s of slugs) {
    const p = getPost(s, locale);
    if (p) blogTitles[s] = p.title;
  }
  const serviceNames = Object.fromEntries(SERVICE_LINKS.map((s) => [s.slug, locale === 'bg' ? s.bg : s.en]));

  return (
    <ToolPageLayout locale={locale} tool={tool}>
      <TestChooser locale={locale} blogTitles={blogTitles} serviceNames={serviceNames} />
    </ToolPageLayout>
  );
}
