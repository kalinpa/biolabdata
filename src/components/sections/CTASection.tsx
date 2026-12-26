'use client';

import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CTASection() {
  const t = useTranslations('cta');
  const locale = useLocale();
  const isBg = locale === 'bg';

  return (
    <section className="pb-20 md:pb-28 bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl bg-primary-950 px-8 py-14 md:px-16 md:py-20"
        >
          <div className="absolute inset-0 grid-pattern opacity-[0.07]" />
          <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full bg-accent-500/25 blur-3xl" />
          <div className="absolute -top-32 right-0 w-96 h-96 rounded-full bg-primary-500/30 blur-3xl" />

          <div className="relative grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-semibold text-white leading-[1.1] tracking-[-0.02em]">
                {t('title')}
              </h2>
              <p className="mt-4 text-lg text-primary-100/80 max-w-xl">{t('subtitle')}</p>
            </div>
            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 lg:items-end xl:items-center lg:justify-end">
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white text-primary-950 font-medium rounded-xl hover:bg-primary-50 transition-colors"
              >
                {t('button')}
                <ArrowRight className="w-5 h-5" />
              </Link>
              <span className="text-sm text-primary-100/70 sm:self-center">
                {isBg ? 'Отговор до 24 часа' : 'Reply within 24 hours'}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
