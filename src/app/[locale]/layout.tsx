
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, unstable_setRequestLocale } from 'next-intl/server';
import { locales, type Locale } from '@/i18n';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import CookieConsent from '@/components/CookieConsent';
import JsonLd from '@/components/JsonLd';
import { siteSchema } from '@/lib/schema';
import { Metadata } from 'next';
import '@fontsource-variable/onest';
import '@fontsource-variable/jetbrains-mono';

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const isBg = params.locale === 'bg';
  
  return {
    title: {
      default: isBg ? 'BioLabData - Биостатистически консултации' : 'BioLabData - Biostatistics Consulting',
      template: '%s | BioLabData',
    },
    description: isBg 
      ? 'Професионални биостатистически консултации за медицински дисертации и научни изследвания. Статистически анализ, SPSS, R, обработка на данни.'
      : 'Professional biostatistics consulting for medical dissertations and scientific research. Statistical analysis, SPSS, R, data processing.',
    keywords: isBg
      ? ['биостатистика', 'статистически анализ', 'дисертация', 'SPSS', 'медицинска статистика', 'България']
      : ['biostatistics', 'statistical analysis', 'dissertation', 'SPSS', 'medical statistics', 'Bulgaria'],
    authors: [{ name: 'BioLabData' }],
    openGraph: {
      type: 'website',
      locale: isBg ? 'bg_BG' : 'en_US',
      url: `https://biolabdata.com/${params.locale}`,
      siteName: 'BioLabData',
      title: isBg ? 'BioLabData - Биостатистически консултации' : 'BioLabData - Biostatistics Consulting',
      description: isBg 
        ? 'Професионални биостатистически консултации за медицински дисертации и научни изследвания.'
        : 'Professional biostatistics consulting for medical dissertations and scientific research.',
      images: [
        {
          url: 'https://biolabdata.com/og-image.jpg',
          width: 1200,
          height: 630,
          alt: 'BioLabData',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: isBg ? 'BioLabData - Биостатистически консултации' : 'BioLabData - Biostatistics Consulting',
      description: isBg 
        ? 'Професионални биостатистически консултации за медицински дисертации.'
        : 'Professional biostatistics consulting for medical dissertations.',
      images: ['https://biolabdata.com/og-image.jpg'],
    },
    alternates: {
      canonical: `https://biolabdata.com/${params.locale}`,
      languages: {
        'bg': 'https://biolabdata.com/bg',
        'en': 'https://biolabdata.com/en',
      },
    },
  };
}

// Only /bg and /en exist. Any other first segment (e.g. /.well-known/ard.json)
// gets an instant static 404 instead of a server render, which crawlers and
// Lighthouse time out on.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  unstable_setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        {/* Google needs a square favicon of at least 48x48 on the homepage; /favicon.ico is the fallback it also checks */}
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" href="/icon-96.png" type="image/png" sizes="96x96" />
        <link rel="icon" href="/icon-192.png" type="image/png" sizes="192x192" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
        <meta name="google-site-verification" content="7NWWDPUceWJ0tPfV5LGzyfiE06SKcONC-2GftM3jLio" />
      </head>
      <body className="min-h-screen flex flex-col">
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main className="flex-grow pt-20">{children}</main>
          <Footer />
          <CookieConsent />
        </NextIntlClientProvider>
        <GoogleAnalytics />
        <JsonLd data={siteSchema(locale)} />
      </body>
    </html>
  );
}
