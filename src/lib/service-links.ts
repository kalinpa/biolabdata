/**
 * Short names of the service landing pages, for client components (footer)
 * that cannot read content/services from disk. Keep in sync with the
 * `name` field in content/services/<slug>/<locale>.md.
 */
export const SERVICE_LINKS: { slug: string; bg: string; en: string }[] = [
  { slug: 'dissertation-statistics', bg: 'Статистика за дисертация', en: 'Dissertation statistics' },
  { slug: 'spss-analysis', bg: 'Анализ в SPSS и R', en: 'SPSS and R analysis' },
  { slug: 'thesis-statistics', bg: 'Статистика за дипломна работа', en: 'Thesis statistics' },
  { slug: 'publication-statistics', bg: 'Статистика за научна статия', en: 'Statistics for publication' },
  { slug: 'clinical-statistics', bg: 'Биостатистика за клинични изследвания', en: 'Clinical biostatistics' },
];
