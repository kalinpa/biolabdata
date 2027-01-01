---
title: "Sample Size and Power Analysis: How Many Participants You Need"
description: "How to calculate sample size with a power analysis: alpha, power, effect size, ready-made tables, G*Power steps and a template for your dissertation."
date: "2026-12-26"
updated: "2027-01-01"
author: "Kalin"
category: "Study design"
image: "/blog/sample-size-power-analysis.webp"
imageAlt: "Two overlapping distribution curves and a grid of spheres representing study participants"
keywords: ["sample size calculation", "power analysis", "statistical power", "G*Power", "effect size", "dissertation statistics", "clinical study", "SPSS"]
related: ["how-to-choose-statistical-test", "5-common-statistical-errors"]
takeaways:
  - "Sample size is calculated before data collection from four inputs: significance level (usually 0.05), power (usually 80% or 90%), the expected effect size and the type of test."
  - "The most important and hardest decision is the effect size. Justify it with the minimal clinically important difference or with data from previous studies, not with a convenient convention."
  - "For a two-group t-test at 80% power you need about 26 participants per group for a large effect (d = 0.8), 64 for a medium one (d = 0.5) and 394 for a small one (d = 0.2)."
  - "Add participants for expected dropout: with 15% dropout, divide the calculated number by 0.85."
  - "Post hoc power computed from the observed effect is useless. If the data are already collected, report confidence intervals and a sensitivity analysis instead."
faq:
  - q: "What is a power analysis in simple terms?"
    a: "It is a calculation of how many participants you need so that your study has a high chance (usually 80% or 90%) of detecting an effect of a given size, if that effect really exists. Without it you risk collecting too little data and missing a real effect, or collecting far more than necessary."
  - q: "Should I choose 80% or 90% power?"
    a: "80% is the most common minimum in academic research and dissertations. 90% is more often required in clinical trials and when missing a real effect is costly. At 90% power the sample is roughly a third larger than at 80%."
  - q: "Where do I get the effect size from?"
    a: "In this order: the minimal clinically important difference for your outcome, published studies with a similar design and population (meta-analyses are the most reliable), and only as a last resort Cohen's conventions for small, medium and large effects. Pilot studies give very imprecise effect estimates and should not be used directly."
  - q: "Which software should I use to calculate sample size?"
    a: "G*Power is free and covers most tests. In R there are the pwr and simr packages, and SPSS (from version 27) has a Power Analysis menu. For complex designs such as mixed models or cluster trials, simulation is the most reliable approach."
  - q: "My data are already collected. Should I calculate power after the analysis?"
    a: "Do not compute power from the observed effect: it is directly tied to the p-value and adds no information. Instead, report the effect size with a 95% confidence interval and a sensitivity analysis, that is, the smallest effect your sample could have detected with 80% power."
---

Sample size is calculated **before** data collection with a power analysis. You set the significance level (usually α = 0.05), the desired power (usually 80% or 90%) and the expected effect size, and software such as G*Power tells you how many participants you need. For example, to detect a medium effect (d = 0.5) between two groups with a t-test at 80% power, you need **64 participants per group**, plus a margin for dropout.

You can calculate the sample size for your own study with our free [sample size calculator](/en/tools/sample-size). It gives the same results as G*Power for t-tests, plus ready-made text for the Methods section.

An insufficient sample is [one of the five most common statistical mistakes in dissertations](/en/blog/5-common-statistical-errors). An underpowered study often fails to detect a real effect, and when it does find a significant result, the effect is usually overestimated. That is why more and more scientific committees, ethics boards and journals ask for a sample size justification already in the protocol.

## What statistical power is

Every statistical test can be wrong in two ways:

- **Type I error (α):** you find an effect that does not actually exist (a false positive). Usually α = 0.05.
- **Type II error (β):** you miss an effect that does exist (a false negative).

**Power is 1 − β**: the probability of detecting the effect if it is really there. 80% power means that if the effect is exactly as large as you assumed, 8 out of 10 repetitions of the study would give a statistically significant result. In the other 2 out of 10 you would miss it, even though the effect is real.

## The four quantities that determine sample size

A power analysis links four quantities. Set three of them and the fourth can be calculated:

1. **Significance level (α).** Usually 0.05, two-sided. A stricter level (for example 0.01, or a correction for several primary outcomes) requires more participants.
2. **Power (1 − β).** Usually 0.80. In clinical trials it is often 0.90.
3. **Effect size.** How large a difference or relationship you want to detect, expressed in standardised units. The smaller the effect, the more participants you need.
4. **Sample size (n).** This is usually what you are looking for.

On top of these comes **the type of test and the design**: two independent groups, paired measurements, three or more groups, proportions, correlation, regression or time to event. Each design has its own formula.

## How to choose the effect size

This is the most important decision in the whole power analysis and the most common weakness in dissertations. Sample size depends on the square of the effect size: if you halve the expected effect, the required sample grows about fourfold.

Justify the effect in one of the following ways, ordered from strongest to weakest:

**1. Minimal clinically important difference (MCID).** What is the smallest difference that matters to the patient or to practice? For a 0–10 pain scale, a difference of about 1–2 points is often used. For many questionnaires the MCID has been published. This is the best justification, because it answers the question "what is worth detecting".

**2. Data from previous studies.** Published studies with a similar design, population and outcome, ideally a meta-analysis. Keep in mind that published effects are often inflated because significant results are published more easily. It is sensible to choose a slightly more conservative value.

**3. Pilot study.** Useful for estimating the standard deviation, dropout and feasibility, but **not the effect size**. With 10–20 participants the effect estimate is far too imprecise.

**4. Cohen's conventions.** Use them only when there is no other information, and say so explicitly:

| Effect measure | Used for | Small | Medium | Large |
|---|---|---|---|---|
| Cohen's d | difference between two means | 0.2 | 0.5 | 0.8 |
| Cohen's f | ANOVA (3+ groups) | 0.10 | 0.25 | 0.40 |
| Cohen's w | chi-square | 0.1 | 0.3 | 0.5 |
| r | correlation | 0.1 | 0.3 | 0.5 |

**How d is calculated.** d = (difference between means) / (standard deviation). If you expect treatment to lower systolic blood pressure by 5 mmHg and the population standard deviation is about 12 mmHg, then d = 5 / 12 ≈ 0.42.

## Sample size reference tables

The tables below assume a two-sided test with α = 0.05. Use them as a guide, but run your own calculation with the exact parameters for your dissertation or protocol.

**Two independent groups, t-test (participants per group):**

| Effect size (d) | 80% power | 90% power |
|---|---|---|
| 0.2 (small) | 394 | 527 |
| 0.5 (medium) | 64 | 86 |
| 0.8 (large) | 26 | 34 |

**Other common designs (80% power):**

| Design | Effect | Required sample |
|---|---|---|
| Paired t-test (before and after) | d = 0.5 | 34 pairs |
| Paired t-test | d = 0.8 | 15 pairs |
| One-way ANOVA, 3 groups | f = 0.25 | 53 per group (159 total) |
| One-way ANOVA, 3 groups | f = 0.40 | 22 per group (66 total) |
| Chi-square, 2×2 table | w = 0.3 | 88 total |
| Correlation | r = 0.3 | about 85 |
| Correlation | r = 0.5 | about 30 |
| Two proportions | 50% vs 70% | 93 per group |
| Two proportions | 30% vs 15% | 121 per group |

Look at the last row. Halving a complication rate from 30% to 15% sounds like a large effect, yet it requires more than 240 patients in total. Studies with a binary outcome almost always need more participants than researchers expect.

## Adjusting for dropout and missing data

The calculated number is the number of participants who must **complete** the study. If you expect some to drop out, increase the sample:

**n to recruit = calculated n / (1 − dropout rate)**

Example: the calculation gives 92 participants per group and expected dropout is 15%. You then need to recruit 92 / 0.85 ≈ 109 per group. Do not multiply by 1.15, because that gives slightly fewer than needed (106 instead of 109).

## Worked example, step by step

A PhD student is planning a randomised study: a new dietary programme versus standard advice in patients with hypertension. The primary outcome is the change in systolic blood pressure after 12 weeks.

1. **Hypothesis and test.** Two independent groups and a continuous outcome. The analysis will use a t-test (or ANCOVA with the baseline value as a covariate, which usually reduces the required sample).
2. **Effect size.** Published studies show that the standard deviation of the change is about 12 mmHg. A 5 mmHg difference is taken as clinically important, because a reduction of that size is associated with lower cardiovascular risk. So d = 5 / 12 ≈ 0.42.
3. **α and power.** α = 0.05, two-sided, 80% power.
4. **Calculation.** G*Power gives 92 participants per group.
5. **Dropout.** 15% expected: 92 / 0.85 ≈ 109 per group, 218 in total.
6. **Feasibility check.** The clinic sees about 30 eligible patients a month and roughly half agree to take part, so recruitment will take about 15 months. If that is too long, the options are to add a second centre, to choose a more sensitive outcome, or to target a larger but still clinically important effect and justify it honestly.

The last step is often skipped, but it is decisive. A calculated sample that cannot be recruited is a signal to change the design now, not two years later.

## One-sided versus two-sided tests and unequal groups

**A one-sided test** (for example "the new treatment is better") needs a smaller sample: at d = 0.5 and 80% power, 51 instead of 64 participants per group. It is only justified if a result in the opposite direction truly does not matter and you planned it in advance. Most reviewers and ethics boards expect a two-sided test, so use it by default.

**Unequal groups.** Sometimes it is easier to recruit more patients into one group, for example more controls. Equal allocation is the most efficient. At d = 0.5 and 80% power you need 128 participants in total with a 1:1 ratio, 144 with 2:1 (48 and 96) and 172 with 3:1 (43 and 129). Ratios above 3:1 are rarely worth it, because they add many participants for little extra power.

## How to calculate sample size in G*Power

G*Power is free software from the University of Düsseldorf and the most widely used tool in academic research. For a t-test with two independent groups:

1. **Test family:** t tests.
2. **Statistical test:** Means: Difference between two independent means (two groups).
3. **Type of power analysis:** A priori: Compute required sample size.
4. **Tail(s):** Two.
5. **Effect size d:** enter the value, or click **Determine** and enter the means and standard deviations.
6. **α err prob:** 0.05; **Power (1 − β err prob):** 0.80; **Allocation ratio N2/N1:** 1.
7. Click **Calculate**. The result appears in Sample size group 1 and group 2.

Save a screenshot of the window with the parameters. It makes a useful appendix to the protocol and answers the reviewer's question about where the number comes from before it is asked.

Alternatives: in R, the **pwr** package (functions `pwr.t.test`, `pwr.anova.test`, `pwr.chisq.test`, `pwr.r.test`), and in SPSS from version 27, the **Analyze → Power Analysis** menu. Choosing the right test for the calculation follows the same logic as choosing the test for the analysis. If you are unsure which one that is, see [how to choose a statistical test](/en/blog/how-to-choose-statistical-test).

## What to write in your dissertation or protocol

The justification should let another researcher repeat the calculation. A template:

> *"The sample size was calculated with G\*Power 3.1 for a two-sided independent-samples t-test. We assumed a minimal clinically important difference in systolic blood pressure of 5 mmHg and a standard deviation of 12 mmHg based on [source], corresponding to an effect size of d = 0.42. With a significance level of 0.05 and 80% power, 92 participants per group are required. Allowing for 15% dropout, we plan to enrol 109 participants per group (218 in total)."*

The essential elements are: the test, α, power, the effect size and **its source**, the result, the dropout adjustment and the software.

## If your data are already collected

Many PhD students learn about power analysis after the data have been collected. The most common suggestion at that point, "let's calculate the power after the analysis", is wrong.

**Post hoc power computed from the observed effect is useless.** It is directly tied to the p-value: a non-significant result always has low observed power and a significant one high power. It tells you nothing new, and many methodologists and journals explicitly reject it.

Instead:

- **Report the effect size with a 95% confidence interval.** A wide interval that includes both zero and clinically important values shows that the study does not give a clear answer. A narrow interval around zero is useful information.
- **Run a sensitivity analysis.** Calculate the smallest effect your sample could have detected with 80% power. For example, with 40 participants per group this is d ≈ 0.63, and with 30 per group d ≈ 0.74. You can then write honestly: "the study had sufficient power to detect a large effect, but not a small or medium one."
- **Describe the limitation** in the discussion and suggest a sample size for a future study.

## Special cases

**Regression models.** For logistic regression, the rule of at least 10 events per variable (EPV) has long been used. More recent research shows it is too simplistic. For prediction models there are more accurate methods, such as the approach of Riley and colleagues (the **pmsampsize** package in R). For linear regression, G*Power calculates the sample from the expected R² or f².

**Survival analysis.** Power depends on the **number of events** (for example deaths or relapses), not on the number of patients. The calculation includes the length of recruitment and follow-up.

**Cluster studies.** When you randomise hospitals or classes rather than individuals, observations within a cluster resemble each other. The sample is multiplied by the **design effect: 1 + (m − 1) × ICC**, where m is the average number of participants per cluster and ICC is the intraclass correlation. Even a small ICC of 0.05 with 20 participants per cluster almost doubles the required sample (1 + 19 × 0.05 = 1.95).

**Non-inferiority and equivalence studies.** These need a pre-specified non-inferiority margin and usually a larger sample than superiority studies.

**Repeated measurements and mixed models.** The formulas in G*Power are simplified and do not account for the correlation between measurements, missing data or the model structure. For such designs, **simulation** is the most reliable approach, for example with the **simr** package in R.

## Common sample size mistakes

1. **An effect size without justification.** "We assumed a medium effect" with no source is the most common reviewer comment.
2. **An effect taken from a small pilot study.** The estimate is far too imprecise and usually inflated.
3. **A calculation for the wrong test.** For example, a calculation for a t-test but an analysis with a three-group ANOVA or repeated measures.
4. **No dropout adjustment**, or an adjustment by multiplication instead of division.
5. **A calculation for only one of several primary outcomes.** If you have several primary hypotheses, calculate for each (or for the most demanding one) and account for the multiple-comparison correction.
6. **Post hoc power** instead of confidence intervals and a sensitivity analysis.
7. **Working backwards from the available sample.** For example, "we have 50 patients, so the effect is large". The effect is justified by clinical importance, not by convenience.

## Conclusion

A power analysis is not a bureaucratic requirement. It answers whether the study can give an answer at all. The four quantities are the significance level, power, effect size and sample size. The hardest of them is the effect size, and its justification is what separates a good protocol from a weak one.

If you are planning a study or need to justify your sample size to a scientific or ethics committee, see [biostatistics for clinical research](/en/services/clinical-statistics) or [contact us](/en/contact). We will calculate the sample size with you and prepare the text for your protocol.
