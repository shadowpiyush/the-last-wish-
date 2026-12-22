# Laplace Transform

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `DMA403` — Mathematics-II
> - **Unit:** Unit 3 — Laplace Transform
> - **Topic:** Standard pairs, shifting and scaling theorems, unit step and Dirac delta, convolution, solving IVPs
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

The **Laplace transform** converts a causal time-domain signal $f(t)$ ($t \ge 0$) into a complex-frequency representation $F(s)$. Its primary engineering value is algebraicizing calculus: differentiation in $t$ turns into multiplication by $s$ while automatically absorbing initial conditions $y(0), y'(0), \dots$ in one sweep—making it far cleaner than classical undetermined coefficients for piecewise, impulsive, or delayed forcing functions.

Two structural properties govern exam problem-solving:
- **First shifting (frequency shift):** Multiplying $f(t)$ by $e^{at}$ shifts $F(s)$ horizontally to $F(s - a)$.
- **Second shifting (time delay):** Delaying a signal by $a>0$ and gating it off before $t=a$ via the Heaviside unit step $u(t-a)$ multiplies its transform by $e^{-as}$.

For systems hit by an instantaneous strike (hammer blow, lightning surge), the **Dirac delta** $\delta(t - a)$ contributes a pure exponential $e^{-as}$ in the $s$-domain. When inverting a product $F(s)G(s)$, the **convolution theorem** avoids tedious partial fractions whenever one factor is easy to integrate against the other.

```mermaid
flowchart LR
    A["Time-Domain IVP (with y(0), y'(0), u(t-a), delta)"] -->|"Laplace Transform L{·}"| B["Algebraic Eq. in Y(s)"]
    B -->|"Isolate Y(s)"| C["Rational / Shifted Y(s)"]
    C -->|"Partial Fractions / Completing Square / Convolution"| D["Inverse Laplace L^-1{Y(s)}"]
    D --> E["Closed-form Solution y(t) for t >= 0"]
```

| Time Function $f(t)$ | Laplace Transform $F(s)$ | Region / Condition |
| :--- | :--- | :--- |
| $t^n$ ($n \in \mathbb{N}_0$) | $n!/s^{n+1}$ | $s > 0$ |
| $e^{at}$ | $1/(s - a)$ | $s > a$ |
| $\sin(\omega t)$ / $\cos(\omega t)$ | $\omega/(s^2+\omega^2)$ / $s/(s^2+\omega^2)$ | $s > 0$ |
| $u(t-a)$ / $\delta(t-a)$ | $e^{-as}/s$ / $e^{-as}$ | $a \ge 0,\; s > 0$ |
| $f(t)$ periodic, period $T$ | $\dfrac{1}{1-e^{-sT}}\int_0^T e^{-st}f(t)\,dt$ | $s > 0$ |

---

## 2. Standard Formulas, Models & Code

- **Definition (one-sided, requires piecewise continuity and exponential order):**
  $$\mathcal{L}\{f(t)\} = F(s) = \int_0^\infty e^{-st} f(t)\,dt$$
- **Derivatives & Integrals:**
  $$\mathcal{L}\{f'(t)\} = sF(s) - f(0), \qquad \mathcal{L}\{f''(t)\} = s^2 F(s) - sf(0) - f'(0)$$
  $$\mathcal{L}\{t^n f(t)\} = (-1)^n \frac{d^n}{ds^n}F(s), \qquad \mathcal{L}\!\left\{\int_0^t f(\tau)\,d\tau\right\} = \frac{F(s)}{s}$$
- **First & Second Shifting Theorems:**
  $$\mathcal{L}\{e^{at} f(t)\} = F(s - a), \qquad \mathcal{L}\{f(t - a)u(t - a)\} = e^{-as} F(s)$$
- **Convolution Theorem:**
  $$\mathcal{L}^{-1}\{F(s)G(s)\} = (f * g)(t) = \int_0^t f(\tau)\,g(t - \tau)\,d\tau$$
- **Initial & Final Value Theorems (when limits exist and poles lie in left half-plane):**
  $$f(0^+) = \lim_{s\to\infty} sF(s), \qquad \lim_{t\to\infty} f(t) = \lim_{s\to 0} sF(s)$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Second Shifting Inversion with Delay
Evaluate $\mathcal{L}^{-1}\!\left\{\dfrac{e^{-3s}}{(s+2)^2 + 9}\right\}$.

1. Isolate the exponential delay factor $e^{-3s}$ ($a = 3$) and find the base inverse of $G(s) = \dfrac{1}{(s+2)^2 + 9}$.
2. Rewrite $G(s) = \dfrac{1}{3}\cdot\dfrac{3}{(s+2)^2 + 3^2}$. By first shifting ($s \to s+2$),
   $$g(t) = \frac{1}{3}e^{-2t}\sin(3t)$$
3. Apply second shifting ($t \to t-3$ and multiply by $u(t-3)$):
   $$f(t) = \frac{1}{3}e^{-2(t-3)}\sin\!\big(3(t-3)\big)\,u(t-3)$$

### Worked Example 2 — IVP with Dirac Delta Impulse
Solve $y'' + 4y = \delta(t - \pi)$ with $y(0) = 1$, $y'(0) = 0$.

1. Take the Laplace transform of both sides:
   $$\big(s^2 Y - s\cdot 1 - 0\big) + 4Y = e^{-\pi s} \implies Y(s) = \frac{s}{s^2+4} + \frac{e^{-\pi s}}{s^2+4}$$
2. Invert term by term using $\mathcal{L}^{-1}\{1/(s^2+4)\} = \tfrac{1}{2}\sin 2t$ and second shifting:
   $$y(t) = \cos(2t) + \frac{1}{2}\sin\!\big(2(t-\pi)\big)\,u(t-\pi) = \cos(2t) + \frac{1}{2}\sin(2t)\,u(t-\pi)$$

### Practice Questions
1. Compute $\mathcal{L}\!\left\{\dfrac{1 - \cos(at)}{t}\right\}$ using the division-by-$t$ integral theorem.
2. Find $\mathcal{L}^{-1}\!\left\{\dfrac{s}{(s^2 + a^2)^2}\right\}$ via convolution of $\cos(at)$ and $\sin(at)$.
3. Solve $y'' + 2y' + 5y = e^{-t}\sin t$ given $y(0)=0, y'(0)=1$.
4. Determine the Laplace transform of a full-wave rectified sine wave $f(t) = |\sin(\omega t)|$ (period $T = \pi/\omega$).

---

## 4. Quick Revision Summary

- In the second shifting rule $\mathcal{L}\{g(t)u(t-a)\}$, **shift $g(t)$ into $g(t-a)$ first** before transforming; directly plugging in $G(s)e^{-as}$ is a classic exam mistake.
- When inverting $e^{-as}G(s)$, **every** $t$ in $g(t)$ must become $(t-a)$, including exponents like $e^{-2t} \to e^{-2(t-a)}$.
- Check the sign in multiplication by $t$: $\mathcal{L}\{tf(t)\} = -F'(s)$ carries a minus sign.
- Do not apply the Final Value Theorem if $sF(s)$ has poles on or to the right of the imaginary axis (e.g., $\sin t$ gives $0$ erroneously).
- For repeated quadratics or completing the square, split the numerator to align exactly with $(s-a)$ before invoking the first shifting rule.

---

## 5. References & Further Reading

- MIT OpenCourseWare, *18.03 Differential Equations (Laplace Transform Unit)*: https://ocw.mit.edu/courses/18-03-differential-equations-spring-2010/
- Mathematics LibreTexts, *The Laplace Transform*: https://math.libretexts.org/Bookshelves/Differential_Equations
- NPTEL, *Engineering Mathematics — Transform Methods*: https://nptel.ac.in/
- SWAYAM, *Engineering Mathematics Portal*: https://swayam.gov.in/
