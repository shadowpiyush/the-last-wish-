# Process Control Fundamentals

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 3, Semester 6
> - **Subject:** `NLT-302` — Instrumentation & Process Control
> - **Unit:** Unit 1 — Process Control Fundamentals
> - **Topic:** Feedback vs. feedforward control, deviation variables, Laplace transfer functions, FOPDT models
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Industrial process control holds key variables—temperature, pressure, level, composition, and flow—near target setpoints despite continuous feed and ambient disturbances. Two primary architectures achieve this: **feedback control** measures the *output* and corrects *after* a disturbance creates an error, while **feedforward control** measures the *disturbance* entering the plant and adjusts the manipulated variable *before* the output drifts. Because feedforward cannot compensate for unmeasured disturbances or imperfect models, plants routinely pair both.

To analyze dynamics algebraically instead of solving differential equations repeatedly, control engineers shift signals into **deviation variables** (subtracting the initial steady state, so $y'(0) = 0$) and apply the **Laplace transform**. The ratio of transformed output to input defines the **transfer function** $G(s) = Y(s)/X(s)$. Most thermal, level, and blending units are approximated cleanly by a **First-Order Plus Dead-Time (FOPDT)** model characterized by three parameters: static gain $K_p$, time constant $\tau$, and transport delay $\theta$.

```mermaid
flowchart LR
    D["Disturbance D"] -->|Measured| FF["Feedforward Controller"]
    R["Setpoint R"] --> SUM(("+ / -"))
    SUM -->|Error e| FB["Feedback Controller"]
    FF --> ACT["Control Valve / Actuator"]
    FB --> ACT
    ACT --> P["Process G_p(s)"]
    P --> Y["Controlled Output Y"]
    Y -->|Sensor| SUM
```

| Feature | Feedback Control | Feedforward Control |
| :--- | :--- | :--- |
| **Measurement point** | Controlled output ($Y$) | Upstream disturbance ($D$) |
| **Correction timing** | Reactive (waits for error $e$) | Proactive (before $Y$ deviates) |
| **Model accuracy needed** | Low (self-corrects) | High (relies on process model) |
| **Stability impact** | Can induce oscillation if over-tuned | Cannot destabilize loop alone |

---

## 2. Standard Formulas & Governing Equations

- **Deviation Variables & Laplace Derivative Rule:**
  $$y'(t) = y(t) - y_{\text{ss}}, \qquad \mathcal{L}\!\left\{\frac{dy'}{dt}\right\} = sY(s) - \underbrace{y'(0)}_{=0} = sY(s)$$
- **First-Order & FOPDT Transfer Functions:**
  $$G_1(s) = \frac{K_p}{\tau s + 1}, \qquad G_{\text{FOPDT}}(s) = \frac{K_p\,e^{-\theta s}}{\tau s + 1}$$
- **First-Order Unit Step Response ($X(s) = M/s$):**
  $$y'(t) = K_p M\left(1 - e^{-t/\tau}\right) \qquad (63.2\%\text{ at }t=\tau,\ 95.0\%\text{ at }t=3\tau)$$
- **1st-Order Padé Approximation for Dead Time:**
  $$e^{-\theta s} \approx \frac{1 - (\theta/2)s}{1 + (\theta/2)s}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Step Response of a Liquid Surge Tank
A vertical tank of cross-sectional area $A = 2.0\text{ m}^2$ drains through a linear valve of resistance $R = 3.0\text{ min/m}^2$. Starting from steady state, inlet flow jumps by $\Delta F_i = +0.50\text{ m}^3/\text{min}$. Find the transfer function parameters, final level rise, level change after $6.0\text{ min}$, and $95\%$ settling time.

**Solution:**
- Mass balance in deviation variables: $A\frac{dh'}{dt} + \frac{h'}{R} = F_i' \implies \tau\frac{dh'}{dt} + h' = K_p F_i'$.
- Parameters: $\tau = AR = 2.0 \times 3.0 = 6.0\text{ min}$; $K_p = R = 3.0\text{ min/m}^2$.
- Final steady-state level rise: $\Delta h_{\text{ss}} = K_p \Delta F_i = 3.0 \times 0.50 = 1.50\text{ m}$.
- At $t = 6.0\text{ min} = 1\tau$:
  $$h'(6.0) = 1.50\left(1 - e^{-1}\right) = 1.50 \times 0.6321 = 0.948\text{ m}$$
- Settling time ($95\%$): $t_{95\%} = -\tau\ln(0.05) \approx 3\tau = 18.0\text{ min}$.

### Worked Example 2 — Rationalizing an FOPDT Model via Padé Approximation
A steam-jacketed heater exhibits steady-state gain $K_p = 4.0\ ^\circ\text{C/\%}$, time constant $\tau = 10\text{ s}$, and pipe transport delay $\theta = 2.0\text{ s}$. Write $G_p(s)$, apply the 1st-order Padé approximation, and locate all poles and zeros.

**Solution:**
- Exact FOPDT transfer function:
  $$G_p(s) = \frac{4.0\,e^{-2s}}{10s + 1}$$
- With $\theta/2 = 1.0\text{ s}$: $e^{-2s} \approx \dfrac{1 - s}{1 + s}$.
- Rationalized model:
  $$G_p(s) \approx \frac{4.0(1 - s)}{(10s + 1)(s + 1)}$$
- **Poles:** $s = -0.1\text{ s}^{-1}$ and $s = -1.0\text{ s}^{-1}$ (both left-half plane, stable). **Zero:** $s = +1.0\text{ s}^{-1}$ (right-half plane—causes characteristic inverse-response signature in control analysis).

### Practice Questions
1. Derive the transfer function $G(s) = T'(s)/Q'(s)$ for a perfectly mixed heated tank of volume $V$, density $\rho$, and heat capacity $C_p$ receiving volumetric flow $F$.
2. A step test shows $y'$ rises from $0$ to $12\ ^\circ\text{C}$ after an input jump of $3\%$, passing $7.58\ ^\circ\text{C}$ at $t = 8\text{ s}$ following a $2\text{ s}$ dead time. Identify $K_p$, $\tau$, and $\theta$.
3. Explain why pure **feedback** cannot eliminate transient upset before the controlled variable moves, whereas pure **feedforward** fails if an unmeasured disturbance occurs.
4. State the Final Value Theorem condition that must hold before writing $y'(\infty) = \lim_{s\to 0} sY(s)$.

---

## 4. Quick Revision Summary

- **Rule of thumb for 1st order:** $1\tau \to 63.2\%$, $2\tau \to 86.5\%$, $3\tau \to 95.0\%$, $4\tau \to 98.2\%$, $5\tau \to 99.3\%$.
- **Dead-time penalty:** Transport lag $\theta$ adds phase lag $-\omega\theta$ without shrinking amplitude, eroding stability margin.
- **Exam pitfalls:**
  - Forgetting to switch from actual variables to deviation variables before taking Laplace transforms (leaving non-zero initial conditions).
  - Putting the factor of $1$ instead of $\theta/2$ inside the Padé term $\frac{1 - (\theta/2)s}{1 + (\theta/2)s}$.
  - Applying the Final Value Theorem to an unstable or purely oscillatory response.

---

## 5. References & Further Reading

- [MIT OpenCourseWare — Process Dynamics & Control](https://ocw.mit.edu)
- [Engineering LibreTexts — Process Control Fundamentals](https://eng.libretexts.org)
- [NPTEL — Process Control and Instrumentation](https://nptel.ac.in)
- [National Digital Library of India (NDLI) — Transfer Functions](https://ndl.iitkgp.ac.in)
