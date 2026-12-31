import { getTranslations } from 'next-intl/server';
import JsonLd from './JsonLd';
import { webPageSchema } from '@/lib/schema';

type PageKey = 'services' | 'methods' | 'about' | 'blog' | 'contact' | 'process' | 'privacy' | 'terms';

const TYPES: Partial<Record<PageKey, 'AboutPage' | 'ContactPage' | 'CollectionPage'>> = {
  about: 'AboutPage',
  contact: 'ContactPage',
  blog: 'CollectionPage',
};

/** WebPage JSON-LD for a static page, linked to the site and publisher. */
export default async function PageSchema({
  locale,
  page,
}: {
  locale: string;
  page: PageKey;
}) {
  const t = await getTranslations({ locale, namespace: 'seo' });
  const isBg = locale === 'bg';
  const name =
    page === 'privacy'
      ? isBg ? 'Политика за поверителност' : 'Privacy Policy'
      : page === 'terms'
        ? isBg ? 'Условия за ползване' : 'Terms of Service'
        : (await getTranslations({ locale, namespace: page }))('title');
  return (
    <JsonLd
      data={webPageSchema({ locale, path: `/${page}`, name, description: t(page), type: TYPES[page] ?? 'WebPage' })}
    />
  );
}
