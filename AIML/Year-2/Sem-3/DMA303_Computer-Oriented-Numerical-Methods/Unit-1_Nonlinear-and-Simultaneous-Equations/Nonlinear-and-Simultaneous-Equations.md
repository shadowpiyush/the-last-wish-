# Nonlinear and Simultaneous Equations

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `DMA303` — Computer Oriented Numerical Methods
> - **Unit:** Unit 1 — Nonlinear and Simultaneous Equations
> - **Topic:** Bisection, Regula-Falsi, Newton–Raphson, Secant, Gauss elimination with pivoting, LU, Jacobi and Gauss–Seidel
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Real engineering models rarely yield tidy closed-form roots. Numerical root-finders fall into two families: **bracketing methods** (Bisection, Regula-Falsi), which start from an interval $[a, b]$ with $f(a)f(b)<0$ and guarantee convergence by shrinking the bracket, and **open methods** (Newton–Raphson, Secant, Fixed-Point), which extrapolate locally for far faster convergence—at the risk of diverging if the initial guess is poor or $f'(x) \approx 0$.

For linear systems $Ax = b$, **direct solvers** (Gauss elimination with partial pivoting, LU decomposition) produce exact solutions up to floating-point rounding in $O(n^3)$ operations. **Iterative solvers** (Jacobi, Gauss–Seidel) refine an initial guess repeatedly and excel on large sparse diagonally dominant systems because they preserve sparsity and require only $O(n^2)$ work (or $O(\text{nnz})$) per sweep. Gauss–Seidel uses freshly updated components immediately, cutting iteration counts roughly in half compared to Jacobi.

```mermaid
flowchart LR
    A["Equation System"] --> B{"Nonlinear f(x)=0"}
    A --> C{"Linear Ax=b"}
    B --> B1["Bracketing: Bisection (order 1), Regula-Falsi"]
    B --> B2["Open: Newton-Raphson (order 2), Secant (1.618)"]
    C --> C1["Direct (small/dense): Gauss + Partial Pivoting, LU"]
    C --> C2["Iterative (large/sparse): Jacobi, Gauss-Seidel"]
```

| Method | Convergence Order | Needs $f'(x)$? | Guaranteed? |
| :--- | :--- | :--- | :--- |
| Bisection | Linear ($1$, halves bracket) | No | Yes (if sign change) |
| Regula-Falsi | Linear (superlinear sometimes) | No | Yes (can stall one side) |
| Secant | Superlinear ($\approx 1.618$) | No | No |
| Newton–Raphson | Quadratic ($2$, simple roots) | Yes | No (fails if $f'(x_k)=0$) |
| Gauss–Seidel | Linear (requires diagonal dominance) | N/A | Sufficient: $|a_{ii}| > \sum_{j\neq i}|a_{ij}|$ |

---

## 2. Standard Formulas, Models & Code

- **Bisection:** $x_m = \dfrac{a+b}{2}$; keep subinterval where $f$ changes sign. Error bound after $k$ steps: $|e_k| \le \dfrac{b_0 - a_0}{2^k}$.
- **Newton–Raphson (NR):** $x_{k+1} = x_k - \dfrac{f(x_k)}{f'(x_k)}$. Fails at horizontal tangents; drops to order $1$ at multiple roots.
- **Secant:** $x_{k+1} = x_k - f(x_k)\dfrac{x_k - x_{k-1}}{f(x_k) - f(x_{k-1})}$.
- **Fixed-Point Iteration ($x = g(x)$):** converges locally if $|g'(x)| < 1$ near the root.
- **Gauss–Seidel Update (row $i$):**
  $$x_i^{(k+1)} = \frac{1}{a_{ii}}\left(b_i - \sum_{j=1}^{i-1} a_{ij}x_j^{(k+1)} - \sum_{j=i+1}^{n} a_{ij}x_j^{(k)}\right)$$

```python
def newton_raphson(f, df, x0, tol=1e-6, max_iter=50):
    x = x0
    for _ in range(max_iter):
        dx = f(x) / df(x)
        x -= dx
        if abs(dx) < tol:
            return x
    raise RuntimeError("Did not converge")
```

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Two Iterations of Newton–Raphson
Find a positive root of $f(x) = x^3 - x - 2 = 0$ starting from $x_0 = 1.5$.

1. Derivative: $f'(x) = 3x^2 - 1$.
2. Iteration 1: $f(1.5) = 3.375 - 1.5 - 2 = -0.125$, $f'(1.5) = 6.75 - 1 = 5.75$.
   $$x_1 = 1.5 - \frac{-0.125}{5.75} = 1.52174$$
3. Iteration 2: $f(1.52174) = 0.00214$, $f'(1.52174) = 5.94707$.
   $$x_2 = 1.52174 - \frac{0.00214}{5.94707} = 1.52138$$
   Accurate to 5 decimal places in just two steps!

### Worked Example 2 — Gauss–Seidel (2 Sweeps)
Solve $10x + y + z = 12$, $2x + 10y + z = 13$, $2x + 2y + 10z = 14$ starting from $(0,0,0)$.

1. Strict diagonal dominance holds ($10 > 2$, $10 > 3$, $10 > 4$), guaranteeing convergence.
2. Sweep 1 (immediately reusing latest values):
   - $x^{(1)} = (12 - 0 - 0)/10 = 1.200$
   - $y^{(1)} = (13 - 2(1.200) - 0)/10 = 1.060$
   - $z^{(1)} = (14 - 2(1.200) - 2(1.060))/10 = 0.948$
3. Sweep 2:
   - $x^{(2)} = (12 - 1.060 - 0.948)/10 = 0.9992$
   - $y^{(2)} = (13 - 2(0.9992) - 0.948)/10 = 1.0054$
   - $z^{(2)} = (14 - 2(0.9992) - 2(1.0054))/10 = 0.9991$
   Rapidly approaching the exact solution $(1, 1, 1)$.

### Practice Questions
1. How many bisection iterations are required to locate a root in $[2, 3]$ within tolerance $10^{-4}$?
2. Perform two iterations of the Secant method on $e^{-x} - x = 0$ with $x_0 = 0, x_1 = 1$.
3. Rearrange $x + 5y - z = 10$, $4x - y + z = 7$, $x + y + 6z = 12$ for diagonal dominance and perform two Jacobi iterations.
4. Solve $2x + y + z = 5$, $3x + 5y + 2z = 15$, $2x + y + 4z = 8$ using Gauss elimination with partial pivoting.

---

## 4. Quick Revision Summary

- Always **swap rows** before running Jacobi or Gauss–Seidel so the largest-magnitude entry sits on the main diagonal; otherwise iterations can explode.
- In **partial pivoting** for Gauss elimination, swap with the row holding the largest $|a_{ik}|$ ($i \ge k$) in the current column to avoid division by zero and amplify numerical stability.
- Double-check the difference between Jacobi and Gauss–Seidel: Jacobi keeps all old values until the sweep finishes; Gauss–Seidel overwrites in place.
- Newton–Raphson convergence slows from quadratic to linear if $f'(r) = 0$ (multiple root).
- Remember stopping criteria: combine step size $|x_{k+1} - x_k| < \varepsilon_x$ with residual check $|f(x_{k+1})| < \varepsilon_f$ on flat curves.

---

## 5. References & Further Reading

- MIT OpenCourseWare, *18.330 Introduction to Numerical Analysis*: https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/
- Mathematics LibreTexts, *Numerical Analysis*: https://math.libretexts.org/Bookshelves/Analysis/Numerical_Analysis
- NPTEL, *Numerical Methods for Engineers*: https://nptel.ac.in/
- SWAYAM, *Computer Oriented Numerical Methods*: https://swayam.gov.in/
