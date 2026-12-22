# Transportation Engineering-II (`NCE307`)

> **Course Metadata**
> - **Program:** B.Tech — Civil Engineering (`CE`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NCE307` — Transportation Engineering-II
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Railway Track, Turnouts, Gradient, Airport Runways/Wind-Rose, and Harbours/Docks
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Visual Overview

Multimodal transport infrastructure integrates steel-wheel railways, aviation runways, and maritime ports. Railway permanent way distributes axle loads sequentially from rails through sleepers and ballast onto the subgrade; curves require cant (superelevation) and grade compensation, while turnouts divert trains safely between tracks. Airport planning orients runways via wind-rose diagrams to maximize headwind coverage ($\ge 95\%$) and applies ICAO elevation, temperature, and gradient corrections to basic runway length. Harbour engineering shelters vessels using breakwaters, dredged approach channels, quay walls, and dry/wet docks.

```mermaid
flowchart LR
    A["Multimodal Transport Core"] --> B["Railways"]
    A --> C["Airports"]
    A --> D["Harbours & Docks"]
    B --> E["Track, Cant, Turnouts, Gradients"]
    C --> F["Wind-Rose & ICAO Runway Corrections"]
    D --> G["Breakwaters, Quay Walls & Locks"]
```

## 2. Key Formulas, Design Criteria & Comparison Table

Railway geometry, turnout, and airport design parameters:

$$e_{\text{eq}} = \frac{G V^2}{127 R}, \qquad R = \frac{1720}{D^\circ} \;(\text{30 m chord}), \qquad N = \cot\alpha \;(\text{crossing number})$$

| Railway Gauge | Width (m) | Max Cant (mm) | Grade Compensation ($/^\circ$) | Max Degree of Curve |
|---|---|---|---|---|
| Broad Gauge (BG) | $1.676$ | $165$ ($185$ high-speed) | $0.04\%$ | $10^\circ$ |
| Metre Gauge (MG) | $1.000$ | $100$ | $0.03\%$ | $16^\circ$ |
| Narrow Gauge (NG) | $0.762$ | $75$ | $0.02\%$ | $40^\circ$ |

ICAO runway correction sequence (applied strictly in order):
1. **Elevation:** $+7\%$ per $300\text{ m}$ rise above Mean Sea Level (MSL).
2. **Temperature:** $+1\%$ per $1^\circ\text{C}$ rise of Airport Reference Temperature ($ART$) above standard temperature ($T_s = 15 - 0.0065\,\text{Elev}$). Check cap: combined elevation + temp increase $\le 35\%$.
3. **Effective Gradient:** $+20\%$ per $1\%$ effective gradient.

## 3. Original Worked Examples & Numericals

### Numerical 1: Equilibrium Cant & Compensated Gradient (BG)
**Problem:** A Broad Gauge ($G = 1.676\text{ m}$) track has a $4^\circ$ curve on a ruling gradient of $1\text{ in }150$ ($0.667\%$). Calculate (a) equilibrium cant for $V = 70\text{ km/h}$, and (b) steepest permissible compensated gradient.

**Solution:**
1. Radius of the $4^\circ$ curve (30 m chord):
   $$R = \frac{1720}{4} = 430\text{ m}$$
2. Equilibrium cant:
   $$e_{\text{eq}} = \frac{G V^2}{127 R} = \frac{1.676 \times 70^2}{127 \times 430} = 0.1504\text{ m} = 150.4\text{ mm} < 165\text{ mm (OK)}$$
3. Grade compensation on BG ($0.04\%$ per degree):
   $$\text{Compensation} = 0.04 \times 4 = 0.16\%$$
   $$\text{Compensated gradient} = 0.667\% - 0.16\% = 0.507\% \approx 1\text{ in }197$$

### Numerical 2: ICAO Runway Length Correction
**Problem:** A proposed airport at $600\text{ m}$ elevation has $ART = 28^\circ\text{C}$, basic runway length $L_0 = 1800\text{ m}$, and effective gradient $0.5\%$. Determine the final design runway length.

**Solution:**
1. Elevation correction ($+7\%$ per $300\text{ m}$):
   $$L_1 = 1800 \times \left(1 + 0.07 \times \frac{600}{300}\right) = 1800 \times 1.14 = 2052\text{ m}$$
2. Temperature correction ($T_s = 15 - 0.0065 \times 600 = 11.1^\circ\text{C}$; rise $= 28 - 11.1 = 16.9^\circ\text{C}$):
   $$L_2 = 2052 \times 1.169 = 2398.8\text{ m}$$
   Check combined increase: $(2398.8 - 1800)/1800 = 33.3\% < 35\%$ (valid).
3. Effective gradient correction ($+20\%$ per $1\%$):
   $$L_3 = 2398.8 \times (1 + 0.20 \times 0.5) = 2638.7\text{ m} \approx 2640\text{ m}$$

## 4. Quick Revision Summary — Exam Pitfalls & Practice Problems

- **Coning of wheels:** Railway wheels are coned at a slope of $1\text{ in }20$ inward to center the axle on straight tracks and reduce flange wear on curves.
- **Wrong runway correction order:** Never add all three correction percentages together directly; apply elevation, then temperature (check $35\%$ cap), then gradient multiplicatively.
- **Wind-rose Types:** Type I tracks wind direction and duration only; Type II adds wind velocity bands to verify crosswind components.
- **Rubble-mound vs. vertical breakwater:** Rubble-mound breakwaters dissipate wave energy via armored stone/tetrapods on soft beds; vertical-wall breakwaters reflect waves in deep rock-bottom water.

**Practice Problems:**
1. Calculate the crossing angle for a $1\text{ in }12$ railway turnout (Right-Angle method). *(Ans: $4^\circ 45' 49''$)*
2. Find the basic sleeper density for $13\text{ m}$ BG rails specified as $M + 7$. *(Ans: $20$ sleepers/rail)*
3. What is the standard ICAO crosswind component limit for large jets (Code 4)? *(Ans: $37\text{ km/h}$ or $20\text{ knots}$)*
4. Differentiate between a *wet dock* (impounded basin) and a *dry dock* (graving repair dock). *(Ans: Wet keeps constant depth for loading; dry empties for hull repair)*

## 5. References & Further Reading

- [NPTEL Railway, Airport and Harbour Engineering — IIT Madras](https://nptel.ac.in/courses/105106058)
- [MIT OpenCourseWare — Airport Systems Planning](https://ocw.mit.edu/courses/16-781j-planning-and-design-of-airport-systems-spring-2003/)
- [Engineering LibreTexts — Transportation Engineering](https://eng.libretexts.org/Bookshelves/Civil_Engineering)
- [National Digital Library of India (NDLI)](https://ndl.iitkgp.ac.in/)
