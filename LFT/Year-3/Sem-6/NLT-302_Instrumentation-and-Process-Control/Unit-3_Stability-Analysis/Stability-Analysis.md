# Stability Analysis and Controller Tuning

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 3, Semester 6
> - **Subject:** `NLT-302` — Instrumentation & Process Control
> - **Unit:** Unit 3 — Stability Analysis
> - **Topic:** Routh-Hurwitz criterion, root locus, Bode plots, gain/phase margins, Ziegler-Nichols tuning
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A linear closed-loop system is **BIBO stable** if and only if every root (pole) of its characteristic equation $1 + G_{\text{OL}}(s) = 0$ lies strictly in the **left-half complex plane** ($\text{Re}(s) < 0$). Poles on the imaginary axis cause sustained oscillation; poles in the right-half plane produce unbounded growth.

Three complementary tools evaluate stability:
- **Routh-Hurwitz Criterion:** Purely algebraic array built from polynomial coefficients. Zero sign changes in the first column guarantee stability—no root factoring needed—though it cannot handle exact $e^{-\theta s}$ dead time directly.
- **Root Locus:** Plots how closed-loop poles migrate from open-loop poles ($K_c = 0$) to open-loop zeros ($K_c \to \infty$), visually showing damping and instability crossings.
- **Bode Frequency Response:** Graphs open-loop amplitude ratio ($AR$, often in $\text{dB} = 20\log_{10} AR$) and phase angle $\phi$ versus $\omega$. Unlike Routh, Bode handles dead time effortlessly ($\phi_{\text{lag}} = -\omega\theta$). Safety against instability is quantified by **Gain Margin (GM)** and **Phase Margin (PM)**.

Once stability bounds ($K_{cu}, P_u$) are known, **Ziegler-Nichols (ZN)** closed-loop rules set P, PI, or PID parameters for a brisk quarter-decay-ratio response.

```mermaid
flowchart TD
    A["Closed-Loop Stability Check"] --> B["No Dead Time: Polynomial"]
    A --> C["Includes Dead Time e^(-theta s)"]
    B --> B1["Routh-Hurwitz: 1st col > 0"]
    B --> B2["Root Locus: Re(s) < 0"]
    C --> C1["Bode Plot: AR(w_co) < 1"]
    C1 --> C2["GM = 1/AR(w_co) > 1.7-2.0"]
    C1 --> C3["PM = 180 + phi(w_gc) > 30-45 deg"]
    B1 --> D["ZN Tuning from K_cu & P_u"]
    C1 --> D
```

| ZN Closed-Loop Rule | Controller Gain ($K_c$) | Integral Time ($\tau_I$) | Derivative Time ($\tau_D$) |
| :--- | :---: | :---: | :---: |
| **P** | $0.50\,K_{cu}$ | — | — |
| **PI** | $0.45\,K_{cu}$ | $P_u / 1.2$ | — |
| **PID** | $0.60\,K_{cu}$ | $P_u / 2.0$ | $P_u / 8.0$ |

---

## 2. Standard Formulas & Governing Equations

- **Bode Stability Criterion & Margins:**
  $$\phi(\omega_{co}) = -180^\circ \implies AR(\omega_{co}) < 1\ (\text{stable}), \qquad GM = \frac{1}{AR(\omega_{co})} = \frac{K_{cu}}{K_c}$$
  $$AR(\omega_{gc}) = 1\ (0\text{ dB}) \implies PM = 180^\circ + \phi(\omega_{gc})$$
- **Ultimate Period & Typical Process Margins:**
  $$P_u = \frac{2\pi}{\omega_{co}}, \qquad GM_{\text{design}} \approx 1.7\text{–}2.0\ (4.6\text{–}6\text{ dB}), \qquad PM_{\text{design}} \approx 30^\circ\text{–}45^\circ$$
- **Frequency Response of First-Order Lag & Dead Time:**
  $$AR_1 = \frac{K_p}{\sqrt{1 + (\omega\tau)^2}}, \qquad \phi_1 = -\tan^{-1}(\omega\tau), \qquad \phi_{\text{DT}} = -\omega\theta\ \text{(rad)}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Routh-Hurwitz Ultimate Gain and Period
A unity-feedback P-controller regulates three identical first-order stages in series: $G_{\text{OL}}(s) = \frac{K_c}{(s + 1)^3}$. Find the stability range for $K_c$, the ultimate gain $K_{cu}$, crossover frequency $\omega_{co}$, and ultimate period $P_u$.

**Solution:**
- Characteristic equation: $(s + 1)^3 + K_c = 0 \implies s^3 + 3s^2 + 3s + (1 + K_c) = 0$.
- Construct the Routh array:
  - $s^3:\quad 1 \qquad 3$
  - $s^2:\quad 3 \qquad 1 + K_c$
  - $s^1:\quad \dfrac{3(3) - 1(1 + K_c)}{3} = \dfrac{8 - K_c}{3} \qquad 0$
  - $s^0:\quad 1 + K_c$
- For zero sign changes in column 1: $8 - K_c > 0$ and $1 + K_c > 0 \implies \mathbf{-1 < K_c < 8}$.
- Thus **$K_{cu} = 8$**. Setting row $s^1 = 0$ forms the auxiliary equation from row $s^2$:
  $$3s^2 + (1 + 8) = 0 \implies s^2 = -3 \implies s = \pm j\sqrt{3}$$
  $$\omega_{co} = 1.732\text{ rad/s}, \qquad P_u = \frac{2\pi}{1.732} = 3.63\text{ s}$$

### Worked Example 2 — Ziegler-Nichols Settings and Gain Margin
Using $K_{cu} = 8.0$ and $P_u = 3.63\text{ s}$ from Worked Example 1, calculate ZN tuning parameters for P, PI, and PID controllers, and state the Gain Margin of the P-only setting.

**Solution:**
- **ZN P:** $K_c = 0.50(8.0) = 4.0$.
- **ZN PI:** $K_c = 0.45(8.0) = 3.6$, $\tau_I = 3.63 / 1.2 = 3.03\text{ s}$.
- **ZN PID:** $K_c = 0.60(8.0) = 4.8$, $\tau_I = 3.63 / 2.0 = 1.82\text{ s}$, $\tau_D = 3.63 / 8.0 = 0.45\text{ s}$.
- **Gain Margin (ZN P):**
  $$GM = \frac{K_{cu}}{K_c} = \frac{8.0}{4.0} = 2.0 \quad (= 20\log_{10} 2 = 6.02\text{ dB})$$

### Practice Questions
1. Verify $\omega_{co} = \sqrt{3}\text{ rad/s}$ and $K_{cu} = 8$ for Worked Example 1 directly from the Bode condition $3\tan^{-1}(\omega_{co}) = 180^\circ$.
2. Explain why adding integral action (PI instead of P) pushes the phase angle downward, generally requiring a *lower* $K_c$ ($0.45\,K_{cu}$ vs. $0.50\,K_{cu}$).
3. Determine the stability of $s^4 + 2s^3 + 3s^2 + 4s + 5 = 0$ using the Routh-Hurwitz criterion and count the right-half-plane roots.
4. Contrast the quarter-decay-ratio response targeted by Ziegler-Nichols with smoother, more conservative IMC tuning.

---

## 4. Quick Revision Summary

- **Necessary condition first:** Any missing or negative coefficient in the characteristic equation immediately signals instability—no need to complete the Routh array!
- **Phase-margin intuition:** Lowering $K_c$ shifts the $AR$ curve down, raising $\text{GM}$ and $\text{PM}$ together.
- **Exam pitfalls:**
  - Mixing **radians** ($\omega\theta$) and **degrees** ($\tan^{-1}(\omega\tau)$) in the same Bode phase sum.
  - Computing $GM$ as $AR(\omega_{co})$ instead of its reciprocal $1/AR(\omega_{co})$.
  - Applying Routh-Hurwitz directly to non-polynomial equations containing $e^{-\theta s}$ without a Padé approximation.

---

## 5. References & Further Reading

- [MIT OpenCourseWare — Stability, Root Locus & Bode Plots](https://ocw.mit.edu)
- [Engineering LibreTexts — Routh-Hurwitz & ZN Tuning](https://eng.libretexts.org)
- [NPTEL — Frequency Response & Controller Tuning](https://nptel.ac.in)
- [National Digital Library of India (NDLI) — Control Stability](https://ndl.iitkgp.ac.in)
