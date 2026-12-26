'use client';

import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { GraduationCap, FileText, Activity, MessageCircle, Building2, ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ServicesSection() {
  const t = useTranslations('services');
  const locale = useLocale();

  const featured = {
    icon: GraduationCap,
    title: t('academic.title'),
    desc: t('academic.desc'),
    features: t.raw('academic.features') as string[],
  };

  const services = [
    { icon: FileText, key: 'publications' },
    { icon: Activity, key: 'clinical' },
    { icon: MessageCircle, key: 'consulting' },
    { icon: Building2, key: 'corporate' },
  ].map((s) => ({
    icon: s.icon,
    title: t(`${s.key}.title`),
    desc: t(`${s.key}.desc`),
    features: t.raw(`${s.key}.features`) as string[],
  }));

  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-custom">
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
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative lg:row-span-2 rounded-2xl bg-primary-950 text-white p-8 lg:p-10 flex flex-col overflow-hidden"
          >
            <div className="absolute inset-0 grid-pattern opacity-[0.07]" />
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-primary-500/30 blur-3xl" />
            <div className="relative flex-1">
              <div className="w-12 h-12 rounded-xl bg-white/10 text-white flex items-center justify-center mb-8">
                <featured.icon className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">{featured.title}</h3>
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
              <ArrowRight className="w-4 h-4" />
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
                href={`/${locale}/contact`}
                className="group card-hover h-full p-7 flex flex-col"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center">
                    <service.icon className="w-5 h-5" />
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-neutral-300 group-hover:text-primary-600 transition-colors" />
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">{service.title}</h3>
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
