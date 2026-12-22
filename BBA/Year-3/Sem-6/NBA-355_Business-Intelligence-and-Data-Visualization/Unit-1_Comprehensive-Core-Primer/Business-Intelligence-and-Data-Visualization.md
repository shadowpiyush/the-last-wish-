# Business Analytics Specialization Compendium (`NBA 351`–`356`)

> **Course Metadata**
> - **Program:** BBA — Bachelor of Business Administration (`BBA`)
> - **Year / Semester:** Year 3, Semester 6
> - **Subject:** `NBA-355` — Business Intelligence and Data Visualization
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Descriptive & Predictive Analytics, R Programming, SPSS, BI Visualization, and Excel for Business
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

The six-paper BBA Business Analytics specialization builds a complete analytical pipeline—from spreadsheet modeling (`356`) and statistical reporting (`351`, `354`) to programmable modeling (`352`, `353`) and executive storytelling (`355`).

- **`NBA 351` Descriptive Analytics:** Summarizes historical datasets using central tendency (mean, median, mode), dispersion (range, IQR, variance, SD), skewness, kurtosis, cross-tabulations, and outlier detection (1.5×IQR fence).
- **`NBA 352` Predictive Analytics:** Fits supervised models—multiple linear regression (continuous targets), logistic regression (binary outcomes like churn/default), decision trees, and time-series smoothing/ARIMA—evaluated strictly on **holdout test data** to prevent overfitting.
- **`NBA 353` R Programming:** Reproducible statistical scripting using vectors, data frames, `tidyverse` (`dplyr` verbs: `filter`, `mutate`, `group_by`, `summarise`), `ggplot2` grammar of graphics, and base modeling (`lm()`, `glm()`).
- **`NBA 354` SPSS for Business:** GUI-driven statistical analysis—defining variable types/scales in *Variable View*, recoding, computing new variables, running reliability (`Cronbach's α`), `t`-tests, ANOVA, Chi-square, factor analysis, and regression diagnostics.
- **`NBA 355` BI & Visualization:** Connects Power BI/Tableau data models (star schema: fact + dimension tables) to interactive dashboards following Gestalt visual clarity, appropriate chart selection, and accessible color palettes.
- **`NBA 356` Excel for Business:** Everyday decision workbench: `XLOOKUP`/`INDEX-MATCH`, `SUMIFS`/`COUNTIFS`, PivotTables, What-If Analysis (Goal Seek, Data Tables), **Solver** optimization, and dynamic charts.

```mermaid
flowchart LR
    A["NBA 356: Excel Data Prep & Solver"] --> B["NBA 351: Descriptive Summary"]
    B --> C["NBA 354: SPSS Tests & Reporting"]
    B --> D["NBA 353: R Scripts (dplyr / ggplot2)"]
    D --> E["NBA 352: Predictive Models (OLS / Logit)"]
    E --> F["NBA 355: BI Dashboards (Star Schema)"]
```

| Course Code | Primary Tool / Focus | Core Functions / Workflows | Best Use Case |
| :--- | :--- | :--- | :--- |
| `NBA 351` | Summary Statistics | Mean/Median/IQR, Z-score, Boxplots | Profiling distributions & anomalies |
| `NBA 352` | Predictive Modeling | Regression, Classification, ARIMA | Churn, sales & credit-risk scoring |
| `NBA 353` | R Language | `dplyr`, `ggplot2`, `lm()`, `glm()` | Reproducible analytics & large tables |
| `NBA 354` | IBM SPSS | Crosstabs, ANOVA, Reliability, Factor | Survey research & academic papers |
| `NBA 355` | Power BI / Tableau | Star schema, DAX, Filters, KPI cards | Live executive monitoring |
| `NBA 356` | Microsoft Excel | `XLOOKUP`, PivotTables, Solver | Rapid finance/ops modeling |

---

## 2. Core Equations, Formulas & Frameworks

- **Interquartile Range (IQR) Outlier Fence (`NBA 351`):**
  $$\text{Lower} = Q_1 - 1.5\,\text{IQR}, \qquad \text{Upper} = Q_3 + 1.5\,\text{IQR}, \qquad \text{IQR} = Q_3 - Q_1$$
- **Logistic Regression Log-Odds (`NBA 352`):**
  $$\ln\!\left(\frac{p}{1 - p}\right) = \beta_0 + \beta_1 x_1 + \dots + \beta_k x_k, \qquad p = \frac{1}{1 + e^{-z}}$$
- **Classification Confusion Matrix Metrics (`NBA 352`):**
  $$\text{Precision} = \frac{TP}{TP + FP}, \qquad \text{Recall} = \frac{TP}{TP + FN}, \qquad F_1 = \frac{2PR}{P + R}$$
- **Multicollinearity Check (`NBA 352` / `354`):**
  $$\text{VIF}_j = \frac{1}{1 - R_j^2}$$
  Values $\text{VIF} > 5$ (or $> 10$) flag redundant predictors distorting regression coefficients.

---

## 3. Worked Examples & Practice Questions

### Worked Example 1 — `dplyr` Pipeline in R (`NBA 353`)
Summarize average order value by region for completed orders in 2026:
```r
library(dplyr)

regional_kpi <- orders |>
  filter(status == "Completed", year == 2026) |>
  group_by(region) |>
  summarise(
    orders_n = n(),
    avg_val  = mean(order_value, na.rm = TRUE),
    rev_tot  = sum(order_value, na.rm = TRUE)
  ) |>
  arrange(desc(rev_tot))
```
Always include `na.rm = TRUE` so a single missing value does not turn the entire summary into `NA`.

### Worked Example 2 — Excel Lookup & Solver (`NBA 356`)
1. Replace fragile `VLOOKUP(A2, D:G, 4, FALSE)` with `=XLOOKUP(A2, D:D, G:G, "Not Found")` — survives inserted columns and searches left or right seamlessly.
2. In **Solver**, optimize total ad profit (`Set Objective: Max`) by varying channel budgets (`By Changing Variable Cells`) subject to total budget $\le 500{,}000$ INR and minimum brand spend constraints (choose *Simplex LP* for linear models).

### Practice Questions
1. Explain why **accuracy** misleads on an imbalanced fraud dataset where 99% of transactions are legitimate; which metrics (`NBA 352`) should replace it?
2. Match the correct chart (`NBA 355`) to each task: (a) monthly revenue trend, (b) distribution of salaries, (c) correlation between price and demand, (d) sales share across 4 regions.
3. Contrast a **star schema** vs. a single giant flat table inside Power BI (`NBA 355`).
4. Distinguish **train–test split overfitting** from **underfitting** in polynomial regression (`NBA 352`).

---

## 4. Quick Revision Summary

- **Pitfall:** Judging regression solely on raw **$R^2$**—adding useless variables never lowers $R^2$. Check **Adjusted $R^2$**, residual plots, and holdout **RMSE**.
- **Pitfall:** Leaving `na.rm = FALSE` (default) in R or forgetting `FALSE`/`0` exact-match in legacy `VLOOKUP`—both silently corrupt dashboards.
- In `NBA 354` (SPSS), always verify **Measure** (`Nominal`, `Ordinal`, `Scale`) in *Variable View* before running procedures; wrong levels unlock invalid means.
- In `NBA 355`, never use 3D pie charts or rainbow gradients for continuous values—stick to bar charts (sorted), line charts (time), scatter plots (relationships), and sequential palettes.
- Keep Excel workbooks auditable: blue font for **hardcoded inputs**, black for **same-sheet formulas**, green for **cross-sheet links**.

---

## 5. References & Further Reading

- The R Project for Statistical Computing (Official Docs & Manuals): https://www.r-project.org/
- OpenStax, *Introductory Business Statistics*: https://openstax.org/details/books/introductory-business-statistics
- MIT OpenCourseWare, *15.071 The Analytics Edge*: https://ocw.mit.edu/courses/15-071-the-analytics-edge-spring-2017/
- NPTEL, *Data Analytics with Python & R*: https://nptel.ac.in/
