# Friction, Trusses, Centroid and Moment of Inertia

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `NME-101` — Introduction to Mechanical Engineering
> - **Unit:** Unit 2 — Friction Trusses Centroid and Moment of Inertia
> - **Topic:** Coulomb friction, wedge and belt friction, method of joints and sections, centroid and CG, parallel and perpendicular axis theorems, MI of composite sections
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

**Dry (Coulomb) friction** opposes impending relative sliding between rough contacting surfaces. Until motion begins, static friction adjusts to balance applied loads up to a limiting threshold proportional to the normal reaction $N$. Once sliding starts, kinetic friction acts at a slightly lower coefficient ($\mu_k < \mu_s$). On inclined planes, the **angle of repose** equals the angle of static friction ($\phi = \tan^{-1}\mu_s$). Practical applications include **wedges** (small-angle inclined blocks multiplying lifting force) and **flat belts** (capstan action creating unequal tight-side and slack-side tensions).

A **plane truss** is a triangulated network of straight, slender members joined by frictionless pins, loaded strictly at those joints. Every member behaves as a **two-force member** carrying pure axial tension (pulling away from the pin) or compression (pushing toward the pin).

| Truss Analysis Tool | Best Used When | Equilibrium Basis |
| :--- | :--- | :--- |
| **Method of Joints** | Finding forces in all or nearly all members | Concurrent balance ($\sum F_x = 0, \sum F_y = 0$) at each pin, max 2 unknowns |
| **Method of Sections** | Finding forces in 1–3 specific interior members | Cut through $\le 3$ members; apply $\sum F_x = \sum F_y = \sum M = 0$ to one half |

Geometric properties govern structural resistance to bending and twisting. The **centroid** is the area-weighted center of a 2D shape; it coincides with the **center of gravity (CG)** for uniform-density bodies. The **area moment of inertia (MI)** measures how far area is distributed away from an axis—higher MI means stiffer resistance against bending.

```mermaid
flowchart LR
    A["Composite Section"] --> B["Split into rectangles, triangles, circles"]
    B --> C["Compute A_i, x_i, y_i & centroidal I_Gi"]
    C --> D["Find composite centroid (X_bar, Y_bar)"]
    D --> E["Shift via Parallel Axis Theorem: I_Gi + A_i * d_i^2"]
    E --> F["Sum (subtract cutouts) for total I_xx, I_yy"]
```

## 2. Standard Formulas & Governing Relations

- **Coulomb friction and cone/angle of friction:**
  $$F_{\lim} = \mu_s N, \qquad \tan\phi = \mu_s, \qquad R_{\text{contact}} = \sqrt{N^2 + F^2}$$
- **Flat-belt tension ratio (angle of lap $\theta$ in radians):**
  $$\frac{T_1}{T_2} = e^{\mu\theta} \quad (T_1 > T_2), \qquad P = (T_1 - T_2)v$$
- **Determinacy test for simple pin-jointed plane truss ($m$ members, $j$ joints):**
  $$m = 2j - 3 \quad (\text{statically determinate & stable})$$
- **Centroid of composite plane area:**
  $$\bar{x} = \frac{\sum A_i x_i}{\sum A_i}, \qquad \bar{y} = \frac{\sum A_i y_i}{\sum A_i}$$
- **Parallel axis theorem and perpendicular axis theorem:**
  $$I_{AA} = I_{GG} + A d^2, \qquad I_{zz} = I_{xx} + I_{yy}$$
- **Standard centroidal moments of inertia:**
  - Rectangle ($b \times h$): $I_{xx} = \dfrac{bh^3}{12}$
  - Triangle (base $b$, height $h$): $I_{xx} = \dfrac{bh^3}{36}$ (about base: $\dfrac{bh^3}{12}$)
  - Circle (radius $R$): $I_{xx} = I_{yy} = \dfrac{\pi R^4}{4}$, polar $J = \dfrac{\pi R^4}{2}$

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Belt Friction on a Pulley
A flat leather belt wraps $180^\circ$ around a driving pulley rotating so that belt speed is $4\text{ m/s}$. Given $\mu = 0.30$ and maximum allowable tight-side tension $T_1 = 2200\text{ N}$, determine slack-side tension $T_2$ and power transmitted.

**Solution:**
Convert lap angle to radians: $\theta = 180^\circ = \pi \approx 3.1416\text{ rad}$.
$$\frac{T_1}{T_2} = e^{\mu\theta} = e^{0.30 \times 3.1416} = e^{0.9425} \approx 2.566$$
$$T_2 = \frac{2200}{2.566} \approx 857.4\text{ N}$$
Power transmitted:
$$P = (T_1 - T_2)v = (2200 - 857.4)(4) = 5370.4\text{ W} \approx 5.37\text{ kW}$$

### Worked Example 2 — Moment of Inertia of a Hollow Rectangular Section
Find $I_{xx}$ about the horizontal centroidal axis of a hollow rectangle with outer dimensions $B = 200\text{ mm}, H = 300\text{ mm}$ and concentric inner cutout $b = 140\text{ mm}, h = 220\text{ mm}$.

**Solution:**
Because both rectangles share the same centroidal axis, no parallel-axis shift ($d = 0$) is required:
$$I_{xx} = \frac{BH^3}{12} - \frac{bh^3}{12} = \frac{200(300)^3 - 140(220)^3}{12}$$
$$I_{xx} = \frac{5.400 \times 10^9 - 1.491 \times 10^9}{12} = \frac{3.909 \times 10^9}{12} \approx 3.258 \times 10^8\text{ mm}^4$$

### Practice Questions
1. A $50\text{ kg}$ crate rests on a $20^\circ$ incline with $\mu_s = 0.45$. Check if it stays at rest, and find the minimum horizontal force needed to start sliding it **up** the plane.
2. Identify zero-force members in a standard unloaded pin-jointed corner where two collinear members meet a third non-collinear member, justifying via joint equilibrium.
3. For a T-section (flange $120 \times 20\text{ mm}$, web $20 \times 100\text{ mm}$), determine $\bar{y}$ from the bottom of the web and compute $I_{xx}$ about the horizontal centroidal axis.
4. Distinguish between the parallel axis theorem and perpendicular axis theorem, stating where each one fails to apply.
5. Why does a V-belt transmit more torque than a flat belt under the same tension and wrap angle?

## 4. Quick Revision Summary

- Limiting friction is independent of apparent contact area and scales linearly with normal force.
- Always check whether a body is *actually* on the verge of slipping before writing $F = \mu_s N$.
- When applying the parallel axis theorem, $I_{GG}$ **must** be about the part's own centroidal axis, never its base edge.
- **Common Exam Pitfalls:**
  - Plugging degrees instead of radians into $e^{\mu\theta}$.
  - Confusing base MI ($bh^3/12$ for a triangle) with centroidal MI ($bh^3/36$).
  - Forgetting to switch the direction of friction when analyzing motion up vs. down a wedge or incline.
  - Using the perpendicular axis theorem on 3D solid bodies (valid only for thin planar laminas).

## 5. References & Further Reading

- Engineering LibreTexts — *Statics (Friction, Trusses, Centroids & Moments of Inertia)*: https://eng.libretexts.org
- OpenStax — *University Physics Volume 1 (Friction & Rotational Inertia)*: https://openstax.org
- MIT OpenCourseWare — *Engineering Mechanics Lectures*: https://ocw.mit.edu
- NPTEL — *Engineering Mechanics (Trusses & Area Properties)*: https://nptel.ac.in
- National Digital Library of India — *Mechanics Problem Sets*: https://ndl.iitkgp.ac.in
