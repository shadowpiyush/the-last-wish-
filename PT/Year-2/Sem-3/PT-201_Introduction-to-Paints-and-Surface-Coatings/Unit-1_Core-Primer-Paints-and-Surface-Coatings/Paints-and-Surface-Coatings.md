# Introduction to Paints & Surface Coatings

> **Course Metadata**
> - **Program:** B.Tech — Paint Technology (`PT`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `PT-201` — Introduction to Paints & Surface Coatings
> - **Unit:** Unit 1 — Core Primer Paints and Surface Coatings
> - **Topic:** Paint constituents, PVC/CPVC, hiding power, dispersion, drying/curing, corrosion resistance & defects
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A paint is a pigmented liquid suspension that transforms into a continuous, protective solid film after application. Every formulation balances four functional pillars:

| Component | Primary Function | Typical Examples |
| :--- | :--- | :--- |
| **Binder (Resin/Vehicle)** | Continuous film, adhesion, durability | Alkyd, epoxy, acrylic, PU |
| **Pigments & Extenders** | Opacity, color, barrier, cost control | $\text{TiO}_2$ (rutile), talc, barytes |
| **Solvent / Carrier** | Viscosity control for application | Mineral spirits, xylene, water |
| **Additives** | Flow, anti-settling, defoaming, biocides | Driers (Co/Zr), dispersants, UV absorbers |

**Pigment Volume Concentration (PVC) & Critical PVC (CPVC):** PVC measures the dry-film volume fraction occupied by pigment. **CPVC** is the exact packing threshold where binder just fills all interstitial voids between pigment particles. Below CPVC, films remain glossy, non-porous, and impermeable; above CPVC, air voids appear—raising scrub/permeability risks and causing flat sheen and poor barrier protection.

```mermaid
flowchart LR
    A["Pigment Agglomerates"] --> B["Wetting (Surfactant/Resin)"]
    B --> C["Mechanical Grinding (Bead/Sand Mill)"]
    C --> D["Stabilization (Steric / Electrostatic)"]
    D --> E["Stable Fine Dispersion (<15 um)"]
```

**Hiding Power** relies on light scattering governed by refractive index contrast ($\text{TiO}_2$ rutile $n \approx 2.76$ vs binder $n \approx 1.50$) and optimal particle size (~0.20–0.25 μm for visible light). **Drying & Curing** proceed by physical solvent evaporation (lacquers), **coalescence** (waterborne latex), oxidative crosslinking (alkyds with Co/Mn/Zr driers), or chemical two-pack cure (epoxy + amine, polyol + isocyanate). **Anti-corrosive primers** protect steel via **barrier** (MIO), **sacrificial** (zinc-rich), or **inhibitive** (zinc phosphate) mechanisms.

---

## 2. Standard Formulas, Values & Process Specs

- **PVC & CPVC:**
  $$\text{PVC} = \frac{V_p}{V_p + V_b} \times 100\%, \qquad \text{CPVC} = \frac{100}{1 + \dfrac{\text{OA} \times \rho_p}{100 \times \rho_o}}$$
  where $\text{OA}$ = oil absorption (g oil/100 g pigment), $\rho_p$ = pigment density, $\rho_o$ = linseed oil density ($\approx 0.935\text{ g/cm}^3$).
- **Film Thickness & Spreading Rate:**
  $$\text{WFT} = \frac{\text{DFT}}{\text{VS}/100}, \qquad \text{TSR} = \frac{10 \times \text{VS}}{\text{DFT}}\ (\text{m}^2/\text{L}), \qquad \text{PSR} = \text{TSR} \times \text{TE}$$
  ($\text{WFT/DFT}$ in $\mu\text{m}$; $\text{VS}$ = volume solids %; $\text{TE}$ = transfer efficiency).
- **Typical PVC Zones:** High-gloss enamels 15–22%; semi-gloss/satin 25–35%; metal primers 35–45%; flat architectural emulsions 55–80% (often above CPVC).

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — PVC, CPVC & Reduced PVC ($\Lambda$)
A dry film holds $18.0\text{ cm}^3$ pigment and $42.0\text{ cm}^3$ binder. Pigment $\text{OA} = 22\text{ g/100 g}$, $\rho_p = 4.0\text{ g/cm}^3$, and $\rho_o = 0.935\text{ g/cm}^3$. Calculate PVC, CPVC, and $\Lambda = \text{PVC/CPVC}$.

$$\text{PVC} = \frac{18.0}{18.0 + 42.0} \times 100\% = 30.0\%$$
$$\text{CPVC} = \frac{100}{1 + \frac{22 \times 4.0}{100 \times 0.935}} = \frac{100}{1 + 0.9412} = 51.5\%, \qquad \Lambda = \frac{30.0}{51.5} = 0.582$$

Because $\Lambda < 1$, the film is continuous and void-free (semi-gloss regime).

### Worked Example 2 — WFT, TSR & Practical Spreading Rate
An industrial coating has $52\%$ volume solids and requires $65\text{ }\mu\text{m}$ DFT. Find WFT, TSR, and PSR assuming 25% application loss ($\text{TE} = 0.75$).

$$\text{WFT} = \frac{65}{0.52} = 125.0\text{ }\mu\text{m}, \qquad \text{TSR} = \frac{10 \times 52}{65} = 8.0\text{ m}^2/\text{L}$$
$$\text{PSR} = 8.0 \times 0.75 = 6.0\text{ m}^2/\text{L}$$

### Practice Questions
1. Explain why air voids appearing just above CPVC momentarily *increase* dry hiding power.
2. Contrast primary driers (cobalt) with through-driers (zirconium) in alkyd coatings.
3. Diagnose causes and fixes for **orange peel**, **sagging**, **blistering**, and **mud cracking**.
4. Why do zinc-rich primers require thorough blast cleaning (Sa 2.5) to function effectively?

---

## 4. Quick Revision Summary

- **Rule of Thumb:** Gloss and corrosion resistance collapse sharply once $\text{PVC} > \text{CPVC}$.
- **Scattering Power:** Rutile $\text{TiO}_2$ beats anatase in durability and chalk resistance.
- **Exam Pitfall:** Always compute PVC using **volume**, never mass—pigments are 3–4× denser than binders!
- **Dispersion Check:** Hegman gauge measures grind fineness (higher reading = finer dispersion).

---

## 5. References & Further Reading

- [Chemistry LibreTexts — Colloids, Dispersions & Surface Chemistry](https://chem.libretexts.org)
- [BIS Standards — Paints, Varnishes & Test Methods (IS 101)](https://www.bis.gov.in)
- [NPTEL — Surface Coatings & Corrosion Control](https://nptel.ac.in)
- [National Digital Library of India — Paint Technology Primer](https://ndl.iitkgp.ac.in)
