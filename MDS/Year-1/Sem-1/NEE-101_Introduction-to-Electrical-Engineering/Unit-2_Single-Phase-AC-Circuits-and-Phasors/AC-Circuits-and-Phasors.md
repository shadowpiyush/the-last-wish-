# Single-Phase AC Circuits and Phasors

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `NEE-101` — Introduction to Electrical Engineering
> - **Unit:** Unit 2 — Single-Phase AC Circuits and Phasors
> - **Topic:** Sinusoidal waveforms, RMS/average/form/peak factor, phasor algebra, series/parallel RLC, impedance, active/reactive/apparent power, power factor, resonance & Q-factor
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Alternating current (AC) systems transmit sinusoidal voltages and currents because sinusoids preserve their shape under differentiation and integration—meaning every steady-state voltage and current in a linear RLC network shares the same angular frequency $\omega = 2\pi f$. Representing a time-domain sinusoid $v(t) = V_m \sin(\omega t + \theta)$ as a rotating complex vector (**phasor**) $\mathbf{V} = V_{\text{rms}} \angle \theta$ turns differential equations into ordinary complex algebra.

In the steady state, pure resistors keep voltage and current in phase; pure inductors cause current to **lag** voltage by $90^\circ$ ($X_L = \omega L$); pure capacitors cause current to **lead** voltage by $90^\circ$ ($X_C = \frac{1}{\omega C}$).

| Quantity | Pure R | Pure L | Pure C | Series RLC |
| :--- | :--- | :--- | :--- | :--- |
| **Impedance $\mathbf{Z}$** | $R \angle 0^\circ$ | $j\omega L$ | $-j/(\omega C)$ | $R + j(X_L - X_C)$ |
| **Phase Angle $\phi$ ($V$ rel. to $I$)** | $0^\circ$ | $+90^\circ$ (lagging $I$) | $-90^\circ$ (leading $I$) | $\tan^{-1}\!\left(\frac{X_L - X_C}{R}\right)$ |
| **Average Active Power $P$** | $I^2 R$ | $0\text{ W}$ | $0\text{ W}$ | $VI\cos\phi = I^2 R$ |
| **Energy Behavior** | Dissipates heat | Stores magnetic energy | Stores electric energy | Exchanges $Q$ with source |

**Power Triangle & Power Factor:** Real (**active**) power $P$ (W) performs useful work, **reactive** power $Q$ (VAR) oscillates between source and reactive fields, and **apparent** power $S$ (VA) dictates equipment rating (kVA). The **power factor** $\cos\phi = P/S$ measures utilization efficiency; low lagging power factors raise line currents and $I^2 R$ feeder losses, so utilities incentivize correction with shunt capacitor banks.

**Resonance:** When inductive and capacitive reactances cancel ($X_L = X_C$), a **series RLC** circuit reaches minimum impedance ($Z = R$), maximum current, and unity power factor. A **parallel RLC** circuit reaches maximum impedance and minimum line current at resonance. The **quality factor ($Q$)** quantifies selectivity and internal voltage/current magnification.

```mermaid
flowchart LR
    A["Time-Domain Sinusoid v(t)"] --> B["Phasor Form V = Vrms ∠θ"]
    B --> C["Complex Impedance Z = R + j(XL - XC)"]
    C --> D["Current Phasor I = V / Z"]
    D --> E["Power Triangle: S² = P² + Q²"]
    C -->|"XL = XC"| F["Resonance (Unity PF, f0)"]
```

---

## 2. Standard Formulas, Derivations & Worked Relations

- **Waveform Metrics** (general periodic wave; pure sine values shown on right):
  $$V_{\text{rms}} = \sqrt{\frac{1}{T}\int_0^T v^2(t)\,dt} = \frac{V_m}{\sqrt{2}}, \qquad V_{\text{avg (half-cycle)}} = \frac{2 V_m}{\pi}$$
  $$\text{Form Factor } K_f = \frac{V_{\text{rms}}}{V_{\text{avg}}} = \frac{\pi}{2\sqrt{2}} \approx 1.11, \qquad \text{Peak Factor } K_p = \frac{V_m}{V_{\text{rms}}} = \sqrt{2} \approx 1.414$$
- **Series RLC Impedance & Admittance (for parallel branches):**
  $$\mathbf{Z} = R + j(X_L - X_C), \qquad |Z| = \sqrt{R^2 + (X_L - X_C)^2}, \qquad \mathbf{Y} = \frac{1}{\mathbf{Z}} = G + jB$$
- **AC Power Relations:**
  $$S = VI = \sqrt{P^2 + Q^2}, \qquad P = VI\cos\phi, \qquad Q = VI\sin\phi, \qquad \text{PF} = \cos\phi = \frac{P}{S}$$
- **Series Resonance & Q-Factor:**
  Setting $\omega_0 L = \frac{1}{\omega_0 C}$ gives:
  $$\omega_0 = \frac{1}{\sqrt{LC}}, \qquad f_0 = \frac{1}{2\pi\sqrt{LC}}$$
  $$Q = \frac{\omega_0 L}{R} = \frac{1}{\omega_0 C R} = \frac{1}{R}\sqrt{\frac{L}{C}}, \qquad \text{BW} = f_2 - f_1 = \frac{f_0}{Q} = \frac{R}{2\pi L}$$
  At resonance, reactive voltages magnify: $V_L = V_C = Q V_{\text{supply}}$.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Series RLC Current and Power Triangle
A series RLC circuit has $R = 30\,\Omega$, $X_L = 80\,\Omega$, and $X_C = 40\,\Omega$ at $50\text{ Hz}$, supplied by $200\text{ V}$ (RMS). Find the impedance, current, power factor, and $P$, $Q$, $S$.

**Solution:**
1. Net reactance: $X = X_L - X_C = 80 - 40 = 40\,\Omega$ (inductive).
2. Impedance magnitude and phase:
   $$|Z| = \sqrt{30^2 + 40^2} = 50\,\Omega, \qquad \phi = \tan^{-1}\!\left(\frac{40}{30}\right) = 53.13^\circ \text{ (lagging current)}$$
3. Current: $I = \frac{200}{50} = 4\text{ A}$.
4. Power factor: $\cos\phi = \frac{R}{|Z|} = \frac{30}{50} = 0.6\text{ lagging}$, with $\sin\phi = 0.8$.
5. Power triangle:
   $$S = 200 \times 4 = 800\text{ VA}, \quad P = 800 \times 0.6 = 480\text{ W}, \quad Q = 800 \times 0.8 = 640\text{ VAR (lagging)}$$

### Worked Example 2 — Series Resonance and Quality Factor
A series RLC branch contains $R = 10\,\Omega$, $L = 100\text{ mH}$, and $C = 10\,\mu\text{F}$ connected to a variable-frequency $50\text{ V}$ source. Calculate $\omega_0$, $f_0$, $Q$, bandwidth, and the capacitor voltage at resonance.

**Solution:**
1. Resonant angular frequency:
   $$\omega_0 = \frac{1}{\sqrt{0.1 \times 10^{-5}}} = \frac{1}{\sqrt{10^{-6}}} = 1000\text{ rad/s}, \qquad f_0 = \frac{1000}{2\pi} \approx 159.15\text{ Hz}$$
2. Quality factor:
   $$Q = \frac{\omega_0 L}{R} = \frac{1000 \times 0.1}{10} = 10$$
3. Bandwidth: $\text{BW} = \frac{f_0}{Q} \approx 15.92\text{ Hz}$.
4. Current at resonance: $I_0 = \frac{V}{R} = \frac{50}{10} = 5\text{ A}$. Capacitor voltage: $V_C = Q V = 10 \times 50 = 500\text{ V}$ (note that $V_C$ cancels $V_L$ in phasor sum!).

### Practice Questions
1. Derive the form factor and peak factor of a symmetrical square wave and a full-wave rectified sine wave.
2. Two parallel branches, $\mathbf{Z}_1 = 10 + j10\,\Omega$ and $\mathbf{Z}_2 = 20 - j10\,\Omega$, are connected across $200\angle 0^\circ\text{ V}$. Find the total current and overall power factor using admittances.
3. A single-phase inductive load draws $10\text{ kW}$ at $0.7$ lagging PF from a $230\text{ V}$, $50\text{ Hz}$ line. Find the capacitance required in parallel to raise the PF to $0.95$ lagging.
4. Distinguish between series resonance ("acceptor" circuit) and parallel resonance ("rejector" circuit) in terms of impedance, current, and selectivity.
5. Why do utilities rate transformers and alternators in kVA rather than kW?

---

## 4. Quick Revision Summary

- Always convert peak values to RMS ($V_{\text{rms}} = V_m/\sqrt{2}$) before substituting into $P = VI\cos\phi$ or reading standard AC meters.
- In phasor notation, **CIVIL** helps verify phase: in **C**, $I$ leads $V$; in **L**, $V$ leads $I$.
- **Common Exam Pitfalls:**
  - Computing average value of a full-period sine wave as $2V_m/\pi$ instead of zero; $2V_m/\pi$ is strictly the *half-cycle* (or full-wave rectified) average.
  - Using scalar addition $Z = R + X_L + X_C$ instead of vector addition $\sqrt{R^2 + (X_L - X_C)^2}$.
  - Forgetting to state whether a power factor is *lagging* or *leading*.
  - Assuming high $Q$ is always safe: at series resonance, $V_L = V_C = Q V$ can puncture capacitor insulation.

---

## 5. References & Further Reading

- All About Circuits — *Alternating Current (AC) Theory*: https://www.allaboutcircuits.com/textbook/alternating-current/
- Engineering LibreTexts — *AC Electrical Circuit Analysis*: https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/AC_Electrical_Circuit_Analysis%3A_A_Practical_Approach_(Fiore)
- NPTEL — *Basic Electrical Engineering*: https://nptel.ac.in/courses/108108076
- OpenStax — *University Physics Vol. 2 (AC Circuits)*: https://openstax.org/books/university-physics-volume-2/pages/15-introduction
