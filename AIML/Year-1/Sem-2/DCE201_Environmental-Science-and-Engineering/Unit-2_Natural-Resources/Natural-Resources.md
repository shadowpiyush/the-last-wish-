# Natural Resources

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `DCE201` — Environmental Science and Engineering
> - **Unit:** Unit 2 — Natural Resources
> - **Topic:** Renewable vs. non-renewable, forest/water/mineral/food/energy resources, solar/wind/hydro/biomass/geothermal, soil erosion
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

**Natural resources** are Earth-derived stocks and flows exploited to sustain life and industrial activity. They split into **renewable resources**—which replenish on human timescales if harvest stays below regeneration rate (solar, wind, hydro, forests, fisheries)—and **non-renewable resources**—finite geological stocks formed over millions of years (coal, crude oil, natural gas, metallic ores).

### Key Resource Categories and Stressors

| Resource | Primary Uses | Overexploitation Impacts | Sustainable Management |
| --- | --- | --- | --- |
| **Forests** | Timber, fuelwood, watershed buffer, carbon sink | Biodiversity loss, flash floods, CO₂ release | Social forestry, selective logging, afforestation |
| **Water** | Agriculture (~70% globally), industry, domestic | Aquifer depletion, saltwater intrusion, conflicts | Drip irrigation, rainwater harvesting, reuse |
| **Minerals** | Metals, cement, fertilizers, batteries | Tailings pollution, acid mine drainage, scarring | Urban mining/recycling, low-impact extraction |
| **Food / Land** | Crops, livestock, grazing | Soil salinization, eutrophication, erosion | Crop rotation, integrated pest management |
| **Energy** | Electricity, transport, process heat | GHG emissions, particulate pollution | Efficiency gains, renewable transition |

### Renewable Energy Portfolio

```mermaid
flowchart TB
    RE["Renewable Energy Sources"] --> S["Solar (PV & Thermal)"]
    RE --> W["Wind (Onshore / Offshore)"]
    RE --> H["Hydro (Run-of-river / Pumped)"]
    RE --> B["Biomass (Biogas / Biofuels)"]
    RE --> G["Geothermal (Dry steam / Binary)"]
```

- **Solar PV:** Directly converts photons to DC electricity; modular, zero operational emissions, intermittent.
- **Wind:** Captures kinetic energy of moving air; power scales with the cube of wind speed.
- **Hydropower:** Converts gravitational head to electricity; provides reliable dispatchable storage.
- **Biomass:** Organic waste/crops converted via combustion or anaerobic digestion to heat/biogas.
- **Geothermal:** Extracts steady terrestrial heat for baseload power or district heating.

### Soil Erosion & Degradation
Deforestation, overgrazing, and mono-cropping strip vegetation, accelerating **sheet**, **rill**, and **gully erosion** caused by wind and runoff. Practical controls include **contour plowing**, **terracing**, **strip cropping**, **shelterbelts**, and **mulching**.

---

## 2. Standard Formulas, Balances & Frameworks

**Solar Photovoltaic Array Sizing:**
$$P_{\text{array}} = \frac{E_{\text{daily}}}{\text{PSH} \times \eta_{\text{sys}}}$$
where $E_{\text{daily}}$ is daily energy demand ($\text{kWh/day}$), $\text{PSH}$ is peak sun hours ($\text{h/day}$), and $\eta_{\text{sys}}$ is overall derate efficiency (inverter, dust, temperature, wiring).

**Wind Turbine Power Equation:**
$$P_{\text{wind}} = \frac{1}{2} \rho A v^3 C_p, \qquad A = \pi r^2$$
where $\rho$ is air density ($\text{kg/m}^3$), $v$ is wind speed ($\text{m/s}$), $r$ is blade radius, and $C_p$ is the power coefficient, bounded theoretically by the **Betz limit** ($C_{p,\max} = 16/27 \approx 0.593$).

---

## 3. Original Worked Examples & Practice Questions

### Solved Example 1: Sizing a Rooftop Solar PV System
A small rural clinic requires $E_{\text{daily}} = 12\text{ kWh/day}$. Local irradiance averages $\text{PSH} = 5\text{ h/day}$, and system derate efficiency is $\eta_{\text{sys}} = 0.75$. Find the required array capacity and the number of $400\text{ W}$ solar panels needed.

**Solution:**
$$P_{\text{array}} = \frac{12}{5 \times 0.75} = \frac{12}{3.75} = 3.2\text{ kW} = 3200\text{ W}$$
$$\text{Number of panels} = \frac{3200}{400} = 8\text{ panels}$$

### Solved Example 2: Wind Turbine Output Calculation
A horizontal-axis wind turbine has blade radius $r = 20\text{ m}$ and power coefficient $C_p = 0.40$. Calculate the electrical power captured when air ($\rho = 1.225\text{ kg/m}^3$) blows at $v = 8\text{ m/s}$, and compare against the Betz limit.

**Solution:**
$$A = \pi (20)^2 = 1256.64\text{ m}^2$$
$$P_{\text{avail}} = \frac{1}{2}(1.225)(1256.64)(8^3) = 394{,}082\text{ W} \approx 394.1\text{ kW}$$
$$P_{\text{actual}} = 394.1 \times 0.40 = 157.6\text{ kW}$$
$$P_{\text{Betz}} = 394.1 \times 0.593 = 233.7\text{ kW}$$

### Practice Questions
1. Why can a technically renewable resource (such as groundwater or forests) behave like a non-renewable stock under poor governance?
2. Doubling the wind speed increases theoretical available wind power by what factor? Explain mathematically.
3. Differentiate between **sheet erosion**, **rill erosion**, and **gully erosion**, and name one structural fix.
4. List two environmental drawbacks of large storage hydropower reservoirs.
5. Compare biogas (anaerobic digestion) with direct wood burning for rural household energy.

---

## 4. Quick Revision Summary

- Sustainable yield rule: **harvest rate ≤ regeneration rate**.
- Wind power $\propto v^3$ and bounded by the **Betz limit (59.3%)**.
- Soil conservation: contour plowing, terracing, mulching, shelterbelts.
- **Common Exam Pitfalls:**
  - Claiming wind turbines can achieve 100% mechanical efficiency (impossible due to Betz's limit).
  - Listing **nuclear fuel (uranium)** as renewable—it is finite and non-renewable.
  - Sizing solar PV solely from panel nameplate power without applying system derating losses.

---

## 5. References & Further Reading

- [OpenStax — Physics & Energy Foundations](https://openstax.org)
- [Biology LibreTexts — Natural Resources & Conservation](https://bio.libretexts.org)
- [NPTEL — Renewable Energy & Sustainable Resources](https://nptel.ac.in)
- [IPCC — Special Report on Renewable Energy Sources](https://www.ipcc.ch)
