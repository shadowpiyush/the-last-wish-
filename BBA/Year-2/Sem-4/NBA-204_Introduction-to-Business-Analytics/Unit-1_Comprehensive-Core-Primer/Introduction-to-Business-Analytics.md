# Introduction to Business Analytics (`NBA 204`)

> **Course Metadata**
> - **Program:** BBA — Bachelor of Business Administration (`BBA`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `NBA-204` — Introduction to Business Analytics
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Analytics maturity spectrum, descriptive/predictive/prescriptive methods, KPI design, and executive dashboards
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Business Analytics converts raw transactional, customer, and operational data into structured evidence that improves managerial decisions. Unlike casual reporting, analytics links every metric to a clear business objective, separates genuine signal from random noise, and quantifies uncertainty before managers commit budgets.

Analytics practice sits along a four-stage **maturity ladder**. **Descriptive analytics** answers *"What happened?"* using aggregations, summaries, variance reports, and visual dashboards. **Diagnostic analytics** probes *"Why did it happen?"* via drill-downs, cohort comparisons, and correlation analysis. **Predictive analytics** estimates *"What is likely to happen?"* using regression, time-series forecasting, and classification algorithms trained on historical patterns. **Prescriptive analytics** recommends *"What should we do?"* by feeding predictions and business constraints into optimization, simulation, or decision trees. Effective analytics programs pair these methods with disciplined **Key Performance Indicators (KPIs)**—distinct from vanity metrics—and **executive dashboards** designed around cognitive clarity: high-level strategic scorecards for leadership, tactical trend views for department heads, and real-time alert boards for frontline operators.

```mermaid
flowchart LR
    A["Raw Data Sources"] --> B["ETL and Data Cleaning"]
    B --> C["Descriptive: What happened?"]
    C --> D["Diagnostic: Why did it happen?"]
    D --> E["Predictive: What will happen?"]
    E --> F["Prescriptive: What should we do?"]
    F --> G["KPI Dashboards and Decisions"]
```

| Analytics Type | Core Question | Typical Techniques | Example Business Output |
| :--- | :--- | :--- | :--- |
| Descriptive | What happened? | Mean, median, IQR, pivot tables, KPIs | Monthly regional revenue dashboard |
| Diagnostic | Why did it happen? | Drill-down, Pareto, correlation, cohorts | Root cause of Q2 churn spike |
| Predictive | What might happen? | Linear/logistic regression, ARIMA, trees | Next-quarter customer churn probability |
| Prescriptive | What action is best? | Linear programming, Monte Carlo, routing | Optimal markdown pricing and stock split |

---

## 2. Core Equations, Formulas & Frameworks

- **Descriptive Dispersion (Sample Variance & CV):**
  $$s^2 = \frac{1}{n-1}\sum_{i=1}^{n}(x_i - \bar{x})^2, \qquad \text{CV} = \frac{s}{\bar{x}} \times 100\%$$
  Coefficient of variation ($\text{CV}$) compares volatility across series with different scales (e.g., INR revenue vs. unit counts).
- **Simple Linear Regression (Predictive Baseline):**
  $$\hat{y} = b_0 + b_1 x, \qquad R^2 = 1 - \frac{\sum (y_i - \hat{y}_i)^2}{\sum (y_i - \bar{y})^2}$$
- **Forecast Accuracy (MAPE):**
  $$\text{MAPE} = \frac{100\%}{n}\sum_{i=1}^{n}\left|\frac{A_i - F_i}{A_i}\right|$$
- **Customer Acquisition & Retention KPIs:**
  $$\text{CAC} = \frac{\text{Total Sales \& Marketing Cost}}{\text{New Customers Acquired}}, \qquad \text{CLV} = \frac{\text{Avg. Margin per Period}}{\text{Churn Rate}}$$
- **SMART KPI Test:** Every dashboard KPI must be *Specific, Measurable, Achievable, Relevant,* and *Time-bound*, paired with both a **target** and an **action threshold**.

---

## 3. Worked Examples & Practice Questions

### Worked Example 1 — Vanity Metric vs. Actionable KPI
An apparel brand reports "1,000,000 app downloads this quarter" (up 40%) alongside declining net revenue. An analyst reframes the dashboard from raw downloads (a vanity metric) to **Day-30 retention rate**, **conversion rate from cart to paid order**, and **CLV : CAC ratio**. Suppose $\text{CAC} = 600$ INR, average monthly gross margin per active user $= 250$ INR, and monthly churn $= 20\%$.

1. $\text{CLV} = 250 / 0.20 = 1{,}250$ INR.
2. $\text{CLV : CAC} = 1{,}250 / 600 = 2.08$ (below the common healthy benchmark of 3.0).
3. Decision: Shift budget from top-of-funnel app-install ads to retention incentives and checkout UX fixes.

### Worked Example 2 — Evaluating a Demand Forecast
Actual weekly sales for four weeks are $A = [100, 120, 80, 100]$ and forecasts are $F = [110, 108, 90, 95]$.

1. Absolute percentage errors: $|100-110|/100 = 10\%$, $|120-108|/120 = 10\%$, $|80-90|/80 = 12.5\%$, $|100-95|/100 = 5\%$.
2. $\text{MAPE} = (10 + 10 + 12.5 + 5)/4 = 9.375\%$.
3. Interpretation: Under 10% error is strong for retail demand; however, tracking signed bias prevents systematic over-ordering.

### Practice Questions
1. Classify the following as descriptive, predictive, or prescriptive: (a) churn risk score, (b) weekly stockout log, (c) automated delivery route schedule.
2. Why is the **median** preferred over the **mean** when reporting household income or order delivery delays?
3. List four visual design rules for preventing cognitive overload on an executive KPI dashboard.
4. Distinguish between **leading** and **lagging** indicators using examples from a SaaS sales team.

---

## 4. Quick Revision Summary

- **Pitfall:** Treating **correlation** as **causation**. Ice-cream sales and drowning incidents correlate strongly because temperature drives both (confounding variable).
- **Pitfall:** Overcrowding dashboards with 20+ gauges and 3D pie charts—limit executive views to 5–7 core KPIs with clear trend comparisons and variance color cues.
- **Leading KPIs** (qualified leads, training hours) predict future outcomes; **lagging KPIs** (quarterly profit, attrition) confirm past performance. Both belong on balanced scorecards.
- Always check **data quality** (missing values, duplicates, schema drift, outliers) before fitting predictive models—garbage in yields misleading confidence.
- Remember MAPE explodes when actual demand $A_i$ equals zero; switch to **WAPE** or **MAE** for intermittent demand items.

---

## 5. References & Further Reading

- OpenStax, *Introductory Business Statistics*: https://openstax.org/details/books/introductory-business-statistics
- MIT OpenCourseWare, *15.071 The Analytics Edge*: https://ocw.mit.edu/courses/15-071-the-analytics-edge-spring-2017/
- NPTEL, *Business Analytics & Text Mining Modeling*: https://nptel.ac.in/
- SWAYAM, *Introduction to Business Analytics*: https://swayam.gov.in/
