# Vapour Pressure, Humidity and Psychrometry

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NCT-205` — Chemical Process Calculations
> - **Unit:** Unit 2 — Vapour Pressure and Humidity
> - **Topic:** Clausius-Clapeyron & Antoine equations, Raoult's law, relative/absolute humidity, dew point, wet-bulb temperature, psychrometric charts
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A pure liquid reaches phase equilibrium with its vapour when evaporation and condensation rates match; the resulting pressure is the **saturation vapour pressure** ($P^*$). Rising temperature shifts the equilibrium exponentially upward, captured thermodynamically by the **Clausius-Clapeyron equation** (assuming constant $\Delta H_{\text{vap}}$ and ideal vapour) and empirically over wider ranges by the **Antoine equation**.

For ideal liquid mixtures, **Raoult's law** links partial pressure in the vapour to liquid mole fraction. In gas–vapour operations like cooling towers and dryers, a non-condensable carrier gas (dry air) holds a condensable vapour (water). **Psychrometry** tracks that mixture through key temperatures: **dry-bulb** ($T_{\text{db}}$), **dew-point** ($T_{\text{dp}}$, where condensation begins upon isobaric cooling), and **wet-bulb** ($T_{\text{wb}}$, approximated by adiabatic saturation temperature for air–water).

```mermaid
flowchart TD
    A["Vapour-Liquid & Air-Water Systems"] --> B["Pure Component P*(T)"]
    A --> C["Ideal Mixtures"]
    A --> D["Psychrometry (Air-Water)"]
    B --> B1["Clausius-Clapeyron"]
    B --> B2["Antoine Correlation"]
    C --> C1["Raoult's Law: y_i P = x_i P_i*"]
    D --> D1["Relative Humidity (RH)"]
    D --> D2["Absolute Humidity (Y)"]
    D --> D3["T_dp <= T_wb <= T_db"]
```

| Psychrometric Term | Physical Meaning | Saturation Value |
| :--- | :--- | :--- |
| **Relative Humidity ($RH$)** | Ratio $p_w / P^*(T_{\text{db}}) \times 100\%$ | $100\%$ |
| **Absolute Humidity ($Y$)** | Mass of vapour per mass of dry air ($\text{kg/kg}$) | $Y_{\text{sat}}(T_{\text{db}}, P)$ |
| **Dew Point ($T_{\text{dp}}$)** | Temperature where $P^*(T_{\text{dp}}) = p_w$ | Equals $T_{\text{db}}$ |
| **Humid Volume ($v_H$)** | Volume of $1\text{ kg}$ dry air plus its vapour | Increases with $T$ and $Y$ |

---

## 2. Standard Formulas & Governing Equations

- **Clausius-Clapeyron Equation (integrated, constant $\Delta H_{\text{vap}}$):**
  $$\ln\!\left(\frac{P_2^*}{P_1^*}\right) = -\frac{\Delta H_{\text{vap}}}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right)$$
- **Antoine Equation:**
  $$\log_{10} P^* = A - \frac{B}{T + C}$$
- **Raoult's Law & Dalton's Law (ideal VLE):**
  $$p_i = y_i P = x_i P_i^*(T)$$
- **Molar & Absolute Humidity (air–water, $M_w = 18.015$, $M_a = 28.97$):**
  $$Y_m = \frac{p_w}{P - p_w}, \qquad Y = Y_m \frac{M_w}{M_a} = 0.622 \frac{p_w}{P - p_w}, \qquad \%RH = \frac{p_w}{P^*(T_{\text{db}})} \times 100\%$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Vapour Pressure via Clausius-Clapeyron
Water boils at $100^\circ\text{C}$ ($373.15\text{ K}$) at $P_1^* = 101.325\text{ kPa}$, with $\Delta H_{\text{vap}} = 40.65\text{ kJ/mol}$. Estimate its vapour pressure at $85^\circ\text{C}$ ($358.15\text{ K}$).

**Solution:**
$$\ln\!\left(\frac{P_2^*}{101.325}\right) = -\frac{40{,}650}{8.314}\left(\frac{1}{358.15} - \frac{1}{373.15}\right) = -4889.34 \times (1.1224 \times 10^{-4}) = -0.5488$$
$$P_2^* = 101.325 \times e^{-0.5488} = 58.53\text{ kPa}$$
(Close to the experimental steam-table value of $57.8\text{ kPa}$; the slight gap arises from neglecting temperature variation in $\Delta H_{\text{vap}}$.)

### Worked Example 2 — Humidity of Ambient Process Air
Moist air at $P = 101.325\text{ kPa}$ and $T_{\text{db}} = 40^\circ\text{C}$ has $60\%$ relative humidity. Given $P^*_{\text{H}_2\text{O}}(40^\circ\text{C}) = 7.38\text{ kPa}$, calculate the partial pressure of water, molar humidity, and absolute humidity.

**Solution:**
- Water partial pressure: $p_w = 0.60 \times 7.38 = 4.428\text{ kPa}$.
- Molar humidity:
  $$Y_m = \frac{4.428}{101.325 - 4.428} = \frac{4.428}{96.897} = 0.04570\text{ mol H}_2\text{O/mol dry air}$$
- Absolute humidity:
  $$Y = 0.04570 \times \frac{18.015}{28.97} = 0.02842\text{ kg H}_2\text{O/kg dry air}$$
The dew point is the temperature at which $P^*(T_{\text{dp}}) = 4.428\text{ kPa}$ (approximately $30.8^\circ\text{C}$).

### Practice Questions
1. Explain why $T_{\text{wb}} = T_{\text{as}}$ (adiabatic saturation temperature) holds closely for air–water but fails for organic vapours like benzene–air.
2. Using the Antoine constants for ethanol ($A = 8.20417$, $B = 1642.89$, $C = 230.300$ with $P^*$ in $\text{mmHg}$ and $T$ in $^\circ\text{C}$), find its vapour pressure at $60^\circ\text{C}$.
3. Compare *percent humidity* ($Y/Y_{\text{sat}} \times 100\%$) and *percent relative humidity* ($p_w/P^* \times 100\%$), and show mathematically why percent humidity is always $\le$ relative humidity.
4. Humid air at $30^\circ\text{C}$ ($P^* = 4.24\text{ kPa}$) and $50\%$ RH is heated sensibly to $65^\circ\text{C}$ ($P^* = 25.0\text{ kPa}$) at constant $101.3\text{ kPa}$. Find the new relative humidity and dew point.

---

## 4. Quick Revision Summary

- **Temperature ordering:** For unsaturated air, $T_{\text{dp}} < T_{\text{wb}} < T_{\text{db}}$; at saturation ($100\%$ RH), all three converge to the same temperature.
- **Sensible heating/cooling:** Moves horizontally on a psychrometric chart—$Y$ and $T_{\text{dp}}$ stay constant while $RH$ drops during heating.
- **Exam pitfalls:**
  - Inserting Celsius temperatures instead of Kelvin in the Clausius-Clapeyron equation.
  - Using $\ln$ instead of $\log_{10}$ (or wrong pressure units) in Antoine correlations.
  - Dividing $p_w$ by total pressure $P$ instead of dry-air pressure $(P - p_w)$ when calculating humidity $Y$.

---

## 5. References & Further Reading

- [Chemistry LibreTexts — Clausius-Clapeyron & Vapour Pressure](https://chem.libretexts.org)
- [Engineering LibreTexts — Psychrometry & Humidification](https://eng.libretexts.org)
- [NPTEL — Vapour Pressure and Humidity Calculations](https://nptel.ac.in)
- [National Digital Library of India (NDLI) — Chemical Process Calculations](https://ndl.iitkgp.ac.in)
