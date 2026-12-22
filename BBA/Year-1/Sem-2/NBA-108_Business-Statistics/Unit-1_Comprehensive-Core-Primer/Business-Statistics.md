# Business Statistics (`NBA 108`)

> **Course Metadata**
> - **Program:** BBA — Bachelor of Business Administration (`BBA`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `NBA-108` — Business Statistics
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Central tendency, dispersion, skewness, probability & distributions (Binomial, Poisson, Normal), correlation, linear regression, sampling, hypothesis testing, time series, and index numbers
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Business statistics transforms uncertain market, operational, and financial samples into defensible estimates and risk-quantified decisions. **Descriptive statistics** summarizes data using **central tendency** (mean, median, mode) and **dispersion** (range, IQR, variance, standard deviation, coefficient of variation). Because outliers pull the arithmetic mean sharply, median and IQR better represent skewed metrics such as salaries or housing prices.

**Inferential statistics** generalizes from representative random samples to entire populations using **probability distributions** (Binomial for fixed-trial counts, Poisson for rare-event arrivals, Normal for continuous averages via the Central Limit Theorem). Managers quantify relationships through **correlation ($r$)** and **ordinary least squares (OLS) regression**, forecast trends with **time series** (Trend, Seasonal, Cyclical, Irregular), and track inflation via **index numbers** (Laspeyres, Paasche, Fisher).

```mermaid
flowchart LR
    D["Raw Business Data"] --> DESC["Descriptive: Mean, SD, Skew, CV"]
    D --> REL["Association: Pearson r, Regression, Time Series"]
    DESC --> PROB["Probability: Binomial, Poisson, Normal"]
    PROB --> INF["Inference: Confidence Intervals & Hypothesis Tests (z/t/chi-square)"]
```

| Distribution | Variable Type | Parameters | Typical Business Use |
| :--- | :--- | :--- | :--- |
| Binomial | Discrete count | $n$ trials, $p$ success | Defective items in a batch of $n$ |
| Poisson | Discrete rare events | $\lambda$ (mean rate) | Helpdesk tickets or breakdowns per hour |
| Normal | Continuous | $\mu, \sigma$ | Delivery times, portfolio returns, heights |
| Student's $t$ | Continuous sample mean | $df = n - 1$ | Small-sample test when $\sigma$ is unknown |

---

## 2. Standard Statistical Formulas

- **Mean, Sample Variance & Coefficient of Variation:**
  $$\bar{x} = \frac{\sum x_i}{n}, \qquad s^2 = \frac{\sum (x_i - \bar{x})^2}{n - 1}, \qquad CV = \frac{s}{\bar{x}} \times 100\%$$
- **Empirical Skewness Relation (Moderately Skewed):** $\text{Mode} \approx 3\,\text{Median} - 2\,\text{Mean}$.
- **Probability Distributions:**
  - *Binomial:* $P(X=k) = \binom{n}{k} p^k (1-p)^{n-k}$, $\mu = np$, $\sigma^2 = np(1-p)$.
  - *Poisson:* $P(X=k) = \dfrac{e^{-\lambda}\lambda^k}{k!}$, $\mu = \sigma^2 = \lambda$.
  - *Normal Z-score:* $Z = \dfrac{X - \mu}{\sigma}$ (68–95–99.7% rule within $\pm 1, 2, 3\sigma$).
- **Correlation & Regression ($Y$ on $X$):**
  $$r = \frac{\sum(x_i-\bar{x})(y_i-\bar{y})}{\sqrt{\sum(x_i-\bar{x})^2\sum(y_i-\bar{y})^2}}, \qquad \hat{y} = a + bx, \quad b = r\frac{s_y}{s_x}, \quad a = \bar{y} - b\bar{x}$$
- **Index Numbers:** Laspeyres $L = \dfrac{\sum p_1 q_0}{\sum p_0 q_0}\times 100$; Paasche $P = \dfrac{\sum p_1 q_1}{\sum p_0 q_1}\times 100$; **Fisher's Ideal** $F = \sqrt{L \times P}$.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Comparing Risk via Coefficient of Variation
Portfolio A has mean return $12\%$ with SD $3\%$; Portfolio B has mean return $18\%$ with SD $6\%$. Which carries lower risk per unit return?

1. $CV_A = (3/12) \times 100 = 25\%$.
2. $CV_B = (6/18) \times 100 = 33.3\%$.
3. **Decision:** **Portfolio A** is more consistent (less relative volatility per 1% expected return).

### Worked Example 2 — Regression Forecasting
Marketing spend ($X$, ₹ lakh) and sales ($Y$, ₹ lakh) satisfy $\bar{x}=10$, $\bar{y}=50$, $s_x=2$, $s_y=8$, and $r=0.9$. Predict sales when spend is ₹14 lakh.

1. Slope $b = r \cdot \dfrac{s_y}{s_x} = 0.9 \times \dfrac{8}{2} = 3.6$.
2. Intercept $a = 50 - 3.6(10) = 14$.
3. Regression line: $\hat{y} = 14 + 3.6x$. At $x = 14$: $\hat{y} = 14 + 3.6(14) = ₹64.4\text{ lakh}$.

### Practice Questions
1. Distinguish **Type I error ($\alpha$)** from **Type II error ($\beta$)** in testing whether a new medicine works.
2. A call center averages $\lambda = 2$ escalations/hour. Find the probability of **at most 1** escalation next hour ($e^{-2}\approx 0.1353$).
3. Explain why **correlation $r = 0.95$ does not prove causation**, using a spurious business example.
4. State why **Fisher's Ideal Index** satisfies both the Time Reversal Test and the Factor Reversal Test.

---

## 4. Quick Revision Summary

- **Never swap** regression lines: $b_{yx}$ (predict $Y$ from $X$) equals $b_{xy}$ only when $s_x = s_y$. Geometric mean $\sqrt{b_{yx}\cdot b_{xy}} = |r| \le 1$ (same sign as $r$).
- In hypothesis testing: **reject $H_0$** when **p-value $< \alpha$** (low p-value means observed data would be unlikely if $H_0$ were true).
- Remember **Laspeyres** (base-year weights) tends to *overstate* inflation when consumers substitute away from pricier items; **Paasche** (current weights) tends to *understate* it.
- Use **$t$-test** for sample means when population $\sigma$ is unknown and $n$ is small; use **chi-square ($\chi^2$)** for categorical independence/goodness-of-fit.
- **Sample variance divides by $n - 1$** (Bessel's correction) to stay an unbiased estimator of population variance $\sigma^2$.

---

## 5. References & Further Reading

- OpenStax, *Introductory Business Statistics 2e*: https://openstax.org/details/books/introductory-business-statistics-2e
- MIT OpenCourseWare, *15.075J Statistical Thinking and Data Analysis*: https://ocw.mit.edu/courses/15-075j-statistical-thinking-and-data-analysis-fall-2011/
- NPTEL, *Business Statistics*: https://nptel.ac.in/
- SWAYAM, *Business Statistics*: https://swayam.gov.in/
