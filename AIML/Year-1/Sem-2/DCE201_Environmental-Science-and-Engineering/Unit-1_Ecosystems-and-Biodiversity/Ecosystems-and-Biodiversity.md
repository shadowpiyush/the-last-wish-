# Ecosystems and Biodiversity

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `DCE201` — Environmental Science and Engineering
> - **Unit:** Unit 1 — Ecosystems and Biodiversity
> - **Topic:** Biotic/abiotic structure, food webs, 10% law, ecological pyramids, C/N/P cycles, biodiversity & conservation
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

An **ecosystem** is a functional ecological unit where living (**biotic**) communities interact continuously with non-living (**abiotic**) surroundings—sunlight, water, air, minerals, pH, and temperature—through energy flow and nutrient cycling.

- **Producers (Autotrophs):** Green plants, algae, and cyanobacteria that capture solar energy via photosynthesis.
- **Consumers (Heterotrophs):** Primary (herbivores), secondary (carnivores), and tertiary consumers feeding across trophic levels.
- **Decomposers (Saprotrophs):** Fungi and bacteria that break down dead organic matter, recycling inorganic nutrients back to producers.

### Energy Flow vs. Biogeochemical Cycling

Energy flows **unidirectionally** from sunlight through trophic levels and dissipates as metabolic heat; nutrients cycle **repeatedly** across atmosphere, hydrosphere, lithosphere, and biosphere:

```mermaid
flowchart LR
    Sun["Solar Energy"] --> P["Producers<br/>(100%)"]
    P --> C1["Primary Consumers<br/>(10%)"]
    C1 --> C2["Secondary Consumers<br/>(1%)"]
    C2 --> C3["Tertiary Consumers<br/>(0.1%)"]
    P -.-> D["Decomposers"]
    C1 -.-> D
    C2 -.-> D
    D -.->|"Nutrients (C, N, P)"| P
```

Interconnected **food webs** confer greater ecosystem resilience than simple linear **food chains**.

### Ecological Pyramids & Key Nutrient Cycles

- **Pyramid of Numbers:** Can be upright (grassland) or inverted (single tree supporting many insects).
- **Pyramid of Biomass:** Upright on land; often inverted in open oceans (rapidly reproducing phytoplankton).
- **Pyramid of Energy:** **Always upright** because energy dissipates at every transfer.
- **Carbon (C) Cycle:** Balanced between photosynthesis, respiration, oceanic dissolution, and combustion.
- **Nitrogen (N) Cycle:** Relies on microbes for nitrogen fixation ($\text{N}_2 \to \text{NH}_3$), nitrification ($\text{NH}_3 \to \text{NO}_3^-$), and denitrification ($\text{NO}_3^- \to \text{N}_2$).
- **Phosphorus (P) Cycle:** Sedimentary cycle lacking a significant gaseous phase; weathering rocks supply $\text{PO}_4^{3-}$.

### Biodiversity & Conservation Strategies

Biodiversity spans three nested tiers: **genetic diversity** (variation within species), **species diversity** (richness + evenness), and **ecosystem diversity** (habitats and biomes). **Biodiversity hotspots** combine exceptionally high endemism ($\ge 1500$ endemic vascular plant species) with severe habitat loss ($\ge 70\%$ original cover lost). India hosts four major hotspots: Himalaya, Indo-Burma, Western Ghats, and Sundaland.

| Approach | Meaning | Examples |
| --- | --- | --- |
| **In-situ** | Protect species inside natural habitat | National parks, wildlife sanctuaries, biosphere reserves, sacred groves |
| **Ex-situ** | Protect species outside natural habitat | Botanical gardens, zoos, seed banks, cryopreservation |

---

## 2. Standard Formulas, Balances & Frameworks

**Lindeman's 10% Energy Transfer Law:**
$$E_{n} = E_{0} \times (0.1)^{n}$$
where $E_0$ is producer energy and $n$ is the number of trophic transfers above producers.

**Shannon–Wiener Species Diversity Index ($H'$):**
$$H' = -\sum_{i=1}^{S} p_i \ln p_i, \qquad p_i = \frac{n_i}{N}$$
where $S$ is species richness, $n_i$ is individuals of species $i$, and $N$ is total individuals. Pielou's **evenness** is $J' = H' / \ln S$.

---

## 3. Original Worked Examples & Practice Questions

### Solved Example 1: Applying the 10% Law
Phytoplankton in a pond fix $50{,}000\text{ kJ}$ of solar energy. Determine the energy available to primary, secondary, and tertiary consumers, and calculate the cumulative energy lost between producers and tertiary consumers.

**Solution:**
- Primary consumers ($n=1$): $50{,}000 \times 0.1 = 5{,}000\text{ kJ}$
- Secondary consumers ($n=2$): $5{,}000 \times 0.1 = 500\text{ kJ}$
- Tertiary consumers ($n=3$): $500 \times 0.1 = 50\text{ kJ}$
- Energy lost as heat/metabolism: $50{,}000 - 50 = 49{,}950\text{ kJ}$ ($99.9\%$).

### Solved Example 2: Computing Shannon–Wiener Diversity Index
A forest quadrat contains $N = 100$ trees across three species: 50 teak ($p_1 = 0.5$), 30 sal ($p_2 = 0.3$), and 20 neem ($p_3 = 0.2$). Find $H'$ and evenness $J'$.

**Solution:**
$$H' = -\bigl[0.5\ln(0.5) + 0.3\ln(0.3) + 0.2\ln(0.2)\bigr]$$
$$H' = -\bigl[-0.3466 - 0.3612 - 0.3219\bigr] = 1.030$$
Maximum possible diversity for $S=3$ is $H_{\max} = \ln 3 = 1.099$, so evenness is:
$$J' = \frac{1.030}{1.099} = 0.937$$

### Practice Questions
1. Explain why a pyramid of energy can never be inverted even when a marine pyramid of biomass is inverted.
2. Contrast the **phosphorus cycle** with the **nitrogen cycle** in terms of atmospheric reservoirs.
3. State the two quantitative criteria used to designate a global **biodiversity hotspot**.
4. Give two advantages of *in-situ* conservation over *ex-situ* conservation and one situation where *ex-situ* is indispensable.
5. Distinguish between **species richness** and **species evenness** with a short numerical illustration.

---

## 4. Quick Revision Summary

- Energy flows **one way**; nutrients (C, N, P) **cycle**.
- Only ~10% of energy moves up each trophic link, capping food chains at 4–5 levels.
- Conservation: **In-situ** (on-site ecosystem protection) complements **ex-situ** (seed banks, zoos).
- **Common Exam Pitfalls:**
  - Describing decomposers as absent from nutrient cycles—they drive mineralization.
  - Naming a national park as *ex-situ* (it is *in-situ*; zoos and seed banks are *ex-situ*).
  - Claiming phosphorus circulates predominantly as a gas (it is sedimentary).

---

## 5. References & Further Reading

- [Biology LibreTexts — Ecology & Biodiversity](https://bio.libretexts.org)
- [OpenStax — Biology 2e (Ecosystems & Conservation)](https://openstax.org)
- [NPTEL — Environmental Science and Engineering](https://nptel.ac.in)
- [IPCC — Climate, Ecosystems & Biodiversity Summaries](https://www.ipcc.ch)
