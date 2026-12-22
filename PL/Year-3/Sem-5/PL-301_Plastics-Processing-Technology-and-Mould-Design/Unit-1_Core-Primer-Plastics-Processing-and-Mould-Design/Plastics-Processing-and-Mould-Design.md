# Plastics Processing Technology & Mould Design

> **Course Metadata**
> - **Program:** B.Tech — Plastic Technology (`PL`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `PL-301` — Plastics Processing Technology & Mould Design
> - **Unit:** Unit 1 — Core Primer Plastics Processing and Mould Design
> - **Topic:** Injection moulding, extrusion, blow/compression/thermoforming, gating/runners/cooling, shrinkage & defect troubleshooting
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Thermoplastics are shaped by heating above flow temperature, forming under pressure, and cooling to solidify; thermosets cure irreversibly via crosslinking under heat and pressure.

| Process | Best Fit Geometry | Typical Materials | Key Control Variable |
| :--- | :--- | :--- | :--- |
| **Injection Moulding** | Complex 3D precision parts | PP, ABS, PA, PC | Pack pressure, cooling time |
| **Extrusion** | Continuous pipes, films, profiles | PVC, HDPE, LDPE | Screw L/D, die temperature |
| **Blow Moulding** | Hollow bottles, tanks | PET, HDPE | Parison swell / stretch ratio |
| **Compression Moulding** | Heavy thermoset parts | PF, UF, SMC | Cure temperature & dwell |
| **Thermoforming** | Large shallow trays, liners | HIPS, PET, ABS | Sheet sag & vacuum speed |

```mermaid
flowchart LR
    A["Sprue"] --> B["Balanced Runner"]
    B --> C["Gate (Freezes First)"]
    C --> D["Cavity (Pack & Hold)"]
    D --> E["Conformal Cooling & Ejection"]
```

**Mould Design Essentials:** Balanced runner layouts ensure simultaneous cavity fill to prevent uneven packing. **Gates** (pin, submarine, edge, hot-tip) restrict flow to add shear heating, simplify degating, and freeze before the screw retracts. **Cooling channels** occupy 50–70% of cycle time—placing channels 2–3× diameter from the cavity wall ensures uniform heat extraction and suppresses warpage. Adequate **draft angles** (1°–2° minimum) and venting (0.01–0.05 mm) prevent drag marks and diesel burns.

---

## 2. Standard Formulas, Values & Process Specs

- **Injection Clamping Force:** $F_{\text{clamp}} = A_p \times P_c \times k_s$, where $A_p$ is total projected area (cavities + runners), $P_c$ is mean cavity pressure (30–50 MPa for PP/PE, 50–70 MPa for PC/PA), and $k_s$ is safety factor (1.15–1.25).
- **Mould Cavity Sizing (Shrinkage):** $L_m = \dfrac{L_p}{1 - S}$, where $S$ is fractional linear shrinkage (amorphous ~0.4–0.8%; semi-crystalline PP/HDPE ~1.2–2.5%).
- **Cycle Time Estimate:** $t_{\text{cycle}} \approx t_{\text{fill}} + t_{\text{pack}} + t_{\text{cool}} + t_{\text{open/eject}}$, where cooling time scales as $t_{\text{cool}} \propto h^2 / \alpha$ ($h$ = max wall thickness, $\alpha$ = thermal diffusivity).

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Injection Moulding Clamping Force
A 4-cavity mould produces rectangular parts measuring $60\text{ mm} \times 40\text{ mm}$ each, with a runner projected area of $1600\text{ mm}^2$. If mean cavity pressure is $45\text{ MPa}$ and safety factor is $1.20$, find the minimum clamping force in kN and tonne-force.

$$A_p = 4(60 \times 40) + 1600 = 9600 + 1600 = 11200\text{ mm}^2$$
$$F_{\text{theo}} = 11200 \times 45 = 504000\text{ N} = 504\text{ kN}$$
$$F_{\text{clamp}} = 504 \times 1.20 = 604.8\text{ kN} \approx \frac{604.8}{9.81} = 61.7\text{ tonne-force}$$

Select a standard **80-tonne** press for operating margin.

### Worked Example 2 — Cavity Dimension with Mould Shrinkage
Calculate the exact mould cavity length required for a PP housing of target length $120.0\text{ mm}$ assuming linear shrinkage $S = 1.8\%$ ($0.018$).

$$L_m = \frac{120.0}{1 - 0.018} = \frac{120.0}{0.982} = 122.20\text{ mm}$$

*(Note: using $L_p(1+S)$ gives $122.16\text{ mm}$, under-sizing by $0.04\text{ mm}$—significant for snap-fit tolerances.)*

### Practice Questions
1. Why do semi-crystalline polymers shrink significantly more than amorphous polymers?
2. List three root causes and remedies for **sink marks** opposite thick ribs.
3. Explain why **flash**, **short shots**, and **warpage** occur using packing pressure and mould temperature.
4. How does increasing the screw compression ratio affect melting of high-viscosity resins during extrusion?

---

## 4. Quick Revision Summary

| Defect | Primary Cause | Fastest Corrective Action |
| :--- | :--- | :--- |
| **Short Shot** | Insufficient melt/pressure/vent | Raise shot size, melt temp, or vent |
| **Flash** | Low clamp or over-packing | Raise clamp force, cut pack pressure |
| **Sink Mark** | Thick rib shrinks after gate freeze | Add hold pressure, thin ribs ($\le 0.6\times$ wall) |
| **Silver Streaks** | Moisture/degradation | Pre-dry hygroscopic resin (PA, PET, PC) |
| **Burn Mark** | Trapped air compresses (diesel effect) | Slow injection speed, deepen vents |

- **Exam Pitfall:** Wall thickness doubles → cooling time quadruples ($h^2$ law)! Never miss the runner projected area in clamping force problems.

---

## 5. References & Further Reading

- [Engineering LibreTexts — Manufacturing & Polymer Processing](https://eng.libretexts.org)
- [MIT OpenCourseWare — Mechanical Behavior & Processing of Plastics](https://ocw.mit.edu)
- [NPTEL — Plastics Processing & Mould Design](https://nptel.ac.in)
- [BIS Standards — Plastic Moulded Products & Testing](https://www.bis.gov.in)
