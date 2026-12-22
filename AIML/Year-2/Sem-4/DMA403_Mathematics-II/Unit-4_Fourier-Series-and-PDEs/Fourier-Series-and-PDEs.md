# Fourier Series and Partial Differential Equations

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `DMA403` — Mathematics-II
> - **Unit:** Unit 4 — Fourier Series and PDEs
> - **Topic:** Dirichlet conditions, Euler formulas, half-range expansions, first- and higher-order linear PDEs, classification
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A **Fourier series** decomposes any piecewise-smooth periodic signal of period $2L$ into mutually orthogonal harmonics ($\cos(n\pi x/L)$ and $\sin(n\pi x/L)$). Under **Dirichlet conditions** (finite discontinuities, finite extrema, absolute integrability per period), the series converges to $f(x)$ at continuous points and to the midpoint average $\tfrac{1}{2}[f(x^+)+f(x^-)]$ at jump discontinuities. Exploiting symmetry cuts integration work in half: even functions contain only cosines, odd functions only sines, and arbitrary functions on $[0, L]$ admit either half-range cosine or sine extensions.

In parallel, **partial differential equations (PDEs)** relate multivariable functions $u(x,y,\dots)$ to their partial derivatives $p=u_x, q=u_y, r=u_{xx}, s=u_{xy}, t=u_{yy}$. First-order quasi-linear equations ($Pp + Qq = R$) are solved by **Lagrange's method of characteristics**, while constant-coefficient homogeneous linear PDEs mirror ODEs using operators $D = \partial/\partial x$ and $D' = \partial/\partial y$ to obtain $u = u_c + u_p$.

```mermaid
flowchart TD
    A["PDE: A u_xx + B u_xy + C u_yy + ... = 0"] --> B["Discriminant Delta = B^2 - 4AC"]
    B -->|"Delta < 0"| C["Elliptic (Steady-state: Laplace Eq.)"]
    B -->|"Delta = 0"| D["Parabolic (Diffusion: Heat Eq.)"]
    B -->|"Delta > 0"| E["Hyperbolic (Oscillatory: Wave Eq.)"]
```

| Function Symmetry on $[-L, L]$ | Vanishing Coefficients | Retained Harmonics |
| :--- | :--- | :--- |
| Even: $f(-x) = f(x)$ | $b_n = 0$ | $a_0/2$ and $\cos(n\pi x/L)$ |
| Odd: $f(-x) = -f(x)$ | $a_0 = a_n = 0$ | $\sin(n\pi x/L)$ only |
| Half-range cosine on $[0, L]$ | $b_n = 0$ (even extension) | $a_0/2$ and $\cos(n\pi x/L)$ |
| Half-range sine on $[0, L]$ | $a_0 = a_n = 0$ (odd extension) | $\sin(n\pi x/L)$ only |

---

## 2. Standard Formulas, Models & Code

- **Fourier Series on $(-L, L)$:**
  $$f(x) = \frac{a_0}{2} + \sum_{n=1}^{\infty}\left[a_n\cos\!\left(\frac{n\pi x}{L}\right) + b_n\sin\!\left(\frac{n\pi x}{L}\right)\right]$$
  $$a_n = \frac{1}{L}\int_{-L}^{L} f(x)\cos\!\left(\frac{n\pi x}{L}\right)dx, \qquad b_n = \frac{1}{L}\int_{-L}^{L} f(x)\sin\!\left(\frac{n\pi x}{L}\right)dx$$
- **Parseval's Identity (mean-square energy on $(-L, L)$):**
  $$\frac{1}{2L}\int_{-L}^{L}[f(x)]^2\,dx = \frac{a_0^2}{4} + \frac{1}{2}\sum_{n=1}^{\infty}(a_n^2 + b_n^2)$$
- **Lagrange Auxiliary Equations for $Pp + Qq = R$:**
  $$\frac{dx}{P} = \frac{dy}{Q} = \frac{dz}{R} \implies \Phi(u_1, u_2) = 0$$
- **Constant-Coefficient Linear PDE ($F(D, D')z = Q(x,y)$):**
  - Distinct linear factors $(D - m_1 D')(D - m_2 D')z = 0 \implies z_c = \phi_1(y + m_1 x) + \phi_2(y + m_2 x)$.
  - Repeated factor $(D - mD')^2 z = 0 \implies z_c = \phi_1(y+mx) + x\phi_2(y+mx)$.
  - Shortcut for $e^{ax+by}$: replace $(D, D') \to (a, b)$ if $F(a,b)\neq 0$.
  - Shortcut for $\sin(ax+by)$ or $\cos(ax+by)$: replace $(D^2, DD', D'^2) \to (-a^2, -ab, -b^2)$.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Half-Range Sine Series for $f(x) = x$ on $(0, \pi)$
Compute the half-range sine expansion of $f(x) = x$ on $(0, \pi)$ ($L = \pi$).

1. Only $b_n$ is non-zero:
   $$b_n = \frac{2}{\pi}\int_0^\pi x\sin(nx)\,dx = \frac{2}{\pi}\left[-\frac{x\cos(nx)}{n} + \frac{\sin(nx)}{n^2}\right]_0^\pi = \frac{2(-1)^{n+1}}{n}$$
2. Therefore:
   $$x = 2\left(\sin x - \frac{\sin 2x}{2} + \frac{\sin 3x}{3} - \cdots\right), \quad 0 < x < \pi$$
3. Applying Parseval's identity yields $\frac{1}{\pi}\int_0^\pi x^2 dx = \frac{\pi^2}{3} = \frac{1}{2}\sum \frac{4}{n^2} \implies \sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6}$.

### Worked Example 2 — Homogeneous Linear PDE
Solve $(D^2 - 3DD' + 2D'^2)z = e^{2x+y}$.

1. Auxiliary equation ($D \to m, D' \to 1$): $m^2 - 3m + 2 = (m-1)(m-2) = 0 \implies m = 1, 2$.
   Hence $z_c = \phi_1(y+x) + \phi_2(y+2x)$.
2. Particular integral: evaluate $F(2, 1) = 2^2 - 3(2)(1) + 2(1)^2 = 4 - 6 + 2 = 0$ (case of failure!).
3. Differentiate $F$ with respect to $D$ and multiply by $x$:
   $$z_p = x\frac{1}{2D - 3D'}e^{2x+y} = \frac{x}{2(2)-3(1)}e^{2x+y} = x e^{2x+y}$$
4. Complete solution: $z = \phi_1(y+x) + \phi_2(y+2x) + x e^{2x+y}$.

### Practice Questions
1. Find the Fourier series of $f(x) = |x|$ on $(-\pi, \pi)$ and deduce $\sum_{k=0}^\infty \frac{1}{(2k+1)^2} = \frac{\pi^2}{8}$.
2. Solve the first-order PDE $x^2 p + y^2 q = (x+y)z$ using Lagrange's auxiliary equations.
3. Solve $(D^2 - DD')z = \cos(x + 2y)$.
4. Classify $u_{xx} + 2u_{xy} + (1 - y^2)u_{yy} = 0$ for $|y|<1$, $|y|=1$, and $|y|>1$.

---

## 4. Quick Revision Summary

- Check **whether $a_0/2$ or $a_0$** is used in your Fourier convention; with $a_0 = \frac{1}{L}\int_{-L}^L f(x)\,dx$, the constant term is always $a_0/2$.
- At a jump discontinuity $x_0$, the Fourier series converges to $\tfrac{1}{2}[f(x_0^+) + f(x_0^-)]$, **not** the value assigned at $x_0$ itself.
- In $z_c = \phi(y + mx)$, notice the plus sign when the factor is $(D - mD')$ (check: $(D-mD')(y+mx) = m - m = 0$).
- For $B^2 - 4AC$, make sure the mixed-derivative term is written as $B u_{xy}$ (not $2B u_{xy}$), otherwise your discriminant sign test can fail.
- Always check whether the range of a half-range series is $(0, L)$ or $(0, 2L)$ before substituting $L$.

---

## 5. References & Further Reading

- MIT OpenCourseWare, *18.03 / 18.086 Fourier Analysis & PDEs*: https://ocw.mit.edu/courses/18-03-differential-equations-spring-2010/
- Mathematics LibreTexts, *Fourier Series and Partial Differential Equations*: https://math.libretexts.org/Bookshelves/Differential_Equations
- NPTEL, *Engineering Mathematics — Fourier & PDEs*: https://nptel.ac.in/
- OpenStax, *Calculus Volume 3*: https://openstax.org/details/books/calculus-volume-3
