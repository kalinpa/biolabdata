import { Metadata } from 'next';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { pageMetadata } from '@/lib/seo';
import HeroSection from '@/components/sections/HeroSection';
import FeaturesSection from '@/components/sections/FeaturesSection';
import ServicesSection from '@/components/sections/ServicesSection';
import ProcessSection from '@/components/sections/ProcessSection';
import FAQSection from '@/components/sections/FAQSection';
import CTASection from '@/components/sections/CTASection';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'metadata' });

  return {
    ...pageMetadata({
      locale,
      path: '',
      // Already contains "BioLabData", so skip the layout's title template
      title: t('title'),
      description: t('description'),
      absoluteTitle: true,
    }),
    keywords: t('keywords'),
  };
}

export default function HomePage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);

  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <ServicesSection />
      <ProcessSection />
      <FAQSection locale={locale} />
      <CTASection />
    </>
  );
}
