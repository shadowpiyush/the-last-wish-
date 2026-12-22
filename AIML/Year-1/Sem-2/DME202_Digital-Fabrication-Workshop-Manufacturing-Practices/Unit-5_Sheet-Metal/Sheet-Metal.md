# Sheet Metal Work: Materials, Tools, Seams, Pattern Development, and Joining

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `DME202` — Digital Fabrication Workshop Manufacturing Practices
> - **Unit:** Unit 5 — Sheet Metal
> - **Topic:** GI/brass/aluminium/copper sheets, SWG gauge, snips/stakes/mallets/groovers, seams/hems/riveted joints, pattern development, soldering & brazing
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Sheet metal work converts thin rolled sheets (0.15–6 mm) into ducts, funnels, trays, and enclosures via layout, shearing, bending, and joining. Common sheets are **Galvanized Iron (GI)** (zinc-coated steel, ducts/trays), **aluminium** (lightweight housings), **copper** (thermal/electrical parts), and **brass** (ductile instrument hardware). Under **Standard Wire Gauge (SWG)**, a **higher gauge number means a *thinner* sheet** (e.g., 16 SWG $\approx 1.63\text{ mm}$; 24 SWG $\approx 0.56\text{ mm}$).

```mermaid
flowchart LR
    A["2D Pattern<br/>(True lengths + allowances)"] --> B["Scribe & Shear<br/>(Divider, snips)"]
    B --> C["Fold & Form<br/>(Stakes, wooden mallet)"]
    C --> D["Hem, Seam & Join<br/>(Groover, rivet, solder)"]
```

- **Tools:** Straight/curved snips, bench shears; **stakes** (hatchet, funnel, half-moon, beakhorn) with **wood/rawhide mallets** (avoid denting); folding bars, **hand groovers**, rivet sets/snaps.
- **Hems & Seams:** Single/double hems and wired edges stiffen sharp rims. Common seams: lap, **grooved (locked)**, double seam (tank bottoms), and Pittsburgh lock; permanent mechanical joints use snap or countersunk rivets.
- **Soldering vs Brazing:** Both draw molten filler into clean fluxed clearances by **capillary action** without melting base metal. **Soldering** melts **below 450 °C** (Sn–Pb / Sn–Ag–Cu; electronics, leak-tight seams); **brazing** melts **above 450 °C** (brass/silver alloys; stronger, dissimilar metals).

---

## 2. Standard Formulas, Specifications & Process Walkthrough

**Flat Pattern Formulas (excluding bend deduction):**

- **Right Circular Cylinder** (radius $r$, height $h$):
  $$W = 2\pi r + A_{\text{seam}}, \qquad H = h + A_{\text{bottom}} + A_{\text{hem}}$$
- **Right Circular Cone** (base radius $r$, vertical height $h$):
  $$s = \sqrt{r^2 + h^2}, \qquad \theta = \frac{r}{s} \times 360^\circ$$
- **Open Rectangular Tray** (base $L \times W$, wall $H$, hem $a$):
  $$L_{\text{blank}} = L + 2H + 2a, \qquad W_{\text{blank}} = W + 2H + 2a$$

**Riveting Rule:** For heavy plates, Unwin's formula gives $d \approx 6\sqrt{t}$ (mm); for thin sheet metal, use $d \approx 1.5t\text{–}3t$ with pitch $p \ge 3d$ and edge distance $e \ge 1.5d$.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Conical Funnel Pattern
Find the flat sector radius and angle (without seam lap) for a cone of base diameter 120 mm ($r = 60\text{ mm}$) and vertical height 80 mm.

$$s = \sqrt{60^2 + 80^2} = 100\text{ mm}, \qquad \theta = \frac{60}{100} \times 360^\circ = 216^\circ$$

Draw a sector of radius 100 mm spanning 216°, then add seam overlap margins.

### Worked Example 2 — Rectangular GI Tray Blank
Compute the blank size for an open tray measuring 180 mm × 110 mm base, 35 mm walls, and 5 mm top hems.
- $L_{\text{blank}} = 180 + 2(35) + 2(5) = 260\text{ mm}$.
- $W_{\text{blank}} = 110 + 2(35) + 2(5) = 190\text{ mm}$.

Minimum raw blank: **260 mm × 190 mm** (keep corner rivet flaps inside corner cutouts).

### Practice Questions
1. Explain why 24 SWG sheet is thinner than 18 SWG sheet.
2. Match **parallel-line**, **radial-line**, and **triangulation** development to suitable shapes.
3. State why flux is necessary in soldering and brazing, distinguishing both by temperature.
4. List three safety precautions when shearing and folding GI sheet.

---

## 4. Quick Revision Summary

- **Higher SWG = thinner sheet**; confirm with micrometer.
- Use **mallets on stakes** so steel hammers do not scar or work-harden sheet.
- **Soldering** ($< 450\ ^\circ\text{C}$) vs **brazing** ($> 450\ ^\circ\text{C}$), joined via capillary flow.
- **Pitfalls:** Using vertical height $h$ instead of slant height $s$ for cone angle $\theta$; forgetting both walls ($2H$) in tray blanks.

---

## 5. References & Further Reading

- NPTEL Sheet Metal Forming: https://nptel.ac.in
- BIS (IS 277 — Galvanized Sheets): https://www.bis.gov.in
- NDLI Sheet Metal Development: https://ndl.iitkgp.ac.in
- MIT OpenCourseWare: https://ocw.mit.edu
- WorldCat Pattern Drafting References: https://search.worldcat.org
