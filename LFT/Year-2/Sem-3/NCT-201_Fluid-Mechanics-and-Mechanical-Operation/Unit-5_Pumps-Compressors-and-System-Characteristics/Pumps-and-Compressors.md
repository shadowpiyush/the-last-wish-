# Pumps, Compressors and System Characteristics

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NCT-201` — Fluid Mechanics and Mechanical Operation
> - **Unit:** Unit 5 — Pumps Compressors and System Characteristics
> - **Topic:** Centrifugal vs. positive displacement pumps, head, NPSH and cavitation, affinity laws, system curve, compressors
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Fluid-moving machinery supplies mechanical shaft work to overcome static lift, pressure differences, and frictional resistance. Selecting the correct machine depends on required head, volumetric throughput, fluid viscosity, and pressure stability.

**Centrifugal vs. Positive Displacement (PD):** Centrifugal (rotodynamic) pumps accelerate fluid radially with a spinning impeller and convert kinetic energy to pressure inside a volute or diffuser. They handle high flow rates of low-viscosity fluids smoothly, require priming, and exhibit a drooping $H$-$Q$ curve. PD pumps (reciprocating piston, gear, lobe, screw) trap and displace fixed fluid volumes per cycle; they generate very high pressures, excel with viscous liquids, deliver nearly constant $Q$ independent of discharge head, and require pressure-relief valves to avoid dead-heading rupture.

**NPSH and Cavitation:** If local static pressure at the impeller eye dips below the liquid's vapor pressure $P_v$, vapor bubbles nucleate and violently collapse downstream in higher-pressure zones—causing pitting erosion, noise, vibration, and head drop (*cavitation*). Safe operation mandates $\text{NPSH}_A > \text{NPSH}_R$ (typically with a $0.5\text{--}1.5\text{ m}$ margin).

**Operating Point & Compressors:** The actual duty point sits where the pump's characteristic curve $H_p(Q)$ intersects the piping **system curve** $H_{\text{sys}}(Q) = H_{\text{static}} + k Q^2$. Parallel pumps add flow at equal head; series pumps add head at equal flow. For gases, compressors (centrifugal, axial, reciprocating) increase density alongside pressure; multistage compression with intercooling brings actual work closer to the minimum isothermal work path.

```mermaid
flowchart TD
    A["Fluid Movers"] --> B["Liquids: Pumps"]
    A --> C["Gases: Fans / Blowers / Compressors"]
    B --> B1["Centrifugal: High Q, Low Viscosity, Drooping H-Q"]
    B --> B2["Positive Displacement: High Head, Constant Q"]
    B1 --> D["Design Checks: System Curve Intersection, BEP, NPSH_A > NPSH_R"]
    C --> C1["Single vs Multistage with Intercooling"]
```

| Feature | Centrifugal Pump | Positive Displacement Pump |
| :--- | :--- | :--- |
| Pumping principle | Momentum transfer (dynamic) | Trapped fixed-volume displacement |
| $Q$ vs. discharge head | Strongly coupled (drooping $H$-$Q$) | Nearly independent of head |
| Viscosity suitability | Best for low-to-moderate viscosity | Excellent for high-viscosity slurries/oils |
| Dead-head hazard | Low (churning/heating only) | Severe (requires relief valve!) |
| Self-priming | No (must prime casing) | Typically yes |

---

## 2. Standard Formulas & Governing Equations

- **Total Dynamic Head (TDH) & Brake Power:**
  $$H = \left(\frac{P_2 - P_1}{\rho g}\right) + (z_2 - z_1) + \left(\frac{v_2^2 - v_1^2}{2g}\right) + h_L, \qquad P_{\text{brake}} = \frac{\rho g Q H}{\eta_p}$$
- **System Resistance Curve:**
  $$H_{\text{sys}} = \Delta z + \frac{\Delta P_{\text{tanks}}}{\rho g} + k Q^2$$
- **Available Net Positive Suction Head ($\text{NPSH}_A$):**
  $$\text{NPSH}_A = \frac{P_{\text{suction,abs}} - P_v}{\rho g} + z_s - h_{f,s}$$
  (where $z_s$ is positive for a flooded suction tank above the pump centerline and negative for a suction lift).
- **Centrifugal Pump Affinity Laws (constant impeller $D$, varying speed $N$):**
  $$\frac{Q_2}{Q_1} = \frac{N_2}{N_1}, \qquad \frac{H_2}{H_1} = \left(\frac{N_2}{N_1}\right)^2, \qquad \frac{P_2}{P_1} = \left(\frac{N_2}{N_1}\right)^3$$
- **Isentropic vs. Isothermal Ideal Compressor Work (ideal gas, $r_p = P_2/P_1$):**
  $$w_{\text{isen}} = \frac{\gamma}{\gamma - 1} R T_1 \left[r_p^{(\gamma-1)/\gamma} - 1\right], \qquad w_{\text{iso}} = R T_1 \ln(r_p)$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — NPSH and Cavitation Check
A centrifugal pump draws water at $40^\circ\text{C}$ ($\rho = 992\text{ kg/m}^3$, $P_v = 7.38\text{ kPa}$) from an open reservoir ($P_{\text{atm}} = 101.3\text{ kPa}$). The pump centerline is $2.5\text{ m}$ *above* the water level ($z_s = -2.5\text{ m}$), suction piping loss is $h_{f,s} = 0.8\text{ m}$, and the manufacturer specifies $\text{NPSH}_R = 4.5\text{ m}$. Assess cavitation risk.

**Solution:** Net pressure head above vapor pressure:
$$\frac{P_{\text{atm}} - P_v}{\rho g} = \frac{101{,}300 - 7{,}380}{992 \times 9.81} = \frac{93{,}920}{9731.5} = 9.65\text{ m}$$
$$\text{NPSH}_A = 9.65 - 2.5 - 0.8 = 6.35\text{ m}$$
Since $\text{NPSH}_A = 6.35\text{ m} > \text{NPSH}_R = 4.5\text{ m}$ (safety margin $= 1.85\text{ m}$), the pump operates safely without cavitation.

### Worked Example 2 — Speed Scaling with Affinity Laws
A centrifugal pump running at $N_1 = 1450\text{ rpm}$ delivers $Q_1 = 0.06\text{ m}^3\text{/s}$ against $H_1 = 32\text{ m}$, consuming $P_1 = 24\text{ kW}$. If a variable-frequency drive increases speed to $N_2 = 1750\text{ rpm}$ at constant efficiency, find the new $Q_2$, $H_2$, and $P_2$.

**Solution:** Speed ratio $r = N_2/N_1 = 1750/1450 = 1.2069$:
$$Q_2 = 0.06 \times 1.2069 = 0.0724\text{ m}^3\text{/s}$$
$$H_2 = 32 \times (1.2069)^2 = 46.61\text{ m}$$
$$P_2 = 24 \times (1.2069)^3 = 42.19\text{ kW}$$

### Practice Questions
1. Explain two practical ways to raise $\text{NPSH}_A$ in an existing pump installation experiencing cavitation.
2. Sketch pump and system curves showing the effect of (a) throttling a discharge valve, and (b) placing two identical pumps in parallel.
3. Air ($k = 1.4$, $R = 0.287\text{ kJ/(kg}\cdot\text{K)}$) at $300\text{ K}$ and $1\text{ bar}$ is compressed to $8\text{ bar}$. Compare ideal specific work for single-stage isentropic compression versus two-stage isentropic compression with perfect intercooling ($P_{\text{int}} = \sqrt{P_1 P_2}$).
4. A pump delivers $50\text{ L/s}$ of kerosene ($\text{SG} = 0.82$) against a total head of $40\text{ m}$ with efficiency $\eta_p = 0.72$. Calculate the shaft brake power in kW.

---

## 4. Quick Revision Summary

- **Cubic power law:** A modest $20\%$ speed hike in a centrifugal pump demands $\sim 73\%$ more power ($1.2^3 = 1.728$); always check motor nameplate limits before uprating.
- **Multistage compression:** Optimal intermediate pressure for two equal stages with complete intercooling is the geometric mean $P_i = \sqrt{P_1 P_2}$.
- **Exam pitfalls:**
  - Using gauge pressure instead of absolute pressure in $\text{NPSH}_A$, or forgetting the sign of $z_s$ (lift subtracts, flooded head adds).
  - Putting efficiency $\eta_p$ in the numerator instead of denominator when computing shaft brake power.
  - Assuming parallel pumps *double* the flow rate—on a steep frictional system curve, actual $Q$ increases less than $2\times$ because friction grows as $Q^2$.
  - Forgetting to switch off or bypass a PD pump discharge valve—never throttle a PD pump directly to control flow.

---

## 5. References & Further Reading

- [Engineering LibreTexts — Pumps & Turbomachinery](https://eng.libretexts.org)
- [MIT OpenCourseWare — Fluid Handling & Propulsion Systems](https://ocw.mit.edu)
- [NPTEL — Fluid Machines: Pumps and Compressors](https://nptel.ac.in)
- [National Digital Library of India (NDLI) — Process Equipment Design](https://ndl.iitkgp.ac.in)
