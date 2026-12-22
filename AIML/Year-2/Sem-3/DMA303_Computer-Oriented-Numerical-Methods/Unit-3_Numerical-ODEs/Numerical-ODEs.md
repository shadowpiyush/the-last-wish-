# Numerical Ordinary Differential Equations

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `DMA303` — Computer Oriented Numerical Methods
> - **Unit:** Unit 3 — Numerical ODEs
> - **Topic:** Taylor series, Euler and Modified Euler (Heun), RK2 and RK4, Adams–Bashforth–Moulton predictor-corrector, stiff ODEs
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

To solve an initial-value problem (IVP) $y' = f(x, y),\; y(x_0) = y_0$ numerically, we march across grid points $x_{n+1} = x_n + h$. Two broad strategies compete:
- **Single-step methods** (Euler, Heun/RK2, RK4) need only the current state $(x_n, y_n)$, making them self-starting and trivial to adapt step size $h$. Runge–Kutta methods achieve high accuracy **without** computing analytic partial derivatives of $f$ by sampling slopes strategically inside the interval $[x_n, x_{n+1}]$.
- **Multi-step predictor-corrector methods** (Adams–Bashforth–Moulton, Milne) recycle previously computed slopes $f_{n-1}, f_{n-2}, \dots$ to reach 4th-order accuracy with only **two** new evaluations of $f$ per step—roughly half the cost of RK4—plus a built-in error estimate from $|y_c - y_p|$. Their catch: they are not self-starting and need RK4 to generate the first 3 history points.

Every explicit method has a finite **stability limit**: for the test equation $y' = \lambda y$ ($\lambda < 0$), Euler requires $|1 + h\lambda| \le 1$, i.e., $h \le 2/|\lambda|$. **Stiff** ODEs contain widely separated decay scales, forcing tiny steps in explicit solvers and motivating implicit methods (Backward Euler).

```mermaid
flowchart LR
    A["IVP: y' = f(x, y), y(x_0) = y_0"] --> B{"Method Family"}
    B -->|"Single-step (self-starting)"| C["Euler O(h) -> RK2 / Heun O(h^2) -> RK4 O(h^4)"]
    B -->|"Multi-step (fast, needs history)"| D["Bootstrap 3 pts via RK4"]
    D --> E["Predict (Adams-Bashforth) -> Correct (Adams-Moulton)"]
```

| Method | Local Error | Global Error | $f$ Evals / Step | Self-Starting? |
| :--- | :--- | :--- | :--- | :--- |
| Explicit Euler | $O(h^2)$ | $O(h)$ | 1 | Yes |
| Heun / RK2 (Modified Euler) | $O(h^3)$ | $O(h^2)$ | 2 | Yes |
| Classical RK4 | $O(h^5)$ | $O(h^4)$ | 4 | Yes |
| Adams–Bashforth–Moulton (4-step) | $O(h^5)$ | $O(h^4)$ | 2 (P+C) | No |

---

## 2. Standard Formulas, Models & Code

- **Euler & Modified Euler (Heun):**
  $$y_{n+1} = y_n + h f(x_n, y_n), \qquad y_{n+1}^* = y_n + h f(x_n, y_n), \quad y_{n+1} = y_n + \frac{h}{2}\big[f(x_n, y_n) + f(x_{n+1}, y_{n+1}^*)\big]$$
- **Classical 4th-Order Runge–Kutta (RK4):**
  $$k_1 = h f(x_n, y_n), \qquad k_2 = h f\!\left(x_n + \tfrac{h}{2}, y_n + \tfrac{k_1}{2}\right)$$
  $$k_3 = h f\!\left(x_n + \tfrac{h}{2}, y_n + \tfrac{k_2}{2}\right), \qquad k_4 = h f(x_n + h, y_n + k_3)$$
  $$y_{n+1} = y_n + \frac{1}{6}(k_1 + 2k_2 + 2k_3 + k_4)$$
- **Adams–Bashforth Predictor (4th order) & Adams–Moulton Corrector (4th order):**
  $$y_{n+1}^P = y_n + \frac{h}{24}(55 f_n - 59 f_{n-1} + 37 f_{n-2} - 9 f_{n-3})$$
  $$y_{n+1}^C = y_n + \frac{h}{24}(9 f_{n+1}^P + 19 f_n - 5 f_{n-1} + f_{n-2})$$

```python
def rk4_step(f, x, y, h):
    k1 = h * f(x, y)
    k2 = h * f(x + 0.5 * h, y + 0.5 * k1)
    k3 = h * f(x + 0.5 * h, y + 0.5 * k2)
    k4 = h * f(x + h, y + k3)
    return y + (k1 + 2 * k2 + 2 * k3 + k4) / 6.0
```

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — One Step of Classical RK4
Given $y' = x + y$, $y(0) = 1$, find $y(0.2)$ using RK4 with $h = 0.2$ (exact: $2e^{0.2} - 1.2 = 1.2428055$).

1. $k_1 = 0.2(0 + 1) = 0.200000$
2. $k_2 = 0.2(0.1 + 1.100000) = 0.240000$
3. $k_3 = 0.2(0.1 + 1.120000) = 0.244000$
4. $k_4 = 0.2(0.2 + 1.244000) = 0.288800$
5. Combine:
   $$y(0.2) = 1 + \frac{0.200000 + 0.480000 + 0.488000 + 0.288800}{6} = 1 + \frac{1.456800}{6} = 1.242800$$
   Error is only $5.5 \times 10^{-6}$ in a single step!

### Worked Example 2 — Euler vs. Heun (Modified Euler)
Same IVP $y' = x + y$, $y(0) = 1$, find $y(0.2)$ with $h = 0.2$.

1. **Euler:** $y_1 = 1 + 0.2(0 + 1) = 1.2000$ (error $-0.0428$).
2. **Heun:** $y_1^* = 1.2000$, so $f(0.2, 1.2) = 1.4000$.
   $$y_1 = 1 + \frac{0.2}{2}(1.0000 + 1.4000) = 1.2400$$
   Error plunges $15\times$ to $-0.0028$ with just one extra slope evaluation.

### Practice Questions
1. Solve $y' = y - x^2 + 1$, $y(0) = 0.5$ to find $y(0.4)$ using Modified Euler ($h = 0.2$).
2. Use RK4 to compute $y(0.1)$ for $y' = x^2 + y^2$, $y(0) = 1$.
3. Explain why you rewrite a 2nd-order ODE $y'' + 2y' + 5y = 0$ as a pair of 1st-order ODEs $(y, v)$ before applying RK4, and write the step equations.
4. For the stiff equation $y' = -50(y - \cos x)$, compute the maximum stable step size $h$ for explicit Euler.

---

## 4. Quick Revision Summary

- Check the **definition of $k_i$**: either $k_i = h f(\dots)$ with $y_{n+1} = y_n + (k_1+2k_2+2k_3+k_4)/6$, **or** $k_i = f(\dots)$ with $h/6$ outside. Mixing the two halves/doubles the step by $h$!
- For Adams–Bashforth coefficients, remember they sum to **24**: $55 - 59 + 37 - 9 = 24$; Adams–Moulton sums to **24**: $9 + 19 - 5 + 1 = 24$. Great exam sanity check!
- Higher-order ODEs are always converted to a **first-order vector system**; evaluate $k_1$ for *all* variables before computing $k_2$ for *any* variable.
- Distinguish **local truncation error** (one step, $O(h^{p+1})$) from **global error** (accumulated over $N = (b-a)/h$ steps, $O(h^p)$).
- Never run explicit Euler past $h = 2/|\lambda|$ on decaying modes; it oscillates and blows up exponentially.

---

## 5. References & Further Reading

- MIT OpenCourseWare, *18.330 Numerical Analysis (ODE Solvers)*: https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/
- Mathematics LibreTexts, *Numerical Methods for ODEs*: https://math.libretexts.org/Bookshelves/Differential_Equations
- NPTEL, *Numerical Methods for Engineers*: https://nptel.ac.in/
- SWAYAM, *Numerical Methods Course Portal*: https://swayam.gov.in/
