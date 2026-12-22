# Design of Concrete Structures-I (`NCE206`)

> **Course Metadata**
> - **Program:** B.Tech — Civil Engineering (`CE`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `NCE206` — DCS-I (Design of Concrete Structure-I)
> - **Unit:** Comprehensive Core Primer
> - **Topic:** WSM/LSM (IS 456), Singly & Doubly Reinforced Beams, Shear/Bond, and Slabs
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Visual Overview

IS 456:2000 adopts the Limit State Method (LSM), balancing safety against collapse (ultimate limit states: flexure, shear, bond, torsion) and everyday comfort (serviceability limit states: deflection, cracking). Concrete carries compression up to its parabolic-rectangular stress block while steel handles tension, yielding prior to crushing in under-reinforced sections to ensure ductile warning. Doubly reinforced beams add compression steel when depth is restricted and $M_u > M_{u,\text{lim}}$. Slabs behave as one-way when $l_y/l_x > 2$ and two-way when $l_y/l_x \le 2$.

```mermaid
flowchart LR
    A["Factored Load (1.5 DL + 1.5 LL)"] --> B["Check Mu vs Mu,lim"]
    B -- "Mu <= Mu,lim" --> C["Singly Reinforced Beam"]
    B -- "Mu > Mu,lim" --> D["Doubly Reinforced Beam"]
    C --> E["Shear Check (tv vs tc, tc,max)"]
    D --> E
    E --> F["Bond / Ld & Deflection (l/d) Check"]
```

## 2. Key Formulas, Design Criteria & Comparison Table

IS 456:2000 Limit State flexural, shear, and bond equations:

$$M_u = 0.36 f_{ck} b x_u (d - 0.42 x_u) = 0.87 f_y A_{st} (d - 0.42 x_u)$$

$$\tau_v = \frac{V_u}{bd}, \qquad V_{us} = V_u - \tau_c bd = \frac{0.87 f_y A_{sv} d}{s_v}, \qquad L_d = \frac{\phi \sigma_s}{4 \tau_{bd}}$$

| Steel Grade | $x_{u,\max}/d$ | $R_{\text{lim}} = M_{u,\text{lim}}/(bd^2)$ | Characteristic $f_y$ (MPa) |
|---|---|---|---|
| Fe 250 | $0.53$ | $0.148 f_{ck}$ | $250$ |
| Fe 415 | $0.48$ | $0.138 f_{ck}$ | $415$ |
| Fe 500 | $0.46$ | $0.133 f_{ck}$ | $500$ |

Key partial safety factors: concrete $\gamma_c = 1.5$, steel $\gamma_s = 1.15$. Basic span-to-effective-depth ratios: cantilever $= 7$, simply supported $= 20$, continuous $= 26$. Bond stress $\tau_{bd}$ increases by $60\%$ for HYSD deformed bars and by $25\%$ for bars in compression.

## 3. Original Worked Examples & Numericals

### Numerical 1: Limiting Moment & Steel for a Singly Reinforced Beam
**Problem:** A rectangular RC beam has $b = 250\text{ mm}$ and effective depth $d = 450\text{ mm}$ using M20 concrete and Fe415 steel. Calculate $x_{u,\max}$, $M_{u,\text{lim}}$, and $A_{st,\text{lim}}$.

**Solution:**
1. Limiting neutral axis depth for Fe415:
   $$x_{u,\max} = 0.48 d = 0.48 \times 450 = 216\text{ mm}$$
2. Limiting moment of resistance:
   $$M_{u,\text{lim}} = 0.138 f_{ck} b d^2 = 0.138 \times 20 \times 250 \times 450^2 = 139.73\text{ kN}\cdot\text{m}$$
3. Corresponding limiting tension steel:
   $$A_{st,\text{lim}} = \frac{0.36 f_{ck} b x_{u,\max}}{0.87 f_y} = \frac{0.36 \times 20 \times 250 \times 216}{0.87 \times 415} = 1076.9\text{ mm}^2$$

### Numerical 2: Shear Reinforcement Design
**Problem:** The beam above ($b = 250\text{ mm}$, $d = 450\text{ mm}$, M20, Fe415, $p_t = 0.957\%$) resists factored shear $V_u = 150\text{ kN}$. Given $\tau_c = 0.61\text{ MPa}$ and $\tau_{c,\max} = 2.8\text{ MPa}$, design 2-legged $8\text{ mm}$ vertical stirrups.

**Solution:**
1. Nominal shear stress:
   $$\tau_v = \frac{150 \times 10^3}{250 \times 450} = 1.333\text{ MPa}$$
   Since $\tau_c < \tau_v < \tau_{c,\max}$, shear stirrups are required.
2. Shear resisted by stirrups:
   $$V_{us} = 150{,}000 - (0.61 \times 250 \times 450) = 81{,}375\text{ N}$$
3. Spacing for $A_{sv} = 2 \times \frac{\pi}{4}(8)^2 = 100.53\text{ mm}^2$:
   $$s_v = \frac{0.87 \times 415 \times 100.53 \times 450}{81{,}375} = 200.7\text{ mm}$$
4. Maximum permissible spacing is $\min(0.75d, 300\text{ mm}) = 300\text{ mm}$. Adopt 2-legged $8\text{ mm}$ stirrups @ $190\text{ mm}$ c/c.

## 4. Quick Revision Summary — Exam Pitfalls & Practice Problems

- **Over-reinforced sections banned:** Never design a beam with $x_u > x_{u,\max}$; IS 456 requires redesigning the section or adding compression reinforcement.
- **WSM vs. LSM factor:** Modular ratio $m = 280/(3\sigma_{cbc})$ belongs strictly to Working Stress Method, never to Limit State calculations.
- **Minimum & maximum beam steel:** Check $A_{st,\min} = \frac{0.85bd}{f_y}$ and $A_{st,\max} = 0.04 bD$ (gross depth $D$).
- **Minimum slab spacing:** Main slab bar spacing cannot exceed $\min(3d, 300\text{ mm})$; distribution bars $\min(5d, 450\text{ mm})$.

**Practice Problems:**
1. Calculate the development length $L_d$ for a $16\text{ mm}$ Fe415 bar in tension in M20 concrete ($\tau_{bd} = 1.2\text{ MPa}$ plain). *(Ans: $752\text{ mm}$)*
2. Find the minimum tension steel area for a $300\text{ mm} \times 500\text{ mm}$ effective beam with Fe500 steel. *(Ans: $255\text{ mm}^2$)*
3. State whether a $4.0\text{ m} \times 7.2\text{ m}$ slab is one-way or two-way. *(Ans: Two-way, $l_y/l_x = 1.8 \le 2$)*
4. Compute $\tau_v$ if $V_u = 180\text{ kN}$ on a $300\text{ mm} \times 500\text{ mm}$ effective section. *(Ans: $1.20\text{ MPa}$)*

## 5. References & Further Reading

- [Bureau of Indian Standards — IS 456:2000](https://www.bis.gov.in/)
- [NPTEL Design of Reinforced Concrete Structures — IIT Kharagpur](https://nptel.ac.in/courses/105105105)
- [Engineering LibreTexts — Concrete Design](https://eng.libretexts.org/Bookshelves/Civil_Engineering)
- [National Digital Library of India (NDLI)](https://ndl.iitkgp.ac.in/)
