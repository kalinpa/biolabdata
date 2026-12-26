import type { Metadata } from 'next';

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://biolabdata.com';

const OG_IMAGE = {
  url: `${SITE_URL}/og-image.jpg`,
  width: 1200,
  height: 630,
  alt: 'BioLabData',
};

// Per-page metadata: its own canonical URL, hreflang alternates and
// OpenGraph data. Without this every page inherits the layout's canonical,
// which points at the home page and tells Google all pages are duplicates.
//
// `title` is the bare page title: the layout's template adds " | BioLabData".
export function pageMetadata({
  locale,
  path,
  title,
  description,
  absoluteTitle = false,
  type = 'website',
  image,
}: {
  locale: string;
  path: string;
  title: string;
  description?: string;
  absoluteTitle?: boolean;
  type?: 'website' | 'article';
  image?: string | null;
}): Metadata {
  const url = `${SITE_URL}/${locale}${path}`;
  const ogTitle = absoluteTitle ? title : `${title} | BioLabData`;
  const images = image ? [{ url: image }] : [OG_IMAGE];

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      languages: {
        bg: `${SITE_URL}/bg${path}`,
        en: `${SITE_URL}/en${path}`,
        'x-default': `${SITE_URL}/bg${path}`,
      },
    },
    openGraph: {
      type,
      locale: locale === 'bg' ? 'bg_BG' : 'en_US',
      url,
      siteName: 'BioLabData',
      title: ogTitle,
      description,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description,
      images: images.map((i) => i.url),
    },
  };
}
