# Unit 5: Lateral Earth Pressure, Retaining Walls and Bearing Capacity

> **Course Metadata**
> - **Program:** B.Tech — Civil Engineering (`CE`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NCE305` — Geotechnical Engineering-II
> - **Unit:** Unit 5 — Lateral Earth Pressure and Foundations
> - **Topic:** Rankine active/passive, Coulomb theory, retaining wall stability, Terzaghi bearing capacity, pile basics
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Retaining structures resist lateral soil thrusts mobilized by wall displacement, while shallow and deep foundations transmit superstructure loads safely without shear failure or excessive settlement.

```mermaid
flowchart TD
    A["Soil-Structure Stability"] --> B["Lateral Earth Pressure"]
    A --> C["Bearing Capacity (Shallow)"]
    A --> D["Deep Pile Foundations"]
    B --> B1["At-Rest (K0): Rigid/zero wall yield"]
    B --> B2["Active (Ka): Wall moves AWAY -> min thrust"]
    B --> B3["Passive (Kp): Wall moves INTO soil -> max resistance"]
    C --> C1["General Shear | Local Shear | Punching Shear"]
    D --> D1["End-Bearing + Skin Friction -> Group Efficiency"]
```

### Rankine vs. Coulomb & Retaining Wall Stability

| Feature / Check | Rankine's Theory | Coulomb's Theory | Typical Stability Factor of Safety |
| :--- | :--- | :--- | :--- |
| **Wall Friction ($\delta$)** | Neglected ($\delta = 0$, smooth vertical back) | Included ($\delta \ne 0$, rough inclined back) | Overturning: $\text{FOS} \ge 1.5\text{–}2.0$ |
| **Failure Surface** | Planar slip at $45^\circ \pm \phi/2$ (stress state) | Planar wedge (force equilibrium) | Sliding: $\text{FOS} \ge 1.5$ |
| **Backfill Slope ($\beta$)** | Horizontal or uniform $\beta \le \phi$ | General sloping backfill & irregular loads | Bearing: $\text{FOS} \ge 2.5\text{–}3.0$ |
| **Eccentricity ($e$)** | — | — | Middle-third rule: $e \le B/6$ (no tension at heel) |

**Bearing Capacity Failure Modes:** **General shear** (dense sand/stiff clay; clear peak + surface heave); **Local shear** (medium sand; mobilized $c_m = \frac{2}{3}c$, $\tan\phi_m = \frac{2}{3}\tan\phi$); **Punching shear** (loose sand/soft clay; vertical punch with no bulge).

---

## 2. Standard Formulas & Governing Relations

### Lateral Earth Pressure Coefficients ($K_0, K_a, K_p$)

$$K_0 \approx 1 - \sin\phi' \qquad K_a = \frac{1 - \sin\phi'}{1 + \sin\phi'} = \tan^2\!\left(45^\circ - \frac{\phi'}{2}\right) \qquad K_p = \frac{1 + \sin\phi'}{1 - \sin\phi'} = \frac{1}{K_a}$$

- **Cohesive backfill (Rankine active):** $\sigma_a = K_a \sigma_v - 2c\sqrt{K_a}$ (tension crack depth $z_c = \dfrac{2c}{\gamma\sqrt{K_a}}$).
- **Dry cohesionless + uniform surcharge $q$:** $P_a = \dfrac{1}{2}K_a\gamma H^2 + K_a q H$.

### Terzaghi's Ultimate Bearing Capacity Equations

$$\text{Strip footing: } q_u = c N_c + q N_q + 0.5\,\gamma B N_\gamma$$

$$\text{Square footing: } q_u = 1.3\,c N_c + q N_q + 0.4\,\gamma B N_\gamma$$

$$\text{Circular footing: } q_u = 1.3\,c N_c + q N_q + 0.3\,\gamma B N_\gamma$$

where $q = \gamma D_f$ is overburden pressure at footing base, and $N_c, N_q, N_\gamma$ depend solely on $\phi$.

- **Net ultimate:** $q_{nu} = q_u - q$
- **Net safe:** $q_{ns} = \dfrac{q_{nu}}{\text{FOS}}$
- **Gross safe:** $q_s = q_{ns} + q$

### Single Pile Ultimate Load (Static Formula)

$$Q_u = Q_p + Q_s = q_p A_p + \sum f_s A_s$$

(Clay: $q_p = 9 c_u$, $f_s = \alpha c_u$; Sand: $f_s = K \sigma'_{v,\text{avg}}\tan\delta$.)

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: Rankine Active Thrust with Surcharge
A smooth vertical retaining wall $H = 6.0\text{ m}$ tall supports dry cohesionless backfill ($\gamma = 18.0\text{ kN/m}^3,\ \phi = 30^\circ$) carrying a uniform surcharge $q = 20\text{ kPa}$. Compute the total active thrust per meter length and its line of action above the base.

**Solution:**
1. Active coefficient:
   $$K_a = \frac{1 - \sin 30^\circ}{1 + \sin 30^\circ} = \frac{0.5}{1.5} = \frac{1}{3} = 0.3333$$
2. Surcharge component (rectangular diagram, acts at $H/2 = 3.0\text{ m}$):
   $$P_q = K_a q H = \frac{1}{3} \times 20 \times 6.0 = 40.0\text{ kN/m}$$
3. Soil component (triangular diagram, acts at $H/3 = 2.0\text{ m}$):
   $$P_s = \frac{1}{2} K_a \gamma H^2 = 0.5 \times \frac{1}{3} \times 18.0 \times 6.0^2 = 108.0\text{ kN/m}$$
4. Total active thrust: $P_a = 40.0 + 108.0 = \mathbf{148.0\text{ kN/m}}$.
5. Centroid height above base:
   $$\bar{z} = \frac{40.0(3.0) + 108.0(2.0)}{148.0} = \frac{336}{148} = \mathbf{2.27\text{ m}}$$

### Worked Example 2: Terzaghi Bearing Capacity of Strip Footing
A strip footing of width $B = 2.0\text{ m}$ rests at depth $D_f = 1.5\text{ m}$ in soil with $\gamma = 18.0\text{ kN/m}^3$, $c = 15\text{ kPa}$, and $\phi = 25^\circ$ (no water table nearby). Given Terzaghi factors $N_c = 25.1,\ N_q = 12.7,\ N_\gamma = 9.7$ and $\text{FOS} = 3.0$, compute $q_u$, $q_{nu}$, $q_{ns}$, and gross safe bearing capacity $q_s$.

**Solution:**
1. Overburden at footing base: $q = \gamma D_f = 18.0 \times 1.5 = 27.0\text{ kPa}$.
2. Ultimate bearing capacity:
   $$q_u = 15(25.1) + 27.0(12.7) + 0.5(18.0)(2.0)(9.7) = 376.5 + 342.9 + 174.6 = \mathbf{894.0\text{ kPa}}$$
3. Net ultimate bearing capacity: $q_{nu} = 894.0 - 27.0 = \mathbf{867.0\text{ kPa}}$.
4. Net safe bearing capacity: $q_{ns} = 867.0 / 3.0 = \mathbf{289.0\text{ kPa}}$.
5. Gross safe bearing capacity: $q_s = 289.0 + 27.0 = \mathbf{316.0\text{ kPa}}$.

### Practice Questions
1. Explain why a **much larger** wall displacement is needed to mobilize full passive resistance ($K_p$) than active pressure ($K_a$).
2. Describe how a **high water table** positioned at ground surface alters the $q N_q$ and $0.5\gamma B N_\gamma$ terms in Terzaghi's equation.
3. Explain **negative skin friction (downdrag)** in piles passing through consolidating soft clay and note how bitumen coating mitigates it.
4. State the **Converse–Labarre** pile group efficiency principle and explain why group efficiency can exceed $100\%$ in loose sand yet drop below $100\%$ in soft clay.

---

## 4. Quick Revision Summary

- **Magnitude ranking:** $K_a < K_0 < K_p$ (for $\phi = 30^\circ$: $0.33 < 0.50 < 3.00$).
- **Wall yield cue:** *Active* pulls **away**; *Passive* pushes **into** the soil.
- **Bearing capacity checks:** Water table reduces effective $\gamma$ to $\gamma'$ ($\approx \gamma/2$), cutting bearing capacity up to $\sim 50\%$ in granular soils.
- **Common Exam Pitfalls:**
  - Dividing **$q_u$** directly by FOS instead of subtracting overburden $q$ first ($q_s = \frac{q_u - q}{\text{FOS}} + q$).
  - Placing water pressure inside $K_a$ (hydrostatic water pressure always acts with **$K = 1.0$**, never $K_a$!).
  - Forgetting that tension zone depth $z_c$ in cohesive backfill gives total unsupported cut height $H_c = 2z_c = \frac{4c}{\gamma\sqrt{K_a}}$.

---

## 5. References & Further Reading

- [NPTEL Civil Engineering Courses](https://nptel.ac.in) — Geotechnical Engineering II: Earth Pressure, Foundations & Piles.
- [Bureau of Indian Standards (BIS)](https://www.bis.gov.in) — IS 6403 (Bearing Capacity), IS 2911 (Pile Foundations), and IS 14458 (Retaining Walls).
- [MIT OpenCourseWare](https://ocw.mit.edu) — Deep foundations and lateral earth pressure analysis.
- [Engineering LibreTexts](https://eng.libretexts.org) — Rankine/Coulomb theories and Terzaghi bearing capacity factors.
