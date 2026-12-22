# Electrochemical Cells, Solar Cells, and Nanochemistry

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `NCY-102` — Engineering Chemistry
> - **Unit:** Unit 3 — Electrochemistry and Environmental Chemistry
> - **Topic:** Electrochemistry (Dry & Fuel Cells, Electrochemical Cells, Nernst Equation, Solar & Dye-Sensitized Solar Cells, Photovoltaic Cells) & Nanochemistry Synthesis/Classification
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Electrochemistry converts directly between **chemical free energy and electrical energy** without Carnot heat-engine efficiency limits—powering dry cells, EV lithium-ion batteries, hydrogen fuel cells, and anti-corrosion coatings.

```mermaid
flowchart LR
    A["Anode (Oxidation)<br/>e⁻ released (−)"] -->|"External Load<br/>(Electric Current)"| C["Cathode (Reduction)<br/>e⁻ consumed (+)"]
    C -->|"Salt Bridge /<br/>Ion Electrolyte"| A
```

- **Dry Cells (Leclanché / Alkaline):** Primary (non-rechargeable) portable cells using Zn anode and $\text{MnO}_2$ cathode paste.
- **Fuel Cells ($\text{H}_2\text{–O}_2$ PEM / Alkaline):** Continuously convert externally supplied fuel + oxidant into electricity, heat, and clean water ($\text{H}_2 + \frac{1}{2}\text{O}_2 \to \text{H}_2\text{O}$)—far cleaner and higher-efficiency than combustion engines!
- **Solar / Photovoltaic (PV) Cells:** Solid-state $p\text{–}n$ junction (typically silicon) absorbs photons ($h\nu \ge E_g$), separates electron–hole pairs across the built-in depletion field, and drives DC current directly to load.
- **Dye-Sensitized Solar Cells (DSSC / Grätzel Cell):** Photo-sensitizer dye anchored on mesoporous $\text{TiO}_2$ nanoparticles captures visible light, injects electrons into $\text{TiO}_2$, and regenerates via an $\text{I}^-/\text{I}_3^-$ redox electrolyte—low-cost, flexible, and effective in diffuse indoor light.
- **Nanochemistry Synthesis:** Combines *top-down* (ball milling, laser ablation, etching) and *bottom-up* (sol–gel, chemical reduction, precipitation, CVD, hydrothermal) routes for 0D/1D/2D/3D nanomaterials.

---

## 2. Standard Formulas, Derivations & Theorems

- **Standard Cell EMF & Gibbs Free Energy:**
  $$E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}, \qquad \Delta G^\circ = -n F E^\circ_{\text{cell}}$$
  where $F = 96{,}485\,\text{C/mol}$. Spontaneous reaction requires $E_{\text{cell}} > 0$ ($\Delta G < 0$).
- **Nernst Equation (at $298\,\text{K}$):**
  $$E_{\text{cell}} = E^\circ_{\text{cell}} - \frac{0.0591}{n}\log_{10} Q$$
- **Solar Cell Fill Factor (FF) & Power Conversion Efficiency ($\eta$):**
  $$\text{FF} = \frac{V_{\text{mp}} I_{\text{mp}}}{V_{\text{oc}} I_{\text{sc}}}, \qquad \eta = \frac{V_{\text{oc}} I_{\text{sc}}\,\text{FF}}{P_{\text{in}}}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Nernst EMF at Non-Standard Concentrations
**Problem:** Compute the EMF at $298\,\text{K}$ of the Daniell cell $\text{Zn}(s) \mid \text{Zn}^{2+}(0.01\,\text{M}) \parallel \text{Cu}^{2+}(1.0\,\text{M}) \mid \text{Cu}(s)$ given $E^\circ_{\text{Zn}^{2+}/\text{Zn}} = -0.76\,\text{V}$ and $E^\circ_{\text{Cu}^{2+}/\text{Cu}} = +0.34\,\text{V}$.

**Solution:**
1. $E^\circ_{\text{cell}} = 0.34 - (-0.76) = +1.10\,\text{V}$, with $n = 2$.
2. Reaction quotient: $Q = \frac{[\text{Zn}^{2+}]}{[\text{Cu}^{2+}]} = \frac{0.01}{1.0} = 10^{-2}$.
3. Nernst equation:
   $$E_{\text{cell}} = 1.10 - \frac{0.0591}{2}\log_{10}(10^{-2}) = 1.10 - 0.02955(-2) = \mathbf{1.159\,\text{V}}$$
   *(Higher reactant $\text{Cu}^{2+}$ relative to product $\text{Zn}^{2+}$ boosts voltage above $E^\circ$!)*

### Worked Example 2 — Solar Cell Efficiency
**Problem:** A $10\,\text{cm} \times 10\,\text{cm}$ silicon solar cell receives $1000\,\text{W/m}^2$ irradiance and exhibits $V_{\text{oc}} = 0.62\,\text{V}$, $I_{\text{sc}} = 3.5\,\text{A}$, and $\text{FF} = 0.78$. Calculate its efficiency.

**Solution:**
- Incident power: $P_{\text{in}} = 1000 \times (0.10 \times 0.10) = 10.0\,\text{W}$.
- Maximum output power: $P_{\max} = 0.62 \times 3.5 \times 0.78 = 1.693\,\text{W}$.
- Efficiency: $\eta = \frac{1.693}{10.0} \times 100\% = \mathbf{16.9\%}$.

### Practice Questions (Exam-Style)
1. Write anode, cathode, and overall reactions for the alkaline $\text{H}_2\text{–O}_2$ fuel cell and explain two advantages over internal combustion engines.
2. Sketch the working mechanism of a dye-sensitized solar cell (DSSC) clearly labeling $\text{TiO}_2$, dye, electrolyte, and counter electrode.
3. Explain the sol–gel synthesis method for preparing $\text{TiO}_2$ or $\text{SiO}_2$ nanoparticles.

---

## 4. Quick Revision Summary

- **LOAN Mnemonic (Galvanic Cells):** **L**eft, **O**xidation, **A**node, **N**egative.
- **Solar Key Metrics:** Always report $V_{\text{oc}}$, $I_{\text{sc}}$, Fill Factor (FF), and $\eta$.
- **Common Exam Pitfalls:**
  - Flipping products/reactants in $Q$ inside the Nernst equation.
  - Using `cm²` instead of `m²` when multiplying by irradiance in `W/m²`.

---

## 5. References & Further Reading

1. **OpenStax (Rice University)** — *Chemistry 2e* (Ch. 17: Electrochemistry). Official URL: https://openstax.org/details/books/chemistry-2e
2. **Chemistry LibreTexts** — *Electrochemistry, Fuel Cells & Photovoltaics*. Official URL: https://chem.libretexts.org/
3. **NPTEL / SWAYAM** — *Electrochemical Energy Systems*. Official URL: https://nptel.ac.in/
