# PVT Fluid Properties and Equations of State

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `NCT-204` — Chemical Engineering Thermodynamics
> - **Unit:** Unit 3 — PVT Properties and Equations of State
> - **Topic:** Phase diagrams, critical point, compressibility factor ($Z$), virial EOS, cubic EOS (vdW, RK, SRK, PR), Pitzer acentric factor, residual properties
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Real fluids depart from the ideal-gas law ($PV = RT$) whenever molecules crowd together (repulsive finite size) or pull on one another (attractive intermolecular forces). The **compressibility factor** $Z = PV/(RT)$ captures that deviation: $Z < 1$ reflects dominant attractions (moderate pressures), while $Z > 1$ reflects dominant steric repulsions (very high pressures).

Engineering calculations select among three EOS families: the **virial expansion** (theoretically grounded in statistical mechanics, ideal for low-to-moderate gas density), **cubic EOS** models (van der Waals, RK, SRK, Peng-Robinson—capable of predicting *both* liquid and vapour molar volumes simultaneously), and **corresponding-states correlations** anchored by critical properties ($T_c, P_c$) and Pitzer's **acentric factor** ($\omega$).

```mermaid
flowchart TD
    A["Real Fluid PVT Model"] --> B["Low/Moderate Gas Density"]
    A --> C["VLE / High Pressure (Liquid + Gas)"]
    A --> D["Quick Graphical / Tabular Estimate"]
    B --> B1["Truncated Virial EOS: Z = 1 + BP/RT"]
    C --> C1["Cubic EOS: vdW, RK, SRK, PR"]
    D --> D1["Generalized Z^0 + omega * Z^1"]
```

| Cubic EOS | Attractive Term Denominator | Key Strengths |
| :--- | :--- | :--- |
| **van der Waals (vdW)** | $V^2$ | Historic baseline; poor quantitative liquid density |
| **Redlich-Kwong (RK)** | $T^{1/2} V(V + b)$ | Better gas-phase predictions at high $P$ |
| **Soave-RK (SRK)** | $V(V + b)$, with $\alpha(T_r, \omega)$ | Standard for refinery VLE & hydrocarbons |
| **Peng-Robinson (PR)** | $V(V + b) + b(V - b)$, with $\alpha(T_r, \omega)$ | Superior liquid density & critical $Z_c \approx 0.307$ |

---

## 2. Standard Formulas & Governing Equations

- **Compressibility Factor & Truncated Virial EOS:**
  $$Z \equiv \frac{PV}{RT}, \qquad Z = 1 + \frac{B(T)P}{RT} \quad \text{or} \quad Z = 1 + \frac{B(T)}{V}$$
- **van der Waals Equation of State:**
  $$P = \frac{RT}{V - b} - \frac{a}{V^2}, \qquad a = \frac{27 R^2 T_c^2}{64 P_c}, \qquad b = \frac{R T_c}{8 P_c}$$
- **Generic Cubic EOS & Generalized Corresponding States:**
  $$P = \frac{RT}{V - b} - \frac{a(T)}{(V + \epsilon b)(V + \sigma b)}, \qquad Z = Z^0(T_r, P_r) + \omega Z^1(T_r, P_r)$$
- **Maxwell Relations (connecting $S, U, H$ to measurable $P, V, T$):**
  $$\left(\frac{\partial S}{\partial P}\right)_T = -\left(\frac{\partial V}{\partial T}\right)_P, \qquad \left(\frac{\partial S}{\partial V}\right)_T = \left(\frac{\partial P}{\partial T}\right)_V$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Molar Volume via Truncated Virial EOS
Estimate $Z$ and the molar volume of $n$-butane vapour at $T = 450\text{ K}$ and $P = 10\text{ bar}$ using the second virial coefficient $B = -265\text{ cm}^3/\text{mol}$. Take $R = 83.14\text{ bar}\cdot\text{cm}^3/(\text{mol}\cdot\text{K})$.

**Solution:**
$$Z = 1 + \frac{BP}{RT} = 1 + \frac{(-265)(10)}{83.14 \times 450} = 1 - \frac{2650}{37{,}413} = 1 - 0.07083 = 0.9292$$
$$V = \frac{ZRT}{P} = \frac{0.9292 \times 83.14 \times 450}{10} = 3476\text{ cm}^3/\text{mol} = 3.48\text{ L/mol}$$
*(Ideal gas would predict $3.74\text{ L/mol}$—a $7.6\%$ overestimate due to intermolecular attraction.)*

### Worked Example 2 — Pressure from the van der Waals Equation
One mole of $\text{CO}_2$ ($a = 0.364\text{ Pa}\cdot\text{m}^6/\text{mol}^2$, $b = 4.27 \times 10^{-5}\text{ m}^3/\text{mol}$) occupies $V = 1.0 \times 10^{-3}\text{ m}^3/\text{mol}$ at $T = 320\text{ K}$. Calculate its pressure and compare with the ideal-gas value.

**Solution:**
- Repulsive term:
  $$\frac{RT}{V - b} = \frac{8.314 \times 320}{1.0 \times 10^{-3} - 4.27 \times 10^{-5}} = \frac{2660.48}{9.573 \times 10^{-4}} = 2.779\text{ MPa}$$
- Attractive term:
  $$\frac{a}{V^2} = \frac{0.364}{(1.0 \times 10^{-3})^2} = 0.364\text{ MPa}$$
- van der Waals pressure: $P = 2.779 - 0.364 = 2.415\text{ MPa}$ (vs. ideal gas $P = 2.660\text{ MPa}$).

### Practice Questions
1. Define the Pitzer acentric factor $\omega = -\log_{10}(P_r^{\text{sat}}|_{T_r=0.7}) - 1.0$ and explain why simple spherical fluids like argon have $\omega \approx 0$.
2. On a $P$–$V$ isotherm below $T_c$, a cubic EOS yields three real roots. Identify the physical meaning of the smallest, largest, and middle roots.
3. Explain what *residual enthalpy* ($H^R = H - H^{\text{ig}}$) measures and why it is zero for an ideal gas at any pressure.
4. State the exact dimensionless ratios $(\epsilon, \sigma)$ for both SRK and Peng-Robinson cubic equations of state.

---

## 4. Quick Revision Summary

- **Critical point condition:** $(\partial P/\partial V)_{T_c} = 0$ and $(\partial^2 P/\partial V^2)_{T_c} = 0$—used to derive $a$ and $b$ for any cubic EOS.
- **Reduced variables:** Always compute $T_r = T/T_c$ and $P_r = P/P_c$ using **absolute** temperature ($T$ in K).
- **Exam pitfalls:**
  - Applying the two-term virial equation ($Z = 1 + BP/RT$) to liquid phases or near the critical point.
  - Using inconsistent units for $a, b, R$, and $V$ in cubic EOS substitutions.
  - Forgetting that the middle root of a cubic EOS below $T_c$ lies in a mechanically unstable region and has no physical phase meaning.

---

## 5. References & Further Reading

- [MIT OpenCourseWare — Real Fluid Behaviour & EOS](https://ocw.mit.edu)
- [Engineering LibreTexts — Cubic Equations of State](https://eng.libretexts.org)
- [NPTEL — PVT Behaviour & Residual Properties](https://nptel.ac.in)
- [National Digital Library of India (NDLI) — Chemical Engg Thermodynamics](https://ndl.iitkgp.ac.in)
