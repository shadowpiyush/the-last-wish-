# Business Mathematics (`NMA 209`)

> **Course Metadata**
> - **Program:** BBA — Bachelor of Business Administration (`BBA`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NMA-209` — Business Mathematics
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Matrices & determinants, Cramers' rule & Leontief input–output, differential/integral calculus for revenue/cost/elasticity, progressions (AP/GP), compound interest & annuities, permutations/combinations, and linear programming basics
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Business mathematics translates corporate problems—pricing, compounding loans, multi-product profit optimization, and inventory scheduling—into exact algebraic models. **Matrices and determinants** organize multi-variable demand, cost, and production networks so simultaneous systems ($AX = B$) solve systematically. **Calculus** powers *marginal analysis*: derivatives turn total revenue, cost, and profit into $MR, MC$, and optimal output points, while definite integrals compute **consumer and producer surplus**.

In finance, **arithmetic and geometric progressions** underpin **compound interest, present value, sinking funds, and loan EMIs**. Finally, **Linear Programming (LPP)** allocates scarce labor, capital, or raw materials across competing product lines to maximize contribution or minimize freight cost.

```mermaid
flowchart LR
    M["Business Problem"] --> LA["Linear Algebra: Matrices, Cramer's Rule, Input-Output"]
    M --> CAL["Calculus: Marginals (MR=MC), Elasticity, Surplus"]
    M --> FIN["Financial Math: Compounding, Annuities, EMI"]
    M --> OPT["Optimization: Linear Programming (LPP Simplex/Graphical)"]
```

| Math Tool | Core Formula Concept | Classic Business Decision |
| :--- | :--- | :--- |
| Matrices ($AX = B$) | Inverse / Cramer's Rule | Multi-product cost allocation & Leontief planning |
| Derivatives ($d/dx$) | Slope & stationary points | Profit-maximizing price/output ($MR = MC$) |
| Integrals ($\int$) | Area under curves | Total cost from $MC$; Consumer/Producer surplus |
| GP / Annuities | Geometric sum factor | Loan EMI, SIP future value, bond pricing |
| LPP | Corner-point theorem | Best product mix under capacity limits |

---

## 2. Standard Formulas & Optimization Rules

- **Matrix System & Cramer's Rule ($AX = B$, $|A| \neq 0$):**
  $$X = A^{-1}B = \frac{\operatorname{adj}(A)}{|A|}B, \qquad x_i = \frac{|A_i|}{|A|}$$
- **Marginal Analysis & Elasticity:**
  $$MR = \frac{d(TR)}{dQ}, \quad MC = \frac{d(TC)}{dQ}, \quad \text{Max Profit: } MR = MC \text{ and } \frac{d^2\pi}{dQ^2} < 0$$
  $$E_d = -\frac{P}{Q}\frac{dQ}{dP}, \qquad \text{Consumer Surplus } CS = \int_0^{Q^*} D(Q)\,dQ - P^*Q^*$$
- **AP & GP Sums:**
  $$S_n^{\text{AP}} = \frac{n}{2}[2a + (n-1)d], \qquad S_n^{\text{GP}} = a\frac{r^n - 1}{r - 1} \;\;(r \neq 1)$$
- **Compound Interest, Effective Rate & Loan EMI:**
  $$A = P\left(1 + \frac{r}{m}\right)^{mt}, \qquad r_{\text{eff}} = \left(1 + \frac{r}{m}\right)^m - 1, \qquad \text{EMI} = P\frac{i(1+i)^n}{(1+i)^n - 1}$$
- **Permutations & Combinations:** ${}^nP_r = \dfrac{n!}{(n-r)!}$ (order matters); ${}^nC_r = \dfrac{n!}{r!(n-r)!}$ (selection only).

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Profit Maximization via Calculus
A firm faces demand $P = 100 - Q$ and total cost $TC = 200 + 20Q + Q^2$. Find profit-maximizing output, price, and max profit.

1. $TR = P\cdot Q = 100Q - Q^2 \implies \pi(Q) = TR - TC = -2Q^2 + 80Q - 200$.
2. First derivative $= 0$: $\pi'(Q) = -4Q + 80 = 0 \implies Q^* = 20$ units.
3. Second derivative check: $\pi''(Q) = -4 < 0$ → confirmed **maximum**.
4. Price $P^* = 100 - 20 = ₹80$; Profit $\pi(20) = -2(400) + 1600 - 200 = \mathbf{₹600}$.

### Worked Example 2 — Monthly Loan EMI
A startup borrows ₹5,00,000 at 12% p.a. compounded monthly for 2 years ($n = 24$, $i = 0.01$). Given $(1.01)^{24} \approx 1.2697$:

$$\text{EMI} = 5,00,000 \times \frac{0.01 \times 1.2697}{1.2697 - 1} = 5,00,000 \times \frac{0.012697}{0.2697} \approx \mathbf{₹23,539/\text{month}}$$

### Practice Questions
1. Solve $2x + 3y = 13$ and $5x - y = 7$ using **Cramer's Rule**.
2. Compute **Consumer Surplus** if demand is $P = 60 - 2Q$ and equilibrium price is $P^* = ₹20$.
3. Calculate the **effective annual rate (EAR)** corresponding to 16% p.a. compounded quarterly.
4. Solve graphically: maximize $Z = 40x + 30y$ subject to $2x + y \le 100$, $x + 2y \le 80$, $x, y \ge 0$.

---

## 4. Quick Revision Summary

- **Never forget the second-order condition** ($\pi'' < 0$ for max, $AC'' > 0$ for min)—setting the first derivative to zero only finds a stationary point!
- In **EMI / annuity** problems, *match compounding frequency*: divide nominal annual rate by 12 and multiply years by 12 for monthly payments.
- **Matrix multiplication is non-commutative** ($AB \neq BA$ in general); $(AB)^{-1} = B^{-1}A^{-1}$ (reverse order!).
- In **LPP**, the optimal solution always lies at a **corner (vertex)** of the feasible region (if bounded and nonempty).
- **Integrating $MC(Q)$** gives $TVC(Q) + C$, where the constant $C$ equals **Fixed Cost ($TFC$)** when $TC(0) = TFC$.

---

## 5. References & Further Reading

- OpenStax, *Calculus Volume 1 (Optimization & Integration)*: https://openstax.org/details/books/calculus-volume-1
- MIT OpenCourseWare, *18.06 Linear Algebra*: https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/
- NPTEL, *Business Mathematics*: https://nptel.ac.in/
- SWAYAM, *Business Mathematics*: https://swayam.gov.in/
