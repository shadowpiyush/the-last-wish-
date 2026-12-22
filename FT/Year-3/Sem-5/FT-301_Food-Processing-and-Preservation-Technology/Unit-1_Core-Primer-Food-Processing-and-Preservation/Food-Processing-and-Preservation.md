# Food Processing and Preservation Technology

> **Course Metadata**
> - **Program:** B.Tech — Food Technology (`FT`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `FT-301` — Food Processing & Preservation Technology
> - **Unit:** Unit 1 — Core Primer Food Processing and Preservation
> - **Topic:** Pasteurization, canning, freezing, drying, extrusion, hurdle technology, MAP packaging
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Preservation extends shelf life by destroying microbes or slowing biochemical decay while safeguarding flavor, color, and nutrients. **Pasteurization** targets vegetative pathogens (*Coxiella burnetii*, *Mycobacterium tuberculosis*) in acid/milk matrices without achieving commercial sterility: LTLT ($63^\circ\text{C}/30\text{ min}$), HTST ($72^\circ\text{C}/15\text{ s}$), or UHT ($135$–$150^\circ\text{C}/2$–$5\text{ s}$). **Canning** seals food hermetically and applies retort heat ($>121^\circ\text{C}$ for low-acid foods) to eliminate spores.

| Method | Primary Preservation Mechanism | Typical Product / Trade-off |
| :--- | :--- | :--- |
| Freezing ($-18^\circ\text{C}$) | Ice crystallization lowers $a_w$ & kinetics | Rapid blast/IQF avoids large damaging ice crystals |
| Spray / Freeze drying | Moisture removal ($a_w < 0.3$) | Milk powder, instant coffee; freeze drying preserves aroma |
| Extrusion cooking | High shear, pressure, short heat (HTST) | Snacks, textured soy protein; starch gelatinization |
| Hurdle technology | Combined mild stresses (pH + $a_w$ + chill) | Preserves fresh-like quality at lower severity |
| MAP packaging | Replaced headspace ($\text{N}_2$, $\text{CO}_2$, low $\text{O}_2$) | Delays respiration, mold & oxidation in meat/produce |

```mermaid
flowchart LR
    P["Fresh Food"] --> H1["Mild Heat / Blanching"]
    H1 --> H2["pH / aw Reduction"]
    H2 --> H3["MAP Gas Flush + Chill (<= 4 C)"]
    H3 --> S["Extended Shelf Life (Hurdle Effect)"]
```

In **Modified Atmosphere Packaging (MAP)**, $\text{CO}_2$ inhibits aerobic bacteria and molds (by acidifying cell interiors), $\text{N}_2$ acts as an inert filler preventing pack collapse, and reduced $\text{O}_2$ slows lipid rancidity and produce respiration—though complete anoxia risks *C. botulinum* growth if temperature abuse occurs.

## 2. Standard Formulas, Pathways & Relations

- **Plank's equation for freezing time** of a food item (thickness/diameter $a$):
  $$t_f = \frac{\rho L_f}{T_f - T_a}\left(\frac{Pa}{h} + \frac{Ra^2}{k}\right)$$
  Geometry factors: infinite slab ($P = 1/2, R = 1/8$), infinite cylinder ($P = 1/4, R = 1/16$), sphere ($P = 1/6, R = 1/24$).
- **Thermal equivalence for pasteurization:**
  $$t_2 = t_1 \times 10^{(T_1 - T_2)/z}$$
- **Dehydration moisture ratio (dry basis $X$):**
  $$X = \frac{m_{\text{water}}}{m_{\text{dry solid}}}, \qquad \text{MR} = \frac{X_t - X_e}{X_0 - X_e}$$
- **Constant-rate drying time:** $t_c = \frac{m_s(X_0 - X_c)}{R_c A}$

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Freezing Time via Plank's Equation
A food slab ($a = 0.04\text{ m}$) with $\rho = 1000\text{ kg/m}^3$, latent heat $L_f = 2.5\times 10^5\text{ J/kg}$, freezing point $T_f = -1^\circ\text{C}$, and thermal conductivity $k = 1.6\text{ W/(m}\cdot\text{K)}$ freezes in an air blast at $T_a = -26^\circ\text{C}$ with $h = 50\text{ W/(m}^2\cdot\text{K)}$. Estimate freezing time.

**Solution:**
For a slab, $P = 0.5$ and $R = 0.125$, with $\Delta T = -1 - (-26) = 25\text{ K}$:
$$t_f = \frac{1000 \times 2.5\times 10^5}{25}\left(\frac{0.5 \times 0.04}{50} + \frac{0.125 \times 0.04^2}{1.6}\right)$$
$$t_f = (1.0\times 10^7)(4.0\times 10^{-4} + 1.25\times 10^{-4}) = 5250\text{ s} = 87.5\text{ min}$$

### Worked Example 2 — HTST Pasteurization Time Scaling
Milk pasteurization requires $15\text{ s}$ at $72^\circ\text{C}$. If the target pathogen has $z = 4.5^\circ\text{C}$, calculate the equivalent holding time at $76.5^\circ\text{C}$.

**Solution:**
$$t_2 = 15 \times 10^{(72 - 76.5)/4.5} = 15 \times 10^{-1} = 1.5\text{ s}$$

### Practice Questions
1. Explain why fast freezing (blast/cryogenic) preserves meat and berry texture better than slow domestic freezing.
2. Describe the physical distinction between the constant-rate drying period and the falling-rate drying period.
3. Why does HTST/UHT processing yield better vitamin retention and flavor than batch retort sterilization for equivalent microbial lethality?
4. State the role of each gas ($\text{O}_2$, $\text{CO}_2$, $\text{N}_2$) in MAP of fresh red meat versus fresh-cut leafy greens.

## 4. Quick Revision Summary

- **Alkaline phosphatase** inactivation confirms proper milk pasteurization; **peroxidase** inactivation confirms adequate vegetable blanching.
- Hurdle synergy exploits microbial energy exhaustion when cells fight simultaneous mild stresses (temperature, pH, $a_w$, preservatives, competitive flora).
- **Exam Pitfall:** Substituting diameter instead of thickness/characteristic length or using wrong $P, R$ shape factors in Plank's equation.
- **Exam Pitfall:** Assuming Plank's equation includes sensible heat removal above $T_f$ or subcooling below $T_f$; it computes **phase-change freezing time only**.

## 5. References & Further Reading

- [NPTEL — Food Processing and Preservation](https://nptel.ac.in/)
- [OpenStax Microbiology — Controlling Microbial Growth](https://openstax.org/books/microbiology/pages/13-introduction)
- [MIT OpenCourseWare — Heat & Mass Transfer Principles](https://ocw.mit.edu/)
- [NCBI Bookshelf — Food Preservation Technologies](https://www.ncbi.nlm.nih.gov/books/)
