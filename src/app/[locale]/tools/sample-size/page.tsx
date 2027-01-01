import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { unstable_setRequestLocale } from 'next-intl/server';
import SampleSizeCalculator from '@/components/tools/SampleSizeCalculator';
import ToolPageLayout from '@/components/tools/ToolPageLayout';
import { getTool } from '@/lib/tools';
import { pageMetadata } from '@/lib/seo';

const SLUG = 'sample-size';

export function generateMetadata({ params: { locale } }: { params: { locale: string } }): Metadata {
  const tool = getTool(SLUG, locale);
  if (!tool) return {};
  return {
    ...pageMetadata({ locale, path: `/tools/${SLUG}`, title: tool.title, description: tool.description }),
    keywords: tool.keywords,
  };
}

export default function SampleSizePage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const tool = getTool(SLUG, locale);
  if (!tool) notFound();
  return (
    <ToolPageLayout locale={locale} tool={tool}>
      <SampleSizeCalculator locale={locale} />
    </ToolPageLayout>
  );
}
