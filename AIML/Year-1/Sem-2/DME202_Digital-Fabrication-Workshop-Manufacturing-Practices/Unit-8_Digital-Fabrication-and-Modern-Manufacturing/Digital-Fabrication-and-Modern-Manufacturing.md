# Digital Fabrication & Modern Manufacturing (`DME202`)

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `DME202` — Digital Fabrication Workshop Manufacturing Practices
> - **Unit:** Unit 8 — Digital Fabrication and Modern Manufacturing
> - **Topic:** Additive vs subtractive manufacturing, FDM/SLA/SLS 3D printing, STL/G-code workflow, CNC basics, laser cutting, PCB prototyping, shop safety
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Digital fabrication converts CAD geometry directly into machine toolpaths. **Subtractive manufacturing** (CNC, laser cutting) removes material from solid stock—offering isotropic strength, tight tolerances, and crisp finishes at the cost of chip waste. **Additive manufacturing** (3D printing) deposits material **layer-by-layer**—minimizing waste and enabling internal lattices, but showing **anisotropic Z-axis strength** and stair-step surfaces.

| Process | Feedstock & Energy | Strengths / Limits |
| :--- | :--- | :--- |
| **FDM** | PLA/ABS/PETG filament + heated nozzle | Cheap, rugged; needs supports $>45^\circ$ |
| **SLA** | Photopolymer resin + UV laser/LCD | High smoothness; messy UV post-cure |
| **SLS** | Nylon/polymer powder + laser | **Self-supporting** bed; grainy matte surface |

```mermaid
flowchart LR
    A["3D CAD"] --> B[".STL / .3MF Mesh"]
    B --> C["Slicer / CAM<br/>(Layers, infill, paths)"]
    C --> D["G-code / M-code"]
    D --> E["Print / CNC / Laser"]
```

- **CNC Basics:** Stepper/servo axes execute **G-codes** (motion: `G00` rapid, `G01` linear feed, `G02/G03` arcs) and **M-codes** (switches: `M03` spindle CW, `M05` stop, `M08` coolant, `M30` end).
- **Laser Cutting:** $\text{CO}_2$ lasers cut wood/acrylic; fiber lasers cut metals along a thin **kerf** (~0.1–0.2 mm). *Never* cut **PVC/vinyl** (emits toxic chlorine gas).
- **PCB Prototyping:** Exports **Gerber** files for CNC **isolation milling** or chemical etching of FR-4 boards.

---

## 2. Standard Formulas, Specifications & Process Walkthrough

**FDM Layer Count:** $N_{\text{layers}} = \lceil H_{\text{part}} / h_{\text{layer}} \rceil$.

**Laser Kerf Compensation:** For beam kerf $k$, design inner slots as $W_{\text{target}} - k$ and outer tabs as $W_{\text{target}} + k$.

**Sample G-Code Snippet:**

```gcode
G21 G90        ; mm, absolute coords
G00 X0 Y0 Z5   ; Rapid to origin
G01 Z-1 F120   ; Plunge cut
G01 X60 F300   ; Linear cut 60 mm
M30            ; End program
```

**Safety:** Never bypass laser interlocks or stare at beams; run fume extraction for lasers, ABS, and SLA resin; dry-run CNC toolpaths above stock first; wear nitrile gloves handling uncured resin.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — FDM Layer Count & Build Time
A 48 mm tall bracket prints at 0.20 mm layer height with 14.5 s average per layer.
- $N_{\text{layers}} = 48 / 0.20 = 240\text{ layers}$.
- Total time $= 240 \times 14.5 = 3480\text{ s} = 58.0\text{ min}$.

### Worked Example 2 — Laser Kerf Compensation
Two 3.00 mm acrylic sheets form a tab-and-slot joint with measured kerf $k = 0.18\text{ mm}$.
- CAD **slot width:** $3.00 - 0.18 = 2.82\text{ mm}$ (cuts wider to 3.00 mm).
- CAD **tab width:** $3.00 + 0.18 = 3.18\text{ mm}$ (cuts narrower to 3.00 mm).

### Practice Questions
1. Why are FDM parts weakest along the vertical Z-axis?
2. Why does SLS require no printed support structures?
3. Differentiate G-codes and M-codes with two examples each.
4. Why is PVC strictly banned from $\text{CO}_2$ laser cutters?

---

## 4. Quick Revision Summary

- **Additive** = low waste, internal channels, anisotropic; **subtractive** = isotropic strength, fine finish.
- **STL** holds unitless surface triangles only; verify mm vs inches before slicing.
- **G-code** = geometry moves (`G00`, `G01`); **M-code** = machine actions (`M03`, `M30`).
- **Pitfalls:** Confusing rapid `G00` with cutting `G01`; forgetting kerf sign (+/-) on inner slots vs outer tabs.

---

## 5. References & Further Reading

- MIT OpenCourseWare Digital Fabrication: https://ocw.mit.edu
- NPTEL Additive Manufacturing & CNC: https://nptel.ac.in
- NDLI 3D Printing Resources: https://ndl.iitkgp.ac.in
- BIS Manufacturing & Lab Safety: https://www.bis.gov.in
- WorldCat Additive Manufacturing Texts: https://search.worldcat.org
