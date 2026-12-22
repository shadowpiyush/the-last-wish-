# Solution Thermodynamics Applications

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `NCT-204` — Chemical Engineering Thermodynamics
> - **Unit:** Unit 5 — Solution Thermodynamics Applications
> - **Topic:** VLE calculations (BUBL P, DEW P, BUBL T, DEW T), modified Raoult's law, azeotropes, liquid-liquid equilibrium, chemical reaction equilibrium ($K$, van't Hoff, $\xi_e$)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Solution theory pays off directly in two industrial pillars: **phase equilibrium** (designing distillation, absorption, and extraction units) and **chemical reaction equilibrium** (finding the maximum attainable conversion at a chosen $T$ and $P$).

For low-to-moderate pressure VLE, **modified Raoult's law** corrects ideal Raoult's law using liquid activity coefficients $\gamma_i$. Four core calculations exist: **BUBL P** and **DEW P** (direct algebraic solutions at fixed $T$), and **BUBL T** and **DEW T** (iterative because $P_i^{\text{sat}}(T)$ depends nonlinearly on $T$). When strong non-ideality makes $y_i = x_i$ at an interior point, the mixture forms an **azeotrope**, blocking ordinary fractional distillation. For reactions, minimizing total Gibbs energy sets the **equilibrium constant $K(T)$**, linked to enthalpy by the **van't Hoff equation**.

```mermaid
flowchart LR
    A["Phase & Reaction Equilibria"] --> B["Low-P VLE (Modified Raoult)"]
    A --> C["Azeotrope (y_i = x_i)"]
    A --> D["Reaction Equilibrium"]
    B --> B1["BUBL P: P = sum(x_i gamma_i P_i^sat)"]
    B --> B2["DEW P: P = 1 / sum(y_i / (gamma_i P_i^sat))"]
    D --> D1["K = exp(-Delta G^0 / RT)"]
    D --> D2["Le Chatelier via van't Hoff & P"]
```

| Shift Applied | Effect on $K(T)$ | Effect on Equilibrium Conversion ($\xi_e$) |
| :--- | :--- | :--- |
| **Increase $T$ (exothermic, $\Delta H_r^\circ < 0$)** | Decreases | Decreases |
| **Increase $T$ (endothermic, $\Delta H_r^\circ > 0$)** | Increases | Increases |
| **Increase $P$ ($\Delta \nu = \sum \nu_i < 0$, gas)** | Unchanged | Increases (shifts to fewer moles) |
| **Add Inert Gas at Constant $P$ ($\Delta \nu > 0$)** | Unchanged | Increases (lowers partial pressures) |

---

## 2. Standard Formulas & Governing Equations

- **Modified Raoult's Law (low $P$, ideal gas vapour, negligible Poynting factor):**
  $$y_i P = x_i \gamma_i P_i^{\text{sat}}(T), \qquad K_i = \frac{y_i}{x_i} = \frac{\gamma_i P_i^{\text{sat}}}{P}$$
- **BUBL P & DEW P (binary or multicomponent):**
  $$P_{\text{bubl}} = \sum_i x_i \gamma_i P_i^{\text{sat}}, \qquad P_{\text{dew}} = \left(\sum_i \frac{y_i}{\gamma_i P_i^{\text{sat}}}\right)^{-1}$$
- **Reaction Equilibrium Constant & Gas-Phase Criterion ($\Delta \nu = \sum \nu_i$):**
  $$K(T) = \exp\!\left(-\frac{\Delta G_r^\circ(T)}{RT}\right) = \prod_i a_i^{\nu_i} \xrightarrow{\text{ideal gas}} \left(\prod_i y_i^{\nu_i}\right)\left(\frac{P}{P^\circ}\right)^{\Delta \nu}$$
- **van't Hoff Equation (constant $\Delta H_r^\circ$ approximation):**
  $$\ln\!\left(\frac{K_2}{K_1}\right) = -\frac{\Delta H_r^\circ}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right)$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Bubble-Point Pressure & Vapour Composition
A liquid mixture of benzene(1) ($x_1 = 0.40$) and toluene(2) ($x_2 = 0.60$) obeys Raoult's law ($\gamma_i = 1$). At $80^\circ\text{C}$, $P_1^{\text{sat}} = 100\text{ kPa}$ and $P_2^{\text{sat}} = 40\text{ kPa}$. Compute the bubble-point pressure $P$, equilibrium vapour composition ($y_1, y_2$), and relative volatility $\alpha_{12}$.

**Solution:**
$$P = x_1 P_1^{\text{sat}} + x_2 P_2^{\text{sat}} = 0.40(100) + 0.60(40) = 40 + 24 = 64.0\text{ kPa}$$
$$y_1 = \frac{x_1 P_1^{\text{sat}}}{P} = \frac{40}{64} = 0.625, \qquad y_2 = \frac{24}{64} = 0.375$$
$$\alpha_{12} = \frac{y_1/x_1}{y_2/x_2} = \frac{P_1^{\text{sat}}}{P_2^{\text{sat}}} = \frac{100}{40} = 2.50$$

### Worked Example 2 — Gas-Phase Reaction Equilibrium Extent
For the ideal-gas reaction $\text{A}(g) \rightleftharpoons 2\text{B}(g)$ at $P = 1.0\text{ bar}$ ($P^\circ = 1\text{ bar}$), the equilibrium constant is $K = 4.0$. Starting with $1.0\text{ mol}$ pure $\text{A}$, find the equilibrium conversion $\xi_e$.

**Solution:** At extent $\xi$: $n_A = 1 - \xi$, $n_B = 2\xi$, $n_T = 1 + \xi$, and $\Delta \nu = 2 - 1 = +1$.
$$K = \frac{y_B^2}{y_A}\left(\frac{P}{P^\circ}\right)^1 = \frac{(2\xi / n_T)^2}{(1 - \xi)/n_T} = \frac{4\xi^2}{(1 - \xi)(1 + \xi)} = \frac{4\xi^2}{1 - \xi^2} = 4.0$$
Dividing both sides by $4$:
$$\xi^2 = 1 - \xi^2 \implies 2\xi^2 = 1 \implies \xi_e = \frac{1}{\sqrt{2}} = 0.7071 \quad (70.7\%\text{ conversion})$$
*Check:* $y_A = 0.1716$, $y_B = 0.8284 \implies y_B^2 / y_A = 0.6863 / 0.1716 = 4.000$. Exact.

### Practice Questions
1. Using the same benzene–toluene data ($P_1^{\text{sat}} = 100\text{ kPa}$, $P_2^{\text{sat}} = 40\text{ kPa}$), calculate the **dew-point pressure** and liquid composition for a vapour with $y_1 = 0.40$.
2. Show the algebraic test using infinite-dilution activity coefficients ($\gamma_1^\infty, \gamma_2^\infty$) and $P_1^{\text{sat}}/P_2^{\text{sat}}$ that proves whether a binary system forms an **azeotrope**.
3. For an exothermic synthesis like $\text{N}_2 + 3\text{H}_2 \rightleftharpoons 2\text{NH}_3$, explain the classic industrial trade-off between **equilibrium conversion** and **reaction rate** when selecting reactor temperature.
4. Determine the degrees of freedom (Gibbs Phase Rule $F = 2 - \pi + N - r$) for a liquid–vapour mixture of ethanol, water, and ethyl acetate undergoing esterification.

---

## 4. Quick Revision Summary

- **Azeotrope types:** Positive deviations ($\gamma_i > 1$) can form *minimum-boiling* azeotropes; negative deviations ($\gamma_i < 1$) can form *maximum-boiling* azeotropes.
- **Standard state $P^\circ$:** In gas-phase $K$ expressions, $P$ must match the units of $P^\circ$ (almost always $1\text{ bar}$).
- **Exam pitfalls:**
  - Multiplying instead of taking the harmonic mean in DEW P calculations.
  - Claiming that pressure affects $K(T)$—only **temperature** changes $K$; pressure shifts $\xi_e$ via the $(P/P^\circ)^{\Delta\nu}$ factor.
  - Dropping the stoichiometric exponent when writing $y_i^{\nu_i}$ or missing $n_T$ in mole fractions.

---

## 5. References & Further Reading

- [MIT OpenCourseWare — Phase & Reaction Equilibria](https://ocw.mit.edu)
- [Engineering LibreTexts — VLE & Bubble/Dew Calculations](https://eng.libretexts.org)
- [Chemistry LibreTexts — Chemical Equilibrium & van't Hoff](https://chem.libretexts.org)
- [NPTEL — Phase and Reaction Equilibria](https://nptel.ac.in)
