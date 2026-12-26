import { Metadata } from 'next';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { pageMetadata } from '@/lib/seo';
import PageHeader from '@/components/layout/PageHeader';
import ProcessSection from '@/components/sections/ProcessSection';
import FAQSection from '@/components/sections/FAQSection';
import CTASection from '@/components/sections/CTASection';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'process' });

  return pageMetadata({
    locale,
    path: '/process',
    title: t('title'),
    description: t('subtitle'),
  });
}

export default async function ProcessPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'process' });

  return (
    <>
      <PageHeader title={t('title')} subtitle={t('subtitle')} />

      <ProcessSection showHeader={false} />
      
      <FAQSection locale={locale} />

      <CTASection />
    </>
  );
}
