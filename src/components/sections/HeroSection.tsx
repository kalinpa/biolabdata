'use client';

import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';

function ResultCard({ isBg }: { isBg: boolean }) {
  return (
    <div className="relative">
      <div className="absolute -inset-6 bg-gradient-to-tr from-primary-200/40 via-accent-200/30 to-transparent rounded-[2rem] blur-2xl" />
      <div className="relative bg-white rounded-2xl border border-neutral-200/80 shadow-xl shadow-primary-900/5 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-neutral-100">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-accent-500" />
            <span className="text-sm font-medium text-neutral-800">
              {isBg ? 'Анализ на преживяемост' : 'Survival analysis'}
            </span>
          </div>
          <span className="font-mono text-xs text-neutral-400">Kaplan–Meier</span>
        </div>

        <div className="px-5 pt-5">
          <svg viewBox="0 0 420 210" className="w-full h-auto" role="img"
            aria-label={isBg ? 'Примерна крива на преживяемост' : 'Example survival curve'}>
            <defs>
              <linearGradient id="km-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#1A61F5" stopOpacity="0.14" />
                <stop offset="1" stopColor="#1A61F5" stopOpacity="0" />
              </linearGradient>
            </defs>
            <g stroke="#E2E8F0" strokeWidth="1">
              <line x1="36" y1="20" x2="410" y2="20" strokeDasharray="3 5" />
              <line x1="36" y1="95" x2="410" y2="95" strokeDasharray="3 5" />
              <line x1="36" y1="170" x2="410" y2="170" />
              <line x1="36" y1="12" x2="36" y2="170" />
            </g>
            <g fontFamily="var(--font-jetbrains)" fontSize="10" fill="#94A3B8">
              <text x="8" y="24">1.0</text>
              <text x="8" y="99">0.5</text>
              <text x="20" y="174">0</text>
              <text x="36" y="190">0</text>
              <text x="150" y="190">12</text>
              <text x="270" y="190">24</text>
              <text x="376" y="190">{isBg ? '36 м.' : '36 mo'}</text>
            </g>
            <path d="M36 20 H82 V30 H124 V41 H166 V54 H210 V61 H252 V76 H298 V83 H344 V94 H410 V170 H36 Z" fill="url(#km-fill)" />
            <path d="M36 20 H82 V30 H124 V41 H166 V54 H210 V61 H252 V76 H298 V83 H344 V94 H410"
              fill="none" stroke="#1A61F5" strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M36 20 H64 V40 H100 V62 H136 V86 H176 V106 H218 V122 H262 V136 H306 V150 H354 V158 H410"
              fill="none" stroke="#09C4B1" strokeWidth="2" strokeDasharray="5 4" strokeLinejoin="round" />
          </svg>
          <div className="flex gap-5 mt-1 mb-4 text-xs text-neutral-500">
            <span className="flex items-center gap-1.5"><span className="w-4 h-0.5 bg-primary-600" />{isBg ? 'Интервенция' : 'Treatment'}</span>
            <span className="flex items-center gap-1.5"><span className="w-4 h-0 border-t-2 border-dashed border-accent-500" />{isBg ? 'Контрола' : 'Control'}</span>
          </div>
        </div>

        <div className="grid grid-cols-3 border-t border-neutral-100 divide-x divide-neutral-100">
          {[
            { k: 'HR (95% CI)', v: '0.54 (0.37–0.79)' },
            { k: 'log-rank p', v: '0.003' },
            { k: 'n', v: '248' },
          ].map((row) => (
            <div key={row.k} className="px-3 sm:px-5 py-3.5">
              <div className="font-mono text-[11px] text-neutral-400">{row.k}</div>
              <div className="mt-0.5 text-xs sm:text-sm font-semibold text-neutral-900 tabular-nums whitespace-nowrap">{row.v}</div>
            </div>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="absolute -left-5 -top-5 hidden sm:flex items-center gap-2.5 bg-white rounded-xl border border-neutral-200/80 shadow-lg shadow-neutral-900/5 px-4 py-3"
      >
        <span className="w-7 h-7 rounded-lg bg-accent-50 text-accent-600 flex items-center justify-center">
          <Check className="w-4 h-4" />
        </span>
        <span className="text-sm font-medium text-neutral-800">
          {isBg ? 'Готово за дисертация и статия' : 'Ready for thesis & journal'}
        </span>
      </motion.div>
    </div>
  );
}

export default function HeroSection() {
  const t = useTranslations('hero');
  const locale = useLocale();
  const isBg = locale === 'bg';

  const stats = [
    { value: '100+', label: isBg ? 'завършени проекта' : 'completed projects' },
    { value: '5–10', label: isBg ? 'работни дни до резултат' : 'working days to results' },
    { value: '98%', label: isBg ? 'доволни клиенти' : 'satisfied clients' },
    { value: '24 ч', label: isBg ? 'до първия отговор' : 'to first reply' },
  ];

  return (
    <section className="relative overflow-hidden hero-bg">
      <div className="absolute inset-0 grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />

      <div className="container-custom relative z-10 pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-14 lg:gap-14 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 pl-1.5 pr-4 py-1.5 bg-white/80 backdrop-blur border border-neutral-200 rounded-full mb-7"
            >
              <span className="px-2 py-0.5 rounded-full bg-accent-50 text-accent-700 text-xs font-semibold whitespace-nowrap">24 ч</span>
              <span className="text-sm text-neutral-600">
                {isBg ? 'Отговаряме на всяко запитване до един работен ден' : 'We reply to every inquiry within one business day'}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="text-4xl sm:text-5xl lg:text-[3.4rem] xl:text-[3.9rem] font-semibold text-neutral-900 leading-[1.05] tracking-[-0.03em] mb-6"
            >
              {isBg ? (
                <>
                  <span className="text-gradient">Биостатистика</span>
                  <br />
                  за наука и медицина
                </>
              ) : (
                <>
                  <span className="text-gradient">Biostatistics</span>
                  <br />
                  for Science & Medicine
                </>
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="text-lg sm:text-xl text-neutral-600 mb-9 max-w-xl leading-relaxed"
            >
              {t('subtitle')}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <Link href={`/${locale}/contact`} className="btn-primary text-base px-7 py-3.5">
                {t('cta')}
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href={`/${locale}/services`} className="btn-secondary text-base px-7 py-3.5">
                {t('secondary')}
              </Link>
            </motion.div>

            <p className="mt-5 text-sm text-neutral-500">
              {isBg ? 'Безплатна консултация · SPSS, R, Stata, Excel · BG и EN' : 'Free consultation · SPSS, R, Stata, Excel · BG & EN'}
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:pl-4"
          >
            <ResultCard isBg={isBg} />
          </motion.div>
        </div>

        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-20 grid grid-cols-2 lg:grid-cols-4 bg-white/70 backdrop-blur rounded-2xl border border-neutral-200/80 divide-neutral-200/80 lg:divide-x [&>div:nth-child(-n+2)]:border-b lg:[&>div:nth-child(-n+2)]:border-b-0 [&>div]:border-neutral-200/80"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="px-6 py-6">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="text-3xl md:text-4xl font-semibold text-neutral-900 tracking-tight tabular-nums">{stat.value}</dd>
              <dd className="mt-1 text-sm text-neutral-500">{stat.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
