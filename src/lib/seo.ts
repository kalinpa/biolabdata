import type { Metadata } from 'next';

// Shared metadata builder: canonical + hreflang alternates + OpenGraph
export function buildPageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: string;
  path: string;
  title: string;
  description: string;
}): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: {
        bg: `/bg${path}`,
        en: `/en${path}`,
        'x-default': `/bg${path}`,
      },
    },
    openGraph: {
      title,
      description,
      type: 'website',
      locale: locale === 'bg' ? 'bg_BG' : 'en_US',
      siteName: 'BioLabData',
    },
  };
}
