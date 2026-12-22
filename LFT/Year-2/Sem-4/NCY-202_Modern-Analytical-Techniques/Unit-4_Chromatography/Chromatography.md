# Chromatography (TLC, HPLC, GC)

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `NCY-202` — Modern Analytical Techniques
> - **Unit:** Unit 4 — Chromatography
> - **Topic:** Partition/adsorption principles, van Deemter plate theory, TLC ($R_f$), HPLC instrumentation & reversed-phase, GC detectors & carrier gases
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Chromatography separates complex chemical mixtures by distributing solutes between a **stationary phase** (fixed solid or immobilized liquid) and a **mobile phase** (flowing gas or liquid). Differential affinity causes components to travel at distinct speeds and elute as resolved bands.

**Thin-Layer Chromatography (TLC):** A rapid planar technique using silica gel or alumina coated on glass/aluminum. Solvent rises by capillary action; analytes are identified by the dimensionless retardation factor $R_f$. Polar analytes stick tightly to polar silica (low $R_f$); nonpolar analytes travel near the solvent front (high $R_f$).

**High-Performance Liquid Chromatography (HPLC):** Forces liquid mobile phase at high pressure ($100\text{–}400\text{ bar}$) through microparticulate columns ($3\text{–}5\text{ }\mu\text{m}$). **Reversed-phase HPLC** (most common: nonpolar $\text{C}_{18}$ stationary phase + polar water/acetonitrile/methanol mobile phase) elutes polar species first and nonpolar species last. Suitable for thermally labile, high-boiling molecules such as dyes, vegetable tannins, peptides, and surfactants.

**Gas Chromatography (GC):** Uses an inert carrier gas ($\text{He}, \text{N}_2, \text{H}_2$) to sweep *volatile, thermally stable* analytes through a heated capillary column ($15\text{–}60\text{ m}$). Separation depends on boiling point and stationary-phase polarity. Typical detectors include **FID** (Flame Ionization Detector — universal for organic $\text{C–H}$ bonds) and **TCD** (Thermal Conductivity — universal, non-destructive).

```mermaid
flowchart LR
    MIX["Mixture Injection"] --> SP["Stationary vs Mobile Phase"]
    SP --> TLC["TLC: Planar, R_f Screening"]
    SP --> HPLC["HPLC: High-P Liquid, Non-Volatile (Dyes/Tannins)"]
    SP --> GC["GC: Inert Gas, Volatile (Solvents/FAMEs)"]
```

| Technique | Mobile / Stationary Phase | Typical Sample | Key Detector / Readout |
| :--- | :--- | :--- | :--- |
| TLC | Organic solvent / Silica gel | Screening dyes, reactions | UV lamp, iodine, $R_f$ |
| HPLC (RP) | $\text{H}_2\text{O}$–$\text{ACN}$ / $\text{C}_{18}$ bonded silica | Dyes, tannins, drugs, proteins | UV-Vis / PDA, RID, MS |
| GC | $\text{He}$ or $\text{N}_2$ / PDMS capillary | Solvents, VOCs, fatliquor fatty acids | FID, TCD, ECD, MS |

---

## 2. Standard Formulas & Governing Equations

- **TLC Retardation Factor & Retention Factor ($k'$):**
  $$R_f = \frac{d_{\text{solute}}}{d_{\text{solvent front}}} \quad (0 \le R_f \le 1), \qquad k' = \frac{t_R - t_0}{t_0}$$
- **Column Efficiency (Theoretical Plates $N$ & Plate Height $H$):**
  $$N = 16\left(\frac{t_R}{w_b}\right)^2 = 5.54\left(\frac{t_R}{w_{1/2}}\right)^2, \qquad H = \frac{L}{N}$$
- **van Deemter Equation (zone broadening vs. linear velocity $u$):**
  $$H = A + \frac{B}{u} + C\,u$$
  where $A$ = eddy diffusion (multiple paths), $B/u$ = longitudinal diffusion, $C\,u$ = mass-transfer resistance.
- **Resolution ($R_s$) & Selectivity ($\alpha$):**
  $$R_s = \frac{2(t_{R2} - t_{R1})}{w_{b1} + w_{b2}} = \frac{\sqrt{N}}{4}\left(\frac{\alpha - 1}{\alpha}\right)\left(\frac{k'_2}{1 + k'_2}\right), \qquad \alpha = \frac{k'_2}{k'_1}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Theoretical Plates and Resolution on an HPLC Column
On a $150\text{ mm}$ $\text{C}_{18}$ column, dead time $t_0 = 1.2\text{ min}$. Two dye isomers elute at $t_{R1} = 5.4\text{ min}$ ($w_{b1} = 0.40\text{ min}$) and $t_{R2} = 6.2\text{ min}$ ($w_{b2} = 0.44\text{ min}$). Calculate $N_1$, $H_1$, $k'_1$, and $R_s$.

**Solution:**
$$N_1 = 16\left(\frac{5.4}{0.40}\right)^2 = 16(13.5)^2 = 2916\text{ plates}, \qquad H_1 = \frac{150\text{ mm}}{2916} = 0.0514\text{ mm}$$
$$k'_1 = \frac{5.4 - 1.2}{1.2} = 3.50, \qquad R_s = \frac{2(6.2 - 5.4)}{0.40 + 0.44} = \frac{1.6}{0.84} = 1.90$$
Since $R_s > 1.5$, the two isomers achieve **baseline separation**.

### Worked Example 2 — TLC Spot Identification
A solvent front travels $8.0\text{ cm}$ above the baseline. Two spots from a chrome-dye mixture sit at $2.4\text{ cm}$ and $5.6\text{ cm}$. Calculate $R_f$ and deduce relative polarity on silica gel.

**Solution:**
$$R_{f1} = \frac{2.4}{8.0} = 0.30, \qquad R_{f2} = \frac{5.6}{8.0} = 0.70$$
On polar silica gel, spot 1 ($R_f = 0.30$) binds more strongly and is **more polar** than spot 2 ($R_f = 0.70$).

### Practice Questions
1. Explain why gradient elution in HPLC solves the *general elution problem* better than isocratic elution.
2. Why does $\text{H}_2$ carrier gas allow higher optimal linear velocity than $\text{N}_2$ on a van Deemter plot?
3. Fatty acids in leather fatliquors must be converted to methyl esters (FAMEs) before GC analysis—explain why.
4. Distinguish *normal-phase* and *reversed-phase* chromatography in terms of how increasing water content affects retention.

---

## 4. Quick Revision Summary

- **Baseline resolution threshold:** $R_s \ge 1.5$ corresponds to $>99.7\%$ peak separation; $R_s = 1.0$ has $\sim 2\%$ overlap.
- **Open-tubular (capillary) GC advantage:** $A = 0$ in the van Deemter equation because there is no packing material.
- **Exam pitfalls:**
  - Measuring $d_{\text{solute}}$ from the bottom edge of the TLC plate instead of the *spotting origin line*.
  - Mixing $w_b$ (base width, factor $16$) with $w_{1/2}$ (half-height width, factor $5.54$).
  - Forgetting that FID gives negligible response to $\text{H}_2\text{O}, \text{CO}_2$, and $\text{N}_2$.

---

## 5. References & Further Reading

- [Chemistry LibreTexts — Chromatography Principles & Instrumentation](https://chem.libretexts.org)
- [MIT OpenCourseWare — Analytical Separation Methods](https://ocw.mit.edu)
- [NPTEL — Instrumental Methods of Chemical Analysis (Chromatography)](https://nptel.ac.in)
- [NDLI — Separation Science Notes](https://ndl.iitkgp.ac.in)
