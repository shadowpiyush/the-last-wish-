# Second Law, Entropy and Availability

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `NCT-204` — Chemical Engineering Thermodynamics
> - **Unit:** Unit 2 — Second Law and Entropy
> - **Topic:** Carnot cycle, Clausius inequality, entropy generation, lost work, exergy (availability), isentropic turbine/compressor efficiencies
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

The First Law permits energy to convert freely in any direction; the **Second Law** sets the *arrow* and *upper limit* on conversion quality. Heat cannot convert completely into work in a cycle (Kelvin-Planck statement), nor flow spontaneously from cold to hot without external work (Clausius statement). The reversible **Carnot cycle** establishes the ceiling thermal efficiency between reservoirs $T_H$ and $T_C$.

**Entropy ($S$)** is the state function that quantifies irreversibility. Every real process—heat transfer across a finite $\Delta T$, fluid friction, unrestrained expansion, or mixing—generates positive entropy ($S_{\text{gen}} > 0$). Multiplying $S_{\text{gen}}$ by the surroundings (dead-state) temperature $T_0$ gives **lost work** (exergy destruction), linking thermodynamics directly to process economics and equipment sizing.

```mermaid
flowchart LR
    A["Irreversibility (Delta T, friction, mixing)"] --> B["S_gen = Delta S_sys + Delta S_surr > 0"]
    B --> C["Lost Work: W_lost = T_0 * S_gen"]
    C --> D["Reduced Turbine Output / Extra Compressor Work"]
```

| Equipment | Ideal Reversible Reference | Isentropic Efficiency Definition |
| :--- | :--- | :--- |
| **Heat Engine (Carnot)** | All steps reversible | $\eta_{\text{Carnot}} = 1 - T_C/T_H$ |
| **Refrigerator / Heat Pump** | Reversed Carnot | $\text{COP}_R = \dfrac{T_C}{T_H - T_C}$ |
| **Turbine / Expander** | $S_2 = S_1$ ($\Delta S = 0$) | $\eta_T = \dfrac{W_{\text{actual}}}{W_s} = \dfrac{H_1 - H_2}{H_1 - H_{2s}}$ |
| **Compressor / Pump** | $S_2 = S_1$ ($\Delta S = 0$) | $\eta_C = \dfrac{W_s}{W_{\text{actual}}} = \dfrac{H_{2s} - H_1}{H_2 - H_1}$ |

---

## 2. Standard Formulas & Governing Equations

- **Clausius Inequality & Entropy Balance (steady-flow):**
  $$\oint \frac{\delta Q}{T} \le 0, \qquad \dot{S}_{\text{gen}} = \dot{m}(S_2 - S_1) - \sum_k \frac{\dot{Q}_k}{T_k} \ge 0$$
- **Ideal-Gas Entropy Change:**
  $$\Delta S = C_p \ln\!\left(\frac{T_2}{T_1}\right) - R \ln\!\left(\frac{P_2}{P_1}\right) = C_v \ln\!\left(\frac{T_2}{T_1}\right) + R \ln\!\left(\frac{V_2}{V_1}\right)$$
- **Lost Work & Flow Availability (Exergy):**
  $$\dot{W}_{\text{lost}} = T_0 \dot{S}_{\text{gen}}, \qquad \psi = (H - H_0) - T_0(S - S_0)$$
- **Fundamental Property Relations (closed reversible system):**
  $$dU = T\,dS - P\,dV, \qquad dH = T\,dS + V\,dP$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Entropy Generation & Lost Work in Heat Transfer
Heat $Q = 1000\text{ kJ}$ transfers directly from a furnace reservoir at $T_H = 800\text{ K}$ to a boiler reservoir at $T_C = 400\text{ K}$. Calculate the entropy generated and lost work relative to ambient $T_0 = 300\text{ K}$.

**Solution:**
- Reservoir entropy changes:
  $$\Delta S_H = -\frac{1000}{800} = -1.25\text{ kJ/K}, \qquad \Delta S_C = +\frac{1000}{400} = +2.50\text{ kJ/K}$$
- Total entropy generated:
  $$S_{\text{gen}} = -1.25 + 2.50 = +1.25\text{ kJ/K} > 0$$
- Lost work (exergy destroyed):
  $$W_{\text{lost}} = T_0 S_{\text{gen}} = 300 \times 1.25 = 375\text{ kJ}$$
*(Meaning $375\text{ kJ}$ of potential work vanished solely because heat crossed a $400\text{ K}$ gap without driving an engine.)*

### Worked Example 2 — Actual Work of an Adiabatic Air Compressor
Air ($k = 1.4$, $C_p = 1.005\text{ kJ/(kg}\cdot\text{K)}$) enters a steady-flow compressor at $T_1 = 300\text{ K}$, $P_1 = 1\text{ bar}$ and discharges at $P_2 = 5\text{ bar}$. If the isentropic efficiency is $\eta_C = 0.80$, compute the discharge temperature $T_2$ and actual specific work input.

**Solution:**
- Isentropic discharge temperature:
  $$T_{2s} = T_1 \left(\frac{P_2}{P_1}\right)^{(k-1)/k} = 300 \times 5^{0.2857} = 300 \times 1.5838 = 475.1\text{ K}$$
- Apply compressor efficiency:
  $$\eta_C = \frac{T_{2s} - T_1}{T_2 - T_1} \implies T_2 = 300 + \frac{475.1 - 300}{0.80} = 518.9\text{ K}$$
- Actual work input:
  $$w_c = C_p(T_2 - T_1) = 1.005 \times (518.9 - 300) = 220.0\text{ kJ/kg}$$

### Practice Questions
1. A Carnot heat engine operates between $900\text{ K}$ and $300\text{ K}$ and produces $120\text{ kW}$ of power. Find the heat absorbed from the hot source and rejected to the cold sink.
2. Explain physically why entropy generation is negative for *zero* real processes, yet $\Delta S$ of a *system* (like cooling coffee) can easily be negative.
3. Prove that the isothermal work of compressing an ideal gas is strictly less than the isentropic work between the same pressure limits (explaining why multistage compressors use intercoolers).
4. Compute $\Delta S_{\text{mix}}$ when $1\text{ mol O}_2$ and $3\text{ mol N}_2$ (both ideal gases at $300\text{ K}, 1\text{ bar}$) mix adiabatically at constant $T$ and $P$.

---

## 4. Quick Revision Summary

- **Temperature units:** Every $T$ inside Carnot ratios, $\text{COP}$, $\Delta S = Q/T$, and $W_{\text{lost}} = T_0 S_{\text{gen}}$ **must be absolute (K)**.
- **Efficiency inversion:** Turbines put actual work in the *numerator* ($< W_s$); compressors put actual work in the *denominator* ($> W_s$).
- **Exam pitfalls:**
  - Setting $\Delta S_{\text{sys}} = 0$ for an *irreversible* adiabatic process (adiabatic gives $Q = 0$, not $S_{\text{gen}} = 0$).
  - Using $T_H$ or $T_C$ instead of dead-state temperature $T_0$ in $W_{\text{lost}} = T_0 S_{\text{gen}}$.
  - Forgetting that entropy is a state function, so $\Delta S$ between two states uses any convenient reversible path.

---

## 5. References & Further Reading

- [MIT OpenCourseWare — Entropy & Second Law Analysis](https://ocw.mit.edu)
- [Engineering LibreTexts — Exergy & Lost Work](https://eng.libretexts.org)
- [NPTEL — Second Law of Thermodynamics](https://nptel.ac.in)
- [National Digital Library of India (NDLI) — Thermodynamics](https://ndl.iitkgp.ac.in)
