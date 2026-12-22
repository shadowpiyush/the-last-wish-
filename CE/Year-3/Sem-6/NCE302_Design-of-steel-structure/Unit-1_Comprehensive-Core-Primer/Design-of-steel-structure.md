# Design of Steel Structures (`NCE302`)

> **Course Metadata**
> - **Program:** B.Tech — Civil Engineering (`CE`)
> - **Year / Semester:** Year 3, Semester 6
> - **Subject:** `NCE302` — Design of steel structure
> - **Unit:** Comprehensive Core Primer
> - **Topic:** IS 800:2007 LSM, Bolted/Welded Connections, Tension/Compression, Beams, Plate Girders, Trusses
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Visual Overview

IS 800:2007 governs limit-state steel design using partial safety factors $\gamma_{m0} = 1.10$ (yielding/buckling), $\gamma_{m1} = 1.25$ (ultimate tensile rupture), and $\gamma_{mb} = \gamma_{mw} = 1.25$ (shop bolts/welds). Steel cross-sections are classified as Plastic, Compact, Semi-compact, or Slender based on local plate buckling limits. Connections (HSFG/bearing bolts and fillet/butt welds) safely transfer axial and moment forces. Flexural members guard against lateral-torsional buckling (LTB), while deep plate girders employ thin webs with transverse/longitudinal stiffeners to harness tension-field shear capacity.

```mermaid
flowchart LR
    A["IS 800:2007 LSM Design"] --> B["Connections: Bolts & Welds"]
    A --> C["Tension: Yield, Rupture, Block Shear"]
    A --> D["Compression: Buckling Curves a-d"]
    A --> E["Flexure: Beams & Plate Girders"]
    E --> F["LTB Check + Web Stiffeners"]
```

## 2. Key Formulas, Design Criteria & Comparison Table

Governing IS 800:2007 strength equations:

$$V_{dsb} = \frac{f_{ub}(n_n A_{nb} + n_s A_{sb})}{\sqrt{3}\,\gamma_{mb}}, \qquad V_{dpb} = \frac{2.5 k_b d t f_u}{\gamma_{mb}}, \qquad P_{dw} = L_w t_t \frac{f_u}{\sqrt{3}\,\gamma_{mw}}$$

$$T_{dg} = \frac{A_g f_y}{\gamma_{m0}}, \qquad T_{dn} = \frac{0.9 A_n f_u}{\gamma_{m1}}, \qquad P_d = A_e f_{cd}, \qquad M_d = \beta_b Z_p \frac{f_y}{\gamma_{m0}}$$

| Member / Check | Limiting Criterion / Code Value | Remarks |
|---|---|---|
| Minimum Bolt Pitch | $2.5 d$ | Edge distance $\ge 1.5 d_0$ (rolled), $1.7 d_0$ (hand) |
| Fillet Weld Throat | $t_t = K \cdot s$ ($K = 0.7$ for $60^\circ\text{–}90^\circ$) | Field weld $\gamma_{mw} = 1.50$ |
| Max Slenderness ($\lambda$) | $180$ (dead+live comp); $250$ (wind comp) | $400$ (tension member, no reversal) |
| Section Classification | $\beta_b = 1.0$ (plastic/compact), $Z_e/Z_p$ (semi-compact) | Local buckling governs slender |
| Plate Girder Stiffeners | Web $d/t_w > 67\varepsilon$ (un-stiffened check) | End panel resists shear/anchorage |

Note: For Fe410 steel, $f_y = 250\text{ MPa}$, $f_u = 410\text{ MPa}$, and $\varepsilon = \sqrt{250/f_y} = 1.0$.

## 3. Original Worked Examples & Numericals

### Numerical 1: Bearing-Type Bolted Lap Joint
**Problem:** Design the number of M20 bolts (property class 4.6: $f_{ub} = 400\text{ MPa}$) in a single-shear lap joint joining two $10\text{ mm}$ Fe410 plates ($f_u = 410\text{ MPa}$) to resist factored tension $P_u = 180\text{ kN}$. Assume threads lie in the shear plane and $k_b = 0.5$.

**Solution:**
1. Shear capacity of one M20 bolt ($A_{nb} = 245\text{ mm}^2$, $\gamma_{mb} = 1.25$):
   $$V_{dsb} = \frac{400 \times 245}{\sqrt{3} \times 1.25} = 45.26\text{ kN}$$
2. Bearing capacity on one $10\text{ mm}$ plate:
   $$V_{dpb} = \frac{2.5 \times 0.5 \times 20 \times 10 \times 410}{1.25} = 82.0\text{ kN}$$
3. Bolt value $= \min(45.26, 82.0) = 45.26\text{ kN}$ (shear governs).
4. Number of bolts required:
   $$n = \frac{180}{45.26} = 3.98 \implies \text{Provide } 4\text{ M20 bolts}$$

### Numerical 2: Design Capacity of a Fillet Weld
**Problem:** Compute the design shear capacity of a $6\text{ mm}$ shop fillet weld of effective length $L_w = 200\text{ mm}$ joining Fe410 plates ($f_u = 410\text{ MPa}$, $\gamma_{mw} = 1.25$).

**Solution:**
1. Effective throat thickness ($90^\circ$ fusion faces):
   $$t_t = 0.7 \times 6 = 4.2\text{ mm}$$
2. Design shear strength of weld:
   $$f_{wd} = \frac{410}{\sqrt{3} \times 1.25} = 189.37\text{ MPa}$$
3. Total weld capacity:
   $$P_{dw} = L_w \cdot t_t \cdot f_{wd} = 200 \times 4.2 \times 189.37 = 159.07\text{ kN}$$

## 4. Quick Revision Summary — Exam Pitfalls & Practice Problems

- **Shop vs. site weld factor:** Site welds use $\gamma_{mw} = 1.50$ instead of $1.25$, reducing design strength by $16.7\%$.
- **Block shear check:** Never forget block shear failure on bolted/welded angle tension members; always take $\min(T_{db1}, T_{db2})$.
- **Gross vs. net bolt area:** Shank shear uses gross area $A_{sb} = \pi d^2/4$; threaded shear uses $A_{nb} = 0.78 A_{sb}$.
- **Minimum plate girder web thickness:** Thin webs save steel weight but require intermediate vertical stiffeners to avoid shear buckling and oil-canning.

**Practice Problems:**
1. Find the gross section yielding capacity $T_{dg}$ of an ISA $100 \times 100 \times 10$ ($A_g = 1903\text{ mm}^2$) in Fe410 steel. *(Ans: $432.5\text{ kN}$)*
2. What is the minimum pitch and edge distance for M22 bolts (standard hole $d_0 = 24\text{ mm}$, machine cut)? *(Ans: Pitch $55\text{ mm}$, edge $36\text{ mm}$)*
3. Find the maximum permissible design shear stress $\tau_{vd}$ in a compact Fe410 beam web. *(Ans: $131.2\text{ MPa}$)*
4. Why is a *laced* or *battened* built-up column preferred over a solid section for wide spacing? *(Ans: Maximizes radius of gyration $r_{\min}$ with minimum steel area)*

## 5. References & Further Reading

- [Bureau of Indian Standards — IS 800:2007](https://www.bis.gov.in/)
- [NPTEL Design of Steel Structures — IIT Kanpur](https://nptel.ac.in/courses/105104160)
- [Engineering LibreTexts — Steel Design](https://eng.libretexts.org/Bookshelves/Civil_Engineering)
- [National Digital Library of India (NDLI)](https://ndl.iitkgp.ac.in/)
