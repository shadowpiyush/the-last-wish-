> **Course Metadata**
> - **Program:** B.Tech — Chemical Engineering (`CHE`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NCH-203` — Particle and Fluid Particle processing
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Particle Size Analysis, Stokes/Drag Laws, Packed & Fluidized Beds, Ergun Equation, Filtration & Cyclones
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Process Overview

Fluid-particle operations handle solids characterization, gravity/centrifugal separation, fixed-bed pressure drop, fluidization, and cake filtration. Exams consistently test flow-regime selection (Stokes vs. Newton drag), predicting minimum fluidization velocity, and diagnosing filter or cyclone performance drops.

```mermaid
flowchart LR
    A["Solid Feed Characterization (d_p, Phi_s)"] --> B{"Operation Mode"}
    B -->|"Gravity / Centrifugal"| C["Settling Tank / Cyclone"]
    B -->|"Fixed Porous Bed"| D["Packed Bed (Ergun Eq.)"]
    D -->|"Delta P = Buoyant Weight"| E["Fluidized Bed (u_mf)"]
    B -->|"Membrane / Cloth"| F["Constant-P Cake Filtration"]
```

| Unit Operation | Flow / Force Regime | Governing Parameter / Criterion | Key Industrial Application |
| --- | --- | --- | --- |
| **Particle Sizing** | Sieving, laser diffraction | Sauter mean diameter $d_{32} = \frac{1}{\sum (x_i/d_{pi})}$ | Catalyst pellets, powders, milling circuits |
| **Settling / Drag** | Stokes ($\text{Re}_p < 1$) to Newton ($10^3 < \text{Re}_p < 2\times 10^5$) | Terminal velocity $u_t$ & drag $C_D$ | Clarifiers, thickeners, elutriation |
| **Packed Bed** | Viscous + inertial losses | Ergun $\Delta P/L$, voidage $\varepsilon$, sphericity $\Phi_s$ | Catalytic reactors, absorption towers |
| **Fluidized Bed** | Upflow drag balances weight | Minimum fluidization $u_{mf}$, bubbling | FCC crackers, coal combustion, dryers |
| **Cake Filtration** | Darcy laminar flow | Specific cake resistance $\alpha$, medium $R_m$ | Filter press, rotary vacuum drum |
| **Cyclone Separator** | Vortex centrifugal field | Cut diameter $d_{p50}$, pressure drop | Cement dust, spray-dryer recovery |

---

## 2. Key Equations & Theoretical Foundations

For a spherical particle ($d_p$, density $\rho_p$) falling through fluid ($\rho_f, \mu$), **Stokes' law** ($\text{Re}_p = \rho_f u_t d_p / \mu < 1$, $C_D = 24/\text{Re}_p$) gives terminal velocity:

$$u_t = \frac{g d_p^2 (\rho_p - \rho_f)}{18\mu}$$

In a **packed bed** of height $L$, voidage $\varepsilon$, particle diameter $d_p$, and sphericity $\Phi_s$ at superficial velocity $v_0$, the **Ergun equation** sums Blake-Kozeny (laminar) and Burke-Plummer (turbulent) losses:

$$\frac{\Delta P}{L} = \frac{150\,(1-\varepsilon)^2}{\varepsilon^3}\frac{\mu v_0}{(\Phi_s d_p)^2} + \frac{1.75\,(1-\varepsilon)}{\varepsilon^3}\frac{\rho_f v_0^2}{\Phi_s d_p}$$

At **minimum fluidization**, pressure drop equals the net buoyant bed weight per unit area:

$$\frac{\Delta P}{L} = (1 - \varepsilon_{mf})(\rho_p - \rho_f)g$$

For **constant-pressure cake filtration** ($\Delta P$, area $A$, filtrate volume $V$, slurry solids mass/filtrate volume $c$):

$$\frac{t}{V} = \frac{\mu \alpha c}{2 A^2 \Delta P}\,V + \frac{\mu R_m}{A \Delta P}$$

A straight-line plot of $t/V$ versus $V$ yields $\alpha$ from the slope and $R_m$ from the intercept.

---

## 3. Original Worked Examples & Practice Numericals

### Example 1: Stokes Terminal Velocity & Regime Check
**Problem:** A silica sphere ($d_p = 50\ \mu\text{m}$, $\rho_p = 2600\text{ kg/m}^3$) settles in water ($\rho_f = 1000\text{ kg/m}^3$, $\mu = 1.0 \times 10^{-3}\text{ Pa}\cdot\text{s}$). Compute $u_t$ and verify Stokes' law validity.

**Solution:**
1. Assume Stokes' regime:
   $$u_t = \frac{9.81 \times (5 \times 10^{-5})^2 \times (2600 - 1000)}{18 \times 1.0 \times 10^{-3}} = \frac{3.924 \times 10^{-5}}{0.018} = 2.18 \times 10^{-3}\text{ m/s}\ (2.18\text{ mm/s})$$
2. Check particle Reynolds number:
   $$\text{Re}_p = \frac{1000 \times (2.18 \times 10^{-3}) \times (5 \times 10^{-5})}{1.0 \times 10^{-3}} = 0.109 < 1$$
Stokes' law holds cleanly.

### Example 2: Packed-Bed Pressure Drop via the Ergun Equation
**Problem:** Water ($\rho_f = 1000\text{ kg/m}^3$, $\mu = 1.0 \times 10^{-3}\text{ Pa}\cdot\text{s}$) flows at $v_0 = 0.01\text{ m/s}$ through a $L = 1.0\text{ m}$ bed of spherical beads ($d_p = 2\text{ mm}$, $\Phi_s = 1$, $\varepsilon = 0.40$). Find $\Delta P$.

**Solution:**
1. **Viscous term:**
   $$\frac{150\,(0.60)^2 (10^{-3})(0.01)}{(0.40)^3 (2 \times 10^{-3})^2} = \frac{5.4 \times 10^{-4}}{2.56 \times 10^{-7}} = 2109.4\text{ Pa/m}$$
2. **Inertial term:**
   $$\frac{1.75\,(0.60)(1000)(0.01)^2}{(0.40)^3 (2 \times 10^{-3})} = \frac{0.105}{1.28 \times 10^{-4}} = 820.3\text{ Pa/m}$$
3. **Total drop:** $\Delta P = (2109.4 + 820.3) \times 1.0 = 2929.7\text{ Pa} \approx 2.93\text{ kPa}$.

---

## 4. Quick Revision Summary — Exam Pitfalls & Practice Problems

**Common Exam Pitfalls:**
- **Skipping $\text{Re}_p$ verification:** Always check $\text{Re}_p < 1$ after applying Stokes' law; coarse sand in air falls in the intermediate or Newton regime.
- **Superficial vs. interstitial velocity:** Ergun uses *superficial* velocity $v_0 = Q/A$, NOT pore velocity $v_0/\varepsilon$.
- **Sphericity omission:** Non-spherical pellets have $\Phi_s < 1$; forgetting $\Phi_s$ underestimates $\Delta P$ drastically since the laminar term scales as $\Phi_s^{-2}$.

**Practice Problems:**
1. Derive the **Sauter mean diameter** $d_{32}$ for a mixture containing $40\text{ wt\%}$ of $100\ \mu\text{m}$ spheres and $60\text{ wt\%}$ of $200\ \mu\text{m}$ spheres.
2. In a fluidized bed, once $v_0 > u_{mf}$, explain qualitatively why $\Delta P$ remains essentially flat while bed height expands.
3. For a cyclone separator, how does doubling gas inlet velocity affect cut diameter $d_{p50}$ and pressure drop?
4. Distinguish between **compressible** and **incompressible** filter cakes and state why filter aids (diatomaceous earth) are added.

---

## 5. References & Further Reading
- [Engineering LibreTexts — Fluid-Particle Systems & Packed Beds](https://eng.libretexts.org)
- [NPTEL — Mechanical Operations (Particle Technology)](https://nptel.ac.in)
- [MIT OpenCourseWare — Particulate Flow & Separation](https://ocw.mit.edu)
- [OpenStax — Fluid Mechanics Fundamentals](https://openstax.org)
