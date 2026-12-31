import PageSchema from '@/components/PageSchema';
import { Metadata } from 'next';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { pageMetadata } from '@/lib/seo';
import PageHeader from '@/components/layout/PageHeader';
import { Mail, Clock, MapPin } from 'lucide-react';
import ContactForm from '@/components/forms/ContactForm';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'contact' });

  return pageMetadata({
    locale,
    path: '/contact',
    title: t('title'),
    description: (await getTranslations({ locale, namespace: 'seo' }))('contact'),
  });
}

export default async function ContactPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'contact' });

  const contactInfo = [
    {
      icon: Mail,
      label: t('info.email'),
      value: 'contact@biolabdata.com',
      href: 'mailto:contact@biolabdata.com',
    },
    {
      icon: Clock,
      label: locale === 'bg' ? 'Време за отговор' : 'Response time',
      value: locale === 'bg' ? 'До 24 часа' : 'Within 24 hours',
      href: null,
    },
    {
      icon: MapPin,
      label: locale === 'bg' ? 'Локация' : 'Location',
      value: locale === 'bg' ? 'България' : 'Bulgaria',
      href: null,
    },
  ];

  return (
    <>
      <PageSchema locale={locale} page="contact" />
      <PageHeader title={t('title')} subtitle={t('subtitle')} />

      {/* Contact Section */}
      <section className="py-16 lg:py-20">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-10 lg:gap-14">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <h2 className="text-2xl font-semibold text-neutral-900 mb-6">
                {t('info.title')}
              </h2>
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-neutral-500 mb-1">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-neutral-900 font-medium hover:text-primary-600 transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-neutral-900 font-medium">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Trust indicators */}
              <div className="mt-10 p-6 rounded-2xl border border-neutral-200">
                <h3 className="font-semibold text-neutral-900 mb-4">
                  {locale === 'bg' ? 'Защо да ни изберете' : 'Why choose us'}
                </h3>
                <ul className="space-y-3 text-sm text-neutral-600">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary-600 rounded-full flex-shrink-0" />
                    {locale === 'bg' ? 'Безплатна първоначална консултация' : 'Free initial consultation'}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary-600 rounded-full flex-shrink-0" />
                    {locale === 'bg' ? 'Бърз отговор до 24 часа' : 'Fast response within 24 hours'}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary-600 rounded-full flex-shrink-0" />
                    {locale === 'bg' ? 'Индивидуален подход' : 'Individual approach'}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary-600 rounded-full flex-shrink-0" />
                    {locale === 'bg' ? 'Гаранция за качество' : 'Quality guarantee'}
                  </li>
                </ul>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="card p-6 sm:p-8 md:p-10">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
