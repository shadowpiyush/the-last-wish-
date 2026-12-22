# Sections of Solids

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `DCE101` — Engineering Graphics & Design
> - **Unit:** Unit 3 — Sections of Solids
> - **Topic:** Sections of Solids (Cutting/Section Planes, Apparent vs True Shape of Section, Auxiliary Plane Method, Hatching Rules, Conic Sections from a Cone)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Complex hollow castings, engine blocks, and valves hide crucial interior walls, bores, and ribs behind solid outer shells. Drawing them purely with dashed hidden lines creates visual clutter. **Sectioning** imagines slicing the solid with a flat **cutting plane (section plane)**, removing the front/upper portion, and revealing the freshly cut flat cross-section shaded with crisp **$45^\circ$ parallel hatching lines**.

```mermaid
flowchart LR
    A["Draw Simple Views<br/>(Solid Resting on HP)"] --> B["Draw Cutting Plane Trace<br/>(VT if ⊥ VP; HT if ⊥ HP)"]
    B --> C["Locate Cut Points<br/>(Edges/Generators Intersected)"]
    C --> D["Project to Adjacent View<br/>→ Apparent Section + Hatching"]
    D --> E["Draw Auxiliary Line X₁Y₁ ∥ Trace<br/>→ True Shape of Section"]
```

### Standard Conic Sections Produced by Slicing a Right Circular Cone
Let $\alpha$ = half-apex angle of the cone, and $\theta$ = cutting plane angle to the base (axis inclination):
- Plane parallel to base ($\theta = 0^\circ$): **Circle**
- Plane cuts *all* generators ($0^\circ < \theta < 90^\circ - \alpha$): **Ellipse**
- Plane parallel to one generator ($\theta = 90^\circ - \alpha$): **Parabola**
- Plane steeper than generators ($\theta > 90^\circ - \alpha$): **Hyperbola**
- Plane passes through the apex: **Isosceles Triangle** (pair of straight lines)

---

## 2. Standard Rules & Construction Procedure

- **Hatching (Section Lining) Standards (BIS SP-46):**
  - Thin continuous lines spaced uniformly ($2\text{–}3\,\text{mm}$ apart) at **$45^\circ$** to the principal outline or axis.
  - Adjacent mating parts are hatched in **opposite directions** ($+45^\circ$ vs $-45^\circ$) or different spacings.
  - **Never hatch** thin strengthening ribs/webs, bolts, shafts, or spokes cut *lengthwise*!
- **Apparent Section vs True Shape:**
  - Whenever a cutting plane is *inclined* to HP, the cut outline projected into the Top View is **foreshortened** (apparent shape).
  - Projecting perpendicular from the cutting-plane trace `VT` onto a new auxiliary ground line `X₁Y₁` parallel to `VT`—transferring perpendicular distances from `XY` to the original Top View—yields the **True Shape of Section**!

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — True Area of a Cut Circular Cylinder
**Problem:** A vertical right circular cylinder of diameter $d = 50\,\text{mm}$ is sliced by a section plane perpendicular to VP and inclined at $\theta = 45^\circ$ to HP, passing through the midpoint of its axis. Identify the true shape of section and compute its major axis, minor axis, and area.

**Solution:**
1. Since the cutting plane cuts all vertical generators at $45^\circ$, the true shape is an **ellipse**.
2. Minor axis (unchanged transverse width): $2b = d = \mathbf{50\,\text{mm}}$ ($b = 25\,\text{mm}$).
3. Major axis (stretched along the $45^\circ$ slope):
   $$2a = \frac{d}{\cos 45^\circ} = \frac{50}{0.7071} \approx \mathbf{70.71\,\text{mm}} \quad (a = 35.36\,\text{mm})$$
4. True area: $A = \pi a b = \pi(35.36)(25) \approx \mathbf{2777\,\text{mm}^2}$.

### Practice Questions (Exam-Style)
1. A square pyramid (base $40\,\text{mm}$, height $65\,\text{mm}$) rests on its base on HP with base edges equally inclined to VP. Draw its sectional TV, FV, and True Shape when cut by an AIP inclined at $45^\circ$ to HP bisecting the axis.
2. Distinguish clearly between *Auxiliary Inclined Plane (AIP)* and *Auxiliary Vertical Plane (AVP)*.
3. Name the five cutting-plane orientations that generate a circle, ellipse, parabola, hyperbola, and triangle from a right circular cone.

---

## 4. Quick Revision Summary

- **Kept Portion = Dark Thick Lines:** Everything on the *retained* side stays continuous thick; the cut face gets thin $45^\circ$ hatching; removed front/top outline is left very thin (construction line) or omitted.
- **Auxiliary Transfer Rule:** Distance of any true-shape point from `X₁Y₁` equals its corresponding **Top View distance from `XY`**.
- **Common Exam Pitfalls:**
  - Drawing true shape perpendicular to `XY` instead of perpendicular to the inclined cutting-plane trace `VT`!
  - Hatching *across* an internal hidden edge or forgetting to stop hatching at outer section boundaries.

---

## 5. References & Further Reading

1. **NPTEL / SWAYAM** — *Engineering Graphics — Sections of Solids*. Official URL: https://nptel.ac.in/
2. **BIS** — *SP 46: Engineering Drawing Practice (Conventions for Sectioning)*. Official URL: https://www.bis.gov.in/
3. **Public Domain Reference** — Thomas E. French, *A Manual of Engineering Drawing* (1911). Official URL: https://archive.org/details/manualofengineer00frenrich
