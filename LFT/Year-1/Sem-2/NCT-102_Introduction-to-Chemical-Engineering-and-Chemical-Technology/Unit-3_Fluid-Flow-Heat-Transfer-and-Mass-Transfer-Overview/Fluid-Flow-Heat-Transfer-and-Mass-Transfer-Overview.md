# Fluid Flow, Heat Transfer and Mass Transfer Overview

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `NCT-102` — Introduction to Chemical Engineering & Chemical Technology
> - **Unit:** Unit 3 — Fluid Flow Heat Transfer and Mass Transfer Overview
> - **Topic:** Momentum/heat/mass analogy, pumps/pipes/valves, heat exchangers, key separation operations
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Most chemical plant equipment operates by moving **momentum** (fluid flow), **thermal energy** (heat transfer), or **chemical species** (mass transfer). These three **transport phenomena** follow remarkably similar linear flux laws: a driving-force gradient pushes a physical quantity from higher potential to lower potential across a transport resistance.

### The Transport Phenomena Analogy

| Phenomenon | Quantity Moved | Driving Force | Molecular Law | Transport Property |
| --- | --- | --- | --- | --- |
| **Momentum** | Velocity / momentum | Velocity gradient | Newton's law of viscosity | Dynamic viscosity ($\mu$) |
| **Heat** | Thermal energy | Temperature gradient | Fourier's law of conduction | Thermal conductivity ($k$) |
| **Mass** | Chemical species | Concentration gradient | Fick's law of diffusion | Mass diffusivity ($D_{AB}$) |

### Fluid Transport Hardware
- **Pipes & Fittings:** Schedule numbers indicate wall thickness; elbows, tees, and expansions generate frictional head loss.
- **Valves:** Gate and ball valves suit on/off isolation; globe valves give fine throttling control; check valves prevent backflow; relief valves protect against overpressure.
- **Pumps:** **Centrifugal pumps** handle high-flow, low-viscosity liquids smoothly, whereas **positive-displacement pumps** (gear, piston, diaphragm) deliver nearly constant flow against high discharge pressures or with viscous fluids.

### Heat Exchangers & Mass Transfer Separations

Heat exchangers (double-pipe, **shell-and-tube**, and plate-and-frame) transfer heat without mixing streams. **Counter-current** flow maintains a larger average temperature difference than co-current flow and allows the cold outlet to exceed the hot outlet temperature.

```mermaid
flowchart TB
    Mix["Feed Mixture"] --> Sep{"Separation Property"}
    Sep -->|"Boiling point"| Dist["Distillation"]
    Sep -->|"Gas solubility"| Abs["Absorption / Stripping"]
    Sep -->|"Liquid solubility"| Ext["Liquid-Liquid Extraction"]
    Sep -->|"Particle size"| Filt["Filtration"]
    Sep -->|"Moisture removal"| Dry["Drying"]
```

- **Distillation:** Separates miscible liquids via relative volatility across staged trays or packing.
- **Absorption:** Dissolves a soluble gas component into a selective liquid solvent.
- **Extraction:** Transfers a solute from one liquid phase into an immiscible solvent.
- **Filtration:** Retains suspended solids on a porous medium driven by pressure or vacuum.
- **Drying:** Removes residual liquid from wet solids using heated gas or vacuum.

---

## 2. Standard Formulas, Balances & Frameworks

**One-Dimensional Molecular Flux Laws:**
$$\tau_{yx} = -\mu \frac{dv_x}{dy}, \qquad q_x = -k \frac{dT}{dx}, \qquad J_{A,x} = -D_{AB} \frac{dC_A}{dx}$$

**Flow Continuity & Reynolds Number (Circular Pipe, diameter $D$):**
$$Q = v A = v \frac{\pi D^2}{4}, \qquad \text{Re} = \frac{\rho v D}{\mu}$$
Laminar flow occurs for $\text{Re} < 2100$, transitional for $2100 \le \text{Re} \le 4000$, and turbulent for $\text{Re} > 4000$.

**Heat Exchanger Design Equation & LMTD:**
$$Q_{\text{hx}} = U A \Delta T_{\text{lm}}, \qquad \Delta T_{\text{lm}} = \frac{\Delta T_1 - \Delta T_2}{\ln(\Delta T_1 / \Delta T_2)}$$
where $U$ is overall heat transfer coefficient ($\text{W/(m}^2\cdot\text{K)}$) and $\Delta T_1, \Delta T_2$ are terminal temperature differences.

---

## 3. Original Worked Examples & Practice Questions

### Solved Example 1: Pipe Velocity and Flow Regime
Water ($\rho = 1000\text{ kg/m}^3$, $\mu = 0.001\text{ Pa}\cdot\text{s}$) flows at $Q = 0.004\text{ m}^3/\text{s}$ through a smooth pipe of inner diameter $D = 0.05\text{ m}$. Determine the average velocity and identify whether the flow is laminar or turbulent.

**Solution:**
$$A = \frac{\pi (0.05)^2}{4} = 1.9635 \times 10^{-3}\text{ m}^2$$
$$v = \frac{Q}{A} = \frac{0.004}{1.9635 \times 10^{-3}} = 2.037\text{ m/s}$$
$$\text{Re} = \frac{1000 \times 2.037 \times 0.05}{0.001} = 101{,}859$$
Because $\text{Re} \gg 4000$, the flow is **fully turbulent**.

### Solved Example 2: Counter-Current Heat Exchanger Area
A counter-current shell-and-tube exchanger transfers $Q_{\text{hx}} = 120\text{ kW}$. Hot fluid cools from $120^\circ\text{C}$ to $70^\circ\text{C}$, while cold fluid warms from $30^\circ\text{C}$ to $80^\circ\text{C}$. If $U = 500\text{ W/(m}^2\cdot\text{K)}$, find the required heat transfer area $A$.

**Solution:**
Terminal temperature differences (counter-current):
$$\Delta T_1 = 120 - 80 = 40\text{ K}, \qquad \Delta T_2 = 70 - 30 = 40\text{ K}$$
When $\Delta T_1 = \Delta T_2$, L'Hôpital's rule gives $\Delta T_{\text{lm}} = \Delta T_1 = 40\text{ K}$:
$$A = \frac{Q_{\text{hx}}}{U \Delta T_{\text{lm}}} = \frac{120{,}000}{500 \times 40} = 6.0\text{ m}^2$$

### Practice Questions
1. Explain why a centrifugal pump requires priming before startup, unlike most positive-displacement pumps.
2. Which separation operation would you pick to (a) separate ethanol from water, (b) recover $\text{NH}_3$ from air, and (c) remove fine cake solids from a slurry?
3. State Newton's, Fourier's, and Fick's laws and explain the physical meaning of the negative sign in each.
4. For the same inlet and outlet temperatures, why does counter-current operation require less exchanger area than co-current operation?
5. Calculate the required diameter of a circular pipe if water must flow at $0.01\text{ m}^3/\text{s}$ without exceeding $2.0\text{ m/s}$.

---

## 4. Quick Revision Summary

- Transport flux = $(\text{diffusivity/property}) \times (\text{negative gradient})$.
- Choose **centrifugal** pumps for high flow/low viscosity; **positive displacement** for high head/high viscosity/dosing.
- Every separation unit exploits a distinct physical property difference (volatility, solubility, size, vapor pressure).
- **Common Exam Pitfalls:**
  - Dividing by zero in the LMTD formula when $\Delta T_1 = \Delta T_2$ (use $\Delta T_{\text{lm}} = \Delta T_1$ directly).
  - Mixing up **pipe nominal size** with actual inner diameter ($D$) when computing velocity.
  - Using gate valves for continuous throttling—this accelerates seat erosion; globe valves are preferred.

---

## 5. References & Further Reading

- [Chemistry LibreTexts — Transport Properties & Phase Equilibria](https://chem.libretexts.org)
- [MIT OpenCourseWare — Fluid Mechanics, Heat & Mass Transfer](https://ocw.mit.edu)
- [NPTEL — Momentum, Heat and Mass Transfer](https://nptel.ac.in)
- [National Digital Library of India (NDLI)](https://ndl.iitkgp.ac.in)
