# Semiconductor Diodes and Rectifiers

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `NET-102` — Introduction to Electronics Engineering
> - **Unit:** Unit 1 — Semiconductor Diodes and Rectifiers
> - **Topic:** PN junction, VI characteristic, half/full-wave & bridge rectifiers, ripple factor, filters, Zener diode regulation, LED/photodiode/varactor overview
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A **PN junction** forms when $p$-type (acceptor-doped, hole-rich) and $n$-type (donor-doped, electron-rich) silicon share a continuous crystal boundary. Carrier diffusion across the junction leaves behind immobile ionized atoms, creating a carrier-free **depletion region** and a built-in barrier potential ($V_0 \approx 0.7\text{ V}$ for Si, $0.3\text{ V}$ for Ge).

- **Forward bias** ($p$ positive relative to $n$): narrows the depletion region and allows exponential current flow once $V > V_\gamma$ (cut-in voltage).
- **Reverse bias** ($p$ negative relative to $n$): widens the depletion region; only a tiny temperature-sensitive reverse saturation current ($I_s$, nA–$\mu$A) flows until **breakdown voltage ($V_{BR}$)** is reached.

**Rectifiers** convert AC mains into pulsating DC. Placing a shunt **capacitor filter** across the load smooths the pulsations by charging on waveform peaks and discharging gradually through $R_L$ between peaks.

| Parameter (Ideal, Unfiltered) | Half-Wave Rectifier | Center-Tap Full-Wave | Bridge Full-Wave |
| :--- | :--- | :--- | :--- |
| **Number of Diodes** | $1$ | $2$ (requires center-tap transformer) | $4$ (no center tap) |
| **Average DC Output $V_{\text{dc}}$** | $V_m / \pi$ | $2 V_m / \pi$ | $2 V_m / \pi$ |
| **RMS Output $V_{\text{rms}}$** | $V_m / 2$ | $V_m / \sqrt{2}$ | $V_m / \sqrt{2}$ |
| **Ripple Factor $\gamma$** | $1.21$ | $0.482$ | $0.482$ |
| **Max Rectification Efficiency $\eta$** | $40.6\%$ | $81.2\%$ | $81.2\%$ |
| **Peak Inverse Voltage (PIV)** | $V_m$ | $2 V_m$ | $V_m$ |
| **Ripple Frequency $f_r$** | $f_{\text{in}}$ | $2 f_{\text{in}}$ | $2 f_{\text{in}}$ |

**Special-Purpose Diodes:**
- **Zener Diode:** Heavily doped to operate reliably in reverse breakdown (Zener/avalanche), maintaining a nearly constant voltage $V_Z$ across wide current swings—used as a shunt **voltage regulator**.
- **LED:** Forward-biased direct-bandgap diode (e.g., GaAsP) emitting photons during electron–hole recombination.
- **Photodiode:** Reverse-biased sensor whose leakage current scales linearly with incident light intensity.
- **Varactor:** Reverse-biased diode used as a voltage-controlled junction capacitor ($C_j \propto V_R^{-n}$) in RF tuning circuits.

```mermaid
flowchart LR
    A["AC Mains (230 V, 50 Hz)"] --> B["Step-Down Transformer"]
    B --> C["Bridge Rectifier (4 Diodes)"]
    C --> D["Capacitor / LC Filter"]
    D --> E["Zener Regulator (Vz)"]
    E --> F["Steady DC Load Voltage"]
```

---

## 2. Standard Formulas, Derivations & Worked Relations

- **Shockley Diode Equation:**
  $$I_D = I_s \left(e^{\frac{V_D}{\eta V_T}} - 1\right), \qquad V_T = \frac{kT}{q} \approx 26\text{ mV at } 300\text{ K}$$
  ($\eta = 1$ for Ge, $\eta = 2$ for Si at low currents).
- **Ripple Factor Derivation (General Unfiltered Output):**
  $$\gamma = \frac{I_{\text{ac,rms}}}{I_{\text{dc}}} = \frac{\sqrt{I_{\text{rms}}^2 - I_{\text{dc}}^2}}{I_{\text{dc}}} = \sqrt{\left(\frac{I_{\text{rms}}}{I_{\text{dc}}}\right)^2 - 1}$$
  For a full-wave rectifier, $I_{\text{rms}}/I_{\text{dc}} = \frac{I_m/\sqrt{2}}{2I_m/\pi} = \frac{\pi}{2\sqrt{2}} \approx 1.111$:
  $$\gamma = \sqrt{1.111^2 - 1} = \sqrt{0.2337} \approx 0.483$$
- **Full-Wave Capacitor Filter Approximation:**
  $$\gamma \approx \frac{1}{4\sqrt{3}\,f R_L C}, \qquad V_{r,\text{pp}} \approx \frac{I_{\text{dc}}}{2 f C}$$
- **Zener Shunt Regulator:**
  $$I_s = \frac{V_{\text{in}} - V_Z}{R_s} = I_Z + I_L, \qquad I_L = \frac{V_Z}{R_L}, \qquad P_Z = V_Z I_Z$$
  Regulation holds while $I_{Z,\min} \le I_Z \le I_{Z,\max}$.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Full-Wave Bridge Rectifier
A bridge rectifier with four ideal diodes feeds a $100\,\Omega$ load from a $20\text{ V}$ (RMS), $50\text{ Hz}$ transformer secondary. Calculate $V_{\text{dc}}$, $I_{\text{dc}}$, $I_{\text{rms}}$, ripple factor, rectification efficiency, and PIV.

**Solution:**
1. Peak secondary voltage: $V_m = 20\sqrt{2} \approx 28.28\text{ V}$.
2. Average DC voltage and current:
   $$V_{\text{dc}} = \frac{2 V_m}{\pi} = \frac{2 \times 28.28}{3.1416} \approx 18.01\text{ V}, \qquad I_{\text{dc}} = \frac{18.01}{100} = 0.180\text{ A}$$
3. RMS load current: $I_{\text{rms}} = \frac{20}{100} = 0.200\text{ A}$.
4. Ripple factor and efficiency:
   $$\gamma = \sqrt{\left(\frac{0.200}{0.1801}\right)^2 - 1} \approx 0.483, \qquad \eta = \frac{I_{\text{dc}}^2 R_L}{I_{\text{rms}}^2 R_L} = \frac{0.1801^2}{0.200^2} \approx 81.1\%$$
5. $\text{PIV} = V_m \approx 28.28\text{ V}$. (For practical Si diodes, two conduct per half-cycle, lowering peak output to $28.28 - 1.4 = 26.88\text{ V}$ and $V_{\text{dc}}$ to $17.11\text{ V}$.)

### Worked Example 2 — Zener Diode Voltage Regulator
A $9\text{ V}$ Zener diode ($I_{Z,\max} = 50\text{ mA}$) regulates a $300\,\Omega$ load from a $15\text{ V}$ DC supply through a $120\,\Omega$ series resistor $R_s$. Find $I_s$, $I_L$, $I_Z$, Zener power dissipation, and the minimum allowable load resistance $R_{L,\min}$ (assuming $I_{Z,\min} \approx 0$).

**Solution:**
1. Series current: $I_s = \frac{V_{\text{in}} - V_Z}{R_s} = \frac{15 - 9}{120} = 50\text{ mA}$.
2. Load current: $I_L = \frac{V_Z}{R_L} = \frac{9}{300} = 30\text{ mA}$.
3. Zener current and power:
   $$I_Z = I_s - I_L = 50 - 30 = 20\text{ mA}, \qquad P_Z = 9 \times 0.02 = 0.18\text{ W}$$
   Since $0 < 20\text{ mA} < 50\text{ mA}$, the diode regulates safely.
4. Minimum load resistance ($I_Z = 0 \implies I_{L,\max} = I_s = 50\text{ mA}$):
   $$R_{L,\min} = \frac{9}{0.05} = 180\,\Omega$$

### Practice Questions
1. Derive $V_{\text{dc}}$, $V_{\text{rms}}$, and maximum efficiency ($40.6\%$) for an ideal half-wave rectifier.
2. Explain why a bridge rectifier requires half the PIV diode rating of a center-tap full-wave rectifier for the same DC output voltage.
3. For a $50\text{ Hz}$ full-wave rectifier with $R_L = 1\text{ k}\Omega$, calculate the capacitance needed to keep the ripple factor below $0.05$.
4. Differentiate between **Zener breakdown** (thin depletion layer, quantum tunneling, $< 5\text{ V}$) and **avalanche breakdown** (impact ionization, $> 6\text{ V}$).
5. In Worked Example 2, what happens to $V_{\text{out}}$ if $R_L$ drops to $100\,\Omega$?

---

## 4. Quick Revision Summary

- A forward-biased silicon diode drops $\approx 0.7\text{ V}$; in a bridge rectifier, **two** diodes are in series each half-cycle, so total drop is $\approx 1.4\text{ V}$.
- Increasing filter capacitance $C$ lowers ripple voltage but raises peak repetitive diode surge current.
- **Common Exam Pitfalls:**
  - Forgetting the $2 \times$ factor on ripple frequency for full-wave rectifiers ($f_r = 100\text{ Hz}$ from a $50\text{ Hz}$ mains).
  - Using $V_s$ (RMS) instead of $V_m = \sqrt{2}\,V_s$ in $V_{\text{dc}} = 2V_m/\pi$.
  - Omitting the reverse-biased check when analyzing a Zener regulator with low $R_L$ (if $V_{\text{th}} < V_Z$, the Zener turns OFF and acts as an open circuit).
  - Connecting a photodiode or varactor in forward bias when asked for standard linear sensor/tuning operation.

---

## 5. References & Further Reading

- All About Circuits — *Diodes and Rectifiers*: https://www.allaboutcircuits.com/textbook/semiconductors/chpt-3/rectifier-circuits/
- NPTEL — *Basic Electronics (IIT Guwahati / Kharagpur)*: https://nptel.ac.in/courses/108102095
- Engineering LibreTexts — *Semiconductor Devices (Diodes)*: https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/Semiconductor_Devices_-_Theory_and_Application_(Fiore)
- MIT OpenCourseWare — *Circuits and Electronics (6.002)*: https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/
