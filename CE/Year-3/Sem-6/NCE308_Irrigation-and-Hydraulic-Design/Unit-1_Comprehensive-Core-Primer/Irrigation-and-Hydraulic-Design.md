# Hydrology & Irrigation / Hydraulic Design (`NCE304` / `NCE308`)

> **Course Metadata**
> - **Program:** B.Tech — Civil Engineering (`CE`)
> - **Year / Semester:** Year 3, Semester 6
> - **Subject:** `NCE308` — Irrigation & Hydraulic Design
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Precipitation, Hydrographs, Flood Routing, Lacey/Kennedy Canals, Weirs, and Dams
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Visual Overview

Engineering hydrology converts catchment rainfall into runoff hydrographs to forecast floods and size reservoirs. Infiltration losses are abstracted via $\Phi$-index or Horton's curve, while unit hydrographs (linear, time-invariant response to $1\text{ cm}$ effective rainfall) scale storm runoff; Muskingum routing tracks flood wave attenuation downstream. Irrigation and hydraulic design deliver water efficiently using alluvial regime canals (Kennedy's non-silting/non-scouring velocity vs. Lacey's full regime geometry), diversion weirs on permeable beds (Khosla's exit-gradient uplift theory), and gravity dams resisting hydrostatic and uplift pressures.

```mermaid
flowchart LR
    A["Precipitation & Losses (Phi-Index)"] --> B["Effective Rainfall Excess"]
    B --> C["Unit Hydrograph (UH / S-Curve)"]
    C --> D["Flood Routing (Muskingum)"]
    D --> E["Reservoir / Gravity Dam / Weir"]
    E --> F["Alluvial Canal (Kennedy / Lacey)"]
```

## 2. Key Formulas, Design Criteria & Comparison Table

Core hydrology, regime canal, and hydraulic-structure equations:

$$\Delta = \frac{8.64\, B}{D} \;(\text{Duty–Delta}), \qquad S = K\left[xI + (1-x)O\right] \;(\text{Muskingum})$$

$$V_{\text{Kennedy}} = 0.55\, m\, y^{0.64}, \qquad V_{\text{Lacey}} = \left(\frac{Q f^2}{140}\right)^{1/6}, \qquad P = 4.75\sqrt{Q}, \qquad R = \frac{5}{2}\frac{V^2}{f}$$

| Structure / Theory | Key Principle / Equation | Primary Failure Guard |
|---|---|---|
| Kennedy's Theory | Critical velocity ratio $m$ ($B/y$ assumed) | Silting & scouring (bed eddies) |
| Lacey's Theory | Silt factor $f = 1.76\sqrt{d_{50}}$ | Full regime ($V, R, P, S$) |
| Khosla's Weir Theory | Exit gradient $G_E = \frac{H}{d}\frac{1}{\pi\sqrt{\lambda}}$ | Piping & floor uplift |
| Concrete Gravity Dam | Resultant inside middle third ($e \le B/6$) | Overturning, sliding, tension |

Rational peak discharge: $Q_p = \frac{1}{3.6} C I A$ ($Q_p$ in $\text{m}^3/\text{s}$, $I$ in $\text{mm/hr}$, $A$ in $\text{km}^2$). Unit hydrograph duration conversion uses the **S-curve method**.

## 3. Original Worked Examples & Numericals

### Numerical 1: Peak Ordinate of a 4-hr Unit Hydrograph
**Problem:** A 4-hr storm of $8.0\text{ cm}$ total rainfall over a basin with $\Phi$-index $= 0.5\text{ cm/hr}$ produces a flood hydrograph with peak flow $160\text{ m}^3/\text{s}$ and constant baseflow $20\text{ m}^3/\text{s}$. Calculate the peak ordinate of the 4-hr Unit Hydrograph.

**Solution:**
1. Infiltration loss over the 4-hr storm:
   $$\text{Loss} = \Phi \times t = 0.5 \times 4 = 2.0\text{ cm}$$
2. Effective rainfall excess ($ER$):
   $$ER = 8.0 - 2.0 = 6.0\text{ cm}$$
3. Peak direct runoff ($DRO_p$):
   $$DRO_p = 160 - 20 = 140\text{ m}^3/\text{s}$$
4. Peak ordinate of 4-hr UH (per $1\text{ cm}$ excess):
   $$UH_{\text{peak}} = \frac{140}{6.0} = 23.33\text{ m}^3/\text{s}$$

### Numerical 2: Regime Channel Design (Lacey's Theory)
**Problem:** Design a regime irrigation channel carrying $Q = 40\text{ m}^3/\text{s}$ through alluvium with silt factor $f = 1.0$. Compute $V$, $R$, $P$, and bed slope $S$.

**Solution:**
1. Regime velocity:
   $$V = \left(\frac{40 \times 1^2}{140}\right)^{1/6} = (0.2857)^{1/6} = 0.812\text{ m/s}$$
2. Hydraulic radius and wetted perimeter:
   $$R = \frac{5}{2}\frac{0.812^2}{1.0} = 1.647\text{ m}, \qquad P = 4.75\sqrt{40} = 30.04\text{ m}$$
3. Bed slope:
   $$S = \frac{f^{5/3}}{3340\, Q^{1/6}} = \frac{1}{3340 \times 1.849} = 1.62 \times 10^{-4} \approx 1\text{ in }6177$$

## 4. Quick Revision Summary — Exam Pitfalls & Practice Problems

- **Forgetting baseflow subtraction:** Unit hydrographs represent **direct runoff only**; always subtract baseflow before dividing by effective rainfall excess (and add it back afterward).
- **Duty-Delta unit check:** In $\Delta = 8.64B/D$, $\Delta$ is in **metres**, base period $B$ in **days**, and duty $D$ in **hectares/cumec**.
- **Bligh vs. Khosla:** Bligh's creep theory gives equal weight to horizontal and vertical creep; Khosla proves vertical cutoffs at the downstream toe are far more effective against piping.
- **Gravity dam uplift:** Always include triangular/trapezoidal uplift pressure beneath the dam base unless an active drainage gallery reduces it by two-thirds.

**Practice Problems:**
1. Find the delta (in cm) for a crop with base period $120$ days and duty $1400\text{ ha/cumec}$. *(Ans: $74.1\text{ cm}$)*
2. Compute Lacey's silt factor for alluvial sand with median size $d_{50} = 0.36\text{ mm}$. *(Ans: $1.056$)*
3. Find the Thiessen weighted mean rainfall if $A_1=20\text{ km}^2$ ($P_1=40\text{ mm}$) and $A_2=30\text{ km}^2$ ($P_2=60\text{ mm}$). *(Ans: $52\text{ mm}$)*
4. Estimate peak flood discharge using the Rational method for $A=4\text{ km}^2$, $C=0.5$, $I=36\text{ mm/hr}$. *(Ans: $20\text{ m}^3/\text{s}$)*

## 5. References & Further Reading

- [NPTEL Engineering Hydrology — IIT Madras](https://nptel.ac.in/courses/105106201)
- [NPTEL Irrigation and Drainage — IIT Kharagpur](https://nptel.ac.in/courses/105105110)
- [Bureau of Indian Standards — IS 6512 Gravity Dams](https://www.bis.gov.in/)
- [National Digital Library of India (NDLI)](https://ndl.iitkgp.ac.in/)
