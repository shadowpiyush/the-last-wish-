# Series Solutions and Special Functions

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `DMA403` — Mathematics-II
> - **Unit:** Unit 2 — Series Solutions and Special Functions
> - **Topic:** Ordinary vs. singular points, Frobenius method, Bessel functions and recurrences, Legendre polynomials and orthogonality
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Many physical equations in cylindrical or spherical geometry have variable coefficients that block elementary closed-form solutions. Converting the ODE $P(x)y'' + Q(x)y' + R(x)y = 0$ to standard form $y'' + p(x)y' + q(x)y = 0$ reveals the behavior at an expansion center $x_0$:

- **Ordinary point:** Both $p(x)$ and $q(x)$ are analytic at $x_0$. A standard power series $y = \sum_{k=0}^\infty a_k (x-x_0)^k$ yields two linearly independent solutions.
- **Regular singular point (RSP):** At least one of $p, q$ blows up at $x_0$, yet $(x-x_0)p(x)$ and $(x-x_0)^2 q(x)$ stay analytic. The **Frobenius method** introduces a trial exponent $r$: $y = \sum a_k (x-x_0)^{k+r}$, producing an **indicial equation** whose roots $r_1, r_2$ dictate whether the second solution is another pure Frobenius series or includes a logarithmic term.

Two canonical families dominate engineering exams: **Bessel functions** $J_n(x)$, governing vibrating circular membranes, heat in cylinders, and waveguides; and **Legendre polynomials** $P_n(x)$, governing electrostatics, gravity, and heat on spheres. Both form orthogonal sets under specific weight functions, allowing arbitrary boundary profiles to be expanded like Fourier series.

```mermaid
flowchart LR
    A["P(x)y'' + Q(x)y' + R(x)y = 0"] --> B{"Point x_0"}
    B -->|"p, q analytic"| C["Power Series: sum a_k (x - x_0)^k"]
    B -->|"RSP: (x-x_0)p, (x-x_0)^2 q analytic"| D["Frobenius: Indicial Eq. -> r_1 >= r_2"]
    D -->|"r_1 - r_2 non-integer"| E["Two independent Frobenius series"]
    D -->|"r_1 = r_2"| F["Second solution has y_1 ln x term"]
    D -->|"r_1 - r_2 integer > 0"| G["Independent series or ln x term"]
```

| Feature | Bessel Equation | Legendre Equation |
| :--- | :--- | :--- |
| Standard ODE | $x^2 y'' + x y' + (x^2 - n^2)y = 0$ | $(1-x^2)y'' - 2x y' + n(n+1)y = 0$ |
| Regular Singular Point | $x = 0$ | $x = \pm 1$ (expand at ordinary $x=0$) |
| Principal Solution | $J_n(x)$ (finite at $x=0$ for $n\ge 0$) | $P_n(x)$ (polynomial of degree $n$) |
| Weight & Interval | $x$ on $[0, a]$ (at roots $J_n(\alpha_k a)=0$) | $1$ on $[-1, 1]$ |

---

## 2. Standard Formulas, Models & Code

- **Bessel Function of the First Kind (order $n$):**
  $$J_n(x) = \sum_{k=0}^{\infty} \frac{(-1)^k}{k!\,\Gamma(n+k+1)}\left(\frac{x}{2}\right)^{n+2k}$$
  General solution: $y = C_1 J_n(x) + C_2 J_{-n}(x)$ for non-integer $n$, and $y = C_1 J_n(x) + C_2 Y_n(x)$ for integer $n$ (since $J_{-n}(x) = (-1)^n J_n(x)$).
- **Key Bessel Recurrences & Half-Order Forms:**
  $$\frac{d}{dx}\big[x^n J_n(x)\big] = x^n J_{n-1}(x), \qquad \frac{d}{dx}\big[x^{-n} J_n(x)\big] = -x^{-n} J_{n+1}(x)$$
  $$J_{n-1}(x) + J_{n+1}(x) = \frac{2n}{x}J_n(x), \qquad J_{1/2}(x) = \sqrt{\frac{2}{\pi x}}\sin x, \quad J_{-1/2}(x) = \sqrt{\frac{2}{\pi x}}\cos x$$
- **Legendre Polynomials — Rodrigues' Formula & Generating Function:**
  $$P_n(x) = \frac{1}{2^n n!}\frac{d^n}{dx^n}(x^2 - 1)^n, \qquad (1 - 2xt + t^2)^{-1/2} = \sum_{n=0}^{\infty} P_n(x)\,t^n$$
- **Orthogonality Relations:**
  $$\int_{-1}^{1} P_m(x) P_n(x)\,dx = \frac{2}{2n+1}\,\delta_{mn}, \qquad \int_{0}^{a} x\,J_n(\alpha_i x) J_n(\alpha_j x)\,dx = \frac{a^2}{2}\big[J_{n+1}(\alpha_i a)\big]^2\delta_{ij}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Expressing $J_{3/2}(x)$ via Recurrence
Find $J_{3/2}(x)$ in closed trigonometric form.

1. Use the algebraic recurrence $J_{n-1}(x) + J_{n+1}(x) = \dfrac{2n}{x}J_n(x)$ with $n = \tfrac{1}{2}$:
   $$J_{3/2}(x) = \frac{1}{x}J_{1/2}(x) - J_{-1/2}(x)$$
2. Substitute $J_{1/2}(x) = \sqrt{\dfrac{2}{\pi x}}\sin x$ and $J_{-1/2}(x) = \sqrt{\dfrac{2}{\pi x}}\cos x$:
   $$J_{3/2}(x) = \sqrt{\frac{2}{\pi x}}\left(\frac{\sin x}{x} - \cos x\right)$$

### Worked Example 2 — Legendre Expansion of a Quadratic
Express $f(x) = 3x^2 - 2x + 1$ in terms of $P_0(x), P_1(x), P_2(x)$.

1. Recall $P_0(x)=1$, $P_1(x)=x$, and $P_2(x) = \tfrac{1}{2}(3x^2 - 1)$, so $3x^2 = 2P_2(x) + 1$.
2. Substitute directly into $f(x)$:
   $$f(x) = \big(2P_2(x) + 1\big) - 2P_1(x) + 1 = 2P_2(x) - 2P_1(x) + 2P_0(x)$$
3. Quick verification at $x=1$ (where every $P_n(1)=1$): $f(1) = 3 - 2 + 1 = 2$, and $2 - 2 + 2 = 2$. Matches!

### Practice Questions
1. Classify $x=0$ and $x=2$ for $x^2(x-2)y'' + (x-2)y' + 3xy = 0$, and find the indicial roots at $x=0$.
2. Prove using Bessel's derivative recurrences that $J_0'(x) = -J_1(x)$ and evaluate $\int x^3 J_2(x)\,dx$.
3. Use Rodrigues' formula to derive $P_3(x)$ and confirm $\int_{-1}^{1} [P_3(x)]^2\,dx = \tfrac{2}{7}$.
4. Show that $P_n(-x) = (-1)^n P_n(x)$ using the generating function $(1-2xt+t^2)^{-1/2}$.

---

## 4. Quick Revision Summary

- Always divide through by the coefficient of $y''$ before testing whether $x_0$ is ordinary or regular singular.
- For integer $n$, $J_{-n}(x)$ is **not** linearly independent of $J_n(x)$ — use $Y_n(x)$ as the second solution.
- Remember the weight factor $x$ in Bessel orthogonality; forgetting it invalidates Fourier–Bessel coefficients.
- Handy Legendre checkpoints for exam error-checking: $P_n(1) = 1$, $P_n(-1) = (-1)^n$, and $P_{2k+1}(0) = 0$.
- In Frobenius series, never drop the $a_0 \neq 0$ normalization when writing the indicial equation; it comes strictly from the lowest power of $x$.

---

## 5. References & Further Reading

- MIT OpenCourseWare, *18.03 Differential Equations*: https://ocw.mit.edu/courses/18-03-differential-equations-spring-2010/
- Mathematics LibreTexts, *Series Solutions & Special Functions*: https://math.libretexts.org/Bookshelves/Differential_Equations
- NPTEL, *Engineering Mathematics — Special Functions*: https://nptel.ac.in/
- National Digital Library of India (NDLI): https://ndl.iitkgp.ac.in/
