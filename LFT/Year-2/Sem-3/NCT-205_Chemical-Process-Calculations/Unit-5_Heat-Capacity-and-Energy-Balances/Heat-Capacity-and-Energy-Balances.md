# Heat Capacity and Energy Balances

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NCT-205` — Chemical Process Calculations
> - **Unit:** Unit 5 — Heat Capacity and Energy Balances
> - **Topic:** Sensible and latent enthalpy changes, heat capacity polynomials, Hess's law, heat of reaction/formation/combustion, adiabatic flame temperature
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Energy balances close the accounting loop alongside material balances by quantifying shaft work, heat duty, and enthalpy transitions across process equipment. Because enthalpy ($H$) is a **state function**, any real path between inlet and outlet states can be replaced by a convenient **hypothetical path**: cool reactants to a reference state ($25^\circ\text{C}$, $1\text{ atm}$), execute the reaction using tabulated $\Delta H_r^\circ$, and heat/phase-change products to the outlet state.

Two thermal components dominate non-reactive paths: **sensible heat** (temperature change at fixed phase, governed by $C_p(T)$) and **latent heat** (phase change at constant $T$ and $P$, such as $\Delta H_{\text{vap}}$). When a reactor or burner runs adiabatically with zero shaft work ($\dot{Q} = \dot{W}_s = 0$), all released reaction enthalpy warms the outlet gas stream to the **adiabatic flame temperature** ($T_{\text{ad}}$).

```mermaid
flowchart LR
    R["Reactants at T_in"] -->|"Cool: Delta H_1 (sensible)"| R0["Reactants at 25 C"]
    R0 -->|"React: Delta H_r^0 (Hess's Law)"| P0["Products at 25 C"]
    P0 -->|"Heat: Delta H_2 (sensible + latent)"| P["Products at T_out"]
```

| Thermodynamic Term | Reference Rule | Typical Sign Convention |
| :--- | :--- | :--- |
| **$\Delta H_f^\circ$ (Formation)** | $0\text{ kJ/mol}$ for elements in standard state | Negative for stable oxides/water |
| **$\Delta H_c^\circ$ (Combustion)** | Complete oxidation to $\text{CO}_2(g), \text{H}_2\text{O}(l)$ | Always negative (exothermic) |
| **$\Delta H_r^\circ$ (Reaction)** | Products minus reactants ($\Delta H_f^\circ$) | $< 0$ exothermic; $> 0$ endothermic |
| **Kirchhoff's Law** | Adjusts $\Delta H_r^\circ$ from $T_{\text{ref}}$ to $T$ | Uses $\Delta C_p = \sum \nu_i C_{p,i}$ |

---

## 2. Standard Formulas & Governing Equations

- **Steady-Flow Open-System Energy Balance (neglecting $\Delta KE, \Delta PE$):**
  $$\dot{Q} + \dot{W}_s = \Delta \dot{H} = \sum_{\text{out}} \dot{n}_i \hat{H}_i - \sum_{\text{in}} \dot{n}_i \hat{H}_i$$
- **Sensible & Latent Enthalpy Path:**
  $$\Delta \hat{H}_{\text{sens}} = \int_{T_1}^{T_2} C_p(T)\,dT \quad \left(C_p = a + bT + cT^2 + dT^3\right), \qquad \Delta \hat{H}_{\text{total}} = \Delta \hat{H}_{\text{sens}} + \Delta \hat{H}_{\text{phase}}$$
- **Hess's Law (from Formation or Combustion Data):**
  $$\Delta H_r^\circ = \sum_i \nu_i \Delta H_{f,i}^\circ = -\sum_i \nu_i \Delta H_{c,i}^\circ$$
- **Reactive Energy Balance (Extent Method & Adiabatic Flame Temperature):**
  $$\dot{Q} = \xi \Delta H_r^\circ(T_{\text{ref}}) + \sum_{\text{out}} \dot{n}_i \hat{H}_i(T_{\text{out}}) - \sum_{\text{in}} \dot{n}_i \hat{H}_i(T_{\text{in}}) \implies \text{set }\dot{Q}=0\text{ for }T_{\text{ad}}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Standard Heat of Reaction via Hess's Law
Compute $\Delta H_r^\circ$ at $298\text{ K}$ for the complete combustion of ethylene:
$$\text{C}_2\text{H}_4(g) + 3\text{O}_2(g) \to 2\text{CO}_2(g) + 2\text{H}_2\text{O}(l)$$
Given $\Delta H_f^\circ\text{ (kJ/mol)}$: $\text{C}_2\text{H}_4(g) = +52.47$, $\text{CO}_2(g) = -393.51$, $\text{H}_2\text{O}(l) = -285.83$.

**Solution:** Pure $\text{O}_2(g)$ has $\Delta H_f^\circ = 0$.
$$\Delta H_r^\circ = \left[2(-393.51) + 2(-285.83)\right] - \left[52.47 + 3(0)\right]$$
$$\Delta H_r^\circ = (-787.02 - 571.66) - 52.47 = -1411.15\text{ kJ/mol C}_2\text{H}_4$$
(This value equals the Higher Heating Value, HHV, because product water is liquid.)

### Worked Example 2 — Adiabatic Flame Temperature of Carbon Monoxide
Carbon monoxide burns completely with stoichiometric dry air entering at $25^\circ\text{C}$ in an adiabatic burner:
$$\text{CO}(g) + \tfrac{1}{2}\text{O}_2(g) \to \text{CO}_2(g), \qquad \Delta H_r^\circ = -283.0\text{ kJ/mol}$$
Using mean $C_p$ values of $52.0\text{ J/(mol}\cdot\text{K)}$ for $\text{CO}_2$ and $33.0\text{ J/(mol}\cdot\text{K)}$ for $\text{N}_2$, estimate $T_{\text{ad}}$.

**Solution:** Basis: $1.0\text{ mol CO}$ fed.
- Product moles: $n_{\text{CO}_2} = 1.0\text{ mol}$; $n_{\text{N}_2} = 0.5 \times (79/21) = 1.881\text{ mol}$.
- Since reactants enter at $T_{\text{ref}} = 25^\circ\text{C}$, $\Delta H_{\text{in}} = 0$, so setting $Q = 0$ gives:
  $$-\Delta H_r^\circ = \left(\sum_{\text{out}} n_i C_{p,i}\right)(T_{\text{ad}} - 25)$$
- Effective heat capacity sum: $1.0(52.0) + 1.881(33.0) = 52.0 + 62.07 = 114.07\text{ J/K}$.
$$T_{\text{ad}} = 25 + \frac{283{,}000}{114.07} = 25 + 2481 = 2506^\circ\text{C}\ (2779\text{ K})$$

### Practice Questions
1. Explain the exact numerical difference between Higher Heating Value (HHV) and Lower Heating Value (LHV) for $1\text{ mol}$ of propane ($\text{C}_3\text{H}_8$) burned completely.
2. Calculate the heat required to turn $2\text{ kg}$ of liquid water at $30^\circ\text{C}$ into superheated steam at $150^\circ\text{C}$ and $1\text{ atm}$ ($C_{p,l} = 4.18$, $C_{p,v} = 1.9\text{ kJ/(kg}\cdot\text{K)}$, $\Delta H_{\text{vap}} = 2257\text{ kJ/kg}$).
3. Why does feeding *excess air* always lower the adiabatic flame temperature of a furnace?
4. Use Kirchhoff's law to show how $\Delta H_r^\circ(600\text{ K})$ relates to $\Delta H_r^\circ(298\text{ K})$ when reactants and products have constant $C_p$.

---

## 4. Quick Revision Summary

- **State-function power:** Always pick $T_{\text{ref}} = 25^\circ\text{C}$ ($298.15\text{ K}$) for reactive problems so $\Delta H_r^\circ$ drops straight out of standard tables without extra conversion.
- **Sign swap trap:** Notice Hess's law uses *products minus reactants* for $\Delta H_f^\circ$, whereas combustion data uses *reactants minus products* for $\Delta H_c^\circ$.
- **Exam pitfalls:**
  - Mixing $\text{kJ}$ (reaction heat) with $\text{J}$ ($C_p$ integrals) in the same equation.
  - Using liquid $\text{H}_2\text{O}$ $\Delta H_f^\circ$ when flue gas leaves above $100^\circ\text{C}$ as water vapour (omitting $\Delta H_{\text{vap}}$).
  - Forgetting inert $\text{N}_2$ when computing the sensible heat absorbed by combustion flue gases.

---

## 5. References & Further Reading

- [MIT OpenCourseWare — Process Energy Balances](https://ocw.mit.edu)
- [Chemistry LibreTexts — Thermochemistry & Hess's Law](https://chem.libretexts.org)
- [Engineering LibreTexts — Heat Capacity & Adiabatic Flame Temp](https://eng.libretexts.org)
- [NPTEL — Energy Balances in Reactive Systems](https://nptel.ac.in)
