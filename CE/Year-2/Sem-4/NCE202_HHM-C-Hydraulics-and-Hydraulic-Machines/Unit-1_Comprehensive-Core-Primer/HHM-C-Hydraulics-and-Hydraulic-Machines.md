# Hydraulics & Hydraulic Machines (`NCE202`)

> **Course Metadata**
> - **Program:** B.Tech — Civil Engineering (`CE`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `NCE202` — HHM/C (Hydraulics & Hydraulic Machines)
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Open-Channel Flow, Hydraulic Jump, GVF Profiles, Turbines, and Pumps
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Visual Overview

Open-channel hydraulics studies free-surface flow driven by gravity, where depth, velocity, and specific energy interact dynamically. Depending on the Froude number ($Fr$), flow is subcritical ($Fr < 1$), critical ($Fr = 1$), or supercritical ($Fr > 1$). A sudden transition from supercritical to subcritical flow creates a dissipative hydraulic jump. Hydraulic machines exchange mechanical shaft work with fluid energy: impulse turbines (Pelton) harness velocity head, reaction turbines (Francis, Kaplan) convert both pressure and velocity head, and centrifugal pumps add head using rotating impellers.

```mermaid
flowchart TD
    A["Open-Channel Flow"] --> B["Uniform Flow (Manning / Chezy)"]
    A --> C["Non-Uniform Flow"]
    C --> D["GVF Profiles (M, S, C, H, A)"]
    C --> E["RVF: Hydraulic Jump (Fr1 > 1)"]
    F["Hydraulic Machines"] --> G["Turbines: Pelton, Francis, Kaplan"]
    F --> H["Pumps: Centrifugal & Reciprocating"]
```

## 2. Key Formulas, Design Criteria & Comparison Table

Uniform flow, specific energy, hydraulic jump, and turbomachinery equations:

$$V = \frac{1}{n} R^{2/3} S_0^{1/2} = C\sqrt{R S_0}, \qquad E = y + \frac{V^2}{2g}, \qquad Fr = \frac{V}{\sqrt{g D_h}}$$

$$\frac{y_2}{y_1} = \frac{1}{2}\left(\sqrt{1 + 8 Fr_1^2} - 1\right), \qquad \Delta E = \frac{(y_2 - y_1)^3}{4 y_1 y_2}$$

$$\frac{dy}{dx} = \frac{S_0 - S_f}{1 - Fr^2}, \qquad N_s^{\text{turb}} = \frac{N\sqrt{P}}{H^{5/4}}, \qquad N_s^{\text{pump}} = \frac{N\sqrt{Q}}{H_m^{3/4}}$$

| Machine | Type | Head Range | Specific Speed $N_s$ (SI) | Key Application |
|---|---|---|---|---|
| Pelton Wheel | Impulse (tangential) | High ($> 250\text{ m}$) | $10\text{–}35$ (single jet) | Mountain reservoirs |
| Francis Turbine | Reaction (mixed) | Medium ($40\text{–}250\text{ m}$) | $60\text{–}300$ | Dam powerhouses |
| Kaplan Turbine | Reaction (axial) | Low ($< 40\text{ m}$) | $300\text{–}1000$ | Run-of-river barrages |
| Centrifugal Pump | Dynamic radial/mixed | Low to high | $10\text{–}150$ | Municipal water supply |

For a hydraulically most efficient rectangular channel, $b = 2y$ and $R = y/2$. For a trapezoidal section, half-top width equals the side slope length ($T/2 = y\sqrt{1+m^2}$), giving best angle $\theta = 60^\circ$.

## 3. Original Worked Examples & Numericals

### Numerical 1: Uniform Discharge via Manning's Equation
**Problem:** A rectangular concrete channel ($n = 0.015$) has width $b = 4\text{ m}$, flow depth $y = 2\text{ m}$, and bed slope $S_0 = 0.0004$. Calculate the velocity and discharge.

**Solution:**
1. Geometric parameters:
   $$A = b y = 4 \times 2 = 8\text{ m}^2, \quad P = b + 2y = 4 + 4 = 8\text{ m}, \quad R = \frac{A}{P} = 1.0\text{ m}$$
2. Manning's velocity:
   $$V = \frac{1}{0.015} (1.0)^{2/3} (0.0004)^{1/2} = 66.667 \times 1 \times 0.02 = 1.333\text{ m/s}$$
3. Discharge:
   $$Q = A V = 8 \times 1.333 = 10.67\text{ m}^3/\text{s}$$
   *(Note: Since $b = 2y$, this channel is operating at its most economical rectangular proportion.)*

### Numerical 2: Sequent Depth & Energy Loss in a Hydraulic Jump
**Problem:** Water flows in a horizontal rectangular channel at $y_1 = 0.5\text{ m}$ and $V_1 = 6\text{ m/s}$. Find the sequent depth $y_2$ and head loss $\Delta E$ after a hydraulic jump.

**Solution:**
1. Upstream Froude number:
   $$Fr_1 = \frac{V_1}{\sqrt{g y_1}} = \frac{6}{\sqrt{9.81 \times 0.5}} = \frac{6}{2.215} = 2.709 \quad (\text{oscillating jump})$$
2. Sequent depth:
   $$y_2 = \frac{0.5}{2}\left(\sqrt{1 + 8(2.709)^2} - 1\right) = 0.25(\sqrt{59.716} - 1) = 1.682\text{ m}$$
3. Energy loss in the jump:
   $$\Delta E = \frac{(1.682 - 0.5)^3}{4 \times 0.5 \times 1.682} = \frac{1.651}{3.364} = 0.491\text{ m}$$

## 4. Quick Revision Summary — Exam Pitfalls & Practice Problems

- **Units in $N_s$:** Turbine specific speed uses power $P$ in $\text{kW}$, whereas pump specific speed uses discharge $Q$ in $\text{m}^3/\text{s}$. Mixing kW/W or $\text{m}^3/\text{s}$ vs. L/s ruins comparisons.
- **Hydraulic jump vs. critical depth:** Energy is NOT conserved across a hydraulic jump (use momentum balance); specific force $F_s$ is conserved.
- **GVF profile naming:** Zone 1 lies above both $y_n$ and $y_c$; Zone 2 is strictly between them; Zone 3 lies below both. Mild slope has $y_n > y_c$ ($M_1, M_2, M_3$).
- **Cavitation check:** Always verify Thoma's cavitation factor ($\sigma > \sigma_c$) and keep $NPSH_A > NPSH_R$ in pumps and reaction turbine draft tubes.

**Practice Problems:**
1. Find the critical depth for a unit discharge $q = 3.5\text{ m}^2/\text{s}$ in a rectangular channel. *(Ans: $1.077\text{ m}$)*
2. Show the relation between Manning's $n$ and Chezy's $C$. *(Ans: $C = R^{1/6}/n$)*
3. Classify a hydraulic jump with $Fr_1 = 5.2$. *(Ans: Steady jump, $4.5 < Fr_1 < 9.0$)*
4. A centrifugal pump delivers $0.08\text{ m}^3/\text{s}$ against $25\text{ m}$ head at $1450\text{ rpm}$. Calculate $N_s$. *(Ans: $36.7$)*

## 5. References & Further Reading

- [NPTEL Open Channel Flow & Hydraulics — IIT Guwahati](https://nptel.ac.in/courses/105103096)
- [MIT OpenCourseWare — Environmental Fluid Mechanics](https://ocw.mit.edu/courses/1-63-advanced-fluid-mechanics-of-the-environment-fall-2002/)
- [Engineering LibreTexts — Fluid Mechanics](https://eng.libretexts.org/Bookshelves/Civil_Engineering)
- [National Digital Library of India (NDLI)](https://ndl.iitkgp.ac.in/)
