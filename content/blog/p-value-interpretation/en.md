---
title: "P-Value Interpretation: What It Means and What It Doesn't"
description: "P-value interpretation made clear: an exact definition, a worked example, the most common misreadings, p-hacking and how to report p-values in a thesis."
date: "2026-12-26"
author: "Kalin"
category: "Statistical methods"
image: "/blog/p-value-interpretation.webp"
imageAlt: "A blue glass bell curve over a pile of white spheres, with a single teal sphere set apart in the tail"
keywords: ["p-value interpretation", "what does a p-value mean", "statistical significance", "p < 0.05", "null hypothesis", "confidence interval", "p-hacking", "dissertation statistics", "SPSS"]
related: ["how-to-choose-statistical-test", "sample-size-power-analysis", "5-common-statistical-errors"]
takeaways:
  - "A p-value is the probability of getting a result at least as far from the null hypothesis as the one observed, if the null hypothesis and the model assumptions are true."
  - "A p-value is not the probability that the null hypothesis is true, and it is not the probability that the result is due to chance."
  - "A result with p > 0.05 does not prove there is no effect. It may simply mean there are too few data."
  - "P-values depend on sample size: the same 2 mmHg difference (SD = 12) gives p = 0.41 with 50 participants per group and p = 0.009 with 500."
  - "Report the exact p-value together with the effect size and a 95% confidence interval."
faq:
  - q: "What does p < 0.05 mean?"
    a: "It means that if the null hypothesis and the test assumptions are true, a result this extreme or more extreme occurs less than 5% of the time. By convention such a result is called statistically significant. It does not mean there is a 95% probability that the effect is real, or that the effect is clinically important."
  - q: "What does p = 0.000 mean in SPSS?"
    a: "It means the p-value is smaller than 0.0005 and has been rounded to three decimals. It is not equal to zero. In your text write p < 0.001, not p = 0.000."
  - q: "Does p > 0.05 mean there is no difference between groups?"
    a: "No. It only means the data are not incompatible enough with the null hypothesis. Look at the confidence interval: if it includes both zero and clinically important values, the study is inconclusive. To show that there is no important difference you need an equivalence test with a pre-specified margin."
  - q: "Does a smaller p-value mean a stronger effect?"
    a: "No. The p-value depends on the effect size, the variability and the number of participants all at once. A tiny effect can give p < 0.001 in a large sample. To judge the strength of an effect, look at the difference, Cohen's d, the odds ratio or another effect measure with its confidence interval."
  - q: "Can I write \"a trend towards significance\" when p = 0.06?"
    a: "It is better not to. The phrase suggests the result would become significant with more data, which does not follow from the p-value. Give the exact value, the effect size and the confidence interval, and describe how uncertain the estimate is."
---

Correct p-value interpretation starts with the definition: a p-value tells you **how unusual your data would be if there were really no effect**. More precisely, it is the probability of getting a result at least as extreme as the one you observed, if the null hypothesis and the model assumptions are true. A small p-value means the data are hard to reconcile with the null hypothesis. It is **not** the probability that your hypothesis is true, and it does not show how large or important the effect is.

Almost every medical dissertation contains dozens of p-values, yet interpreting them is one of the easiest places to go wrong. This article gives you an exact definition, a worked example with real calculations, a list of the common misreadings and wording you can adapt for your results section.

## What a p-value means

A p-value answers one single question: **if the null hypothesis is true, how often would we see a result like ours or a more extreme one?** You need three concepts to understand it:

- **Null hypothesis (H₀).** The statement being tested, most often that there is no difference or no relationship.
- **Test statistic.** A number that measures how far the data are from the null hypothesis, such as t, F or χ².
- **Distribution under H₀.** The values the test statistic would take if we repeated the study many times and H₀ were true.

The p-value is the share of that distribution that lies at least as far from the null hypothesis as your result. A two-sided test counts deviations in both directions.

### A simple coin example

You toss a coin 10 times and get 9 heads. Is the coin fair? The null hypothesis is that the probability of heads is 50%.

With a fair coin, 9 or more identical results out of 10 (heads or tails) occur with probability 0.021. That is the two-sided p-value. The result is unusual for a fair coin, but not impossible. With 8 heads out of 10 the p-value is already 0.109, and such a result would surprise nobody.

Notice what the number 0.021 does **not** say. It does not say the coin has a 2.1% probability of being fair. If you took the coin out of your pocket, it is almost certainly fair and you just saw a rare run. The p-value does not know where the coin came from. The same is true of scientific hypotheses.

## How to interpret a p-value: a worked example

Always interpret a p-value together with the difference, the confidence interval and the significance level you chose in advance. Here is an example with made-up data but real calculations.

We compare systolic blood pressure after 12 weeks in two groups of 60 patients:

| Group | Number | Mean (mmHg) | Standard deviation |
|---|---|---|---|
| New programme | 60 | 131.2 | 12.4 |
| Usual care | 60 | 136.4 | 12.8 |

1. **Null hypothesis.** Mean blood pressure is the same in both populations. The significance level is α = 0.05, two-sided, chosen before the analysis.
2. **Test.** Two independent groups and a continuous outcome: Welch's t-test. If you are unsure about the test, see [how to choose a statistical test](/en/blog/how-to-choose-statistical-test).
3. **Difference.** 136.4 − 131.2 = 5.2 mmHg.
4. **Standard error.** √(12.4²/60 + 12.8²/60) ≈ 2.30 mmHg.
5. **Test statistic.** t = 5.2 / 2.30 ≈ 2.26 with 117.9 degrees of freedom.
6. **P-value.** p = 0.026.
7. **Confidence interval.** The 95% CI for the difference runs from 0.6 to 9.8 mmHg, and Cohen's d is 0.41.

**Correct interpretation:** if the two programmes did not differ, a difference of at least 5.2 mmHg in either direction would occur in about 2.6% of repetitions of such a study. That is below 0.05, so we reject the null hypothesis.

**What the interval adds:** the data are compatible with a difference of only 0.6 mmHg, but also with one of almost 10 mmHg. If we regard 5 mmHg as clinically important, the study suggests that there is an effect, but does not show convincingly that it is large enough. The p-value alone would not have told you that.

## What a p-value does not mean

A p-value does not measure the truth of a hypothesis, the strength of an effect or the quality of a study. The table lists the most common misinterpretations and what is wrong with them.

| Misinterpretation | Why it is wrong |
|---|---|
| "p = 0.03 means a 3% probability that the null hypothesis is true" | The p-value is calculated on the condition that H₀ is true. It cannot be the probability of H₀ itself. |
| "There is a 97% probability that the effect is real" | The same error turned around. Such a probability also needs prior information on how plausible the effect is. |
| "A 3% probability that the result is due to chance" | The calculation already assumes only chance is at work. It does not compare chance with other explanations. |
| "p > 0.05 proves there is no effect" | Absence of evidence for an effect is not evidence of its absence. |
| "p = 0.001 is a stronger effect than p = 0.04" | The p-value also depends on the number of participants, not only on the effect. |
| "A significant result is clinically important" | Statistical significance and clinical importance are different things. |
| "95% of repeat studies will be significant" | That is a question about power, not about the p-value. |

The last row surprises many people. Suppose you obtained exactly p = 0.05 and the true effect is exactly as large as the one you observed. The probability that a new study of the same size gives p < 0.05 is then only about **50%**. With p = 0.01 it is about 73%. A single significant result is rarely the last word.

In 2016 the American Statistical Association published a [dedicated statement on p-values](https://doi.org/10.1080/00031305.2016.1154108). Its main points agree with the table: a p-value does not measure the probability that a hypothesis is true, does not measure the size of an effect and should not be the only basis for a scientific conclusion.

## How likely is a significant result to be a false positive

That probability is not 5%. It depends on the power of the study and on how often the hypotheses being tested are true. The level α = 0.05 means something else: when there is **no** effect, 5% of tests will give a false positive.

Imagine 1,000 tested hypotheses, of which only 100 are true. Power is 80% and α = 0.05:

- of the 100 real effects you will detect 80;
- of the 900 non-existent effects, 45 will come out "significant" by chance;
- that makes 125 significant results, of which 45 are false, or **36%**.

This is how that share changes under other conditions:

| Share of true hypotheses | 20% power | 50% power | 80% power |
|---|---|---|---|
| 10% | 69% | 47% | 36% |
| 30% | 37% | 19% | 13% |
| 50% | 20% | 9% | 6% |

The cells show the share of false positives among all significant results. The lesson is practical: a significant result from a small study of an unexpected hypothesis deserves caution. That is why [sample size and power analysis](/en/blog/sample-size-power-analysis) matter not only for detecting an effect, but also for being able to believe what you detected.

## Why sample size changes the p-value

For the same effect, a larger sample gives a smaller p-value because the estimate is more precise. The table shows this for an identical observed difference of 2 mmHg with a standard deviation of 12 mmHg in each group (d ≈ 0.17):

| Participants per group | p-value | 95% confidence interval (mmHg) |
|---|---|---|
| 20 | 0.60 | −5.7 to 9.7 |
| 50 | 0.41 | −2.8 to 6.8 |
| 100 | 0.24 | −1.3 to 5.3 |
| 200 | 0.096 | −0.4 to 4.4 |
| 300 | 0.042 | 0.1 to 3.9 |
| 500 | 0.009 | 0.5 to 3.5 |
| 1,000 | < 0.001 | 0.9 to 3.1 |

The difference is the same in every row. Only the precision with which we know it changes. Two rules follow:

- **In very large samples** almost any difference becomes significant. With 10,000 people per group, a difference of 0.5 mmHg gives p = 0.003, although it hardly matters to an individual patient.
- **In small samples** even important differences stay non-significant. With 15 people per group, a difference of 6 mmHg (d = 0.5) gives p = 0.18, with an interval from −3.0 to 15.0 mmHg.

## What p > 0.05 means

P > 0.05 means the data do not give you sufficient grounds to reject the null hypothesis. It does not mean the groups are the same. To see what the study really shows, look at the confidence interval:

- **A wide interval that includes zero and clinically important values.** The study is inconclusive. The example with 15 people per group is of this kind.
- **A narrow interval around zero with no clinically important values.** An important difference is unlikely. This is a useful negative result.

If your goal is to show that two treatments are comparable, an ordinary t-test is not suitable. Use an **equivalence test** (such as TOST) or a non-inferiority analysis with a margin chosen before data collection.

Do not write "there was no difference between the groups (p = 0.18)". Write "we found no statistically significant difference" and add the difference and its interval.

## Where the 0.05 threshold comes from

The 0.05 threshold is a convention, not a law of nature. It is a reasonable compromise for many studies, but there is no meaningful difference between p = 0.049 and p = 0.051. The corresponding z-values are 1.97 and 1.95. The data say practically the same thing, even though one result is labelled "significant" and the other is not.

So treat the p-value as a continuous quantity. Report p = 0.049 or p = 0.051, not just "significant" or "not significant". The α level is still useful when a decision has to be made, for example in a clinical trial. In that case you choose it in advance and do not change it after the analysis.

Sometimes a stricter threshold is needed. In genomic studies that test hundreds of thousands of variants, 0.05 would produce an enormous number of false findings.

## Significant versus non-significant is not a comparison

You often read: "Drug A has an effect (p = 0.016) and drug B does not (p = 0.11), so A is better." This conclusion is wrong. The difference between a significant and a non-significant result may itself not be significant.

An example: A lowers blood pressure by 6 mmHg and B by 4 mmHg, and the standard error of both estimates is 2.5 mmHg. This gives p = 0.016 for A and p = 0.11 for B. But the difference between them is only 2 mmHg with a standard error of 3.5, which gives p = 0.57. There are no grounds for claiming that A is better than B.

The right approach is to compare the two treatments **directly** or to test the interaction in a joint model. The same mistake is made with subgroups ("an effect in women but not in men") and with before-and-after comparisons run separately in each group.

## P-hacking: how misleading p-values arise

P-hacking is any practice in which the analysis is changed until p < 0.05 appears. It is often unintentional. The problem is that a p-value is only valid for an analysis that was planned in advance.

**Many tests.** If there is no real effect at all and you run 20 independent tests at α = 0.05, the probability that at least one is significant is about 64%. With 5 tests it is about 23%. Multiple comparisons without correction are one of the [five common statistical mistakes in dissertations](/en/blog/5-common-statistical-errors).

**Peeking at the data.** Say you compare two groups after every 10 new participants per group and stop at the first significant result. We simulated 100,000 such studies with no real effect and up to 100 participants per group. About **20%** of them gave a false positive, not 5%. If you need interim analyses, use methods designed for them, such as O'Brien-Fleming boundaries.

**Flexible decisions.** Removing "inconvenient" values, switching the primary outcome, or trying several tests and reporting only the best one.

The protection is simple:

1. Describe the primary outcome, the test and the significance level before you see the data.
2. Separate pre-planned analyses from exploratory ones and say so openly.
3. Report all the tests you ran, not only the significant ones.
4. Apply a correction for multiple comparisons when it is needed.

## How to report a p-value in a dissertation

Report the exact p-value, the test, the effect size and the confidence interval. A few practical rules:

- Give the **exact value**: p = 0.026, not p < 0.05.
- For very small values write **p < 0.001**. SPSS shows ".000" or "<.001", but a p-value is never exactly zero.
- Two or three decimal places are enough.
- State whether the test is **two-sided**. That is what readers expect.
- Avoid "a trend towards significance" and "almost significant".
- Check the style your journal or university requires. APA style, for example, omits the leading zero (p = .026).

A template for the results section:

> *"Mean systolic blood pressure at 12 weeks was lower in the new programme group (M = 131.2, SD = 12.4) than in the usual care group (M = 136.4, SD = 12.8). The difference was 5.2 mmHg (95% CI 0.6 to 9.8), Welch's t(117.9) = 2.26, p = 0.026, d = 0.41."*

A template for a non-significant result:

> *"We found no statistically significant difference between the groups (difference 6.0 mmHg, 95% CI −3.0 to 15.0, p = 0.18). Because the confidence interval is wide, a clinically important difference cannot be ruled out."*

## A checklist before you interpret a p-value

Before you write your conclusion, answer these questions:

1. What exactly is the null hypothesis?
2. Is the test appropriate and are its assumptions met?
3. Was the analysis planned in advance, or is it exploratory?
4. How many tests were run in total, and is a correction needed?
5. How large is the effect and what is its confidence interval?
6. Does an effect of that size matter to patients or to practice?
7. Does the result fit with what is already known?

If you can answer all seven, the p-value will take its proper place: a useful part of the evidence, but not a verdict.

## Conclusion

A p-value measures how incompatible the data are with the null hypothesis. It does not tell you whether the hypothesis is true, how large the effect is or whether it matters. That is the job of effect sizes, confidence intervals, good design and replication.

If you are not sure how to interpret your results, or a reviewer has questioned your p-values, see [statistics for publication and replies to reviewers](/en/services/publication-statistics) or [contact us](/en/contact). We will review the analysis and help you word your conclusions accurately.
