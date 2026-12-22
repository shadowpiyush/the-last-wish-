# Reaction Rates and Kinetics

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NCT-309` — Chemical Reaction Engineering
> - **Unit:** Unit 1 — Reaction Rates and Kinetics
> - **Topic:** Rate definition, reaction order vs. molecularity, Arrhenius law, integral & differential rate analysis
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Chemical reaction kinetics quantifies *how fast* reactants transform into products, independent of reactor geometry. For a homogeneous reaction at constant volume, the rate of disappearance of species $A$ is defined per unit fluid volume as $-r_A = -(1/V)(dN_A/dt) = -dC_A/dt$.

**Reaction order** is an *empirical* exponent sum extracted from concentration–time data; it can be zero, integer, fractional, or even negative. **Molecularity**, by contrast, counts the exact number of colliding molecules in a single *elementary* step and must be a small positive integer (1, 2, or rarely 3). Order equals molecularity only when the written stoichiometric equation matches the true elementary mechanism.

Temperature sensitivity follows the **Arrhenius law**: raising $T$ exponentially enlarges the fraction of collisions surpassing the activation energy barrier $E_a$. To extract rate laws from batch data, analysts choose either the **integral method** (test a guessed integrated form for linearity) or the **differential method** (differentiate $C_A(t)$ directly and regress $\ln(-dC_A/dt)$ against $\ln C_A$).

```mermaid
flowchart TD
    A["Batch Kinetic Data: C_A(t)"] --> B["Guess Rate Law?"]
    B -->|Yes| C["Integral Method"]
    B -->|No / Complex| D["Differential Method"]
    C --> C1["Plot linear form vs. t"]
    C1 --> C2["Check R^2 & slope = k"]
    D --> D1["Estimate dC_A/dt numerically"]
    D1 --> D2["Log-log plot -> order n & k"]
```

| Order ($n$) | Rate Law ($-r_A$) | Linearized Integral Plot | Half-Life ($t_{1/2}$) | Units of $k$ |
| :--- | :--- | :--- | :--- | :--- |
| **$0$** | $k$ | $C_A$ vs. $t$ (slope $-k$) | $C_{A0}/(2k)$ | $\text{mol/(L}\cdot\text{s)}$ |
| **$1$** | $kC_A$ | $\ln(C_{A0}/C_A)$ vs. $t$ (slope $k$) | $\ln 2 / k$ | $\text{s}^{-1}$ |
| **$2$** | $kC_A^2$ | $1/C_A$ vs. $t$ (slope $k$) | $1/(kC_{A0})$ | $\text{L/(mol}\cdot\text{s)}$ |

---

## 2. Standard Formulas & Governing Equations

- **Power-Law Rate & Arrhenius Equation:**
  $$-r_A = k(T)C_A^n, \qquad k(T) = k_0 \exp\!\left(-\frac{E_a}{RT}\right), \qquad \ln\!\left(\frac{k_2}{k_1}\right) = \frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$$
- **Constant-Volume Integrated Forms ($n \neq 1$):**
  $$\frac{1}{n-1}\left(C_A^{1-n} - C_{A0}^{1-n}\right) = kt, \qquad t_{1/2} = \frac{2^{n-1} - 1}{k(n-1)C_{A0}^{n-1}}$$
- **First-Order Constant-Volume Form ($n = 1$):**
  $$-\ln\!\left(\frac{C_A}{C_{A0}}\right) = -\ln(1 - X_A) = kt$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Activation Energy from Two Temperatures
A liquid-phase reaction shows $k_1 = 0.020\text{ s}^{-1}$ at $300\text{ K}$ and $k_2 = 0.160\text{ s}^{-1}$ at $340\text{ K}$. Calculate the activation energy $E_a$ (in $\text{kJ/mol}$) and pre-exponential factor $k_0$.

**Solution:**
- Apply the two-point Arrhenius relation with $R = 8.314\text{ J/(mol}\cdot\text{K)}$:
  $$\ln\!\left(\frac{0.160}{0.020}\right) = \ln 8 = 2.0794 = \frac{E_a}{8.314}\left(\frac{1}{300} - \frac{1}{340}\right)$$
- Since $\frac{1}{300} - \frac{1}{340} = \frac{40}{102{,}000} = 3.9216 \times 10^{-4}\text{ K}^{-1}$:
  $$E_a = \frac{8.314 \times 2.0794}{3.9216 \times 10^{-4}} = 44{,}086\text{ J/mol} \approx 44.1\text{ kJ/mol}$$
- Pre-exponential factor:
  $$k_0 = k_1 e^{E_a/(RT_1)} = 0.020 \exp\!\left(\frac{44{,}086}{8.314 \times 300}\right) \approx 9.49 \times 10^5\text{ s}^{-1}$$

### Worked Example 2 — Second-Order Rate Constant and Half-Life
In a constant-volume batch reactor, species $A$ reacts via second-order kinetics ($-r_A = kC_A^2$). Starting at $C_{A0} = 2.0\text{ mol/L}$, concentration falls to $0.50\text{ mol/L}$ after $30\text{ min}$. Find $k$ and the first half-life $t_{1/2}$.

**Solution:**
- Use the integrated second-order equation:
  $$\frac{1}{C_A} - \frac{1}{C_{A0}} = kt \implies \frac{1}{0.50} - \frac{1}{2.0} = 1.50\text{ L/mol} = 30k$$
  $$k = \frac{1.50}{30} = 0.050\text{ L/(mol}\cdot\text{min)}$$
- First half-life:
  $$t_{1/2} = \frac{1}{kC_{A0}} = \frac{1}{0.050 \times 2.0} = 10.0\text{ min}$$
*(Check: $2.0 \to 1.0$ takes $10\text{ min}$; $1.0 \to 0.50$ takes $20\text{ min}$ because $t_{1/2} \propto 1/C_{A0}$; total $= 30\text{ min}$.)*

### Practice Questions
1. Explain why a reaction with a non-integer order such as $1.5$ cannot represent a single elementary collision step.
2. Calculate the temperature at which the rate constant in Worked Example 1 doubles relative to its value at $300\text{ K}$.
3. A constant-volume zero-order reaction has $C_{A0} = 1.2\text{ mol/L}$ and $k = 0.040\text{ mol/(L}\cdot\text{min)}$. Compute the time required for $75\%$ conversion.
4. Outline one advantage and one numerical weakness of the differential method compared with the integral method.

---

## 4. Quick Revision Summary

- **Order vs. molecularity:** Order is experimental (can be $0$, fractional, negative); molecularity is mechanistic (only positive integers $1, 2, 3$).
- **Half-life diagnostic:** Constant $t_{1/2}$ signals 1st order; $t_{1/2} \propto C_{A0}$ signals 0th order; $t_{1/2} \propto 1/C_{A0}$ signals 2nd order.
- **Exam pitfalls:**
  - Plugging Celsius instead of Kelvin into the Arrhenius equation.
  - Using $-dC_A/dt$ as the reaction rate when fluid volume is expanding or contracting.
  - Assuming $E_a$ is reported in $\text{J/mol}$ while using $R$ in $\text{kJ/(mol}\cdot\text{K)}$ (unit factor of $1000$).

---

## 5. References & Further Reading

- [MIT OpenCourseWare — Chemical Reaction Engineering](https://ocw.mit.edu)
- [Engineering LibreTexts — Chemical Kinetics & Rate Laws](https://eng.libretexts.org)
- [Chemistry LibreTexts — Arrhenius Equation & Half-Lives](https://chem.libretexts.org)
- [NPTEL — Chemical Reaction Engineering I](https://nptel.ac.in)
