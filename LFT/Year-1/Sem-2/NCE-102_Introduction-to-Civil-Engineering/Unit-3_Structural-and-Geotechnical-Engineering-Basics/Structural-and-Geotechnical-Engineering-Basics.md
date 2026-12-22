# Structural and Geotechnical Engineering Basics

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `NCE-102` — Introduction to Civil Engineering
> - **Unit:** Unit 3 — Structural and Geotechnical Engineering Basics
> - **Topic:** Loads, stress-strain, beams/columns/slabs, RCC vs PSC, soil phase relations, Atterberg limits, bearing capacity, shallow vs deep foundations
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A building safely transfers gravity and lateral loads down a continuous **load path**: slabs collect floor loads and pass them to beams, beams bend and transfer shear to columns, columns carry axial compression into footings, and **soil** absorbs the pressure below ground. **Structural loads** include **dead loads** (permanent self-weight), **live loads** (movable occupants/furniture), **wind loads**, and **seismic loads**.

Inside any structural member, applied loads create internal **stress** ($\sigma$, intensity of force per unit area) and **strain** ($\varepsilon$, fractional deformation). Within the elastic limit, **Hooke's law** links stress linearly to strain via Young's modulus ($E$). Ductile materials like mild steel display pronounced yielding before necking and fracture, giving visible warning before collapse.

| Concrete System | How Tension Is Controlled | Span & Cracking Behavior | Typical Use |
| :--- | :--- | :--- | :--- |
| **RCC (Reinforced Cement Concrete)** | Embedded steel bars carry tension *after* hairline cracking | Moderate spans, heavier sections | Residential slabs, beams, columns, footings |
| **PSC (Prestressed Concrete)** | High-tensile tendons compress concrete *before* service loading | Long slender spans, minimal cracking | Highway bridge girders, flyovers, silos |

**Geotechnical engineering** treats soil as a **three-phase system**: solid mineral grains, pore water, and pore air. Ratios among their weights and volumes (void ratio, porosity, water content, saturation) control compressibility and shear strength. For fine-grained cohesive soils (silts/clays), **Atterberg limits** pinpoint consistency changes with water content: **Shrinkage Limit ($w_s$)**, **Plastic Limit ($w_p$)**, and **Liquid Limit ($w_l$)**.

```mermaid
flowchart LR
    A["Solid State"] -->|"Shrinkage Limit (w_s)"| B["Semi-Solid"]
    B -->|"Plastic Limit (w_p)"| C["Plastic State (Moldable)"]
    C -->|"Liquid Limit (w_l)"| D["Liquid State (Flows)"]
```

**Bearing capacity** is the maximum pressure soil can safely sustain without shear failure or excessive settlement. **Shallow foundations** (isolated/combined footings, rafts/mats where depth $D_f \le B$) suit firm near-surface strata. **Deep foundations** (driven or bored piles, caissons where $D_f > B$) bypass weak upper layers to transfer heavy loads to rock or dense sand below.

## 2. Standard Formulas & Governing Relations

- **Normal stress, strain, Hooke's law, and axial elongation:**
  $$\sigma = \frac{P}{A}, \qquad \varepsilon = \frac{\Delta L}{L}, \qquad E = \frac{\sigma}{\varepsilon}, \qquad \Delta L = \frac{PL}{AE}$$
- **Factor of safety (FoS):**
  $$\text{FoS} = \frac{\text{Yield or Ultimate Stress}}{\text{Working / Allowable Stress}}$$
- **Basic soil three-phase relations ($V = V_s + V_w + V_a$, $V_v = V_w + V_a$):**
  $$e = \frac{V_v}{V_s}, \qquad n = \frac{V_v}{V} = \frac{e}{1+e}, \qquad S_r = \frac{V_w}{V_v}, \qquad w = \frac{W_w}{W_s}$$
  $$S_r \cdot e = w \cdot G_s, \qquad \gamma_d = \frac{\gamma_{\text{bulk}}}{1 + w}$$
- **Plasticity Index (PI) and safe bearing capacity (SBC):**
  $$\text{PI} = w_l - w_p, \qquad q_{\text{safe}} = \frac{q_u}{\text{FoS}}, \qquad A_{\text{footing}} = \frac{P_{\text{service}}}{q_{\text{safe}}}$$

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Axial Stress & Footing Area Sizing
A square RCC column transmits a service load of $900\text{ kN}$ (including self-weight estimate) onto soil with safe bearing capacity $q_{\text{safe}} = 180\text{ kN/m}^2$. Find the minimum square isolated footing dimension $B$. Also calculate axial shortening of a $3\text{ m}$ steel bar ($A = 1200\text{ mm}^2, E = 200\text{ GPa}$) under a tensile pull of $180\text{ kN}$.

**Solution:**
- Required footing area:
  $$A_{\text{req}} = \frac{900}{180} = 5.0\text{ m}^2 \implies B = \sqrt{5.0} \approx 2.24\text{ m} \quad (\text{provide } 2.25\text{ m} \times 2.25\text{ m})$$
- Steel bar elongation:
  $$\Delta L = \frac{PL}{AE} = \frac{(180 \times 10^3\text{ N})(3000\text{ mm})}{(1200\text{ mm}^2)(200 \times 10^3\text{ N/mm}^2)} = 2.25\text{ mm}$$

### Worked Example 2 — Soil Phase Relationship & Plasticity Index
A saturated clay sample ($S_r = 1$) has natural water content $w = 34\%$ and specific gravity of solids $G_s = 2.70$. Its liquid limit is $56\%$ and plastic limit is $24\%$. Compute void ratio $e$, porosity $n$, and Plasticity Index $\text{PI}$.

**Solution:**
Using $S_r e = w G_s$ with $S_r = 1$:
$$e = 0.34 \times 2.70 = 0.918$$
$$n = \frac{e}{1 + e} = \frac{0.918}{1.918} \approx 0.479 \;(47.9\%)$$
$$\text{PI} = w_l - w_p = 56\% - 24\% = 32\%$$
High PI ($> 17\%$) classifies this clay as **high plasticity**.

### Practice Questions
1. Explain the difference between a **one-way slab** and a **two-way slab** based on the aspect ratio $L_y / L_x$ ($\ge 2$ vs. $< 2$).
2. Why does prestressed concrete allow much longer highway bridge spans than ordinary RCC?
3. Differentiate between **bulk unit weight**, **dry unit weight**, and **saturated unit weight** of soil.
4. Distinguish between **end-bearing piles** and **friction piles** in deep foundation engineering.
5. Sketch a typical stress-strain curve for mild steel and label: proportional limit, yield point, ultimate strength, and fracture point.

## 4. Quick Revision Summary

- Void ratio $e$ uses volume of solids $V_s$ in the denominator (can exceed $1$); porosity $n$ uses total volume $V$ (always $< 100\%$).
- Fully saturated soil means $S_r = 100\%$; completely dry soil means $S_r = 0\%$.
- **Common Exam Pitfalls:**
  - Dividing by **gross** vs. **net** safe bearing capacity inconsistently when ignoring footing/backfill weight.
  - Using percentages directly inside $S_r e = w G_s$ (always write both $S_r$ and $w$ as decimals, e.g., $0.34$, not $34$).
  - Confusing **beams** (primary bending/shear) with **columns** (primary axial compression & buckling).
  - Mixing units in $\Delta L = PL/(AE)$ — keep everything in $\text{N}$ and $\text{mm}$ ($1\text{ GPa} = 10^3\text{ N/mm}^2$).

## 5. References & Further Reading

- Bureau of Indian Standards (BIS) — *IS 456 (RCC), IS 875 (Loads), IS 1893 (Seismic), IS 1904 (Foundations)*: https://www.bis.gov.in
- NPTEL — *Structural Analysis & Geotechnical Engineering Basics*: https://nptel.ac.in
- Engineering LibreTexts — *Mechanics of Materials & Soil Mechanics*: https://eng.libretexts.org
- MIT OpenCourseWare — *Civil & Structural Engineering*: https://ocw.mit.edu
- National Digital Library of India — *Geotechnical & RCC References*: https://ndl.iitkgp.ac.in
