# Transportation Engineering-I (`NCE210`)

> **Course Metadata**
> - **Program:** B.Tech — Civil Engineering (`CE`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `NCE210` — Transportation Engineering-I
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Highway Geometric Design, SSD/OSD, Superelevation, Pavements, and Traffic Engineering
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Visual Overview

Highway engineering balances mobility, safety, and pavement durability under IRC guidelines. Geometric design sizes sight distances (SSD, OSD), horizontal curve superelevation, transition lengths, and vertical summit/valley curves. Pavement engineering contrasts flexible asphalt pavements—distributing wheel loads via grain-to-grain stress spread across layered bases (designed by CBR)—with rigid concrete pavements—acting as elastic slabs carrying bending moments (designed by Westergaard stresses and dowel/tie bars). Traffic engineering models speed-flow-density relationships to optimize signal timing and intersection capacity.

```mermaid
flowchart LR
    A["Highway Planning (IRC)"] --> B["Geometric Design"]
    A --> C["Pavement Design"]
    A --> D["Traffic Engineering"]
    B --> E["SSD / OSD, Superelevation, Curves"]
    C --> F["Flexible (CBR) vs Rigid (Westergaard)"]
    D --> G["Greenshields q = kv & Webster Signals"]
```

## 2. Key Formulas, Design Criteria & Comparison Table

Geometric, traffic, and pavement design equations:

$$SSD = v t + \frac{v^2}{2g(f \pm n)}, \qquad e + f = \frac{V^2}{127 R}$$

$$q = k \cdot v, \qquad C_0 = \frac{1.5L + 5}{1 - Y} \;(\text{Webster Signal Cycle})$$

| Feature | Flexible Pavement | Rigid Pavement (CC) |
|---|---|---|
| Structural Action | Layered load spreading | Beam/slab bending |
| Design Method | CBR / IRC 37 (mechanistic) | Westergaard / IRC 58 |
| Flexural Strength | Negligible | High (M30–M40 concrete) |
| Critical Stresses | Subgrade compressive strain | Corner, edge, interior + warp |
| Typical Life | $15\text{ years}$ (lower initial cost) | $30\text{ years}$ (higher initial cost) |

IRC limits: maximum superelevation $e_{\max} = 0.07$ (plain/rolling), $0.10$ (hilly); maximum lateral friction $f = 0.15$; longitudinal braking friction $f = 0.35\text{–}0.40$; perception-reaction time $t = 2.5\text{ s}$ (SSD), $2.0\text{ s}$ (OSD).

## 3. Original Worked Examples & Numericals

### Numerical 1: Stopping Sight Distance on a Downgrade
**Problem:** Compute the Stopping Sight Distance (SSD) for a highway with design speed $V = 80\text{ km/h}$ on a $-3\%$ descending gradient ($t = 2.5\text{ s}$, longitudinal friction $f = 0.35$).

**Solution:**
1. Convert speed to $\text{m/s}$:
   $$v = \frac{80}{3.6} = 22.22\text{ m/s}$$
2. Reaction (lag) distance:
   $$d_1 = v \cdot t = 22.22 \times 2.5 = 55.56\text{ m}$$
3. Braking distance on $-3\%$ downgrade ($n = 0.03$):
   $$d_2 = \frac{22.22^2}{2 \times 9.81 \times (0.35 - 0.03)} = \frac{493.83}{6.278} = 78.65\text{ m}$$
4. Total SSD:
   $$SSD = 55.56 + 78.65 = 134.2\text{ m}$$

### Numerical 2: IRC Superelevation Design on a Horizontal Curve
**Problem:** A national highway in plain terrain has design speed $V = 80\text{ km/h}$ and horizontal curve radius $R = 250\text{ m}$. Design the superelevation per IRC procedure.

**Solution:**
1. Trial superelevation to counteract $75\%$ of design speed ($f = 0$):
   $$e = \frac{V^2}{225 R} = \frac{80^2}{225 \times 250} = 0.1138 > e_{\max} (0.07)$$
2. Restrict superelevation to $e = 0.07$ and check lateral friction at full speed $V = 80\text{ km/h}$:
   $$f = \frac{V^2}{127 R} - e = \frac{80^2}{127 \times 250} - 0.07 = 0.2016 - 0.07 = 0.1316 < 0.15$$
3. Since $f < 0.15$, no speed restriction is needed. Adopt $e = 7\%$.

## 4. Quick Revision Summary — Exam Pitfalls & Practice Problems

- **Units in $e + f$:** Use speed $V$ in $\text{km/h}$ inside $V^2/(127R)$ and $V^2/(225R)$; use $v$ in $\text{m/s}$ inside $v^2/(gR)$.
- **Dowel vs. tie bars:** Dowel bars transfer shear load across **expansion/contraction** joints; tie bars hold slab halves together across **longitudinal** joints.
- **Summit vs. valley curve design:** Summit curves are governed by sight distance (SSD/OSD); valley curves are governed by headlight sight distance and driver comfort.
- **CBR soaking rule:** Standard IRC subgrade CBR tests are performed on **4-day soaked** specimens to simulate worst monsoon saturation.

**Practice Problems:**
1. Find the maximum capacity $q_{\max}$ under Greenshields model if free speed $v_f = 60\text{ km/h}$ and jam density $k_j = 120\text{ veh/km}$. *(Ans: $1800\text{ veh/hr}$)*
2. Compute extra widening (mechanical + psychological) on a 2-lane road ($R = 200\text{ m}$, wheelbase $l = 6\text{ m}$, $V = 65\text{ km/h}$). *(Ans: $0.66\text{ m}$)*
3. Find optimum signal cycle time using Webster's formula for $L = 10\text{ s}$ and $Y = 0.65$. *(Ans: $57.1\text{ s}$)*
4. Compute the ruling minimum radius for $V = 100\text{ km/h}$, $e = 0.07$, $f = 0.15$. *(Ans: $357.9\text{ m} \approx 360\text{ m}$)*

## 5. References & Further Reading

- [NPTEL Highway Engineering — IIT Roorkee](https://nptel.ac.in/courses/105107123)
- [MIT OpenCourseWare — Transportation Systems](https://ocw.mit.edu/courses/1-200-transportation-systems-analysis-demand-and-economics-fall-2008/)
- [Bureau of Indian Standards — Bitumen & Highway Aggregates](https://www.bis.gov.in/)
- [National Digital Library of India (NDLI)](https://ndl.iitkgp.ac.in/)
