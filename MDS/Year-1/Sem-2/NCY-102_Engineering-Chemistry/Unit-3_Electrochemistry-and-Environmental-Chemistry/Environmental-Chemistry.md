# Environmental Chemistry and Effluent Analysis

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `NCY-102` — Engineering Chemistry
> - **Unit:** Unit 3 — Electrochemistry and Environmental Chemistry
> - **Topic:** Environmental Chemistry (Air & Water Pollution, $\text{NO}_x$, $\text{SO}_x$, $\text{H}_2\text{S}$ Analysis, Liquid Effluent BOD & COD, Pollution Control, Ozone Layer Depletion)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Industrial engineering generates gaseous stacks ($\text{SO}_x, \text{NO}_x, \text{H}_2\text{S}, \text{CO}$, particulates) and liquid effluents loaded with biodegradable and non-biodegradable organics. Quantifying and controlling these emissions protects aquatic ecosystems, human respiratory health, and stratospheric ozone.

```mermaid
flowchart TD
    E["Industrial Emissions"] --> G["Gaseous Effluents<br/>(SO₂, NO_x, H₂S, CO, PM₂.₅)"]
    E --> L["Liquid Effluents<br/>(Organic Load & Heavy Metals)"]
    G --> G1["Control: Scrubbers, ESP,<br/>Catalytic Converters"]
    L --> L1["Metrics: DO, BOD₅, COD"]
    L1 --> L2["Control: ETP (Primary,<br/>Secondary Biological, Tertiary)"]
```

- **BOD vs COD (Critical Exam Comparison):**
  - **Biochemical Oxygen Demand (BOD):** Dissolved oxygen ($\text{mg/L}$) consumed by aerobic microbes breaking down *biodegradable* organics over **5 days at $20^\circ\text{C}$** ($\text{BOD}_5$).
  - **Chemical Oxygen Demand (COD):** Total oxygen equivalent ($\text{mg/L}$) required to chemically oxidize *both biodegradable and non-biodegradable* organics using strong boiling oxidant ($\text{K}_2\text{Cr}_2\text{O}_7 / \text{H}_2\text{SO}_4$). Therefore, **always $\text{COD} \ge \text{BOD}$**!
- **Ozone Depletion:** Stratospheric $\text{O}_3$ absorbs harmful UV-B/UV-C radiation via the Chapman cycle. Chlorofluorocarbons (CFCs) photolyze under UV to release chlorine radicals ($\text{Cl}^\bullet$) that catalytically destroy tens of thousands of $\text{O}_3$ molecules before termination.
- **Gaseous Pollutant Assays:**
  - $\text{SO}_2$: West–Gaeke colorimetric method (sodium tetrachloromercurate + pararosaniline).
  - $\text{NO}_x$: Jacobs–Hochheiser / modified Griess–Saltzman method (pink azo dye measured at ~540 nm).
  - $\text{H}_2\text{S}$: Methylene blue spectrophotometric method or lead-acetate trapping.

---

## 2. Standard Formulas, Derivations & Theorems

- **$\text{BOD}_5$ Dilution Formula:**
  $$\text{BOD}_5 = \frac{\text{DO}_i - \text{DO}_f}{P}, \qquad P = \frac{V_{\text{sample}}}{V_{\text{bottle}}}$$
  (For seeded water, subtract seed oxygen depletion correction.)
- **COD Titration Formula (Back-titration with Ferrous Ammonium Sulfate, FAS):**
  $$\text{COD}\ (\text{mg O}_2/\text{L}) = \frac{(V_{\text{blank}} - V_{\text{sample}}) \times N_{\text{FAS}} \times 8000}{V_{\text{effluent (mL)}}}$$
- **Stratospheric Ozone Catalytic Destruction Cycle:**
  $$\text{Cl}^\bullet + \text{O}_3 \to \text{ClO}^\bullet + \text{O}_2$$
  $$\text{ClO}^\bullet + \text{O} \to \text{Cl}^\bullet + \text{O}_2$$
  Net: $\text{O}_3 + \text{O} \to 2\text{O}_2$ ($\text{Cl}^\bullet$ is regenerated!).

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — $\text{BOD}_5$ Calculation
**Problem:** A $15\,\text{mL}$ wastewater sample is diluted with aerated nutrient water to fill a $300\,\text{mL}$ BOD bottle. Initial dissolved oxygen is $8.8\,\text{mg/L}$, and after 5 days at $20^\circ\text{C}$ it drops to $4.3\,\text{mg/L}$. Find $\text{BOD}_5$.

**Solution:**
1. Dilution fraction: $P = \frac{15}{300} = 0.05$.
2. $\text{BOD}_5 = \frac{8.8 - 4.3}{0.05} = \frac{4.5}{0.05} = \mathbf{90\,\text{mg/L}}$.

### Worked Example 2 — COD Back-Titration Calculation
**Problem:** A $25\,\text{mL}$ industrial effluent sample refluxed with excess $\text{K}_2\text{Cr}_2\text{O}_7$ requires $14.2\,\text{mL}$ of $0.1\,\text{N}$ FAS, while a distilled-water blank requires $22.0\,\text{mL}$. Calculate COD.

**Solution:**
$$\text{COD} = \frac{(22.0 - 14.2) \times 0.1 \times 8000}{25} = \frac{7.8 \times 800}{25} = \mathbf{249.6\,\text{mg/L}}$$

### Practice Questions (Exam-Style)
1. Why is the BOD test standardized at $20^\circ\text{C}$ for 5 days, and why is $\text{COD}$ always greater than or equal to $\text{BOD}_5$?
2. Differentiate between London (classical sulfurous) smog and Los Angeles (photochemical) smog.
3. Explain how electrostatic precipitators (ESPs) and wet flue-gas desulfurization (FGD) scrubbers control air pollution.

---

## 4. Quick Revision Summary

- **Rule of Thumb:** $\text{BOD}_5 / \text{COD} > 0.5 \implies$ readily biodegradable; $< 0.2 \implies$ toxic/refractory industrial waste.
- **Equivalent Weight of $\text{O}_2$:** $8\,\text{g/eq} = 8000\,\text{mg/eq}$ (origin of `8000` in COD formula!).
- **Common Exam Pitfalls:**
  - Computing $(V_{\text{sample}} - V_{\text{blank}})$ instead of $(V_{\text{blank}} - V_{\text{sample}})$ and getting a negative COD.
  - Multiplying by dilution factor $P$ instead of dividing by $P$ in BOD.

---

## 5. References & Further Reading

1. **OpenStax (Rice University)** — *Chemistry 2e* (Acid Rain, Air Quality & Ozone). Official URL: https://openstax.org/details/books/chemistry-2e
2. **Chemistry LibreTexts** — *Environmental Chemistry & Water Quality (BOD/COD)*. Official URL: https://chem.libretexts.org/
3. **NPTEL / SWAYAM** — *Industrial Pollution Control & Environmental Chemistry*. Official URL: https://nptel.ac.in/
