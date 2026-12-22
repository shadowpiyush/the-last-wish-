# Discrete Math, Convex Optimization, Time Series & DAA

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 4, Semester 7
> - **Subject:** `NMA-417` — Programme Elective-III (Graph Theory / Time Series Analysis / Natural Language Processing)
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Discrete Math, Convex Optimization, Time Series & DAA (convex duality, ARIMA)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Conceptual Map

Courses `NMA-216/218/417/423` connect combinatorial foundations and asymptotic algorithm design with continuous convex optimization and sequential forecasting. High-frequency exam problems include recurrence solving via the Master Theorem, deriving Lagrangian duals and KKT optimality points, checking stationarity/invertibility of ARMA/ARIMA processes, and proving greedy or dynamic-programming correctness.

```mermaid
flowchart TD
    A["Discrete Math: Logic, Graphs, Generating Functions & Counting"] --> B["DAA: Divide-and-Conquer, Greedy, DP & NP-Completeness"]
    C["Convex Analysis: Convex Sets/Functions & Subgradients"] --> D["Constrained Optimization: Lagrangian, KKT & Strong Duality"]
    D --> E["First-Order Methods: Gradient Descent & Proximal Operators"]
    F["Time Series: Stationarity, ACF/PACF & Box-Jenkins ARIMA"] --> G["Forecasting, Residual Diagnostics & Model Selection (AIC/BIC)"]
```

| Module | Core Technique | Exam Benchmark Task |
|---|---|---|
| **Discrete Math (`NMA-216`)** | Pigeonhole, inclusion–exclusion, Euler/planar graphs | $V - E + F = 2$; chromatic number; recurrence generating functions |
| **DAA (`NMA-218`)** | Master Theorem, Dijkstra/Prim, DP memoization | Proving $O(n\log n)$ bounds, polynomial-time reductions |
| **Convex Opt (`NMA-417`)** | Slater's condition, KKT equations, convex conjugates | Deriving SVM/Lasso duals; Lipschitz step size $\alpha \le 1/L$ |
| **Time Series (`NMA-423`)** | Backshift operator $B$, ACF/PACF signatures, ARIMA($p,d,q$) | Checking unit roots outside unit circle; 1-step/2-step forecasts |

## 2. Key Theorems, Governing Equations & Reference Tables

### Master Theorem for Divide-and-Conquer Recurrences
For $T(n) = aT(n/b) + f(n)$ ($a \ge 1, b > 1$) comparing $f(n)$ with $n^{\log_b a}$:
1. $f(n) = O(n^{\log_b a - \varepsilon}) \implies T(n) = \Theta(n^{\log_b a})$.
2. $f(n) = \Theta(n^{\log_b a}\log^k n) \implies T(n) = \Theta(n^{\log_b a}\log^{k+1} n)$.
3. $f(n) = \Omega(n^{\log_b a + \varepsilon})$ (regularity holds) $\implies T(n) = \Theta(f(n))$.

### KKT Optimality Conditions (Primal: $\min f_0(x)$ s.t. $f_i(x) \le 0,\; h_j(x) = 0$)
For a convex problem with **Slater's condition** (strictly feasible interior point), strong duality ($p^* = d^*$) holds, and $(x^*, \lambda^*, \nu^*)$ is optimal iff:
1. **Primal feasibility:** $f_i(x^*) \le 0,\; h_j(x^*) = 0$.
2. **Dual feasibility:** $\lambda_i^* \ge 0$.
3. **Complementary slackness:** $\lambda_i^* f_i(x^*) = 0$.
4. **Stationarity:** $\nabla f_0(x^*) + \sum_i \lambda_i^* \nabla f_i(x^*) + \sum_j \nu_j^* \nabla h_j(x^*) = 0$.

### Box–Jenkins ACF / PACF Identification Table

| Process | ACF ($\rho_k$) | PACF ($\phi_{kk}$) | Causality / Invertibility Condition |
|---|---|---|---|
| **AR($p$)** | Tails off (exponential/damped sine) | **Cuts off after lag $p$** | Roots of $\phi(z)=0$ satisfy $|z|>1$ |
| **MA($q$)** | **Cuts off after lag $q$** | Tails off | Roots of $\theta(z)=0$ satisfy $|z|>1$ |
| **ARMA($p,q$)** | Tails off after lag $q$ | Tails off after lag $p$ | Both $\phi(z), \theta(z)$ roots outside $|z|=1$ |

## 3. Original Worked Examples

### Example 1: Solving a Quadratic Program via KKT Conditions
**Problem:** Minimize $f_0(x,y) = x^2 + y^2$ subject to $x + y \ge 4$ and $x \ge 0$.

**Solution:**
1. Rewrite in standard form: $f_1 = 4 - x - y \le 0$, $f_2 = -x \le 0$. Objective is strictly convex and constraints are affine (Slater holds).
2. Lagrangian: $\mathcal{L}(x,y,\lambda_1,\lambda_2) = x^2 + y^2 + \lambda_1(4 - x - y) - \lambda_2 x$.
3. Stationarity: $2x - \lambda_1 - \lambda_2 = 0$ and $2y - \lambda_1 = 0$.
4. Test $\lambda_2 = 0$ (constraint $x \ge 0$ inactive) and $\lambda_1 > 0$ ($x+y=4$ active): then $x = y = \lambda_1/2$, so $x + y = \lambda_1 = 4 \implies x^* = 2, y^* = 2, \lambda_1^* = 4, \lambda_2^* = 0$.
5. All KKT conditions (feasibility $x^*=2>0$, dual $\lambda^*\ge 0$, slackness) hold! Minimum value is **$f_0^* = 8$**.

### Example 2: Stationarity & Autocovariance of an AR(1) Process
**Problem:** For $X_t = 0.6 X_{t-1} + \varepsilon_t$ with $\varepsilon_t \stackrel{\text{i.i.d.}}{\sim} \mathcal{WN}(0, 4)$, verify stationarity and find $\gamma_0$, $\gamma_2$, and $\rho_2$.

**Solution:**
1. Characteristic polynomial $\phi(z) = 1 - 0.6z = 0 \implies z = 5/3$, so $|z| > 1$ (strictly stationary and causal).
2. Variance: $\gamma_0 = \frac{\sigma_\varepsilon^2}{1 - \phi^2} = \frac{4}{1 - 0.36} = \frac{4}{0.64} = 6.25$.
3. ACF: $\rho_k = \phi^{|k|} \implies \rho_2 = (0.6)^2 = 0.36$.
4. Lag-2 autocovariance: $\gamma_2 = \rho_2 \gamma_0 = 0.36 \times 6.25 = 2.25$.

## 4. Quick Revision Summary & Practice Questions

1. Solve the recurrence $T(n) = 4T(n/2) + n^2\log n$ using the Master Theorem; explain why standard Case 2 applies only for $k \ge 0$.
2. Derive the Lagrangian dual of the soft-margin linear SVM primal problem and show how complementary slackness identifies the support vectors.
3. Show using generating functions (or characteristic roots) that the closed form of $a_n = 5a_{n-1} - 6a_{n-2}$ ($a_0=1, a_1=4$) is $a_n = 2\cdot 3^n - 2^n$.
4. Apply differencing to an $\text{ARIMA}(1,1,0)$ series $W_t = (1-B)X_t$ and compute the 1-step and 2-step ahead MMSE forecasts $\hat{X}_{t+1|t}, \hat{X}_{t+2|t}$.

## 5. References & Further Reading — Common Pitfalls & Open References

- **Sign error in Lagrangian constraints:** For minimization with $g(x) \le 0$, always add $+\lambda g(x)$ ($\lambda \ge 0$). If written as $g(x) \ge 0$, you must flip to $-\lambda g(x)$ before taking gradients.
- **Confusing ACF and PACF cutoffs:** Remember `AR -> PACF cuts off`, `MA -> ACF cuts off`; swapping them leads to mis-specified ARIMA orders on exams.
- **Using greedy on non-matroid structures:** Greedy fails on `0/1` Knapsack (fractional Knapsack works) and negative-weight shortest paths (Dijkstra breaks; use Bellman–Ford).
- **Skipping unit-root tests:** Fitting ARMA directly to a non-stationary random walk produces spurious regressions; inspect ADF/KPSS tests and difference ($d=1$) first.

**Open References:**
- [MIT OpenCourseWare — Introduction to Algorithms (DAA)](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)
- [Mathematics LibreTexts — Optimization & Discrete Math](https://math.libretexts.org/Bookshelves/Applied_Mathematics)
- [arXiv — Optimization & Machine Learning Preprints](https://arxiv.org/list/math.OC/recent)
