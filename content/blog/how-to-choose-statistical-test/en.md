---
title: "How to Choose a Statistical Test: A Guide with a Decision Table"
description: "How to choose the right statistical test for a dissertation or paper: four questions, a decision table, assumptions, common mistakes and what to report."
date: "2026-12-26"
updated: "2027-01-02"
author: "Kalin"
category: "Statistical methods"
image: "/blog/how-to-choose-statistical-test.webp"
imageAlt: "Decision diagram for choosing a statistical test, branching to t-test, ANOVA, chi-square and correlation"
keywords: ["how to choose a statistical test", "statistical test selection", "t-test", "ANOVA", "Mann-Whitney U", "chi-square test", "non-parametric tests", "dissertation statistics", "SPSS"]
related: ["survey-analysis-spss", "thesis-empirical-chapter", "p-value-interpretation"]
takeaways:
  - "The right test depends on four things: the aim of the analysis, the type of outcome variable, the number of groups, and whether measurements are independent or paired."
  - "For two independent groups with a continuous outcome, Welch's t-test is the sensible default. Mann-Whitney U is the alternative for strongly skewed data or ordinal scales."
  - "For three or more groups, start with ANOVA or Kruskal-Wallis rather than many t-tests, then use a post hoc test with a correction for pairwise comparisons."
  - "For categorical outcomes use the chi-square test, and Fisher's exact test when expected counts are small (below 5)."
  - "Always report an effect size with a 95% confidence interval, not just the p-value."
faq:
  - q: "How do I know whether my data are normally distributed?"
    a: "Look at a histogram and a Q-Q plot for each group separately and check the skewness. The Shapiro-Wilk test helps in small samples, but in large samples it rejects normality for trivial deviations, so do not rely on it alone. For t-tests and ANOVA what matters is the distribution within groups (or of the residuals), not of the whole sample."
  - q: "When should I use a non-parametric test?"
    a: "When the outcome is ordinal (for example a Likert item or disease grade), or when the data are strongly skewed or have marked outliers and the sample is small. With moderate deviations and groups above roughly 30 observations, parametric tests are usually robust."
  - q: "Can I run several t-tests instead of an ANOVA?"
    a: "It is not recommended. With three groups and three t-tests, the chance of at least one false positive rises from 5% to about 14%. Use ANOVA (or Kruskal-Wallis) followed by a post hoc test with a correction such as Tukey, Games-Howell, or Dunn's test with a Holm correction."
  - q: "Which test should I use to compare before and after treatment?"
    a: "Measurements on the same patients are paired. For a continuous outcome use the paired t-test or the Wilcoxon signed-rank test. For a binary outcome (yes/no) use McNemar's test. With more than two time points use repeated-measures ANOVA, the Friedman test, or a linear mixed model."
  - q: "What should I write in the statistical methods section?"
    a: "State which test you used for each hypothesis and why, how you checked the assumptions, the significance level, the correction for multiple comparisons, which effect sizes you report, and the software and version you used."
---

You choose the right statistical test by answering four questions: **what are you trying to show, what type of outcome variable do you have, how many groups are you comparing, and are the measurements independent or paired?** Then you check the assumptions of the chosen test. If they are not met, you move to an alternative, such as a non-parametric test or an appropriate regression model.

Choosing the wrong test is [the most common statistical mistake in medical dissertations](/en/blog/5-common-statistical-errors). Reviewers spot it immediately, and fixing it often means rewriting the whole results chapter. This guide walks through the decision step by step and ends with a decision table you can use for every hypothesis.

## Four questions to answer before choosing a test

Before you open SPSS or R, write your hypothesis as one sentence. For example: "Patients on the new therapy have lower systolic blood pressure after 12 weeks than the control group." The answers are already in that sentence:

1. **Aim:** comparing groups (not a relationship between two variables, and not prediction).
2. **Outcome variable:** systolic blood pressure, a continuous measure in mmHg.
3. **Number of groups:** two (new therapy and control).
4. **Independent or paired:** independent, because each patient is in only one group.

These four answers lead to an independent-samples t-test (preferably Welch's version), or to the Mann-Whitney U test if the data are strongly skewed. If the same patients were measured before and after treatment, the answer to the fourth question changes, and so does the test.

## Step 1: Define the aim of the analysis

Most questions in medical and life-science research fall into one of five groups:

- **Comparing groups:** do means, medians or proportions differ between groups?
- **Relationship between two variables:** are age and cholesterol level related?
- **Prediction or adjusting for other factors:** which factors predict a complication after surgery, after accounting for age and sex?
- **Agreement and reliability:** do two methods or two raters give the same results?
- **Time to event:** how long until relapse, and does it differ between groups?

The aim determines the family of tests. Comparing groups leads to t-tests, ANOVA, chi-square and their non-parametric counterparts. Relationships lead to correlation. Prediction leads to regression models. Agreement leads to the intraclass correlation coefficient (ICC), Cohen's kappa and Bland-Altman analysis. Time to event leads to survival analysis: Kaplan-Meier, the log-rank test and Cox regression.

## Step 2: Identify the type of variables

The type of the outcome (dependent) variable is the most important factor in the choice.

| Variable type | Examples | What you usually describe |
|---|---|---|
| Continuous | blood pressure, weight, glucose, age | mean and standard deviation, or median and interquartile range |
| Ordinal | pain scale 0–10, tumour grade, Likert item | median and interquartile range |
| Nominal or binary | sex, blood group, complication (yes/no) | count and percentage |
| Count | number of seizures, number of admissions | mean or median and event rate |
| Time to event | time to relapse or death | median survival and Kaplan-Meier curves |

Be careful with ordinal scales. A 1-to-5 scale looks numeric, but the distance between "1" and "2" is not necessarily the same as between "4" and "5". Single Likert items are usually analysed with non-parametric tests. A summed score from many items can often be treated as continuous, but you should justify it. The whole route from coding to testing is shown in our guide on [how to analyze survey data in SPSS](/en/blog/survey-analysis-spss).

## Step 3: How many groups, and are they independent or paired?

**Independent groups** contain different people (or animals, or samples) in each group: men and women, treated and controls, three different doses.

**Paired (dependent) measurements** come from the same participants measured more than once: before and after treatment, left and right eye, pairs matched on age and sex. Paired data need paired tests. If you analyse them as independent, you lose statistical power and the standard errors are wrong.

The number of groups also changes the test. With two groups you use a t-test or Mann-Whitney. With three or more you move to ANOVA or the Kruskal-Wallis test.

## Step 4: Check the assumptions

Every test has assumptions. If they are seriously violated, p-values and confidence intervals become unreliable.

**Normality.** The t-test and ANOVA assume an approximately normal distribution within groups (more precisely, of the residuals). Check it **for each group separately**, not for the whole sample. Histograms and Q-Q plots are the most useful tools. The Shapiro-Wilk test helps in small samples, but with hundreds of observations it rejects normality for trivial deviations. With groups above roughly 30 observations, the t-test is robust to moderate deviations thanks to the central limit theorem.

**Equal variances.** The classic Student's t-test and classic ANOVA assume equal variances across groups. This is why many methodologists now recommend **Welch's t-test as the default**. It does not require equal variances, and when the variances are equal it loses very little power. The counterpart for three or more groups is Welch's ANOVA. Levene's test shows whether variances differ, but the choice should not be made mechanically from it alone.

**Independence of observations.** This is the most important assumption and the only one that no alternative test can fix. If you have several measurements per patient, or patients clustered within hospitals, you need a model that accounts for the structure: a mixed model or generalised estimating equations (GEE).

**Expected counts.** The chi-square test assumes expected counts of at least 5 in every cell (or in at least 80% of cells, with none below 1). If not, use Fisher's exact test.

## Statistical test decision table

If you prefer to reach the answer step by step, use our free [statistical test selector](/en/tools/statistical-test). It asks the same questions one at a time and shows the assumptions, the SPSS menu path and a reporting template.

The table summarises the most common situations. The first column is the type of outcome variable.

| Outcome | Comparison | Parametric test | Non-parametric alternative |
|---|---|---|---|
| Continuous | 2 independent groups | Welch's (or Student's) t-test | Mann-Whitney U |
| Continuous | 2 paired measurements | paired t-test | Wilcoxon signed-rank |
| Continuous | 3+ independent groups | one-way ANOVA (or Welch's ANOVA) | Kruskal-Wallis |
| Continuous | 3+ repeated measurements | repeated-measures ANOVA or mixed model | Friedman |
| Continuous | two or more factors | two-way ANOVA or linear regression | regression with a suitable transformation or robust methods |
| Ordinal | 2 independent groups | | Mann-Whitney U |
| Ordinal | 3+ independent groups | | Kruskal-Wallis |
| Binary | 2+ independent groups | chi-square | Fisher's exact test (small counts) |
| Binary | 2 paired measurements | | McNemar |
| Binary | 3+ paired measurements | | Cochran's Q |
| Binary | adjusting for other factors | logistic regression | |
| Count | adjusting for other factors | Poisson or negative binomial regression | |
| Time to event | 2+ groups | Kaplan-Meier and log-rank test | |
| Time to event | adjusting for other factors | Cox regression | |
| Two continuous variables | relationship | Pearson correlation | Spearman or Kendall correlation |

## Comparing two groups

**Independent-samples t-test.** Compares the means of two independent groups. Welch's version is the safe default. In SPSS it is the "Equal variances not assumed" row in the same output table. Report the mean difference with a 95% confidence interval and an effect size such as Cohen's d.

**Mann-Whitney U (Wilcoxon rank-sum).** Compares the distributions of two independent groups using ranks. It is often described as a "test of medians", but that is only true when both distributions have the same shape. It is more accurate to say it tests whether values in one group tend to be higher than in the other. Use it for ordinal data and for strongly skewed continuous data in small groups.

**Paired t-test and Wilcoxon signed-rank test.** Used when you compare two measurements on the same participants. The analysis works on the **differences** for each participant, so the normality assumption applies to the differences, not to the raw measurements.

## Comparing three or more groups

**ANOVA** tests whether at least one mean differs from the others. A significant result does not tell you which group differs from which. For that you need a **post hoc test**: Tukey with equal variances, Games-Howell with unequal variances, or Dunnett when you compare several groups against a single control.

**Kruskal-Wallis** is the non-parametric counterpart. After a significant result, use Dunn's test with a correction for multiple comparisons (Holm or Bonferroni).

**Why not several t-tests?** Each test at a 0.05 significance level has a 5% chance of a false positive. With three groups you make three comparisons, and the chance that at least one is falsely significant rises to about 14%. With five groups there are ten comparisons and the chance is about 40%. This is the problem of [multiple comparisons without correction](/en/blog/5-common-statistical-errors).

**Repeated measurements.** When the same patients are measured at three or more time points, classic repeated-measures ANOVA requires sphericity (checked with Mauchly's test and corrected with Greenhouse-Geisser). It also drops any patient with a single missing time point. A **linear mixed model** does not require sphericity and uses all available data, which is why it is now the preferred approach in most clinical studies.

## Categorical data: chi-square, Fisher and McNemar

When the outcome is categorical (for example, whether a complication occurred), you compare **proportions**, not means.

- **Chi-square test of independence:** tests whether the distribution across categories differs between groups. Suitable when expected counts are large enough.
- **Fisher's exact test:** for 2×2 (and larger) tables with small expected counts. With modern software there is no reason not to use it whenever in doubt.
- **McNemar's test:** for paired binary data, for example whether a symptom is present before and after treatment in the same patients.
- **Cochran's Q:** for a binary outcome at three or more paired time points.

Alongside the p-value, report an effect measure: risk difference, relative risk or odds ratio with a 95% confidence interval.

## Relationship between two variables: correlation

**Pearson correlation** measures a linear relationship between two continuous variables. It is sensitive to outliers, so always look at the scatter plot. **Spearman correlation** works on ranks and suits ordinal data, monotonic but non-linear relationships, and data with outliers. **Kendall's tau** is a good alternative in small samples with many tied values.

Two warnings. First, a significant correlation is not the same as a strong one. With 1,000 observations, r = 0.07 is already statistically significant but explains less than 1% of the variation. Second, [correlation does not prove causation](/en/blog/5-common-statistical-errors), which matters especially in observational studies.

## When you need to adjust for other factors: regression

In real studies, groups are rarely perfectly comparable. If patients in one group are older, the difference in outcome may be due to age rather than treatment. Simple tests are then not enough and you need a regression model:

- **Linear regression:** for a continuous outcome (for example blood pressure), adjusting for age, sex and other factors.
- **Logistic regression:** for a binary outcome (for example complication yes/no). The result is an odds ratio.
- **Poisson or negative binomial regression:** for counts.
- **Cox regression:** for time to event. The result is a hazard ratio.

Regression needs enough observations for the number of factors included. How many exactly is covered in our article on [sample size and power analysis](/en/blog/sample-size-power-analysis).

## Common mistakes when choosing a test

1. **Testing normality on the whole sample instead of by group.** Two normal groups with different means produce a pooled sample that looks "non-normal".
2. **Many t-tests instead of ANOVA**, and pairwise comparisons without correction.
3. **Ignoring paired data**, for example analysing before and after as two independent groups.
4. **Choosing the test after seeing the result.** If you try several tests and report the one with a "significant" p-value, the results lose their meaning. Plan the analysis in advance.
5. **Chi-square with small counts** instead of Fisher's exact test.
6. **Reporting only the p-value.** Without an effect size and confidence interval, the reader cannot tell whether the difference matters clinically. See [what a p-value means and what it does not](/en/blog/p-value-interpretation).
7. **Switching to non-parametric tests automatically** at the slightest deviation from normality. This costs power and makes interpretation harder, with no real benefit.

## What to report

A good report lets another researcher reproduce the analysis. If you are writing a thesis, see also how to structure the whole [thesis results chapter](/en/blog/thesis-empirical-chapter). For each hypothesis, state:

- the name of the test and why you chose it;
- the test statistic, degrees of freedom and exact p-value (p = 0.032, not just p < 0.05);
- the effect size (Cohen's d, η², r, odds ratio, hazard ratio) with a 95% confidence interval;
- how you checked the assumptions and what you did if they were not met;
- the correction for multiple comparisons, if any;
- the software and version (for example IBM SPSS Statistics 29 or R 4.4).

Example: *"Systolic blood pressure at 12 weeks was lower in the treatment group (M = 128.4, SD = 11.2) than in the control group (M = 134.1, SD = 12.6). The difference was 5.7 mmHg (95% CI 1.9 to 9.5), Welch's t(118.3) = 2.98, p = 0.004, d = 0.48."*

## Worked example: from hypothesis to test

Consider a study of a rehabilitation programme for pain after knee replacement. Pain is measured on a 0–10 scale before the programme, at 6 weeks and at 12 weeks, in two groups: programme and usual care.

- **Aim:** compare the groups over time.
- **Outcome:** a 0–10 scale. It is ordinal, but with 11 values it is often treated as approximately continuous.
- **Groups:** two independent groups, each with three repeated measurements.
- **Decision:** a linear mixed model with group, time and their interaction. It uses every patient, including those with a missing measurement. The group × time interaction answers the main question: does the change in pain differ between groups? As a sensitivity analysis, you can compare the change from baseline to week 12 between groups with the Mann-Whitney test.

Had you analysed each time point separately with t-tests, you would have made three uncorrected comparisons and ignored the correlation between measurements, a classic reason for a reviewer's comment.

## Conclusion

Choosing a statistical test is not a matter of habit or of what the previous PhD student used. It follows from the hypothesis, the type of data and the structure of the study. The four questions and the table above cover most situations in medical and life-science research. More complex designs, such as repeated measurements, clustered data, many factors and missing values, usually call for regression or mixed models.

If you are not sure which approach suits your data, browse [the statistical methods we work with](/en/methods) and [our SPSS and R analysis service](/en/services/spss-analysis), or [contact us](/en/contact) for a free consultation. We will tell you which test fits and why, before you start the analysis.
