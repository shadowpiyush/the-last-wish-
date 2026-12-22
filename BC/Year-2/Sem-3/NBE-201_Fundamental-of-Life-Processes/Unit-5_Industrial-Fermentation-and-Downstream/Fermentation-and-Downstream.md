# Industrial Fermentation and Downstream Harvesting

> **Course Metadata**
> - **Program:** B.Tech — Biochemical Engineering (`BC`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NBE-201` — Fundamental of Life Processes
> - **Unit:** Unit 5 — Industrial Fermentation and Downstream
> - **Topic:** Batch/fed-batch/continuous bioreactors, $k_L a$, cell disruption, centrifugation, chromatography, lyophilization
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A stirred-tank bioreactor provides sterile agitation, aeration, pH/temperature control, and antifoam dosing to convert feedstock into biomass or metabolites. Operating mode depends on substrate inhibition, contamination risk, and desired productivity:

| Mode | Feed / Outlet | Key Advantage | Key Limitation |
| :--- | :--- | :--- | :--- |
| Batch | Closed after inoculation | Simple, low contamination risk | Low volumetric productivity; downtime |
| Fed-batch | Controlled nutrient feed, no outlet | Avoids Crabtree/substrate inhibition | Complex feed profiling; volume build-up |
| Continuous (Chemostat) | Equal feed & outflow ($D = F/V$) | Constant steady state; high output | Washout if $D > \mu_{\max}$; mutation/infection |

In aerobic fermentations, oxygen's low aqueous solubility (~7–8 mg/L at $30^\circ\text{C}$) makes mass transfer across the gas–liquid film the rate-limiting step. Maximizing the volumetric mass transfer coefficient ($k_L a$) via Rushton turbines, ring spargers, and baffles ensures oxygen transfer rate (OTR) keeps pace with cellular oxygen uptake rate (OUR).

```mermaid
flowchart LR
    B["Bioreactor Broth"] --> H["Solid-Liquid Sep. (Centrifugation / Filtration)"]
    H --> D["Cell Disruption (Intracellular Product)"]
    D --> C["Purification (Salt-Out / Chromatography)"]
    C --> F["Polishing & Formulation (Lyophilization)"]
```

Downstream processing (DSP) accounts for 50–80% of bioproduct cost. Intracellular proteins require disruption (high-pressure homogenization, bead milling, or sonication). Clarification uses continuous disk-stack centrifugation or microfiltration, followed by high-resolution chromatography (ion-exchange by charge, size-exclusion by hydrodynamic radius, affinity by specific ligand) and finally **lyophilization** (freeze-drying under vacuum via ice sublimation) to lock in shelf stability without thermal denaturation.

## 2. Standard Formulas, Pathways & Relations

- **Chemostat dilution rate & steady-state balances** (when $\mu = D < D_{\text{crit}}$):
  $$D = \frac{F}{V}, \qquad S^* = K_s\frac{D}{\mu_{\max}-D}, \qquad X^* = Y_{X/S}(S_0 - S^*)$$
- **Washout condition:** $D_{\text{crit}} = \mu_{\max}\frac{S_0}{K_s + S_0}$
- **Oxygen mass transfer rate:**
  $$\text{OTR} = k_L a\,(C^* - C_L), \qquad \text{at steady state } \text{OTR} = \text{OUR} = q_{O_2}X$$
- **Centrifugal terminal settling velocity (Stokes regime):**
  $$v_g = \frac{d_p^2(\rho_p - \rho_f)\omega^2 r}{18\mu_f}$$
- **Relative centrifugal force:** $\text{RCF} = \frac{\omega^2 r}{g}$

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Chemostat Steady-State Concentrations
A continuous culture operates with $\mu_{\max} = 0.50\text{ h}^{-1}$, $K_s = 0.20\text{ g/L}$, $Y_{X/S} = 0.45\text{ g/g}$, and feed substrate $S_0 = 20.0\text{ g/L}$ at dilution rate $D = 0.30\text{ h}^{-1}$. Calculate steady-state $S^*$ and $X^*$.

**Solution:**
$$S^* = 0.20\left(\frac{0.30}{0.50 - 0.30}\right) = 0.20 \times 1.5 = 0.30\text{ g/L}$$
$$X^* = 0.45\,(20.0 - 0.30) = 0.45 \times 19.7 = 8.87\text{ g/L}$$

### Worked Example 2 — Minimum Required $k_L a$
An aerobic culture demands $\text{OUR} = 80\text{ mmol O}_2/(\text{L}\cdot\text{h})$. If saturated dissolved oxygen is $C^* = 0.25\text{ mM}$ and the minimum safe operating level is $C_L = 0.05\text{ mM}$, calculate the required $k_L a$.

**Solution:**
$$k_L a = \frac{\text{OUR}}{C^* - C_L} = \frac{80\text{ mmol/(L}\cdot\text{h)}}{(0.25 - 0.05)\text{ mmol/L}} = 400\text{ h}^{-1}\;(0.111\text{ s}^{-1})$$

### Practice Questions
1. Why is fed-batch operation preferred over batch mode for industrial baker's yeast (*Saccharomyces cerevisiae*) and penicillin fermentations?
2. List three scale-up criteria used when moving from a 2 L benchtop fermenter to a 20,000 L production vessel.
3. Explain the separation principle of ion-exchange vs gel-filtration chromatography during monoclonal antibody purification.
4. Why does lyophilization preserve protein bioactivity better than conventional spray drying?

## 4. Quick Revision Summary

- Keeping $D$ below $D_{\text{opt}}$ avoids sudden washout; maximum biomass productivity $DX$ occurs near $D_{\text{crit}}$.
- Increasing impeller speed raises $k_L a$ (breaking bubbles to boost interfacial area $a$), but excessive shear can lyse mammalian/filamentous cells.
- **Exam Pitfall:** Mixing units in $\text{OTR} = k_L a(C^* - C_L)$—keep $C^*$ and $C_L$ in matching concentration units (`mM` or `mg/L`) with `OUR`.
- **Exam Pitfall:** Omitting the cell-disruption step when designing DSP flowsheets for intracellular products like inclusion-body enzymes.

## 5. References & Further Reading

- [NPTEL — Bioprocess & Biochemical Engineering](https://nptel.ac.in/)
- [MIT OpenCourseWare — 20.309 / 10.449 Biological Engineering](https://ocw.mit.edu/)
- [Biology LibreTexts — Industrial Fermentation & Downstream Processing](https://bio.libretexts.org/Bookshelves/Biotechnology)
- [NCBI Bookshelf — Fermentation Technology Overview](https://www.ncbi.nlm.nih.gov/books/)
