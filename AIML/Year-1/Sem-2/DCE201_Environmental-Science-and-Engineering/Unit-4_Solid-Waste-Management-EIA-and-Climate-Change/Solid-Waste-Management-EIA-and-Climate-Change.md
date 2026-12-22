# Solid Waste Management, EIA and Climate Change

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `DCE201` — Environmental Science and Engineering
> - **Unit:** Unit 4 — Solid Waste Management EIA and Climate Change
> - **Topic:** MSW hierarchy, composting/landfill/WtE, e-waste & biomedical waste, EIA stages, GHG, acid rain, ozone & treaties
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Effective waste governance follows the **3R/5R hierarchy**—*Reduce → Reuse → Recycle → Recover → Dispose*—to minimize landfill volume, recover materials, and protect groundwater.

### Waste Streams & Treatment Routes

| Waste Category | Characteristic Hazard | Preferred Treatment & Controls |
| --- | --- | --- |
| **Municipal Solid Waste (MSW)** | Methane emissions, leachate, odor | Source segregation → composting / biomethanation (wet), recycling (dry), WtE (combustible), sanitary landfill (inerts) |
| **E-Waste** | Lead, mercury, cadmium, brominated flame retardants | Formal dismantling, hydrometallurgical recovery, Extended Producer Responsibility (EPR) |
| **Biomedical Waste** | Infectious pathogens, sharps, cytotoxic drugs | Color-coded bins (yellow, red, white, blue), autoclaving, microwaving, incineration of anatomical waste |

Sanitary **engineered landfills** differ sharply from open dumps by adding impermeable clay/HDPE bottom liners, leachate collection pipes, daily soil cover, and landfill-gas capture wells.

### Environmental Impact Assessment (EIA)

**EIA** is a proactive legal and technical process evaluating likely ecological, social, and health impacts *before* a major project receives clearance:

```mermaid
flowchart LR
    S1["1. Screening"] --> S2["2. Scoping"]
    S2 --> S3["3. Baseline & Impact Prediction"]
    S3 --> S4["4. Mitigation & EMP"]
    S4 --> S5["5. Public Hearing"]
    S5 --> S6["6. Decision & Monitoring"]
```

### Global Atmospheric Issues & Agreements

- **Greenhouse Effect:** Gases ($\text{CO}_2, \text{CH}_4, \text{N}_2\text{O}, \text{F-gases}$) trap outgoing infrared radiation; human emissions amplify natural warming.
- **Acid Rain:** $\text{SO}_2$ and $\text{NO}_x$ oxidize in clouds to $\text{H}_2\text{SO}_4$ and $\text{HNO}_3$, dropping rain pH below **5.6** and damaging lakes, soils, and marble monuments.
- **Stratospheric Ozone Depletion:** CFCs/halons release $\text{Cl}$/$\text{Br}$ radicals that catalytically destroy $\text{O}_3$, increasing harmful UV-B flux.
- **International Treaties:** The **Montreal Protocol (1987)** successfully phased out ozone-depleting CFCs (and Kigali Amendment targets HFCs). The **Paris Agreement (2015)** commits nations to Nationally Determined Contributions (NDCs) aiming to hold global warming well below $2^\circ\text{C}$ and pursue $1.5^\circ\text{C}$.

---

## 2. Standard Formulas, Balances & Frameworks

**Carbon Dioxide Equivalent ($\text{CO}_2\text{e}$):**
$$\text{Total Emissions } (\text{CO}_2\text{e}) = \sum_i m_i \times \text{GWP}_{100,i}$$
Using standard IPCC AR5 100-year **Global Warming Potential (GWP)** values: $\text{CO}_2 = 1$, $\text{CH}_4 = 28$, $\text{N}_2\text{O} = 265$.

**Landfill Diversion Rate:**
$$\text{Diversion Rate (\%)} = \frac{m_{\text{composted}} + m_{\text{recycled}} + m_{\text{WtE}}}{m_{\text{total generated}}} \times 100$$

---

## 3. Original Worked Examples & Practice Questions

### Solved Example 1: Facility $\text{CO}_2\text{e}$ Inventory
An agro-industrial complex emits $400\text{ t CO}_2$, $5\text{ t CH}_4$, and $0.4\text{ t N}_2\text{O}$ in a quarter. Calculate total emissions in tonnes $\text{CO}_2\text{e}$ using IPCC AR5 $\text{GWP}_{100}$ values ($\text{CO}_2 = 1$, $\text{CH}_4 = 28$, $\text{N}_2\text{O} = 265$).

**Solution:**
$$\text{CO}_2\text{e} = 400(1) + 5(28) + 0.4(265) = 400 + 140 + 106 = 646\text{ t CO}_2\text{e}$$
Notice that although $\text{CH}_4$ and $\text{N}_2\text{O}$ represent barely $1.3\%$ of total mass, they drive **$38.1\%$** of the warming impact.

### Solved Example 2: Municipal Waste Diversion
A town generates $500\text{ t/day}$ of MSW: $55\%$ organic ($275\text{ t}$), $20\%$ recyclables ($100\text{ t}$), $15\%$ inert ($75\text{ t}$), and $10\%$ combustible non-recyclables ($50\text{ t}$). Compute the landfill diversion rate if (a) organics go to composting and recyclables go to MRFs, and (b) combustibles are additionally routed to a Waste-to-Energy (WtE) plant.

**Solution:**
(a) Composting + recycling:
$$\text{Diversion} = \frac{275 + 100}{500} \times 100 = 75\% \quad (125\text{ t/day landfilled})$$
(b) Adding WtE recovery:
$$\text{Diversion} = \frac{275 + 100 + 50}{500} \times 100 = 85\% \quad (75\text{ t/day landfilled})$$

### Practice Questions
1. Explain why **source segregation** into wet, dry, and domestic hazardous streams is critical before composting or WtE.
2. Distinguish between the **Environmental Impact Assessment (EIA)** report and the **Environmental Management Plan (EMP)**.
3. Explain the chemical difference between **stratospheric ozone** (beneficial) and **tropospheric ozone** (harmful).
4. Why is the **Montreal Protocol** widely regarded as the most successful global environmental treaty, whereas climate agreements face tougher implementation?
5. List the four standard color-coded categories for biomedical waste segregation in India and one item for each.

---

## 4. Quick Revision Summary

- Waste hierarchy: **Reduce > Reuse > Recycle > Recover > Sanitary Landfill**.
- Normal unpolluted rain is slightly acidic ($\text{pH} \approx 5.6$ from dissolved $\text{CO}_2$); **acid rain is $\text{pH} < 5.6$**.
- **Montreal Protocol** = ozone layer (CFCs); **Paris Agreement** = climate change (GHGs).
- **Common Exam Pitfalls:**
  - Linking ozone depletion directly to $\text{CO}_2$ (it is caused by halogenated compounds like CFCs/halons).
  - Equating an open garbage dump with a **sanitary landfill** (missing liners, leachate treatment, and gas venting).
  - Omitting the **public hearing** step when outlining the EIA process.

---

## 5. References & Further Reading

- [IPCC — Assessment Reports & GWP Metrics](https://www.ipcc.ch)
- [Chemistry LibreTexts — Atmospheric Chemistry & Ozone](https://chem.libretexts.org)
- [NPTEL — Solid Waste Management & EIA](https://nptel.ac.in)
- [National Digital Library of India (NDLI)](https://ndl.iitkgp.ac.in)
