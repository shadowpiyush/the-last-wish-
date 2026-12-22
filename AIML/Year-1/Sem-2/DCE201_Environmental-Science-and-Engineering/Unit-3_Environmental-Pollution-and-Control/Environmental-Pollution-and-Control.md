# Environmental Pollution and Control

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `DCE201` — Environmental Science and Engineering
> - **Unit:** Unit 3 — Environmental Pollution and Control
> - **Topic:** Air pollutants, AQI, ESP/bag filter/scrubber, water BOD/COD/DO, STP/ETP stages, soil/noise/thermal/radioactive pollution
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

**Environmental pollution** is the undesirable introduction of physical, chemical, or biological agents into air, water, or soil at rates exceeding natural assimilation capacity.

### Air Pollution & Control Hardware

Primary pollutants ($\text{SO}_2$, $\text{NO}_x$, $\text{CO}$, $\text{PM}_{2.5}/\text{PM}_{10}$, VOCs) emit directly from stacks and tailpipes; secondary pollutants (tropospheric $\text{O}_3$, sulfuric acid mist, photochemical smog) form through atmospheric reactions. The **Air Quality Index (AQI)** translates major pollutant concentrations into a single color-coded health scale (0–500 in India's National AQI across 8 pollutants).

- **Electrostatic Precipitator (ESP):** Charges particulates with corona discharge and collects them on grounded plates; $>99\%$ efficient on fine fly ash at low pressure drop.
- **Baghouse / Fabric Filter:** Traps dust through porous cloth sleeves; very high efficiency even for sub-micron particles, sensitive to moisture and high gas heat.
- **Wet Scrubber:** Uses liquid spray to capture both soluble gases ($\text{SO}_2$, $\text{NH}_3$) and particulates simultaneously; produces sludge/wastewater needing treatment.

### Water Quality Metrics & Treatment Train

- **DO (Dissolved Oxygen):** Essential for aquatic life; typically healthy streams maintain $>5\text{–}6\text{ mg/L}$.
- **BOD₅:** Oxygen consumed by microbes over 5 days at $20^\circ\text{C}$ to oxidize *biodegradable* organics.
- **COD:** Total oxygen equivalent needed using a strong chemical oxidant ($\text{K}_2\text{Cr}_2\text{O}_7$) for *biodegradable + non-biodegradable* organics; hence $\text{COD} \ge \text{BOD}_5$.

```mermaid
flowchart LR
    Raw["Raw Sewage / Effluent"] --> P["Primary Treatment<br/>Screens, grit chamber, settling"]
    P --> S["Secondary (Biological)<br/>Activated sludge / trickling filter"]
    S --> T["Tertiary (Advanced)<br/>Filtration, UV/Cl₂, RO, N/P removal"]
    T --> Dis["Safe Reuse / Discharge"]
```

Sewage Treatment Plants (**STPs**) target domestic organics/pathogens; Effluent Treatment Plants (**ETPs**) add chemical equalization, neutralization, and heavy-metal precipitation for industrial waste.

### Other Pollution Modes
- **Soil:** Heavy metals, pesticide persistence, industrial spills.
- **Noise:** Unwanted sound harming hearing/sleep, measured in $\text{dB(A)}$.
- **Thermal:** Warm cooling-water discharges lowering DO and stressing aquatic species.
- **Radioactive:** Ionizing radiation ($\alpha, \beta, \gamma$) requiring shielded containment and long-term decay storage.

---

## 2. Standard Formulas, Balances & Frameworks

**Unseeded 5-Day Biochemical Oxygen Demand ($\text{BOD}_5$):**
$$\text{BOD}_5 = \frac{D_1 - D_2}{P} = (D_1 - D_2) \times \text{DF}, \qquad P = \frac{V_{\text{sample}}}{V_{\text{total}}}$$
where $D_1$ and $D_2$ are initial and 5-day DO ($\text{mg/L}$), and $\text{DF}$ is the dilution factor.

**Deutsch–Anderson ESP Efficiency Equation:**
$$\eta = 1 - \exp\!\left(-\frac{w A}{Q}\right)$$
where $w$ is particle drift (migration) velocity ($\text{m/s}$), $A$ is total collector plate area ($\text{m}^2$), and $Q$ is volumetric gas flow rate ($\text{m}^3/\text{s}$).

**Sound Pressure Level (dB):**
$$L_p = 20 \log_{10}\!\left(\frac{p_{\text{rms}}}{p_0}\right), \qquad p_0 = 20\,\mu\text{Pa}$$

---

## 3. Original Worked Examples & Practice Questions

### Solved Example 1: Estimating $\text{BOD}_5$ and Biodegradability
A $10\text{ mL}$ wastewater sample is diluted to $300\text{ mL}$ in a BOD bottle. Initial DO is $D_1 = 8.4\text{ mg/L}$; after 5 days at $20^\circ\text{C}$, DO drops to $D_2 = 3.4\text{ mg/L}$. Calculate $\text{BOD}_5$ and interpret the biodegradability if $\text{COD} = 300\text{ mg/L}$.

**Solution:**
$$\text{DF} = \frac{300}{10} = 30$$
$$\text{BOD}_5 = (8.4 - 3.4) \times 30 = 5.0 \times 30 = 150\text{ mg/L}$$
$$\frac{\text{BOD}_5}{\text{COD}} = \frac{150}{300} = 0.50$$
Because $\text{BOD}_5/\text{COD} \ge 0.4\text{–}0.5$, the wastewater is **readily biodegradable** and suited for biological secondary treatment.

### Solved Example 2: ESP Collection Efficiency
A thermal plant ESP has effective plate area $A = 500\text{ m}^2$, gas flow $Q = 20\text{ m}^3/\text{s}$, and fly-ash drift velocity $w = 0.12\text{ m/s}$. Determine its particulate removal efficiency.

**Solution:**
$$\frac{w A}{Q} = \frac{0.12 \times 500}{20} = 3.0$$
$$\eta = 1 - e^{-3.0} = 1 - 0.0498 = 0.9502 \text{ (95.0\%)}$$

### Practice Questions
1. Differentiate between **primary** and **secondary** air pollutants with two examples each.
2. Why does a thermal power plant discharge into a river simultaneously lower dissolved oxygen?
3. Compare an **ESP** and a **wet scrubber** on pressure drop, gaseous pollutant removal, and secondary waste generation.
4. Why is $\text{COD}$ always greater than or equal to $\text{BOD}_5$ for any industrial effluent sample?
5. Find the plate area required for an ESP to reach $99\%$ efficiency if $Q = 25\text{ m}^3/\text{s}$ and $w = 0.10\text{ m/s}$.

---

## 4. Quick Revision Summary

- Air control devices: **Cyclone** (coarse), **ESP / Baghouse** (fine particulates), **Scrubber** (gases + dust).
- Water treatment stages: **Primary** (physical) → **Secondary** (biological) → **Tertiary** (polishing/disinfection).
- Key ratio: $\text{BOD}_5/\text{COD} > 0.4$ indicates good biological treatability.
- **Common Exam Pitfalls:**
  - Claiming $\text{BOD}_5$ measures *all* organic matter (it omits recalcitrant compounds captured by $\text{COD}$).
  - Adding two decibel values arithmetically (e.g., $60\text{ dB} + 60\text{ dB} = 63\text{ dB}$, not $120\text{ dB}$).
  - Forgetting that scrubbers shift pollutants from air to liquid, creating an effluent stream requiring treatment.

---

## 5. References & Further Reading

- [Chemistry LibreTexts — Environmental Chemistry & Water Quality](https://chem.libretexts.org)
- [Biology LibreTexts — Pollution & Aquatic Health](https://bio.libretexts.org)
- [NPTEL — Air & Water Pollution Control Engineering](https://nptel.ac.in)
- [National Digital Library of India (NDLI)](https://ndl.iitkgp.ac.in)
