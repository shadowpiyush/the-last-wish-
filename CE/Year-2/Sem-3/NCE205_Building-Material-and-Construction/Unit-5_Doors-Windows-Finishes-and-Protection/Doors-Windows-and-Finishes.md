# Unit 5: Doors, Windows, Finishes and Protection

> **Course Metadata**
> - **Program:** B.Tech — Civil Engineering (`CE`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NCE205` — Building Material and Construction
> - **Unit:** Unit 5 — Doors Windows Finishes and Protection
> - **Topic:** Door/window types, plastering, pointing, painting, distempering, anti-termite, fire safety
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Openings regulate egress, daylight, and airflow, while surface finishes shield masonry and timber against weathering, abrasion, biological decay, and fire propagation.

```mermaid
flowchart LR
    A["Envelope & Protection"] --> B["Openings (Doors & Windows)"]
    A --> C["Surface Finishes"]
    A --> D["Hazard Protection"]
    B --> B1["Panelled, Flush, Glazed, Sliding, Louvered, Bay, Clerestory"]
    C --> C1["Plastering, Pointing, Painting, Distempering, Whitewashing"]
    D --> D1["Anti-termite (IS 6313), Fire-resisting design (NBC Pt 4)"]
```

### Surface Finishes & Protective Treatments

| Treatment | Typical Material / Mix | Substrate & Thickness | Core Function / Key Defect |
| :--- | :--- | :--- | :--- |
| **Plastering** | CM 1:4–1:6, lime-sand, or gypsum | Walls (12 mm smooth, 15 mm rough), ceilings (6–10 mm) | Evens surfaces, resists rain; defects: crazing, flaking, blistering, efflorescence |
| **Pointing** | Rich CM 1:2 or 1:3 | Raked brick/stone joints (12–20 mm deep) | Protects joints while showcasing masonry (flush, recessed, struck, weathered, V-groove) |
| **Painting** | Primer + undercoat + finish (enamel, emulsion) | Wood, steel, plastered walls | Forms impermeable film; defects: peeling, blistering, chalking, wrinkling, running |
| **Distempering / Whitewash** | Chalk/whiting + glue/resin binder (distemper); slaked lime (whitewash) | Interior dry plastered walls (2 coats) | Economical decorative finish; washes off if exposed to persistent dampness |
| **Anti-Termite (IS 6313)** | Pre-/post-construction soil chemical barrier | Foundation trenches, plinth fill, wall-floor junctions | Blocks subterranean termite tubes from reaching cellulose timber |
| **Fire Protection (NBC)** | Fire-rated doors, intumescent paint, sprinklers, smoke vents | Compartments, escape staircases, steel columns | Limits spread and preserves structural stability during evacuation |

**Door & Window Terminology:** **Frame** holds the shutter via hinges; **stile** is the vertical member of the shutter; **rail** (top, lock, bottom) is horizontal; **mullion** splits a window vertically while **transom** splits it horizontally; **reveal** is the external side return of the opening.

---

## 2. Standard Formulas & Governing Relations

### Dry Plaster Mortar Volume (Rule of Thumb)

$$V_{\text{wet}} = A_{\text{wall}} \times t \times 1.20 \qquad V_{\text{dry}} = 1.33 \times V_{\text{wet}}$$

where the $1.20$ factor covers joint filling/uneven masonry and $1.33$ converts wet compacted volume to dry loose ingredient volume. For a mix ratio $1:n$:

$$V_{\text{cement}} = \frac{V_{\text{dry}}}{1 + n} \qquad N_{\text{bags}} = \frac{V_{\text{cement}}}{0.035\text{ m}^3/\text{bag}} \qquad V_{\text{sand}} = n \cdot V_{\text{cement}}$$

### Effective Painting Area Coefficient (IS 1200 Pt 13)

$$A_{\text{paint}} = k \times (W \times H)$$

Common multipliers $k$ (for **both sides combined**): fully flush doors $k = 2.00$ (or $2.25$ with frames/rebates); panelled doors $k = 2.25$–$2.60$; fully glazed windows $k = 1.00$ (frames only, both sides).

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: Cement & Sand for Wall Plastering
Compute the number of $50\text{ kg}$ cement bags and volume of sand required for $80\text{ m}^2$ of $12\text{ mm}$ thick CM 1:4 interior wall plaster.

**Solution:**
1. Wet plaster volume (with $20\%$ allowance for joints/wastage):
   $$V_{\text{wet}} = 80 \times 0.012 \times 1.20 = 1.152\text{ m}^3$$
2. Dry loose volume of mix ($+33\%$):
   $$V_{\text{dry}} = 1.152 \times 1.33 = 1.532\text{ m}^3$$
3. Sum of mix parts: $1 + 4 = 5$.
   - Cement volume: $1.532 / 5 = 0.3064\text{ m}^3$
   - Cement bags: $0.3064 / 0.035 = 8.75 \approx \mathbf{9\text{ bags}}$
   - Sand volume: $4 \times 0.3064 = \mathbf{1.226\text{ m}^3}$

### Worked Example 2: Enamel Painting Cost for Flush Doors
Four flush doors, each measuring $0.90\text{ m} \times 2.10\text{ m}$, require two coats of synthetic enamel on both faces. Take the combined both-side painting factor as $k = 2.25$ and enamel coverage as $6.0\text{ m}^2/\text{L}$. Find the paint quantity and material cost at ₹480/L.

**Solution:**
1. Single-face area of 4 doors: $4 \times (0.90 \times 2.10) = 7.56\text{ m}^2$.
2. Equivalent painting area: $A_{\text{paint}} = 7.56 \times 2.25 = 17.01\text{ m}^2$.
3. Paint required: $17.01 / 6.0 = 2.835\text{ L} \to$ procure **$3\text{ L}$**.
4. Material cost: $3 \times 480 = \mathbf{\text{₹}1{,}440}$ (excluding primer, putty, and labour).

### Practice Questions
1. Differentiate between **flush**, **panelled**, and **battened-ledged-braced** doors with typical usage locations.
2. Explain why **weathered pointing** outperforms recessed pointing on rain-exposed exterior brick facades.
3. Describe the **pre-construction anti-termite treatment** sequence under floors and around external perimeters per IS 6313.
4. Explain **blistering**, **chalking**, and **saponification** in painted surfaces and how primer choice prevents them.

---

## 4. Quick Revision Summary

- **Plaster surface prep:** Always rake brick joints $12$–$15\text{ mm}$ and pre-wet the wall so masonry does not steal hydration water from the mortar.
- **Window placement:** Clerestory windows sit high near the ceiling for stack ventilation and diffused light; bay windows project outward to expand interior daylight.
- **Fire safety basics:** Avoid bare exposed structural steel (loses $\sim 50\%$ yield strength near $550\,^\circ\text{C}$); isolate stair cores with fire-rated doors.
- **Common Exam Pitfalls:**
  - Applying $1.33$ directly to exact area $\times$ thickness while omitting the $20\%$ unevenness/wastage factor in mortar estimation.
  - Using *distemper* on damp exterior walls where lime/acrylic exterior emulsion is required.
  - Confusing **fire-resistant** (resists collapse/passage for a rated time) with **non-combustible** (does not burn, yet may deform rapidly like bare steel).

---

## 5. References & Further Reading

- [NPTEL Civil Engineering Courses](https://nptel.ac.in) — Building Finishes, Openings, and Fire Protection modules.
- [Bureau of Indian Standards (BIS)](https://www.bis.gov.in) — IS 1200 (Pt 12 & 13), IS 1661 (Plastering), IS 6313 (Anti-Termite), and NBC Part 4.
- [Engineering LibreTexts](https://eng.libretexts.org) — Architectural envelope materials and coatings.
- [National Digital Library of India](https://ndl.iitkgp.ac.in) — Reference guides on painting, plastering, and building protection.
