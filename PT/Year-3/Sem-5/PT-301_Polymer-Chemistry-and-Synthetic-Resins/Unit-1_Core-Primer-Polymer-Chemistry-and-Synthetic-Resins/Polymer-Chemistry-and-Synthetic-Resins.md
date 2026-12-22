# Polymer Chemistry & Synthetic Resins

> **Course Metadata**
> - **Program:** B.Tech — Paint Technology (`PT`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `PT-301` — Polymer Chemistry & Synthetic Resins
> - **Unit:** Unit 1 — Core Primer Polymer Chemistry and Synthetic Resins
> - **Topic:** Alkyds, epoxies, polyurethanes, acrylics, amino/phenolic resins, oil length, AV/HV & low-VOC waterborne trends
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Synthetic coating resins are engineered oligomers/polymers selected for substrate adhesion, chemical resistance, weatherability, and cure mechanism.

| Resin Family | Key Monomers / Chemistry | Curing Mode | Signature Strength |
| :--- | :--- | :--- | :--- |
| **Alkyds** | Polyol + dibasic acid + oil/FA | Oxidative air-dry (or baking) | Cost-effective gloss, brushability |
| **Epoxies** | Bisphenol-A + epichlorohydrin (DGEBA) | 2K amine / polyamide | Chemical & corrosion barrier |
| **Polyurethanes (PU)** | Polyol + aliphatic/aromatic isocyanate | 2K NCO:OH reaction | Abrasion & UV gloss retention (aliphatic) |
| **Acrylics** | Methyl/butyl acrylate, styrene | Thermoplastic / latex / thermoset | Outdoor weathering, color clarity |
| **Amino (MF/UF)** | Melamine/urea + formaldehyde | Stoving co-reactant (120–150 °C) | Hard, mar-resistant OEM films |
| **Phenolics** | Phenol + formaldehyde (resol/novolac) | Heat or catalyst cure | Acid/solvent & electrical resistance |

```mermaid
flowchart LR
    A["Vegetable Oil + Glycerol"] -->|"Alcoholysis (230-250 C)"| B["Monoglyceride"]
    B -->|"Polycondensation + Phthalic Anhydride"| C["Alkyd Resin (Target AV)"]
    D["Short-Oil (30-45%)"] -.->|"Stoving Enamels"| C
    E["Long-Oil (>55%)"] -.->|"Architectural Air-Dry"| C
```

**Oil Length** controls alkyd solubility and drying speed: **short-oil** (<45%, xylene-soluble, industrial baking), **medium-oil** (45–55%, fast air-dry machinery enamels), and **long-oil** (>55%, mineral-spirits soluble, decorative house paints). **Low-VOC & Waterborne Trends** reduce solvent emissions through **waterborne emulsions/PUDs**, **high-solids** (>60–70% NV), **100% solids UV-curable acrylates**, and **powder coatings**.

---

## 2. Standard Formulas, Values & Process Specs

- **Oil Length (OL):** $\text{OL (\%)} = \dfrac{m_{\text{oil}}}{m_{\text{finished resin solids}}} \times 100\%$
- **Acid Value (AV):** $\text{AV} = \dfrac{V \times N \times 56.1}{W}$ (mg KOH/g); convert solution AV to solids basis via $\text{AV}_{\text{solids}} = \dfrac{\text{AV}_{\text{soln}}}{\text{NV fraction}}$.
- **Hydroxyl Value (HV) & Equivalent Weight:**
  $$\text{OH EW} = \frac{56100}{\text{HV}}, \qquad \text{EEW (Epoxy)} = \frac{100 \times \text{Mol. Wt.}}{\%\text{ epoxy groups}}$$
- **2K Stoichiometry:** For target index $I = \text{NCO:OH}$ (typically 1.0–1.1 for PU):
  $$m_{\text{hardener}} = \frac{m_{\text{polyol solids}}}{\text{OH EW}} \times I \times \text{NCO EW}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Alkyd Oil Length Classification
A finished batch yields $500\text{ kg}$ non-volatile alkyd resin prepared using $260\text{ kg}$ refined linseed oil. Determine the oil length and industrial class.

$$\text{OL} = \frac{260}{500} \times 100\% = 52.0\%$$

This classifies as a **medium-oil alkyd** (45–55%), suited to air-drying maintenance and machinery enamels.

### Worked Example 2 — Resin Acid Value & 2K PU Hardener Mass
(a) A $2.50\text{ g}$ sample of 60% NV alkyd solution consumes $4.20\text{ mL}$ of $0.10\text{ N}$ alcoholic KOH. Find $\text{AV}_{\text{soln}}$ and $\text{AV}_{\text{solids}}$.  
(b) Calculate the HDI-trimer hardener ($\text{NCO EW} = 195\text{ g/eq}$) needed for $100\text{ g}$ polyol solids ($\text{HV} = 112.2\text{ mg KOH/g}$) at $\text{NCO:OH} = 1.05$.

$$\text{AV}_{\text{soln}} = \frac{4.20 \times 0.10 \times 56.1}{2.50} = 9.42\text{ mg KOH/g}, \qquad \text{AV}_{\text{solids}} = \frac{9.42}{0.60} = 15.71\text{ mg KOH/g}$$
$$\text{OH EW} = \frac{56100}{112.2} = 500\text{ g/eq}, \qquad m_{\text{hardener}} = \frac{100}{500} \times 1.05 \times 195 = 40.95\text{ g}$$

### Practice Questions
1. Why do aromatic epoxies and aromatic PUs chalk outdoors while aliphatic PUs retain gloss?
2. Compare the **fatty acid process** versus the **monoglyceride (alcoholysis) process** for alkyd manufacture.
3. Explain the purpose of formulating alkyds with a small excess of polyol (*excess OH* or $R$-value > 1.0).
4. List three advantages and one limitation of waterborne acrylic emulsions compared with solvent-borne alkyds.

---

## 4. Quick Revision Summary

- **AV Tracking:** Drop in AV monitors esterification progress; **gelation risk** climbs if excess polyol is too low near end-point.
- **Exam Pitfall:** Always confirm whether AV or HV is reported on **solution basis** or **100% solids basis** before calculating crosslinking ratios!
- **Resin Selection:** Epoxy excels beneath topcoats (barrier/adhesion); aliphatic PU/acrylic excel outdoors (UV stability).
- **VOC Shift:** Waterborne PUDs and UV-cure oligomers cut VOCs sharply while keeping high abrasion performance.

---

## 5. References & Further Reading

- [Chemistry LibreTexts — Condensation Polymers & Resins](https://chem.libretexts.org)
- [MIT OpenCourseWare — Macromolecular Chemistry](https://ocw.mit.edu)
- [NPTEL — Synthetic Resins & Paint Technology](https://nptel.ac.in)
- [BIS Standards — Synthetic Resins & Low-VOC Coating Specs](https://www.bis.gov.in)
