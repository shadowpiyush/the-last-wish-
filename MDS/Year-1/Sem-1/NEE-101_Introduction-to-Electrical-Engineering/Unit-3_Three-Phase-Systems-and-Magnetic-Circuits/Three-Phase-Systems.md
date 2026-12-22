# Three-Phase Systems and Magnetic Circuits

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `NEE-101` — Introduction to Electrical Engineering
> - **Unit:** Unit 3 — Three-Phase Systems and Magnetic Circuits
> - **Topic:** Balanced star & delta line/phase relations, three-phase power, two-wattmeter method, MMF/flux/reluctance, B–H curve, hysteresis & eddy-current losses
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A balanced **three-phase system** comprises three equal-amplitude sinusoidal voltages displaced $120^\circ$ in phase ($R, Y, B$). Compared with single-phase distribution, three-phase transmission delivers constant instantaneous power (eliminating torque ripple in motors), needs less conductor copper for the same power rating, and naturally produces a rotating magnetic field.

| Connection | Voltage Relation | Current Relation | Active Power $P$ | Typical Use |
| :--- | :--- | :--- | :--- | :--- |
| **Star ($Y$)** | $V_L = \sqrt{3}\,V_{\text{ph}}$ ($V_L$ leads $V_{\text{ph}}$ by $30^\circ$) | $I_L = I_{\text{ph}}$ | $\sqrt{3}\,V_L I_L \cos\phi$ | Distribution transformers (provides neutral wire) |
| **Delta ($\Delta$)** | $V_L = V_{\text{ph}}$ | $I_L = \sqrt{3}\,I_{\text{ph}}$ ($I_L$ lags $I_{\text{ph}}$ by $30^\circ$) | $\sqrt{3}\,V_L I_L \cos\phi$ | Industrial induction motors, feeder primaries |

**Two-Wattmeter Method:** For any three-wire three-phase load (balanced *or* unbalanced), two wattmeters measure total active power $P = W_1 + W_2$. When the load is balanced, their difference directly reveals the load power-factor angle $\phi$ without needing a power-factor meter. Notice that if $\phi = 60^\circ$ ($\text{PF} = 0.5$), one wattmeter reads zero; if $\phi > 60^\circ$ ($\text{PF} < 0.5$), one wattmeter reads negative (reverse its pressure coil to read accurately).

**Magnetic Circuits:** Magnetic flux $\Phi$ plays the role of electric current, **magnetomotive force ($\text{MMF} = NI$)** plays the role of EMF, and **reluctance ($\mathcal{R}$)** plays the role of resistance. Unlike resistors, ferromagnetic cores are *nonlinear*: their $B\text{–}H$ curve flattens at **magnetic saturation** and traces a closed **hysteresis loop** under AC excitation. Two core losses arise in AC magnetics:
- **Hysteresis loss ($P_h$):** Energy expended continuously reversing magnetic domains; reduced using soft silicon steel with a narrow $B\text{–}H$ loop.
- **Eddy-current loss ($P_e$):** $I^2 R$ heating from circulating currents induced inside conducting steel; reduced by stacking thin, insulated **laminations**.

```mermaid
flowchart LR
    A["MMF = N × I (A-turns)"] --> B["Series Reluctance: R_core + R_gap"]
    B --> C["Flux Φ = MMF / R_total"]
    C --> D["Flux Density B = Φ / A"]
    D --> E["AC Excitation → B–H Loop"]
    E --> F["Core Loss = Ph (hysteresis) + Pe (eddy)"]
```

---

## 2. Standard Formulas, Derivations & Worked Relations

- **Three-Phase Power (Balanced Load):**
  $$P = 3 V_{\text{ph}} I_{\text{ph}} \cos\phi = \sqrt{3}\,V_L I_L \cos\phi, \qquad Q = \sqrt{3}\,V_L I_L \sin\phi, \qquad S = \sqrt{3}\,V_L I_L$$
- **Two-Wattmeter Method** (balanced load, phase angle $\phi$):
  $$W_1 = V_L I_L \cos(30^\circ - \phi), \qquad W_2 = V_L I_L \cos(30^\circ + \phi)$$
  Adding and subtracting yields:
  $$P = W_1 + W_2, \qquad \tan\phi = \sqrt{3}\,\frac{W_1 - W_2}{W_1 + W_2}, \qquad \cos\phi = \frac{1}{\sqrt{1 + \tan^2\phi}}$$
- **Magnetic Circuit Analogy (Hopkinson's Law):**
  $$\mathcal{F} = NI = \Phi \mathcal{R}, \qquad \mathcal{R} = \frac{l}{\mu_0 \mu_r A}, \qquad B = \frac{\Phi}{A} = \mu_0 \mu_r H, \qquad H = \frac{NI}{l}$$
  With $\mu_0 = 4\pi \times 10^{-7}\text{ H/m}$. For an iron core with a series air gap: $\mathcal{R}_T = \mathcal{R}_{\text{iron}} + \mathcal{R}_{\text{gap}}$.
- **Steinmetz Core-Loss Relations:**
  $$P_h = \eta B_m^{x} f V \quad (x \approx 1.6), \qquad P_e = k_e B_m^2 f^2 t^2 V$$
  where $t$ is lamination thickness and $V$ is core volume.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Balanced Delta Load and Two-Wattmeter Readings
Three identical coils, each of impedance $\mathbf{Z}_{\text{ph}} = 16 + j12\,\Omega$, are connected in delta across a $400\text{ V}$, $50\text{ Hz}$ three-phase supply. Find phase current, line current, total power, and the readings of two wattmeters.

**Solution:**
1. Phase impedance: $|Z_{\text{ph}}| = \sqrt{16^2 + 12^2} = 20\,\Omega$; $\cos\phi = 16/20 = 0.8$ lagging; $\tan\phi = 12/16 = 0.75$.
2. In delta: $V_{\text{ph}} = V_L = 400\text{ V}$.
   $$I_{\text{ph}} = \frac{400}{20} = 20\text{ A}, \qquad I_L = \sqrt{3}\,I_{\text{ph}} = 20\sqrt{3} \approx 34.64\text{ A}$$
3. Total active power:
   $$P = \sqrt{3} \times 400 \times 20\sqrt{3} \times 0.8 = 19\,200\text{ W} = 19.2\text{ kW}$$
4. Wattmeter readings:
   $$W_1 + W_2 = 19\,200\text{ W}, \qquad W_1 - W_2 = \frac{P \tan\phi}{\sqrt{3}} = \frac{19\,200 \times 0.75}{\sqrt{3}} \approx 8313.84\text{ W}$$
   Solving gives $W_1 \approx 13.76\text{ kW}$ and $W_2 \approx 5.44\text{ kW}$.

### Worked Example 2 — Series Magnetic Circuit with Air Gap
An iron ring has mean magnetic path length $l_i = 0.5\text{ m}$, cross-sectional area $A = 4 \times 10^{-4}\text{ m}^2$, and relative permeability $\mu_r = 1000$, interrupted by a $1\text{ mm}$ air gap. Neglecting fringing, find the flux and flux density produced by a $500$-turn coil carrying $2\text{ A}$.

**Solution:**
1. $\text{MMF} = NI = 500 \times 2 = 1000\text{ A-turns}$.
2. Core reluctance:
   $$\mathcal{R}_i = \frac{0.5}{(4\pi \times 10^{-7})(1000)(4 \times 10^{-4})} \approx 9.947 \times 10^5\text{ AT/Wb}$$
3. Air-gap reluctance ($\mu_r = 1$):
   $$\mathcal{R}_g = \frac{10^{-3}}{(4\pi \times 10^{-7})(1)(4 \times 10^{-4})} \approx 1.989 \times 10^6\text{ AT/Wb}$$
   Notice the tiny $1\text{ mm}$ gap has twice the reluctance of $50\text{ cm}$ of iron!
4. Total reluctance: $\mathcal{R}_T = 2.984 \times 10^6\text{ AT/Wb}$.
   $$\Phi = \frac{1000}{2.984 \times 10^6} \approx 0.335\text{ mWb}, \qquad B = \frac{\Phi}{A} = \frac{3.35 \times 10^{-4}}{4 \times 10^{-4}} \approx 0.838\text{ T}$$

### Practice Questions
1. Show that connecting three identical resistors in delta draws **three times** the power drawn when the same resistors are connected in star across the same line voltage.
2. In a two-wattmeter test, $W_1 = 8\text{ kW}$ and $W_2 = -2\text{ kW}$. Find total active power and the load power factor.
3. Explain physically why an air gap dominates the reluctance of a gapped inductor core and why designers intentionally insert small air gaps in DC-biased inductors.
4. Distinguish between the frequency dependence of hysteresis loss ($P_h \propto f$) and eddy-current loss ($P_e \propto f^2$) and state the manufacturing remedy for each.
5. Draw the phasor diagram verifying $V_{RY} = V_R - V_Y = \sqrt{3}\,V_{\text{ph}} \angle 30^\circ$ in a positive-sequence ($R\text{–}Y\text{–}B$) star system.

---

## 4. Quick Revision Summary

- Power formula $\sqrt{3}\,V_L I_L \cos\phi$ holds for **both** star and delta balanced loads.
- Key two-wattmeter checkpoints: $\text{PF} = 1 \Rightarrow W_1 = W_2$; $\text{PF} = 0.5 \Rightarrow$ one reading is $0$; $\text{PF} = 0 \Rightarrow W_1 = -W_2$.
- **Common Exam Pitfalls:**
  - Using $\cos\phi$ with *line* phase angle instead of *phase* impedance angle $\phi = \tan^{-1}(X_{\text{ph}}/R_{\text{ph}})$.
  - Forgetting to multiply air-gap length in mm by $10^{-3}$ (and area in $\text{cm}^2$ by $10^{-4}$) when computing reluctance.
  - Omitting the sign reversal on $W_2$ when $\text{PF} < 0.5$.
  - Confusing magnetic flux $\Phi$ (Wb) with flux density $B$ (T = Wb/m²).

---

## 5. References & Further Reading

- All About Circuits — *Polyphase AC Circuits & Magnetism*: https://www.allaboutcircuits.com/textbook/alternating-current/chpt-10/three-phase-y-delta-configurations/
- OpenStax — *University Physics Vol. 2 (Magnetism & Ferromagnetism)*: https://openstax.org/books/university-physics-volume-2/pages/12-introduction
- NPTEL — *Electrical Machines I (Three-Phase & Magnetic Circuits)*: https://nptel.ac.in/courses/108105131
- Physics LibreTexts — *Magnetic Fields and Materials*: https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_(OpenStax)
