# Units, Dimensions and Material-Energy Balances

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `NCT-102` — Introduction to Chemical Engineering & Chemical Technology
> - **Unit:** Unit 2 — Units Dimensions and Material-Energy Balances
> - **Topic:** SI/CGS/FPS conversions, dimensional consistency, conservation of mass, recycle/bypass/purge, sensible & latent heat
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Accurate calculations in chemical engineering require consistent **units**, verified **dimensions**, and rigorous **conservation balances**. A *dimension* describes a physical quantity independently of measurement scale (e.g., mass $M$, length $L$, time $T$, temperature $\Theta$), whereas a *unit* gives its standard numerical measure (e.g., kg, m, s, K).

### Common Engineering Unit Systems

| Quantity | SI | CGS | FPS (Imperial/US) |
| --- | --- | --- | --- |
| Length | $\text{m}$ | $\text{cm}$ | $\text{ft}$ |
| Mass | $\text{kg}$ | $\text{g}$ | $\text{lb}_m$ |
| Time | $\text{s}$ | $\text{s}$ | $\text{s}$ |
| Force | $\text{N} = \text{kg}\cdot\text{m/s}^2$ | $\text{dyne} = \text{g}\cdot\text{cm/s}^2$ | $\text{lb}_f$ |
| Pressure | $\text{Pa} = \text{N/m}^2$ | $\text{dyne/cm}^2$ | $\text{psi} = \text{lb}_f/\text{in}^2$ |
| Energy | $\text{J} = \text{N}\cdot\text{m}$ | $\text{erg}$ | $\text{Btu}$ or $\text{ft}\cdot\text{lb}_f$ |

Every valid engineering equation must exhibit **dimensional homogeneity**: all additive terms share identical base dimensions, and arguments of transcendental functions ($\exp$, $\ln$, $\sin$) must be dimensionless.

### Material Balance Flowsheet Topologies

```mermaid
flowchart LR
    F["Fresh Feed"] --> M(("Mixer"))
    M --> R["Reactor / Process Unit"]
    R --> S["Separator"]
    S --> P["Product"]
    S --> SP(("Splitter"))
    SP -->|"Recycle (raises conversion)"| M
    SP -->|"Purge (removes inerts)"| W["Purge Stream"]
```

- **Recycle:** Returns unreacted feed to improve overall conversion and reduce raw material waste.
- **Bypass:** Routes part of a stream around a unit to control outlet composition or temperature (common in blending and heat exchangers).
- **Purge:** Bleeds a small fraction of a recycle loop to prevent inert or trace impurities from accumulating infinitely.

Energy balances parallel material balances by accounting for **sensible heat** (temperature change within a single phase) and **latent heat** (phase change at constant temperature, such as vaporization or fusion).

---

## 2. Standard Formulas, Balances & Frameworks

**General Conservation Equation (Mass or Component):**
$$\text{Input} - \text{Output} + \text{Generation} - \text{Consumption} = \text{Accumulation}$$

For a **steady-state** process, $\text{Accumulation} = 0$:
- **Non-reactive system:** $\sum \dot{m}_{\text{in}} = \sum \dot{m}_{\text{out}}$ (applies to total mass and every individual species).
- **Reactive system:** $\sum \dot{n}_{i,\text{in}} + \nu_i \xi = \sum \dot{n}_{i,\text{out}}$, where $\xi$ is extent of reaction and $\nu_i$ is the signed stoichiometric coefficient (negative for reactants, positive for products).

**Absolute Pressure Relation:**
$$P_{\text{abs}} = P_{\text{gauge}} + P_{\text{atm}}$$

**Sensible and Latent Heat Duty:**
$$Q_{\text{sensible}} = m c_p \Delta T, \qquad Q_{\text{latent}} = m \lambda$$

where $c_p$ is specific heat capacity ($\text{kJ/(kg}\cdot\text{K)}$) and $\lambda$ is specific latent heat ($\text{kJ/kg}$).

---

## 3. Original Worked Examples & Practice Questions

### Solved Example 1: Pressure Conversion and Dimensional Check
A reactor pressure gauge reads $35\text{ psig}$ where local atmospheric pressure is $101.325\text{ kPa}$. Convert the reading to absolute pressure in $\text{kPa}$ (use $1\text{ psi} = 6.89476\text{ kPa}$), and verify that the Reynolds number $\text{Re} = \rho v D / \mu$ is dimensionless.

**Solution:**
$$P_{\text{gauge}} = 35 \times 6.89476 = 241.32\text{ kPa}$$
$$P_{\text{abs}} = 241.32 + 101.325 = 342.64\text{ kPa}$$

Dimensional check for $\text{Re}$:
$$[\text{Re}] = \frac{(M L^{-3})(L T^{-1})(L)}{M L^{-1} T^{-1}} = \frac{M L^{-1} T^{-1}}{M L^{-1} T^{-1}} = M^0 L^0 T^0 = 1 \text{ (dimensionless)}$$

### Solved Example 2: Evaporator Mass Balance & Heating Duty
An evaporator concentrates $1000\text{ kg/h}$ of aqueous NaCl solution from $12\text{ wt\%}$ to $40\text{ wt\%}$ NaCl. (a) Find the pure water evaporated per hour. (b) Calculate total heat needed to raise $2\text{ kg}$ of liquid water from $25^\circ\text{C}$ to dry saturated steam at $100^\circ\text{C}$ ($c_p = 4.184\text{ kJ/(kg}\cdot\text{K)}$, $\lambda = 2257\text{ kJ/kg}$).

**Solution:**
(a) Steady-state NaCl balance (non-reactive, salt does not evaporate):
$$1000 \times 0.12 = L \times 0.40 \implies L = \frac{120}{0.40} = 300\text{ kg/h}$$
Total mass balance:
$$V = F - L = 1000 - 300 = 700\text{ kg/h}$$

(b) Total heat = sensible heat + latent heat:
$$Q = m\bigl[c_p(T_2 - T_1) + \lambda\bigr] = 2\bigl[4.184(100 - 25) + 2257\bigr] = 2(313.8 + 2257) = 5141.6\text{ kJ}$$

### Practice Questions
1. Convert a dynamic viscosity of $1.5\text{ cP}$ (centipoise) into SI units ($\text{Pa}\cdot\text{s}$).
2. A fresh feed of $100\text{ kmol/h}$ containing $2\text{ mol\%}$ inert gas enters a synthesis loop with recycle. If the purge stream contains $10\text{ mol\%}$ inert, determine the purge molar flow rate at steady state.
3. Explain why a **basis of calculation** (e.g., $100\text{ kg}$ feed) simplifies material balance problems when no flow rate is specified.
4. Distinguish between **sensible heat** and **latent heat** during the condensation of ethanol vapor.
5. An adiabatic mixer blends $200\text{ kg/h}$ water at $20^\circ\text{C}$ with $300\text{ kg/h}$ water at $70^\circ\text{C}$. Assuming constant $c_p$, find the exit temperature.

---

## 4. Quick Revision Summary

- Always convert **gauge pressure to absolute pressure** before using gas laws or thermodynamic tables.
- Identify a **tie component** (such as NaCl in evaporation or inert $\text{N}_2$ in combustion) to solve non-reactive balances rapidly.
- Recycle boosts conversion; bypass controls exit properties; purge prevents inert buildup.
- **Common Exam Pitfalls:**
  - Applying mass balance to **moles** in reactive systems (total moles are *not* conserved when $\Delta\nu \neq 0$, though total mass and atomic species are).
  - Using Celsius temperature differences interchangeably with Kelvin is valid for $\Delta T$, **not** for absolute temperatures in $PV = nRT$.
  - Omitting the gravitational conversion factor $g_c$ when mixing $\text{lb}_m$ and $\text{lb}_f$ in FPS calculations.

---

## 5. References & Further Reading

- [Chemistry LibreTexts — Units, Dimensional Analysis & Thermochemistry](https://chem.libretexts.org)
- [OpenStax — Chemistry & Engineering Physics Foundations](https://openstax.org)
- [MIT OpenCourseWare — Chemical Process Balances](https://ocw.mit.edu)
- [NPTEL — Principles of Material and Energy Balances](https://nptel.ac.in)
