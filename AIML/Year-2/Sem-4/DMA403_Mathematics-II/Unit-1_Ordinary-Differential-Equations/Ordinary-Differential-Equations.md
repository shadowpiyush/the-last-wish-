# Ordinary Differential Equations

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `DMA403` — Mathematics-II
> - **Unit:** Unit 1 — Ordinary Differential Equations
> - **Topic:** Higher-order linear ODEs, constant coefficients, Cauchy–Euler equations, variation of parameters, simultaneous ODEs
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A linear ordinary differential equation (ODE) of order $n$ links an unknown response $y(x)$ and its derivatives linearly to a forcing input $Q(x)$. Because the differential operator $L[y]$ satisfies superposition, the complete solution always splits into two additive parts: the **complementary function** ($y_c$), capturing natural free modes of the homogeneous equation $L[y]=0$, and the **particular integral** ($y_p$), capturing the forced steady or driven response to $Q(x)$.

For constant-coefficient equations, exponential trial solutions $y = e^{mx}$ convert calculus directly into algebra through the auxiliary (characteristic) equation. Distinct real roots yield decaying or growing exponentials, repeated roots introduce polynomial multipliers ($x, x^2, \dots$) to preserve linear independence, and conjugate complex roots produce damped or sustained oscillations.

When coefficients vary as powers of $x$—the **Cauchy–Euler (homogeneous linear) ODE**—the logarithmic substitution $x = e^t$ transforms the operator into a constant-coefficient equation in $t$. For general forcing terms where inverse-operator shortcuts stall (such as $\sec x$, $\tan x$, or $\ln x$), **variation of parameters** constructs $y_p$ systematically using the Wronskian of the fundamental solution set.

```mermaid
flowchart TD
    A["Linear ODE: L[y] = Q(x)"] --> B{"Coefficients?"}
    B -->|"Constant"| C["Solve Auxiliary Eq. f(m)=0 for y_c"]
    B -->|"x^k y^(k) (Cauchy-Euler)"| D["Substitute x = e^t, D_1 = d/dt"]
    C --> E{"Forcing Q(x)?"}
    D --> C
    E -->|"e^(ax), sin/cos, x^k"| F["Short Inverse Operator 1/f(D)"]
    E -->|"tan x, sec x, general"| G["Variation of Parameters (Wronskian)"]
    F --> H["General Solution: y = y_c + y_p"]
    G --> H
```

| Auxiliary Root Case | Contribution to $y_c$ | Key Physical Behavior |
| :--- | :--- | :--- |
| Distinct real $m_1, m_2$ | $C_1 e^{m_1 x} + C_2 e^{m_2 x}$ | Overdamped / monotonic drift |
| Repeated real $m$ (mult. $r$) | $(C_1 + C_2 x + \dots + C_r x^{r-1})e^{mx}$ | Critically damped transition |
| Complex $\alpha \pm i\beta$ | $e^{\alpha x}(C_1 \cos \beta x + C_2 \sin \beta x)$ | Underdamped oscillation |

---

## 2. Standard Formulas, Models & Code

- **General Constant-Coefficient Form ($D = d/dx$):**
  $$f(D)\,y = Q(x), \qquad y(x) = y_c(x) + y_p(x)$$
- **Inverse Operator Rules for $y_p = \dfrac{1}{f(D)}Q(x)$:**
  - Exponential: $\dfrac{1}{f(D)}e^{ax} = \dfrac{e^{ax}}{f(a)}$ if $f(a)\neq 0$; if $f(a)=0$ with multiplicity $r$, apply $\dfrac{x^r}{f^{(r)}(a)}e^{ax}$.
  - Sinusoid: $\dfrac{1}{f(D^2)}\sin(ax+b) = \dfrac{\sin(ax+b)}{f(-a^2)}$ provided $f(-a^2)\neq 0$.
  - Product shift: $\dfrac{1}{f(D)}e^{ax}V(x) = e^{ax}\dfrac{1}{f(D+a)}V(x)$.
  - Polynomial: expand $[f(D)]^{-1}$ in ascending powers of $D$ up to degree of $x^k$.
- **Cauchy–Euler Transformation ($x=e^t$, $\theta = d/dt$):**
  $$x\frac{dy}{dx} = \theta y, \qquad x^2\frac{d^2y}{dx^2} = \theta(\theta - 1)y, \qquad x^3\frac{d^3y}{dx^3} = \theta(\theta-1)(\theta-2)y$$
- **Variation of Parameters (2nd Order, $y'' + P y' + R y = Q$):**
  Given independent $y_1, y_2$ with Wronskian $W = y_1 y_2' - y_2 y_1' \neq 0$:
  $$y_p = -y_1 \int \frac{y_2 Q}{W}\,dx + y_2 \int \frac{y_1 Q}{W}\,dx$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Resonance Shortcut with Shift Rule
Solve $(D^2 + 4)y = \cos 2x + e^{2x}$.

1. Auxiliary equation: $m^2 + 4 = 0 \implies m = \pm 2i$, so $y_c = C_1 \cos 2x + C_2 \sin 2x$.
2. For $\cos 2x$, replacing $D^2$ with $-4$ gives zero (resonance). Multiply by $x$ and differentiate the denominator:
   $$y_{p1} = x\frac{1}{2D}\cos 2x = \frac{x}{2}\int \cos 2x\,dx = \frac{x\sin 2x}{4}$$
3. For $e^{2x}$, substitute $D=2$: $y_{p2} = \dfrac{e^{2x}}{2^2 + 4} = \dfrac{e^{2x}}{8}$.
4. Complete solution: $y = C_1\cos 2x + C_2\sin 2x + \dfrac{x\sin 2x}{4} + \dfrac{e^{2x}}{8}$.

### Worked Example 2 — Variation of Parameters
Solve $y'' + y = \sec x$.

1. Homogeneous solution: $y_1 = \cos x$, $y_2 = \sin x$, so $W = \cos^2 x + \sin^2 x = 1$.
2. Compute integrals:
   - $u_1 = -\int \sin x \sec x\,dx = -\int \tan x\,dx = \ln|\cos x|$.
   - $u_2 = \int \cos x \sec x\,dx = \int 1\,dx = x$.
3. Particular integral: $y_p = \cos x \ln|\cos x| + x\sin x$.
4. General solution: $y = C_1\cos x + C_2\sin x + \cos x\ln|\cos x| + x\sin x$.

### Practice Questions
1. Solve $(D^2 - 4D + 4)y = e^{2x}x^2$ using the exponential shift theorem.
2. Transform and solve $x^2 y'' - 3x y' + 4y = x^2\ln x$.
3. Apply variation of parameters to find the general solution of $y'' + 4y = 4\tan 2x$.
4. Solve the coupled system $\dfrac{dx}{dt} + 2y = e^t$, $\dfrac{dy}{dt} - 2x = 0$ subject to $x(0)=1, y(0)=0$.

---

## 4. Quick Revision Summary

- Always reduce the leading coefficient to **1** before inserting $Q(x)$ into variation of parameters.
- For Cauchy–Euler equations, remember to back-substitute $t = \ln x$ at the end; a term $e^{2t}t$ becomes $x^2\ln x$, not $x^2 e^x$.
- In sinusoidal shortcuts, replace only $D^2$ by $-a^2$, never $D$ by $a$ or $-a$.
- Never omit the polynomial factor when a characteristic root repeats; $C_1 e^{2x} + C_2 e^{2x}$ collapses into one constant and misses half the solution space.
- For coupled linear ODEs, eliminate one variable using the operator determinant, solve for the first variable, then substitute back without introducing redundant integration constants.

---

## 5. References & Further Reading

- MIT OpenCourseWare, *18.03 Differential Equations*: https://ocw.mit.edu/courses/18-03-differential-equations-spring-2010/
- OpenStax, *Calculus Volume 2 — Differential Equations*: https://openstax.org/details/books/calculus-volume-2
- Mathematics LibreTexts, *Ordinary Differential Equations*: https://math.libretexts.org/Bookshelves/Differential_Equations
- NPTEL, *Engineering Mathematics Courses*: https://nptel.ac.in/
