# Functions of One Real Variable

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `NMA-101` — Engineering Mathematics-I
> - **Unit:** Unit 1 — Functions of One Variable
> - **Topic:** Functions of One Real Variable (Limits, Continuity, Mean Value Theorems, Taylor/Maclaurin Series, Curve Tracing, Improper Integrals, Beta & Gamma Functions)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A **real-valued function of one real variable**, $f : D \to \mathbb{R}$ with $D \subseteq \mathbb{R}$, maps each input $x$ in its domain to a single output $y = f(x)$. Engineering models—stress–strain curves, capacitor charging profiles, velocity histories, and heat-loss schedules—all rely on knowing how such curves behave locally (continuity, smoothness, slope, curvature) and globally (extrema, asymptotes, total accumulated area).

### Key Pillars of Single-Variable Analysis

```mermaid
flowchart LR
    A["Limit & Continuity"] --> B["Differentiability"]
    B --> C["Mean Value Theorems<br/>(Rolle, Lagrange, Cauchy)"]
    C --> D["Taylor & Maclaurin<br/>Approximations"]
    B --> E["Curvature, Extrema<br/>& Curve Tracing"]
    A --> F["Definite & Improper<br/>Integrals"]
    F --> G["Gamma & Beta<br/>Special Functions"]
```

1. **Limits & Continuity:** A function has limit $L$ as $x \to a$ when $f(x)$ stays arbitrarily close to $L$ for all $x \neq a$ sufficiently close to $a$. It is **continuous** at $a$ when $a \in D$, $\lim_{x \to a} f(x)$ exists, and equals $f(a)$.
2. **Differentiability:** $f$ is differentiable at $a$ if the instantaneous rate of change $\lim_{h \to 0} \frac{f(a+h) - f(a)}{h}$ exists as a finite real number. Smoothness always guarantees continuity, though corners (such as $|x|$ at $0$) show that the converse fails.
3. **Mean Value Theorems:** These bridge pointwise slopes to interval averages:
   - **Rolle's Theorem:** Equal endpoint values on a closed interval force at least one horizontal tangent inside.
   - **Lagrange Mean Value Theorem (LMVT):** Some interior instant matches the average secant slope across $[a,b]$.
   - **Cauchy Mean Value Theorem (CMVT):** Extends LMVT to parametric ratios, powering **L'Hôpital's rule** for $0/0$ and $\infty/\infty$ indeterminate forms.
4. **Taylor & Maclaurin Expansions:** Near an expansion point $x_0$, any sufficiently smooth function can be represented by a polynomial matching its derivatives, plus a quantifiable remainder term useful for error budgeting in numerical solvers.
5. **Curve Tracing (Cartesian & Polar):** Combining symmetry, intercepts, critical/inflection points, monotonicity, concavity, and vertical/horizontal/oblique asymptotes lets engineers sketch unfamiliar response curves rapidly without plotting dozens of points.
6. **Improper Integrals & Special Functions:** Integrals over unbounded intervals or across vertical asymptotes are evaluated as limits. Convergence tests (comparison, $p$-test) decide finiteness before computing values. The **Gamma** and **Beta** functions streamline factorial extensions and trigonometric integrals frequently encountered in probability and signal processing.

---

## 2. Standard Formulas, Derivations & Theorems

### 2.1 Mean Value Theorems

- **Lagrange MVT:** For $f$ continuous on $[a,b]$ and differentiable on $(a,b)$, there exists $c \in (a,b)$ such that:
  $$f'(c) = \frac{f(b) - f(a)}{b - a}$$
- **Cauchy MVT:** If $f, g$ are continuous on $[a,b]$, differentiable on $(a,b)$, and $g'(x) \neq 0$ on $(a,b)$, then for some $c \in (a,b)$:
  $$\frac{f'(c)}{g'(c)} = \frac{f(b) - f(a)}{g(b) - g(a)}$$

### 2.2 Taylor's Theorem with Lagrange Remainder

For a function with continuous derivatives up to order $n+1$ near $x_0$:
$$f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}(x - x_0)^k + \frac{f^{(n+1)}(\xi)}{(n+1)!}(x - x_0)^{n+1}$$
where $\xi$ lies strictly between $x_0$ and $x$. Setting $x_0 = 0$ yields the **Maclaurin series**. Useful reference expansions:
- $e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots \quad (x \in \mathbb{R})$
- $\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots \quad (x \in \mathbb{R})$
- $\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots \quad (x \in \mathbb{R})$
- $\ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots \quad (-1 < x \le 1)$

### 2.3 Curvature & Radius of Curvature

For a smooth Cartesian curve $y = f(x)$, the bending intensity (curvature $\kappa$) and radius of curvature $\rho$ are:
$$\kappa = \frac{|y''|}{\left(1 + (y')^2\right)^{3/2}}, \qquad \rho = \frac{\left(1 + (y')^2\right)^{3/2}}{|y''|}$$

### 2.4 Gamma & Beta Functions

- **Gamma function** ($\alpha > 0$):
  $$\Gamma(\alpha) = \int_0^\infty t^{\alpha - 1} e^{-t}\,dt$$
  Key identities: $\Gamma(\alpha + 1) = \alpha\,\Gamma(\alpha)$, $\Gamma(n+1) = n!$ for non-negative integers $n$, and $\Gamma\!\left(\tfrac{1}{2}\right) = \sqrt{\pi}$.
- **Beta function** ($p > 0, q > 0$):
  $$B(p, q) = \int_0^1 x^{p-1}(1-x)^{q-1}\,dx = 2\int_0^{\pi/2} \sin^{2p-1}\theta \cos^{2q-1}\theta\,d\theta$$
- **Fundamental linkage (proof idea via double integral in polar coordinates):**
  $$B(p, q) = \frac{\Gamma(p)\,\Gamma(q)}{\Gamma(p+q)}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Error Bound via Maclaurin Approximation
**Problem:** Approximate $e^{0.2}$ using a degree-3 Maclaurin polynomial and determine a guaranteed upper bound for the truncation error.

**Solution:**
1. Polynomial of degree 3 at $x_0 = 0$:
   $$P_3(x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}$$
2. Evaluate at $x = 0.2$:
   $$P_3(0.2) = 1 + 0.2 + \frac{0.04}{2} + \frac{0.008}{6} = 1 + 0.2 + 0.02 + 0.001333\ldots \approx 1.221333$$
3. Lagrange remainder for $n = 3$:
   $$|R_3(0.2)| = \left|\frac{e^{\xi}}{4!}(0.2)^4\right|, \qquad 0 < \xi < 0.2$$
4. Since $e^{\xi}$ is increasing, $e^{\xi} < e^{0.2} < 3^{0.2} < 1.25$ (conservatively $e^{0.2} < 2$):
   $$|R_3(0.2)| \le \frac{1.25 \times 0.0016}{24} \approx 8.33 \times 10^{-5}$$
Thus $e^{0.2} \approx 1.221333$ is accurate to within $\pm 0.0001$.

### Worked Example 2 — Trigonometric Integral via Beta–Gamma Functions
**Problem:** Compute $I = \int_0^{\pi/2} \sin^6\theta \cos^4\theta\,d\theta$.

**Solution:**
Match exponents with $2p - 1 = 6 \Rightarrow p = \frac{7}{2}$ and $2q - 1 = 4 \Rightarrow q = \frac{5}{2}$:
$$I = \frac{1}{2} B\!\left(\frac{7}{2}, \frac{5}{2}\right) = \frac{\Gamma(7/2)\,\Gamma(5/2)}{2\,\Gamma(6)}$$
Evaluate each factor:
- $\Gamma(7/2) = \frac{5}{2}\cdot\frac{3}{2}\cdot\frac{1}{2}\sqrt{\pi} = \frac{15}{8}\sqrt{\pi}$
- $\Gamma(5/2) = \frac{3}{2}\cdot\frac{1}{2}\sqrt{\pi} = \frac{3}{4}\sqrt{\pi}$
- $\Gamma(6) = 5! = 120$

Therefore:
$$I = \frac{(15/8)(3/4)\pi}{2 \times 120} = \frac{45\pi}{7680} = \frac{3\pi}{512}$$

### Practice Questions (Exam-Style)
1. Verify whether Rolle's theorem applies to $g(x) = x^{2/3} - 1$ on $[-1, 1]$ and justify your conclusion rigorously.
2. Derive the radius of curvature of the parabola $y = 0.5x^2$ at the origin and at $x = 1$.
3. Evaluate $\lim_{x \to 0} \frac{e^x - 1 - x - x^2/2}{x^3}$ using both Maclaurin series and L'Hôpital's rule.
4. Show that $\int_0^\infty x^4 e^{-x^2}\,dx = \frac{3\sqrt{\pi}}{8}$ using an appropriate substitution into the Gamma function.
5. Sketch the curve $r = 2(1 + \cos\theta)$ after listing symmetry, intercept points, and polar tangent locations.

---

## 4. Quick Revision Summary

- **Continuity ≠ Differentiability:** Sharp corners and cusps break differentiability even when curves stay unbroken.
- **LMVT requires two conditions:** Continuous on the *closed* interval $[a,b]$ and differentiable on the *open* interval $(a,b)$.
- **Beta–Gamma shortcut:** Always check whether $\int_0^{\pi/2}\sin^m\theta\cos^n\theta\,d\theta$ transforms directly via $p=(m+1)/2$, $q=(n+1)/2$.
- **Common Exam Pitfalls:**
  - Applying L'Hôpital's rule before confirming $0/0$ or $\infty/\infty$ form.
  - Forgetting the factor $\frac{1}{2}$ in $I = \frac{1}{2}B(p,q)$ when switching from trigonometric integrals.
  - Omitting the absolute value in $\kappa = |y''|/(1+(y')^2)^{3/2}$ and getting a negative radius of curvature.

---

## 5. References & Further Reading

1. **OpenStax (Rice University)** — Gilbert Strang & Edwin "Jed" Herman, *Calculus Volume 1* & *Calculus Volume 2*. Official URL: https://openstax.org/details/books/calculus-volume-1
2. **MIT OpenCourseWare** — *18.01SC Single Variable Calculus*. Official URL: https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/
3. **NPTEL / SWAYAM** — *Engineering Mathematics – I (Calculus)*. Official URL: https://nptel.ac.in/
4. **Mathematics LibreTexts** — *Active Calculus & Single Variable Analysis*. Official URL: https://math.libretexts.org/
