# Transportation and Water Resources Engineering

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `NCE-102` — Introduction to Civil Engineering
> - **Unit:** Unit 4 — Transportation and Water Resources Engineering
> - **Topic:** Road classification, flexible vs rigid pavements, geometric design basics, hydrological cycle, runoff, dams/canals/reservoirs, water supply and sewage treatment overview
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

**Highway engineering** connects regions safely and economically. In India (Nagpur/IRC classification), non-urban roads follow a five-tier hierarchy—**National Highways (NH)**, **State Highways (SH)**, **Major District Roads (MDR)**, **Other District Roads (ODR)**, and **Village Roads (VR)**—supplemented by access-controlled **Expressways**. Safe **geometric design** governs three key elements: **Stopping Sight Distance (SSD)** so drivers can brake before an obstacle, **superelevation ($e$)** banking horizontal curves to counter centrifugal force, and **camber** (cross-slope) draining rainwater quickly off the carriageway.

| Feature | Flexible Pavement (Bituminous) | Rigid Pavement (Cement Concrete) |
| :--- | :--- | :--- |
| **Load transfer** | Grain-to-grain across layered courses | Slab flexural action bridging weak spots |
| **Initial cost & curing** | Lower initial cost; opens quickly | Higher initial cost; needs 28-day curing |
| **Maintenance & lifespan** | Frequent resurfacing; 10–15 yr design life | Low maintenance; 25–30+ yr lifespan |
| **Night visibility & joints** | Dark surface; no contraction joints needed | Brighter glare/visibility; needs dowel/tie joints |

**Water resources engineering** manages fresh water across the **hydrological cycle**: solar evaporation lifts vapor, condensation builds clouds, precipitation falls on catchments, part **infiltrates** into groundwater, and excess flows overland as **surface runoff**. Engineers impound runoff behind **dams** (gravity concrete dams resisting water by self-weight, arch dams transferring thrust to rock abutments, earthen embankment dams for wide valleys) to create **reservoirs** feeding irrigation **canals**, hydropower plants, and municipal supply.

```mermaid
flowchart LR
    A["Raw Water Source"] --> B["Screening & Coagulation"]
    B --> C["Sedimentation & Filtration"]
    C --> D["Disinfection (Chlorination)"]
    D --> E["Distribution Network"]
    E --> F["Sewage Collection"]
    F --> G["Primary -> Secondary (Biological) -> Tertiary Treatment"]
```

**Public health engineering** closes the loop: **water treatment** removes suspended solids and pathogens before distribution, while **sewage treatment** strips coarse debris (primary), decomposes dissolved organics via microbes such as Activated Sludge Process or trickling filters (secondary), and polishes nutrients/pathogens before safe discharge or reuse (tertiary).

## 2. Standard Formulas & Governing Relations

- **Stopping Sight Distance (level road, $v$ in $\text{m/s}$, $t_r$ reaction time in $\text{s}$, longitudinal friction $f$):**
  $$\text{SSD} = v t_r + \frac{v^2}{2 g f}$$
  *(With speed $V$ in $\text{km/h}$: $v = V / 3.6$.)*
- **Equilibrium / design superelevation on horizontal curve (radius $R$ in $\text{m}$):**
  $$e + f = \frac{v^2}{g R} = \frac{V^2}{127 R} \quad (V \text{ in km/h, } R \text{ in m})$$
- **Water balance (hydrological budget equation over time $\Delta t$):**
  $$P - R - G - E - T = \Delta S$$
  where $P$ = precipitation, $R$ = runoff, $G$ = groundwater outflow, $E$ = evaporation, $T$ = transpiration, $\Delta S$ = storage change.
- **Rational method for peak storm runoff ($Q$ in $\text{m}^3/\text{s}$):**
  $$Q = \frac{C \cdot i \cdot A}{3.6}$$
  where $C$ is dimensionless runoff coefficient, $i$ rainfall intensity ($\text{mm/h}$), and $A$ catchment area ($\text{km}^2$).

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Stopping Sight Distance (SSD)
Calculate the SSD on a level two-lane highway for a design speed of $V = 72\text{ km/h}$, driver reaction time $t_r = 2.5\text{ s}$, longitudinal friction $f = 0.35$, and $g = 9.81\text{ m/s}^2$.

**Solution:**
Convert speed to $\text{m/s}$: $v = 72 / 3.6 = 20\text{ m/s}$.
- Lag distance (reaction): $v t_r = 20 \times 2.5 = 50.0\text{ m}$.
- Braking distance: $\dfrac{v^2}{2gf} = \dfrac{20^2}{2(9.81)(0.35)} = \dfrac{400}{6.867} \approx 58.25\text{ m}$.
$$\text{SSD} = 50.0 + 58.25 = 108.25\text{ m}$$

### Worked Example 2 — Peak Catchment Runoff (Rational Formula)
An urban campus catchment covers $A = 0.6\text{ km}^2$ with paved roofs/roads giving runoff coefficient $C = 0.70$. Under a heavy storm of intensity $i = 45\text{ mm/h}$, estimate the peak discharge $Q$ reaching the storm drain.

**Solution:**
$$Q = \frac{C \cdot i \cdot A}{3.6} = \frac{0.70 \times 45 \times 0.6}{3.6} = \frac{18.9}{3.6} = 5.25\text{ m}^3/\text{s}$$

### Practice Questions
1. Explain the functional difference between **camber** and **superelevation** in highway design.
2. What is the maximum permissible superelevation ($e_{\max}$) recommended by IRC in plain and rolling terrain ($7\%$), and why can't curves be banked steeper?
3. Compare gravity dams and embankment (earthen) dams regarding foundation requirements, spillway location, and cost.
4. Distinguish between **coagulation/flocculation** and **disinfection** in a municipal drinking-water treatment plant.
5. Why is **biological (secondary) treatment** necessary before discharging domestic sewage into a river, mentioning BOD?

## 4. Quick Revision Summary

- Rigid pavements carry loads across wide areas by slab bending; flexible pavements rely on thick base/sub-base layers tapering stress down to the subgrade.
- High **BOD** (Biochemical Oxygen Demand) indicates heavy organic pollution that depletes dissolved oxygen in rivers.
- **Common Exam Pitfalls:**
  - Plugging speed in $\text{km/h}$ directly into $v t_r + v^2/(2gf)$ without dividing by $3.6$.
  - Confusing **longitudinal friction** ($f \approx 0.35\text{–}0.40$ for braking) with **lateral friction** ($f \approx 0.15$ for curve skidding).
  - Mixing area units in the Rational Formula ($A$ must be in $\text{km}^2$ with denominator $3.6$ to obtain $\text{m}^3/\text{s}$).
  - Treating sedimentation as a chemical disinfection step (it only settles suspended flocs).

## 5. References & Further Reading

- NPTEL — *Transportation Engineering & Water Resources / Environmental Engineering*: https://nptel.ac.in
- Bureau of Indian Standards (BIS) — *Water Quality (IS 10500) & Highway Material Codes*: https://www.bis.gov.in
- Engineering LibreTexts — *Hydraulics, Hydrology & Environmental Systems*: https://eng.libretexts.org
- MIT OpenCourseWare — *Transportation & Water Systems*: https://ocw.mit.edu
- National Digital Library of India — *Civil Infrastructure Archives*: https://ndl.iitkgp.ac.in
