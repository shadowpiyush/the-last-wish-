# Unit 1: Bricks, Stone, Lime and Timber

> **Course Metadata**
> - **Program:** B.Tech — Civil Engineering (`CE`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NCE205` — Building Material and Construction
> - **Unit:** Unit 1 — Bricks Stone Lime and Timber
> - **Topic:** Classification, IS tests, manufacturing/seasoning, defects, and structural selection
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Traditional structural materials derive their durability from mineralogy, firing, hydration, or cellular alignment. Selecting them requires matching internal microstructure to exposure conditions.

```mermaid
flowchart TD
    A["Core Structural Materials"] --> B["Clay Bricks (IS 1077)"]
    A --> C["Building Stones (IS 1121-1124)"]
    A --> D["Lime (IS 712)"]
    A --> E["Timber (IS 399 / IS 1141)"]
    B --> B1["Kiln-fired alumina-silica; compressive & absorption tests"]
    C --> C1["Igneous, Sedimentary, Metamorphic; hardness & soundness"]
    D --> D1["Fat, Hydraulic, Poor; carbonation & hydraulic setting"]
    E --> E1["Seasoned hardwood/softwood; defects & preservation"]
```

### Material Comparison Matrix

| Material | Key Constituents / Origin | Primary Engineering Class | Critical IS Acceptance Checks | Common Defects |
| :--- | :--- | :--- | :--- | :--- |
| **Clay Bricks** | Silica (50–60%), alumina (20–30%), lime, iron oxide, magnesia | Classes 3.5 to 35 (by compressive strength in $\text{N/mm}^2$); modular size $190 \times 90 \times 90\text{ mm}$ | Compression (IS 3495 Pt 1), 24 h water absorption ($\le 20\%$ up to Class 12.5; $\le 15\%$ above), efflorescence, warpage | Over-burning (chuffs/clinker), under-burning, black core, lime nodules (blowing) |
| **Building Stones** | Igneous (granite, basalt), sedimentary (sandstone, limestone), metamorphic (marble, slate) | Dressing & strength grades for masonry, ballast, cladding | Attrition (Los Angeles/Deval), crushing, Smith's test, acid test, water absorption ($\le 5\%$ for good stone) | Vents, sand holes, micas/pyrites causing weathering |
| **Lime** | Calcined limestone ($\text{CaCO}_3 \to \text{CaO} + \text{CO}_2$) | Class A (eminently hydraulic), B (semi-hydraulic), C (fat/pure), D (magnesian), E (kankar) | Setting time, soundness (Le Chatelier), transverse/compressive strength, fineness | Air-slaking loss, unburnt core (over/under-calcination), blistering from quicklime lumps |
| **Timber** | Cellulose fibres bound by lignin in concentric growth rings | Structural Group A, B, C (by modulus of elasticity & bending strength) | Moisture content (oven-dry/meter), specific gravity, shear parallel to grain, static bending | Knots, shakes (cup, star, heart, ring), checks, warping, wet/dry rot, sapstain |

**Timber Seasoning & Preservation:** Freshly felled green timber holds high free and bound moisture, causing shrinkage and fungal attack. **Air seasoning** achieves 12–15% equilibrium moisture slowly (months), whereas **kiln seasoning** uses controlled heat, humidity, and airflow to reach 8–12% rapidly with fewer splits. Preservation applies water-borne salts (CCA), oil-borne creosote, or tar coatings via brushing, dipping, or pressure impregnation.

---

## 2. Standard Formulas & Governing Relations

### Brick & Stone Physical Tests

$$\text{Water Absorption (\%)} = \frac{M_2 - M_1}{M_1} \times 100$$

where $M_1$ is the oven-dry mass and $M_2$ is the saturated surface-dry mass after 24-hour cold-water immersion.

$$\text{Compressive Strength, } f_c = \frac{P_{\max}}{A_{\text{bed}}}$$

where $P_{\max}$ is the maximum failure load ($\text{N}$) and $A_{\text{bed}}$ is the minimum loaded bed area ($\text{mm}^2$).

$$\text{Specific Gravity (Apparent), } G_s = \frac{W_1}{W_3 - W_2}$$

where $W_1$ is dry weight, $W_2$ is weight suspended in water, and $W_3$ is saturated surface-dry weight in air.

### Timber Moisture Content & Lime Calcination

$$\text{MC (\%)} = \frac{W_w - W_d}{W_d} \times 100$$

where $W_w$ is the moist mass and $W_d$ is the oven-dry mass (dried at $103 \pm 2\,^\circ\text{C}$ to constant weight).

$$\text{Calcination: } \text{CaCO}_3 \xrightarrow{\sim 900\,^\circ\text{C}} \text{CaO} + \text{CO}_2 \uparrow \qquad \text{Slaking: } \text{CaO} + \text{H}_2\text{O} \to \text{Ca(OH)}_2 + \text{Heat}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: Brick Quality Classification
A standard modular clay brick ($190 \times 90 \times 90\text{ mm}$) has an oven-dry mass of $2.90\text{ kg}$ and a mass of $3.38\text{ kg}$ after 24 hours of immersion. Under compression testing after frog filling and curing, it fails at $185\text{ kN}$. Evaluate its class and absorption compliance.

**Solution:**
1. Water absorption:
   $$A_w = \frac{3.38 - 2.90}{2.90} \times 100 = \frac{0.48}{2.90} \times 100 = 16.55\%$$
2. Loaded bed area:
   $$A_{\text{bed}} = 190 \times 90 = 17{,}100\text{ mm}^2$$
3. Compressive strength:
   $$f_c = \frac{185 \times 10^3}{17{,}100} = 10.82\text{ N/mm}^2$$
4. **Verdict:** It satisfies Class 10 ($\ge 10\text{ N/mm}^2$) and stays within the $\le 20\%$ absorption limit for classes up to 12.5. It would fail Class 12.5.

### Worked Example 2: Timber Seasoning Mass Loss
A timber batten weighs $1.44\text{ kg}$ as received and $1.20\text{ kg}$ after oven drying. Determine its current moisture content and the mass of water that must evaporate to bring it to $12\%$ equilibrium moisture content.

**Solution:**
1. Initial moisture content:
   $$\text{MC}_i = \frac{1.44 - 1.20}{1.20} \times 100 = 20.0\%$$
2. Target seasoned mass at $12\%$ MC:
   $$W_{12} = 1.20 \times \left(1 + \frac{12}{100}\right) = 1.344\text{ kg}$$
3. Moisture to remove:
   $$\Delta W = 1.44 - 1.344 = 0.096\text{ kg}\ (96\text{ g})$$

### Practice Questions
1. Explain why excess lime or alumina ruins raw brick earth during kiln firing.
2. Differentiate between **fat lime** and **eminently hydraulic lime** with suitable field uses.
3. A granite cube ($50\text{ mm}$ side) fails at $280\text{ kN}$. Find its compressive strength and state whether it suits heavy bridge piers.
4. Distinguish between **heart shakes**, **cup shakes**, and **star shakes**, and identify which arises from frost vs rapid drying.

---

## 4. Quick Revision Summary

- **Brick rule of thumb:** Good modular brick rings metallically when struck, shows $< 20\%$ absorption (Class $\le 12.5$), and resists scratching by a fingernail.
- **Stone geology cue:** Igneous stones resist heavy abrasion; slate splits cleanly for roofing; limestone reacts violently in the acid test.
- **Lime setting:** Fat lime hardens slowly by absorbing atmospheric $\text{CO}_2$ (not underwater); hydraulic lime sets chemically with water via calcium silicates/aluminates.
- **Common Exam Pitfalls:**
  - Computing timber MC using wet mass $W_w$ instead of oven-dry mass $W_d$ in the denominator.
  - Forgetting that nominal brick size ($200 \times 100 \times 100\text{ mm}$) includes mortar joints, whereas modular brick size ($190 \times 90 \times 90\text{ mm}$) does not.
  - Confusing **dry rot** (fungus in unventilated damp darkness) with **wet rot** (alternate wetting and drying).

---

## 5. References & Further Reading

- [NPTEL Civil Engineering Courses](https://nptel.ac.in) — Building Materials and Construction video lectures.
- [Bureau of Indian Standards (BIS)](https://www.bis.gov.in) — IS 1077, IS 3495, IS 1121–1124, IS 712, IS 399, and IS 1141.
- [Engineering LibreTexts](https://eng.libretexts.org) — Open-access modules on structural materials and mechanics.
- [National Digital Library of India](https://ndl.iitkgp.ac.in) — Peer-reviewed monographs on masonry, stones, and timber technology.
