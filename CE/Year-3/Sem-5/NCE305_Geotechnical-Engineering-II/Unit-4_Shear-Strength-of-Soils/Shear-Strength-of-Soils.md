# Unit 4: Shear Strength of Soils

> **Course Metadata**
> - **Program:** B.Tech — Civil Engineering (`CE`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NCE305` — Geotechnical Engineering-II
> - **Unit:** Unit 4 — Shear Strength of Soils
> - **Topic:** Mohr-Coulomb, direct shear, triaxial (UU/CU/CD), UCS, vane shear, Skempton pore pressure $A, B$
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Soils fail primarily in **shear**—interparticle friction and cohesion slipping along a critical plane—rather than pure crushing. Shear strength is governed by **effective normal stress** ($\sigma'$), never total stress directly.

```mermaid
flowchart TD
    A["Shear Strength Testing Methods"] --> B["Direct Shear Box (forced horizontal plane)"]
    A --> C["Triaxial Cell (controlled drainage & pore pressure)"]
    A --> D["Unconfined Compression (sigma_3 = 0, clays only)"]
    A --> E["Field / Lab Vane Shear (very soft clays)"]
    C --> C1["UU: Quick undrained (phi_u = 0 for saturated clay)"]
    C --> C2["CU: Consolidated Undrained (with u measurement -> c', phi')"]
    C --> C3["CD: Slow Drained (Delta u = 0 throughout -> c', phi')"]
```

### Laboratory & Field Shear Test Comparison

| Test Type | Drainage Control | Failure Plane | Best Soil / Field Scenario |
| :--- | :--- | :--- | :--- |
| **Direct Shear** | Poor (free drainage in sands; hard in clays) | Predetermined horizontal plane | Dry/saturated sands; quick cohesion-friction screening |
| **Triaxial UU** | Unconsolidated, undrained | Free (inclined at $45^\circ + \phi/2$) | Short-term end-of-construction stability of soft clay |
| **Triaxial CU** | Consolidated first, sheared undrained | Free; measures $\Delta u$ | Embankment subjected to sudden drawdown or rapid loading |
| **Triaxial CD** | Fully drained in both stages | Free; very slow in clays | Long-term slope stability & slow embankment construction |
| **UCS ($q_u$)** | Undrained ($\sigma_3 = 0$) | Free; quick axial crush | Undrained strength $c_u = q_u / 2$ of saturated intact clays |
| **Vane Shear** | Undrained (rapid $6^\circ/\text{min}$ twist) | Cylindrical surface ($H, D$) | Very soft, sensitive marine clays hard to sample undisturbed |

---

## 2. Standard Formulas & Governing Relations

### Mohr–Coulomb Failure Criterion

$$\tau_f = c' + \sigma'\tan\phi' \qquad \text{(Effective Stress Form)} \qquad \theta_f = 45^\circ + \frac{\phi'}{2}$$

### Principal Stress Relationship at Failure (Mohr Circle Tangency)

$$\sigma'_1 = \sigma'_3 \tan^2\!\left(45^\circ + \frac{\phi'}{2}\right) + 2c'\tan\!\left(45^\circ + \frac{\phi'}{2}\right)$$

For **cohesionless soils** ($c' = 0$): $\sin\phi' = \dfrac{\sigma'_1 - \sigma'_3}{\sigma'_1 + \sigma'_3}$.

For **saturated clay under UU** ($\phi_u = 0$): $\tau_f = c_u = \dfrac{\sigma_1 - \sigma_3}{2} = \dfrac{q_u}{2}$.

### Skempton's Pore Water Pressure Parameters ($A$ and $B$)

$$\Delta u = B\left[\Delta\sigma_3 + A\,(\Delta\sigma_1 - \Delta\sigma_3)\right]$$

- Fully saturated soil: **$B = 1.0$**; dry soil: **$B = 0$**.
- $A_f$ at failure: heavily OC clay ($\approx -0.5$ to $0$, dilates); NC clay ($\approx +0.5$ to $+1.0$); very loose sand ($> +1.0$, liquefaction risk).

### Field Vane Shear Strength (Top & Bottom Sheared)

$$c_u = \frac{T}{\pi D^2 \left(\dfrac{H}{2} + \dfrac{D}{6}\right)}$$

(Replace $D/6$ with $D/12$ when only the bottom face shears.)

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: Direct Shear Box Parameters
Two direct shear tests on identical clayey sand specimens yield the following failure stresses:
- Test 1: $\sigma = 100\text{ kPa},\ \tau_f = 78\text{ kPa}$
- Test 2: $\sigma = 200\text{ kPa},\ \tau_f = 136\text{ kPa}$

Find cohesion $c$, friction angle $\phi$, and predicted shear strength at $\sigma = 150\text{ kPa}$.

**Solution:**
1. Slope of Mohr–Coulomb envelope:
   $$\tan\phi = \frac{136 - 78}{200 - 100} = \frac{58}{100} = 0.58 \implies \phi = \arctan(0.58) = \mathbf{30.1^\circ}$$
2. Intercept (cohesion):
   $$c = 78 - 100(0.58) = \mathbf{20.0\text{ kPa}}$$
   (Check Test 2: $20 + 200(0.58) = 136\text{ kPa}$, exact.)
3. Shear strength at $\sigma = 150\text{ kPa}$:
   $$\tau_f = 20.0 + 150(0.58) = \mathbf{107.0\text{ kPa}}$$

### Worked Example 2: Triaxial Test Effective Friction Angle
A saturated cohesionless sand specimen ($c' = 0$) tested in a CU triaxial cell fails at confining pressure $\sigma_3 = 100\text{ kPa}$, deviator stress $\Delta\sigma_d = 240\text{ kPa}$, and excess pore water pressure $u_f = 20\text{ kPa}$. Determine $\phi'$ and the failure plane angle $\theta_f$ relative to the major principal plane.

**Solution:**
1. Total major principal stress: $\sigma_1 = 100 + 240 = 340\text{ kPa}$.
2. Effective principal stresses:
   $$\sigma'_3 = 100 - 20 = 80\text{ kPa} \qquad \sigma'_1 = 340 - 20 = 320\text{ kPa}$$
3. Effective friction angle:
   $$\sin\phi' = \frac{\sigma'_1 - \sigma'_3}{\sigma'_1 + \sigma'_3} = \frac{320 - 80}{320 + 80} = \frac{240}{400} = 0.60 \implies \phi' = \mathbf{36.87^\circ}$$
4. Failure plane inclination (with horizontal / major principal plane):
   $$\theta_f = 45^\circ + \frac{36.87^\circ}{2} = \mathbf{63.43^\circ}$$

### Practice Questions
1. Explain why **dense sands dilate** (negative $\Delta u$ if undrained) while **loose sands contract** (positive $\Delta u$) during shear.
2. State why the plane of **maximum shear stress** ($45^\circ$) is *not* the failure plane in soils with $\phi > 0$.
3. Sketch the **effective stress path** (in $p'$–$q$ space) qualitatively for an NC clay vs a heavily OC clay in a CU triaxial test.
4. Derive $c_u = \dfrac{T}{\pi D^2 (H/2 + D/6)}$ for a vane shear test shearing both top and bottom circular ends.

---

## 4. Quick Revision Summary

- **Stress plane reminder:** $\tau_f$ acts on the *oblique* failure plane ($\theta_f = 45^\circ + \phi'/2$), NOT on the horizontal plane unless in direct shear.
- **Triaxial advantage:** Uniform stress state, free failure plane orientation, and strict drainage/pore-pressure control.
- **Total vs Effective:** $c'$ and $\phi'$ are fundamental material constants independent of drainage path; $c_u$ depends on void ratio and water content at shear.
- **Common Exam Pitfalls:**
  - Setting $\tau_f = (\sigma_1 - \sigma_3)/2$ when $\phi > 0$ (that equals the radius $R$, which overestimates $\tau_f$ since $\tau_f = R\cos\phi$).
  - Forgetting to subtract $u_f$ from **both** $\sigma_1$ and $\sigma_3$ when computing effective principal stresses.
  - Confusing **UU** ($\phi_u = 0$ for saturated clay) with **CU** (total envelope has $\phi_{cu} > 0$).

---

## 5. References & Further Reading

- [NPTEL Civil Engineering Courses](https://nptel.ac.in) — Shear Strength of Soils, Triaxial Testing, and Stress Paths.
- [Bureau of Indian Standards (BIS)](https://www.bis.gov.in) — IS 2720 (Pt 10: UCS, Pt 11/12: Triaxial, Pt 13: Direct Shear, Pt 30: Vane Shear).
- [MIT OpenCourseWare](https://ocw.mit.edu) — Critical state soil mechanics and Skempton pore pressure theory.
- [Engineering LibreTexts](https://eng.libretexts.org) — Mohr-Coulomb envelopes and laboratory testing workflows.
