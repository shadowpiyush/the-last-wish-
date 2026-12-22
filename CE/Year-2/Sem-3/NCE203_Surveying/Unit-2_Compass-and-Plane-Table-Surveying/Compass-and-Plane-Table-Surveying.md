# Unit 2: Compass and Plane Table Surveying

> **Course Metadata**
> - **Program:** B.Tech — Civil Engineering (`CE`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NCE203` — Surveying
> - **Unit:** Unit 2 — Compass and Plane Table Surveying
> - **Topic:** WCB/QB conversions, magnetic declination, local attraction, closing error, plane table methods
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

**Compass surveying** measures horizontal angles via magnetic bearings relative to the local magnetic meridian, making it rapid for rough reconnaissance traverses. **Plane table surveying** plots field observations graphically directly on site, uniting surveying and drafting into a single operation.

```mermaid
flowchart LR
    A["Angular & Graphical Surveys"] --> B["Compass Traverse"]
    A --> C["Plane Table Survey"]
    B --> B1["Prismatic (WCB: 0-360°) vs Surveyor's (QB: 0-90°)"]
    B --> B2["Correct Local Attraction -> Bowditch Closing Error"]
    C --> C1["Radiation | Intersection | Traversing | Resection"]
    C --> C2["Three-Point Problem (Lehmann's Rules)"]
```

### Compass vs. Plane Table Essentials

| Aspect | Prismatic Compass | Surveyor's Compass | Plane Table Methods |
| :--- | :--- | :--- | :--- |
| **Bearing System** | Whole Circle Bearing (WCB): $0^\circ$–$360^\circ$ clockwise from North | Quadrantal Bearing (QB): $0^\circ$–$90^\circ$ from N or S toward E or W | **Radiation:** single station rays; **Intersection:** two known stations |
| **Graduation** | Inverted ring attached to needle (reads south end via prism) | Erect ring attached to box ($0^\circ$ at N/S, $90^\circ$ at E/W) | **Traversing:** successive setups; **Resection:** locating occupied unknown station |
| **Sighting & Reading** | Simultaneous via reflecting prism | Sight first, then read directly | Centering, levelling, **orientation** (trough compass or backsighting) |
| **Key Error Source** | Local attraction (steel, cables, ore), secular/diurnal declination | Local attraction, needle sluggishness | Unlevelled board, poor centering (small scale), triangle of error in resection |

**Three-Point Problem:** Locating an unknown plane table station from three visible plotted stations using the **mechanical (tracing paper)** method, **graphical (Bessel's)** method, or **trial-and-error (Lehmann's rules)**.

---

## 2. Standard Formulas & Governing Relations

### Fore Bearing (FB), Back Bearing (BB) & Local Attraction

$$\text{BB} = \text{FB} \pm 180^\circ\quad (+\text{ if } \text{FB} < 180^\circ,\ -\text{ if } \text{FB} > 180^\circ)$$

A line whose $|\text{BB} - \text{FB}| = 180^\circ$ indicates **both** end stations are likely free from local attraction (unless equally affected in the same direction).

### Magnetic Declination

$$\text{True Bearing (TB)} = \text{Magnetic Bearing (MB)} + \delta_E \qquad \text{or} \qquad \text{TB} = \text{MB} - \delta_W$$

(with WCB bearings; Eastern declination $\delta_E$ is positive, Western declination $\delta_W$ is negative).

### Closed Traverse Included Angles Check

$$\sum \text{Interior Angles} = (2n - 4) \times 90^\circ \qquad \sum \text{Exterior Angles} = (2n + 4) \times 90^\circ$$

where $n$ is the number of traverse sides. For **included angle** from two bearings radiating from a station: $\theta = \text{BB}_{\text{prev}} - \text{FB}_{\text{next}}$ (add $360^\circ$ if negative).

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: Bearing Conversions & Declination
(a) Convert WCB $= 128^\circ 30'$ to QB and find its true bearing if magnetic declination is $4^\circ 15'\text{ W}$.
(b) A line's magnetic bearing is $\text{N } 22^\circ 00'\text{ W}$ where declination is $4^\circ 15'\text{ E}$. Find its true bearing (both WCB and QB).

**Solution:**
- **(a)** $128^\circ 30'$ lies in the SE quadrant ($90^\circ$–$180^\circ$):
  $$\text{QB} = 180^\circ 00' - 128^\circ 30' = \mathbf{\text{S } 51^\circ 30'\text{ E}}$$
  True WCB (subtract West declination): $128^\circ 30' - 4^\circ 15' = \mathbf{124^\circ 15'}$ ($\text{S } 55^\circ 45'\text{ E}$).
- **(b)** Convert $\text{N } 22^\circ 00'\text{ W}$ to WCB: $360^\circ 00' - 22^\circ 00' = 338^\circ 00'$.
  True WCB (add East declination): $338^\circ 00' + 4^\circ 15' = \mathbf{342^\circ 15'}$ ($\mathbf{\text{N } 17^\circ 45'\text{ W}}$).

### Worked Example 2: Local Attraction Correction
Observed compass bearings for closed traverse $ABCDA$ are given below. Identify affected stations and compute corrected bearings.

| Line | Observed FB | Observed BB | $|\text{BB} - \text{FB}|$ |
| :---: | :---: | :---: | :---: |
| $AB$ | $60^\circ 00'$ | $240^\circ 00'$ | $180^\circ 00'$ |
| $BC$ | $145^\circ 30'$ | $324^\circ 00'$ | $178^\circ 30'$ |
| $CD$ | $230^\circ 00'$ | $51^\circ 30'$ | $178^\circ 30'$ |
| $DA$ | $312^\circ 00'$ | $132^\circ 00'$ | $180^\circ 00'$ |

**Solution:**
1. Lines $AB$ and $DA$ show exactly $180^\circ 00'$ difference $\implies$ stations **$A$, $B$, and $D$** are free from local attraction.
2. Only station **$C$** is affected.
3. True FB of $BC = 145^\circ 30' \implies$ true BB of $BC$ should be $145^\circ 30' + 180^\circ = 325^\circ 30'$.
4. Error at $C$: $324^\circ 00' - 325^\circ 30' = -1^\circ 30' \implies$ **correction at $C = +1^\circ 30'$**.
5. Apply $+1^\circ 30'$ to all readings taken at $C$:
   - Corrected BB of $BC = 324^\circ 00' + 1^\circ 30' = \mathbf{325^\circ 30'}$.
   - Corrected FB of $CD = 230^\circ 00' + 1^\circ 30' = \mathbf{231^\circ 30'}$.
6. **Check:** $|\text{FB}_{CD} - \text{BB}_{CD}| = |231^\circ 30' - 51^\circ 30'| = 180^\circ 00'$ (exact closure!).

### Practice Questions
1. Differentiate between **secular**, **annual**, **diurnal**, and **irregular** variations of magnetic declination.
2. State **Lehmann's three rules** for solving the plane table three-point problem by trial and error.
3. Explain the **graphical Bowditch adjustment** method to eliminate closing error in a compass traverse.
4. Why does a compass traverse fail to reveal local attraction if no two consecutive stations yield $|\text{BB} - \text{FB}| = 180^\circ$? How do you proceed using included angles?

---

## 4. Quick Revision Summary

- **Conversion shortcut:** QB $\to$ WCB: NE = $\theta$; SE = $180^\circ - \theta$; SW = $180^\circ + \theta$; NW = $360^\circ - \theta$.
- **Local attraction:** Corrections apply to **stations**, never individual lines! Both the FB leaving an affected station and the BB arriving at it receive the same correction.
- **Plane table accuracy:** Orientation by **backsighting** is always more accurate than a trough compass in urban/mineralized terrain.
- **Common Exam Pitfalls:**
  - Applying East/West declination directly to **quadrantal** bearings without converting to WCB first (easy sign inversion in SE/SW quadrants!).
  - Confusing **intersection** (table placed at *known* stations to locate an *unknown* point) with **resection** (table placed at *unknown* point sighting *known* stations).
  - Skipping the final $|\text{BB} - \text{FB}| = 180^\circ$ verification after distributing local attraction corrections.

---

## 5. References & Further Reading

- [NPTEL Civil Engineering Courses](https://nptel.ac.in) — Compass Traversing and Plane Table Surveying lectures.
- [Bureau of Indian Standards (BIS)](https://www.bis.gov.in) — IS 1957 (Prismatic Compass) and IS 2539 (Plane Table).
- [Engineering LibreTexts](https://eng.libretexts.org) — Traverse bearings and geometric adjustment tutorials.
- [National Digital Library of India](https://ndl.iitkgp.ac.in) — Open courseware on graphical surveying and resection.
