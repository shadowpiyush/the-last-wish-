# Design of Concrete Structures-II (`NCE303`)

> **Course Metadata**
> - **Program:** B.Tech — Civil Engineering (`CE`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NCE303` — Design of Concrete Engineering-II
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Columns, Footings, Retaining Walls, Staircases, and Prestressed Concrete Basics
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Visual Overview

Advanced RC design extends IS 456 limit states to compression, substructure, earth-retaining, and pre-compressed members. Columns are classified as short ($l_{\text{eff}}/D < 12$) or slender ($l_{\text{eff}}/D \ge 12$, requiring additional moment $M_a$). Footings spread column loads onto soil safely against one-way beam shear, two-way punching shear, and bending at the column face. Cantilever retaining walls resist lateral earth pressure while checking overturning, sliding, and base tension. Prestressed concrete applies deliberate internal compression to counteract tensile stresses under service loads, keeping sections uncracked.

```mermaid
flowchart TD
    A["Columns (Short / Slender)"] --> B["Isolated / Combined Footings"]
    B --> C["Soil Pressure, Punching & 1-Way Shear"]
    D["Retaining Walls"] --> E["Stability: Overturning (FOS>=1.4), Sliding (FOS>=1.4)"]
    F["Prestressed Concrete"] --> G["Pre-tensioning vs Post-tensioning + Losses"]
```

## 2. Key Formulas, Design Criteria & Comparison Table

Governing IS 456 / IS 1343 design equations:

$$P_u = 0.4 f_{ck} A_c + 0.67 f_y A_{sc}, \qquad A_{\text{footing}} = \frac{1.1 P_{\text{service}}}{q_{\text{allow}}}$$

$$\sigma_{\text{top, bot}} = \frac{P}{A} \mp \frac{Pe}{Z} \pm \frac{M}{Z}, \qquad M_{\text{ret}} : \text{FOS}_{\text{OT}} \ge 1.4, \; \text{FOS}_{\text{sl}} \ge 1.4$$

| Structural Member | Critical Design Check | IS Code Provision / Limit |
|---|---|---|
| Short RC Column | Minimum eccentricity $e_{\min}$ | $\max(l/500 + D/30, 20\text{ mm})$ |
| RC Column Steel | Longitudinal bar limits | $0.8\% \le A_{sc}/A_g \le 6\%$ ($4\%$ lap) |
| Isolated Footing | Two-way punching perimeter | At $d/2$ from column face ($\tau_{c,\text{punch}} = 0.25\sqrt{f_{ck}} k_s$) |
| Cantilever Retaining Wall | No-tension base condition | Resultant within middle third ($e \le B/6$) |
| Prestressed Beam | Total prestress losses | $\approx 15\text{–}20\%$ (pre), $12\text{–}15\%$ (post) |

Staircases are designed as inclined slabs using horizontal going projection ($l_{\text{eff}}$), checking dead weight of waist slab plus triangular steps.

## 3. Original Worked Examples & Numericals

### Numerical 1: Short Axially Loaded RC Column
**Problem:** Design longitudinal reinforcement for a $350\text{ mm} \times 450\text{ mm}$ short column carrying factored axial load $P_u = 1800\text{ kN}$ using M25 concrete and Fe415 steel (assuming $e_{\min} \le 0.05D$).

**Solution:**
1. Gross area $A_g = 350 \times 450 = 157{,}500\text{ mm}^2$ and $A_c = A_g - A_{sc}$.
2. Apply IS 456 Cl. 39.3:
   $$1.8 \times 10^6 = 0.4(25)(157{,}500 - A_{sc}) + 0.67(415)A_{sc}$$
   $$1.8 \times 10^6 = 1{,}575{,}000 + 268.05 A_{sc} \implies A_{sc} = 839.4\text{ mm}^2$$
3. Minimum steel check:
   $$A_{sc,\min} = 0.008 \times 157{,}500 = 1260\text{ mm}^2 > 839.4\text{ mm}^2$$
   Minimum steel governs. Provide $4\text{–}22\text{ mm }\phi$ bars ($A_{sc} = 1520\text{ mm}^2$).

### Numerical 2: Extreme Fiber Stresses in a Prestressed Beam
**Problem:** A simply supported rectangular PSC beam ($300\text{ mm} \times 600\text{ mm}$) carries a prestressing force $P = 900\text{ kN}$ at eccentricity $e = 100\text{ mm}$ below the centroid. If total external midspan moment is $M = 180\text{ kN}\cdot\text{m}$, find the extreme fiber stresses.

**Solution:**
1. Section properties:
   $$A = 300 \times 600 = 1.8 \times 10^5\text{ mm}^2, \qquad Z = \frac{300 \times 600^2}{6} = 1.8 \times 10^7\text{ mm}^3$$
2. Stress components (compression positive):
   $$\frac{P}{A} = +5.0\text{ MPa}, \qquad \frac{Pe}{Z} = \frac{900 \times 10^3 \times 100}{1.8 \times 10^7} = 5.0\text{ MPa}, \qquad \frac{M}{Z} = \frac{180 \times 10^6}{1.8 \times 10^7} = 10.0\text{ MPa}$$
3. Resultant stresses:
   $$\sigma_{\text{top}} = +5.0 - 5.0 + 10.0 = +10.0\text{ MPa (comp)}, \quad \sigma_{\text{bot}} = +5.0 + 5.0 - 10.0 = 0\text{ MPa}$$

## 4. Quick Revision Summary — Exam Pitfalls & Practice Problems

- **Service vs. factored loads in footings:** Use **service** load (plus $10\%$ self-weight) to size footing area from SBC, then switch to **factored** soil pressure $q_u$ for bending and shear design.
- **Elastic shortening loss:** Pre-tensioned members suffer full elastic shortening loss; simultaneously tensioned post-tensioned tendons experience zero elastic shortening loss.
- **Helical column boost:** Helical reinforcement allows a $5\%$ increase in $P_u$ only when helix volumetric ratio satisfies IS 456 Cl. 39.4.1.
- **One-way vs. two-way footing shear:** One-way shear is checked at distance $d$ from the column face; two-way punching is checked at $d/2$.

**Practice Problems:**
1. Find the minimum eccentricity $e_{\min}$ for a $400\text{ mm}$ square column of unsupported length $3.6\text{ m}$. *(Ans: $20.53\text{ mm}$)*
2. Size a square footing carrying $1200\text{ kN}$ service load on soil with SBC $200\text{ kN/m}^2$ (add $10\%$ self-weight). *(Ans: $2.57\text{ m} \to 2.6\text{ m} \times 2.6\text{ m}$)*
3. What is the maximum permissible spacing of lateral ties for a $300\text{ mm}$ column with $16\text{ mm}$ main bars? *(Ans: $\min(300, 16\times 16, 300) = 256\text{ mm}$)*
4. Name the six classic losses of prestress in post-tensioned concrete. *(Ans: Friction, anchorage slip, elastic shortening (if sequential), creep, shrinkage, steel relaxation)*

## 5. References & Further Reading

- [Bureau of Indian Standards — IS 456 & IS 1343](https://www.bis.gov.in/)
- [NPTEL Prestressed Concrete Structures — IIT Madras](https://nptel.ac.in/courses/105106117)
- [Engineering LibreTexts — Structural & Foundation Engineering](https://eng.libretexts.org/Bookshelves/Civil_Engineering)
- [National Digital Library of India (NDLI)](https://ndl.iitkgp.ac.in/)
