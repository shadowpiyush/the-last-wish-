# Foundry: Patterns, Moulding Sand, Gating, Defects, and Melting Furnaces

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `DME202` — Digital Fabrication Workshop Manufacturing Practices
> - **Unit:** Unit 7 — Foundry
> - **Topic:** Pattern allowances, moulding sand properties, green-sand moulding workflow, gating system & riser, casting defects & remedies, cupola/induction overview
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Foundry (sand casting) pours molten metal into refractory cavities formed by **patterns** (solid, split, match-plate, gated, or sweep). Five **pattern allowances** compensate for real physics: **shrinkage** (positive thermal contraction), **draft** (1°–3° vertical taper for clean withdrawal), **machining** (extra finish stock), **shake/rapping** (small negative offset), and **distortion** (pre-camber for thin U/L-shapes).

**Green sand** (silica + bentonite clay + water + coal dust) demands **permeability** (vents gas), **strength** (resists erosion), **refractoriness** (high melting point), **collapsibility** (avoids hot tears during shrinkage), and **flowability**.

```mermaid
flowchart LR
    A["Ram Drag & Flip<br/>(Parting sand)"] --> B["Align Cope, Sprue & Riser<br/>(Ram & vent)"]
    B --> C["Cut Gates, Place Cores<br/>(Close mould)"]
    C --> D["Pour, Solidify,<br/>Shakeout & Fettling"]
```

**Gating & Riser:** Melt travels via *pouring basin → tapered down-sprue → sprue well → runner → ingate → cavity*. A **riser** stores liquid metal to feed thick sections as they shrink, freezing *after* the casting. **Furnaces:** **Cupola** (coke + limestone flux, low-cost continuous cast iron); **electric induction** (clean, exact alloy/temperature control for steel, iron, Cu/Al).

| Defect | Root Cause | Remedy |
| :--- | :--- | :--- |
| **Blowholes / Pinholes** | Trapped gas / excess moisture | Increase permeability, vent mould |
| **Shrinkage Cavity** | Unfed contraction | Enlarge riser, use chills |
| **Cold Shut / Misrun** | Early freezing / poor flow | Raise pour temp, widen ingates |
| **Sand Wash / Scab** | Low wall strength / fast pour | Ram evenly, check clay ratio |
| **Hot Tears** | Restrained contraction | Improve collapsibility, add fillets |

---

## 2. Standard Formulas, Specifications & Process Walkthrough

**Chvorinov's Rule (Solidification Time):**

$$t_s = C \left(\frac{V}{A}\right)^2$$

Effective feeding requires $(V/A)_{\text{riser}} > (V/A)_{\text{casting}}$ (commonly $M_r \ge 1.2 M_c$).

**Shrinkage Pattern Size:** $L_{\text{pattern}} = L_{\text{finished}}(1 + s)$ (decimal contraction $s$).

**Tapered Sprue Ratio (Avoid Aspiration):** $A_{\text{bottom}} / A_{\text{top}} = \sqrt{h_{\text{top}} / h_{\text{bottom}}}$.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Chvorinov's Rule Riser Check
A 100 mm cube casting solidifies in 180 s. Estimate solidification time for a $\phi 120 \times 120\text{ mm}$ cylindrical riser in the same sand.
- Cube: $V_c = 10^6\text{ mm}^3$, $A_c = 60{,}000\text{ mm}^2 \implies V_c/A_c = 16.67\text{ mm}$.
- Constant: $C = 180 / 16.67^2 \approx 0.648\text{ s/mm}^2$.
- Cylinder ($r=60$, $h=120$): $V_r/A_r = \frac{\pi r^2 h}{2\pi r(h+r)} = 20.0\text{ mm} \implies t_{s,\text{riser}} = 0.648 \times 20^2 \approx 259.2\text{ s}$ (exceeds 180 s, so feeds properly).

### Worked Example 2 — Pattern Diameter Calculation
A cast-iron flange requires 200 mm finished OD with 2.5 mm radial machining allowance per side and 1.2% linear shrinkage.
- After machining allowance: $200 + 2(2.5) = 205\text{ mm}$.
- Pattern OD: $205 \times (1 + 0.012) = 207.46\text{ mm}$.

### Practice Questions
1. Explain why vertical faces on wooden patterns need **draft allowance**.
2. Differentiate **permeability** and **collapsibility** in green sand.
3. Why is limestone charged inside a cupola furnace?
4. Why does a down-sprue taper narrower toward the bottom?

---

## 4. Quick Revision Summary

- **Shrinkage/machining** are positive; **shake** is negative; **draft** prevents wall tear.
- Higher modulus ($V/A$) freezes *last*; risers must exceed casting modulus.
- **Cupola** melts cast iron cheaply; **induction** excels at clean alloy control.
- **Pitfalls:** Adding radial machining allowance once instead of twice for OD; confusing gas-driven blowholes with shrinkage pipes; dropping cylinder end-caps from surface area $A_r$.

---

## 5. References & Further Reading

- NPTEL Casting & Foundry: https://nptel.ac.in
- BIS (IS 210 — Grey Iron Castings): https://www.bis.gov.in
- NDLI Foundry Practice: https://ndl.iitkgp.ac.in
- MIT OpenCourseWare: https://ocw.mit.edu
- WorldCat Foundry References: https://search.worldcat.org
