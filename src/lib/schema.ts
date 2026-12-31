import { SITE_URL } from './seo';

// Stable identifiers so every page's JSON-LD points at the same
// Organization and WebSite nodes instead of describing them anew.
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const orgRef = { '@id': ORG_ID };
export const websiteRef = { '@id': WEBSITE_ID };

/** Site-wide nodes, emitted once per page from the locale layout. */
export function siteSchema(locale: string) {
  const isBg = locale === 'bg';
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': ORG_ID,
        name: 'BioLabData',
        url: SITE_URL,
        logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon-192.png`, width: 192, height: 192 },
        image: `${SITE_URL}/og-image.jpg`,
        description: isBg
          ? 'Биостатистически консултации и статистически анализ на данни за дисертации, научни публикации и клинични изследвания.'
          : 'Biostatistics consulting and statistical data analysis for dissertations, scientific publications and clinical research.',
        areaServed: { '@type': 'Country', name: isBg ? 'България' : 'Bulgaria' },
        knowsLanguage: ['bg', 'en'],
        knowsAbout: ['Biostatistics', 'SPSS', 'R', 'Survival analysis', 'Regression analysis', 'Sample size calculation'],
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          url: `${SITE_URL}/${locale}/contact`,
          availableLanguage: ['Bulgarian', 'English'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: SITE_URL,
        name: 'BioLabData',
        inLanguage: ['bg', 'en'],
        publisher: orgRef,
      },
    ],
  };
}

/** A WebPage node tied to the site and publisher. */
export function webPageSchema({
  locale,
  path,
  name,
  description,
  type = 'WebPage',
}: {
  locale: string;
  path: string;
  name: string;
  description?: string;
  type?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';
}) {
  const url = `${SITE_URL}/${locale}${path}`;
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name,
    ...(description ? { description } : {}),
    inLanguage: locale,
    isPartOf: websiteRef,
    publisher: orgRef,
    about: orgRef,
  };
}
