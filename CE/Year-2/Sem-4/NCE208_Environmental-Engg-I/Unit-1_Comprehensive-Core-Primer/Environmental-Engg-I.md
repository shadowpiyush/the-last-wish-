# Environmental Engineering-I (`NCE208`)

> **Course Metadata**
> - **Program:** B.Tech — Civil Engineering (`CE`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `NCE208` — Environmental Engg – I
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Water Demand, Intake, Coagulation, Sedimentation, Filtration, Disinfection, and Distribution
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Visual Overview

Municipal water supply engineering delivers safe, potable water from raw surface or groundwater sources to consumers at adequate pressure. Planning starts with population forecasting and per-capita demand estimates (including peak hourly factors). Raw water passes through a sequential treatment train: screening and plain sedimentation remove coarse solids, coagulation-flocculation destabilizes fine colloids, filtration captures remaining turbidity and pathogens, and chlorination disinfects while preserving a protective residual in the distribution network.

```mermaid
flowchart LR
    A["Intake & Screening"] --> B["Aeration / Flash Mix (Alum)"]
    B --> C["Flocculation & Sedimentation"]
    C --> D["Rapid Sand Filtration"]
    D --> E["Chlorination (Disinfection)"]
    E --> F["Service Reservoir & Distribution"]
```

## 2. Key Formulas, Design Criteria & Comparison Table

Forecasting, hydraulic loading, and disinfection relations:

$$P_n = P_0 + n\bar{x} \;(\text{Arithmetic}), \qquad P_n = P_0(1+r_g)^n \;(\text{Geometric})$$

$$SOR = \frac{Q}{B \cdot L}, \qquad v_s = \frac{g(G_s - 1)d^2}{18\nu} \;(\text{Stokes' Law})$$

| Treatment Unit | Detention Time / Rate | Typical Design Parameter (CPHEEO / IS 10500) |
|---|---|---|
| Plain Sedimentation | $4\text{–}8\text{ hr}$ | $SOR = 12\text{–}18\text{ m}^3/\text{m}^2/\text{day}$ |
| Flocculation Basin | $20\text{–}40\text{ min}$ | Velocity gradient $G = 20\text{–}75\text{ s}^{-1}$ |
| Slow Sand Filter | $100\text{–}200\text{ L/m}^2/\text{hr}$ | Effective size $D_{10} = 0.2\text{–}0.35\text{ mm}$ |
| Rapid Sand Filter | $3000\text{–}6000\text{ L/m}^2/\text{hr}$ | Backwash $1\text{–}3\%$ of filtered water |
| Chlorination | $30\text{ min}$ contact | Free residual $0.2\text{ mg/L}$ at tap |

IS 10500 drinking water limits: pH $6.5\text{–}8.5$, turbidity $1\text{ NTU}$ (acceptable) / $5\text{ NTU}$ (permissible), TDS $500\text{ mg/L}$, total hardness $200\text{ mg/L}$, fluoride $1.0\text{–}1.5\text{ mg/L}$, nitrate $45\text{ mg/L}$.

## 3. Original Worked Examples & Numericals

### Numerical 1: Geometric Increase Population Forecasting
**Problem:** A town's census populations were $50{,}000$ (2001), $60{,}000$ (2011), and $75{,}000$ (2021). Forecast the population for 2041 using the geometric increase method.

**Solution:**
1. Decadal percentage growth rates:
   $$r_1 = \frac{60{,}000 - 50{,}000}{50{,}000} = 0.20, \qquad r_2 = \frac{75{,}000 - 60{,}000}{60{,}000} = 0.25$$
2. Geometric mean growth rate:
   $$r_g = \sqrt{r_1 \cdot r_2} = \sqrt{0.20 \times 0.25} = 0.2236 \;(22.36\%)$$
3. Population after $n = 2$ decades (2041):
   $$P_{2041} = 75{,}000(1 + 0.2236)^2 = 75{,}000 \times 1.4972 \approx 112{,}300$$

### Numerical 2: Horizontal-Flow Sedimentation Tank Design
**Problem:** Design the plan dimensions and depth of a rectangular sedimentation tank treating $Q = 10\text{ MLD}$ with $SOR = 20\text{ m}^3/\text{m}^2/\text{day}$, detention time $t_d = 4\text{ hr}$, and $L:B = 4:1$.

**Solution:**
1. Required surface area:
   $$A_s = \frac{Q}{SOR} = \frac{10{,}000}{20} = 500\text{ m}^2$$
2. Plan dimensions ($L = 4B$):
   $$4B^2 = 500 \implies B = 11.18\text{ m}, \quad L = 44.72\text{ m} \quad (\text{adopt } 11.2\text{ m} \times 45\text{ m})$$
3. Volume and effective depth ($Q = 416.67\text{ m}^3/\text{hr}$):
   $$V = Q \times t_d = 416.67 \times 4 = 1666.7\text{ m}^3, \qquad D = \frac{V}{A_s} = \frac{1666.7}{500} = 3.33\text{ m}$$
   Provide $0.5\text{ m}$ freeboard for total depth $3.83\text{ m}$.

## 4. Quick Revision Summary — Exam Pitfalls & Practice Problems

- **HOCl vs. OCl⁻:** Hypochlorous acid ($\text{HOCl}$) is roughly $80\times$ more effective than hypochlorite ion ($\text{OCl}^-$) and dominates at pH $< 7.5$.
- **Alum alkalinity demand:** Alum ($\text{Al}_2(\text{SO}_4)_3 \cdot 18\text{H}_2\text{O}$) consumes natural alkalinity; insufficient alkalinity causes incomplete floc formation and pH drop.
- **Distribution network balancing:** In Hardy Cross pipe loop analysis, flow correction $\Delta Q = -\frac{\sum h_f}{n \sum (h_f/Q)}$ with $n = 1.85$ (Hazen-Williams) or $n = 2$ (Darcy-Weisbach).
- **Fire demand formulas:** Kuichling ($3182\sqrt{P}$ L/min, $P$ in thousands) and Freeman differ significantly; always state the formula used.

**Practice Problems:**
1. Estimate peak hourly demand for a city of $100{,}000$ at $150\text{ LPCD}$ using peak factor $2.7$. *(Ans: $40.5\text{ MLD}$)*
2. Find the filter area required for $12\text{ MLD}$ using rapid sand filters rated at $5000\text{ L/m}^2/\text{hr}$ (ignoring backwash). *(Ans: $100\text{ m}^2$)*
3. If chlorine dosage is $3.0\text{ mg/L}$ and chlorine demand is $2.4\text{ mg/L}$, find the residual chlorine. *(Ans: $0.6\text{ mg/L}$)*
4. Why is the schmutzdecke layer vital in a slow sand filter? *(Ans: Biological straining & pathogen removal)*

## 5. References & Further Reading

- [NPTEL Water and Wastewater Engineering — IIT Kanpur](https://nptel.ac.in/courses/105104102)
- [Bureau of Indian Standards — IS 10500 Drinking Water](https://www.bis.gov.in/)
- [Engineering LibreTexts — Environmental Engineering](https://eng.libretexts.org/Bookshelves/Environmental_Engineering_(Sustainability_and_Conservation))
- [National Digital Library of India (NDLI)](https://ndl.iitkgp.ac.in/)
