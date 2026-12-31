---
title: "How to Write a Thesis Results Chapter: Worked Example"
description: "How to write a thesis results chapter step by step: structure, methods, tables, hypothesis tests, a fully worked example and sentences you can adapt."
date: "2026-12-31"
author: "Kalin"
category: "Thesis writing"
image: "/blog/thesis-empirical-chapter.webp"
imageAlt: "An open white book in which colored spheres settle into a table, bars and steps"
keywords: ["thesis results chapter", "how to write a results chapter", "empirical chapter thesis", "reporting survey results", "hypothesis testing thesis", "results and discussion", "master's thesis statistics", "thesis methodology"]
related: ["survey-analysis-spss", "how-to-choose-statistical-test", "p-value-interpretation"]
takeaways:
  - "The results chapter of a thesis presents your own study: who took part, what the data show and whether they support your hypotheses."
  - "A reliable order is: aim and hypotheses, methods, respondent profile, results by topic, hypothesis tests, discussion with limitations, conclusions."
  - "Test each hypothesis with one test chosen in advance, and finish with a clear sentence saying whether it is supported."
  - "For every test report the statistic, degrees of freedom, exact p-value and effect size, and give counts alongside percentages."
  - "An unsupported hypothesis does not ruin a thesis. Report the result honestly and discuss possible explanations."
faq:
  - q: "What should a thesis results chapter include?"
    a: "It usually includes a description of the participants, the results in tables and figures, and a test of each hypothesis. In many programs the empirical part also covers the methods, the discussion and the conclusions. Check your department's guidelines for the exact sections."
  - q: "How long should a results chapter be?"
    a: "There is no universal rule. Length depends on your department's guidelines and on the number of hypotheses. It matters more that every table answers a research question and every hypothesis gets a clear answer."
  - q: "What if my hypothesis is not supported?"
    a: "Say that the hypothesis is not supported and report the test, p-value and effect size. Then discuss possible reasons, such as a small sample or a weak relationship. Do not rewrite the hypothesis afterwards, and do not switch tests until something becomes significant."
  - q: "What is the difference between results and discussion?"
    a: "Results state what the data show: numbers, tables and tests. Discussion explains what they mean, how they relate to the literature and what the limitations are. Some departments combine the two, but even then the number comes first and the interpretation second."
  - q: "Should I include all my SPSS tables in the thesis?"
    a: "No. Include only the tables that address your aim and hypotheses, rebuilt in a clean format. The questionnaire and any extra tables go in an appendix if your department allows it."
  - q: "Can I write a results chapter without statistical tests?"
    a: "Yes, if your aim is purely descriptive or the study is qualitative, for example based on interviews. If you have a hypothesis about a difference or a relationship in quantitative data, percentages are not enough and you need a statistical test."
---

**A thesis results chapter presents your own study: who took part, what the data show and whether they support your hypotheses.** The empirical part as a whole follows a steady order: methods, respondent profile, results, hypothesis tests, discussion and conclusions. Keep to that order and the chapter becomes much easier to write.

This guide goes through each section with sentences you can adapt and one example from start to finish. If your data are in but the analysis is holding you up, see what our [thesis statistics help](/en/services/thesis-statistics) includes.

## What goes into the empirical part of a thesis

The empirical part has about seven sections that lead the reader from the question to the answer. Some departments spread them over separate methods, results and discussion chapters, and others keep them together, so read your guidelines first. If you have none, this structure works:

| Section | Question it answers | What it includes |
|---|---|---|
| Aim, objectives and hypotheses | What am I testing? | one aim, a few objectives, numbered hypotheses |
| Methods | How did I test it? | participants, instrument, period, statistical methods |
| Respondent profile | Who did I study? | one table with counts and percentages |
| Results by topic | What did people answer? | tables, a few figures, short text |
| Hypothesis tests | Are they supported? | one test per hypothesis |
| Discussion and limitations | What does it mean? | comparison with the literature, weak points |
| Conclusions and recommendations | What follows? | short answers to the aim and objectives |

The literature review says what is already known, and the empirical part says what you found. The two need to connect. Any concept you measure should be explained in the review, and each hypothesis should follow from it.

## Where to start before you write

Start with the hypotheses, not the charts. Draw up a small working table that lists, for each hypothesis, the variables that measure it and the test that checks it. It takes little time and organizes the whole chapter.

Here it is for our example, a thesis on flexible working hours and job satisfaction in one retail company.

| Hypothesis | Variables | Test |
|---|---|---|
| H1: Employees with flexible hours are more satisfied | working hours (2 groups), satisfaction score | Welch's t-test |
| H2: Intention to leave is related to the type of working hours | working hours, intention (yes/no) | chi-square |
| H3: Satisfaction differs by length of service | length of service (3 groups), satisfaction score | ANOVA |

If you are not sure what belongs in the last column, use our guide on [how to choose a statistical test](/en/blog/how-to-choose-statistical-test). What matters is that you choose the test **before** you see the result.

Check the reverse as well. Are there survey questions that serve no hypothesis or objective? They do not have to appear in the main text.

## About the example data

The numbers in this article come from a teaching dataset we generated for it. It **does not describe a real company or a real survey**. The calculations are genuine, though, so they show what a finished chapter looks like.

The setup is as follows. The survey went to 150 employees, 104 replied, and 8 responses were dropped because they were incomplete. That leaves 96 valid responses. Satisfaction is measured with five statements rated from 1 (strongly disagree) to 5 (strongly agree).

## How to write the methods section

The methods section describes the study so that someone else could repeat it. Write it in the past tense and leave results out. Cover five things:

1. **Design and period.** For example, a one-time survey carried out between two specific dates.
2. **Participants.** Who was invited, how you reached them, how many replied, and how many were excluded and why.
3. **Instrument.** The number of questions, the scale and the source of the questionnaire. If you wrote it yourself, say so.
4. **Ethics.** Voluntary participation, anonymity and consent.
5. **Statistical methods.** The test for each hypothesis, the significance level, and the software with its version.

Sample text for our case:

> *"A one-time anonymous survey was conducted. Of the 150 employees invited, 104 (69.3%) replied. Eight responses were excluded as incomplete, leaving 96 for analysis. Satisfaction was calculated as the mean of five statements rated from 1 to 5 (Cronbach's alpha = 0.81). Groups were compared with Welch's t-test and one-way ANOVA, and the relationship between categorical variables was tested with the chi-square test. All tests were two-sided with a significance level of 0.05."*

Cronbach's alpha shows how well the five statements hang together, and 0.81 is usually considered good. Our article on [how to analyze survey data in SPSS](/en/blog/survey-analysis-spss) shows how to code a survey and calculate alpha.

Do not skip the sampling method. If you sent the link to colleagues and friends, that is a convenience sample. There is nothing shameful about it, but you have to say so.

## How to present the respondent profile

Present the respondent profile in one combined table instead of a separate pie chart for each characteristic. Give a count and a percentage for every category. In SPSS, the numbers come from **Analyze > Descriptive Statistics > Frequencies**.

| Characteristic | Category | Count (n = 96) | % |
|---|---|---|---|
| Sex | women | 63 | 65.6 |
| | men | 33 | 34.4 |
| Age | 18–30 years | 37 | 38.5 |
| | 31–45 years | 38 | 39.6 |
| | over 45 years | 21 | 21.9 |
| Education | secondary | 27 | 28.1 |
| | bachelor's | 39 | 40.6 |
| | master's | 30 | 31.3 |
| Length of service | up to 5 years | 42 | 43.8 |
| | 6–10 years | 29 | 30.2 |
| | over 10 years | 25 | 26.0 |
| Working hours | flexible | 44 | 45.8 |
| | fixed | 52 | 54.2 |

Below the table, write two or three sentences with the main points: *"Most respondents were women (65.6%). The largest group had up to 5 years of service (43.8%). Flexible hours were reported by 44 respondents (45.8%)."* Do not retell every row, because the reader can see the table.

## How to report results question by question

Report results in a simple pattern: the table, the main observation, and one number to support it. Group questions by topic rather than giving each one its own page.

| Statement | Agree, n (%) | Mean | Standard deviation |
|---|---|---|---|
| I am satisfied with my working conditions | 46 (47.9) | 3.38 | 1.06 |
| I manage to balance work and private life | 38 (39.6) | 3.20 | 1.00 |
| I feel that my work is valued | 43 (44.8) | 3.39 | 1.01 |
| My workload is realistic | 39 (40.6) | 3.27 | 0.97 |
| I would recommend the company as an employer | 40 (41.7) | 3.25 | 1.03 |
| **Overall satisfaction score** | | 3.30 | 0.76 |

"Agree" means the respondent chose 4 or 5. The accompanying text can be short:

> *"Overall satisfaction was slightly above the midpoint of the scale (M = 3.30, SD = 0.76). Agreement was highest for satisfaction with working conditions (47.9%) and lowest for balancing work and private life (39.6%)."*

Notice what is missing: any explanation of why. That belongs in the discussion.

### Table or figure

Use a table when the reader needs exact numbers, and a figure when you want to show a pattern or a difference. **Do not show the same data in both.** For rating-scale answers, bars are easier to read than pie charts, especially with five categories.

Give every table and figure a number, a title and the number of respondents. Refer to the number in the text ("see Table 2") rather than to the position ("the table below"), because positions shift during editing.

## How to test and report hypotheses in a thesis

Handle each hypothesis in four short steps: restate it, name the test, give the result and say whether it is supported. Use the same pattern every time. Here, repetition helps the reader.

### H1: flexible hours and satisfaction

The SPSS path is **Analyze > Compare Means > Independent-Samples T Test**. In some newer versions the menu is called **Compare Means and Proportions**. In the Independent Samples Test table, read the row "Equal variances not assumed", which is Welch's test.

- Flexible: n = 44, mean 3.53, standard deviation 0.64.
- Fixed: n = 52, mean 3.10, standard deviation 0.80.
- Difference 0.44 points, 95% confidence interval from 0.14 to 0.73.
- t = 2.96, df = 93.74, p = 0.004, Cohen's d = 0.60.

> *"Employees with flexible hours were more satisfied (M = 3.53, SD = 0.64) than those with fixed hours (M = 3.10, SD = 0.80), t(93.74) = 2.96, p = 0.004, d = 0.60. The difference was 0.44 points (95% CI 0.14 to 0.73). Hypothesis H1 is supported."*

### H2: working hours and intention to leave

Both variables are categorical, so we use **Analyze > Descriptive Statistics > Crosstabs**. Tick Chi-square under Statistics and row percentages under Cells.

| Working hours | Not considering leaving | Considering leaving | Total |
|---|---|---|---|
| Flexible | 35 (79.5%) | 9 (20.5%) | 44 |
| Fixed | 29 (55.8%) | 23 (44.2%) | 52 |

The smallest expected count is 14.7, so the chi-square requirement is met. The result is χ²(1) = 6.06, p = 0.014, φ = 0.25.

> *"Leaving was being considered by 44.2% of employees with fixed hours and 20.5% of those with flexible hours. The association was statistically significant, χ²(1, N = 96) = 6.06, p = 0.014, φ = 0.25. Hypothesis H2 is supported."*

### H3: satisfaction by length of service

There are three groups, so the test is **Analyze > Compare Means > One-Way ANOVA**.

| Length of service | n | Mean | Standard deviation |
|---|---|---|---|
| up to 5 years | 42 | 3.18 | 0.85 |
| 6–10 years | 29 | 3.37 | 0.72 |
| over 10 years | 25 | 3.41 | 0.64 |

The means rise slightly with length of service, but the difference is not statistically significant: F(2, 93) = 0.94, p = 0.395, η² = 0.02.

> *"No statistically significant difference in satisfaction was found by length of service, F(2, 93) = 0.94, p = 0.395, η² = 0.02. Hypothesis H3 is not supported."*

Do not write "length of service has no effect". The test only shows that the data are not enough to claim a difference. Our article on [p-value interpretation](/en/blog/p-value-interpretation) explains why these are not the same thing.

### Summarize the hypotheses in one table

A short table at the end of the section lets the committee see all the answers at once.

| Hypothesis | Result | Conclusion |
|---|---|---|
| H1: flexible hours and satisfaction | p = 0.004, d = 0.60 | supported |
| H2: working hours and leaving | p = 0.014, φ = 0.25 | supported |
| H3: satisfaction by length of service | p = 0.395, η² = 0.02 | not supported |

If you test several hypotheses, you may be asked about a correction for multiple comparisons. With a Holm correction, the three values become 0.012, 0.028 and 0.395. The conclusions here do not change.

## How to write the discussion and limitations

The discussion explains what the results mean without repeating every number. For each hypothesis, answer three questions: what did you find, does it agree with the literature you reviewed, and what else could explain it?

The third question is the most valuable. In our example, flexible hours **are associated with** higher satisfaction. A one-time survey cannot show that they **cause** it. Perhaps people in better positions are the ones who get flexible schedules. So write "is associated with" and "employees with… were more…", not "leads to" or "increases".

Be specific about limitations:

- **Sampling.** The data come from one company, so the findings cannot be extended to all employees in the country.
- **Non-response.** 46 of the 150 people invited did not reply, and their views may differ.
- **Number of participants.** With groups of 44 and 52, the t-test has 80% power for differences of about d = 0.58 or larger. Smaller differences can easily be missed. See [sample size and power analysis](/en/blog/sample-size-power-analysis) for how to plan the number in advance.
- **Self-report.** People describe their own opinion, which depends on the day and on how the question is asked.

Two or three honest limitations make a thesis stronger. The committee will notice them anyway.

## How to word the conclusions

Conclusions are short answers to the aim and objectives, with no new data. Check them against your introduction: every objective should have a matching conclusion.

A good conclusion from the example: *"In the company studied, employees with flexible hours were more satisfied and less likely to consider leaving than colleagues with fixed hours."* A bad one: *"It has been proven that flexible hours reduce staff turnover nationwide."* The second makes three mistakes. Statistics does not prove, an association is not a cause, and one company is not a country.

Recommendations should follow from the results. If you asked about working hours, do not recommend a change in salaries.

## Common mistakes in a results chapter

- **A chart for every question.** Twenty pie charts are not an analysis. Group and summarize.
- **Percentages without counts.** "50% of those with a master's degree" could be two people. Always give n.
- **Hypotheses without a test.** "It can be seen that women are more satisfied" is not a test.
- **Pasted SPSS tables.** They contain columns nobody needs. Build your own.
- **p = 0.000.** Write p < 0.001. SPSS is only rounding.
- **A hypothesis changed after the result.** Committees compare the introduction with the conclusions.
- **Different numbers for the same thing.** If the methods say 96 people and a table shows 94, explain the missing two.

You will find more examples in our article on [common statistical mistakes](/en/blog/5-common-statistical-errors).

## Checklist before you submit

Before you send the chapter to your supervisor, check that:

1. Every hypothesis has a test, a result and a concluding sentence.
2. The number of participants matches in the methods, tables and text.
3. The percentages within each characteristic add up to about 100.
4. Every table and figure has a number and a title and is mentioned in the text.
5. Decimals are formatted the same way throughout.
6. The software, its version and the significance level are stated.
7. The questionnaire is in an appendix.
8. The data file and syntax are saved in case someone asks to check them.

## When to get help

You can analyze a survey with a few simple hypotheses yourself by following the steps above. It makes sense to ask for help when you are unsure which test fits a hypothesis, when your scales do not behave as expected, or when your supervisor has returned the chapter with comments on the analysis.

Even if someone else does the calculations, you need to be able to explain every result at your defense. So ask not only "what came out" but also "why this test".

## Conclusion

A good thesis results chapter answers your research questions in a clear order: how the study was done, who it covers, what it shows and what follows from it. Start with the table of hypotheses and tests, report the numbers in the same pattern each time, and keep each result separate from its interpretation.

If you would like a specialist to prepare or check your tables, tests and interpretation, see our [data analysis for bachelor's and master's theses](/en/services/thesis-statistics) or [send us your topic and data](/en/contact). Within 24 hours you will get a free assessment with a timeline and a price.
