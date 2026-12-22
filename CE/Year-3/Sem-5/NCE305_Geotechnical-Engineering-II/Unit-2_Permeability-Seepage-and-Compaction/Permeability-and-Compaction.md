# Unit 2: Permeability, Seepage and Compaction

> **Course Metadata**
> - **Program:** B.Tech — Civil Engineering (`CE`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NCE305` — Geotechnical Engineering-II
> - **Unit:** Unit 2 — Permeability Seepage and Compaction
> - **Topic:** Darcy's law, constant/falling head, effective stress, quick sand, flow nets, Proctor curve, ZAV
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Water movement through interconnected soil pores controls seepage losses, uplift forces, and **effective stress**—the sole stress governing soil strength and deformation. **Compaction** artificially expels air via mechanical energy to raise dry density, shear strength, and impermeability.

```mermaid
flowchart TD
    A["Water & Density Control in Soils"] --> B["Permeability & Seepage"]
    A --> C["Effective Stress Principle"]
    A --> D["Mechanical Compaction"]
    B --> B1["Constant Head (sands/gravels) vs Falling Head (silts/clays)"]
    B --> B2["Flow Nets (orthogonally intersecting equipotential & flow lines)"]
    C --> C1["sigma' = sigma - u; Quick sand occurs when sigma' = 0"]
    D --> D1["Standard vs Modified Proctor -> OMC & MDD below ZAV"]
```

### Key Processes & Soil Water Mechanics

| Topic | Key Characteristic / Equation | Practical Engineering Impact |
| :--- | :--- | :--- |
| **Darcy's Law** | Valid strictly for **laminar** flow ($Re < 1$ in soils); $v = ki$ | Discharge velocity $v$ is superficial; true **seepage velocity** $v_s = v / n > v$ |
| **Stratified Soils** | Parallel flow: $k_{\text{eq,H}} = \frac{\sum k_i H_i}{\sum H_i}$; Normal flow: $k_{\text{eq,V}} = \frac{\sum H_i}{\sum (H_i/k_i)}$ | Always $k_{\text{eq,H}} > k_{\text{eq,V}}$; drainage blankets exploit horizontal conductivity |
| **Quick Sand Condition** | Upward seepage drag balances submerged soil weight ($\sigma' = 0$) | Occurs in fine sands/silts when $i \ge i_c$; prevented by sheet piles or dewatering |
| **Flow Nets (Laplace)** | Two orthogonal curve families forming curvilinear squares | Computes discharge $q$, exit gradient $i_{\text{exit}}$, and pore pressure uplift under dams |
| **Compaction Curve** | Dry unit weight $\gamma_d$ rises to MDD at OMC, then drops | **Dry of OMC:** flocculated, stiffer, more permeable; **Wet of OMC:** dispersed, softer, less permeable |

---

## 2. Standard Formulas & Governing Relations

### Permeability Tests & Seepage Quantity

- **Darcy's Law:** $q = k i A = k \dfrac{\Delta h}{L} A$, where $i$ is hydraulic gradient.
- **Constant Head (Coarse Soils):** $k = \dfrac{Q L}{A h t}$
- **Falling Head (Fine Soils):** $k = 2.303 \dfrac{a L}{A t} \log_{10}\!\left(\dfrac{h_1}{h_2}\right)$
- **Flow Net Discharge (per unit width):** $q = k H \dfrac{N_f}{N_d}$
  where $H$ is total head loss, $N_f$ is number of flow channels, and $N_d$ is number of equipotential drops.

### Effective Stress & Critical Hydraulic Gradient

$$\sigma' = \sigma - u \qquad i_c = \frac{\gamma'}{\gamma_w} = \frac{G_s - 1}{1 + e} \approx 1.0$$

### Compaction & Zero Air Voids (ZAV) Line

$$\gamma_{d,\text{ZAV}} = \frac{G_s \gamma_w}{1 + w G_s} \qquad \gamma_{d,\text{air voids } n_a} = \frac{(1 - n_a)\,G_s \gamma_w}{1 + w G_s}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: Falling Head Permeability & Critical Gradient
A falling head permeameter has standpipe area $a = 1.2\text{ cm}^2$, specimen area $A = 80\text{ cm}^2$, and length $L = 15\text{ cm}$. The head falls from $h_1 = 90\text{ cm}$ to $h_2 = 30\text{ cm}$ in $t = 600\text{ s}$. Find $k$ in $\text{cm/s}$. Also compute the critical hydraulic gradient if $G_s = 2.65$ and $e = 0.65$.

**Solution:**
1. Permeability coefficient:
   $$k = 2.303 \times \frac{1.2 \times 15}{80 \times 600} \times \log_{10}\!\left(\frac{90}{30}\right)$$
   $$k = 2.303 \times 0.000375 \times 0.47712 = \mathbf{4.12 \times 10^{-4}\text{ cm/s}}$$
2. Critical hydraulic gradient for quick sand:
   $$i_c = \frac{G_s - 1}{1 + e} = \frac{2.65 - 1}{1 + 0.65} = \frac{1.65}{1.65} = \mathbf{1.00}$$

### Worked Example 2: Zero Air Voids Density & Saturation
A compacted soil has dry unit weight $\gamma_d = 18.0\text{ kN/m}^3$ at water content $w = 14\%$ with $G_s = 2.70$ ($\gamma_w = 9.81\text{ kN/m}^3$). Compute the theoretical ZAV dry unit weight at this water content and the actual degree of saturation achieved.

**Solution:**
1. Theoretical ZAV dry unit weight ($S = 100\%$):
   $$\gamma_{d,\text{ZAV}} = \frac{2.70 \times 9.81}{1 + (0.14)(2.70)} = \frac{26.487}{1.378} = \mathbf{19.22\text{ kN/m}^3}$$
2. Actual void ratio:
   $$e = \frac{G_s \gamma_w}{\gamma_d} - 1 = \frac{26.487}{18.0} - 1 = 0.4715$$
3. Actual degree of saturation:
   $$S = \frac{w G_s}{e} = \frac{0.14 \times 2.70}{0.4715} = \mathbf{0.802\ (80.2\%)}$$

### Practice Questions
1. Explain why **compaction** and **consolidation** are physically distinct processes with respect to phase expelled, load type, and time duration.
2. State the four core properties of a valid **isotropic flow net** and define **phreatic line** inside an earthen dam.
3. Explain why **increasing compactive effort** (Standard $\to$ Modified Proctor) shifts the peak **upward and to the left** on the $\gamma_d$–$w$ curve.
4. Why is **relative compaction** typically specified as $95$–$98\%$ of MDD in earth embankments rather than $100\%$?

---

## 4. Quick Revision Summary

- **Factor cue on $k$:** Temperature lowers water viscosity $\implies k$ rises as temperature increases; fine clay lowers $k$ by orders of magnitude ($\sim 10^{-7}$–$10^{-9}\text{ cm/s}$).
- **Quick sand myth:** *Quick sand* is not a special sand type—it is a hydraulic **condition** occurring whenever upward gradient reaches $i_c$.
- **Capillary rise:** Capillary water sits under **negative** pore pressure ($u = -h_c\gamma_w$), *increasing* effective stress and giving moist sand apparent cohesion.
- **Common Exam Pitfalls:**
  - Using $\log_e$ with $2.303$ in falling head formula (use either $2.303\log_{10}$ **or** $\ln$, never both!).
  - Mistaking $N_f/N_d$ for $N_d/N_f$ in flow-net discharge $q = kH(N_f/N_d)$.
  - Expecting a real compaction curve to cross the ZAV line (physically impossible—no mechanical roller removes $100\%$ of air!).

---

## 5. References & Further Reading

- [NPTEL Civil Engineering Courses](https://nptel.ac.in) — Soil Permeability, Seepage, Flow Nets, and Compaction.
- [Bureau of Indian Standards (BIS)](https://www.bis.gov.in) — IS 2720 (Pt 7, 8, 17 for Proctor and Permeability Tests).
- [MIT OpenCourseWare](https://ocw.mit.edu) — Seepage and effective stress theory in porous media.
- [Engineering LibreTexts](https://eng.libretexts.org) — Darcy's law, Laplace equation, and laboratory compaction.
