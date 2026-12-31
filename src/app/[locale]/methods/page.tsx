import PageSchema from '@/components/PageSchema';
import { Metadata } from 'next';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { pageMetadata } from '@/lib/seo';
import PageHeader from '@/components/layout/PageHeader';
import { 
  BarChart3, 
  TrendingUp, 
  GitBranch, 
  Percent, 
  Activity, 
  PieChart,
  LineChart,
  Layers
} from 'lucide-react';
import CTASection from '@/components/sections/CTASection';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'methods' });

  return pageMetadata({
    locale,
    path: '/methods',
    title: t('title'),
    description: (await getTranslations({ locale, namespace: 'seo' }))('methods'),
  });
}

export default async function MethodsPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'methods' });

  const methodCategories = [
    {
      icon: BarChart3,
      title: t('categories.descriptive'),
      methods: locale === 'bg' 
        ? ['Средни стойности и медиани', 'Стандартно отклонение', 'Честотни разпределения', 'Percentiles и квартили', 'Графично представяне']
        : ['Means and medians', 'Standard deviation', 'Frequency distributions', 'Percentiles and quartiles', 'Graphical representation'],
    },
    {
      icon: TrendingUp,
      title: t('categories.parametric'),
      methods: locale === 'bg'
        ? ['Student t-test', 'One-way ANOVA', 'Two-way ANOVA', 'Repeated measures ANOVA', 'Post-hoc тестове']
        : ['Student t-test', 'One-way ANOVA', 'Two-way ANOVA', 'Repeated measures ANOVA', 'Post-hoc tests'],
    },
    {
      icon: GitBranch,
      title: t('categories.nonparametric'),
      methods: locale === 'bg'
        ? ['Mann-Whitney U тест', 'Wilcoxon signed-rank', 'Kruskal-Wallis тест', 'Friedman тест', 'Chi-square тест']
        : ['Mann-Whitney U test', 'Wilcoxon signed-rank', 'Kruskal-Wallis test', 'Friedman test', 'Chi-square test'],
    },
    {
      icon: Percent,
      title: t('categories.correlation'),
      methods: locale === 'bg'
        ? ['Pearson корелация', 'Spearman корелация', 'Partial корелация', 'Point-biserial', 'Cramer\'s V']
        : ['Pearson correlation', 'Spearman correlation', 'Partial correlation', 'Point-biserial', 'Cramer\'s V'],
    },
    {
      icon: LineChart,
      title: t('categories.regression'),
      methods: locale === 'bg'
        ? ['Линейна регресия', 'Множествена регресия', 'Логистична регресия', 'Полиномна регресия', 'Ridge/Lasso регресия']
        : ['Linear regression', 'Multiple regression', 'Logistic regression', 'Polynomial regression', 'Ridge/Lasso regression'],
    },
    {
      icon: Activity,
      title: t('categories.survival'),
      methods: locale === 'bg'
        ? ['Kaplan-Meier анализ', 'Cox regression', 'Log-rank тест', 'Hazard ratios', 'Survival криви']
        : ['Kaplan-Meier analysis', 'Cox regression', 'Log-rank test', 'Hazard ratios', 'Survival curves'],
    },
    {
      icon: PieChart,
      title: locale === 'bg' ? 'Диагностични тестове' : 'Diagnostic Tests',
      methods: locale === 'bg'
        ? ['ROC анализ', 'Sensitivity/Specificity', 'AUC изчисление', 'Positive/Negative predictive value', 'Likelihood ratios']
        : ['ROC analysis', 'Sensitivity/Specificity', 'AUC calculation', 'Positive/Negative predictive value', 'Likelihood ratios'],
    },
    {
      icon: Layers,
      title: t('categories.advanced'),
      methods: locale === 'bg'
        ? ['Meta-анализ', 'Mixed effects модели', 'Factor анализ', 'Cluster анализ', 'Machine learning']
        : ['Meta-analysis', 'Mixed effects models', 'Factor analysis', 'Cluster analysis', 'Machine learning'],
    },
  ];

  return (
    <>
      <PageSchema locale={locale} page="methods" />
      <PageHeader title={t('title')} subtitle={t('subtitle')} />

      {/* Methods Grid */}
      <section className="py-16 lg:py-24">
        <div className="container-custom">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {methodCategories.map((category, index) => (
              <div key={index} className="card p-6">
                <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mb-5">
                  <category.icon className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-semibold text-neutral-900 mb-4">
                  {category.title}
                </h2>
                <ul className="space-y-2">
                  {category.methods.map((method, i) => (
                    <li key={i} className="text-sm text-neutral-600 flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-neutral-400 mt-2.5 flex-shrink-0" />
                      {method}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="pb-16 lg:pb-24">
        <div className="container-custom">
          <div className="max-w-2xl border-t border-neutral-200 pt-10">
            <h2 className="text-2xl font-semibold text-neutral-900 mb-3">
              {locale === 'bg' 
                ? 'Нуждаете се от метод, който не е в списъка?' 
                : 'Need a method not listed here?'}
            </h2>
            <p className="text-neutral-600 mb-6">
              {locale === 'bg'
                ? 'Ние работим с широк спектър от статистически методи. Свържете се с нас, за да обсъдим вашите специфични нужди.'
                : 'We work with a wide range of statistical methods. Contact us to discuss your specific needs.'}
            </p>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
