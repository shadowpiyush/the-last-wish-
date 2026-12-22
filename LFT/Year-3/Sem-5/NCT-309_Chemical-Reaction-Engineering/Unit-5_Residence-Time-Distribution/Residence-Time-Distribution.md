# Residence Time Distribution

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NCT-309` — Chemical Reaction Engineering
> - **Unit:** Unit 5 — Residence Time Distribution
> - **Topic:** $E(t)$ & $F(t)$ curves, pulse/step tracer experiments, tanks-in-series & axial dispersion models
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Real process vessels deviate from ideal PFR and CSTR behavior because of **channeling** (fluid shortcuts rapidly to the outlet), **dead zones** (stagnant pockets with long residence times), and **recirculation**. Rather than modeling every 3D eddy, **Residence Time Distribution (RTD)** diagnoses macro-mixing non-invasively by injecting an inert tracer at the inlet and recording its exit concentration versus time.

Two classic tracer tests yield the RTD:
- **Pulse input:** Inject a sharp burst of tracer mass $M$ at $t = 0$. Normalizing the exit concentration curve directly gives the **exit-age distribution** $E(t)$, whose area equals unity.
- **Step input:** Switch the inlet concentration abruptly from $0$ to $C_0$. The normalized exit curve $C_{\text{step}}(t)/C_0$ directly yields the **cumulative distribution** $F(t) = \int_0^t E(t')\,dt'$.

To forecast chemical conversion from RTD data, engineers apply single-parameter mixing models: the **Tanks-in-Series (TIS)** model (parameter $N = \bar{t}^2/\sigma^2$, ranging from $N = 1$ for CSTR to $N \to \infty$ for PFR) or the **Axial Dispersion** model (dimensionless vessel dispersion number $D/(uL) = 1/Pe$).

```mermaid
flowchart LR
    A["Inert Tracer Test"] --> B["Pulse Input -> E(t) = C(t)/int C dt"]
    A --> C["Step Input -> F(t) = C(t)/C_0"]
    B <-->|dF/dt = E| C
    B --> D["Moments: t_bar & sigma^2"]
    D --> E["TIS Model: N = t_bar^2 / sigma^2"]
    D --> F["Dispersion Model: sigma_theta^2 approx 2 D/(uL)"]
```

| Ideal / Non-Ideal Model | Dimensionless Variance $\sigma_\theta^2 = \sigma^2/\bar{t}^2$ | Parameter Meaning | First-Order $C_A/C_{A0}$ |
| :--- | :--- | :--- | :--- |
| **Ideal PFR** | $0$ | Zero axial spreading | $e^{-k\bar{t}}$ |
| **Ideal CSTR** | $1$ | Complete backmixing | $1/(1 + k\bar{t})$ |
| **Tanks-in-Series ($N$)** | $1/N$ | Effective staged tanks | $(1 + k\bar{t}/N)^{-N}$ |
| **Low Dispersion ($D/uL < 0.01$)** | $\approx 2\,D/(uL)$ | Slight plug-flow deviation | $\approx e^{-k\bar{t} + (k\bar{t})^2 D/(uL)}$ |

---

## 2. Standard Formulas & Governing Equations

- **Normalization, Mean Residence Time & Variance:**
  $$E(t) = \frac{C(t)}{\int_0^\infty C(t)\,dt}, \qquad \int_0^\infty E(t)\,dt = 1$$
  $$\bar{t} = \int_0^\infty t\,E(t)\,dt, \qquad \sigma^2 = \int_0^\infty (t - \bar{t})^2 E(t)\,dt = \int_0^\infty t^2 E(t)\,dt - \bar{t}^2$$
- **Relationship Between $E(t)$ and $F(t)$:**
  $$F(t) = \int_0^t E(t')\,dt', \qquad E(t) = \frac{dF(t)}{dt}, \qquad \sigma_\theta^2 = \frac{\sigma^2}{\bar{t}^2}$$
- **Segregation Model Conversion (First-Order or Arbitrary Kinetics):**
  $$\frac{C_{A,\text{out}}}{C_{A0}} = \int_0^\infty \left(\frac{C_A(t)}{C_{A0}}\right)_{\text{batch}} E(t)\,dt$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Pulse Tracer Moments and Equivalent Tanks ($N$)
A pulse tracer test yields discrete exit concentrations at $\Delta t = 2\text{ min}$ intervals:

| $t$ ($\text{min}$) | $0$ | $2$ | $4$ | $6$ | $8$ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| $C(t)$ ($\text{mg/L}$) | $0$ | $5$ | $10$ | $5$ | $0$ |

Determine $E(t)$, $\bar{t}$, $\sigma^2$, and the equivalent tanks-in-series number $N$.

**Solution:**
- Integral via trapezoidal rule (endpoints are zero):
  $$\int_0^8 C(t)\,dt = 2(0 + 5 + 10 + 5 + 0) = 40\text{ mg}\cdot\text{min/L}$$
- Values of $E(t) = C(t)/40$: $[0,\ 0.125,\ 0.250,\ 0.125,\ 0]\text{ min}^{-1}$.
- Mean residence time:
  $$\bar{t} = 2\left[2(0.125) + 4(0.250) + 6(0.125)\right] = 2(0.25 + 1.00 + 0.75) = 4.0\text{ min}$$
- Variance:
  $$\sigma^2 = 2\left[(2-4)^2(0.125) + 0 + (6-4)^2(0.125)\right] = 2(0.50 + 0.50) = 2.0\text{ min}^2$$
- Equivalent tanks-in-series:
  $$N = \frac{\bar{t}^2}{\sigma^2} = \frac{4.0^2}{2.0} = 8$$

### Worked Example 2 — First-Order Conversion: TIS vs. Ideal Bounds
Using the vessel from Worked Example 1 ($N = 8$, $\bar{t} = 4.0\text{ min}$) for a first-order reaction with $k = 0.25\text{ min}^{-1}$ ($k\bar{t} = 1.0$), predict conversion under the TIS model and compare with ideal PFR and CSTR bounds.

**Solution:**
- **Tanks-in-series ($N = 8$):**
  $$\frac{C_A}{C_{A0}} = \left(1 + \frac{k\bar{t}}{N}\right)^{-N} = \left(1 + \frac{1.0}{8}\right)^{-8} = (1.125)^{-8} = 0.3897 \implies X_A = 61.0\%$$
- **Ideal PFR bound:** $e^{-1.0} = 0.3679 \implies X_A = 63.2\%$.
- **Ideal CSTR bound:** $1/(1 + 1.0) = 0.500 \implies X_A = 50.0\%$.
*(As expected, $N = 8$ lies close to plug flow; using the small-dispersion approximation gives $D/(uL) \approx \sigma_\theta^2/2 = 0.0625$.)*

### Practice Questions
1. Explain how comparing the measured mean residence time $\bar{t}$ against theoretical space time $\tau = V/v_0$ diagnoses the presence of a dead zone.
2. For a single ideal CSTR, verify that $E(t) = (1/\tau)e^{-t/\tau}$ integrates to $1$, has mean $\tau$, and variance $\tau^2$.
3. Sketch the visual difference between a channeling peak and a long stagnant tail on an $E(t)$ curve.
4. State why the segregation model and maximum mixedness model produce **identical** exit conversions for any first-order reaction ($n = 1$), yet diverge for $n \neq 1$.

---

## 4. Quick Revision Summary

- **Area check:** Always verify $\int E(t)\,dt = 1$ before computing $\bar{t}$ or $\sigma^2$; errors here propagate into every subsequent moment.
- **Dead-volume clue:** If $\bar{t} < V/v_0$, fluid is bypassing part of the vessel (stagnant zone volume $\approx v_0(\tau - \bar{t})$).
- **Exam pitfalls:**
  - Applying $\sigma_\theta^2 = 2D/(uL)$ to highly dispersed vessels where the open/closed boundary correction term $-2(D/uL)^2(1 - e^{-uL/D})$ is non-negligible.
  - Forgetting to multiply the discrete sum by step width $\Delta t$ when integrating tracer data.
  - Confusing $E(t)$ (units of $\text{time}^{-1}$) with dimensionless $E(\theta) = \bar{t}E(t)$.

---

## 5. References & Further Reading

- [MIT OpenCourseWare — Non-Ideal Reactors & RTD](https://ocw.mit.edu)
- [Engineering LibreTexts — Residence Time Distribution](https://eng.libretexts.org)
- [NPTEL — Non-Ideal Flow & Dispersion](https://nptel.ac.in)
- [National Digital Library of India (NDLI) — RTD Analysis](https://ndl.iitkgp.ac.in)
