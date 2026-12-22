# BJT, MOSFET and Amplifiers

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `NET-102` — Introduction to Electronics Engineering
> - **Unit:** Unit 2 — BJT MOSFET and Amplifiers
> - **Topic:** BJT CB/CE/CC modes, DC load line & Q-point biasing, small-signal hybrid model basics, JFET/MOSFET enhancement & depletion operation, switching vs amplification
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Transistors operate either as **linear amplifiers** (biased inside the active/saturation region to magnify small AC signals) or as **electronic switches** (driven between cutoff and saturation/triode). **BJTs** are *current-controlled* minority-and-majority-carrier devices, whereas **FETs** (JFET, MOSFET) are *voltage-controlled* majority-carrier devices offering ultra-high gate input impedance.

| BJT Configuration | Common Terminal | Current Gain | Voltage Gain | $R_{\text{in}}$ / $R_{\text{out}}$ | Primary Role |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Common Base (CB)** | Base | $\alpha < 1$ | High | Low / High | High-frequency, current buffer |
| **Common Emitter (CE)** | Emitter | $\beta \gg 1$ | High ($180^\circ$ invert) | Medium / Medium | General-purpose voltage amplifier |
| **Common Collector (CC)** | Collector | $\gamma = \beta + 1$ | $\approx 1$ (no invert) | Very High / Very Low | Emitter-follower impedance buffer |

**DC Load Line & Q-Point:** Plotting KVL of the output loop ($I_C = \frac{V_{CC} - V_{CE}}{R_C + R_E}$) onto the $I_C\text{–}V_{CE}$ output characteristics defines the **DC load line**. Its intersection with the DC base current curve locates the quiescent (**Q-point**) $(V_{CEQ}, I_{CQ})$. Centering the Q-point prevents signal clipping: hitting **cutoff** ($I_C = 0$) clips the negative half-cycle of current; hitting **saturation** ($V_{CE} \approx 0.2\text{ V}$) clips the positive half-cycle. **Voltage-divider biasing** with an emitter resistor $R_E$ stabilizes the Q-point against $\beta$ variation and temperature drift.

**Small-Signal Hybrid ($h$) Model:** For tiny AC excursions around Q, the BJT is linearized using four parameters: $h_{ie}$ (input impedance), $h_{re}$ (reverse voltage ratio, often $\approx 0$), $h_{fe}$ (forward current gain $\approx \beta$), and $h_{oe}$ (output admittance, often $\approx 0$).

**JFET vs MOSFET:**
- **JFET / Depletion MOSFET (D-MOSFET):** Has a built-in conducting channel; $V_{GS} = 0$ conducts $I_{DSS}$, and reverse $V_{GS}$ pinches the channel off.
- **Enhancement MOSFET (E-MOSFET):** Normally OFF at $V_{GS} = 0$. Applying $V_{GS} > V_t$ (threshold voltage) induces an inversion channel; an insulated $\text{SiO}_2$ gate keeps DC gate current essentially zero—ideal for low-power CMOS digital logic and power switching.

```mermaid
flowchart LR
    A["Input Signal (Vin)"] --> B{"Operating Mode"}
    B -->|"Biased at Mid Load Line"| C["Amplification (BJT Active / FET Saturation)"]
    B -->|"Swung Rail-to-Rail"| D["Switching (Cutoff ↔ BJT Sat / FET Triode)"]
    C --> E["Linear Gain Av, Low Distortion"]
    D --> F["Digital Logic / PWM / Relay Drive"]
```

---

## 2. Standard Formulas, Derivations & Worked Relations

- **BJT DC Current Relations:**
  $$I_E = I_B + I_C, \qquad I_C = \beta I_B, \qquad \alpha = \frac{\beta}{\beta + 1}, \qquad \beta = \frac{\alpha}{1 - \alpha}$$
- **Voltage-Divider Bias (Exact Thevenin Form):**
  $$V_{TH} = V_{CC}\frac{R_2}{R_1 + R_2}, \qquad R_{TH} = R_1 \parallel R_2, \qquad I_B = \frac{V_{TH} - V_{BE}}{R_{TH} + (\beta + 1)R_E}$$
  $$V_{CE} = V_{CC} - I_C R_C - I_E R_E$$
- **Simplified CE Amplifier Voltage Gain (bypassed $R_E$, neglecting $h_{re}, h_{oe}$):**
  $$A_v = -\frac{h_{fe} R_L'}{h_{ie}} = -g_m R_L', \qquad \text{where } R_L' = R_C \parallel R_L, \quad g_m = \frac{I_C}{V_T}$$
- **JFET / D-MOSFET Shockley Equation & E-MOSFET Saturation Current:**
  $$\text{JFET / D-MOSFET:}\quad I_D = I_{DSS}\left(1 - \frac{V_{GS}}{V_P}\right)^2$$
  $$\text{n-E-MOSFET (sat, } V_{DS} \ge V_{GS} - V_t\text{):}\quad I_D = k_n (V_{GS} - V_t)^2, \qquad g_m = 2 k_n (V_{GS} - V_t)$$
  (where $k_n = \frac{1}{2}\mu_n C_{ox}\frac{W}{L}$).

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — BJT Voltage-Divider Bias Q-Point
An $npn$ silicon BJT ($\beta = 100$, $V_{BE} = 0.7\text{ V}$) uses voltage-divider bias with $V_{CC} = 12\text{ V}$, $R_1 = 30\text{ k}\Omega$, $R_2 = 10\text{ k}\Omega$, $R_C = 2\text{ k}\Omega$, and $R_E = 1\text{ k}\Omega$. Find $I_B$, $I_C$, and $V_{CE}$, and identify the operating region.

**Solution:**
1. Base Thevenin equivalent:
   $$V_{TH} = 12 \times \frac{10}{30 + 10} = 3.0\text{ V}, \qquad R_{TH} = \frac{30 \times 10}{30 + 10} = 7.5\text{ k}\Omega$$
2. Base current (exact KVL):
   $$I_B = \frac{3.0 - 0.7}{7.5 + 101 \times 1} = \frac{2.3}{108.5} \approx 0.0212\text{ mA} = 21.2\,\mu\text{A}$$
3. Collector and emitter currents:
   $$I_C = 100 \times 0.0212 = 2.12\text{ mA}, \qquad I_E = 101 \times 0.0212 \approx 2.14\text{ mA}$$
4. Collector-emitter voltage:
   $$V_{CE} = 12 - (2.12)(2) - (2.14)(1) = 12 - 4.24 - 2.14 = 5.62\text{ V}$$
   Since $V_{CE} = 5.62\text{ V} > 0.2\text{ V}$ and $I_C > 0$, the transistor operates in the **active region** near the center of its load line.

### Worked Example 2 — Enhancement NMOS in Saturation
An $n$-channel enhancement MOSFET has $k_n = 0.5\text{ mA/V}^2$ and threshold voltage $V_t = 2\text{ V}$. If biased at $V_{GS} = 4\text{ V}$ and $V_{DS} = 5\text{ V}$, confirm the operating region and calculate $I_D$ and transconductance $g_m$.

**Solution:**
1. Overdrive voltage: $V_{OV} = V_{GS} - V_t = 4 - 2 = 2\text{ V}$.
2. Because $V_{DS} = 5\text{ V} \ge V_{OV} = 2\text{ V}$, the channel is pinched off at the drain, so the MOSFET operates in **saturation**.
3. Drain current and transconductance:
   $$I_D = 0.5 \times (4 - 2)^2 = 2.0\text{ mA}, \qquad g_m = 2 \times 0.5 \times (4 - 2) = 2.0\text{ mS}$$

### Practice Questions
1. Derive the relationship $\beta = \alpha / (1 - \alpha)$ and compute $\beta$ when $\alpha = 0.985$.
2. Explain physically why adding an unbypassed emitter resistor $R_E$ stabilizes the Q-point but lowers AC voltage gain.
3. For a CE amplifier with $h_{fe} = 120$, $h_{ie} = 1.5\text{ k}\Omega$, $R_C = 3\text{ k}\Omega$, and load $R_L = 6\text{ k}\Omega$ (neglecting $h_{re}, h_{oe}$), calculate the voltage gain $A_v$.
4. Compare the input resistance, noise susceptibility, and switching power loss of BJTs versus enhancement MOSFETs.
5. Note the confusing terminology: why is a BJT's **active** region equivalent to a MOSFET's **saturation** region for linear amplification?

---

## 4. Quick Revision Summary

- Only the **CE** stage provides both high voltage gain and high current gain (and $180^\circ$ phase inversion).
- Adding a bypass capacitor $C_E$ across $R_E$ retains DC thermal stability while restoring full AC voltage gain.
- **Common Exam Pitfalls:**
  - Mixing up **BJT saturation** (switch ON, low $V_{CE}$) with **MOSFET saturation** (constant-current amplifier region).
  - Forgetting that `R_L' = R_C || R_L` (not just $R_C$) appears in AC small-signal voltage gain.
  - Using $V_{TH} \approx V_B$ approximation when $R_{TH}$ is not much smaller than $(\beta + 1) R_E$.
  - Forgetting the $1/2$ factor difference between textbook definitions of $k_n$ ($\frac{1}{2}\mu_n C_{ox}\frac{W}{L}$ vs $\mu_n C_{ox}\frac{W}{L}$).

---

## 5. References & Further Reading

- All About Circuits — *Bipolar Junction Transistors & MOSFETs*: https://www.allaboutcircuits.com/textbook/semiconductors/chpt-4/bipolar-junction-transistors-bjt/
- NPTEL — *Analog Circuits (BJT & FET Amplifiers)*: https://nptel.ac.in/courses/108102095
- Engineering LibreTexts — *Semiconductor Devices (BJTs & FETs)*: https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/Semiconductor_Devices_-_Theory_and_Application_(Fiore)
- MIT OpenCourseWare — *Microelectronic Devices and Circuits (6.012)*: https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-spring-2009/
