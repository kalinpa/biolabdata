import { getPosts } from '@/lib/blog';
import { getServicePages } from '@/lib/services';
import { SITE_URL } from '@/lib/seo';

// Plain-text site guide for AI assistants (https://llmstxt.org)
export const dynamic = 'force-static';

export function GET() {
  const bg = getPosts('bg');
  const en = getPosts('en');
  const lines = [
    '# BioLabData',
    '',
    '> Biostatistics consultancy based in Bulgaria. Statistical analysis for PhD dissertations, master theses, ' +
      'clinical studies and journal publications in medicine and life sciences. Works in Bulgarian and English ' +
      'with SPSS, R, Stata and Excel data. Free first consultation; reply within 24 hours.',
    '',
    '## Services',
    `- [Services](${SITE_URL}/en/services): academic research, scientific publications, clinical data, consulting, corporate`,
    ...getServicePages('en').map((p) => `- [${p.name}](${SITE_URL}/en/services/${p.slug}): ${p.description}`),
    `- [Statistical methods](${SITE_URL}/en/methods): descriptive, parametric and non-parametric tests, regression, survival analysis, ROC, meta-analysis`,
    `- [How we work](${SITE_URL}/en/process): four steps from data to report`,
    `- [Contact](${SITE_URL}/en/contact): request a quote`,
    '',
    '## Free tools',
    `- [Sample size calculator](${SITE_URL}/en/tools/sample-size): surveys (Cochran), two means (exact t-test power, matches G*Power), two proportions, correlation; dropout adjustment and ready-made methods text`,
    `- [Калкулатор за размер на извадката](${SITE_URL}/bg/tools/sample-size): анкета, t-тест, два дяла, корелация; на български`,
    `- [Which statistical test should I use?](${SITE_URL}/en/tools/statistical-test): interactive test selector (20 tests: t-tests, ANOVA, non-parametric, chi-square, McNemar, correlation, regression, survival) with assumptions, SPSS menu paths, R code and reporting templates`,
    `- [Кой статистически тест да избера?](${SITE_URL}/bg/tools/statistical-test): интерактивен помощник за избор на тест, с условия, меню в SPSS, код в R и шаблон за докладване; на български`,
    '',
    '## Articles (English)',
    ...en.map((p) => `- [${p.title}](${SITE_URL}/en/blog/${p.slug}): ${p.description}`),
    '',
    '## Услуги (български)',
    ...getServicePages('bg').map((p) => `- [${p.name}](${SITE_URL}/bg/services/${p.slug}): ${p.description}`),
    '',
    '## Статии (български)',
    ...bg.map((p) => `- [${p.title}](${SITE_URL}/bg/blog/${p.slug}): ${p.description}`),
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
