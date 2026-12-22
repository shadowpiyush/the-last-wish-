# Surveying and Levelling

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `NCE-102` — Introduction to Civil Engineering
> - **Unit:** Unit 2 — Surveying and Levelling
> - **Topic:** Principles of surveying, chain/tape/compass/bearings, rise-fall and HI levelling, benchmarks, contours, total station and GPS/GIS overview
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

**Surveying** measures relative horizontal and vertical positions of points on, above, or below the Earth's surface to produce accurate maps, plans, and engineering layouts. **Plane surveying** neglects Earth's curvature (valid for small areas $< 250\text{ km}^2$), while **geodetic surveying** accounts for curvature over large regions.

Two cardinal principles prevent error accumulation:
1. **Work from the whole to the part:** Establish high-precision outer control points first, then fill interior details inside that fixed frame so small errors stay localized rather than multiplying outward.
2. **Locate a new point from at least two reference points:** Use two distances, two angles, or one distance plus one angle.

**Linear measurements** use steel tapes or metric chains (20 m or 30 m), corrected for slope, pull, temperature, or incorrect chain length. **Compass surveying** tracks horizontal line directions using **bearings** measured either as **Whole Circle Bearing (WCB)** ($0^\circ\text{–}360^\circ$ clockwise from North) or **Quadrantal / Reduced Bearing (RB)** ($0^\circ\text{–}90^\circ$ from North or South toward East or West).

**Levelling** finds vertical elevations relative to a **datum** (usually Mean Sea Level, MSL) using a known **Benchmark (BM)**, a Dumpy/Auto level, and a graduated levelling staff.

```mermaid
flowchart LR
    A["Known BM (RL)"] -->|"+ Backsight (BS)"| B["Height of Instrument (HI)"]
    B -->|"- Intermediate Sight (IS)"| C["Ground Point RL"]
    B -->|"- Foresight (FS)"| D["Turning Point (CP) RL"]
```

| Levelling Method | Calculation Style | Arithmetic Check Strength | Best Use Case |
| :--- | :--- | :--- | :--- |
| **Height of Instrument (HI)** | Compute $\text{HI} = \text{RL} + \text{BS}$; subtract IS/FS | Checks BS/FS only (misses IS mistakes) | Rapid profile/cross-section work with many IS shots |
| **Rise and Fall** | Compare consecutive staff readings ($\Delta$) | Checks **every** reading including IS | Precise differential levelling, permanent BMs |

**Contours** connect points of equal elevation on a map. Closely spaced contours signal steep slopes; evenly spaced lines signal uniform gradients; closed loops with higher values inward mark a hill (opposite for a pond). Modern digital tools streamline fieldwork: a **Total Station** combines electronic theodolite + EDM to capture angles, distances, and 3D coordinates directly; **GNSS/GPS** positions points via satellite triangulation; and **GIS** layers spatial geometry with attribute databases for urban planning and drainage analysis.

## 2. Standard Formulas & Governing Relations

- **Chain/tape length correction:**
  $$L_{\text{true}} = \left(\frac{L'}{L}\right) L_{\text{measured}}, \qquad A_{\text{true}} = \left(\frac{L'}{L}\right)^2 A_{\text{measured}}$$
  where $L$ is nominal chain length and $L'$ is actual incorrect length.
- **Fore Bearing (FB) and Back Bearing (BB) relation (WCB):**
  $$\text{BB} = \text{FB} \pm 180^\circ \quad (+ \text{ if } \text{FB} < 180^\circ,\; - \text{ if } \text{FB} > 180^\circ)$$
- **Magnetic true bearing conversion:**
  $$\text{True Bearing} = \text{Magnetic Bearing} \pm \text{Declination} \quad (+ \text{ East},\; - \text{ West})$$
- **HI method and arithmetic check:**
  $$\text{HI} = \text{RL}_{\text{BM}} + \text{BS}, \qquad \text{RL} = \text{HI} - \text{IS (or FS)}$$
  $$\sum \text{BS} - \sum \text{FS} = \text{Last RL} - \text{First RL}$$
- **Rise and Fall method arithmetic check:**
  $$\sum \text{BS} - \sum \text{FS} = \sum \text{Rise} - \sum \text{Fall} = \text{Last RL} - \text{First RL}$$

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Converting WCB, RB, and Back Bearings
A traverse line $AB$ has a magnetic Whole Circle Bearing of $142^\circ 30'$, measured in an area with magnetic declination $3^\circ 15'\text{ West}$. Find: (a) True WCB, (b) True Reduced Bearing, and (c) True Back Bearing.

**Solution:**
- **(a) True WCB:** West declination is subtracted:
  $$\text{TB}_{AB} = 142^\circ 30' - 3^\circ 15' = 139^\circ 15'$$
- **(b) True RB:** Lies in SE quadrant ($90^\circ\text{–}180^\circ$):
  $$\text{RB}_{AB} = 180^\circ - 139^\circ 15' = \text{S } 40^\circ 45' \text{ E}$$
- **(c) True Back Bearing:** Since $\text{TB}_{AB} < 180^\circ$:
  $$\text{BB}_{BA} = 139^\circ 15' + 180^\circ = 319^\circ 15'$$

### Worked Example 2 — Differential Levelling (HI Method)
Staff readings recorded sequentially from a level setup on a BM of $\text{RL} = 100.000\text{ m}$ are: $1.425$ (BS), $1.890$ (IS), $2.150$ (FS on CP), then instrument shifts: $0.940$ (BS on CP), $1.610$ (FS on $P$). Find RL of $P$ and verify the arithmetic check.

**Solution:**
- Setup 1: $\text{HI}_1 = 100.000 + 1.425 = 101.425\text{ m}$.
  - $\text{RL}_{\text{IS}} = 101.425 - 1.890 = 99.535\text{ m}$.
  - $\text{RL}_{\text{CP}} = 101.425 - 2.150 = 99.275\text{ m}$.
- Setup 2: $\text{HI}_2 = 99.275 + 0.940 = 100.215\text{ m}$.
  - $\text{RL}_P = 100.215 - 1.610 = 98.605\text{ m}$.
- Check: $\sum\text{BS} - \sum\text{FS} = (1.425 + 0.940) - (2.150 + 1.610) = 2.365 - 3.760 = -1.395\text{ m}$.
  $\text{Last RL} - \text{First RL} = 98.605 - 100.000 = -1.395\text{ m}$ (Verified).

### Practice Questions
1. A line measured with a $20\text{ m}$ chain found to be $0.12\text{ m}$ too long recorded a distance of $360\text{ m}$. Determine the true distance.
2. Convert $\text{WCB} = 295^\circ$ and $\text{WCB} = 212^\circ 40'$ into Reduced Bearings.
3. Explain **local attraction** in compass surveying and state how you detect it from observed FB and BB values.
4. Distinguish between **contour interval** and **horizontal equivalent**, noting how scale and terrain slope affect the choice of contour interval.
5. Briefly compare a Total Station with conventional chain + level surveying for highway alignment surveys.

## 4. Quick Revision Summary

- Always take a **Backsight (BS)** first when setting up a level and a **Foresight (FS)** last before moving it.
- Higher staff reading means **lower** ground elevation (**fall**); lower staff reading means **higher** ground (**rise**).
- Two contour lines of different elevations never cross—except in the rare case of an overhanging cliff.
- **Common Exam Pitfalls:**
  - Swapping signs when correcting for **too long** vs. **too short** chains (if the chain is too long, measured length is *less* than true length).
  - Adding instead of subtracting West magnetic declination.
  - Entering a Rise when moving from a lower staff reading to a higher staff reading (that is a **Fall**).
  - Forgetting that the HI arithmetic check cannot catch errors in intermediate-sight (IS) subtractions.

## 5. References & Further Reading

- NPTEL — *Surveying & Geomatics Engineering*: https://nptel.ac.in
- Engineering LibreTexts — *Surveying & Geospatial Fundamentals*: https://eng.libretexts.org
- MIT OpenCourseWare — *Geospatial & Civil Field Methods*: https://ocw.mit.edu
- Bureau of Indian Standards (BIS) — *Surveying Instrument & Drawing Codes*: https://www.bis.gov.in
- National Digital Library of India — *Surveying Problem Banks*: https://ndl.iitkgp.ac.in
