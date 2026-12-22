# Variable-Volume Systems

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NCT-309` — Chemical Reaction Engineering
> - **Unit:** Unit 2 — Variable-Volume Systems
> - **Topic:** Fractional volume expansion factor $\varepsilon_A$, gas-phase batch kinetics at constant pressure & temperature
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Gas-phase reactions frequently change the total number of moles (for example, $A \to 3R$ or $2A \to R$). At **constant pressure and temperature**, the ideal-gas volume cannot stay fixed—it expands or contracts linearly with fractional conversion $X_A$. Because concentration is $C_A = N_A / V$, dropping the volume-change term introduces large systematic errors into both kinetic fitting and reactor sizing.

To track volume change cleanly, define the **fractional volume expansion factor** $\varepsilon_A$: the relative volume change of the entire reacting mixture (including inerts!) when limiting reactant $A$ progresses from $X_A = 0$ to complete conversion $X_A = 1$. Notice that inerts dilute $\varepsilon_A$ because they occupy volume without generating or consuming moles.

For a **variable-volume batch reactor**, the true rate definition retains $V$ outside the derivative: $-r_A = -(1/V)(dN_A/dt)$. Substituting $N_A = N_{A0}(1 - X_A)$ and $V = V_0(1 + \varepsilon_A X_A)$ turns raw conversion or volume-versus-time records directly into linear kinetic plots.

```mermaid
flowchart LR
    A["Gas Reaction: aA + bB -> rR + sS"] --> B["Check Delta n = (r+s)-(a+b)"]
    B -->|Delta n = 0| C["Constant V: epsilon_A = 0"]
    B -->|Delta n != 0| D["Variable V (const T, P)"]
    D --> E["epsilon_A = y_A0 * (Delta n / a)"]
    E --> F["V = V_0 (1 + epsilon_A X_A)"]
    F --> G["C_A = C_A0 (1 - X_A)/(1 + epsilon_A X_A)"]
```

| Reaction Type ($A$ Limiting) | Pure $A$ Feed ($y_{A0}=1$) | $50\%\ A + 50\%$ Inert ($y_{A0}=0.5$) | Volume Trend |
| :--- | :--- | :--- | :--- |
| $A \to R$ ($\Delta n = 0$) | $\varepsilon_A = 0$ | $\varepsilon_A = 0$ | Constant |
| $A \to 2R$ ($\Delta n = +1$) | $\varepsilon_A = +1.0$ | $\varepsilon_A = +0.5$ | Expands |
| $2A \to R$ ($\Delta n = -0.5$ per mol $A$) | $\varepsilon_A = -0.5$ | $\varepsilon_A = -0.25$ | Contracts |

---

## 2. Standard Formulas & Governing Equations

- **Expansion Factor & Volume–Conversion Link (Isothermal, Isobaric Ideal Gas):**
  $$\varepsilon_A = \frac{V_{X_A=1} - V_{X_A=0}}{V_{X_A=0}} = y_{A0}\frac{\Delta n}{a}, \qquad V = V_0(1 + \varepsilon_A X_A)$$
- **Concentration in Terms of Conversion:**
  $$C_A = \frac{N_A}{V} = C_{A0}\frac{1 - X_A}{1 + \varepsilon_A X_A}$$
- **Variable-Volume Batch Rate Equation:**
  $$-r_A = -\frac{1}{V}\frac{dN_A}{dt} = \frac{C_{A0}}{1 + \varepsilon_A X_A}\frac{dX_A}{dt} = C_{A0}\frac{d\ln(V/V_0)}{\varepsilon_A\,dt}$$
- **Integrated Forms (Constant $T, P$):**
  - *Zero order:* $\dfrac{C_{A0}}{\varepsilon_A}\ln(1 + \varepsilon_A X_A) = kt$
  - *First order:* $-\ln(1 - X_A) = -\ln\!\left(1 - \dfrac{\Delta V}{\varepsilon_A V_0}\right) = kt$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Expansion Factor with Inert Carrier Gas
The isothermal, isobaric gas-phase reaction $A \to 3R$ receives a feed of $50\text{ mol\%}\ A$ and $50\text{ mol\%}\ \text{N}_2$ (inert). Determine $\varepsilon_A$, the volume ratio $V/V_0$, and concentration ratio $C_A/C_{A0}$ at $X_A = 0.60$.

**Solution:**
- On a basis of $1.0\text{ mol}$ feed ($0.5\text{ mol } A$, $0.5\text{ mol }\text{N}_2$):
  - At $X_A = 0$: total moles $= 1.0\text{ mol}$.
  - At $X_A = 1$: $n_A = 0$, $n_R = 3(0.5) = 1.5$, $n_{\text{N}_2} = 0.5$, total $= 2.0\text{ mol}$.
  $$\varepsilon_A = \frac{2.0 - 1.0}{1.0} = +1.0 \quad \left(\text{check: } y_{A0}\frac{\Delta n}{a} = 0.5 \times \frac{3 - 1}{1} = +1.0\right)$$
- At $X_A = 0.60$:
  $$\frac{V}{V_0} = 1 + (1.0)(0.60) = 1.60, \qquad \frac{C_A}{C_{A0}} = \frac{1 - 0.60}{1 + 0.60} = \frac{0.40}{1.60} = 0.25$$
*(Notice $C_A$ drops by $75\%$ even though only $60\%$ of $A$ reacted, because gas expansion dilutes the remaining $A$.)*

### Worked Example 2 — Zero-Order Variable-Volume Batch Time
Pure gaseous $A$ undergoes the zero-order reaction $A \to 2R$ at constant $T$ and $P$ with $C_{A0} = 0.040\text{ mol/L}$ and $k = 0.0020\text{ mol/(L}\cdot\text{min)}$. Calculate the time to reach $X_A = 0.75$ and compare it with a hypothetical constant-volume prediction.

**Solution:**
- Since pure $A$ feeds $A \to 2R$, $\varepsilon_A = 1(2 - 1)/1 = +1.0$.
- Apply the zero-order variable-volume integral:
  $$t = \frac{C_{A0}}{\varepsilon_A k}\ln(1 + \varepsilon_A X_A) = \frac{0.040}{(1.0)(0.0020)}\ln(1 + 0.75) = 20.0 \times 0.5596 = 11.19\text{ min}$$
- Hypothetical constant-volume time:
  $$t_{\text{CV}} = \frac{C_{A0}X_A}{k} = \frac{0.040 \times 0.75}{0.0020} = 15.0\text{ min}$$
*(Expanding volume raises total reaction capacity $kV$, shortening batch time from $15.0$ to $11.19\text{ min}$.)*

### Practice Questions
1. Show algebraically why the factor $(1 + \varepsilon_A X_A)$ cancels completely in a first-order isothermal, isobaric batch reactor, leaving $-\ln(1 - X_A) = kt$.
2. A pure gas $A$ decomposes via $A \to 2.5R$ in a constant-pressure vessel. If initial volume is $4.0\text{ L}$ and final volume at some time is $7.0\text{ L}$, determine $X_A$.
3. Calculate $\varepsilon_A$ for $2\text{SO}_2 + \text{O}_2 \to 2\text{SO}_3$ fed with stoichiometric $\text{SO}_2$ and air ($21\%\ \text{O}_2,\ 79\%\ \text{N}_2$), taking $\text{SO}_2$ as the limiting reactant.
4. Explain why measuring total pressure in a *constant-volume* rigid bomb gives an alternate route to track $X_A$ without variable-volume equations.

---

## 4. Quick Revision Summary

- **Never forget inerts:** $\varepsilon_A$ scales with feed mole fraction $y_{A0}$ of the limiting reactant.
- **Volume-fraction formula:** $X_A = (V - V_0)/(\varepsilon_A V_0)$ converts dilatometry readings directly to conversion.
- **Exam pitfalls:**
  - Computing $\varepsilon_A$ using the stoichiometric coefficient without multiplying by $y_{A0}$.
  - Writing $-r_A = -dC_A/dt$ when $V$ varies (omits the $C_A\,d(\ln V)/dt$ dilation term!).
  - Setting $\varepsilon_A$ relative to an excess reactant instead of the limiting reactant $A$.

---

## 5. References & Further Reading

- [MIT OpenCourseWare — Gas-Phase Reaction Kinetics](https://ocw.mit.edu)
- [Engineering LibreTexts — Variable-Volume Batch Reactors](https://eng.libretexts.org)
- [NPTEL — Interpretation of Batch Reactor Data](https://nptel.ac.in)
- [National Digital Library of India (NDLI) — Chemical Reaction Engineering](https://ndl.iitkgp.ac.in)
