# Controllers and Closed-Loop Systems

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 3, Semester 6
> - **Subject:** `NLT-302` — Instrumentation & Process Control
> - **Unit:** Unit 2 — Controllers and Closed-Loop Systems
> - **Topic:** P, PI, PD, PID control modes, block diagram reduction, servo vs. regulatory responses, offset
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A feedback controller computes an actuator signal $p(t)$ from the tracking error $e(t) = r(t) - y_m(t)$. Three mathematical actions cover virtually all industrial loops:
- **Proportional (P):** Responds immediately in proportion to current error ($K_c e$). Speeds up the process but leaves a permanent steady-state **offset** on self-regulating plants.
- **Integral (I):** Accumulates past error ($(K_c/\tau_I)\int e\,dt$). Drives steady-state offset to **zero** because the output stops moving only when $e = 0$, though excess integral action introduces lag and oscillation.
- **Derivative (D):** Reacts to error rate of change ($K_c\tau_D\,de/dt$), anticipating trends to add damping and phase lead. Because high-frequency measurement noise spikes $de/dt$, pure D is avoided on noisy flow loops.

In **block diagram reduction**, a negative-feedback loop with forward elements $G_c, G_v, G_p$ and feedback sensor $G_m$ maps setpoint changes (**servo problem**) differently in the numerator from disturbance changes (**regulatory problem**), yet **both share the exact same characteristic equation** $1 + G_c G_v G_p G_m = 0$.

```mermaid
flowchart LR
    R["Setpoint R(s)"] --> S1(("+ / -"))
    S1 -->|E(s)| GC["Controller G_c(s)"]
    GC --> GV["Valve G_v(s)"]
    GV --> S2(("+ / +"))
    D["Disturbance D(s)"] --> GD["G_d(s)"]
    GD --> S2
    S2 --> GP["Process G_p(s)"]
    GP --> Y["Output Y(s)"]
    Y --> GM["Sensor G_m(s)"]
    GM --> S1
```

| Mode | Transfer Function $G_c(s)$ | Steady-State Offset (Step) | Dynamic Effect | Typical Application |
| :--- | :--- | :--- | :--- | :--- |
| **P** | $K_c$ | Non-zero ($\frac{1}{1+K_cK_p}$) | Faster response | Surge tank level (averaging) |
| **PI** | $K_c\!\left(1 + \frac{1}{\tau_I s}\right)$ | **Zero** | Slower / more oscillatory | Flow, pressure, composition |
| **PD** | $K_c(1 + \tau_D s)$ | Non-zero | Adds damping / lead | Rarely standalone |
| **PID** | $K_c\!\left(1 + \frac{1}{\tau_I s} + \tau_D s\right)$ | **Zero** | Fast, damped, offset-free | Slow thermal & reactor loops |

---

## 2. Standard Formulas & Governing Equations

- **Closed-Loop Servo & Regulatory Transfer Functions:**
  $$Y(s) = \frac{G_c G_v G_p}{1 + G_{\text{OL}}(s)}R(s) + \frac{G_d}{1 + G_{\text{OL}}(s)}D(s), \qquad G_{\text{OL}}(s) = G_c G_v G_p G_m$$
- **Ideal PID Controller & Characteristic Equation:**
  $$G_c(s) = K_c\left(1 + \frac{1}{\tau_I s} + \tau_D s\right), \qquad 1 + G_c G_v G_p G_m = 0$$
- **P-Only Offset for Unit Setpoint Step (Unity Feedback, $G_v G_p = \frac{K_p}{\tau s + 1}$):**
  $$\text{Offset} = r(\infty) - y(\infty) = \frac{1}{1 + K_c K_p}, \qquad \tau' = \frac{\tau}{1 + K_c K_p}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — P-Only Closed-Loop Speedup and Offset
A unity-feedback loop ($G_v = G_m = 1$) controls a first-order process $G_p(s) = \frac{2.0}{5s + 1}$ with a proportional controller $K_c = 4.0$. Find the closed-loop transfer function, effective time constant $\tau'$, and steady-state offset for a unit step setpoint change.

**Solution:**
- Closed-loop servo transfer function:
  $$\frac{Y(s)}{R(s)} = \frac{K_c G_p(s)}{1 + K_c G_p(s)} = \frac{4.0 \cdot \frac{2.0}{5s+1}}{1 + \frac{8.0}{5s+1}} = \frac{8.0}{5s + 9} = \frac{8/9}{(5/9)s + 1}$$
- Effective time constant: $\tau' = 5/9 = 0.556\text{ min}$ (nine times faster than the open-loop $5\text{ min}$).
- Final value for unit step ($R(s) = 1/s$): $y(\infty) = 8/9 = 0.889$.
- Steady-state offset:
  $$\text{Offset} = 1 - \frac{8}{9} = \frac{1}{9} = 0.111 \quad (11.1\%)$$

### Worked Example 2 — Eliminating Offset with PI Control
Replace the P controller in Worked Example 1 with a PI controller having $K_c = 4.0$ and integral time $\tau_I = 5.0\text{ min}$ (equal to the process time constant). Compute the new closed-loop transfer function and steady-state offset.

**Solution:**
- Write $G_c(s) = 4.0\left(1 + \frac{1}{5s}\right) = \frac{4.0(5s + 1)}{5s}$.
- Open-loop transfer function (note exact pole–zero cancellation!):
  $$G_{\text{OL}}(s) = G_c(s)G_p(s) = \frac{4.0(5s + 1)}{5s}\cdot\frac{2.0}{5s + 1} = \frac{8.0}{5s}$$
- Closed-loop transfer function:
  $$\frac{Y(s)}{R(s)} = \frac{8/(5s)}{1 + 8/(5s)} = \frac{1}{0.625s + 1}$$
- For a unit step: $y(\infty) = 1.000 \implies \text{Offset} = 0$. *(Setting $\tau_I = \tau_p$ yields classic Direct Synthesis / IMC first-order tracking with zero overshoot!)*

### Practice Questions
1. Explain physically why a proportional controller **cannot** eliminate offset on a first-order self-regulating process, yet *can* produce zero offset on a pure integrating tank ($G_p = 1/As$) for a setpoint step.
2. Convert proportional band $PB = 40\%$ into dimensionless controller gain $K_c$.
3. Explain **integral windup** when a control valve saturates at $100\%$ open and name one standard anti-windup remedy.
4. For the loop in Worked Example 2 with $G_d(s) = \frac{1.0}{5s + 1}$, compute the closed-loop disturbance transfer function $Y(s)/D(s)$ and verify $y(\infty) = 0$ for a unit load step.

---

## 4. Quick Revision Summary

- **Mode selection:** Use **P** when slight offset is acceptable (surge tanks), **PI** for noisy fast loops (flow/pressure), and **PID** for slow lag-dominant thermal loops.
- **Integral sign:** Integral action raises order of the characteristic equation by 1—making loops slightly harder to stabilize if $\tau_I$ is set too small.
- **Exam pitfalls:**
  - Dropping sensor dynamics $G_m(s)$ from the numerator or denominator when feedback is *non-unity*.
  - Writing derivative action as $1/(\tau_D s)$ instead of $\tau_D s$ (or confusing $\tau_I$ with reset rate $1/\tau_I$).
  - Assuming offset vanishes automatically under P-only control just because $K_c$ is large ($K_c$ reduces offset but never removes it completely).

---

## 5. References & Further Reading

- [MIT OpenCourseWare — Feedback Control & PID](https://ocw.mit.edu)
- [Engineering LibreTexts — PID Control & Block Diagrams](https://eng.libretexts.org)
- [NPTEL — Closed-Loop Control Systems](https://nptel.ac.in)
- [National Digital Library of India (NDLI) — Process Control Loops](https://ndl.iitkgp.ac.in)
