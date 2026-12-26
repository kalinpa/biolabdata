'use client';

import { useTranslations } from 'next-intl';
import { Zap, Award, HeadphonesIcon, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FeaturesSection() {
  const t = useTranslations('features');

  const features = [
    { icon: Zap, title: t('speed.title'), desc: t('speed.desc') },
    { icon: Award, title: t('quality.title'), desc: t('quality.desc') },
    { icon: HeadphonesIcon, title: t('support.title'), desc: t('support.desc') },
    { icon: GraduationCap, title: t('expertise.title'), desc: t('expertise.desc') },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid lg:grid-cols-[1fr_1.4fr] gap-6 lg:gap-16 items-end mb-12"
        >
          <h2 className="text-3xl md:text-[2.75rem] font-semibold text-neutral-900 leading-[1.1] tracking-[-0.02em]">
            {t('title')}
          </h2>
          <p className="text-lg text-neutral-600 lg:pb-1.5">{t('subtitle')}</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 rounded-2xl border border-neutral-200 overflow-hidden bg-neutral-200 gap-px">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="bg-white p-7 lg:p-8 group"
            >
              <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mb-10 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
                <feature.icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">{feature.title}</h3>
              <p className="text-neutral-600 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
