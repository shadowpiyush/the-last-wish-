# Thermodynamics and IC Engines

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `NME-101` — Introduction to Mechanical Engineering
> - **Unit:** Unit 3 — Thermodynamics and IC Engines
> - **Topic:** Systems and properties, zeroth/first/second laws, entropy, Carnot/Otto/Diesel cycle air-standard efficiency, 2-stroke vs 4-stroke SI/CI engines, indicated/brake power and mechanical efficiency
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A **thermodynamic system** is a chosen region of space or mass enclosed by a boundary; everything outside is the **surroundings**. **Closed systems** exchange energy (heat/work) without crossing mass; **open systems (control volumes)** allow both mass and energy across the boundary; **isolated systems** allow neither. Properties are either **intensive** (independent of mass, e.g., $T, P, \rho$) or **extensive** (proportional to mass, e.g., $V, U, H, S$).

The three foundational laws govern energy quality and quantity:
- **Zeroth Law:** Thermal equilibrium is transitive—basis of temperature measurement.
- **First Law:** Conservation of energy; net heat added minus work done changes internal energy (for closed systems).
- **Second Law:** Heat cannot spontaneously flow from cold to hot (Clausius), nor can a cyclic engine convert 100% of heat into work (Kelvin–Planck). **Entropy ($S$)** quantifies irreversibility and increases in any real isolated process.

```mermaid
flowchart LR
    A["Intake (Fresh Charge / Air)"] --> B["Compression (P, T rise)"]
    B --> C["Combustion & Power (Work out)"]
    C --> D["Exhaust (Burnt Gases out)"]
    D --> A
```

Air-standard power cycles idealize real **Internal Combustion (IC) engines** using air as a constant-specific-heat working fluid. **Carnot** sets the theoretical efficiency ceiling between $T_H$ and $T_L$. **Otto** models Spark-Ignition (SI, petrol) engines via constant-volume heat addition; **Diesel** models Compression-Ignition (CI) engines via constant-pressure heat addition.

| Feature | 4-Stroke Engine | 2-Stroke Engine |
| :--- | :--- | :--- |
| **Power strokes / rev** | 1 every 2 revolutions ($n = N/2$) | 1 every revolution ($n = N$) |
| **Gas exchange** | Poppet valves + camshaft | Inlet/exhaust/transfer ports |
| **Power-to-weight ratio** | Lower (heavier flywheel) | Higher (compact, lighter) |
| **Fuel efficiency & emissions** | Higher efficiency, cleaner exhaust | Lower (scavenging loss, oil mix) |

## 2. Standard Formulas & Governing Relations

- **First law (closed system) and steady-flow energy equation (per unit mass):**
  $$\delta Q - \delta W = dU \quad (Q - W = \Delta U), \qquad h_1 + \frac{V_1^2}{2} + gz_1 + q = h_2 + \frac{V_2^2}{2} + gz_2 + w$$
- **Entropy change (reversible process) and Clausius inequality:**
  $$dS = \left(\frac{\delta Q}{T}\right)_{\text{rev}}, \qquad \oint \frac{\delta Q}{T} \le 0$$
- **Air-standard thermal efficiencies ($r = V_1/V_2$, $r_c = V_3/V_2$, $\gamma = C_p/C_v$):**
  $$\eta_{\text{Carnot}} = 1 - \frac{T_L}{T_H}, \qquad \eta_{\text{Otto}} = 1 - \frac{1}{r^{\gamma - 1}}$$
  $$\eta_{\text{Diesel}} = 1 - \frac{1}{r^{\gamma - 1}}\left[\frac{r_c^{\gamma} - 1}{\gamma(r_c - 1)}\right]$$
- **IC engine performance parameters (kW):**
  $$\text{IP} = \frac{p_{m} L A n k}{60 \times 1000}, \qquad \text{BP} = \frac{2\pi N T}{60 \times 1000}, \qquad \text{FP} = \text{IP} - \text{BP}, \qquad \eta_{\text{mech}} = \frac{\text{BP}}{\text{IP}}$$
  where $p_m$ is mean effective pressure ($\text{Pa}$), $L$ stroke ($\text{m}$), $A$ piston area ($\text{m}^2$), $k$ cylinder count, $N$ speed ($\text{rpm}$), and $T$ brake torque ($\text{N}\cdot\text{m}$).

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Otto Cycle Efficiency
An air-standard Otto cycle operates with a compression ratio of $r = 9$ and $\gamma = 1.4$. Find its thermal efficiency and compare it with a Carnot engine running between $T_L = 300\text{ K}$ and $T_H = 1800\text{ K}$.

**Solution:**
$$\eta_{\text{Otto}} = 1 - \frac{1}{9^{1.4 - 1}} = 1 - \frac{1}{9^{0.4}} = 1 - \frac{1}{2.408} = 0.5847 \;(58.47\%)$$
$$\eta_{\text{Carnot}} = 1 - \frac{300}{1800} = 0.8333 \;(83.33\%)$$
Real petrol engines yield lower efficiency ($25\text{–}35\%$) due to heat loss, friction, and incomplete combustion.

### Worked Example 2 — IC Engine Power and Mechanical Efficiency
A 4-cylinder, 4-stroke engine runs at $3000\text{ rpm}$ with bore $80\text{ mm}$, stroke $90\text{ mm}$, indicated mean effective pressure $p_m = 8\text{ bar}$, and measured brake torque $T = 110\text{ N}\cdot\text{m}$. Calculate IP, BP, FP, and $\eta_{\text{mech}}$.

**Solution:**
Piston area: $A = \frac{\pi}{4}(0.08)^2 = 5.027 \times 10^{-3}\text{ m}^2$. For 4-stroke, $n = N/2 = 1500$.
$$\text{IP} = \frac{(8 \times 10^5)(0.09)(5.027 \times 10^{-3})(1500)(4)}{60000} = 36.19\text{ kW}$$
$$\text{BP} = \frac{2\pi(3000)(110)}{60000} = 34.56\text{ kW}$$
$$\text{FP} = 36.19 - 34.56 = 1.63\text{ kW}, \qquad \eta_{\text{mech}} = \frac{34.56}{36.19} = 95.5\%$$

### Practice Questions
1. Differentiate between intensive and extensive properties, giving three examples of each.
2. Compute the air-standard efficiency of a Diesel cycle with $r = 16$, cutoff ratio $r_c = 2.0$, and $\gamma = 1.4$.
3. Why does a CI (Diesel) engine require a much higher compression ratio than an SI (petrol) engine?
4. State why heat and work are path functions while internal energy and entropy are point functions.
5. A single-cylinder, 2-stroke engine fires at $1800\text{ rpm}$ producing $\text{BP} = 9.5\text{ kW}$ at $\eta_{\text{mech}} = 82\%$. Find its IP and friction power.

## 4. Quick Revision Summary

- For the same compression ratio $r$, $\eta_{\text{Otto}} > \eta_{\text{Diesel}}$; in practice, Diesel engines run at much higher $r$ ($14\text{–}22$ vs. $8\text{–}11$) so real Diesel efficiency exceeds petrol.
- **Carnot temperatures must always be in Kelvin ($\text{K}$)**, never Celsius.
- Indicated power measures work on the piston top; brake power measures usable shaft output after mechanical losses.
- **Common Exam Pitfalls:**
  - Using $n = N$ instead of $n = N/2$ for 4-stroke engines.
  - Forgetting to convert pressure from $\text{bar}$ to $\text{Pa}$ ($\times 10^5$) or bore/stroke from $\text{mm}$ to $\text{m}$.
  - Confusing heat transfer sign conventions ($+Q$ added to system, $+W$ done by system).

## 5. References & Further Reading

- OpenStax — *University Physics Volume 2 (Thermodynamics & Entropy)*: https://openstax.org
- MIT OpenCourseWare — *Unified Engineering / Thermodynamics*: https://ocw.mit.edu
- Engineering LibreTexts — *Thermodynamics & Power Cycles*: https://eng.libretexts.org
- NPTEL — *Basic Thermodynamics & IC Engines*: https://nptel.ac.in
- National Digital Library of India — *Thermal Engineering Collection*: https://ndl.iitkgp.ac.in
