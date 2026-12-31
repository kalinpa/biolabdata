import PageSchema from '@/components/PageSchema';
import { Metadata } from 'next';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { pageMetadata } from '@/lib/seo';
import PageHeader from '@/components/layout/PageHeader';
import ServicesSection from '@/components/sections/ServicesSection';
import CTASection from '@/components/sections/CTASection';
import ServicePagesGrid from '@/components/sections/ServicePagesGrid';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'services' });

  return pageMetadata({
    locale,
    path: '/services',
    title: t('title'),
    description: (await getTranslations({ locale, namespace: 'seo' }))('services'),
  });
}

export default async function ServicesPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'services' });

  return (
    <>
      <PageSchema locale={locale} page="services" />
      <PageHeader title={t('title')} subtitle={t('subtitle')} />

      <ServicePagesGrid locale={locale} />
      <ServicesSection showHeader={false} />
      <CTASection />
    </>
  );
}
