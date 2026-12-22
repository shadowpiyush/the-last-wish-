# Unit 2: Cement, Aggregates, Admixtures and Mortar

> **Course Metadata**
> - **Program:** B.Tech — Civil Engineering (`CE`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NCE205` — Building Material and Construction
> - **Unit:** Unit 2 — Cement Aggregates Admixtures and Mortar
> - **Topic:** Bogue compounds, hydration, sieve analysis, fineness modulus, w/c ratio, slump, admixtures
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Concrete and mortar derive strength from the exothermic reaction between hydraulic cement and mixing water, binding graded aggregates into a dense composite skeleton.

```mermaid
flowchart LR
    A["Raw Oxides (CaO, SiO2, Al2O3, Fe2O3)"] --> B["Clinker Kiln (~1450 °C)"]
    B --> C["Bogue Compounds (C3S, C2S, C3A, C4AF)"]
    C --> D["+ Gypsum (3-5%) -> Retards Flash Set"]
    D --> E["Hydration -> C-S-H Gel + Ca(OH)2"]
```

### Bogue Compounds & Hydration Characteristics

| Compound | Chemical Formula | Approx. % in OPC | Primary Engineering Role | Heat of Hydration |
| :--- | :--- | :--- | :--- | :--- |
| **Alite ($\text{C}_3\text{S}$)** | $3\text{CaO}\cdot\text{SiO}_2$ | 45–55% | Early strength (1–28 days) | High |
| **Belite ($\text{C}_2\text{S}$)** | $2\text{CaO}\cdot\text{SiO}_2$ | 20–30% | Long-term strength (> 28 days), sulfate resistance | Low |
| **Aluminate ($\text{C}_3\text{A}$)** | $3\text{CaO}\cdot\text{Al}_2\text{O}_3$ | 8–12% | Initial flash set (controlled by gypsum); poor sulfate resistance | Very High |
| **Ferrite ($\text{C}_4\text{AF}$)** | $4\text{CaO}\cdot\text{Al}_2\text{O}_3\cdot\text{Fe}_2\text{O}_3$ | 6–10% | Acts as flux; negligible strength; imparts grey colour | Low–Moderate |

### Cement Tests, Workability & Admixtures

- **Fineness (Blaine / Sieve):** Controls hydration rate; finer cement develops early strength faster but shrinks more.
- **Consistency & Setting (Vicat):** Normal consistency ($P$) is water % giving 33–35 mm penetration from top. Initial setting ($\ge 30\text{ min}$) uses $0.85P$; final setting ($\le 600\text{ min}$) prevents premature disturbance.
- **Soundness (Le Chatelier / Autoclave):** Limits expansion from free lime ($\le 10\text{ mm}$) and magnesia ($\le 0.8\%$).
- **Workability (Slump Test):** Measures vertical drop of fresh concrete cone (height $300\text{ mm}$). Low slump (25–50 mm) suits pavements; medium (50–100 mm) suits slabs/beams; high (> 100 mm) suits congested reinforcement.
- **Chemical Admixtures:** Plasticizers/superplasticizers disperse cement flocs (reducing water demand 15–30%), retarders delay set in hot weather, accelerators boost early strength, and air-entrainers enhance freeze–thaw durability.
- **Mortar:** Cement-sand (1:3 to 1:6) gives high strength and rapid setting; lime-sand offers superior workability and water retention; **gauged mortar** blends cement, lime, and sand to capture both advantages.

---

## 2. Standard Formulas & Governing Relations

### Fineness Modulus (FM)

$$\text{FM} = \frac{\sum_{i=1}^{10} C_i}{100}$$

where $C_i$ is the **cumulative percentage retained** on the standard IS sieves ($80, 40, 20, 10, 4.75, 2.36, 1.18, 0.60, 0.30, 0.15\text{ mm}$). Typical fine sand: $2.2$–$2.6$; medium: $2.6$–$2.9$; coarse: $2.9$–$3.2$.

### Abrams' Water–Cement Ratio Law

$$f_c = \frac{K_1}{K_2^{w/c}}$$

where $f_c$ is the compressive strength of fully compacted concrete, $w/c$ is the free water-to-cement mass ratio, and $K_1, K_2$ are empirical constants dependent on age, cement grade, and curing.

### Bulking of Sand (Volume Change)

$$\text{Bulking (\%)} = \frac{h_{\text{moist}} - h_{\text{dry}}}{h_{\text{dry}}} \times 100$$

Fine sand can bulk up to 20–40% around 4–6% surface moisture because capillary water films push grains apart. Batching by **weight** eliminates this error.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: Fineness Modulus from Sieve Analysis
A $1000\text{ g}$ fine aggregate sample yields the following cumulative percentages retained on IS sieves:

| Sieve (mm) | 4.75 | 2.36 | 1.18 | 0.60 | 0.30 | 0.15 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Cum. % Retained** | 0 | 8 | 26 | 52 | 78 | 94 |

Compute the fineness modulus and classify the sand.

**Solution:**
1. Sum cumulative % retained:
   $$\sum C_i = 0 + 8 + 26 + 52 + 78 + 94 = 258$$
2. Fineness modulus:
   $$\text{FM} = \frac{258}{100} = 2.58$$
3. **Classification:** Lies in $2.2$–$2.6$ (borderline fine-to-medium sand), well suited for general RCC concrete and plastering.

### Worked Example 2: Field Moisture Adjustment for Concrete Batching
A mix requires $380\text{ kg/m}^3$ cement at $w/c = 0.45$, $680\text{ kg}$ SSD fine aggregate, and $1120\text{ kg}$ SSD coarse aggregate. On site, sand has $+3\%$ free surface moisture above SSD, and coarse aggregate has a $-1\%$ moisture deficit below SSD. Find the adjusted batch weights and mixing water to add.

**Solution:**
1. Required free water: $380 \times 0.45 = 171.0\text{ L}$.
2. Excess water contributed by sand: $680 \times 0.03 = +20.4\text{ L}$.
3. Water absorbed by dry coarse aggregate: $1120 \times 0.01 = 11.2\text{ L}$.
4. Net free water contribution: $20.4 - 11.2 = +9.2\text{ L}$.
5. Water to add at mixer: $171.0 - 9.2 = 161.8\text{ L/m}^3$.
6. Adjusted aggregate batch weights:
   - Sand: $680 + 20.4 = 700.4\text{ kg}$
   - Coarse aggregate: $1120 - 11.2 = 1108.8\text{ kg}$

### Practice Questions
1. Explain why gypsum is interground with Portland cement clinker rather than added after mixing.
2. Distinguish between **segregation** and **bleeding** in fresh concrete, noting one remedy for each.
3. For a mortar mix of 1:4 cement-to-sand, explain why field volume batching requires bulking correction while weigh batching does not.
4. Compare **compaction factor** and **Vee-Bee consistometer** tests for stiff, low-workability mixes.

---

## 4. Quick Revision Summary

- **OPC hydration essentials:** $\text{C}_3\text{S}$ drives 7-day strength; $\text{C}_2\text{S}$ powers long-term gain; $\text{C}_3\text{A}$ causes flash set and sulfate attack.
- **Aggregate grading:** Well-graded aggregates minimize voids, reducing cement paste demand and shrinkage.
- **Water requirement:** Theoretical hydration needs $\approx 0.23$ $w/c$ by mass, plus $\approx 0.15$ gel water ($\approx 0.38$ total minimum for full hydration).
- **Common Exam Pitfalls:**
  - Including the **pan** retained % inside the Fineness Modulus summation (pan is always excluded!).
  - Using *non-cumulative* individual % retained instead of *cumulative* % retained when computing FM.
  - Applying Abrams' law blindly to *under-compacted* concrete—voids drastically undercut theoretical strength.

---

## 5. References & Further Reading

- [NPTEL Civil Engineering Courses](https://nptel.ac.in) — Concrete Technology and Building Materials lectures.
- [Bureau of Indian Standards (BIS)](https://www.bis.gov.in) — IS 269, IS 383, IS 456, IS 516, IS 1199, and IS 4031.
- [Engineering LibreTexts](https://eng.libretexts.org) — Concrete hydration chemistry and aggregate mechanics.
- [National Digital Library of India](https://ndl.iitkgp.ac.in) — Reference texts on cementitious binders and admixtures.
