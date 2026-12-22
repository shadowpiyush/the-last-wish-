# Water Analysis and Engineering Chemistry Lab Principles

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `NCY-102` — Engineering Chemistry
> - **Unit:** Unit 5 — Polymers and Water Analysis
> - **Topic:** Water Analysis (Hardness, Softening, Alkalinity, Chloride, Free Chlorine) & Core Lab Methods (EDTA, Mohr, Bleaching Powder, FAS, Ostwald Viscometer, Stalagmometer, pH-metric & Conductometric Titrations, Aspirin/Polyurethane Synthesis, UV–Vis Assay)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Water used in boilers, cooling towers, textiles, leather tanneries, and food processing must meet tight chemical specifications—dissolved $\text{Ca}^{2+}/\text{Mg}^{2+}$ salts deposit insulating **boiler scale**, while excess alkalinity or dissolved $\text{O}_2/\text{CO}_2$ accelerates **corrosion**. All concentrations are standardized in **parts per million (ppm) of $\text{CaCO}_3$ equivalent** (convenient because $M_{\text{CaCO}_3} = 100\,\text{g/mol}$!).

```mermaid
flowchart TD
    W["Raw Water Sample"] --> H["Hardness (Ca²⁺, Mg²⁺)<br/>EDTA Complexometric Titration<br/>(EBT indicator, pH 10)"]
    W --> A["Alkalinity (OH⁻, CO₃²⁻, HCO₃⁻)<br/>Double-Indicator Titration<br/>(Phenolphthalein P, Methyl Orange M)"]
    W --> C["Chloride (Cl⁻)<br/>Mohr's Method (AgNO₃ / K₂CrO₄)"]
    H --> S["Softening Methods:<br/>Lime–Soda, Zeolite (Permutit),<br/>Ion-Exchange Resin, RO"]
```

### Alkalinity Diagnostic Table ($P$ = Phenolphthalein, $M$ = Methyl Orange endpoint)

| Titration Case | $\text{OH}^-$ | $\text{CO}_3^{2-}$ | $\text{HCO}_3^-$ |
|---|---|---|---|
| $P = 0$ | $0$ | $0$ | $M$ |
| $P = M$ | $P$ (or $M$) | $0$ | $0$ |
| $P = \frac{1}{2}M$ | $0$ | $2P$ (or $M$) | $0$ |
| $P > \frac{1}{2}M$ | $2P - M$ | $2(M - P)$ | $0$ |
| $P < \frac{1}{2}M$ | $0$ | $2P$ | $M - 2P$ |

### Core Year-1 Chemistry Lab Techniques (Conceptual Map)
1. **EDTA Hardness:** $\text{Na}_2\text{EDTA}$ forms a 1:1 chelate with $\text{Ca}^{2+}/\text{Mg}^{2+}$ at pH 10 (EBT shifts **wine-red → sky-blue**). Boiling removes *temporary* (bicarbonate) hardness so subtracting permanent from total gives temporary!
2. **Mohr's Chloride Assay:** $\text{AgNO}_3$ precipitates white $\text{AgCl}$ first; excess $\text{Ag}^+$ reacts with $\text{K}_2\text{CrO}_4$ to form brick-red $\text{Ag}_2\text{CrO}_4$ endpoint.
3. **Bleaching Powder (Available Chlorine):** Iodometric titration liberating $\text{I}_2$ titrated with $\text{Na}_2\text{S}_2\text{O}_3$ (starch indicator: blue $\to$ colorless).
4. **FAS Redox Strength:** Titration against primary standard $\text{K}_2\text{Cr}_2\text{O}_7$ using internal (diphenylamine / ferroin) or external ($\text{K}_3[\text{Fe(CN)}_6]$) indicator.
5. **Viscosity (Ostwald Viscometer):** Relative flow time $\frac{\eta_1}{\eta_2} = \frac{\rho_1 t_1}{\rho_2 t_2}$.
6. **Surface Tension (Stalagmometer):** Drop-count method $\frac{\gamma_1}{\gamma_2} = \frac{\rho_1 n_2}{\rho_2 n_1}$.
7. **pH-metric & Conductometric Titrations:** Locate sharp equivalence jumps electronically—essential for **colored or turbid** solutions where visual indicators fail!
8. **Syntheses & Spectroscopy:** Aspirin (acetylation of salicylic acid with acetic anhydride), polyurethane (diisocyanate + diol step-growth), and UV–Vis Beer–Lambert calibration curve.

---

## 2. Standard Formulas, Derivations & Theorems

- **$\text{CaCO}_3$ Equivalent Conversion:**
  $$\text{Equivalent as CaCO}_3\ (\text{mg/L}) = \text{Concentration (mg/L)} \times \frac{50}{\text{Equivalent weight of species}}$$
  *(Multiplication factors: $\text{CaCO}_3$: $1.0$; $\text{Ca(HCO}_3)_2$: $100/162$; $\text{Mg(HCO}_3)_2$: $100/146$; $\text{CaSO}_4$: $100/136$; $\text{MgSO}_4$: $100/120$; $\text{CaCl}_2$: $100/111$; $\text{MgCl}_2$: $100/95$.)*
- **Relationship Between Units:**
  $$1\,\text{ppm} = 1\,\text{mg/L} = 0.07\,^\circ\text{Cl (Clark)} = 0.1\,^\circ\text{Fr (French)}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Total, Temporary & Permanent Hardness Calculation
**Problem:** A water sample contains: $\text{Ca(HCO}_3)_2 = 32.4\,\text{mg/L}$, $\text{Mg(HCO}_3)_2 = 14.6\,\text{mg/L}$, $\text{CaSO}_4 = 27.2\,\text{mg/L}$, $\text{MgCl}_2 = 19.0\,\text{mg/L}$, and $\text{NaCl} = 58.5\,\text{mg/L}$. Calculate temporary, permanent, and total hardness in ppm of $\text{CaCO}_3$.

**Solution:** *(Note: $\text{NaCl}$ contributes **zero** hardness!)*
- Temporary:
  - $\text{Ca(HCO}_3)_2$: $32.4 \times \frac{100}{162} = 20.0\,\text{ppm}$
  - $\text{Mg(HCO}_3)_2$: $14.6 \times \frac{100}{146} = 10.0\,\text{ppm}$
  - **Temporary hardness** = $20 + 10 = \mathbf{30.0\,\text{ppm}}$
- Permanent:
  - $\text{CaSO}_4$: $27.2 \times \frac{100}{136} = 20.0\,\text{ppm}$
  - $\text{MgCl}_2$: $19.0 \times \frac{100}{95} = 20.0\,\text{ppm}$
  - **Permanent hardness** = $20 + 20 = \mathbf{40.0\,\text{ppm}}$
- **Total hardness** = $30.0 + 40.0 = \mathbf{70.0\,\text{ppm}}$ ($\text{CaCO}_3$ eq).

### Worked Example 2 — Double-Indicator Alkalinity Identification
**Problem:** $100\,\text{mL}$ of water requires $12.0\,\text{mL}$ of $0.02\,\text{N}$ $\text{H}_2\text{SO}_4$ to phenolphthalein endpoint ($P$) and an *additional* $18.0\,\text{mL}$ to methyl orange endpoint. Identify the ions and compute their concentrations in ppm of $\text{CaCO}_3$.

**Solution:**
1. Note **total** acid to methyl orange: $V_M = 12.0 + 18.0 = 30.0\,\text{mL}$, while $V_P = 12.0\,\text{mL}$.
2. Convert to ppm $\text{CaCO}_3$:
   - $P = \frac{12.0 \times 0.02 \times 50{,}000}{100} = 120\,\text{ppm}$
   - $M = \frac{30.0 \times 0.02 \times 50{,}000}{100} = 300\,\text{ppm}$
3. Since $P < \frac{1}{2}M$ ($120 < 150$), the ions are **$\text{CO}_3^{2-}$ and $\text{HCO}_3^-$**:
   - $\text{CO}_3^{2-} = 2P = \mathbf{240\,\text{ppm}}$
   - $\text{HCO}_3^- = M - 2P = 300 - 240 = \mathbf{60\,\text{ppm}}$

### Practice Questions (Exam-Style)
1. Compare lime–soda, zeolite, and ion-exchange resin water softening for suitability as high-pressure boiler feedwater.
2. Explain why the stalagmometer formula puts $n_2$ in the numerator while Ostwald's viscometer formula puts $t_1$ in the numerator.
3. Sketch the conductometric titration curve of a **weak acid ($\text{CH}_3\text{COOH}$) vs strong base ($\text{NaOH}$)** and explain each slope segment.

---

## 4. Quick Revision Summary

- **Alkalinity Trap:** Always check whether the question gives *additional* acid after $P$ or *cumulative* total acid $M$!
- **Hardness Trap:** Ignore $\text{Na}^+, \text{K}^+, \text{Cl}^-, \text{SO}_4^{2-}$ salts of monovalent cations and $\text{SiO}_2$—they do **not** cause soap-precipitating hardness!

---

## 5. References & Further Reading

1. **Chemistry LibreTexts** — David Harvey, *Analytical Chemistry 2.1* (Complexometric, Redox & Precipitation Titrations). Official URL: https://chem.libretexts.org/
2. **NPTEL / SWAYAM** — *Engineering Chemistry (Water Technology & Lab)*. Official URL: https://nptel.ac.in/
3. **OpenStax (Rice University)** — *Chemistry 2e* (Ch. 14: Acid–Base Equilibria & Titrations). Official URL: https://openstax.org/details/books/chemistry-2e
