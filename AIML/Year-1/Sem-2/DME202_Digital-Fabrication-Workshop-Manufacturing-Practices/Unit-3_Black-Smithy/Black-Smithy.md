# Black Smithy: Hearth Operations, Forging Tools, and Safety

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `DME202` — Digital Fabrication Workshop Manufacturing Practices
> - **Unit:** Unit 3 — Black Smithy
> - **Topic:** Open-hearth furnace, fuels, forging tools, upsetting, drawing down, bending, punching, forge welding, safety
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Black smithy plastically shapes heated ferrous stock via localized hammering on an anvil. Unlike machining or casting, forging maintains **continuous grain flow** along contours, boosting toughness and fatigue resistance.

**Open-Hearth Furnace & Fuels:** A brick firepot receives forced air from a blower through a cast-iron **tuyere**, capped by a smoke hood and water/coal bosh tanks. Preferred fuels have low sulfur/phosphorus and high calorific value: **bituminous coal/coke** (damped dome retains heat), **charcoal** (clean, low sulfur for tool steel), and **LPG/oil gas forges** (uniform atmosphere).

| Category | Essential Tools | Primary Function |
| :--- | :--- | :--- |
| **Support** | Anvil (horn, face, **hardy hole**, **pritchel hole**), swage block | Absorb blows, curve rings, hold shank tools |
| **Holding** | Flat-, round-, hollow-bit, pick-up tongs | Firm grip on hot stock |
| **Shaping** | Fullers, swages, flatter, set hammer, **hardie**, hot/cold chisels | Necking, sizing rounds, smoothing, shearing |
| **Striking** | Ball-/cross-peen & sledge hammers; punches, drifts | Impact, pierce, size through-holes |

```mermaid
flowchart LR
    A["Heat in Hearth<br/>(1000-1150 C mild steel)"] --> B["Upsetting / Drawing Down"]
    B --> C["Bending / Punching"]
    C --> D["Flatter / Swage / Cool"]
```

- **Upsetting (Jumping):** Increases area while shortening length (bolt heads).
- **Drawing Down:** Reduces area while lengthening stock (fullers speed spreading).
- **Bending:** Curved over the horn or squared over the edge; outer fibers stretch while inner fibers compress.
- **Punching & Drifting:** Drive punch halfway on flat face, flip to shear slug through the **pritchel hole**, size with a drift.
- **Forge Welding:** Crowned (**scarfed**) ends coated in **borax flux** heated to ~1300–1350 °C (dazzling white) expel molten oxide slag under rapid light blows.

---

## 2. Standard Formulas, Specifications & Process Walkthrough

**Volume Conservation (neglecting scale):**

$$V_1 = V_2 \implies A_1 L_1 = A_2 L_2$$

Add ~3–5% extra volume for **oxidation/scale loss** when sizing raw stock.

**Bend Blank Length (Centerline Method):**

$$L_{\text{blank}} = L_1 + L_2 + \frac{\pi \theta}{180}\left(R_{\text{inside}} + \frac{t}{2}\right)$$

**Glow Color Guide:** Dark cherry red (~650–750 °C, bending thin stock); bright orange–yellow (~1000–1150 °C, ideal mild steel forging); dazzling white (~1300–1350 °C, forge welding).

**Safety:** Assume all hearth-area metal is hot; wear leather apron, gauntlets, goggles, and boots; inspect hammer wedges; keep floors dry beside quench tanks.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Upsetting a Bolt Head
A 24 mm round mild steel bar is upset into a 36 mm diameter, 22 mm thick head. Ignoring scale loss, find the original heated length required.

$$L_1 = 22 \times \left(\frac{36}{24}\right)^2 = 22 \times 2.25 = 49.5\text{ mm}$$

Adding ~4% scale allowance gives a practical heated length of **~51.5 mm**.

### Worked Example 2 — Drawing Down a Square Billet
A 30 mm × 30 mm billet 120 mm long is drawn into a 20 mm diameter rod. Ignoring scale loss, compute final length.

$$V_1 = 30^2 \times 120 = 108{,}000\text{ mm}^3, \qquad A_2 = \frac{\pi}{4}(20)^2 = 314.16\text{ mm}^2$$

$$L_2 = \frac{108{,}000}{314.16} \approx 343.8\text{ mm}$$

### Practice Questions
1. Explain why forged crankshafts resist fatigue better than cast ones.
2. What role does **borax flux** play in forge welding mild steel?
3. Differentiate the anvil's **hardy hole** and **pritchel hole**.
4. Compare **hot chisels** (~30° wedge) with **cold chisels** (~60° wedge).

---

## 4. Quick Revision Summary

- **Upsetting:** length ↓, area ↑. **Drawing down:** length ↑, area ↓ ($A_1 L_1 = A_2 L_2$).
- **Fullers** spread/neck; **swages** size bars; **flatter** removes hammer marks.
- Punch hot slugs out cleanly over the **pritchel hole**.
- **Pitfalls:** Mixing up hardy (square shank) vs pritchel (round punch) holes; forgetting $t/2$ in bend allowances; overheating steel past white heat ("burning").

---

## 5. References & Further Reading

- NPTEL Metal Forming & Forging: https://nptel.ac.in
- BIS (IS 2062 — Structural Steel): https://www.bis.gov.in
- NDLI Forging Practice: https://ndl.iitkgp.ac.in
- MIT OpenCourseWare: https://ocw.mit.edu
- WorldCat Smithy References: https://search.worldcat.org
