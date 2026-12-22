# Introduction to AutoCAD and Building Drawings

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `DCE101` — Engineering Graphics & Design
> - **Unit:** Unit 5 — AutoCAD and Detailing
> - **Topic:** Introduction to AutoCAD, Building Components, Front/Top (Plan) & Sectional Views of a Typical Residential Building
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Computer-Aided Drafting (**CAD**, exemplified by AutoCAD, FreeCAD, and LibreCAD) replaces manual T-squares and pencils with exact vector coordinates, editable **layers**, parametric blocks, and instant scaling—accelerating revisions from days to minutes.

```mermaid
flowchart LR
    U["Setup: UNITS, LIMITS,<br/>OSNAP & ORTHO (F8)"] --> L["Create Layers<br/>Walls, Doors, Windows,<br/>Dims, Hatch, Text"]
    L --> D["Draw 2D Plan<br/>LINE, PLINE, OFFSET,<br/>TRIM, EXTEND, COPY"]
    D --> E["Project Elevation<br/>& Cross-Section<br/>(XLINE + HATCH)"]
    E --> P["Annotate & Plot<br/>DIM, TEXT, Paper Space<br/>(Scale 1:50 or 1:100)"]
```

### Essential AutoCAD Command Reference (Grouped by Purpose)

| Category | Core Commands | Typical Shortcut | Purpose |
|---|---|---|---|
| **Draw** | `LINE`, `POLYLINE`, `CIRCLE`, `RECTANG`, `ARC` | `L`, `PL`, `C`, `REC`, `A` | Primary 2D geometric primitives |
| **Modify** | `OFFSET`, `TRIM`, `EXTEND`, `MOVE`, `COPY`, `MIRROR`, `FILLET`, `ARRAY` | `O`, `TR`, `EX`, `M`, `CO`, `MI`, `F`, `AR` | Editing and wall/room generation |
| **Precision** | `ORTHO`, `OSNAP`, `GRID`, `SNAP` | `F8`, `F3`, `F7`, `F9` | Exact endpoints, midpoints, perpendiculars |
| **Annotation** | `HATCH`, `MTEXT`, `DIMLINEAR`, `LAYER` | `H`, `MT`, `DLI`, `LA` | Material hatching, labels, dimensions, layers |

### Residential Building Views (Civil & Architecture Convention)
1. **Plan (Top Sectional View):** Imagines slicing the entire building horizontally at **window-sill height (~1.2 m above plinth)**—clearly showing wall thicknesses (typically `230 mm` exterior, `115 mm` partition), doors (`D` with swing arc), windows (`W`), ventilators (`V`), stairs, and room labels (`L × W`).
2. **Front Elevation:** External architectural silhouette from ground line (GL) upward—plinth height (`0.45–0.60 m`), floor-to-ceiling height (`3.0 m`), lintel/chhajja sunshades, parapet wall (`0.9–1.0 m`), and entrance steps.
3. **Cross-Section (A–A):** Vertical slice cutting straight through foundation, plinth, walls, windows, lintel, RCC roof slab (`120–150 mm`), waterproofing/terracing, and parapet—revealing vertical dimensions and soil-to-roof construction!

---

## 2. Standard Coordinate Input Syntax in AutoCAD

- **Absolute Cartesian:** `x,y` (relative to origin `(0,0)`). Example: `100,50`.
- **Relative Cartesian:** `@dx,dy` (relative to last picked point). Example: `@5000,0` draws a 5 m horizontal wall in mm!
- **Relative Polar:** `@distance<angle` (degrees counter-clockwise from `+X`). Example: `@3000<90` draws a 3 m vertical wall upward.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Drafting Sequence for a `4 m × 3.5 m` Room in mm
**Problem:** Write the exact AutoCAD command sequence using relative coordinates and `OFFSET` to draw the outer and inner wall plan (`230 mm` brick wall) of a single room with internal dimensions `4000 mm × 3500 mm`.

**Solution:**
1. Set `UNITS` → Millimeters; enable `ORTHO (F8)`.
2. `REC` → first corner `0,0` → opposite corner `@4000,3500` (draws interior boundary!).
3. `O` (OFFSET) → distance `230` → click rectangle → click **outside** (creates exact `230 mm` exterior brick wall!).
4. Add a `900 mm` wide door opening using `XLINE`, `TRIM (TR)`, and an `ARC (A)` quarter-swing indicator.
5. Switch to layer `TEXT` → `MT` → label `"BEDROOM 4000 × 3500"`.

### Practice Questions (Exam-Style)
1. Differentiate between **absolute**, **relative Cartesian**, and **relative polar** coordinate entry with one numerical example each.
2. Why is a residential building **plan** drawn as a *horizontal section at ~1.2 m height* rather than looking down at the roof?
3. Explain the purpose of **Layers** and **Blocks** in professional CAD workflows.

---

## 4. Quick Revision Summary

- **Rule of CAD Units:** Always draw at **`1:1` full model scale** in Model Space; apply printing scales (`1:50`, `1:100`) only inside Layout / Paper Space viewports!
- **Common Exam Pitfalls:**
  - Leaving all geometry on Layer `0` instead of separating walls, doors/windows, hatching, text, and dimensions.
  - Confusing absolute `@` omission (`500,0` goes to coordinate `(500,0)`, whereas `@500,0` steps 500 units right from the previous point!).

---

## 5. References & Further Reading

1. **NPTEL / SWAYAM** — *CAD and Engineering Building Drawing*. Official URL: https://nptel.ac.in/
2. **National Building Code of India (BIS NBC 2016)** — *Standard Residential Dimensions*. Official URL: https://www.bis.gov.in/
3. **FreeCAD / LibreCAD Official Open Documentation** — Official URL: https://wiki.freecad.org/
