# Orthographic Projection — Projection of Points

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `DCE101` — Engineering Graphics & Design
> - **Unit:** Unit 2 — Orthographic Projection
> - **Topic:** Orthographic Projection & Projection of Points (Reference Planes HP/VP/PP, Four Quadrants, First-Angle vs Third-Angle Projection, Front/Top/Side Views, Shortest Distance)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

**Orthographic projection** flattens a 3D object onto perpendicular 2D reference planes using **parallel projectors hitting the plane at $90^\circ$**, preserving true lengths and angles for manufacturing. Two mutually perpendicular planes—the **Horizontal Plane (HP)** and the **Vertical Plane (VP)**—intersect along the **reference line `XY`** and slice space into four **quadrants**.

```mermaid
flowchart TD
    Q["HP ∩ VP = Reference Line XY"] --> Q1["1st Quadrant<br/>Above HP, In front of VP<br/>(FV above XY, TV below XY)"]
    Q --> Q2["2nd Quadrant<br/>Above HP, Behind VP<br/>(Both FV & TV above XY — Overlap!)"]
    Q --> Q3["3rd Quadrant<br/>Below HP, Behind VP<br/>(TV above XY, FV below XY)"]
    Q --> Q4["4th Quadrant<br/>Below HP, In front of VP<br/>(Both FV & TV below XY — Overlap!)"]
```

To unfold 3D planes flat onto one drawing sheet, **HP is always rotated $90^\circ$ clockwise** around `XY` (looking from the right side). That single rule explains why 2nd and 4th quadrant projections overlap awkwardly—and why engineering standards adopt **only 1st-angle** (India/Europe/ISO/BIS) or **3rd-angle** (USA/Canada/ASME) projection!

### First-Angle vs Third-Angle Projection

| Feature | First-Angle (BIS / ISO Standard) | Third-Angle (ASME Standard) |
|---|---|---|
| Object position | Between Observer and Plane | Plane sits between Observer and Object |
| Top View (Plan) | **Below** Front View | **Above** Front View |
| Left-Side View | Placed on the **Right** of FV | Placed on the **Left** of FV |
| Right-Side View | Placed on the **Left** of FV | Placed on the **Right** of FV |

---

## 2. Standard Notation & Coordinate Rules

For any point `P` at signed height $z$ relative to HP and signed depth $y$ relative to VP:
- **Front View (Elevation `p'`):** Always plotted on VP, distance $|z|$ from `XY` (**above** `XY` if above HP, **below** if below HP).
- **Top View (Plan `p`):** Always plotted on HP (after CW rotation), distance $|y|$ from `XY` (**below** `XY` if in front of VP, **above** if behind VP).
- **Shortest Distance from Point `P` to `XY` Line:**
  $$d_{XY} = \sqrt{y^2 + z^2}$$
- **True Length & Inclinations** (for straight line segment joining `P₁` and `P₂`):
  $$\Delta x = \text{separation along } XY, \quad \Delta y = y_2 - y_1, \quad \Delta z = z_2 - z_1 \implies L = \sqrt{\Delta x^2 + \Delta y^2 + \Delta z^2}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Plotting Points in All Four Quadrants
**Problem:** Determine the exact positions of front view (`p'`) and top view (`p`) relative to `XY`, and shortest distance to `XY`, for:
- **A:** $30\,\text{mm}$ above HP, $20\,\text{mm}$ in front of VP.
- **B:** $25\,\text{mm}$ above HP, $40\,\text{mm}$ behind VP.
- **C:** $15\,\text{mm}$ below HP, $35\,\text{mm}$ behind VP.
- **D:** $40\,\text{mm}$ below HP, $30\,\text{mm}$ in front of VP.

**Solution:**
- **A (1st Q):** `a'` $30\,\text{mm}$ **above** `XY`; `a` $20\,\text{mm}$ **below** `XY`; $d_{XY} = \sqrt{30^2 + 20^2} = \mathbf{36.1\,\text{mm}}$.
- **B (2nd Q):** `b'` $25\,\text{mm}$ **above** `XY`; `b` $40\,\text{mm}$ **above** `XY`; $d_{XY} = \sqrt{25^2 + 40^2} = \mathbf{47.2\,\text{mm}}$.
- **C (3rd Q):** `c'` $15\,\text{mm}$ **below** `XY`; `c` $35\,\text{mm}$ **above** `XY`; $d_{XY} = \sqrt{15^2 + 35^2} = \mathbf{38.1\,\text{mm}}$.
- **D (4th Q):** `d'` $40\,\text{mm}$ **below** `XY`; `d` $30\,\text{mm}$ **below** `XY`; $d_{XY} = \sqrt{40^2 + 30^2} = \mathbf{50.0\,\text{mm}}$.

### Practice Questions (Exam-Style)
1. Why are second- and fourth-angle projections avoided in engineering manufacturing drawings?
2. Sketch the standard **First-Angle** and **Third-Angle** projection symbols (truncated cone + concentric circles).
3. Point `Q` is $20\,\text{mm}$ in front of VP and lies in the HP. Plot `q` and `q'` and state the quadrant boundary.
4. Explain the role of the **Profile Plane (PP)** and the $45^\circ$ miter line when transferring depth from Top View to Side View.

---

## 4. Quick Revision Summary

- **Memory Anchor:** Front view tracks **HP** height (prime `a'`); Top view tracks **VP** distance (`a`). Never swap them!
- **Projector Line:** `a'` and `a` ALWAYS sit on one single vertical projector perpendicular to `XY`.
- **Common Exam Pitfalls:**
  - Drawing `a'` at the VP distance instead of the HP distance!
  - Placing the Left-Side View on the *left* under First-Angle projection (remember: in First-Angle, look from left $\to$ draw on **right**!).

---

## 5. References & Further Reading

1. **BIS** — *SP 46: Engineering Drawing Practice (First-Angle Projection Standard)*. Official URL: https://www.bis.gov.in/
2. **NPTEL / SWAYAM** — *Engineering Graphics — Projection of Points & Lines*. Official URL: https://nptel.ac.in/
3. **Public Domain Reference** — Thomas E. French, *A Manual of Engineering Drawing* (1911). Official URL: https://archive.org/details/manualofengineer00frenrich
