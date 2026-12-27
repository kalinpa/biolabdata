'use client';

import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { GraduationCap, FileText, Activity, MessageCircle, Building2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ServicesSection({ showHeader = true }: { showHeader?: boolean }) {
  const t = useTranslations('services');
  const locale = useLocale();

  const featured = {
    icon: GraduationCap,
    title: t('academic.title'),
    desc: t('academic.desc'),
    features: t.raw('academic.features') as string[],
  };

  const services = [
    { icon: FileText, key: 'publications', page: 'publication-statistics' },
    { icon: Activity, key: 'clinical', page: 'clinical-statistics' },
    { icon: MessageCircle, key: 'consulting', page: 'spss-analysis' },
    { icon: Building2, key: 'corporate', page: '' },
  ].map((s) => ({
    href: s.page ? `/${locale}/services/${s.page}` : `/${locale}/contact`,
    icon: s.icon,
    title: t(`${s.key}.title`),
    desc: t(`${s.key}.desc`),
    features: t.raw(`${s.key}.features`) as string[],
  }));

  // Card titles sit under the section h2 on the homepage, directly under the page h1 on /services
  const CardHeading = showHeader ? 'h3' : 'h2';

  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-custom">
        {showHeader && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
        >
          <div>
            <h2 className="text-3xl md:text-[2.75rem] font-semibold text-neutral-900 leading-[1.1] tracking-[-0.02em]">
              {t('title')}
            </h2>
            <p className="mt-4 text-lg text-neutral-600 max-w-xl">{t('subtitle')}</p>
          </div>
          <Link href={`/${locale}/services`} className="btn-secondary self-start md:self-auto">
            {locale === 'bg' ? 'Всички услуги' : 'All services'}
          </Link>
        </motion.div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative lg:row-span-2 rounded-2xl bg-primary-950 text-white p-8 lg:p-10 flex flex-col overflow-hidden"
          >
            <div className="absolute inset-0 grid-pattern opacity-[0.07]" />
            <div className="relative flex-1">
              <div className="w-12 h-12 rounded-xl bg-white/10 text-white flex items-center justify-center mb-8">
                <featured.icon className="w-6 h-6" />
              </div>
              <CardHeading className="text-2xl font-semibold mb-3">{featured.title}</CardHeading>
              <p className="text-primary-100/80 mb-8 leading-relaxed">{featured.desc}</p>
              <ul className="flex flex-wrap gap-2">
                {featured.features.map((f) => (
                  <li key={f} className="px-3 py-1.5 rounded-full bg-white/10 text-sm text-primary-50">{f}</li>
                ))}
              </ul>
            </div>
            <Link
              href={`/${locale}/contact`}
              className="relative mt-10 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-primary-950 font-medium hover:bg-primary-50 transition-colors self-start"
            >
              {t('cta')}
            </Link>
          </motion.div>

          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index + 1) * 0.07 }}
            >
              <Link
                href={service.href}
                className="group card-hover h-full p-7 flex flex-col"
              >
                <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mb-6">
                  <service.icon className="w-5 h-5" />
                </div>
                <CardHeading className="text-lg font-semibold text-neutral-900 mb-2 group-hover:text-primary-700 transition-colors">{service.title}</CardHeading>
                <p className="text-neutral-600 mb-5 leading-relaxed">{service.desc}</p>
                <p className="mt-auto text-sm text-neutral-500">
                  {service.features.slice(0, 3).join(' · ')}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
