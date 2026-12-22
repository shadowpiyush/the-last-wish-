# Operational Amplifiers

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `NET-102` — Introduction to Electronics Engineering
> - **Unit:** Unit 3 — Operational Amplifiers
> - **Topic:** Ideal op-amp assumptions, virtual short, inverting/non-inverting, voltage follower, summing/subtractor, integrator/differentiator, comparator, CMRR & slew rate
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

An **operational amplifier (op-amp)** is a high-gain, direct-coupled differential voltage amplifier whose closed-loop behavior is shaped almost exclusively by external passive feedback components rather than internal transistor variations.

**Ideal Op-Amp Assumptions** (and the practical consequences when negative feedback is present):
1. Infinite open-loop gain ($A_{OL} = \infty$) $\implies$ forces $V_+ - V_- = V_{\text{out}}/A_{OL} \approx 0$ (**virtual short**; if $V_+ = 0$, $V_-$ is a **virtual ground**).
2. Infinite input impedance ($R_{\text{in}} = \infty$) $\implies$ zero current enters either input pin ($I_+ = I_- = 0$).
3. Zero output impedance ($R_{\text{out}} = 0$) $\implies$ drives any load without voltage sag.
4. Infinite bandwidth, infinite **CMRR** (rejects common-mode noise equally present at both inputs), and infinite **slew rate (SR)** (instantaneous output transitions).

| Configuration | Feedback | Output Expression | Key Feature |
| :--- | :--- | :--- | :--- |
| **Inverting Amplifier** | Negative ($R_f$ to $V_-$) | $-(R_f/R_1) V_{\text{in}}$ | $180^\circ$ inversion; $R_{\text{in}} = R_1$ |
| **Non-Inverting Amplifier** | Negative | $(1 + R_f/R_1) V_{\text{in}}$ | In-phase; very high $R_{\text{in}}$; gain $\ge 1$ |
| **Voltage Follower (Buffer)** | Negative ($R_f = 0$, $R_1 = \infty$) | $V_{\text{in}}$ | Unity gain impedance isolator |
| **Summing Amplifier** | Negative | $-R_f \sum (V_i / R_i)$ | Weighted analog mixing, DACs |
| **Difference (Subtractor)** | Negative (matched ratios) | $(R_f/R_1)(V_2 - V_1)$ | Sensor bridge amplification |
| **Integrator** | Negative ($C$ in feedback) | $-\frac{1}{RC}\int V_{\text{in}}\,dt$ | Low-pass; triangle-wave generator |
| **Differentiator** | Negative ($C$ at input) | $-RC \frac{dV_{\text{in}}}{dt}$ | High-pass; amplifies high-freq noise |
| **Comparator** | **Open-loop / Positive** | $\pm V_{\text{sat}}$ | Zero-crossing / threshold detector |

*Note on Practical Parameters:* **CMRR** quantifies rejection of identical interference (like $50\text{ Hz}$ mains hum) across both inputs. **Slew rate** limits the maximum rate of output voltage change (V/$\mu$s); exceeding it distorts high-frequency sine waves into triangular ramps.

```mermaid
flowchart LR
    A["Op-Amp Connection"] --> B{"Feedback Type"}
    B -->|"Negative Feedback"| C["Linear Region: Virtual Short (V+ ≈ V-)"]
    C --> D["Inverting / Non-Inv / Summer / Integrator"]
    B -->|"Open-Loop / Positive"| E["Nonlinear Region: Output Clips to ±Vsat"]
    E --> F["Comparator / Schmitt Trigger"]
```

---

## 2. Standard Formulas, Derivations & Worked Relations

- **Inverting Gain Derivation** (using virtual ground $V_- = 0$ and $I_- = 0$):
  $$\frac{V_{\text{in}} - 0}{R_1} + \frac{V_{\text{out}} - 0}{R_f} = 0 \implies A_v = \frac{V_{\text{out}}}{V_{\text{in}}} = -\frac{R_f}{R_1}$$
- **Non-Inverting Gain Derivation** ($V_- = V_+ = V_{\text{in}}$):
  $$V_{\text{in}} = V_{\text{out}} \frac{R_1}{R_1 + R_f} \implies A_v = 1 + \frac{R_f}{R_1}$$
- **Integrator & Differentiator:**
  $$V_{\text{out (int)}} = -\frac{1}{R C}\int_0^t V_{\text{in}}(\tau)\,d\tau + V_C(0), \qquad V_{\text{out (diff)}} = -R C \frac{dV_{\text{in}}}{dt}$$
- **CMRR & Slew Rate:**
  $$\text{CMRR} = \left|\frac{A_d}{A_{cm}}\right|, \qquad \text{CMRR}_{\text{dB}} = 20 \log_{10}\!\left|\frac{A_d}{A_{cm}}\right|$$
  For a sine wave $V_{\text{out}}(t) = V_p \sin(2\pi f t)$, peak slope is $2\pi f V_p$, giving the **full-power bandwidth**:
  $$\text{SR} = \left.\frac{dV_{\text{out}}}{dt}\right|_{\max} \implies f_{\max} = \frac{\text{SR}}{2\pi V_p}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Inverting Summing Amplifier
An ideal op-amp inverting summer has $R_f = 30\text{ k}\Omega$ and two input branches: $V_1 = 2\text{ V}$ through $R_1 = 10\text{ k}\Omega$, and $V_2 = -1\text{ V}$ through $R_2 = 15\text{ k}\Omega$. Find $V_{\text{out}}$ and the current flowing through $R_f$.

**Solution:**
1. Because of negative feedback, the inverting pin sits at virtual ground ($V_- = 0\text{ V}$).
2. Branch input currents:
   $$I_1 = \frac{2 - 0}{10\text{ k}\Omega} = 0.200\text{ mA}, \qquad I_2 = \frac{-1 - 0}{15\text{ k}\Omega} = -0.0667\text{ mA}$$
3. Total feedback current ($I_- = 0$):
   $$I_f = I_1 + I_2 = 0.200 - 0.0667 = 0.1333\text{ mA}$$
4. Output voltage:
   $$V_{\text{out}} = -I_f R_f = -(0.1333\text{ mA})(30\text{ k}\Omega) = -4.0\text{ V}$$
   (Check: $-(3 \times 2 + 2 \times (-1)) = -(6 - 2) = -4.0\text{ V}$.)

### Worked Example 2 — Slew-Rate Frequency Limit and CMRR
A general-purpose op-amp (similar to IC 741) has $\text{SR} = 0.5\text{ V}/\mu\text{s}$, differential gain $A_d = 1000$, and common-mode gain $A_{cm} = 0.1$. Calculate (a) the maximum undistorted frequency for a $5\text{ V}$ peak sine output, and (b) CMRR in dB.

**Solution:**
1. **(a)** Convert slew rate to V/s: $\text{SR} = 0.5 \times 10^6 = 5 \times 10^5\text{ V/s}$.
   $$f_{\max} = \frac{5 \times 10^5}{2\pi \times 5} = \frac{10^5}{2\pi} \approx 15.92\text{ kHz}$$
   Above $15.92\text{ kHz}$, the $5\text{ V}$ sine wave becomes triangular due to slew-rate limiting.
2. **(b)** Common-mode rejection ratio:
   $$\text{CMRR} = \frac{1000}{0.1} = 10^4 \implies \text{CMRR}_{\text{dB}} = 20\log_{10}(10^4) = 80\text{ dB}$$

### Practice Questions
1. Design a non-inverting amplifier with voltage gain $A_v = 11$ using standard resistors, and show why its input impedance greatly exceeds that of an inverting amplifier of the same gain magnitude.
2. Prove that for a matched four-resistor op-amp subtractor ($R_3/R_1 = R_4/R_2 = R_f/R_1$), $V_{\text{out}} = (R_f/R_1)(V_2 - V_1)$.
3. Sketch the output of an ideal inverting integrator ($R = 10\text{ k}\Omega$, $C = 0.1\,\mu\text{F}$) fed by a $\pm 1\text{ V}$, $1\text{ kHz}$ square wave.
4. Why does a practical op-amp integrator include a large feedback resistor $R_f$ in parallel with $C$?
5. If an ideal op-amp has power rails $\pm 12\text{ V}$ and an inverting gain of $-10$, what is the output when $V_{\text{in}} = 2\text{ V}$? Explain why virtual ground breaks down here.

---

## 4. Quick Revision Summary

- Always apply two rules under **negative feedback**: (1) $I_+ = I_- = 0$, and (2) $V_- = V_+$ (provided output is not clipped at $\pm V_{\text{sat}}$).
- A voltage follower yields unity gain ($A_v = 1$) to eliminate loading between a high-impedance sensor and a low-impedance stage.
- **Common Exam Pitfalls:**
  - Applying the **virtual short** rule to an open-loop comparator or a saturated op-amp—it fails completely when feedback cannot hold $V_{\text{out}}$ within $\pm V_{\text{sat}}$.
  - Dropping the minus sign on inverting amplifiers and integrators.
  - Using RMS amplitude instead of **peak** amplitude $V_p$ in $f_{\max} = \text{SR}/(2\pi V_p)$.
  - Forgetting to convert $\text{V}/\mu\text{s}$ into $\text{V/s}$ (multiply by $10^6$).

---

## 5. References & Further Reading

- All About Circuits — *Operational Amplifiers*: https://www.allaboutcircuits.com/textbook/semiconductors/chpt-8/introduction-operational-amplifiers/
- Engineering LibreTexts — *Operational Amplifiers & Linear Integrated Circuits*: https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/Operational_Amplifiers_and_Linear_Integrated_Circuits_-_Theory_and_Application_(Fiore)
- NPTEL — *Integrated Circuits & Op-Amps*: https://nptel.ac.in/courses/108106084
- MIT OpenCourseWare — *Circuits and Electronics (6.002)*: https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/
