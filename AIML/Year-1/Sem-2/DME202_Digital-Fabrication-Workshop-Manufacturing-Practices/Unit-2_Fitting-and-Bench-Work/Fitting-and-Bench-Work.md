# Fitting and Bench Work: Hand Tools, Metrology, and Threading

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `DME202` — Digital Fabrication Workshop Manufacturing Practices
> - **Unit:** Unit 2 — Fitting and Bench Work
> - **Topic:** Vices, files and cuts, hacksawing, chiseling, marking tools, Vernier caliper and micrometer least count, tapping and dieing, tolerances
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Fitting finishes metal blanks to exact mating tolerances at the workbench through rigid clamping, accurate scribing, controlled removal, and verified measurement.

- **Vices:** Bench vice (flat jaws; fit soft pads on finished faces), leg vice (heavy blows), pipe vice (round stock).
- **Marking Tools:** Surface plate, scribing block, Vernier height gauge, try square, **jenny (odd-leg) caliper**, divider, 60° dot punch (witness lines), and 90° center punch (drill starts).
- **Files, Hacksaws & Chisels:** Files specify length, profile (flat, half-round, round, square, triangular), **cut** (single-cut: smooth finish/soft metals; double-cut: fast steel removal), and **grade** (bastard, second-cut, smooth). Mount hacksaw blades pointing **forward** with **2–3 teeth engaged** on thin walls. Cold chisels (flat, cross-cut, diamond-point) cut keys and slots using hardened tips only.
- **Tapping & Dieing:** Internal taps come in sets of three (**taper, second, bottoming**). Split circular dies in a die stock cut external threads onto chamfered rods.
- **Fits & Tolerances:** Tolerance $T = \text{UL} - \text{LL}$. **Clearance fits** always leave positive gap; **interference fits** overlap negatively (press fit); **transition fits** may clear or interfere.

| Instrument | Typical Range | Least Count | Key Use |
| :--- | :--- | :--- | :--- |
| **Steel Rule** | 0–300 mm | 0.5 mm | Rough linear layout |
| **Vernier Caliper** | 0–150 mm | 0.02 mm | Outer, inner, depth, step sizes |
| **Outside Micrometer** | 0–25 mm steps | 0.01 mm | Precision diameters & thickness |

---

## 2. Standard Formulas, Specifications & Process Walkthrough

**Vernier Caliper Least Count (LC):**

$$LC = 1\text{ MSD} - 1\text{ VSD} = \frac{1\text{ MSD}}{n} \quad (49\text{ mm} = 50\text{ VSD} \implies 0.02\text{ mm})$$

$$\text{Reading} = \text{MSR} + (\text{VSR} \times LC) \mp \text{Zero Error}$$

**Outside Micrometer LC:**

$$LC = \frac{\text{Pitch}}{\text{Thimble Divisions}} = \frac{0.5\text{ mm}}{50} = 0.01\text{ mm}$$

**Metric Tap Drill Size (ISO 60°):** $TDS = D - P$ (major diameter minus pitch).

**Shop Technique:** Saw at ~40–50 strokes/min relieving pressure on the return stroke. While tapping steel, advance half a turn, then **reverse a quarter turn** to snap chips (use cutting oil on steel; tap cast iron dry).

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Vernier Caliper with Positive Zero Error
A caliper ($LC = 0.02\text{ mm}$) shows $+0.06\text{ mm}$ positive zero error when closed. On a key, main scale reads 18 mm and the 24th Vernier line coincides. Find the true width.

$$\text{Observed} = 18 + (24 \times 0.02) = 18.48\text{ mm}$$

$$\text{Corrected} = 18.48 - 0.06 = 18.42\text{ mm}$$

### Worked Example 2 — Tap Drill Size and Fit Classification
Find the tap drill size for an M12 × 1.75 hole, and classify hole $\phi 25.00^{+0.03}_{0.00}\text{ mm}$ with shaft $\phi 24.98^{+0.01}_{-0.02}\text{ mm}$.
- $TDS = 12 - 1.75 = 10.25\text{ mm}$ (use standard 10.2 mm drill).
- Hole: 25.00–25.03 mm; Shaft: 24.96–24.99 mm.
- Max clearance $= 25.03 - 24.96 = 0.07\text{ mm}$; min clearance $= 25.00 - 24.99 = 0.01\text{ mm}$ → **clearance fit**.

### Practice Questions
1. Differentiate single-cut and double-cut files with one use each.
2. Why must hacksaw teeth pitch keep 2–3 teeth on thin tubing?
3. Find the LC of a micrometer advancing 1.0 mm in 2 turns with 50 thimble divisions.
4. Distinguish clearance, transition, and interference fits with examples.

---

## 4. Quick Revision Summary

- Hacksaw teeth point **forward**; clean pinned chips with a **file card**.
- **60° dot punch** guards lines; **90° center punch** starts drills.
- **Subtract** positive zero error; **add** negative zero error magnitude.
- **Pitfalls:** Missing the half-millimeter sleeve line on a micrometer; tapping cast iron with oil; using a file without a handle.

---

## 5. References & Further Reading

- BIS (IS 919 — Limits and Fits): https://www.bis.gov.in
- NPTEL Metrology & Workshop Practice: https://nptel.ac.in
- NDLI Fitting Guides: https://ndl.iitkgp.ac.in
- MIT OpenCourseWare: https://ocw.mit.edu
- WorldCat Metrology References: https://search.worldcat.org
