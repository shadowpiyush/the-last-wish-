# Initial and Boundary Value Problems

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `DMA303` — Computer Oriented Numerical Methods
> - **Unit:** Unit 4 — Initial and Boundary Value Problems
> - **Topic:** Linear/nonlinear shooting method, 1D finite difference BVP, explicit FTCS & Crank–Nicolson for heat eq., 2D Laplace 5-point stencil
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Unlike initial-value problems (all conditions specified at $x = a$), **boundary-value problems (BVPs)** specify conditions at **both** ends $x = a$ and $x = b$. Two core numerical paradigms solve them:

1. **Shooting Method:** Treat the missing initial slope $s = y'(a)$ as an unknown parameter, march to $x = b$ with RK4, and adjust $s$ until $y(b; s) = \beta$. For *linear* BVPs, just **two** trial shots suffice because superposition interpolates the exact slope immediately. For *nonlinear* BVPs, couple RK4 with the Secant method or Newton–Raphson on $g(s) = y(b; s) - \beta = 0$.
2. **Finite Difference Method (FDM):** Replace derivatives simultaneously at all interior mesh nodes $x_i = a + ih$ with difference stencils, yielding a sparse **tridiagonal** linear system for 1D ODEs (solved in $O(n)$ by the Thomas algorithm) or a banded system for 2D elliptic PDEs (Laplace/Poisson, solved by Gauss–Seidel/SOR).

For time-dependent parabolic PDEs like the 1D heat equation $u_t = \alpha u_{xx}$, the explicit **FTCS** scheme is simple but conditionally stable ($r = \alpha\Delta t/\Delta x^2 \le 0.5$), whereas the implicit **Crank–Nicolson** scheme averages spatial differences across levels $n$ and $n+1$ to achieve **unconditional stability** and $O(\Delta t^2, \Delta x^2)$ accuracy.

```mermaid
flowchart LR
    A["BVP (ODE or PDE)"] --> B{"1D ODE BVP"}
    A --> C{"PDE Mesh"}
    B --> B1["Shooting: Guess slope s, integrate via RK4, match y(b)"]
    B --> B2["FDM: Central stencil -> Tridiagonal Ax = b"]
    C --> C1["Heat (Parabolic): FTCS (r<=0.5) / Crank-Nicolson (uncond.)"]
    C --> C2["Laplace (Elliptic): 5-point stencil -> Liebmann / Gauss-Seidel"]
```

| PDE Scheme | Stability Condition | Accuracy Order | Solve Type |
| :--- | :--- | :--- | :--- |
| Heat — Explicit FTCS | $r = \alpha \Delta t / \Delta x^2 \le 1/2$ | $O(\Delta t, \Delta x^2)$ | Explicit march |
| Heat — Backward Euler (BTCS) | Unconditionally stable | $O(\Delta t, \Delta x^2)$ | Tridiagonal / step |
| Heat — Crank–Nicolson | Unconditionally stable | $O(\Delta t^2, \Delta x^2)$ | Tridiagonal / step |
| Laplace — 5-Point Stencil | Always diagonally dominant | $O(h^2)$ | Iterative / direct |

---

## 2. Standard Formulas, Models & Code

- **Linear Shooting Formula** (from two trial IVP solutions $y_1$ with $y_1'(a)=s_1$ and $y_2$ with $y_2'(a)=s_2$):
  $$y(x) = y_1(x) + \frac{\beta - y_1(b)}{y_2(b) - y_1(b)}\big[y_2(x) - y_1(x)\big]$$
- **1D Linear BVP Finite Difference ($y'' + p_i y' + q_i y = r_i$):**
  $$\left(1 - \frac{h}{2}p_i\right)y_{i-1} + \big(h^2 q_i - 2\big)y_i + \left(1 + \frac{h}{2}p_i\right)y_{i+1} = h^2 r_i$$
- **1D Heat Equation ($r = \alpha\Delta t/\Delta x^2$):**
  - Explicit FTCS: $u_i^{n+1} = r u_{i-1}^n + (1 - 2r)u_i^n + r u_{i+1}^n$ (Bender–Schmidt for $r = \tfrac{1}{2}$: $u_i^{n+1} = \tfrac{1}{2}(u_{i-1}^n + u_{i+1}^n)$).
  - Crank–Nicolson: $-r u_{i-1}^{n+1} + 2(1+r)u_i^{n+1} - r u_{i+1}^{n+1} = r u_{i-1}^n + 2(1-r)u_i^n + r u_{i+1}^n$.
- **2D Laplace 5-Point Stencil (uniform square grid $\Delta x = \Delta y = h$):**
  $$u_{i,j} = \frac{1}{4}\big(u_{i+1,j} + u_{i-1,j} + u_{i,j+1} + u_{i,j-1}\big)$$

```python
# One explicit FTCS step for 1D heat eq. with fixed ends
def ftcs_step(u, r):
    assert r <= 0.5, "Unstable: choose smaller dt"
    u_new = u.copy()
    u_new[1:-1] = r * u[:-2] + (1 - 2 * r) * u[1:-1] + r * u[2:]
    return u_new
```

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — 1D BVP by Finite Differences
Solve $y'' - y = 0$ on $[0, 1]$ with $y(0) = 0$, $y(1) = 1$, using step $h = 0.25$ (interior nodes $x_1=0.25, x_2=0.50, x_3=0.75$).

1. Substitute $p_i = 0, q_i = -1, r_i = 0, h^2 = 0.0625$ into the FDM stencil:
   $$y_{i-1} - 2.0625\,y_i + y_{i+1} = 0$$
2. Apply boundary values $y_0 = 0, y_4 = 1$:
   - $-2.0625 y_1 + y_2 = 0$
   - $y_1 - 2.0625 y_2 + y_3 = 0$
   - $y_2 - 2.0625 y_3 = -1$
3. Solving gives $y_2 = 2.0625 y_1$, then $y_3 = 2.0625 y_2 - y_1 = 3.2539 y_1$, and $2.0625 y_1 - 3.2539(2.0625)y_1 = -1 \implies y_1 \approx 0.2151,\; y_2 \approx 0.4437,\; y_3 \approx 0.7000$.
   (Compare exact $\sinh(x)/\sinh(1)$: $0.2150, 0.4434, 0.6997$ — accurate to ~0.0003!)

### Worked Example 2 — 2D Laplace on a $3\times 3$ Square Grid
A plate has 4 interior nodes $u_1$ (top-left), $u_2$ (top-right), $u_3$ (bottom-left), $u_4$ (bottom-right). Top edge $= 100$, left/right/bottom $= 0$.

1. Symmetry gives $u_1 = u_2$ and $u_3 = u_4$.
2. 5-point stencil equations:
   - $u_1 = \tfrac{1}{4}(100 + 0 + u_2 + u_3) \implies 3u_1 - u_3 = 100$
   - $u_3 = \tfrac{1}{4}(u_1 + 0 + u_4 + 0) \implies 3u_3 - u_1 = 0 \implies u_1 = 3u_3$
3. Substitute: $9u_3 - u_3 = 100 \implies u_3 = u_4 = 12.5$, $u_1 = u_2 = 37.5$.

### Practice Questions
1. Use linear shooting with two exact/RK4 trials ($s_1=0, s_2=1$) to solve $y'' = y$ with $y(0)=0, y(1)=1$.
2. Advance the heat equation $u_t = u_{xx}$ ($0 \le x \le 1$, fixed zero ends, $u(x,0) = \sin \pi x$) two time steps via Bender–Schmidt ($h=0.25, r=0.5$).
3. Write the tridiagonal matrix for Crank–Nicolson with $n=4$ interior nodes and $r = 1$.
4. Explain how a Neumann (insulated) boundary $u_x(0,t) = 0$ is discretized to second order using a **ghost node** $u_{-1} = u_1$.

---

## 4. Quick Revision Summary

- Always check $r = \alpha\Delta t / \Delta x^2$ before running explicit FTCS; $r > 0.5$ causes alternating chessboard blow-up immediately.
- Notice the **Bender–Schmidt shortcut**: setting $r = 1/2$ turns FTCS into a simple neighbor average $\frac{1}{2}(u_{i-1}^n + u_{i+1}^n)$, saving huge arithmetic on exams.
- In 1D linear BVPs, remember the **boundary terms** move to the right-hand side vector!
- In 2D Laplace, always look for **mirror symmetry** first; it halves or quarters the unknowns before solving.
- For wave equations ($u_{tt} = c^2 u_{xx}$), the explicit CFL stability condition is $c\Delta t/\Delta x \le 1$.

---

## 5. References & Further Reading

- MIT OpenCourseWare, *18.330 / 18.086 Computational Science & PDEs*: https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/
- Mathematics LibreTexts, *Finite Difference Methods*: https://math.libretexts.org/Bookshelves/Differential_Equations
- NPTEL, *Numerical Methods for Partial Differential Equations*: https://nptel.ac.in/
- National Digital Library of India (NDLI): https://ndl.iitkgp.ac.in/
