# Thermal Radiation and Exchange

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `NCT-206` — Heat Transfer Operations
> - **Unit:** Unit 3 — Thermal Radiation and Exchange
> - **Topic:** Stefan-Boltzmann law, Planck and Wien laws, Kirchhoff's law, view factors, gray enclosures, radiation shields
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Thermal radiation propagates energy via electromagnetic waves and requires **no intervening medium**, dominating heat exchange inside furnaces, boilers, solar collectors, and vacuum equipment.

**Blackbody Idealization:** A *blackbody* absorbs all incident radiation ($\alpha = 1$) and emits the maximum possible diffuse radiation at a given temperature $T$. **Planck's law** gives the spectral emissive power distribution $E_{b\lambda}(\lambda, T)$; integrating across all wavelengths yields the **Stefan-Boltzmann law** ($E_b = \sigma T^4$), and differentiating locates the emission peak via **Wien's displacement law** ($\lambda_{\max} T = \text{const}$).

**Real Surfaces & Kirchhoff's Law:** Real opaque surfaces have emissivity $\varepsilon < 1$ and reflectivity $\rho = 1 - \alpha$. A *diffuse gray* surface satisfies $\varepsilon_\lambda = \varepsilon = \alpha$ (Kirchhoff's law). Surface energy balance relies on *irradiation* $G$ (incoming) and *radiosity* $J = E + \rho G$ (total leaving by emission plus reflection).

**View Factors & Shields:** The view factor $F_{i \to j}$ is the purely geometric fraction of diffuse radiation leaving surface $i$ that strikes surface $j$ directly. By modeling each gray surface with a surface resistance $(1-\varepsilon)/(\varepsilon A)$ and each pair with a space resistance $1/(A_i F_{ij})$, multi-surface enclosures reduce to straightforward electrical networks. Inserting low-emissivity **radiation shields** introduces extra series resistances that sharply curtail net heat transfer.

```mermaid
flowchart LR
    A["Thermal Radiation"] --> B["Blackbody Laws"]
    A --> C["Real Gray Surfaces"]
    B --> B1["Planck Distribution"]
    B --> B2["Wien Peak: lambda_max T = 2898 um K"]
    B --> B3["Stefan-Boltzmann: E_b = sigma T^4"]
    C --> C1["Kirchhoff: alpha = epsilon"]
    C --> C2["Enclosure Network (F_ij, Radiosity J)"]
    C2 --> D["Radiation Shields (High R_th)"]
```

| Radiation Network Element | Resistance Formula | Physical Interpretation |
| :--- | :--- | :--- |
| Surface resistance (gray body) | $\dfrac{1 - \varepsilon}{\varepsilon A}$ | Imperfect emission/absorption ($E_b - J$) |
| Space resistance (between $i$ and $j$) | $\dfrac{1}{A_i F_{ij}}$ | Geometric view attenuation ($J_i - J_j$) |
| Infinite parallel plates (no shield) | $\dfrac{1}{A}\left(\dfrac{1}{\varepsilon_1} + \dfrac{1}{\varepsilon_2} - 1\right)$ | Combined two-surface enclosure resistance |

---

## 2. Standard Formulas & Governing Equations

- **Stefan-Boltzmann & Wien's Displacement Laws ($\sigma = 5.67 \times 10^{-8}\text{ W/(m}^2\cdot\text{K}^4)$):**
  $$E_b = \sigma T^4, \qquad \lambda_{\max} T = 2897.8\;\mu\text{m}\cdot\text{K}$$
- **Planck's Spectral Distribution:**
  $$E_{b\lambda}(\lambda, T) = \frac{C_1}{\lambda^5 \left[\exp\!\left(\dfrac{C_2}{\lambda T}\right) - 1\right]}$$
- **View Factor Algebra (enclosure of $N$ surfaces):**
  $$\text{Reciprocity: } A_i F_{ij} = A_j F_{ji}, \qquad \text{Summation: } \sum_{j=1}^N F_{ij} = 1$$
- **Two-Surface Gray Enclosure Heat Exchange:**
  $$Q_{12} = \frac{\sigma(T_1^4 - T_2^4)}{\dfrac{1 - \varepsilon_1}{\varepsilon_1 A_1} + \dfrac{1}{A_1 F_{12}} + \dfrac{1 - \varepsilon_2}{\varepsilon_2 A_2}}$$
- **Radiation Shields Between Infinite Parallel Plates ($N$ identical shields, $\varepsilon_s$):**
  $$q''_{12} = \frac{\sigma(T_1^4 - T_2^4)}{\left(\dfrac{1}{\varepsilon_1} + \dfrac{1}{\varepsilon_2} - 1\right) + N\left(\dfrac{2}{\varepsilon_s} - 1\right)}$$
  (If all emissivities are equal, $N$ shields reduce heat flux by a factor of $\dfrac{1}{N+1}$.)

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Two Infinite Parallel Gray Plates
Two very large parallel plates sit at $T_1 = 800\text{ K}$ ($\varepsilon_1 = 0.8$) and $T_2 = 400\text{ K}$ ($\varepsilon_2 = 0.5$). Find the net radiative heat flux $q''_{12}$.

**Solution:**
$$\sigma(T_1^4 - T_2^4) = 5.67 \times 10^{-8}\,(800^4 - 400^4) = 5.67 \times 10^{-8}\,(3.84 \times 10^{11}) = 21{,}773\text{ W/m}^2$$
$$q''_{12} = \frac{21{,}773}{\frac{1}{0.8} + \frac{1}{0.5} - 1} = \frac{21{,}773}{1.25 + 2.0 - 1} = \frac{21{,}773}{2.25} = 9677\text{ W/m}^2 \approx 9.68\text{ kW/m}^2$$

### Worked Example 2 — Effect of a Low-Emissivity Radiation Shield
A single thin polished aluminum shield ($\varepsilon_s = 0.05$ on both faces) is placed midway between the plates of Worked Example 1. Calculate the new heat flux and percentage reduction.

**Solution:** Added resistance of one shield:
$$\frac{2}{\varepsilon_s} - 1 = \frac{2}{0.05} - 1 = 39$$
$$q''_{\text{shield}} = \frac{21{,}773}{2.25 + 39} = \frac{21{,}773}{41.25} = 527.8\text{ W/m}^2$$
$$\text{Reduction} = \frac{9677 - 527.8}{9677} \times 100\% = 94.5\%$$

### Practice Questions
1. Calculate the peak emission wavelength $\lambda_{\max}$ of a furnace interior at $1500\text{ K}$ and of the solar photosphere at $5778\text{ K}$.
2. A small oxidized pipe ($D = 0.05\text{ m}$, $T_1 = 500\text{ K}$, $\varepsilon_1 = 0.85$) passes through a large room ($T_2 = 300\text{ K}$). Simplify the two-surface enclosure formula for $A_1 \ll A_2$ and compute heat loss per meter.
3. For a hollow hemisphere enclosing a flat circular disk base, determine all four view factors ($F_{11}, F_{12}, F_{21}, F_{22}$) using reciprocity and summation.
4. Distinguish between specular and diffuse reflection, and explain why a solar absorber coating aims for high solar absorptivity $\alpha_s$ but low infrared emissivity $\varepsilon_{\text{IR}}$.

---

## 4. Quick Revision Summary

- **Convex vs. concave self-view:** Flat or convex surfaces cannot see themselves ($F_{ii} = 0$); concave surfaces have $F_{ii} > 0$.
- **Small object in large room:** As $A_1/A_2 \to 0$, the room acts like a blackbody regardless of its emissivity $\varepsilon_2$, giving $Q = \varepsilon_1 \sigma A_1 (T_1^4 - T_2^4)$.
- **Exam pitfalls:**
  - Leaving temperatures in Celsius instead of Kelvin inside $T^4$ terms (always convert: $\text{K} = {}^\circ\text{C} + 273.15$).
  - Writing $(T_1 - T_2)^4$ instead of $(T_1^4 - T_2^4)$!
  - Applying the $1/(N+1)$ shield shortcut when the shield emissivity $\varepsilon_s$ differs from the plate emissivities $\varepsilon_1, \varepsilon_2$.
  - Forgetting that Kirchhoff's equality $\alpha = \varepsilon$ holds cleanly for *gray* surfaces at matching spectral/temperature conditions (not necessarily between short-wave sunlight and long-wave IR emission).

---

## 5. References & Further Reading

- [MIT OpenCourseWare — Radiative Heat Transfer](https://ocw.mit.edu)
- [Engineering LibreTexts — Thermal Radiation & View Factors](https://eng.libretexts.org)
- [NPTEL — Radiation Heat Transfer](https://nptel.ac.in)
- [OpenStax — University Physics Vol. 2: Radiation](https://openstax.org)
