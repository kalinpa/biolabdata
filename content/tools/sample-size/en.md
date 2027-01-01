---
title: "Sample Size Calculator (free, with power analysis)"
h1: "Sample size calculator"
description: "Free sample size calculator for surveys, t-tests, two proportions and correlation, with dropout adjustment and ready-made text for your methods section."
lead: "Work out how many participants or respondents your study needs: for a survey, a two-group comparison, a before-and-after study or a correlation. The calculator also gives you ready-made text for the Methods section."
updated: "2027-01-01"
keywords: ["sample size calculator", "power analysis calculator", "how many respondents do I need", "sample size for t-test", "sample size survey", "G*Power"]
related: ["sample-size-power-analysis", "how-to-choose-statistical-test", "survey-analysis-spss"]
faq:
  - q: "How many respondents do I need for a survey?"
    a: "At a 95% confidence level, a ±5% margin of error and an unknown expected proportion (50%), you need 385 respondents. If the population is small and known, for example 1,000 students, the finite population correction reduces this to 278. With a ±3% margin of error the number rises to 1,068."
  - q: "What effect size should I assume if I have no data?"
    a: "Ideally the effect comes from published studies with a similar design, from a pilot study, or from the smallest difference that matters clinically or practically. Cohen's conventional values (0.2, 0.5 and 0.8) are a last resort, and reviewers often challenge them if they are not justified."
  - q: "Should I choose a two-sided or one-sided hypothesis?"
    a: "Choose two-sided by default. A one-sided test needs a smaller sample, but it is only justified if a result in the opposite direction truly does not matter and you planned it in advance. Most reviewers and ethics committees expect a two-sided test."
  - q: "Does the calculator give the same results as G*Power?"
    a: "For t-tests, yes: the calculations use the exact noncentral t distribution, like G*Power, and match it. Surveys use Cochran's formula, proportions use Fleiss's formula and correlation uses Fisher's approximation. These are textbook standards, but G*Power may differ by one or two participants because it uses other methods."
  - q: "My data are already collected. Can I calculate power now?"
    a: "Retrospective power computed from the observed effect adds no new information, and many journals do not accept it. It is more useful to report the effect size with a confidence interval and to work out the smallest effect your sample could have detected. You can do that with this calculator by trying different values of d."
---

## How to use the calculator

1. **Choose the type of calculation** that matches your study aim (see the table below).
2. **Enter the expected effect.** For comparing means you can enter Cohen's d directly, or the expected difference and the standard deviation, and the calculator works out d for you.
3. **Set the significance level and power.** The standard is α = 0.05 and 80% power. Clinical studies often require 90%.
4. **Add the expected dropout** if some participants may not complete the study or respond.
5. **Copy the text for the Methods section** and add the source of your expected effect.

The result updates instantly as you change the values.

## Which calculation to choose

| Study aim | Choose | Example |
|---|---|---|
| Estimate a proportion in a population | Survey | What % of students are satisfied with their course |
| Compare means between two groups | Two means, independent groups | Blood pressure under a new vs standard treatment |
| Compare before and after in the same people | Two means, paired samples | Anxiety before and after therapy |
| Compare proportions between two groups | Two proportions | % complications with two surgical methods |
| Relationship between two quantitative variables | Correlation | Age and bone density |

If your design is more complex, for example more than two groups, a regression model, survival analysis or repeated measures, this calculator only gives a rough estimate. The calculation should then reflect the actual model. [Get in touch](/en/contact) and we will do it for your design.

## What the parameters mean

**Significance level (α).** The probability of finding a "significant" result when there is in fact no effect (type I error). The standard is 0.05.

**Power (1 − β).** The probability of detecting the effect if it really exists. At 80% power, one in five studies with a real effect will still end with a non-significant result. Higher power requires a larger sample.

**Effect size.** How large the expected difference or relationship is. This parameter has the biggest impact: if the effect is half as large, you need about four times as many participants. So it must be justified. More on this in the article [How to calculate sample size](/en/blog/sample-size-power-analysis).

**Margin of error.** For surveys only: how wide the interval around the result may be. With ±5% and a result of 60%, the true value lies between 55% and 65% (with 95% confidence).

**Dropout.** The calculator divides the required number by (1 − dropout rate). For example, with 92 required participants and 15% dropout you need to recruit 92 / 0.85 ≈ 109. Do not multiply by 1.15, because that gives fewer than you need.

## Example: a randomised blood pressure study

A PhD student compares a new diet programme with standard advice. A clinically meaningful difference in systolic blood pressure is 5 mmHg, and the standard deviation from the literature is 12 mmHg.

In "Two means" choose "Difference and standard deviation" and enter 5 and 12. The calculator works out d = 0.42 and, at α = 0.05 and 80% power, gives **92 participants per group**. With 15% dropout you need to recruit **109 per group (218 in total)**. This is the same result G*Power gives.

## How accurate are the calculations

- **t-tests (independent and paired samples):** the exact noncentral t distribution, the same method as G*Power. We checked the results against scientific statistical software for hundreds of parameter combinations and all of them match.
- **Survey:** Cochran's formula, with the finite population correction if you enter the population size.
- **Two proportions:** Fleiss's normal approximation, optionally with a continuity correction.
- **Correlation:** Fisher's approximation (z transformation).

The calculator runs entirely in your browser. The values you enter are not sent anywhere.

## What to write in your dissertation

Below the result there is ready-made text for the Methods section that updates with your values. Copy it and add **where the expected effect comes from**, for example a published study or pilot data. That is exactly what reviewers and examiners check.

If you are working on the statistics for a dissertation or a clinical study, see also [statistics for dissertations](/en/services/dissertation-statistics) and [statistics for clinical research](/en/services/clinical-statistics).
