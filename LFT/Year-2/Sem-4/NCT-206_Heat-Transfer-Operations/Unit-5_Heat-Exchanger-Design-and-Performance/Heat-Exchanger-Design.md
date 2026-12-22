# Heat Exchanger Design and Performance

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `NCT-206` — Heat Transfer Operations
> - **Unit:** Unit 5 — Heat Exchanger Design and Performance
> - **Topic:** Double-pipe and shell-and-tube exchangers, LMTD method, $F$-correction factor, fouling resistance, $\varepsilon$-NTU method
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Industrial heat exchangers transfer energy continuously between two process streams without mixing. Common architectures include **double-pipe** (hairpin, compact small duties), **shell-and-tube** (robust workhorse for high pressures and large duties, with baffles supporting tubes and driving cross-flow turbulence), and **plate-and-frame** (corrugated thin plates offering compact high-$U$ performance for clean/viscous fluids).

**Counter-Flow vs. Parallel-Flow:** In *parallel-flow*, both fluids enter at the same end, so the cold outlet temperature can never exceed the hot outlet temperature. In *counter-flow*, streams travel oppositely, enabling a *temperature cross* ($T_{c,\text{out}} > T_{h,\text{out}}$), larger mean driving force $\Delta T_{\text{lm}}$, and smaller required surface area for the same duty.

**Overall Coefficient & Fouling:** Over service life, scale, corrosion, soot, and biofilm deposit on heat-transfer walls, introducing extra conductive **fouling resistances** ($R_{f,i}, R_{f,o}$) that reduce $U$ and necessitate periodic cleaning or initial area overdesign.

**LMTD vs. $\varepsilon$-NTU Design:** Use the **LMTD method** when all four terminal temperatures (or three plus flow rates) are known to size area $A$. Multipass shell-and-tube and cross-flow units depart from pure counter-flow and apply a dimensionless correction factor $F \le 1$ (from Bowman-Mueller-Nagle charts). Use the **$\varepsilon$-NTU method** when predicting outlet temperatures for an *existing* exchanger of known $A$ and $U$, avoiding trial-and-error iteration.

```mermaid
flowchart TD
    A["Heat Exchanger Calculation"] --> B{"Are terminal temperatures known?"}
    B -->|"Yes (Sizing A)"| C["LMTD Method: Q = U A F Delta_T_lm"]
    B -->|"No (Rating T_out)"| D["epsilon-NTU Method"]
    C --> C1["Pure Counter/Parallel: F = 1"]
    C --> C2["Multipass Shell & Tube / Cross-flow: F < 1"]
    D --> D1["Find C_min, C_r, NTU = UA/C_min"]
    D1 --> D2["Compute epsilon -> Q = epsilon C_min (T_hi - T_ci)"]
```

| Selection Rule (Shell-and-Tube) | Preferred Side | Rationale |
| :--- | :--- | :--- |
| Corrosive or fouling fluid | **Tube side** | Cheaper alloy tubes; easier mechanical cleaning |
| High-pressure stream | **Tube side** | Thinner small-diameter tubes hold pressure cheaply |
| High-viscosity / low-$\Delta P$ gas | **Shell side** | Larger baffled flow area keeps $\Delta P$ manageable |

---

## 2. Standard Formulas & Governing Equations

- **Overall Heat Transfer Coefficient (fouled cylindrical tube, outer-area basis $A_o$):**
  $$\frac{1}{U_o} = \frac{1}{h_o} + R_{f,o} + \frac{r_o \ln(r_o/r_i)}{k_w} + R_{f,i}\frac{r_o}{r_i} + \frac{r_o}{r_i h_i}$$
- **Heat Duty & LMTD Method:**
  $$Q = \dot{m}_h c_{p,h}(T_{h,i} - T_{h,o}) = \dot{m}_c c_{p,c}(T_{c,o} - T_{c,i}) = U A F \Delta T_{\text{lm}}$$
  $$\Delta T_{\text{lm}} = \frac{\Delta T_1 - \Delta T_2}{\ln(\Delta T_1 / \Delta T_2)}$$
  *(Counter-flow: $\Delta T_1 = T_{h,i} - T_{c,o}$, $\Delta T_2 = T_{h,o} - T_{c,i}$. Parallel-flow: $\Delta T_1 = T_{h,i} - T_{c,i}$, $\Delta T_2 = T_{h,o} - T_{c,o}$.)*
- **$\varepsilon$-NTU Definitions ($C = \dot{m} c_p$, $C_r = C_{\min}/C_{\max}$):**
  $$\text{NTU} = \frac{U A}{C_{\min}}, \qquad \varepsilon = \frac{Q}{Q_{\max}} = \frac{Q}{C_{\min}(T_{h,i} - T_{c,i})}$$
- **Counter-Flow $\varepsilon$-NTU Relations:**
  $$\varepsilon = \frac{1 - \exp[-\text{NTU}(1 - C_r)]}{1 - C_r \exp[-\text{NTU}(1 - C_r)]}, \qquad \text{for } C_r = 1: \varepsilon = \frac{\text{NTU}}{1 + \text{NTU}}$$
- **Condensers / Boilers ($C_r = 0$, any flow arrangement):** $\varepsilon = 1 - e^{-\text{NTU}}$.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Counter-Flow Double-Pipe Sizing (LMTD)
Hot oil ($\dot{m}_h = 0.8\text{ kg/s}$, $c_{p,h} = 2100\text{ J/(kg}\cdot\text{K)}$) cools from $140^\circ\text{C}$ to $80^\circ\text{C}$ against cooling water ($c_{p,c} = 4180\text{ J/(kg}\cdot\text{K)}$) rising from $25^\circ\text{C}$ to $55^\circ\text{C}$. If $U = 350\text{ W/(m}^2\cdot\text{K)}$, determine the required heat transfer area.

**Solution:**
$$Q = 0.8 \times 2100 \times (140 - 80) = 100{,}800\text{ W} = 100.8\text{ kW}$$
$$\dot{m}_c = \frac{100{,}800}{4180 \times (55 - 25)} = 0.8038\text{ kg/s}$$
Terminal differences (counter-flow):
$$\Delta T_1 = 140 - 55 = 85^\circ\text{C}, \qquad \Delta T_2 = 80 - 25 = 55^\circ\text{C}$$
$$\Delta T_{\text{lm}} = \frac{85 - 55}{\ln(85/55)} = \frac{30}{0.4353} = 68.92^\circ\text{C}$$
$$A = \frac{Q}{U\,\Delta T_{\text{lm}}} = \frac{100{,}800}{350 \times 68.92} = 4.18\text{ m}^2$$

### Worked Example 2 — Verification via $\varepsilon$-NTU Method
Cross-check the required area for Worked Example 1 using the $\varepsilon$-NTU framework.

**Solution:** Heat capacity rates:
$$C_h = 0.8 \times 2100 = 1680\text{ W/K}, \qquad C_c = 0.8038 \times 4180 = 3360\text{ W/K}$$
Thus $C_{\min} = 1680\text{ W/K}$ and $C_r = 1680/3360 = 0.50$.
$$\varepsilon = \frac{Q}{C_{\min}(T_{h,i} - T_{c,i})} = \frac{100{,}800}{1680 \times (140 - 25)} = 0.5217$$
Solving the counter-flow relation for NTU:
$$\text{NTU} = \frac{1}{C_r - 1}\ln\!\left(\frac{\varepsilon - 1}{\varepsilon C_r - 1}\right) = -2\ln\!\left(\frac{-0.4783}{-0.7391}\right) = 0.8706$$
$$A = \frac{\text{NTU} \cdot C_{\min}}{U} = \frac{0.8706 \times 1680}{350} = 4.18\text{ m}^2 \quad (\text{exact match!})$$

### Practice Questions
1. Explain why exchangers with $F < 0.75$ are typically rejected in industrial shell-and-tube design, and name two ways to raise $F$ back above $0.80$.
2. A clean exchanger has $U_c = 600\text{ W/(m}^2\cdot\text{K)}$. After one year, inside and outside fouling resistances are $R_{f,i} = 0.0002$ and $R_{f,o} = 0.0003\text{ m}^2\cdot\text{K/W}$ (thin wall). Calculate $U_d$ and the percentage excess area required for fouling.
3. Show that when $\Delta T_1 = \Delta T_2$ in a counter-flow exchanger (equal heat capacity rates, $C_h = C_c$), $\Delta T_{\text{lm}}$ approaches $\Delta T_1$ smoothly via L'Hôpital's rule.
4. For the exchanger in Worked Example 1, calculate the required area if configured in *parallel-flow*, and comment on the difference.

---

## 4. Quick Revision Summary

- **Thermal cross limit:** Pure parallel-flow cannot achieve $T_{c,\text{out}} > T_{h,\text{out}}$; multipass 1-2 shell-and-tube exchangers allow mild cross only at steep $F$ penalties (add shells in series when needed).
- **Phase-change exchangers:** Condensers and evaporators have $C_{\max} \to \infty$ ($C_r = 0$), so $F = 1$ regardless of pass count!
- **Exam pitfalls:**
  - Computing $\Delta T_1$ and $\Delta T_2$ using *parallel-flow* pairings when the problem states *counter-flow*.
  - Applying $F$ to the wrong reference—charts always multiply the **counter-flow** $\Delta T_{\text{lm}}$, never the parallel-flow value.
  - Using $C_{\max}$ instead of $C_{\min}$ when defining NTU or $Q_{\max}$.
  - Forgetting the area ratio $r_o/r_i$ on inner convective and fouling resistances when computing $U_o$.

---

## 5. References & Further Reading

- [Engineering LibreTexts — Heat Exchangers & NTU Design](https://eng.libretexts.org)
- [MIT OpenCourseWare — Heat Exchanger Analysis](https://ocw.mit.edu)
- [NPTEL — Shell-and-Tube Heat Exchanger Design](https://nptel.ac.in)
- [National Digital Library of India (NDLI) — Process Equipment Design](https://ndl.iitkgp.ac.in)
