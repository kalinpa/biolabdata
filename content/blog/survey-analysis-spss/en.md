---
title: "How to Analyze Survey Data in SPSS: Step-by-Step Guide"
description: "How to analyze survey data in SPSS step by step: coding, missing answers, Cronbach's alpha, choosing a test, a fully worked example and common mistakes."
date: "2026-12-28"
author: "Kalin"
category: "SPSS"
image: "/blog/survey-analysis-spss.webp"
imageAlt: "Survey sheets whose answers flow into a grid of data and then into bars showing the results"
keywords: ["how to analyze survey data in SPSS", "survey analysis SPSS", "questionnaire data analysis", "coding survey data", "Likert scale SPSS", "Cronbach's alpha", "thesis survey", "dissertation statistics"]
related: ["thesis-empirical-chapter", "how-to-choose-statistical-test", "p-value-interpretation"]
takeaways:
  - "Survey data are analyzed in SPSS in six steps: import, coding, data checks, scale reliability, descriptive statistics and tests for each hypothesis."
  - "In SPSS each respondent is one row and each question is one column. A question that allows several answers needs one column per answer option."
  - "Codes such as 99 for \"no answer\" must be declared in the Missing column, otherwise SPSS treats them as real answers and distorts the means."
  - "Reverse-worded items must be recoded before you calculate Cronbach's alpha and before you compute the scale score."
  - "The hypothesis determines the test: chi-square for two categorical questions, a t-test or Mann-Whitney for two groups, correlation for two scales."
faq:
  - q: "How do I import a Google Forms survey into SPSS?"
    a: "Open the responses in Google Sheets and download them as an Excel file (.xlsx). In SPSS choose File > Import Data > Excel and select the file. The first row should contain the variable names. Then recode text answers into numbers and add value labels."
  - q: "How do I code survey answers in SPSS?"
    a: "Give each answer a number and record its meaning in the Values column of Variable View, for example 1 = strongly disagree and 5 = strongly agree. For yes/no questions, 0 = no and 1 = yes is convenient. Numbers assigned to categories are only labels and should not be averaged."
  - q: "Which statistical test should I use for survey data?"
    a: "It depends on the hypothesis and the question type. Use chi-square for two categorical questions. To compare two groups, use Mann-Whitney for a single Likert item and usually Welch's t-test for a multi-item scale. For the relationship between two scales, use Pearson or Spearman correlation."
  - q: "How do I analyze a multiple-answer question in SPSS?"
    a: "Create one column per answer option, with 1 = selected and 0 = not selected. Combine them under Analyze > Multiple Response > Define Variable Sets, then run Frequencies from the same menu. Percentages of respondents can add up to more than 100% because one person can select several options."
  - q: "Do I need Cronbach's alpha for every survey?"
    a: "No. Cronbach's alpha only makes sense when several questions measure the same thing and you combine them into one score. It is not calculated for stand-alone questions such as sex, age or a single yes/no question."
  - q: "Are percentages and charts enough to analyze a survey?"
    a: "They are enough if your aim is only to describe the answers. If you have a hypothesis about a difference between groups or a relationship between questions, you also need a statistical test. Check your department's requirements as well."
---

**To analyze survey data in SPSS, work through six steps: import the answers, code them as numbers, check the data, assess the reliability of your scales, describe the sample and test your hypotheses.** The tests themselves take minutes. Most of the time, and most of the mistakes, are in preparing the file.

This guide covers each step with its menu path and follows one example from start to finish. If your responses are already in and the deadline is close, see what our [survey analysis in SPSS](/en/services/spss-analysis) includes. We can do the analysis for you or work through it with you.

## The example used in this guide

All the numbers below come from one teaching dataset. We generated it for this article, so it **does not describe a real study**. The results are genuinely calculated from it, though, and show what to look for in your own output.

Imagine a survey of 120 students about online learning. It contains:

- **work:** do you have a job while studying (0 = no, 1 = yes);
- **hours:** hours per week of independent work with online materials;
- **q1 to q6:** six satisfaction statements rated from 1 (strongly disagree) to 5 (strongly agree);
- **rec:** would you recommend online learning (0 = no, 1 = yes).

Statement q4 is reverse-worded: "I often find it hard to follow the online lectures." A high rating here means **low** satisfaction. This will matter in step 4.

There are three hypotheses:

1. Students with and without a job differ in satisfaction.
2. Students with and without a job differ in whether they would recommend online learning.
3. Satisfaction is related to hours of independent work.

## Step 1: Import the survey into SPSS

A Google Forms or Microsoft Forms survey is downloaded as an Excel file and opened in SPSS with **File > Import Data > Excel**. In the dialog, tick the option that the first row contains variable names.

Tidy the table in Excel before you import it:

- **One row is one respondent.** Nobody should take up two rows.
- **One column is one question.** Use short names without spaces: `age`, `work`, `q1`, `q2`.
- **No merged cells, color coding or totals** below the data. SPSS would read a totals row as another respondent.
- **No personal data.** Delete names and email addresses. A respondent number (`id`) is enough for the analysis.

If the survey was on paper, number the sheets and use the same number as the `id`. When a value looks suspicious, you can find the original immediately.

Save the file as .sav right after importing and leave the original Excel file untouched. It is your backup.

## Step 2: Code the survey answers

Coding means that every answer gets a number and SPSS knows what that number stands for. You do this in **Variable View** (the tab at the bottom left), where each row is one variable.

| Column | What to enter | Example |
|---|---|---|
| Name | short name without spaces | `q1` |
| Type | Numeric for everything you will analyze | Numeric |
| Label | full wording of the question | "I am satisfied with the quality of the online lectures" |
| Values | meaning of each code | 1 = strongly disagree … 5 = strongly agree |
| Missing | code for a missing answer | 99 |
| Measure | level of measurement | Nominal, Ordinal or Scale |

The **Measure** column describes the type of variable. Sex and field of study are Nominal. A single Likert item is Ordinal. Age, hours and a multi-item score are Scale.

### If the answers are text rather than numbers

Google Forms often stores the answer as text, for example "Strongly agree". Recode it with **Transform > Recode into Different Variables**, assigning a number to each text value.

Be careful with **Automatic Recode**. It is quick, but it assigns codes in alphabetical order. "Agree" would get the lowest code and "Strongly disagree" the highest, so the scale would lose its meaning.

### Questions with more than one answer

A question such as "Which platforms do you use?" does not fit into one column. Create one column per platform, with 1 = selected and 0 = not selected. Then combine them with **Analyze > Multiple Response > Define Variable Sets**. The same menu gives you frequencies and crosstabs for the whole question.

## Step 3: Check the data and the missing answers

Before any analysis, run **Analyze > Descriptive Statistics > Frequencies** for all questions. You are looking for three things: impossible values (such as 6 on a 1-to-5 scale), duplicate respondents and the number of missing answers.

The most costly mistake here is **a 99 code that has not been declared as missing**. In our example, only one of the 120 students skipped q5 and was entered as 99. Look at what happens to the mean:

| Situation | Mean of q5 |
|---|---|
| 99 counted as an answer | 3.88 |
| 99 declared as missing | 3.08 |

A single code raises the mean by 0.8 points on a 1-to-5 scale, and SPSS gives no warning. Fill in the Missing column before you calculate anything.

Also ask why answers are missing. If they are few and scattered, they are usually not a serious problem. If one particular question was skipped by many people, say so in the text. We cover this problem in the article on [common statistical mistakes](/en/blog/5-common-statistical-errors).

## Step 4: Reverse items and check reliability

When several questions measure the same thing, they are combined into one scale. Two things come first: reverse-worded items are recoded, and reliability is checked.

**Reversing.** Choose **Transform > Recode into Different Variables**, create a new variable `q4r` and set 1→5, 2→4, 3→3, 4→2, 5→1. Keep the original `q4` so you can check your work.

**Reliability.** Choose **Analyze > Scale > Reliability Analysis**, move the six items across and keep the Alpha model. Under **Statistics**, tick **Scale if item deleted**.

This is what the example gives for the 116 respondents with complete answers:

| Version | Cronbach's alpha |
|---|---|
| q4 not reversed | 0.55 |
| q4 reversed (q4r) | 0.87 |

These are the same people and the same answers, yet the conclusion is completely different. With an alpha of 0.55 you might decide the questionnaire is unusable, when in fact one recode was forgotten.

The warning sign is in the **Item-Total Statistics** table. Without reversing, q4 has a "Corrected Item-Total Correlation" of −0.65. **A clearly negative correlation with the other items almost always means an item was not reversed.** After recoding, all six values lie between 0.64 and 0.72.

Alpha values of about 0.7 and above are usually considered acceptable. That is a guideline, not a law, because alpha also rises with the number of items. A high alpha does not prove that the scale measures what you intended, either.

## Step 5: Compute the score and describe the sample

The scale score is computed with **Transform > Compute Variable**. In the example, the expression is `MEAN.5(q1, q2, q3, q4r, q5, q6)`. The 5 after the dot means: calculate the mean only if the person answered at least five of the six questions.

This keeps the four students who each skipped one answer. If you write `q1 + q2 + ...` instead, SPSS drops them, because a sum with a missing value is itself missing.

Then describe the sample and the answers:

- **categorical questions:** count and percentage (Frequencies);
- **single Likert items:** distribution of answers and the median;
- **scale scores and quantitative variables:** mean and standard deviation, or median and interquartile range if the data are skewed (Descriptives or Explore).

Here is the distribution of q1 as you would read it from the Frequencies table:

| Answer | Count | Valid Percent |
|---|---|---|
| 1 Strongly disagree | 11 | 9.2 |
| 2 Disagree | 22 | 18.5 |
| 3 Neither agree nor disagree | 37 | 31.1 |
| 4 Agree | 32 | 26.9 |
| 5 Strongly agree | 17 | 14.3 |
| Total | 119 | 100.0 |

SPSS shows two percentage columns. **Percent** is based on all 120 people and **Valid Percent** on the 119 who answered. Valid Percent is usually the one to report, together with the number of missing answers. In the text, write: "Of the 119 students who answered, 49 (41.2%) agreed or strongly agreed."

## Step 6: Choose the right test for your survey

The test depends on two things: what the hypothesis says and what type of variables it involves. A handful of situations covers most surveys:

| Hypothesis | Test | SPSS path |
|---|---|---|
| Relationship between two categorical questions | Chi-square or Fisher's exact test | Analyze > Descriptive Statistics > Crosstabs |
| Two groups, scale score | Welch's t-test | Analyze > Compare Means > Independent-Samples T Test |
| Two groups, single Likert item | Mann-Whitney U | Analyze > Nonparametric Tests > Legacy Dialogs > 2 Independent Samples |
| Three or more groups, scale score | ANOVA | Analyze > Compare Means > One-Way ANOVA |
| Three or more groups, single item | Kruskal-Wallis | Analyze > Nonparametric Tests > Legacy Dialogs > K Independent Samples |
| Relationship between two scales | Pearson or Spearman correlation | Analyze > Correlate > Bivariate |

In some newer versions, the Compare Means menu is called **Compare Means and Proportions**. The tests inside are the same.

If your situation is not in the table, for example because the same people completed the survey twice, use the full guide on [how to choose a statistical test](/en/blog/how-to-choose-statistical-test).

## Worked example: three hypotheses and what to read from the output

SPSS returns several tables for each hypothesis. These are the numbers you need.

### Hypothesis 1: satisfaction with and without a job

We compare the scale score between two groups with a t-test. The **Independent Samples Test** table has two rows. We use the lower one, "Equal variances not assumed". This is Welch's t-test, which does not require equal variances.

- No job: n = 66, mean 3.39, standard deviation 0.88.
- Job: n = 54, mean 3.06, standard deviation 0.86.
- Difference: 0.33 points, 95% confidence interval from 0.01 to 0.65.
- t = 2.07, df = 114.24, p = 0.040, Cohen's d = 0.38.

How to report it: *"Students without a job were more satisfied (M = 3.39, SD = 0.88) than students with a job (M = 3.06, SD = 0.86), t(114.24) = 2.07, p = 0.040, d = 0.38, difference 0.33 (95% CI 0.01 to 0.65)."*

The lower limit of the interval is almost zero. The data are compatible with a negligible difference as well as a noticeable one, so the conclusion should be cautious.

### Hypothesis 2: would they recommend it

Both questions are categorical, so we use Crosstabs. Under **Statistics**, tick Chi-square and Phi and Cramer's V. Under **Cells**, tick Row percentages and Expected counts.

| | Would not recommend | Would recommend | Total |
|---|---|---|---|
| No job | 33 (50.0%) | 33 (50.0%) | 66 |
| Job | 37 (68.5%) | 17 (31.5%) | 54 |

The smallest expected count is 22.5, well above 5, so the chi-square test is appropriate. Read the **Pearson Chi-Square** row: χ²(1) = 4.19, p = 0.041, φ = 0.19 (from the Phi row).

For a 2×2 table SPSS shows other rows too. Here "Continuity Correction" gives p = 0.063, while Fisher's exact test gives p = 0.044. **Do not pick the row by checking which one is below 0.05.** Decide which test you will use before you see the result, and state it in your methods.

### Hypothesis 3: satisfaction and hours of independent work

In Bivariate we tick Spearman, because hours are often skewed and the relationship may not be linear. The result is ρ = 0.50, p < 0.001, n = 120. More satisfied students spend more hours working independently.

If SPSS shows ".000" or "<.001", always write p < 0.001 in the text. The probability is never exactly zero. Remember too that correlation does not tell you the cause. Satisfied students may study more, or studying more may lead to satisfaction.

### What about a single question?

If we wanted to compare only q1 between the groups, we would use Mann-Whitney: U = 1423, Z = −1.83, p = 0.068. The share who agree is 47.7% among students without a job and 33.3% among those with one. The scale score gives a clearer signal, because six questions measure more precisely than one.

## How many tests are too many

Surveys tempt you to test everything against everything. With 20 questions and 5 demographic variables, that is 100 tests. Even if no relationship exists at all, you would still expect about 5 "significant" results at the 0.05 level.

Our example shows how fragile values around 0.04 are. The three p-values are 0.040, 0.041 and below 0.001. With a Holm correction for three tests, the first two become 0.081 and are no longer significant. Only the relationship with hours remains.

The rule is simple: test the hypotheses you wrote down in advance. Present everything else as descriptive or exploratory. We explain how to read p-values close to the threshold in the article on [p-value interpretation](/en/blog/p-value-interpretation).

## Save your syntax

Every analysis dialog in SPSS has a **Paste** button, which writes the command as text instead of running it. You can then repeat the whole analysis in one go, for example if your supervisor asks you to exclude two respondents. The syntax for the example looks like this:

```
MISSING VALUES q1 TO q6 (99).
RECODE q4 (1=5) (2=4) (3=3) (4=2) (5=1) INTO q4r.
COMPUTE sat = MEAN.5(q1, q2, q3, q4r, q5, q6).
EXECUTE.

RELIABILITY
  /VARIABLES=q1 q2 q3 q4r q5 q6
  /SCALE('Satisfaction') ALL
  /MODEL=ALPHA
  /SUMMARY=TOTAL.

T-TEST GROUPS=work(0 1)
  /VARIABLES=sat.

CROSSTABS
  /TABLES=work BY rec
  /STATISTICS=CHISQ PHI
  /CELLS=COUNT ROW EXPECTED.

NONPAR CORR
  /VARIABLES=sat hours
  /PRINT=SPEARMAN TWOTAIL.
```

The shorthand `q1 TO q6` works when the six questions sit next to each other in the file.

## Common mistakes in SPSS survey analysis

- **Averaging nominal codes.** A mean of 1.45 for "sex" tells you nothing. Report counts and percentages.
- **Undeclared missing codes.** One 99 is enough to distort a result, as q5 showed.
- **A forgotten reverse item.** Check the sign in Item-Total Statistics before you delete an item from the scale.
- **One alpha for the whole questionnaire.** Reliability is calculated separately for each scale, not for all questions at once.
- **Crosstabs with counts only.** When groups differ in size, compare percentages rather than counts.
- **"No significant difference, so the groups are the same."** In a small sample the test may simply lack sensitivity. That is why the number of respondents is planned in advance; see [sample size and power analysis](/en/blog/sample-size-power-analysis).
- **Overgeneralizing.** A survey shared in two Facebook groups does not represent all students in the country. Describe how respondents were recruited.

## What to write in your thesis or dissertation

The description should let another person repeat the analysis. Include:

- how and when the survey was run, how many people answered, and how many responses were excluded and why;
- how answers were coded and which items were reversed;
- how the scale score was computed and the Cronbach's alpha for each scale;
- which test was used for each hypothesis;
- the test statistic, degrees of freedom, exact p-value and effect size;
- the SPSS version.

Sample methods text: *"Satisfaction was computed as the mean of six statements (1 to 5) when at least five were answered. One statement was reverse-coded. The scale showed good reliability (Cronbach's alpha = 0.87, n = 116). Groups were compared with Welch's t-test, categorical variables with the chi-square test, and relationships with Spearman correlation. The significance level was 0.05."*

Do not paste SPSS tables straight into the text. Build your own tables with only the numbers you need. For the structure of the whole chapter, see [how to write a thesis results chapter](/en/blog/thesis-empirical-chapter).

## When to get help

You can analyze most surveys with one scale and two or three hypotheses yourself by following the steps above. It makes sense to ask for help when:

- the questionnaire has several subscales and needs a factor analysis;
- you want to account for age, sex and other factors at the same time;
- the same people answered more than once;
- alpha is low and you cannot see why;
- your supervisor or a reviewer has sent the analysis back with comments.

If the survey is for a bachelor's or master's thesis, see our page on [thesis statistics help](/en/services/thesis-statistics) as well.

## Conclusion

A good survey analysis in SPSS depends more on preparation than on the tests. Code carefully, declare missing answers, reverse the reverse-worded items and check reliability. Then choose one test for each hypothesis you wrote down in advance, and report the effect size along with the p-value.

If you would rather hand the work to a specialist, or want a completed analysis checked, see our [SPSS and R data analysis service](/en/services/spss-analysis) or [send us your survey](/en/contact). Within 24 hours you will get a free assessment of which analysis is needed, how long it will take and what it will cost.
