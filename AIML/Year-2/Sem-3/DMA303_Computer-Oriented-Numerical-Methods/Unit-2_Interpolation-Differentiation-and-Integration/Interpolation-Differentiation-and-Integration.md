# Interpolation, Differentiation and Integration

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `DMA303` — Computer Oriented Numerical Methods
> - **Unit:** Unit 2 — Interpolation Differentiation and Integration
> - **Topic:** Lagrange and Newton interpolation, finite differences, numerical differentiation, Trapezoidal, Simpson's 1/3 & 3/8, Gaussian quadrature
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Given discrete data points $(x_0, y_0), \dots, (x_n, y_n)$, **polynomial interpolation** constructs the unique polynomial of degree at most $n$ passing through every node. Choice of formula depends on spacing and query location:
- **Unequally spaced nodes:** Use **Lagrange** (direct sum of basis polynomials) or **Newton's divided differences** (incremental—adding a new data point costs just one more column rather than rebuilding from scratch).
- **Equally spaced nodes ($h = x_{i+1} - x_i$):** Use **Newton Forward** near the start of the table, **Newton Backward** near the end, and **Stirling/Bessel** near the center to minimize truncation error.

Integrating those interpolating polynomials gives **Newton–Cotes quadrature**: Trapezoidal (linear fit, exact for degree 1), Simpson's 1/3 (quadratic fit, surprisingly exact up to degree 3!), and Simpson's 3/8 (cubic fit, exact up to degree 3). **Gauss–Legendre quadrature** frees the node locations to achieve exact integration for polynomials up to degree $2n - 1$ using only $n$ evaluations.

```mermaid
flowchart LR
    A["Tabulated Data (x_i, y_i)"] --> B{"Spacing?"}
    B -->|"Unequal"| C["Lagrange or Newton Divided Difference"]
    B -->|"Equal (step h)"| D{"Query location"}
    D -->|"Near start"| E["Newton Forward (u = (x-x_0)/h)"]
    D -->|"Near end"| F["Newton Backward (v = (x-x_n)/h)"]
    B --> G["Quadrature: Trap / Simpson 1/3 (n even) / 3/8 (3|n)"]
```

| Quadrature Rule | Subinterval Rule on $n$ | Local Error | Global Error | Exact Up To |
| :--- | :--- | :--- | :--- | :--- |
| Composite Trapezoidal | Any $n \ge 1$ | $O(h^3)$ | $O(h^2)$ | Degree 1 |
| Composite Simpson's 1/3 | **$n$ must be even** | $O(h^5)$ | $O(h^4)$ | Degree 3 |
| Composite Simpson's 3/8 | **$n$ multiple of 3** | $O(h^5)$ | $O(h^4)$ | Degree 3 |
| 2-pt Gauss–Legendre | Fixed nodes $\pm 1/\sqrt{3}$ | — | — | Degree 3 |

---

## 2. Standard Formulas, Models & Code

- **Lagrange Polynomial:**
  $$P_n(x) = \sum_{i=0}^{n} y_i \prod_{\substack{j=0\\ j\neq i}}^{n} \frac{x - x_j}{x_i - x_j}$$
- **Newton Forward ($u = (x - x_0)/h$) & Backward ($v = (x - x_n)/h$):**
  $$P_n(x) = y_0 + u\Delta y_0 + \frac{u(u-1)}{2!}\Delta^2 y_0 + \cdots, \qquad P_n(x) = y_n + v\nabla y_n + \frac{v(v+1)}{2!}\nabla^2 y_n + \cdots$$
- **Central Finite-Difference Derivatives:**
  $$f'(x_i) \approx \frac{y_{i+1} - y_{i-1}}{2h} + O(h^2), \qquad f''(x_i) \approx \frac{y_{i+1} - 2y_i + y_{i-1}}{h^2} + O(h^2)$$
- **Composite Integration Rules ($h = (b-a)/n$):**
  - Trapezoidal: $I \approx \dfrac{h}{2}\big[y_0 + y_n + 2(y_1 + y_2 + \cdots + y_{n-1})\big]$
  - Simpson's 1/3: $I \approx \dfrac{h}{3}\big[y_0 + y_n + 4(y_1 + y_3 + \cdots) + 2(y_2 + y_4 + \cdots)\big]$
  - Simpson's 3/8: $I \approx \dfrac{3h}{8}\big[y_0 + y_n + 3(y_1 + y_2 + y_4 + y_5 + \cdots) + 2(y_3 + y_6 + \cdots)\big]$

```python
def simpson_13(f, a, b, n):
    assert n % 2 == 0, "n must be even"
    h = (b - a) / n
    s = f(a) + f(b)
    s += 4 * sum(f(a + i * h) for i in range(1, n, 2))
    s += 2 * sum(f(a + i * h) for i in range(2, n, 2))
    return s * h / 3
```

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Trapezoidal vs. Simpson's 1/3
Estimate $I = \int_0^1 \dfrac{dx}{1 + x^2}$ (exact value $\pi/4 \approx 0.78540$) using $n = 4$ ($h = 0.25$).

| $i$ | 0 | 1 | 2 | 3 | 4 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $x_i$ | 0.00 | 0.25 | 0.50 | 0.75 | 1.00 |
| $y_i$ | 1.0000 | 0.9412 | 0.8000 | 0.6400 | 0.5000 |

- **Trapezoidal:** $\dfrac{0.25}{2}\big[(1.0 + 0.5) + 2(0.9412 + 0.8000 + 0.6400)\big] = 0.125(6.2624) = 0.78280$ (error $-0.00260$).
- **Simpson's 1/3:** $\dfrac{0.25}{3}\big[(1.0 + 0.5) + 4(0.9412 + 0.6400) + 2(0.8000)\big] = \dfrac{0.25}{3}(9.4248) = 0.78540$ (error $< 10^{-5}$!).

### Worked Example 2 — Divided Differences with Unequal Spacing
Find $f(2)$ from $(0, 1)$, $(1, 3)$, $(3, 13)$.

- First divided differences: $f[0,1] = (3-1)/(1-0) = 2$; $f[1,3] = (13-3)/(3-1) = 5$.
- Second divided difference: $f[0,1,3] = (5-2)/(3-0) = 1$.
- Newton polynomial: $P(x) = 1 + 2(x-0) + 1(x-0)(x-1) = x^2 + x + 1$.
- Evaluate at $x = 2$: $P(2) = 4 + 2 + 1 = 7$.

### Practice Questions
1. Estimate $f(1.5)$ from $(1, 0), (2, 0.6931), (4, 1.3863)$ using Lagrange interpolation.
2. Compute $f'(1.2)$ and $f''(1.2)$ using central differences from equally spaced data ($h=0.2$) where $f(1.0)=2.7183, f(1.2)=3.3201, f(1.4)=4.0552$.
3. Evaluate $\int_0^6 \frac{dx}{1+x}$ using both Simpson's 1/3 and 3/8 rules ($n = 6$) and compare with $\ln 7$.
4. Transform $\int_1^3 e^x\,dx$ to $[-1, 1]$ and evaluate using 2-point Gauss–Legendre quadrature.

---

## 4. Quick Revision Summary

- **Never** apply Simpson's 1/3 to an odd number of subintervals (even number of points!); if $n = 5$, split as 1/3 on 2 intervals + 3/8 on 3 intervals.
- In Simpson's 1/3, **odd-indexed** interior values ($y_1, y_3, \dots$) get weight **4**, while **even-indexed** interior values ($y_2, y_4, \dots$) get weight **2** — students frequently swap these.
- Numerical differentiation **amplifies rounding/measurement noise** by $1/h$ or $1/h^2$; shrinking $h$ too far makes error grow instead of shrink.
- High-degree equally spaced polynomials oscillate violently near endpoints (Runge phenomenon); prefer cubic splines or Chebyshev nodes.
- For Gauss–Legendre quadrature on $[a,b]$, don't forget the Jacobian factor $\dfrac{b-a}{2}$ alongside $x = \dfrac{b+a}{2} + \dfrac{b-a}{2}\xi$.

---

## 5. References & Further Reading

- MIT OpenCourseWare, *18.330 Numerical Analysis (Interpolation & Quadrature)*: https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/
- Mathematics LibreTexts, *Numerical Differentiation & Integration*: https://math.libretexts.org/Bookshelves/Analysis/Numerical_Analysis
- NPTEL, *Numerical Methods for Engineers*: https://nptel.ac.in/
- National Digital Library of India (NDLI): https://ndl.iitkgp.ac.in/
