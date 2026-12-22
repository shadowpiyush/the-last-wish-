> **Course Metadata**
> - **Program:** B.Tech — Chemical Engineering (`CHE`)
> - **Year / Semester:** Year 4, Semester 7
> - **Subject:** `NCH-409` — Program Elective - III (Petroleum Refining & Petrochemical Technology / Nano Technology / Bio Process Engineering / Electrochemical Technology / Principle of Polymer Engineering)
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Energy, Petroleum Refining, Green Chemistry, Corrosion, Plant Utilities & EIA
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Process Overview

Senior Chemical Engineering electives connect core unit operations to energy transition, refinery economics, green synthesis, asset integrity, utility integration, and regulatory clearances. This guide maps every elective code to its tested frameworks and quantitative exam tools.

```mermaid
flowchart LR
    A["CHE Senior Electives"] --> B["NCH 312 / 401: Energy & Petroleum"]
    A --> C["NCH 409: Green Chemistry"]
    A --> D["NCH 419: Corrosion Engg"]
    A --> E["NCH 402: Plant Utilities"]
    A --> F["OE-NCH 401/402: EIA & Open Electives"]
```

| Elective Code & Area | High-Yield Concepts | Quantitative / Regulatory Tool |
| --- | --- | --- |
| **`NCH 312` Energy Resources** | Biomass, solar thermal, fuel cells (PEMFC/SOFC), wind, energy storage, LCOE | HHV/LHV balances, Carnot/fuel-cell efficiency |
| **`NCH 401` Petroleum Refining** | Crude assay, ADU/VDU, FCC, hydrocracking, reforming, desulfurization (HDS) | Watson $K$-factor, API gravity, octane/cetane |
| **`NCH 409` Green Chemistry** | 12 Principles, solvent replacement (sc$\text{CO}_2$, ionic liquids), biocatalysis | Atom Economy (AE), E-factor, PMI |
| **`NCH 419` Corrosion Engineering** | Pourbaix diagrams, Evans polarization, cathodic protection (sacrificial vs. ICCP) | Faraday corrosion rate, Tafel slope |
| **`NCH 402` Plant Utilities** | Boilers & BFW treatment, cooling towers (cycles of concentration), compressed air, thermic fluids | Blowdown ratio, steam trap losses, approach |
| **`OE-NCH 401/402` EIA & Sustainability** | Screening, scoping, baseline survey, mitigation, EMP, public hearing | Environmental Impact Assessment matrix, ISO 14001 |

---

## 2. Key Equations & Theoretical Foundations

In **Green Chemistry (`NCH 409`)**, **Atom Economy (AE)** evaluates intrinsic stoichiometric efficiency, whereas **E-factor** measures actual waste generated (including solvents, salts, and work-up streams):

$$\text{AE} = \frac{M_{\text{desired product}}}{\sum M_{\text{reactants}}} \times 100\%, \qquad \text{E-factor} = \frac{\text{Total waste mass (kg)}}{\text{Product mass (kg)}}$$

In **Corrosion Engineering (`NCH 419`)**, uniform metal thickness loss rate (in $\text{mm/yr}$) from corrosion current density $i$ ($\mu\text{A/cm}^2$), equivalent weight $\text{EW} = M/n$, and density $\rho$ ($\text{g/cm}^3$) obeys **Faraday's law**:

$$CR\ (\text{mm/yr}) = \frac{i \cdot M \cdot (3.154 \times 10^7\text{ s/yr})}{n\,F\,\rho} \times 10 = 0.00327\,\frac{i \cdot \text{EW}}{\rho}$$

In **Petroleum Refining (`NCH 401`)**, crude lightness is expressed by **API gravity** (specific gravity $\text{SG}$ at $60^\circ\text{F}$):

$$^\circ\text{API} = \frac{141.5}{\text{SG}} - 131.5$$

In **Plant Utilities (`NCH 402`)**, cooling-tower **blowdown ($B$)** for evaporation rate $E$ and allowable **cycles of concentration ($C$)** is:

$$B = \frac{E}{C - 1}$$

---

## 3. Original Worked Examples & Practice Numericals

### Example 1: Green Chemistry Atom Economy & E-Factor (`NCH 409`)
**Problem:** A synthesis converts reactants into a desired product ($M_P = 120\text{ g/mol}$) and a single stoichiometric byproduct ($M_B = 40\text{ g/mol}$). In plant operation, producing $100\text{ kg}$ of pure product creates $350\text{ kg}$ of total waste (byproduct + spent solvent + wash salts). Compute $\text{AE}$ and $\text{E-factor}$.

**Solution:**
1. **Atom Economy:**
   $$\text{AE} = \frac{120}{120 + 40} \times 100\% = 75.0\%$$
2. **E-factor:**
   $$\text{E-factor} = \frac{350\text{ kg}}{100\text{ kg}} = 3.5\text{ kg waste/kg product}$$
Notice that E-factor is drastically worse than the $0.33\text{ kg/kg}$ theoretical byproduct minimum because of solvent/work-up losses.

### Example 2: Uniform Corrosion Rate via Faraday's Law (`NCH 419`)
**Problem:** Carbon steel ($M = 55.85\text{ g/mol}$, valence $n = 2$, $\rho = 7.87\text{ g/cm}^3$) corrodes uniformly at $i = 10\ \mu\text{A/cm}^2$. Calculate its annual penetration rate in $\text{mm/yr}$.

**Solution:**
Equivalent weight $\text{EW} = 55.85 / 2 = 27.925\text{ g/equiv}$. Applying Faraday's law:
$$CR = 0.00327 \times \frac{10 \times 27.925}{7.87} = 0.00327 \times 35.483 = 0.116\text{ mm/yr}$$
Over a $20$-year service life, specify a corrosion allowance of at least $2.32\text{ mm}$ (rounded to $3\text{ mm}$).

---

## 4. Quick Revision Summary — Exam Pitfalls & Practice Problems

**Common Exam Pitfalls:**
- **API gravity direction:** *Higher* $^\circ\text{API}$ means *lighter* crude (lower SG); water is $10^\circ\text{API}$.
- **Sacrificial vs. ICCP (`NCH 419`):** Use sacrificial anodes (Zn/Mg/Al) for remote/small structures; use **Impressed Current Cathodic Protection (ICCP)** for long pipelines or large marine hulls.
- **Cooling-tower drift vs. blowdown (`NCH 402`):** Increasing cycles of concentration saves makeup water *but* accelerates scaling/fouling if water chemistry isn't controlled.

**Practice Problems:**
1. A crude oil has $\text{SG} = 0.85$ at $60^\circ\text{F}$. Calculate its $^\circ\text{API}$ gravity and classify it as light, medium, or heavy.
2. A cooling tower evaporates $E = 20\text{ m}^3/\text{h}$ at $C = 5$ cycles of concentration. Compute blowdown $B$ and total makeup water (neglecting drift).
3. Explain the three zones (*immunity, passivation, corrosion*) of an iron **Pourbaix ($E\text{–pH}$) diagram**.
4. Outline the key steps in a statutory **Environmental Impact Assessment (EIA)** from screening to Environmental Management Plan (EMP).

---

## 5. References & Further Reading
- [NPTEL — Petroleum Refining, Green Chemistry, Corrosion & Utilities](https://nptel.ac.in)
- [Engineering LibreTexts — Sustainable Energy & Process Utilities](https://eng.libretexts.org)
- [Chemistry LibreTexts — Green Chemistry & Electrochemistry](https://chem.libretexts.org)
- [MIT OpenCourseWare — Energy Systems & Sustainability](https://ocw.mit.edu)
