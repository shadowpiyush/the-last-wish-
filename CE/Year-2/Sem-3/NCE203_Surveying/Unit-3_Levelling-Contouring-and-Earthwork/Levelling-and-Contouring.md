# Unit 3: Levelling, Contouring and Earthwork

> **Course Metadata**
> - **Program:** B.Tech — Civil Engineering (`CE`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NCE203` — Surveying
> - **Unit:** Unit 3 — Levelling Contouring and Earthwork
> - **Topic:** HI & Rise-Fall methods, curvature & refraction, contour properties, Simpson/Trapezoidal volumes
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

**Levelling** establishes relative vertical elevations (Reduced Levels, RL) above a common datum (usually Mean Sea Level). **Contouring** maps equal-elevation lines to visualize terrain relief, enabling volume calculations for roads, canals, and reservoirs.

```mermaid
flowchart TD
    A["Vertical Control & Terrain Modelling"] --> B["Levelling Methods"]
    A --> C["Contouring"]
    A --> D["Area & Earthwork Volume"]
    B --> B1["Height of Instrument (HI) — rapid, weak IS check"]
    B --> B2["Rise & Fall — checks every BS, IS, FS"]
    C --> C1["Uniform spacing = uniform slope; Close = steep"]
    C --> C2["Closed high inside = hill; low inside = pond"]
    D --> D1["Trapezoidal (linear) vs Simpson's 1/3 (parabolic)"]
```

### Contour Properties & Key Field Checks

| Property / Term | Interpretation | Engineering Application |
| :--- | :--- | :--- |
| **Closely Spaced Contours** | Steep terrain slope | Retaining walls, switchbacks, steep drainage chutes |
| **Widely Spaced / Parallel** | Flat / uniform gentle grade | Ideal alignment corridors, highway grading |
| **V-Shape Crossing** | Points *uphill* for valleys/streams; points *downhill* for ridges/spurs | Culvert siting, watershed delineation |
| **Crossing Contours** | Impossible on normal terrain (exception: **vertical cliff** or **overhanging cave**) | Flags interpolation or plotting blunders |
| **Two-Peg Test** | Tests whether line of collimation is parallel to bubble tube axis | Mandatory periodic check on dumpy/auto levels |
| **Reciprocal Levelling** | Two-bank simultaneous sights across wide rivers | Cancels collimation, curvature, and refraction errors |

---

## 2. Standard Formulas & Governing Relations

### Level Book Reductions & Arithmetic Checks

- **Height of Instrument (HI) Method:**
  $$\text{HI} = \text{RL}_{\text{BM}} + \text{BS} \qquad \text{RL}_{\text{next}} = \text{HI} - (\text{IS or FS})$$
  *Check:* $\sum \text{BS} - \sum \text{FS} = \text{Last RL} - \text{First RL}$.
- **Rise & Fall Method:**
  $$\Delta = \text{Previous Reading} - \text{Current Reading}\quad (+\text{Rise},\ -\text{Fall})$$
  *Check:* $\sum \text{BS} - \sum \text{FS} = \sum \text{Rise} - \sum \text{Fall} = \text{Last RL} - \text{First RL}$.

### Curvature, Refraction & Combined Corrections ($d$ in km)

$$C_c = -\frac{d^2}{2R_e} = -0.0785\,d^2\ (\text{m}) \qquad C_r = +\frac{1}{7}|C_c| = +0.0112\,d^2\ (\text{m})$$

$$C_{\text{comb}} = C_c + C_r = -0.0673\,d^2\ (\text{m})$$

### Earthwork Volume from Cross-Sectional Areas ($d$ = equal interval)

- **Trapezoidal Rule (any $n$ sections):**
  $$V_T = d\left[\frac{A_1 + A_n}{2} + A_2 + A_3 + \dots + A_{n-1}\right]$$
- **Simpson's 1/3 Rule (odd number of sections / even intervals):**
  $$V_S = \frac{d}{3}\left[(A_1 + A_n) + 4(A_2 + A_4 + \dots) + 2(A_3 + A_5 + \dots)\right]$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: Rise-and-Fall Level Book Reduction
Complete the level book below starting from BM at Station 1 ($\text{RL} = 100.000\text{ m}$) and perform the arithmetic check.

| Stn | BS | IS | FS | Rise (+) | Fall (−) | RL (m) | Remarks |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | 1.425 | — | — | — | — | 100.000 | BM |
| 2 | — | 1.965 | — | — | 0.540 | 99.460 | — |
| 3 | 0.895 | — | 2.310 | — | 0.345 | 99.115 | CP |
| 4 | — | 0.640 | — | 0.255 | — | 99.370 | — |
| 5 | — | — | 1.185 | — | 0.545 | 98.825 | End |

**Step Calculations:**
- Stn 1 $\to$ 2: $1.425 - 1.965 = -0.540$ (Fall) $\implies \text{RL} = 99.460\text{ m}$
- Stn 2 $\to$ 3: $1.965 - 2.310 = -0.345$ (Fall) $\implies \text{RL} = 99.115\text{ m}$
- Stn 3 $\to$ 4: $0.895 - 0.640 = +0.255$ (Rise) $\implies \text{RL} = 99.370\text{ m}$
- Stn 4 $\to$ 5: $0.640 - 1.185 = -0.545$ (Fall) $\implies \text{RL} = 98.825\text{ m}$

**Arithmetic Check:**
- $\sum \text{BS} - \sum \text{FS} = (1.425 + 0.895) - (2.310 + 1.185) = 2.320 - 3.495 = -1.175\text{ m}$
- $\sum \text{Rise} - \sum \text{Fall} = 0.255 - (0.540 + 0.345 + 0.545) = 0.255 - 1.430 = -1.175\text{ m}$
- $\text{Last RL} - \text{First RL} = 98.825 - 100.000 = -1.175\text{ m}$ (**Checks OK**)

### Worked Example 2: Curvature-Refraction & Earthwork Volume
(a) A staff reading taken at $2.0\text{ km}$ is $2.850\text{ m}$. Find the true staff reading corrected for curvature and refraction.
(b) Five highway cross-sections spaced $20\text{ m}$ apart have areas $18,\ 24,\ 30,\ 22,\ 16\text{ m}^2$. Compute earthwork volume by Simpson's rule and compare with Trapezoidal rule.

**Solution:**
- **(a)** $C_{\text{comb}} = -0.0673 \times (2.0)^2 = -0.269\text{ m}$.
  True staff reading $= 2.850 - 0.269 = \mathbf{2.581\text{ m}}$.
- **(b)** Simpson's rule (5 sections = even number of intervals):
  $$V_S = \frac{20}{3}\left[(18+16) + 4(24+22) + 2(30)\right] = \frac{20}{3}(34 + 184 + 60) = \mathbf{1853.33\text{ m}^3}$$
  Trapezoidal rule:
  $$V_T = 20\left[\frac{18+16}{2} + 24 + 30 + 22\right] = 20(17 + 76) = \mathbf{1860.00\text{ m}^3}$$

### Practice Questions
1. Explain why balancing backsight and foresight distances eliminates collimation, curvature, and refraction errors automatically.
2. State the distinction between **contour interval** and **horizontal equivalent**, and list three factors governing contour interval selection.
3. Describe the **prismoidal correction** and explain why Simpson's rule matches prismoidal volume for three cross-sections.
4. Outline the steps to locate a **zero-cut/zero-fill** grade contour for a proposed canal bed slope.

---

## 4. Quick Revision Summary

- **Change Point (CP) rule:** Always record both FS (from old instrument setup) and BS (from new setup) on the **same row**.
- **Rise-and-Fall advantage:** Verifies *every* intermediate sight (IS), whereas HI only checks turning points mathematically.
- **Distance to visible horizon:** $d = \sqrt{h / 0.0673} \approx 3.855\sqrt{h}$ ($d$ in km, height $h$ in m).
- **Common Exam Pitfalls:**
  - Applying Simpson's 1/3 rule to an *even* number of cross-sections (requires odd sections; apply trapezoidal rule to the final residual bay).
  - Adding $+0.0673d^2$ instead of subtracting it from an observed staff reading.
  - Using meters instead of **kilometers** inside $-0.0673d^2$.

---

## 5. References & Further Reading

- [NPTEL Civil Engineering Courses](https://nptel.ac.in) — Levelling, Contouring, and Earthwork Computation.
- [MIT OpenCourseWare](https://ocw.mit.edu) — Engineering surveying and terrain analysis modules.
- [Bureau of Indian Standards (BIS)](https://www.bis.gov.in) — IS 1779 (Levelling Staff) and IS 962 (Architectural/Surveying Codes).
- [National Digital Library of India](https://ndl.iitkgp.ac.in) — Reference texts on differential levelling and earthwork.
