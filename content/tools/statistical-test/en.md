---
title: "Which Statistical Test Should I Use? Free Online Test Selector"
h1: "Which statistical test should I use?"
description: "Answer 3–4 questions and see which statistical test fits your data: t-test, ANOVA, Mann-Whitney, chi-square, correlation or regression, with SPSS menu paths."
lead: "Answer a few short questions about your data and see the right statistical test, its assumptions, the alternative, the SPSS menu path, the R code and how to report the result."
updated: "2027-01-02"
keywords: ["which statistical test to use", "statistical test selector", "choosing a statistical test", "t-test or Mann-Whitney", "chi-square or Fisher", "ANOVA or Kruskal-Wallis", "SPSS"]
related: ["how-to-choose-statistical-test", "survey-analysis-spss", "p-value-interpretation"]
faq:
  - q: "How do I know whether my data are normally distributed?"
    a: "Look at a histogram and a Q-Q plot for each group separately. The Shapiro-Wilk test helps with small samples, but with large samples it rejects normality even for trivial departures, so do not rely on it alone. With more than 30 observations per group the t-test and ANOVA are robust to moderate departures."
  - q: "Can I run several t-tests instead of ANOVA?"
    a: "It is not a good idea. With three groups and three t-tests, the chance of at least one result being 'significant' by chance rises from 5% to about 14%. Run ANOVA (or Kruskal-Wallis) first, and do pairwise comparisons with a corrected post hoc test."
  - q: "Is a Likert scale quantitative or ordinal?"
    a: "A single Likert item is ordinal and non-parametric tests suit it. The sum or mean of several items measuring the same construct is often treated as quantitative if its distribution is reasonably symmetric."
  - q: "What if I have several factors at once?"
    a: "When you want to adjust for age, sex or other factors you need a regression model or a factorial ANOVA, not a simple test. In the selector choose 'Predict an outcome from several factors'. Repeated measures with missing data usually need a mixed model."
  - q: "Does the tool replace a consultation with a statistician?"
    a: "It covers the most common situations in dissertations and theses. With complex designs (several factors, repeated measures, clustered data, many missing values) the choice depends on details a few questions cannot capture. Then it is safer to consult us."
---

## How the selector works

The choice of test depends on four things: the **aim** of the analysis, the **type of outcome** (the dependent variable), the **number of groups**, and whether the groups are **independent or related**. The selector asks exactly these questions, one at a time. For quantitative data it also asks whether the distribution is close to normal, because that decides between a parametric test and its non-parametric alternative.

For each result you will see:

- when the test is used and what its assumptions are;
- the alternative if the assumptions are not met;
- the SPSS menu path and the R code;
- which effect size to report;
- a ready-made template for writing up the result.

If you are not sure about normality, choose "I don't know". You will see the parametric test with an explanation of how to check the assumption and when to switch to the alternative.

## Quick reference table

Click a test name to open its details in the selector.

| Outcome | Comparison | Parametric test | Non-parametric alternative |
|---|---|---|---|
| Quantitative | 2 independent groups | [Welch t-test](#welch_t) | [Mann-Whitney U](#mann_whitney) |
| Quantitative | 2 related measurements | [paired t-test](#paired_t) | [Wilcoxon signed-rank](#wilcoxon) |
| Quantitative | 3+ independent groups | [ANOVA](#anova) | [Kruskal-Wallis](#kruskal) |
| Quantitative | 3+ related measurements | [repeated-measures ANOVA](#rm_anova) | [Friedman](#friedman) |
| Categorical | independent groups | [chi-square (or Fisher)](#chi_square) | |
| Categorical (yes/no) | 2 related measurements | | [McNemar](#mcnemar) |
| Categorical (yes/no) | 3+ related measurements | | [Cochran's Q](#cochran_q) |
| Time to event | 2+ groups | [Kaplan-Meier and log-rank](#km_logrank) | |
| Two quantitative variables | relationship | [Pearson](#pearson) | [Spearman](#spearman) |
| Quantitative | several factors | [linear regression](#linear_reg) | |
| Yes/no | several factors | [logistic regression](#logistic_reg) | |
| Count of events | several factors | [Poisson or negative binomial](#poisson_reg) | |
| Time to event | several factors | [Cox regression](#cox_reg) | |

A detailed explanation of each row, with examples and common mistakes, is in the article [How to choose a statistical test](/en/blog/how-to-choose-statistical-test).

## Parametric or non-parametric

**Parametric tests** (t-test, ANOVA, Pearson) compare means and have more power when their assumptions hold. **Non-parametric tests** (Mann-Whitney, Kruskal-Wallis, Spearman) work with ranks and suit ordinal scales, strongly skewed data and small groups.

Two practical rules:

- **Do not switch tests because of the p-value.** The choice of test should be made before the analysis, based on the type of data, not after seeing which test gives a "significant" result.
- **With large groups, do not worry about small departures.** With more than about 30 observations per group the t-test and ANOVA are robust. What matters is strong skewness and extreme values, not every departure the Shapiro-Wilk test flags.

## Don't forget the effect size

The p-value only tells you whether the result would be surprising if there were no effect. It does not tell you how large the effect is. So for each test the selector also shows the effect size to report: Cohen's d, r, η², Cramér's V, odds ratio or hazard ratio, with a 95% confidence interval. More on this in the article [What the p-value means](/en/blog/p-value-interpretation).

## Planning a study?

If your data are not collected yet, once you have chosen the test, work out how many participants you need with our [sample size calculator](/en/tools/sample-size). It covers t-tests, two proportions, correlation and surveys.

## When the selector is not enough

The selector covers the most common situations in dissertations and theses. With **several factors at once**, **repeated measures with missing data**, **clustered data** (e.g. patients in several hospitals) or **complex surveys**, the choice depends on details a few questions cannot capture.

In those cases we will choose and run the right model for you, check the assumptions and give you tables and text for the Results section. See [SPSS and R analysis](/en/services/spss-analysis) and [statistics for dissertations](/en/services/dissertation-statistics), or [get in touch](/en/contact) directly.
