# Earthquake Resistant Design & CE Electives Guide (`NCE310` & Electives)

> **Course Metadata**
> - **Program:** B.Tech — Civil Engineering (`CE`)
> - **Year / Semester:** Year 4, Semester 7
> - **Subject:** `NCE421` — Program Elective-II (Site Investigation & Foundation / Earthquake Resistant Design / Municipal Solid Waste / Transportation System / Bridge Engineering / Stochastic Hydrology / Advanced Steel / Environmental Risk)
> - **Unit:** Comprehensive Core Primer
> - **Topic:** IS 1893 Seismic Design, Plus Overview of GIS/RS, Bridges, Disaster Mgmt & Open Electives
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Visual Overview

Seismic design (`NCE310`) prevents structural collapse during major ground motions by prioritizing ductile yielding, strong-column/weak-beam hierarchy, and regular load paths per IS 1893:2016 and IS 13920:2016. Equivalent static analysis converts seismic weight $W$ into design base shear $V_B$ distributed parabolically up building height. Senior `CE` electives (`NCE322/421/441/461/422`, `OCE401/402`) build career specialization across spatial mapping (GIS & Remote Sensing), long-span bridge mechanics, solid/air pollution engineering, and community disaster resilience.

```mermaid
flowchart LR
    A["NCE310 Seismic Design (IS 1893)"] --> B["Base Shear Vb = Ah * W"]
    B --> C["Height Distribution Qi"]
    C --> D["Ductile Detailing (IS 13920)"]
    E["CE Electives Track"] --> F["GIS / RS & Geomatics"]
    E --> G["Bridge & Prestressed Engg"]
    E --> H["Disaster Mgmt & EIA"]
```

## 2. Key Formulas, Design Criteria & Comparison Table

IS 1893:2016 seismic coefficient and base-shear equations:

$$A_h = \frac{Z}{2}\cdot\frac{I}{R}\cdot\frac{S_a}{g}, \qquad V_B = A_h W, \qquad Q_i = V_B \frac{W_i h_i^2}{\sum W_j h_j^2}$$

$$T_a = 0.075\,h^{0.75} \;(\text{bare RC frame}), \qquad T_a = \frac{0.09\,h}{\sqrt{d}} \;(\text{with infill wall})$$

| Course / Elective Cluster | Core Codes | Focus Area & Key Exam Standards |
|---|---|---|
| Seismic Design | `NCE310` | IS 1893 (Zones II–V: $Z=0.10\text{–}0.36$), IS 13920 ductile detailing |
| GIS & Remote Sensing | `NCE322` / `NCE421` | Raster vs vector, NDVI, GSD resolution, UTM/WGS84 |
| Bridge Engineering | `NCE441` | IRC 6 load classes (Class A, AA, 70R), Courbon's method |
| Environmental / Air | `NCE461` | Gaussian plume dispersion, EIA matrix, MSW landfilling |
| Disaster Mgmt / Open | `NCE422`, `OCE401/402` | NDMA hazard-vulnerability-risk, mitigation & green buildings |

Important ductile rules: $R = 3.0$ (OMRF), $5.0$ (SMRF); minimum $A_h$ check per IS 1893 applies for long-period structures; $135^\circ$ seismic stirrup hooks with $6\phi$ extension prevent spalling loss.

## 3. Original Worked Examples & Numericals

### Numerical 1: IS 1893:2016 Design Base Shear
**Problem:** A 5-storey RC office building ($h = 15\text{ m}$, $W = 20{,}000\text{ kN}$) is a Special Moment Resisting Frame ($R = 5.0$, $I = 1.0$) on medium soil (Type II) in Seismic Zone IV ($Z = 0.24$). Calculate $T_a$, $A_h$, and $V_B$ (neglecting infill).

**Solution:**
1. Fundamental natural period:
   $$T_a = 0.075 \times 15^{0.75} = 0.075 \times 7.622 = 0.572\text{ s}$$
2. Spectral acceleration coefficient ($S_a/g$ for medium soil, $0.55 \le T \le 4.0\text{ s}$):
   $$\frac{S_a}{g} = \frac{1.36}{T_a} = \frac{1.36}{0.572} = 2.378$$
3. Horizontal seismic coefficient and base shear:
   $$A_h = \frac{0.24}{2} \times \frac{1.0}{5.0} \times 2.378 = 0.0571 \;(5.71\%)$$
   $$V_B = A_h W = 0.0571 \times 20{,}000 = 1141.4\text{ kN}$$

### Numerical 2: Remote Sensing GSD & Map Scale
**Problem:** A satellite scene covers a $10\text{ km} \times 10\text{ km}$ ground footprint with $2000 \times 2000$ pixels. (a) Find the spatial resolution (GSD). (b) What ground length corresponds to a $4\text{ cm}$ road drawn on a $1:25{,}000$ topographic map?

**Solution:**
1. Ground Sample Distance (GSD):
   $$\text{GSD} = \frac{10{,}000\text{ m}}{2000\text{ pixels}} = 5.0\text{ m/pixel}$$
2. Map-to-ground distance conversion:
   $$L_{\text{ground}} = 0.04\text{ m} \times 25{,}000 = 1000\text{ m} = 1.0\text{ km}$$

## 4. Quick Revision Summary — Exam Pitfalls & Practice Problems

- **Seismic weight live-load fraction:** IS 1893 counts only $25\%$ of imposed load for floors up to $3\text{ kN/m}^2$ and $50\%$ above $3\text{ kN/m}^2$ (zero on roofs).
- **Soft-storey hazard:** Open ground-floor parking eliminates infill stiffness, concentrating drift and causing brittle collapse; design with higher multiplier or shear walls.
- **NDVI bounds:** Normalized Difference Vegetation Index $\frac{NIR - R}{NIR + R}$ lies strictly in $[-1, +1]$; healthy vegetation scores $+0.6\text{ to }+0.9$.
- **Bridge loading trap:** IRC Class 70R wheeled/tracked vehicles govern short-to-medium span bridges over standard Class A lanes.

**Practice Problems:**
1. State the Zone Factor $Z$ for Seismic Zones II, III, IV, and V under IS 1893:2016. *(Ans: $0.10, 0.16, 0.24, 0.36$)*
2. Compute $S_a/g$ for a stiff building with $T_a = 0.30\text{ s}$ on rocky soil ($5\%$ damping). *(Ans: $2.50$ plateau)*
3. If $NIR = 0.55$ and $Red = 0.15$, calculate NDVI. *(Ans: $0.571$)*
4. Explain the core goal of the *strong-column, weak-beam* design principle. *(Ans: Plastic hinges form in beams first, avoiding sudden storey-collapse mechanisms)*

## 5. References & Further Reading

- [Bureau of Indian Standards — IS 1893 & IS 13920](https://www.bis.gov.in/)
- [NPTEL Earthquake Resistant Design — IIT Kanpur](https://nptel.ac.in/courses/105104129)
- [MIT OpenCourseWare — GIS & Spatial Analysis](https://ocw.mit.edu/courses/11-520-a-workshop-on-geographic-information-systems-fall-2005/)
- [National Digital Library of India (NDLI)](https://ndl.iitkgp.ac.in/)
