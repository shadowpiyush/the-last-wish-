# Isometric Projection

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `DCE101` — Engineering Graphics & Design
> - **Unit:** Unit 4 — Isometric Projection
> - **Topic:** Isometric Projection (Isometric Axes, Isometric Scale vs True Scale, Isometric View vs Isometric Projection, Box Method & Offset Method, Four-Center Ellipse Approximation)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Multi-view orthographic sheets are super accurate for machinists, yet even experienced engineers visualize a 3D machine part much faster from a single pictorial drawing. **Isometric projection** tilts a 3D object equally toward all three mutually perpendicular axes (`X`, `Y`, `Z`), spacing the three **isometric axes exactly $120^\circ$ apart** on paper (one vertical, two at **$30^\circ$ above horizontal** on left and right).

```mermaid
flowchart LR
    A["3D Orthogonal Object<br/>(90° corners)"] --> B["Tilt Equally Along X, Y, Z<br/>(Axes 120° Apart on Paper)"]
    B --> C{"Which Scale Used?"}
    C -- "Isometric Scale (× 0.816)" --> D["Isometric PROJECTION<br/>(True projected size)"]
    C -- "True 1:1 Scale (× 1.000)" --> E["Isometric VIEW / DRAWING<br/>(22.5% larger visually)"]
```

- **Isometric View vs Isometric Projection (Guaranteed Exam Question!):**
  - **Isometric Projection:** Uses the *foreshortened* **isometric scale** ($\approx 0.816 \times$ true length).
  - **Isometric View (Drawing):** Uses **true scale** directly along the $30^\circ/90^\circ$ isometric axes—simpler, faster, and ~22.5% bigger.
- **Isometric vs Non-Isometric Lines:** Edges *parallel* to the three isometric axes preserve the constant ratio `0.816` (or `1:1` in view). Slanted edges (like pyramid slants or beveled corners) are **non-isometric lines**—locate their *endpoints* first using the **Box Method** or **Offset Method**, then join straight across!
- **Circles in Isometric:** Every circle lying on an isometric face projects as an **ellipse**, cleanly drawn in drafting using the **Four-Center Approximate Method** inside the bounding isometric rhombus!

---

## 2. Standard Formulas, Derivations & Theorems

### 2.1 Derivation of the Isometric Scale Factor
Along the horizontal diagonal of a square of true side $L$:
- True diagonal length lies at $45^\circ$: $d = \frac{\text{True } L}{\cos 45^\circ}$? Actually, looking at the shared base diagonal `AC` of the square lying horizontal:
  - True edge `AB` makes $45^\circ$ with `AC` $\implies \frac{AC}{AB_{\text{true}}} = \sqrt{2} \implies AB_{\text{true}} = \frac{AC}{\sqrt{2}}$.
  - Isometric edge `AB₁` makes $30^\circ$ with `AC` $\implies \frac{AC/2}{AB_{\text{iso}}} = \cos 30^\circ = \frac{\sqrt{3}}{2} \implies AB_{\text{iso}} = \frac{AC}{\sqrt{3}}$.
- Dividing gives the exact **Isometric Scale Factor**:
  $$\frac{\text{Isometric Length}}{\text{True Length}} = \frac{\cos 45^\circ}{\cos 30^\circ} = \frac{1/\sqrt{2}}{\sqrt{3}/2} = \sqrt{\frac{2}{3}} \approx \mathbf{0.8165 \approx 81.6\%}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Converting Dimensions for Isometric Projection of a Block
**Problem:** A rectangular steel block measures $80\,\text{mm} \times 50\,\text{mm} \times 40\,\text{mm}$ with a centered cylindrical through-hole of diameter $30\,\text{mm}$. Compute the lengths drawn on an **isometric projection**.

**Solution:**
Multiply every true dimension parallel to an isometric axis by $\sqrt{2/3} \approx 0.8165$:
- Length: $80 \times 0.8165 = \mathbf{65.3\,\text{mm}}$
- Width: $50 \times 0.8165 = \mathbf{40.8\,\text{mm}}$
- Height: $40 \times 0.8165 = \mathbf{32.7\,\text{mm}}$
- Hole diameter (rhombus side): $30 \times 0.8165 = \mathbf{24.5\,\text{mm}}$

*(If asked for an **isometric view**, draw using true lengths `80, 50, 40, 30` directly!)*

### Practice Questions (Exam-Style)
1. Construct an **isometric scale** graphically reading up to $100\,\text{mm}$ using the $45^\circ$ (true) and $30^\circ$ (isometric) ray construction.
2. Describe step-by-step the **Four-Center Method** for drawing an isometric circle on the top horizontal plane.
3. Explain why **a sphere's isometric projection** retains its *true diameter* when drawn using an isometric scale—while its *apparent* radius equals $0.8165 \times$ center height!

---

## 4. Quick Revision Summary

- **Magic Number:** $\text{Isometric} / \text{True} = \sqrt{2/3} = \mathbf{0.8165}$.
- **No Hidden Lines Rule:** Conventional isometric drawings omit dashed hidden lines unless strictly essential to show an interior recess.
- **Common Exam Pitfalls:**
  - Never transfer angles directly (a $45^\circ$ chamfer is *not* drawn at $45^\circ$ in isometric—plot its orthogonal $x, y$ offsets and connect endpoints!).
  - Drawing a circle compass-round instead of an isometric ellipse.

---

## 5. References & Further Reading

1. **NPTEL / SWAYAM** — *Engineering Graphics — Isometric Projection*. Official URL: https://nptel.ac.in/
2. **BIS** — *SP 46: Engineering Drawing Practice (Axonometric Projections)*. Official URL: https://www.bis.gov.in/
3. **Public Domain Reference** — Thomas E. French, *A Manual of Engineering Drawing* (1911). Official URL: https://archive.org/details/manualofengineer00frenrich
