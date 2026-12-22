# Properties of Fluid and Fluid Statics

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NCT-201` — Fluid Mechanics and Mechanical Operation
> - **Unit:** Unit 1 — Properties of Fluid and Fluid Statics
> - **Topic:** Viscosity, Newton's law of viscosity, Pascal and hydrostatic laws, manometry, buoyancy, forces on submerged planes
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A fluid is a continuum that deforms continuously whenever a non-zero shear stress is applied, regardless of magnitude. Fundamental transport and static properties govern both resting storage systems (tanks, dams, manometers) and moving process streams.

**Viscosity and Rheological Response:** Dynamic viscosity ($\mu$) quantifies internal friction between adjacent fluid layers moving at different velocities; kinematic viscosity ($\nu = \mu/\rho$) scales momentum diffusivity against inertia. Under Newton's law of viscosity, shear stress varies linearly with the velocity gradient for Newtonian fluids (water, air, light oils). Non-Newtonian fluids exhibit shear-thinning (pseudoplastic), shear-thickening (dilatant), or yield-stress (Bingham plastic) behavior.

**Pressure Laws and Manometry:** In a stationary fluid, shear stresses vanish and pressure acts isotropically (Pascal's law). Combining equilibrium on a differential element yields the hydrostatic law: pressure rises linearly with depth. Manometers exploit columns of immiscible liquids (commonly mercury or gauge oil) to convert pressure differentials into measurable height differences.

**Hydrostatic Forces and Buoyancy:** Because pressure grows with depth, the resultant force on a submerged plane acts at the *center of pressure*, strictly below the centroid (for non-horizontal planes). Archimedes' principle states that an upward buoyant force equals the weight of fluid displaced; rotational stability of floating bodies depends on the metacenter lying above the center of gravity.

```mermaid
flowchart TD
    A["Fluid Behavior"] --> B["Rheology (Moving Layers)"]
    A --> C["Hydrostatics (Zero Shear)"]
    B --> B1["Newtonian: Linear tau vs du/dy"]
    B --> B2["Non-Newtonian: Power-law / Bingham"]
    C --> C1["Pascal's Law (Isotropic Pressure)"]
    C --> C2["Hydrostatic Law (dP/dz = -rho g)"]
    C2 --> D1["Manometry (U-tube, Differential)"]
    C2 --> D2["Submerged Forces (F_R, y_p)"]
    C2 --> D3["Buoyancy & Metacentric Height"]
```

| Fluid Class | Shear Stress Relation | Viscosity Trend with $\dot{\gamma}$ | Typical Example |
| :--- | :--- | :--- | :--- |
| Newtonian | $\tau = \mu \dot{\gamma}$ | Constant | Water, air, benzene |
| Pseudoplastic ($n < 1$) | $\tau = K \dot{\gamma}^n$ | Decreases | Polymer melts, blood |
| Dilatant ($n > 1$) | $\tau = K \dot{\gamma}^n$ | Increases | Dense starch slurry |
| Bingham plastic | $\tau = \tau_0 + \mu_p \dot{\gamma}$ | Yield stress required | Toothpaste, drilling mud |

---

## 2. Standard Formulas & Governing Equations

- **Newton's Law of Viscosity:**
  $$\tau = \mu \frac{du}{dy}, \qquad \nu = \frac{\mu}{\rho}$$
- **Hydrostatic Pressure Distribution (incompressible, constant $\rho$):**
  $$\frac{dP}{dz} = -\rho g \implies P = P_0 + \rho g h$$
- **Differential U-Tube Manometer (manometric fluid $\rho_m$, process fluid $\rho$):**
  $$P_1 - P_2 = (\rho_m - \rho) g R_m$$
- **Total Force & Center of Pressure on a Plane Surface (inclined at angle $\theta$ from horizontal):**
  $$F_R = \rho g \bar{y} A, \qquad y_p = \bar{y} + \frac{I_G}{A \bar{y}}$$
  where $\bar{y}$ and $y_p$ are slant distances measured along the plane from the free surface, and $I_G$ is the second moment of area about the centroidal axis parallel to the free surface (for a vertical plane, $\bar{y} = \bar{h}$).
- **Buoyancy & Metacentric Height:**
  $$F_B = \rho_f g V_{\text{disp}}, \qquad GM = \frac{I_{\text{wp}}}{V_{\text{disp}}} - BG$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Sliding Plate Viscosity & Power
A flat plate of area $A = 0.4\text{ m}^2$ glides at a steady speed $U = 1.6\text{ m/s}$ over a fixed horizontal surface separated by a $y = 2\text{ mm}$ oil film ($\mu = 0.25\text{ Pa}\cdot\text{s}$). Find the required towing force and power.

**Solution:** Assuming a linear velocity profile across the thin gap:
$$\tau = \mu \frac{U}{y} = \frac{0.25 \times 1.6}{0.002} = 200\text{ Pa}$$
$$F = \tau A = 200 \times 0.4 = 80\text{ N}, \qquad P = F U = 80 \times 1.6 = 128\text{ W}$$

### Worked Example 2 — Force on a Vertical Rectangular Gate
A vertical rectangular sluice gate ($b = 2.0\text{ m}$ wide, $h = 3.0\text{ m}$ tall) holds water ($\rho = 1000\text{ kg/m}^3$) with its top edge $1.0\text{ m}$ below the free surface. Compute the hydrostatic thrust and depth to the center of pressure.

**Solution:**
$$A = b h = 2.0 \times 3.0 = 6.0\text{ m}^2, \qquad \bar{y} = 1.0 + \frac{3.0}{2} = 2.5\text{ m}$$
$$F_R = 1000 \times 9.81 \times 2.5 \times 6.0 = 147{,}150\text{ N} = 147.15\text{ kN}$$
$$I_G = \frac{b h^3}{12} = \frac{2.0 \times 3.0^3}{12} = 4.5\text{ m}^4$$
$$y_p = \bar{y} + \frac{I_G}{A \bar{y}} = 2.5 + \frac{4.5}{6.0 \times 2.5} = 2.8\text{ m below the surface}$$

### Practice Questions
1. A differential mercury manometer ($\text{SG} = 13.6$) connected to two water pipelines reads $0.24\text{ m}$. Calculate the pressure drop $P_1 - P_2$ in kPa.
2. Differentiate between absolute, gauge, and vacuum pressure using a labeled schematic, and convert $-25\text{ kPa}$ gauge into absolute pressure at $P_{\text{atm}} = 101.3\text{ kPa}$.
3. A circular plate of diameter $1.8\text{ m}$ is submerged vertically with its center $2.4\text{ m}$ below the surface of kerosene ($\text{SG} = 0.82$). Find $F_R$ and $y_p$.
4. A solid wooden block ($\text{SG} = 0.65$) measuring $1.0\text{ m} \times 1.0\text{ m} \times 0.4\text{ m}$ floats upright in seawater ($\rho = 1025\text{ kg/m}^3$). Determine its draft and metacentric height.

---

## 4. Quick Revision Summary

- **Key distinction:** Temperature *lowers* liquid viscosity (weakens intermolecular cohesion) but *raises* gas viscosity (enhances molecular momentum exchange).
- **Pascal vs. Hydrostatic:** Pascal deals with isotropic pressure transmission at a point; hydrostatic law accounts for gravitational variation with vertical depth.
- **Exam pitfalls:**
  - Mixing gauge and absolute pressures when computing ideal-gas density $\rho = P/(RT)$.
  - Forgetting to include the displaced-fluid density term $(\rho_m - \rho)$ in differential manometers (writing $\rho_m$ alone works only when the process fluid is a gas with $\rho \ll \rho_m$).
  - Reporting the center of pressure $y_p$ from the bottom of the gate instead of the free surface, or using $I_G$ about the wrong axis.
  - Using slant distance vs. vertical depth inconsistently for inclined submerged plates.

---

## 5. References & Further Reading

- [MIT OpenCourseWare — Fluid Mechanics Lecture Notes](https://ocw.mit.edu)
- [Engineering LibreTexts — Fluid Mechanics & Hydrostatics](https://eng.libretexts.org)
- [NPTEL — Fluid Mechanics Video & Text Archive](https://nptel.ac.in)
- [OpenStax — University Physics Vol. 1: Fluid Mechanics](https://openstax.org)
