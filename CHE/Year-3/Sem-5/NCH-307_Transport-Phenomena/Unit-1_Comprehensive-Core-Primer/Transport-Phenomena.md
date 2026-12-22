> **Course Metadata**
> - **Program:** B.Tech — Chemical Engineering (`CHE`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NCH-307` — Transport Phenomena
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Shell Balances, Navier-Stokes, Fourier-Kirchhoff Energy, Fick's Law & Transport Analogies
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Process Overview

Transport phenomena unifies momentum, heat, and mass transfer through identical conservation logic: flux proportional to a driving-force gradient divided by resistance, plus convective bulk flow. Exam problems test shell-balance derivations (velocity, temperature, concentration profiles) and applying dimensionless analogies when one transfer coefficient is unknown.

```mermaid
flowchart LR
    A["Control Volume / Shell Balance"] --> B["Momentum: Newton & Navier-Stokes"]
    A --> C["Heat: Fourier & Energy Eq."]
    A --> D["Mass: Fick & Continuity Eq."]
    B --> E["Analogies (Reynolds / Chilton-Colburn)"]
    C --> E
    D --> E
```

| Transport Mode | Molecular Law (1D) | Property / Diffusivity | Dimensionless Group Ratio | Boundary Conditions (Typical) |
| --- | --- | --- | --- | --- |
| **Momentum** | $\tau_{yx} = -\mu \frac{dv_x}{dy}$ | Kinematic viscosity $\nu = \mu/\rho$ | $\text{Re} = \frac{\rho v L}{\mu}$ | No-slip at wall; symmetry at center |
| **Heat** | $q_y = -k \frac{dT}{dy}$ | Thermal diffusivity $\alpha = \frac{k}{\rho C_p}$ | $\text{Pr} = \frac{\nu}{\alpha}$ | Fixed $T_w$, constant flux, or Robin BC |
| **Mass** | $J_{Ay}^* = -\mathcal{D}_{AB} \frac{dc_A}{dy}$ | Mass diffusivity $\mathcal{D}_{AB}$ | $\text{Sc} = \frac{\nu}{\mathcal{D}_{AB}}$ | Fixed $c_{As}$, zero wall flux, reaction |

---

## 2. Key Equations & Theoretical Foundations

The **incompressible Navier-Stokes equation** (constant $\rho, \mu$) balances acceleration against pressure, viscous, and body forces:

$$\rho \left(\frac{\partial \mathbf{v}}{\partial t} + \mathbf{v}\cdot\nabla\mathbf{v}\right) = -\nabla P + \mu \nabla^2 \mathbf{v} + \rho \mathbf{g}$$

The **Fourier-Kirchhoff energy equation** (constant $k, \rho, C_p$, negligible viscous dissipation, internal source $\dot{q}$) is:

$$\rho C_p \left(\frac{\partial T}{\partial t} + \mathbf{v}\cdot\nabla T\right) = k \nabla^2 T + \dot{q}$$

The **species continuity equation** with **Fick's law** (constant $c, \mathcal{D}_{AB}$, homogeneous generation rate $R_A$) reads:

$$\frac{\partial c_A}{\partial t} + \mathbf{v}\cdot\nabla c_A = \mathcal{D}_{AB} \nabla^2 c_A + R_A$$

When $\text{Pr}$ or $\text{Sc}$ differs from $1$ ($0.6 < \text{Pr} < 60$, $0.6 < \text{Sc} < 3000$), the **Chilton-Colburn analogy** relates friction factor $f$ (Fanning), heat transfer ($h$), and mass transfer ($k_c$):

$$j_H = \frac{h}{\rho C_p v}\,\text{Pr}^{2/3} = j_D = \frac{k_c}{v}\,\text{Sc}^{2/3} = \frac{f}{2}$$

(The simpler **Reynolds analogy** applies only when $\text{Pr} = \text{Sc} = 1$ with no form drag.)

---

## 3. Original Worked Examples & Practice Numericals

### Example 1: Pressure-Driven Flow Between Parallel Plates (Shell Balance)
**Problem:** A Newtonian fluid ($\mu = 0.01\text{ Pa}\cdot\text{s}$) flows steadily between stationary horizontal plates separated by $2B = 4\text{ mm}$ ($B = 2 \times 10^{-3}\text{ m}$) under $\Delta P/L = 1000\text{ Pa/m}$. Compute $v_{\max}$, $v_{\text{avg}}$, and wall shear stress $\tau_w$.

**Solution:**
From a momentum shell balance, $\frac{d\tau_{xz}}{dx} = \frac{\Delta P}{L}$ with $\tau_{xz} = -\mu \frac{dv_z}{dx}$, integrating with $\tau_{xz}(0) = 0$ and $v_z(\pm B) = 0$ gives:
$$v_z(x) = \frac{\Delta P\,B^2}{2\mu L}\left(1 - \frac{x^2}{B^2}\right)$$
1. **Maximum velocity ($x = 0$):**
   $$v_{\max} = \frac{1000 \times (2 \times 10^{-3})^2}{2 \times 0.01} = \frac{4 \times 10^{-3}}{0.02} = 0.20\text{ m/s}$$
2. **Average velocity (parabolic slit):**
   $$v_{\text{avg}} = \frac{2}{3}\,v_{\max} = \frac{2}{3}(0.20) = 0.133\text{ m/s}$$
3. **Wall shear stress ($x = B$):**
   $$\tau_w = \frac{\Delta P}{L}\,B = 1000 \times 0.002 = 2.0\text{ Pa}$$

### Example 2: Heat-to-Mass Transfer via Chilton-Colburn Analogy
**Problem:** Air ($\rho = 1.2\text{ kg/m}^3$, $C_p = 1005\text{ J/(kg}\cdot\text{K)}$, $\text{Pr} = 0.71$) flows over a wetted flat plate with $h = 50\text{ W/(m}^2\cdot\text{K)}$. If water vapor has $\text{Sc} = 0.60$, estimate $k_c$.

**Solution:**
Equating $j_H = j_D$ cancels velocity $v$:
$$k_c = \frac{h}{\rho C_p}\left(\frac{\text{Pr}}{\text{Sc}}\right)^{2/3} = \frac{50}{1.2 \times 1005}\left(\frac{0.71}{0.60}\right)^{2/3} = 0.04146 \times 1.119 = 0.0464\text{ m/s}$$

---

## 4. Quick Revision Summary — Exam Pitfalls & Practice Problems

**Common Exam Pitfalls:**
- **Fanning vs. Darcy friction factor:** Chilton-Colburn uses $f_{\text{Fanning}}/2$, which equals $f_{\text{Darcy}}/8$. Mixing them introduces a $4\times$ error!
- **Pipe vs. slit average velocity:** For laminar **circular tubes**, $v_{\text{avg}} = \frac{1}{2}v_{\max}$; for laminar **parallel plates**, $v_{\text{avg}} = \frac{2}{3}v_{\max}$.
- **Equimolar vs. stagnant-film diffusion:** Fick's simple linear gradient applies to equimolar counter-diffusion; diffusion through stagnant $B$ introduces a logarithmic factor $(1 - y_A)_{\text{lm}}$.

**Practice Problems:**
1. Simplify the cylindrical Navier-Stokes equations to derive the **Hagen-Poiseuille** velocity profile for steady, laminar, fully developed flow in a pipe of radius $R$.
2. Define the **Lewis number ($\text{Le}$)** and explain what $\text{Le} \approx 1$ implies for air-water evaporative cooling (wet-bulb psychrometry).
3. A nuclear fuel slab of half-thickness $L$ generates uniform heat $\dot{q}$ with surface at $T_s$. Write the steady 1D energy equation and solve for centerline temperature $T_{\max}$.
4. Why does the **Reynolds analogy** fail for flow perpendicular to a cylinder even when $\text{Pr} = 1$?

---

## 5. References & Further Reading
- [Engineering LibreTexts — Transport Phenomena & Shell Balances](https://eng.libretexts.org)
- [MIT OpenCourseWare — Analysis of Transport Phenomena](https://ocw.mit.edu)
- [NPTEL — Transport Phenomena for Chemical Engineers](https://nptel.ac.in)
- [Chemistry LibreTexts — Diffusion & Fick's Laws](https://chem.libretexts.org)
