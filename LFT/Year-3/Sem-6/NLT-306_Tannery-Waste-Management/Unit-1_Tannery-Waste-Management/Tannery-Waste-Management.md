# Tannery Waste Management (`NLT-306`)

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 3, Semester 6
> - **Subject:** `NLT-306` — Tannery Waste Management
> - **Unit:** Unit 1 — Tannery Waste Management
> - **Topic:** Water pollution, segregated effluent streams, primary/secondary/ZLD treatment, solid disposal, and water quality
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Conventional leather processing consumes **25–45 L of water per kg of raw hide**, generating high-salinity, organic-rich, and metal-bearing effluents alongside solid scraps. Modern **Common Effluent Treatment Plants (CETPs)** rely on **stream segregation** to isolate toxic inorganic loads before biological oxidation.

| Effluent Stream | Origin Operation | Dominant Pollutants | Segregated Pretreatment |
| :--- | :--- | :--- | :--- |
| **Soak Liquor** | Soaking (salt curing) | High $\text{NaCl}$, TDS ($20000\text{–}40000\text{ mg/L}$), dirt | Solar evaporation pans / mechanical desalting |
| **Beamhouse / Lime-Sulfide** | Unhairing, liming | Sulfide ($\text{S}^{2-}$, $300\text{–}800\text{ mg/L}$), high pH ($11.5\text{–}12.5$), hair, BOD | Catalytic oxidation ($\text{MnSO}_4$ + air) to prevent toxic $\text{H}_2\text{S}$ |
| **Chrome Liquor** | Chrome tanning | $\text{Cr}^{3+}$ ($1500\text{–}4000\text{ mg/L}$), acidic pH ($3.2\text{–}4.0$), sulfates | Chrome Recovery Unit (CRU): $\text{MgO}$ precipitation & $\text{H}_2\text{SO}_4$ redissolution |
| **Composite Dye/Post-Tan** | Retanning, dyeing, fatliquoring | Color, COD, syntans, residual dyes, oils | Equalization, coagulation-flocculation, biological oxidation |

```mermaid
flowchart TD
    A["Segregated Raw Tannery Streams"] --> B["Screening, Grit Removal & Oil Trap"]
    B --> C["Sulfide Oxidation + Chrome Recovery (CRU)"]
    C --> D["Equalization & Primary Clarifier (Alum/Lime/Polymer)"]
    D --> E["Secondary Biological: ASP / Oxidation Ditch / UASB"]
    E --> F["Tertiary: Sand/Carbon Filter + UF + RO"]
    F --> G["ZLD: Multi-Effect Evaporator (MEE) + ATFD Salt Cake"]
```

**Treatment Hierarchy:**
- **Primary:** Screens, grit chambers, equalization (air mixing), pH adjustment, chemical coagulation-flocculation (alum, ferric chloride, polyelectrolytes), and sedimentation—cuts TSS by 75–90% and BOD by 40–55%.
- **Secondary (Biological):** Aerobic Activated Sludge Process (ASP), Extended Aeration, or Anaerobic UASB followed by aerobic polishing—biodegrades dissolved proteins and organics ($\text{BOD}_5$ removal > 90%).
- **Tertiary & Zero Liquid Discharge (ZLD):** High TDS prevents conventional biological removal. Ultrafiltration (UF) protects Reverse Osmosis (RO) membranes; RO permeate (~75–85%) recycles to wet processing, while brine reject enters a **Multi-Effect Evaporator (MEE)** and **Agitated Thin Film Dryer (ATFD)** to crystallize dry solid salt.

**Solid Waste Utilization & Disposal:** Fleshing and trimmings yield glue, gelatin, tallow, or biomethane; chrome shavings convert to leatherboard, protein hydrolysates, or thermal energy; ETP sludge containing chrome requires **secured hazardous-waste landfilling** (impervious HDPE liners + leachate collection).

---

## 2. Standard Formulas, Values & Process Specs

- **BOD & COD Balance:**
  $$\text{BOD}_5 = \frac{(D_1 - D_2)}{P} \quad (\text{mg/L}), \qquad \text{Biodegradability Index} = \frac{\text{BOD}_5}{\text{COD}}$$
  Raw composite tannery effluent typically exhibits $\text{BOD}_5/\text{COD} \approx 0.35\text{–}0.45$ (moderately biodegradable; drops below 0.25 with high non-biodegradable syntans/dyes).
- **Typical Raw vs. Discharge Norms (India CPCB/BIS inland surface reference):**
  - pH: raw 7–11 $\to$ treated **6.0–9.0**
  - TSS: raw 2000–4000 $\to$ treated **$\le 100\text{ mg/L}$**
  - $\text{BOD}_5$ (20 °C): raw 1500–3000 $\to$ treated **$\le 30\text{ mg/L}$**
  - Total Cr: raw 100–250 (composite) $\to$ treated **$\le 2.0\text{ mg/L}$** (Cr(VI) $\le 0.1\text{ mg/L}$)
  - Sulfide ($\text{S}^{2-}$): $\le 2.0\text{ mg/L}$; TDS (non-ZLD coastal/regulated): $\le 2100\text{ mg/L}$.
- **Process Water Quality Specs (Tanning Water):** Hardness $< 100\text{ mg/L}$ as $\text{CaCO}_3$ (hard water precipitates soaps/fatliquors and causes lime blast); Iron $< 0.2\text{ mg/L}$ (causes dark iron-tannin staining on veg/dyed stock).

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Daily Pollution Load & Chrome Recovery
A medium tannery processes $4000\text{ kg}$ raw hides/day generating $35\text{ L/kg}$ composite effluent with $\text{BOD}_5 = 2200\text{ mg/L}$ and $\text{COD} = 5200\text{ mg/L}$. Compute daily wastewater flow, daily $\text{BOD}_5$ mass load, and biodegradability index.

$$Q = 4000 \times 35 = 140000\text{ L/d} = 140\text{ m}^3/\text{d}$$
$$\text{BOD Load} = 140\text{ m}^3/\text{d} \times 2.2\text{ kg/m}^3 = 308\text{ kg/d}, \qquad \frac{\text{BOD}_5}{\text{COD}} = \frac{2200}{5200} = 0.423$$

Since $\text{BOD}_5/\text{COD} \approx 0.42$, biological oxidation is viable after primary removal of sulfide and chromium toxicity.

### Worked Example 2 — RO Recovery & Evaporator Feed Calculation
A ZLD plant treats $1000\text{ m}^3/\text{d}$ of tertiary-filtered tannery effluent via RO at $80\%$ permeate recovery. Calculate daily RO permeate returned to processing and brine reject routed to the MEE.

$$Q_{\text{perm}} = 0.80 \times 1000 = 800\text{ m}^3/\text{d}, \qquad Q_{\text{reject}} = 1000 - 800 = 200\text{ m}^3/\text{d}$$

If raw RO feed TDS is $5500\text{ mg/L}$ and permeate TDS is $150\text{ mg/L}$, reject TDS concentrates nearly five-fold to $\approx 26900\text{ mg/L}$—explaining the high steam energy demand of MEE/ATFD units.

### Practice Questions
1. Why must lime-sulfide beamhouse effluent never mix directly with acidic chrome or pickling liquor inside open drains?
2. Sketch the Chrome Recovery Unit (CRU) precipitation–redissolution reaction using $\text{MgO}$ and $\text{H}_2\text{SO}_4$ and explain why $\text{MgO}$ beats $\text{NaOH}$ for sludge filterability.
3. Explain the roles of hardness and iron content in tannery process water during soaking, vegetable tanning, and fatliquoring.
4. Discuss two cleaner-production measures (e.g., enzymatic unhairing, salt-free preservation) that shrink ETP/ZLD operating costs.

---

## 4. Quick Revision Summary

- **Safety First:** Mixing $\text{S}^{2-}$ (pH > 11) with acidic liquor (pH < 4) releases lethal **$\text{H}_2\text{S}$ gas** instantly—segregate and oxidize sulfides first.
- **TDS Blindspot:** Primary sedimentation and Activated Sludge **cannot remove dissolved NaCl**; only membrane/thermal ZLD (RO + MEE + ATFD) tackles salinity.
- **Cleaner Tanning:** Recovering chrome (CRU), desalting hides before soaking, and enzyme-assisted beamhouse cut chemical load at the source.
- **Exam Pitfall:** High total chromium in raw discharge is predominantly $\text{Cr}^{3+}$ (less toxic than $\text{Cr}^{6+}$), yet improper incineration or oxidation can generate hazardous hexavalent chromium.

---

## 5. References & Further Reading

- [NPTEL — Industrial Wastewater Treatment & Environmental Engineering](https://nptel.ac.in)
- [Bureau of Indian Standards (BIS) — Effluent & Water Quality Test Methods](https://www.bis.gov.in)
- [Engineering LibreTexts — Wastewater Treatment & Membrane Processes](https://eng.libretexts.org)
- [National Digital Library of India — Tannery Effluent & ZLD Resources](https://ndl.iitkgp.ac.in)
