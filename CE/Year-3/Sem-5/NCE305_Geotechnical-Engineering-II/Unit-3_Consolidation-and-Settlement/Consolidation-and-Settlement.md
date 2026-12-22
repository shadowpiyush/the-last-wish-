# Unit 3: Consolidation and Settlement

> **Course Metadata**
> - **Program:** B.Tech — Civil Engineering (`CE`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NCE305` — Geotechnical Engineering-II
> - **Unit:** Unit 3 — Consolidation and Settlement
> - **Topic:** Terzaghi 1D theory, $C_c, m_v, c_v, T_v$, primary vs secondary settlement, OCR, Casagrande method
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

When a load is placed on saturated clay of low permeability, pore water initially carries the entire increment ($\Delta u = \Delta\sigma$). As water drains slowly over months or years, excess pore pressure dissipates into effective stress ($\Delta\sigma' = \Delta\sigma - \Delta u$), producing time-dependent compression (**consolidation**).

```mermaid
flowchart LR
    A["Total Foundation Settlement (S)"] --> B["Immediate / Elastic (Si)"]
    A --> C["Primary Consolidation (Sc)"]
    A --> D["Secondary Creep (Ss)"]
    B --> B1["Instant distortion; dominates in sands"]
    C --> C1["Excess pore water expulsion; Terzaghi 1D theory"]
    D --> D1["Fabric rearrangement at constant sigma' after U = 100%"]
```

### Stress History & Consolidation Parameters

| Term / Symbol | Physical Meaning | Key Engineering Value / Trend |
| :--- | :--- | :--- |
| **Normally Consolidated (NC)** | Present $\sigma'_0$ equals historical maximum $\sigma'_p$ ($\text{OCR} = 1$) | Follows virgin compression line ($C_c$); large settlement |
| **Overconsolidated (OC)** | Historical $\sigma'_p > \sigma'_0$ ($\text{OCR} > 1$) | Reloads stiffly along $C_r \approx (0.1\text{–}0.2)C_c$ until $\sigma'_p$ |
| **Casagrande Construction** | Graphical construction on $e$–$\log\sigma'$ curve | Determines preconsolidation pressure $\sigma'_p$ from oedometer data |
| **Coefficient of Compressibility ($a_v$)** | Slope $-\Delta e / \Delta\sigma'$ of $e$–$\sigma'$ curve ($\text{m}^2/\text{kN}$) | Decreases as effective stress increases |
| **Volume Compressibility ($m_v$)** | $a_v / (1 + e_0)$ ($\text{m}^2/\text{kN}$) | Direct multiplier for elastic-like settlement $S_c = m_v H \Delta\sigma'$ |
| **Coefficient of Consolidation ($c_v$)** | $k / (m_v \gamma_w)$ ($\text{cm}^2/\text{s}$ or $\text{m}^2/\text{yr}$) | Controls **rate** (not magnitude) of settlement via Taylor $\sqrt{t}$ or Casagrande $\log t$ fit |

**Terzaghi 1D Assumptions:** Homogeneous, fully saturated clay; incompressible water and mineral grains; strictly 1D vertical flow and strain; Darcy's law valid; constant $k$, $m_v$, and $c_v$ across load increment; small strains.

---

## 2. Standard Formulas & Governing Relations

### Terzaghi 1D Governing PDE & Time Factor

$$\frac{\partial u}{\partial t} = c_v \frac{\partial^2 u}{\partial z^2} \qquad T_v = \frac{c_v t}{d^2}$$

where $d$ is the **longest drainage path** ($d = H_0/2$ for **double drainage**, $d = H_0$ for **single drainage**).

### Degree of Consolidation ($U$) vs. Time Factor ($T_v$)

$$T_v = \frac{\pi}{4}\left(\frac{U}{100}\right)^2\quad (\text{for } U \le 60\%) \qquad T_v = 1.781 - 0.933\log_{10}(100 - U)\quad (\text{for } U > 60\%)$$

Useful benchmark values: $T_{50} = 0.197$, $T_{90} = 0.848$.

### Primary Consolidation Settlement ($S_c$) & OCR

$$\text{OCR} = \frac{\sigma'_p}{\sigma'_0} \qquad C_c = \frac{e_1 - e_2}{\log_{10}(\sigma'_2/\sigma'_1)} \approx 0.009\,(LL - 10)\ (\text{Skempton, NC clay})$$

- **General (via $m_v$):** $S_c = m_v H_0 \Delta\sigma' = \dfrac{\Delta e}{1 + e_0} H_0$
- **NC Clay:** $S_c = \dfrac{C_c}{1 + e_0} H_0 \log_{10}\!\left(\dfrac{\sigma'_0 + \Delta\sigma'}{\sigma'_0}\right)$
- **Secondary Compression:** $S_s = \dfrac{C_\alpha}{1 + e_p} H_0 \log_{10}\!\left(\dfrac{t_2}{t_1}\right)$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: Ultimate Primary Consolidation Settlement
A saturated NC clay stratum of thickness $H_0 = 4.0\text{ m}$ has $e_0 = 0.90$, $C_c = 0.38$, and initial effective overburden $\sigma'_0 = 80\text{ kPa}$. A footing adds a uniform stress increment $\Delta\sigma' = 120\text{ kPa}$ at mid-depth. Compute the ultimate primary consolidation settlement.

**Solution:**
1. Final effective stress: $\sigma'_f = 80 + 120 = 200\text{ kPa}$.
2. Stress ratio logarithm:
   $$\log_{10}\!\left(\frac{200}{80}\right) = \log_{10}(2.5) = 0.39794$$
3. Primary settlement:
   $$S_c = \frac{0.38}{1 + 0.90} \times 4.0 \times 0.39794 = 0.20 \times 4.0 \times 0.39794 = \mathbf{0.3184\text{ m}\ (318.4\text{ mm})}$$

### Worked Example 2: Time for 50% Consolidation & Drainage Effect
A $6.0\text{ m}$ thick clay layer sandwiched between permeable sand layers (**double drainage**) has $c_v = 2.5 \times 10^{-3}\text{ cm}^2/\text{s}$. Calculate the time in days to reach $50\%$ consolidation ($T_{50} = 0.197$). What would the time be if the bottom boundary were impermeable rock?

**Solution:**
1. Double drainage path: $d = 6.0 / 2 = 3.0\text{ m} = 300\text{ cm}$.
2. Consolidation time:
   $$t_{50} = \frac{T_{50}\,d^2}{c_v} = \frac{0.197 \times (300)^2}{2.5 \times 10^{-3}} = \frac{17{,}730}{0.0025} = 7{,}092{,}000\text{ s}$$
   $$t_{50} = \frac{7{,}092{,}000}{86{,}400} = \mathbf{82.1\text{ days}}$$
3. With impermeable rock below (**single drainage**, $d = 6.0\text{ m}$), $t \propto d^2$, so time multiplies by $2^2 = 4$:
   $$t_{50,\text{single}} = 4 \times 82.1 = \mathbf{328.3\text{ days}}$$

### Practice Questions
1. Explain why **double drainage** accelerates consolidation by a factor of **4**, not 2, relative to single drainage.
2. Outline **Casagrande's graphical procedure** to estimate preconsolidation pressure $\sigma'_p$ from a laboratory $e$–$\log\sigma'$ plot.
3. Contrast **Taylor's square-root-of-time** and **Casagrande's logarithm-of-time** methods for determining $c_v$.
4. Write the piecewise settlement equation for an **OC clay** when $\sigma'_0 < \sigma'_p < \sigma'_0 + \Delta\sigma'$.

---

## 4. Quick Revision Summary

- **Magnitude vs Rate:** $C_c$ and $m_v$ govern **how much** settlement occurs; $c_v$ and $d^2$ govern **how fast** it finishes.
- **Unit consistency check:** If $c_v$ is in $\text{cm}^2/\text{s}$, convert $d$ to **cm** before computing $t = T_v d^2/c_v$.
- **Ground improvement tie-in:** Prefabricated vertical drains (PVDs) slash horizontal drainage path $d$, drastically cutting consolidation time under embankments.
- **Common Exam Pitfalls:**
  - Inserting natural log $\ln$ instead of base-10 $\log_{10}$ into the $C_c$ settlement formula.
  - Using total layer thickness $H_0$ instead of $H_0/2$ for **two-way** (sand–clay–sand) drainage.
  - Applying the single NC formula to an OC clay whose final stress stays below $\sigma'_p$.

---

## 5. References & Further Reading

- [NPTEL Civil Engineering Courses](https://nptel.ac.in) — Consolidation Theory, Oedometer Testing, and Settlement Analysis.
- [Bureau of Indian Standards (BIS)](https://www.bis.gov.in) — IS 2720 (Pt 15: Consolidation Properties) and IS 8009 (Settlement Calculation).
- [MIT OpenCourseWare](https://ocw.mit.edu) — Terzaghi 1D consolidation derivations and stress history.
- [Engineering LibreTexts](https://eng.libretexts.org) — Compressibility parameters and drainage path modeling.
