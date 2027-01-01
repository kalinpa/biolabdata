// Decision tree for the "Which statistical test?" tool (/tools/statistical-test).
// Kept consistent with the article content/blog/how-to-choose-statistical-test.

export type Loc = { bg: string; en: string };

export type Option = {
  label: Loc;
  hint?: Loc;
  /** Next question id, or "L:<resultId>" for a result; "L:<id>?" = normality unknown. */
  next: string;
};

export type Question = { id: string; q: Loc; hint?: Loc; options: Option[] };

export type Result = {
  id: string;
  name: Loc;
  when: Loc;
  assumptions: Loc[];
  effect: Loc;
  spss: Loc;
  r: string;
  report: Loc;
  /** Alternative result when assumptions fail (or the parametric one) */
  alt?: { id: string; why: Loc };
  service: string;
  blog: string[];
  /** Show the sample size calculator link */
  sampleSize?: boolean;
};

const yesNoUnsure = (yes: string, no: string): Option[] => [
  {
    label: { bg: 'Да, приблизително нормално', en: 'Yes, roughly normal' },
    hint: { bg: 'Хистограмата е камбановидна, без силни отклонения', en: 'The histogram is bell-shaped, no extreme outliers' },
    next: `L:${yes}`,
  },
  {
    label: { bg: 'Не, силно изкривено или с отклонения', en: 'No, strongly skewed or with outliers' },
    hint: { bg: 'Или много малки групи (под ~15)', en: 'Or very small groups (under ~15)' },
    next: `L:${no}`,
  },
  { label: { bg: 'Не знам', en: "I don't know" }, next: `L:${yes}?` },
];

export const START = 'goal';

export const QUESTIONS: Record<string, Question> = {
  goal: {
    id: 'goal',
    q: { bg: 'Каква е целта на анализа?', en: 'What is the aim of the analysis?' },
    options: [
      {
        label: { bg: 'Сравнявам групи', en: 'Compare groups' },
        hint: { bg: 'Напр. лечение и контрола, мъже и жени, преди и след', en: 'E.g. treatment vs control, men vs women, before vs after' },
        next: 'c_outcome',
      },
      {
        label: { bg: 'Търся връзка между две променливи', en: 'Look for a relationship between two variables' },
        hint: { bg: 'Напр. възраст и кръвно налягане, пол и предпочитание', en: 'E.g. age and blood pressure, sex and preference' },
        next: 'r_types',
      },
      {
        label: { bg: 'Прогнозирам резултат от няколко фактора', en: 'Predict an outcome from several factors' },
        hint: { bg: 'Или контролирам за други фактори (регресия)', en: 'Or adjust for other factors (regression)' },
        next: 'p_outcome',
      },
    ],
  },
  c_outcome: {
    id: 'c_outcome',
    q: { bg: 'Какъв е резултатът, който сравнявате?', en: 'What kind of outcome are you comparing?' },
    hint: { bg: 'Зависимата променлива', en: 'The dependent variable' },
    options: [
      { label: { bg: 'Количествен (непрекъснат)', en: 'Quantitative (continuous)' }, hint: { bg: 'Тегло, налягане, точки от тест, възраст', en: 'Weight, blood pressure, test score, age' }, next: 'c_cont_groups' },
      { label: { bg: 'Порядков (скала)', en: 'Ordinal (scale)' }, hint: { bg: 'Скала на болката 0–10, Ликерт, степен', en: 'Pain scale 0–10, Likert item, grade' }, next: 'c_ord_groups' },
      { label: { bg: 'Категориен (да/не, категории)', en: 'Categorical (yes/no, categories)' }, hint: { bg: 'Наличие на усложнение, отговор „да/не“', en: 'Complication present, yes/no answer' }, next: 'c_cat_design' },
      { label: { bg: 'Време до събитие', en: 'Time to event' }, hint: { bg: 'Преживяемост, време до рецидив', en: 'Survival, time to relapse' }, next: 'L:km_logrank' },
    ],
  },
  c_cont_groups: {
    id: 'c_cont_groups',
    q: { bg: 'Колко групи (или измервания) сравнявате?', en: 'How many groups (or measurements) are you comparing?' },
    options: [
      { label: { bg: 'Две', en: 'Two' }, next: 'c_cont2_design' },
      { label: { bg: 'Три или повече', en: 'Three or more' }, next: 'c_cont3_design' },
    ],
  },
  c_cont2_design: {
    id: 'c_cont2_design',
    q: { bg: 'Групите независими ли са?', en: 'Are the groups independent?' },
    options: [
      { label: { bg: 'Независими', en: 'Independent' }, hint: { bg: 'Различни хора във всяка група', en: 'Different people in each group' }, next: 'c_cont2i_normal' },
      { label: { bg: 'Свързани', en: 'Related (paired)' }, hint: { bg: 'Едни и същи хора преди и след, или двойки', en: 'The same people before and after, or matched pairs' }, next: 'c_cont2p_normal' },
    ],
  },
  c_cont2i_normal: {
    id: 'c_cont2i_normal',
    q: { bg: 'Разпределението в групите близо ли е до нормалното?', en: 'Is the distribution in each group close to normal?' },
    hint: { bg: 'Погледнете хистограмата за всяка група поотделно', en: 'Look at the histogram of each group separately' },
    options: yesNoUnsure('welch_t', 'mann_whitney'),
  },
  c_cont2p_normal: {
    id: 'c_cont2p_normal',
    q: { bg: 'Разликите (след минус преди) близо ли са до нормалното разпределение?', en: 'Are the differences (after minus before) close to normal?' },
    options: yesNoUnsure('paired_t', 'wilcoxon'),
  },
  c_cont3_design: {
    id: 'c_cont3_design',
    q: { bg: 'Групите независими ли са?', en: 'Are the groups independent?' },
    options: [
      { label: { bg: 'Независими', en: 'Independent' }, hint: { bg: 'Различни хора във всяка група', en: 'Different people in each group' }, next: 'c_cont3i_normal' },
      { label: { bg: 'Свързани', en: 'Related (repeated)' }, hint: { bg: 'Едни и същи хора, измерени 3+ пъти', en: 'The same people measured 3+ times' }, next: 'c_cont3p_normal' },
    ],
  },
  c_cont3i_normal: {
    id: 'c_cont3i_normal',
    q: { bg: 'Разпределението в групите близо ли е до нормалното?', en: 'Is the distribution in each group close to normal?' },
    options: yesNoUnsure('anova', 'kruskal'),
  },
  c_cont3p_normal: {
    id: 'c_cont3p_normal',
    q: { bg: 'Разпределението при всяко измерване близо ли е до нормалното?', en: 'Is the distribution at each measurement close to normal?' },
    options: yesNoUnsure('rm_anova', 'friedman'),
  },
  c_ord_groups: {
    id: 'c_ord_groups',
    q: { bg: 'Колко групи (или измервания) сравнявате?', en: 'How many groups (or measurements) are you comparing?' },
    options: [
      { label: { bg: 'Две', en: 'Two' }, next: 'c_ord2_design' },
      { label: { bg: 'Три или повече', en: 'Three or more' }, next: 'c_ord3_design' },
    ],
  },
  c_ord2_design: {
    id: 'c_ord2_design',
    q: { bg: 'Групите независими ли са?', en: 'Are the groups independent?' },
    options: [
      { label: { bg: 'Независими', en: 'Independent' }, next: 'L:mann_whitney' },
      { label: { bg: 'Свързани (преди и след)', en: 'Related (before and after)' }, next: 'L:wilcoxon' },
    ],
  },
  c_ord3_design: {
    id: 'c_ord3_design',
    q: { bg: 'Групите независими ли са?', en: 'Are the groups independent?' },
    options: [
      { label: { bg: 'Независими', en: 'Independent' }, next: 'L:kruskal' },
      { label: { bg: 'Свързани (повторни измервания)', en: 'Related (repeated measures)' }, next: 'L:friedman' },
    ],
  },
  c_cat_design: {
    id: 'c_cat_design',
    q: { bg: 'Групите независими ли са?', en: 'Are the groups independent?' },
    options: [
      { label: { bg: 'Независими', en: 'Independent' }, hint: { bg: 'Различни хора във всяка група', en: 'Different people in each group' }, next: 'L:chi_square' },
      { label: { bg: 'Свързани', en: 'Related' }, hint: { bg: 'Едни и същи хора, отговор „да/не“ при всяко измерване', en: 'The same people, a yes/no answer at each measurement' }, next: 'c_catp_groups' },
    ],
  },
  c_catp_groups: {
    id: 'c_catp_groups',
    q: { bg: 'Колко измервания имате?', en: 'How many measurements do you have?' },
    options: [
      { label: { bg: 'Две (преди и след)', en: 'Two (before and after)' }, next: 'L:mcnemar' },
      { label: { bg: 'Три или повече', en: 'Three or more' }, next: 'L:cochran_q' },
    ],
  },
  r_types: {
    id: 'r_types',
    q: { bg: 'Какви са двете променливи?', en: 'What kind of variables are the two?' },
    options: [
      { label: { bg: 'И двете количествени', en: 'Both quantitative' }, hint: { bg: 'Напр. възраст и холестерол', en: 'E.g. age and cholesterol' }, next: 'r_cont_normal' },
      { label: { bg: 'Поне едната е порядкова', en: 'At least one is ordinal' }, hint: { bg: 'Напр. скала на Ликерт и възраст', en: 'E.g. a Likert item and age' }, next: 'L:spearman' },
      { label: { bg: 'И двете категорийни', en: 'Both categorical' }, hint: { bg: 'Напр. пол и тютюнопушене (да/не)', en: 'E.g. sex and smoking (yes/no)' }, next: 'L:chi_square' },
      { label: { bg: 'Една количествена и една с две категории', en: 'One quantitative and one with two categories' }, hint: { bg: 'Това всъщност е сравнение на две групи', en: 'This is really a comparison of two groups' }, next: 'c_cont2i_normal' },
    ],
  },
  r_cont_normal: {
    id: 'r_cont_normal',
    q: { bg: 'Двете променливи близо ли са до нормалното разпределение и връзката линейна ли е?', en: 'Are both variables close to normal and is the relationship linear?' },
    hint: { bg: 'Погледнете диаграмата на разсейване', en: 'Look at the scatter plot' },
    options: yesNoUnsure('pearson', 'spearman'),
  },
  p_outcome: {
    id: 'p_outcome',
    q: { bg: 'Какъв е резултатът, който прогнозирате?', en: 'What kind of outcome are you predicting?' },
    options: [
      { label: { bg: 'Количествен (непрекъснат)', en: 'Quantitative (continuous)' }, next: 'L:linear_reg' },
      { label: { bg: 'Две категории (да/не)', en: 'Two categories (yes/no)' }, next: 'L:logistic_reg' },
      { label: { bg: 'Подредени категории', en: 'Ordered categories' }, hint: { bg: 'Напр. лека / средна / тежка степен', en: 'E.g. mild / moderate / severe' }, next: 'L:ordinal_reg' },
      { label: { bg: 'Три или повече неподредени категории', en: 'Three or more unordered categories' }, next: 'L:multinomial_reg' },
      { label: { bg: 'Брой събития', en: 'Count of events' }, hint: { bg: 'Брой хоспитализации, брой пристъпи', en: 'Number of admissions, number of attacks' }, next: 'L:poisson_reg' },
      { label: { bg: 'Време до събитие', en: 'Time to event' }, next: 'L:cox_reg' },
    ],
  },
};

const NP = 'Analyze > Nonparametric Tests > Legacy Dialogs';

export const RESULTS: Record<string, Result> = {
  welch_t: {
    id: 'welch_t',
    name: { bg: 't-тест за независими извадки (на Welch)', en: 'Independent-samples t-test (Welch)' },
    when: { bg: 'Сравнява средните стойности на две независими групи. Вариантът на Welch не изисква равни дисперсии и е добър избор по подразбиране.', en: 'Compares the means of two independent groups. The Welch version does not assume equal variances and is a good default.' },
    assumptions: [
      { bg: 'Независими наблюдения', en: 'Independent observations' },
      { bg: 'Приблизително нормално разпределение във всяка група (при над ~30 на група t-тестът е устойчив)', en: 'Roughly normal distribution in each group (with more than ~30 per group the t-test is robust)' },
    ],
    effect: { bg: 'd на Cohen с 95% доверителен интервал', en: "Cohen's d with a 95% confidence interval" },
    spss: { bg: 'Analyze > Compare Means > Independent-Samples T Test. Четете реда „Equal variances not assumed“ (Welch).', en: 'Analyze > Compare Means > Independent-Samples T Test. Read the "Equal variances not assumed" row (Welch).' },
    r: 't.test(y ~ group, data = d)  # Welch (default)',
    report: { bg: 'Група А (M = …, SD = …) и група Б (M = …, SD = …): t(df) = …, p = …, d = … [95% ДИ … до …].', en: 'Group A (M = …, SD = …) and group B (M = …, SD = …): t(df) = …, p = …, d = … [95% CI … to …].' },
    alt: { id: 'mann_whitney', why: { bg: 'ако данните са силно изкривени, с отклонения или групите са много малки', en: 'if the data are strongly skewed, have outliers or the groups are very small' } },
    service: 'spss-analysis',
    blog: ['how-to-choose-statistical-test', 'p-value-interpretation'],
    sampleSize: true,
  },
  mann_whitney: {
    id: 'mann_whitney',
    name: { bg: 'Тест на Mann-Whitney U', en: 'Mann-Whitney U test' },
    when: { bg: 'Непараметрично сравнение на две независими групи. Подходящ за порядкови скали и за изкривени количествени данни.', en: 'Non-parametric comparison of two independent groups. Suitable for ordinal scales and skewed quantitative data.' },
    assumptions: [
      { bg: 'Независими наблюдения', en: 'Independent observations' },
      { bg: 'Резултатът е поне порядков', en: 'The outcome is at least ordinal' },
    ],
    effect: { bg: 'r = z / √N или вероятност за превъзходство; докладвайте медиани и интерквартилен размах', en: 'r = z / √N or the probability of superiority; report medians and interquartile ranges' },
    spss: { bg: `${NP} > 2 Independent Samples (Mann-Whitney U)`, en: `${NP} > 2 Independent Samples (Mann-Whitney U)` },
    r: 'wilcox.test(y ~ group, data = d)',
    report: { bg: 'Група А (Mdn = …, IQR … до …) и група Б (Mdn = …, IQR … до …): U = …, z = …, p = …, r = ….', en: 'Group A (Mdn = …, IQR … to …) and group B (Mdn = …, IQR … to …): U = …, z = …, p = …, r = ….' },
    alt: { id: 'welch_t', why: { bg: 'ако резултатът е количествен и разпределението е близо до нормалното', en: 'if the outcome is quantitative and roughly normal' } },
    service: 'spss-analysis',
    blog: ['how-to-choose-statistical-test', 'survey-analysis-spss'],
  },
  paired_t: {
    id: 'paired_t',
    name: { bg: 't-тест за свързани извадки', en: 'Paired-samples t-test' },
    when: { bg: 'Сравнява две измервания при едни и същи хора (преди и след) или при двойки.', en: 'Compares two measurements in the same people (before and after) or in matched pairs.' },
    assumptions: [
      { bg: 'Двойките са независими една от друга', en: 'Pairs are independent of each other' },
      { bg: 'Разликите са приблизително нормално разпределени', en: 'The differences are roughly normally distributed' },
    ],
    effect: { bg: 'dz (средна разлика / SD на разликите) с 95% доверителен интервал', en: 'dz (mean difference / SD of differences) with a 95% confidence interval' },
    spss: { bg: 'Analyze > Compare Means > Paired-Samples T Test', en: 'Analyze > Compare Means > Paired-Samples T Test' },
    r: 't.test(d$after, d$before, paired = TRUE)',
    report: { bg: 'Преди (M = …, SD = …) и след (M = …, SD = …): средна разлика … [95% ДИ … до …], t(df) = …, p = …, dz = ….', en: 'Before (M = …, SD = …) and after (M = …, SD = …): mean difference … [95% CI … to …], t(df) = …, p = …, dz = ….' },
    alt: { id: 'wilcoxon', why: { bg: 'ако разликите са силно изкривени или двойките са много малко', en: 'if the differences are strongly skewed or there are very few pairs' } },
    service: 'dissertation-statistics',
    blog: ['how-to-choose-statistical-test', 'p-value-interpretation'],
    sampleSize: true,
  },
  wilcoxon: {
    id: 'wilcoxon',
    name: { bg: 'Тест на Wilcoxon за двойки (signed-rank)', en: 'Wilcoxon signed-rank test' },
    when: { bg: 'Непараметрично сравнение на две свързани измервания (преди и след) при порядкови или изкривени данни.', en: 'Non-parametric comparison of two related measurements (before and after) with ordinal or skewed data.' },
    assumptions: [
      { bg: 'Двойките са независими една от друга', en: 'Pairs are independent of each other' },
      { bg: 'Резултатът е поне порядков', en: 'The outcome is at least ordinal' },
    ],
    effect: { bg: 'r = z / √N (N = брой двойки); докладвайте медианите', en: 'r = z / √N (N = number of pairs); report the medians' },
    spss: { bg: `${NP} > 2 Related Samples (Wilcoxon)`, en: `${NP} > 2 Related Samples (Wilcoxon)` },
    r: 'wilcox.test(d$after, d$before, paired = TRUE)',
    report: { bg: 'Преди (Mdn = …) и след (Mdn = …): z = …, p = …, r = ….', en: 'Before (Mdn = …) and after (Mdn = …): z = …, p = …, r = ….' },
    alt: { id: 'paired_t', why: { bg: 'ако разликите са количествени и близо до нормалното разпределение', en: 'if the differences are quantitative and roughly normal' } },
    service: 'dissertation-statistics',
    blog: ['how-to-choose-statistical-test'],
  },
  anova: {
    id: 'anova',
    name: { bg: 'Еднофакторен дисперсионен анализ (ANOVA)', en: 'One-way ANOVA' },
    when: { bg: 'Сравнява средните на три или повече независими групи с един тест, вместо много t-тестове. При различни дисперсии използвайте ANOVA на Welch.', en: 'Compares the means of three or more independent groups in one test instead of many t-tests. With unequal variances use Welch ANOVA.' },
    assumptions: [
      { bg: 'Независими наблюдения', en: 'Independent observations' },
      { bg: 'Приблизително нормално разпределение в групите (или на остатъците)', en: 'Roughly normal distribution in the groups (or of the residuals)' },
      { bg: 'Сходни дисперсии (иначе ANOVA на Welch и post hoc Games-Howell)', en: 'Similar variances (otherwise Welch ANOVA and Games-Howell post hoc)' },
    ],
    effect: { bg: 'η² или ω²; при сравненията по двойки d на Cohen', en: "η² or ω²; Cohen's d for pairwise comparisons" },
    spss: { bg: 'Analyze > Compare Means > One-Way ANOVA. В Options изберете Welch, в Post Hoc изберете Tukey или Games-Howell.', en: 'Analyze > Compare Means > One-Way ANOVA. In Options tick Welch, in Post Hoc choose Tukey or Games-Howell.' },
    r: 'oneway.test(y ~ group, data = d)  # Welch ANOVA\nsummary(aov(y ~ group, data = d)); TukeyHSD(aov(y ~ group, data = d))',
    report: { bg: 'F(df1, df2) = …, p = …, η² = …. Сравненията по двойки са с post hoc тест на Tukey (или Games-Howell).', en: 'F(df1, df2) = …, p = …, η² = …. Pairwise comparisons used the Tukey (or Games-Howell) post hoc test.' },
    alt: { id: 'kruskal', why: { bg: 'ако данните са силно изкривени или групите са много малки', en: 'if the data are strongly skewed or the groups are very small' } },
    service: 'dissertation-statistics',
    blog: ['how-to-choose-statistical-test', '5-common-statistical-errors'],
  },
  kruskal: {
    id: 'kruskal',
    name: { bg: 'Тест на Kruskal-Wallis', en: 'Kruskal-Wallis test' },
    when: { bg: 'Непараметрично сравнение на три или повече независими групи. Сравненията по двойки правете с теста на Dunn с корекция за множествени сравнения.', en: "Non-parametric comparison of three or more independent groups. Do pairwise comparisons with Dunn's test and a multiple-comparison correction." },
    assumptions: [
      { bg: 'Независими наблюдения', en: 'Independent observations' },
      { bg: 'Резултатът е поне порядков', en: 'The outcome is at least ordinal' },
    ],
    effect: { bg: 'ε² (епсилон квадрат); докладвайте медианите по групи', en: 'ε² (epsilon squared); report medians by group' },
    spss: { bg: `${NP} > K Independent Samples (Kruskal-Wallis H)`, en: `${NP} > K Independent Samples (Kruskal-Wallis H)` },
    r: 'kruskal.test(y ~ group, data = d)',
    report: { bg: 'H(df) = …, p = …, ε² = …; сравнения по двойки с теста на Dunn и корекция на Bonferroni-Holm.', en: "H(df) = …, p = …, ε² = …; pairwise comparisons with Dunn's test and Bonferroni-Holm correction." },
    alt: { id: 'anova', why: { bg: 'ако резултатът е количествен и разпределението е близо до нормалното', en: 'if the outcome is quantitative and roughly normal' } },
    service: 'dissertation-statistics',
    blog: ['how-to-choose-statistical-test'],
  },
  rm_anova: {
    id: 'rm_anova',
    name: { bg: 'ANOVA с повторни измервания', en: 'Repeated-measures ANOVA' },
    when: { bg: 'Сравнява три или повече измервания при едни и същи хора. При липсващи данни или неравни интервали по-добър избор е смесен модел.', en: 'Compares three or more measurements in the same people. With missing data or unequal intervals a mixed model is a better choice.' },
    assumptions: [
      { bg: 'Приблизително нормално разпределение при всяко измерване', en: 'Roughly normal distribution at each measurement' },
      { bg: 'Сферичност (тест на Mauchly; при нарушение корекция на Greenhouse-Geisser)', en: 'Sphericity (Mauchly test; Greenhouse-Geisser correction if violated)' },
    ],
    effect: { bg: 'частично η²', en: 'partial η²' },
    spss: { bg: 'Analyze > General Linear Model > Repeated Measures', en: 'Analyze > General Linear Model > Repeated Measures' },
    r: 'afex::aov_ez("id", "y", d, within = "time")',
    report: { bg: 'F(df1, df2) = …, p = …, частично η² = … (с корекция на Greenhouse-Geisser, ако е нарушена сферичността).', en: 'F(df1, df2) = …, p = …, partial η² = … (Greenhouse-Geisser corrected if sphericity is violated).' },
    alt: { id: 'friedman', why: { bg: 'ако данните са порядкови или силно изкривени', en: 'if the data are ordinal or strongly skewed' } },
    service: 'clinical-statistics',
    blog: ['how-to-choose-statistical-test'],
  },
  friedman: {
    id: 'friedman',
    name: { bg: 'Тест на Friedman', en: 'Friedman test' },
    when: { bg: 'Непараметрично сравнение на три или повече свързани измервания при порядкови или изкривени данни.', en: 'Non-parametric comparison of three or more related measurements with ordinal or skewed data.' },
    assumptions: [
      { bg: 'Едни и същи участници при всички измервания', en: 'The same participants at all measurements' },
      { bg: 'Резултатът е поне порядков', en: 'The outcome is at least ordinal' },
    ],
    effect: { bg: 'W на Kendall', en: "Kendall's W" },
    spss: { bg: `${NP} > K Related Samples (Friedman)`, en: `${NP} > K Related Samples (Friedman)` },
    r: 'friedman.test(y ~ time | id, data = d)',
    report: { bg: 'χ²(df) = …, p = …, W на Kendall = …; сравнения по двойки с тест на Wilcoxon и корекция.', en: "χ²(df) = …, p = …, Kendall's W = …; pairwise Wilcoxon tests with correction." },
    alt: { id: 'rm_anova', why: { bg: 'ако резултатът е количествен и близо до нормалното разпределение', en: 'if the outcome is quantitative and roughly normal' } },
    service: 'dissertation-statistics',
    blog: ['how-to-choose-statistical-test'],
  },
  chi_square: {
    id: 'chi_square',
    name: { bg: 'Хи-квадрат тест (χ²) за независимост', en: 'Chi-square (χ²) test of independence' },
    when: { bg: 'Проверява връзка между две категорийни променливи или сравнява дялове между независими групи. При очаквани честоти под 5 използвайте точния тест на Fisher.', en: "Tests the association between two categorical variables or compares proportions between independent groups. With expected counts below 5 use Fisher's exact test." },
    assumptions: [
      { bg: 'Всеки участник попада само в една клетка', en: 'Each participant falls into one cell only' },
      { bg: 'Очаквани честоти поне 5 в повечето клетки (иначе тест на Fisher)', en: "Expected counts of at least 5 in most cells (otherwise Fisher's test)" },
    ],
    effect: { bg: 'V на Cramér (φ при таблица 2×2); за 2×2 и отношение на шансовете (OR) с 95% ДИ', en: "Cramér's V (φ for a 2×2 table); for 2×2 also the odds ratio (OR) with 95% CI" },
    spss: { bg: 'Analyze > Descriptive Statistics > Crosstabs. В Statistics изберете Chi-square и Phi and Cramer’s V; в Cells изберете Expected и Row или Column %. Fisher се показва автоматично за 2×2.', en: 'Analyze > Descriptive Statistics > Crosstabs. In Statistics tick Chi-square and Phi and Cramer’s V; in Cells tick Expected and row or column %. Fisher is shown automatically for 2×2.' },
    r: 'chisq.test(table(d$a, d$b))\nfisher.test(table(d$a, d$b))  # small expected counts',
    report: { bg: 'χ²(df, N = …) = …, p = …, V на Cramér = …. Докладвайте и броя и процента във всяка група.', en: "χ²(df, N = …) = …, p = …, Cramér's V = …. Also report the count and percentage in each group." },
    service: 'thesis-statistics',
    blog: ['survey-analysis-spss', 'how-to-choose-statistical-test'],
    sampleSize: true,
  },
  mcnemar: {
    id: 'mcnemar',
    name: { bg: 'Тест на McNemar', en: 'McNemar test' },
    when: { bg: 'Сравнява дял „да/не“ при едни и същи хора в две измервания (преди и след) или при двойки.', en: 'Compares a yes/no proportion in the same people at two measurements (before and after) or in matched pairs.' },
    assumptions: [
      { bg: 'Бинарен резултат, измерен два пъти при същите участници', en: 'A binary outcome measured twice in the same participants' },
      { bg: 'При малко несъвпадащи двойки използвайте точния вариант', en: 'With few discordant pairs use the exact version' },
    ],
    effect: { bg: 'Отношение на шансовете от несъвпадащите двойки; разлика в дяловете с 95% ДИ', en: 'Odds ratio from the discordant pairs; difference in proportions with 95% CI' },
    spss: { bg: 'Analyze > Descriptive Statistics > Crosstabs > Statistics > McNemar', en: 'Analyze > Descriptive Statistics > Crosstabs > Statistics > McNemar' },
    r: 'mcnemar.test(table(d$before, d$after))',
    report: { bg: 'Дял „да“ преди … % и след … %, тест на McNemar p = ….', en: 'Proportion "yes" before …% and after …%, McNemar test p = ….' },
    service: 'clinical-statistics',
    blog: ['how-to-choose-statistical-test'],
  },
  cochran_q: {
    id: 'cochran_q',
    name: { bg: 'Тест на Cochran Q', en: "Cochran's Q test" },
    when: { bg: 'Сравнява дял „да/не“ при едни и същи хора в три или повече измервания.', en: 'Compares a yes/no proportion in the same people across three or more measurements.' },
    assumptions: [
      { bg: 'Бинарен резултат, измерен 3+ пъти при същите участници', en: 'A binary outcome measured 3+ times in the same participants' },
    ],
    effect: { bg: 'Дяловете при всяко измерване; сравнения по двойки с McNemar и корекция', en: 'Proportions at each measurement; pairwise McNemar tests with correction' },
    spss: { bg: `${NP} > K Related Samples (Cochran's Q)`, en: `${NP} > K Related Samples (Cochran's Q)` },
    r: 'DescTools::CochranQTest(y ~ time | id, data = d)',
    report: { bg: 'Q(df) = …, p = …; сравнения по двойки с тест на McNemar и корекция на Bonferroni-Holm.', en: 'Q(df) = …, p = …; pairwise McNemar tests with Bonferroni-Holm correction.' },
    service: 'clinical-statistics',
    blog: ['how-to-choose-statistical-test'],
  },
  km_logrank: {
    id: 'km_logrank',
    name: { bg: 'Криви на Kaplan-Meier и log-rank тест', en: 'Kaplan-Meier curves and the log-rank test' },
    when: { bg: 'Сравнява преживяемостта (времето до събитие) между групи, като отчита цензурираните наблюдения. За контрол на други фактори използвайте регресия на Cox.', en: 'Compares survival (time to event) between groups, accounting for censored observations. To adjust for other factors use Cox regression.' },
    assumptions: [
      { bg: 'Цензурирането не е свързано с риска от събитие', en: 'Censoring is unrelated to the risk of the event' },
      { bg: 'Log-rank тестът е най-чувствителен при пропорционални рискове', en: 'The log-rank test is most sensitive under proportional hazards' },
    ],
    effect: { bg: 'Медиана на преживяемостта по групи; отношение на рисковете (HR) от регресия на Cox', en: 'Median survival by group; hazard ratio (HR) from Cox regression' },
    spss: { bg: 'Analyze > Survival > Kaplan-Meier. В Compare Factor изберете Log rank.', en: 'Analyze > Survival > Kaplan-Meier. In Compare Factor tick Log rank.' },
    r: 'library(survival)\nsurvdiff(Surv(time, event) ~ group, data = d)',
    report: { bg: 'Медиана на преживяемостта … месеца в група А и … в група Б, log-rank χ²(1) = …, p = ….', en: 'Median survival … months in group A and … in group B, log-rank χ²(1) = …, p = ….' },
    alt: { id: 'cox_reg', why: { bg: 'ако трябва да отчетете възраст, стадий или други фактори', en: 'if you need to adjust for age, stage or other factors' } },
    service: 'clinical-statistics',
    blog: ['how-to-choose-statistical-test'],
  },
  pearson: {
    id: 'pearson',
    name: { bg: 'Корелация на Pearson', en: 'Pearson correlation' },
    when: { bg: 'Измерва силата и посоката на линейна връзка между две количествени променливи.', en: 'Measures the strength and direction of a linear relationship between two quantitative variables.' },
    assumptions: [
      { bg: 'Линейна връзка (проверете диаграмата на разсейване)', en: 'A linear relationship (check the scatter plot)' },
      { bg: 'Без силни отклонения, които „дърпат“ резултата', en: 'No extreme outliers driving the result' },
    ],
    effect: { bg: 'r с 95% доверителен интервал (r сам по себе си е размерът на ефекта)', en: 'r with a 95% confidence interval (r itself is the effect size)' },
    spss: { bg: 'Analyze > Correlate > Bivariate (Pearson)', en: 'Analyze > Correlate > Bivariate (Pearson)' },
    r: 'cor.test(d$x, d$y)',
    report: { bg: 'r = … [95% ДИ … до …], p = …, N = ….', en: 'r = … [95% CI … to …], p = …, N = ….' },
    alt: { id: 'spearman', why: { bg: 'ако връзката не е линейна, данните са изкривени или има отклонения', en: 'if the relationship is not linear, the data are skewed or there are outliers' } },
    service: 'spss-analysis',
    blog: ['how-to-choose-statistical-test', 'p-value-interpretation'],
    sampleSize: true,
  },
  spearman: {
    id: 'spearman',
    name: { bg: 'Корелация на Spearman (ρ)', en: 'Spearman correlation (ρ)' },
    when: { bg: 'Измерва монотонна връзка между две променливи, когато поне едната е порядкова, данните са изкривени или има отклонения.', en: 'Measures a monotonic relationship between two variables when at least one is ordinal, the data are skewed or there are outliers.' },
    assumptions: [
      { bg: 'Монотонна връзка (едната расте, когато другата расте или намалява)', en: 'A monotonic relationship (one rises as the other rises or falls)' },
      { bg: 'Двете променливи са поне порядкови', en: 'Both variables are at least ordinal' },
    ],
    effect: { bg: 'ρ на Spearman (при много равни стойности и τ на Kendall)', en: "Spearman's ρ (with many ties also Kendall's τ)" },
    spss: { bg: 'Analyze > Correlate > Bivariate (Spearman)', en: 'Analyze > Correlate > Bivariate (Spearman)' },
    r: 'cor.test(d$x, d$y, method = "spearman")',
    report: { bg: 'ρ = …, p = …, N = ….', en: 'ρ = …, p = …, N = ….' },
    alt: { id: 'pearson', why: { bg: 'ако двете променливи са количествени, връзката е линейна и няма отклонения', en: 'if both variables are quantitative, the relationship is linear and there are no outliers' } },
    service: 'spss-analysis',
    blog: ['how-to-choose-statistical-test', 'survey-analysis-spss'],
    sampleSize: true,
  },
  linear_reg: {
    id: 'linear_reg',
    name: { bg: 'Линейна регресия', en: 'Linear regression' },
    when: { bg: 'Прогнозира количествен резултат от един или няколко фактора и показва ефекта на всеки фактор при контрол за останалите.', en: 'Predicts a quantitative outcome from one or more factors and shows the effect of each factor while adjusting for the others.' },
    assumptions: [
      { bg: 'Линейна връзка и независими наблюдения', en: 'Linear relationships and independent observations' },
      { bg: 'Остатъците са приблизително нормални и с постоянна дисперсия', en: 'Residuals roughly normal with constant variance' },
      { bg: 'Без силна мултиколинеарност между факторите (VIF)', en: 'No strong multicollinearity among the factors (VIF)' },
    ],
    effect: { bg: 'Коефициенти B с 95% ДИ, R² (коригиран R²)', en: 'B coefficients with 95% CI, R² (adjusted R²)' },
    spss: { bg: 'Analyze > Regression > Linear. В Statistics изберете Confidence intervals и Collinearity diagnostics.', en: 'Analyze > Regression > Linear. In Statistics tick Confidence intervals and Collinearity diagnostics.' },
    r: 'summary(lm(y ~ x1 + x2, data = d)); confint(lm(y ~ x1 + x2, data = d))',
    report: { bg: 'Моделът обяснява R² = … от вариацията, F(df1, df2) = …, p = …. При контрол за … всяка единица … е свързана с B = … [95% ДИ … до …], p = ….', en: 'The model explained R² = … of the variance, F(df1, df2) = …, p = …. Adjusting for …, each unit of … was associated with B = … [95% CI … to …], p = ….' },
    service: 'clinical-statistics',
    blog: ['how-to-choose-statistical-test', 'sample-size-power-analysis'],
  },
  logistic_reg: {
    id: 'logistic_reg',
    name: { bg: 'Бинарна логистична регресия', en: 'Binary logistic regression' },
    when: { bg: 'Прогнозира резултат с две категории (да/не) и дава отношения на шансовете за всеки фактор при контрол за останалите.', en: 'Predicts a two-category (yes/no) outcome and gives odds ratios for each factor while adjusting for the others.' },
    assumptions: [
      { bg: 'Независими наблюдения', en: 'Independent observations' },
      { bg: 'Достатъчно събития спрямо броя на факторите', en: 'Enough events relative to the number of factors' },
      { bg: 'Линейна връзка на количествените фактори с логита', en: 'Quantitative factors linear in the logit' },
    ],
    effect: { bg: 'Отношение на шансовете (OR) с 95% ДИ', en: 'Odds ratio (OR) with 95% CI' },
    spss: { bg: 'Analyze > Regression > Binary Logistic. В Options изберете CI for exp(B).', en: 'Analyze > Regression > Binary Logistic. In Options tick CI for exp(B).' },
    r: 'm <- glm(y ~ x1 + x2, family = binomial, data = d)\nexp(cbind(OR = coef(m), confint(m)))',
    report: { bg: 'При контрол за … факторът … е свързан с OR = … [95% ДИ … до …], p = ….', en: 'Adjusting for …, … was associated with OR = … [95% CI … to …], p = ….' },
    service: 'clinical-statistics',
    blog: ['how-to-choose-statistical-test', 'sample-size-power-analysis'],
  },
  ordinal_reg: {
    id: 'ordinal_reg',
    name: { bg: 'Порядкова логистична регресия', en: 'Ordinal logistic regression' },
    when: { bg: 'Прогнозира резултат с подредени категории (напр. лека, средна, тежка степен).', en: 'Predicts an outcome with ordered categories (e.g. mild, moderate, severe).' },
    assumptions: [
      { bg: 'Пропорционални шансове (тест за паралелни линии)', en: 'Proportional odds (test of parallel lines)' },
      { bg: 'Независими наблюдения', en: 'Independent observations' },
    ],
    effect: { bg: 'Отношение на шансовете (OR) с 95% ДИ', en: 'Odds ratio (OR) with 95% CI' },
    spss: { bg: 'Analyze > Regression > Ordinal. В Output изберете Test of parallel lines.', en: 'Analyze > Regression > Ordinal. In Output tick Test of parallel lines.' },
    r: 'MASS::polr(y ~ x1 + x2, data = d, Hess = TRUE)',
    report: { bg: 'OR = … [95% ДИ … до …], p = …; допускането за пропорционални шансове е проверено с теста за паралелни линии (p = …).', en: 'OR = … [95% CI … to …], p = …; the proportional odds assumption was checked with the test of parallel lines (p = …).' },
    service: 'clinical-statistics',
    blog: ['how-to-choose-statistical-test'],
  },
  multinomial_reg: {
    id: 'multinomial_reg',
    name: { bg: 'Мултиномна логистична регресия', en: 'Multinomial logistic regression' },
    when: { bg: 'Прогнозира резултат с три или повече неподредени категории спрямо избрана референтна категория.', en: 'Predicts an outcome with three or more unordered categories relative to a chosen reference category.' },
    assumptions: [
      { bg: 'Независими наблюдения', en: 'Independent observations' },
      { bg: 'Достатъчно наблюдения във всяка категория', en: 'Enough observations in each category' },
    ],
    effect: { bg: 'Отношение на шансовете (OR) за всяка категория спрямо референтната', en: 'Odds ratio (OR) for each category versus the reference' },
    spss: { bg: 'Analyze > Regression > Multinomial Logistic', en: 'Analyze > Regression > Multinomial Logistic' },
    r: 'nnet::multinom(y ~ x1 + x2, data = d)',
    report: { bg: 'Спрямо категория …: OR = … [95% ДИ … до …], p = ….', en: 'Relative to category …: OR = … [95% CI … to …], p = ….' },
    service: 'clinical-statistics',
    blog: ['how-to-choose-statistical-test'],
  },
  poisson_reg: {
    id: 'poisson_reg',
    name: { bg: 'Регресия на Poisson или отрицателна биномна', en: 'Poisson or negative binomial regression' },
    when: { bg: 'Прогнозира брой събития (хоспитализации, пристъпи). Ако дисперсията е много по-голяма от средната, използвайте отрицателна биномна регресия.', en: 'Predicts a count of events (admissions, attacks). If the variance is much larger than the mean, use negative binomial regression.' },
    assumptions: [
      { bg: 'Независими наблюдения', en: 'Independent observations' },
      { bg: 'При Poisson дисперсията ≈ средната (иначе отрицателна биномна)', en: 'For Poisson the variance ≈ the mean (otherwise negative binomial)' },
      { bg: 'При различно време на проследяване включете offset', en: 'With different follow-up times include an offset' },
    ],
    effect: { bg: 'Отношение на честотите (IRR) с 95% ДИ', en: 'Incidence rate ratio (IRR) with 95% CI' },
    spss: { bg: 'Analyze > Generalized Linear Models > Generalized Linear Models (Poisson loglinear или Negative binomial with log link)', en: 'Analyze > Generalized Linear Models > Generalized Linear Models (Poisson loglinear or Negative binomial with log link)' },
    r: 'glm(y ~ x1 + x2, family = poisson, data = d)\nMASS::glm.nb(y ~ x1 + x2, data = d)',
    report: { bg: 'IRR = … [95% ДИ … до …], p = ….', en: 'IRR = … [95% CI … to …], p = ….' },
    service: 'clinical-statistics',
    blog: ['how-to-choose-statistical-test'],
  },
  cox_reg: {
    id: 'cox_reg',
    name: { bg: 'Регресия на Cox (пропорционални рискове)', en: 'Cox proportional hazards regression' },
    when: { bg: 'Анализира времето до събитие при контрол за няколко фактора и дава отношение на рисковете за всеки фактор.', en: 'Analyses time to event while adjusting for several factors and gives a hazard ratio for each factor.' },
    assumptions: [
      { bg: 'Пропорционални рискове (проверка с остатъци на Schoenfeld)', en: 'Proportional hazards (check with Schoenfeld residuals)' },
      { bg: 'Цензурирането не е свързано с риска от събитие', en: 'Censoring is unrelated to the risk of the event' },
    ],
    effect: { bg: 'Отношение на рисковете (HR) с 95% ДИ', en: 'Hazard ratio (HR) with 95% CI' },
    spss: { bg: 'Analyze > Survival > Cox Regression. В Options изберете CI for exp(B).', en: 'Analyze > Survival > Cox Regression. In Options tick CI for exp(B).' },
    r: 'library(survival)\nm <- coxph(Surv(time, event) ~ x1 + x2, data = d); summary(m); cox.zph(m)',
    report: { bg: 'При контрол за … факторът … е свързан с HR = … [95% ДИ … до …], p = ….', en: 'Adjusting for …, … was associated with HR = … [95% CI … to …], p = ….' },
    service: 'clinical-statistics',
    blog: ['how-to-choose-statistical-test'],
  },
};
