# Fluid Mechanics and Heat Transfer Basics

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `NME-101` — Introduction to Mechanical Engineering
> - **Unit:** Unit 4 — Fluid Mechanics and Heat Transfer Basics
> - **Topic:** Pressure, Pascal's law, continuity, Bernoulli's equation, viscosity and Reynolds number, conduction (Fourier), convection (Newton), radiation (Stefan–Boltzmann), pumps and turbines overview
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A **fluid** (liquid or gas) deforms continuously under any applied shear stress. Static **hydrostatic pressure** increases linearly with depth, and **Pascal's law** states that pressure applied to an enclosed incompressible fluid transmits equally in all directions—enabling hydraulic jacks and brakes.

When fluids flow, **viscosity** ($\mu$) resists adjacent layers slipping past each other (Newton's law of viscosity). The dimensionless **Reynolds number ($Re$)** compares inertial forces to viscous forces to classify pipe flow:
- **Laminar ($Re < 2000$):** Smooth, orderly concentric layers.
- **Transitional ($2000 \le Re \le 4000$):** Unstable oscillations.
- **Turbulent ($Re > 4000$):** Chaotic mixing and higher friction losses.

**Conservation of mass** yields the continuity equation, while **Bernoulli's equation** expresses mechanical energy balance along a streamline for steady, incompressible, inviscid flow.

**Heat transfer** moves thermal energy down a temperature gradient via three modes:

| Mode | Physical Mechanism | Governing Law | Requires Medium? |
| :--- | :--- | :--- | :--- |
| **Conduction** | Lattice vibration & free electrons in solids/still fluids | Fourier's Law | Yes |
| **Convection** | Bulk fluid motion over a surface (natural or forced) | Newton's Law of Cooling | Yes |
| **Radiation** | Electromagnetic waves emitted by all bodies $> 0\text{ K}$ | Stefan–Boltzmann Law | No (works in vacuum) |

**Turbomachines** exchange mechanical shaft work with fluid energy: **pumps** add energy to liquids (centrifugal = radial kinetic head; reciprocating = positive displacement), while **turbines** extract energy to drive generators (impulse like Pelton for high head; reaction like Francis/Kaplan for medium/low head).

```mermaid
flowchart LR
    A["Hydro / Fluid Energy"] -->|"Head, Pressure, Velocity"| B["Turbine (Work OUT)"]
    C["Shaft / Motor Power"] -->|"Adds Head & Pressure"| D["Pump (Fluid Flow OUT)"]
```

## 2. Standard Formulas & Governing Relations

- **Hydrostatic pressure and viscosity:**
  $$P = P_0 + \rho g h, \qquad \tau = \mu \frac{du}{dy}, \qquad Re = \frac{\rho V D}{\mu} = \frac{VD}{\nu}$$
- **Continuity and Bernoulli equations (incompressible steady flow):**
  $$Q = A_1 V_1 = A_2 V_2, \qquad \frac{P_1}{\rho g} + \frac{V_1^2}{2g} + z_1 = \frac{P_2}{\rho g} + \frac{V_2^2}{2g} + z_2$$
- **Heat transfer rate laws ($Q$ in $\text{W}$):**
  - Fourier (1D plane wall, thickness $L$, conductivity $k$): $Q = -k A \dfrac{dT}{dx} = \dfrac{kA(T_1 - T_2)}{L}$
  - Newton (convection coefficient $h$): $Q = h A (T_s - T_\infty)$
  - Stefan–Boltzmann (emissivity $\varepsilon$, $\sigma = 5.67 \times 10^{-8}\text{ W/m}^2\text{K}^4$): $Q = \varepsilon \sigma A (T_s^4 - T_{\text{surr}}^4)$
- **Hydraulic pump input power ($\eta_p$ overall efficiency):**
  $$P_{\text{shaft}} = \frac{\rho g Q H}{\eta_p}$$

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Horizontal Venturi / Contracting Pipe (Bernoulli)
Water ($\rho = 1000\text{ kg/m}^3$) flows horizontally through a pipe tapering from diameter $D_1 = 0.20\text{ m}$ to $D_2 = 0.10\text{ m}$. If $V_1 = 2\text{ m/s}$ and $P_1 = 180\text{ kPa}$, find $V_2$ and $P_2$ neglecting friction.

**Solution:**
By continuity:
$$V_2 = V_1 \left(\frac{D_1}{D_2}\right)^2 = 2 \times \left(\frac{0.20}{0.10}\right)^2 = 8\text{ m/s}$$
With $z_1 = z_2$, Bernoulli's equation gives:
$$P_2 = P_1 + \frac{1}{2}\rho(V_1^2 - V_2^2) = 180000 + 500(4 - 64) = 180000 - 30000 = 150\text{ kPa}$$

### Worked Example 2 — Composite Conduction & Convection Wall
A furnace wall of area $2\text{ m}^2$ and thickness $0.15\text{ m}$ ($k = 1.2\text{ W/m}\cdot\text{K}$) has an inner surface at $450^\circ\text{C}$ and an outer surface at $90^\circ\text{C}$. Calculate the steady heat loss rate and find the required exterior convection coefficient $h$ if ambient air is at $30^\circ\text{C}$.

**Solution:**
Conduction rate through the wall:
$$Q = \frac{kA(T_1 - T_2)}{L} = \frac{1.2 \times 2 \times (450 - 90)}{0.15} = 5760\text{ W} = 5.76\text{ kW}$$
At steady state, outer convection equals conduction:
$$h = \frac{Q}{A(T_2 - T_\infty)} = \frac{5760}{2(90 - 30)} = 48\text{ W/m}^2\text{K}$$

### Practice Questions
1. A hydraulic lift uses pistons of diameters $25\text{ mm}$ and $250\text{ mm}$. What force on the small piston raises a $12\text{ kN}$ vehicle?
2. Oil ($\rho = 860\text{ kg/m}^3$, $\mu = 0.08\text{ Pa}\cdot\text{s}$) flows at $1.5\text{ m/s}$ in a $50\text{ mm}$ pipe. Determine $Re$ and classify the flow regime.
3. Compute the net radiant heat emitted per square meter by a blackbody ($\varepsilon = 1$) at $500\text{ K}$ in surroundings at $300\text{ K}$.
4. Compare centrifugal pumps and reciprocating pumps on discharge steadiness, pressure head, and maintenance.
5. State the four idealizing assumptions behind the basic Bernoulli equation.

## 4. Quick Revision Summary

- Gauge pressure equals absolute pressure minus local atmospheric pressure ($P_{\text{abs}} = P_{\text{atm}} + P_{\text{gauge}}$).
- Narrowing a pipe raises fluid velocity and **lowers** static pressure (Venturi effect).
- Thermal resistance analogy: $R_{\text{cond}} = L/(kA)$ and $R_{\text{conv}} = 1/(hA)$ add directly in series walls.
- **Common Exam Pitfalls:**
  - Plugging Celsius temperatures into the Stefan–Boltzmann $T^4$ equation (must use **Kelvin**).
  - Using velocity instead of area ratio squared when solving continuity with pipe diameters.
  - Applying Bernoulli's equation across a pump, turbine, or heavily viscous zone without adding head/loss terms.

## 5. References & Further Reading

- OpenStax — *University Physics Volume 1 (Fluid Mechanics)* & *Volume 2 (Heat Transfer)*: https://openstax.org
- Engineering LibreTexts — *Fluid Mechanics & Heat Transfer*: https://eng.libretexts.org
- MIT OpenCourseWare — *Fluid Mechanics & Thermal Systems*: https://ocw.mit.edu
- NPTEL — *Introduction to Fluid Mechanics & Heat Transfer*: https://nptel.ac.in
- National Digital Library of India — *Mechanical Engineering Textbooks*: https://ndl.iitkgp.ac.in
