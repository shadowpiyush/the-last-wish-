# Unit 4: Foundations, Floors, Roofs and Stairs

> **Course Metadata**
> - **Program:** B.Tech — Civil Engineering (`CE`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NCE205` — Building Material and Construction
> - **Unit:** Unit 4 — Foundations Floors Roofs and Stairs
> - **Topic:** Shallow vs deep foundations, DPC, flooring systems, pitched trusses, stair proportioning
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A building transmits gravity and lateral loads continuously from roof enclosure through walls/columns into competent soil strata while blocking ground moisture and guaranteeing safe vertical circulation.

```mermaid
flowchart TD
    A["Building Load Path"] --> B["Roofs & Trusses (King Post, Queen Post, Pratt/Howe)"]
    B --> C["Walls / Columns + Damp-Proof Course (DPC)"]
    C --> D["Floors (Base Concrete + Finish Layer)"]
    D --> E["Foundations"]
    E --> E1["Shallow (Df <= B): Isolated, Combined, Strip, Raft"]
    E --> E2["Deep (Df >> B): Piles, Piers, Caissons/Wells"]
```

### Key Substructure & Superstructure Elements

| Building Element | Primary Classification | Selection Criteria / Typical Range | Key Construction Detailing |
| :--- | :--- | :--- | :--- |
| **Shallow Foundations** | Strip, isolated pad, combined, strap, mat/raft | Depth $D_f \le B$; strong soil near surface; raft used when pads cover $> 50\%$ plot | Lean PCC levelling course (1:4:8 or 1:5:10); adequate cover to rebar |
| **Deep Foundations** | Driven/bored piles, under-reamed piles, caissons | Weak topsoil, high water table, expansive clay, or heavy bridge loads | Pile cap transfers column load; under-reamed bulbs anchor in expansive soils |
| **Damp-Proof Course (DPC)** | Bituminous felt, rich CM (1:1.5:3 + waterproofing), polythene | Placed horizontally at plinth level ($150\text{ mm}$ above ground) | Continuous across walls; never bridged by external plaster or soil banking |
| **Floors** | Terrazzo, mosaic, vitrified tile, IPS concrete, timber | Wear resistance, slip safety, hygiene, thermal comfort | Divided into panels ($\le 2\text{ m} \times 2\text{ m}$) with glass/brass strips to curb shrinkage cracks |
| **Roof Trusses** | King post (5–8 m), Queen post (8–12 m), Steel Howe/Pratt/Fink (> 12 m) | Span length, roofing weight (AC/GI sheets, tiles), wind uplift | Purlins sit directly at panel nodes to avoid local bending in rafters |
| **Stairs** | Straight, dog-legged, open-well, quarter-turn, spiral | Available stairwell space, vertical rise, fire egress width | Uniform risers/treads, handrail height $850$–$950\text{ mm}$, headroom $\ge 2.1\text{ m}$ |

---

## 2. Standard Formulas & Governing Relations

### Stair Proportioning Rules (Ergonomics)

$$2R + T = 600\text{ mm}\quad (\text{acceptable range: } 580\text{–}620\text{ mm})$$

$$R \times T \approx 40{,}000\text{ to }45{,}000\text{ mm}^2 \qquad R + T \approx 400\text{ to }450\text{ mm}$$

where $R$ is riser height ($150$–$175\text{ mm}$ typical) and $T$ is tread/going depth ($250$–$300\text{ mm}$ typical). For $n_r$ risers in a flight:

$$\text{Number of treads } n_t = n_r - 1 \qquad \text{Flight going} = n_t \times T$$

### Foundation Sizing (Preliminary)

$$A_{\text{req}} = \frac{P + W_{\text{self}}}{q_s} \approx \frac{1.10\,P}{q_s}$$

where $P$ is service column load ($\text{kN}$), $W_{\text{self}}$ is assumed footing weight ($\approx 10\%$ of $P$), and $q_s$ is safe bearing capacity ($\text{kN/m}^2$).

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: Dog-Legged Staircase Design
Design a dog-legged staircase for a floor-to-floor height of $3.30\text{ m}$ using a riser of $150\text{ mm}$ and a landing width of $1.20\text{ m}$. Determine the number of risers, tread width via $2R + T = 600\text{ mm}$, and total required length of the stairwell.

**Solution:**
1. Total risers:
   $$N_r = \frac{3300}{150} = 22\text{ risers}$$
   Provide two equal flights of $11$ risers each.
2. Tread width:
   $$T = 600 - 2(150) = 300\text{ mm}$$
   Check: $R \times T = 150 \times 300 = 45{,}000\text{ mm}^2$ (valid).
3. Treads per flight: $11 - 1 = 10$ treads.
4. Horizontal going per flight: $10 \times 0.30 = 3.00\text{ m}$.
5. Total stairwell length (flight + landing): $3.00 + 1.20 = 4.20\text{ m}$.

### Worked Example 2: Square Isolated Footing Area
A column transfers a service axial load of $900\text{ kN}$ to soil with a safe bearing capacity of $180\text{ kN/m}^2$. Taking footing self-weight as $10\%$ of column load, determine the plan size of a square footing and verify the actual soil pressure (excluding self-weight).

**Solution:**
1. Total factored design load on soil: $900 \times 1.10 = 990\text{ kN}$.
2. Required area:
   $$A_{\text{req}} = \frac{990}{180} = 5.50\text{ m}^2$$
3. Square footing side: $B = \sqrt{5.50} = 2.345\text{ m} \to$ adopt **$2.40\text{ m} \times 2.40\text{ m}$** ($A = 5.76\text{ m}^2$).
4. Net soil pressure: $q_{\text{net}} = 900 / 5.76 = 156.25\text{ kN/m}^2 < 180\text{ kN/m}^2$ (safe).

### Practice Questions
1. Explain why a **strap (cantilever) footing** is preferred over a combined footing when an exterior column sits flush on a property boundary.
2. Differentiate between **King Post** and **Queen Post** timber trusses by listing their members and maximum economical spans.
3. Describe three causes of **dampness** in buildings and specify the exact placement of horizontal and vertical DPCs in a basement wall.
4. State the minimum clear **headroom**, flight width, and maximum risers per flight recommended for residential staircases.

---

## 4. Quick Revision Summary

- **Foundation rule:** Shallow if $D_f \le B$ (Terzaghi definition); deep if $D_f > B$ (often $D_f / B \ge 3$–$4$ for piles).
- **Truss span ladder:** Lean-to ($< 2.5\text{ m}$) $\to$ Couple ($< 3.5\text{ m}$) $\to$ Collar ($< 5\text{ m}$) $\to$ King Post ($5$–$8\text{ m}$) $\to$ Queen Post ($8$–$12\text{ m}$).
- **Roof geometry:** Ridge meets top of rafters; eaves overhang drains rainwater clear of plinth masonry.
- **Common Exam Pitfalls:**
  - Setting treads per flight equal to $n_r$ instead of $n_r - 1$ (the top landing serves as the final step!).
  - Confusing **pitch** (rise-to-span ratio) with **slope** (angle of inclination from horizontal).
  - Forgetting to add $10\%$ footing self-weight when estimating foundation plan dimensions from safe bearing capacity.

---

## 5. References & Further Reading

- [NPTEL Civil Engineering Courses](https://nptel.ac.in) — Building Construction, Floors, Roofs, and Foundation Systems.
- [Bureau of Indian Standards (BIS)](https://www.bis.gov.in) — NBC India (Part 4 & Part 6), IS 1904 (Shallow Foundations), and IS 2911 (Pile Foundations).
- [MIT OpenCourseWare](https://ocw.mit.edu) — Architectural and structural enclosure fundamentals.
- [National Digital Library of India](https://ndl.iitkgp.ac.in) — Open references on timber trusses, damp-proofing, and stairs.
