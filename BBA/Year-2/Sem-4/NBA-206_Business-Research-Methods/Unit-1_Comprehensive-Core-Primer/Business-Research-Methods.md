# Business Research Methods (`NBA 206`)

> **Course Metadata**
> - **Program:** BBA — Bachelor of Business Administration (`BBA`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `NBA-206` — Business Research Methods
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Research design, sampling methods, questionnaire construction, hypothesis testing, and SPSS reporting
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Business Research Methods (BRM) supplies the structured discipline required to turn vague managerial discomfort ("sales fell in tier-2 cities") into testable research questions, reliable field data, and defensible recommendations. Rigorous research balances **internal validity** (did the study actually measure cause and effect?), **external validity** (do results generalize beyond the sample?), and **reliability** (would repeated measurement yield consistent scores?).

The workflow starts with **research design**: *exploratory* designs clarify ambiguous problems via interviews or secondary literature; *descriptive* designs profile populations (who, what, where, how often) via surveys; and *causal/experimental* designs manipulate independent variables while controlling extraneous factors. Next comes **sampling**: *probability sampling* (simple random, systematic, stratified, cluster) assigns every population member a known nonzero selection probability, enabling statistical inference; *non-probability sampling* (convenience, quota, purposive, snowball) cuts cost when sampling frames do not exist, though formal generalization is restricted. Primary data collection relies on **measurement scales** (nominal, ordinal, interval, ratio) and well-crafted **questionnaires** free of leading, loaded, or double-barreled phrasing. Finally, **hypothesis testing** and **SPSS reporting** convert coded responses into $p$-values, confidence intervals, effect sizes, and plain-English executive tables.

```mermaid
flowchart TD
    A["Management Problem"] --> B["Research Design: Exploratory / Descriptive / Causal"]
    B --> C["Sampling Plan: Probability vs. Non-Probability"]
    C --> D["Instrument: Questionnaire & Reliability (Cronbach Alpha)"]
    D --> E["Data Coding and Cleaning in SPSS"]
    E --> F["Hypothesis Testing: t-test, ANOVA, Chi-Square, Regression"]
    F --> G["APA Tables and Managerial Report"]
```

| Test | Dependent Variable | Independent Variable / Groups | SPSS Menu Path |
| :--- | :--- | :--- | :--- |
| Independent $t$-test | Scale (interval/ratio) | 2 independent groups | Analyze → Compare Means → Independent-Samples T Test |
| One-Way ANOVA | Scale | 3+ independent groups | Analyze → Compare Means → One-Way ANOVA |
| Chi-Square ($\chi^2$) | Categorical | Categorical cross-tab | Analyze → Descriptive Statistics → Crosstabs |
| Pearson $r$ | Scale | Scale (linear association) | Analyze → Correlate → Bivariate |
| Multiple Regression | Scale | 2+ scale/dummy predictors | Analyze → Regression → Linear |

---

## 2. Core Equations, Formulas & Frameworks

- **Cochran Sample Size Formula (Large Population):**
  $$n_0 = \frac{z^2\,p(1-p)}{e^2}$$
  where $z$ is the confidence critical value (1.96 for 95%), $p$ is expected proportion (0.50 maximizes conservatism), and $e$ is margin of error.
- **Internal Consistency (Cronbach's Alpha):**
  $$\alpha = \frac{k}{k-1}\left(1 - \frac{\sum \sigma_i^2}{\sigma_T^2}\right)$$
  Values $\alpha \ge 0.70$ indicate acceptable internal reliability for multi-item Likert constructs.
- **One-Sample $t$-Statistic & Decision Rule:**
  $$t = \frac{\bar{x} - \mu_0}{s/\sqrt{n}}, \qquad \text{Reject } H_0 \text{ if } p < \alpha$$
- **Chi-Square Test of Independence:**
  $$\chi^2 = \sum \frac{(O - E)^2}{E}, \qquad df = (r-1)(c-1)$$
- **Error Matrix:** **Type I error ($\alpha$)** rejects a true null (false alarm); **Type II error ($\beta$)** fails to reject a false null (missed effect). Statistical power equals $1 - \beta$.

---

## 3. Worked Examples & Practice Questions

### Worked Example 1 — Sample Size Determination
A retail chain wants to estimate customer satisfaction proportion in Lucknow with 95% confidence ($z = 1.96$), margin of error $e = 0.05$, and unknown proportion ($p = 0.50$).

1. $n_0 = \dfrac{(1.96)^2(0.5)(0.5)}{(0.05)^2} = \dfrac{0.9604}{0.0025} = 384.16$.
2. Always **round up** to guarantee precision: sample at least **385 respondents** (add ~15–20% buffer for non-response).

### Worked Example 2 — Interpreting SPSS Output
An analyst runs an independent-samples $t$-test comparing average monthly spend between app users ($\bar{x}_1 = 2{,}450$ INR, $n_1 = 60$) and web-only users ($\bar{x}_2 = 2{,}100$ INR, $n_2 = 60$). Levene's Test shows $p = 0.34$ (equal variances assumed), and the two-tailed $t$-test yields $t(118) = 2.68, p = 0.008$.

1. Because Levene's $p > 0.05$, read the **top row** (*Equal variances assumed*) in SPSS.
2. Since $p = 0.008 < 0.05$, reject $H_0$: app users spend significantly more per month.
3. Also report practical significance (350 INR lift, or 16.7% higher spend) alongside the $p$-value.

### Practice Questions
1. Rewrite this flawed survey item properly: *"Do you agree that our fast checkout and friendly cashiers improve your shopping experience?"*
2. Differentiate between **stratified random sampling** and **cluster sampling**, giving one survey context suited to each.
3. Explain the **NOIR** measurement scale hierarchy and state which central tendency statistic fits each level.
4. Distinguish between **statistical significance** ($p < 0.05$) and **managerial significance** (effect size) in a sample of $n = 25{,}000$.

---

## 4. Quick Revision Summary

- **Pitfall:** Treating a 5-point Likert *single item* as pure ratio data—never say "a score of 4 is twice as satisfied as 2." Report medians/frequencies or aggregate validated multi-item constructs.
- **Pitfall:** Reading the wrong row of SPSS *Independent-Samples T Test* output—check Levene's Test *first*.
- **Null hypothesis ($H_0$)** always carries the equality sign ($=$, $\le$, $\ge$) and represents "no effect / no difference."
- Always **pilot-test** a questionnaire on 20–30 respondents before launching full fieldwork to catch ambiguous wording and compute preliminary Cronbach's $\alpha$.
- Avoid pasting raw SPSS screenshots into final reports; format clean summary tables showing $M$, $SD$, test statistic, $df$, $p$, and plain-language interpretation.

---

## 5. References & Further Reading

- OpenStax, *Introductory Statistics*: https://openstax.org/details/books/introductory-statistics
- NPTEL, *Research Methodology*: https://nptel.ac.in/
- SWAYAM, *Business Research Methods*: https://swayam.gov.in/
- National Digital Library of India (NDLI): https://ndl.iitkgp.ac.in/
