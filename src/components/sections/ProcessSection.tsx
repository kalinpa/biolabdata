'use client';

import { useTranslations } from 'next-intl';
import { Upload, MessageSquare, BarChart2, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProcessSection({ showHeader = true }: { showHeader?: boolean }) {
  const t = useTranslations('process');

  const steps = [
    { icon: Upload, key: 'step1' },
    { icon: MessageSquare, key: 'step2' },
    { icon: BarChart2, key: 'step3' },
    { icon: CheckCircle, key: 'step4' },
  ].map((s) => ({ icon: s.icon, title: t(`steps.${s.key}.title`), desc: t(`steps.${s.key}.desc`) }));

  // Step titles sit under the section h2 on the homepage, directly under the page h1 on /process
  const StepHeading = showHeader ? 'h3' : 'h2';

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {showHeader && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-14"
        >
          <h2 className="text-3xl md:text-[2.75rem] font-semibold text-neutral-900 leading-[1.1] tracking-[-0.02em]">
            {t('title')}
          </h2>
          <p className="mt-4 text-lg text-neutral-600">{t('subtitle')}</p>
        </motion.div>
        )}

        <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step, index) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="rounded-2xl border border-neutral-200 p-7"
            >
              <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mb-8">
                <step.icon className="w-5 h-5" />
              </div>
              <StepHeading className="text-lg font-semibold text-neutral-900 mb-2">{step.title}</StepHeading>
              <p className="text-neutral-600 leading-relaxed">{step.desc}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
