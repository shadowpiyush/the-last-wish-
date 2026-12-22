# Unit 1: Soil Origin, Structure and Phase Relations

> **Course Metadata**
> - **Program:** B.Tech — Civil Engineering (`CE`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NCE305` — Geotechnical Engineering-II
> - **Unit:** Unit 1 — Soil Origin Structure and Phase Relations
> - **Topic:** 3-phase diagram, index properties ($e, n, S, w, G_s, \gamma_d$), Atterberg limits, ISCS classification
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Soil is a three-phase particulate skeleton formed by physical/chemical weathering of parent rock (**residual** when in place, **transported** by water/alluvial, wind/aeolian, ice/glacial, or gravity/colluvial). Unlike steel or concrete, engineering behavior depends on grain-to-grain packing, clay mineralogy (kaolinite, illite, montmorillonite), and pore water state.

```mermaid
flowchart LR
    A["Three-Phase Soil Element"] --> B["Air (Va, Wa = 0)"]
    A --> C["Water (Vw, Ww)"]
    A --> D["Solids (Vs, Ws)"]
    B --> E["Void Space: Vv = Va + Vw"]
    C --> E
    E --> F["Total Volume: V = Vs + Vv"]
    D --> F
```

### Soil Consistency & ISCS Classification Summary

| System / Property | Definition / Test | Engineering Significance |
| :--- | :--- | :--- |
| **Clay Fabric** | Flocculated (edge-to-face) vs Dispersed (face-to-face) | Flocculated clays show higher permeability and shear strength, lower compressibility |
| **Liquid Limit ($LL$)** | Casagrande cup (25 blows) or cone penetrometer ($20\text{ mm}$) | Boundary between liquid and plastic states |
| **Plastic Limit ($PL$)** | Rolling soil into $3\text{ mm}$ threads until crumbling | Boundary between plastic and semi-solid states |
| **Shrinkage Limit ($SL$)** | Minimum water content below which volume stops shrinking | Evaluates swelling/shrinkage potential of expansive clays |
| **Coarse-Grained ($> 50\%$ retained on $75\text{ }\mu\text{m}$)** | Gravel (**G**) vs Sand (**S**); well-graded (**W**) vs poorly graded (**P**) | Uses sieve analysis ($C_u, C_c$): GW needs $C_u > 4$, SW needs $C_u > 6$, both $1 \le C_c \le 3$ |
| **Fine-Grained ($\ge 50\%$ passing $75\text{ }\mu\text{m}$)** | Silt (**M**), Clay (**C**), Organic (**O**) | Plasticity chart (**A-line**): $LL < 35$ (L), $35$–$50$ (I), $> 50$ (H) |

---

## 2. Standard Formulas & Governing Relations

### Fundamental Volumetric & Gravimetric Definitions

$$e = \frac{V_v}{V_s} \qquad n = \frac{V_v}{V} = \frac{e}{1 + e} \qquad S = \frac{V_w}{V_v} \qquad w = \frac{W_w}{W_s} \qquad G_s = \frac{\gamma_s}{\gamma_w}$$

### Master Interrelationships (Memorize!)

$$S \cdot e = w \cdot G_s \qquad \gamma_d = \frac{\gamma}{1 + w} = \frac{G_s \gamma_w}{1 + e}$$

$$\gamma = \frac{(G_s + S e)\,\gamma_w}{1 + e} \qquad \gamma_{\text{sat}} = \frac{(G_s + e)\,\gamma_w}{1 + e} \qquad \gamma' = \gamma_{\text{sat}} - \gamma_w = \frac{(G_s - 1)\,\gamma_w}{1 + e}$$

$$\text{Relative Density } I_D = \frac{e_{\max} - e}{e_{\max} - e_{\min}} \times 100\%$$

### Atterberg Indices & Plasticity Chart

$$PI = LL - PL \qquad LI = \frac{w_n - PL}{PI} \qquad CI = \frac{LL - w_n}{PI} \qquad (LI + CI = 1)$$

$$\text{A-Line Equation: } PI_A = 0.73\,(LL - 20)$$

$$C_u = \frac{D_{60}}{D_{10}} \qquad C_c = \frac{D_{30}^2}{D_{60} \cdot D_{10}}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: Three-Phase Index Properties
A moist soil specimen has bulk unit weight $\gamma = 19.62\text{ kN/m}^3$, water content $w = 15\%$, and specific gravity $G_s = 2.70$. Taking $\gamma_w = 9.81\text{ kN/m}^3$, calculate $\gamma_d$, $e$, $n$, $S$, and $\gamma_{\text{sat}}$.

**Solution:**
1. Dry unit weight:
   $$\gamma_d = \frac{19.62}{1 + 0.15} = \mathbf{17.06\text{ kN/m}^3}$$
2. Void ratio:
   $$e = \frac{G_s \gamma_w}{\gamma_d} - 1 = \frac{2.70 \times 9.81}{17.06} - 1 = 1.553 - 1 = \mathbf{0.553}$$
3. Porosity:
   $$n = \frac{0.553}{1 + 0.553} = \mathbf{0.356\ (35.6\%)}$$
4. Degree of saturation:
   $$S = \frac{w G_s}{e} = \frac{0.15 \times 2.70}{0.553} = \mathbf{0.732\ (73.2\%)}$$
5. Saturated unit weight:
   $$\gamma_{\text{sat}} = \frac{(2.70 + 0.553)(9.81)}{1 + 0.553} = \frac{31.912}{1.553} = \mathbf{20.55\text{ kN/m}^3}$$

### Worked Example 2: ISCS Fine-Grained Soil Classification
A soil sample has $68\%$ passing the $75\text{ }\mu\text{m}$ IS sieve, $LL = 56\%$, $PL = 24\%$, and natural water content $w_n = 36\%$. Classify it per IS 1498 and determine its Liquidity and Consistency Indices.

**Solution:**
1. Fines $= 68\% > 50\% \implies$ fine-grained soil.
2. Plasticity Index: $PI = 56 - 24 = 32\%$.
3. A-line check: $PI_A = 0.73(56 - 20) = 26.28\%$.
4. Since $PI = 32\% > 26.28\%$, the soil plots **above the A-line** (clay, `C`). Since $LL = 56\% > 50\%$, it has **high plasticity** (`H`).
   - **ISCS Classification:** **`CH`** (Inorganic clay of high plasticity).
5. Indices:
   $$LI = \frac{36 - 24}{32} = \mathbf{0.375} \qquad CI = \frac{56 - 36}{32} = \mathbf{0.625}$$
   (Check: $0.375 + 0.625 = 1.000$; soil is in a medium-stiff plastic state.)

### Practice Questions
1. Prove algebraically that $n = \dfrac{e}{1 + e}$ and $e = \dfrac{n}{1 - n}$ using a three-phase block diagram with $V_s = 1$.
2. Compare **kaolinite**, **illite**, and **montmorillonite** in terms of inter-layer bonding, specific surface area, and swelling potential.
3. Explain **activity** ($A = PI / \%\text{ clay fraction}$) and **sensitivity** ($S_t = q_{u,\text{undisturbed}} / q_{u,\text{remoulded}}$) of clays.
4. Distinguish between **percentage air voids ($n_a$)** and **air content ($a_c$)**, proving $n_a = n \cdot a_c$.

---

## 4. Quick Revision Summary

- **Phase-diagram trick:** Always set $V_s = 1$ (so $V_v = e$ and $V = 1 + e$) when deriving any relationship quickly.
- **Range checks:** $0 < n < 1$ always, whereas $e$ can exceed $1.0$ (common in soft marine clays).
- **Submerged weight rule:** $\gamma'$ is roughly half of $\gamma_{\text{sat}}$ ($\approx 9$–$11\text{ kN/m}^3$), explaining buoyancy uplift below water table.
- **Common Exam Pitfalls:**
  - Dividing by total weight $W$ instead of **solid weight $W_s$** when computing water content $w$.
  - Using percentages directly (e.g., $15$ instead of $0.15$) inside $Se = wG_s$ without keeping $S$ and $w$ consistently decimal or percentage.
  - Using USCS limits ($LL = 50$ split only) instead of ISCS three-zone split ($35$ and $50$ for L/I/H) when classifying Indian soils under IS 1498.

---

## 5. References & Further Reading

- [NPTEL Civil Engineering Courses](https://nptel.ac.in) — Geotechnical Engineering I: Soil Index Properties & Classification.
- [Bureau of Indian Standards (BIS)](https://www.bis.gov.in) — IS 1498 (Soil Classification) and IS 2720 (Laboratory Soil Tests).
- [MIT OpenCourseWare](https://ocw.mit.edu) — Soil mechanics fundamentals and clay mineralogy.
- [Engineering LibreTexts](https://eng.libretexts.org) — Three-phase soil relationships and plasticity charts.
