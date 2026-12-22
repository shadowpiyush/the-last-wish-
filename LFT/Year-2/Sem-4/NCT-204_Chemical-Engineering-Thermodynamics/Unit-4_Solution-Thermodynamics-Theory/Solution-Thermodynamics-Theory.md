# Solution Thermodynamics Theory

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `NCT-204` — Chemical Engineering Thermodynamics
> - **Unit:** Unit 4 — Solution Thermodynamics Theory
> - **Topic:** Fundamental property relation for open phases, chemical potential, partial molar properties, Gibbs-Duhem equation, fugacity & fugacity coefficient, excess Gibbs energy & activity coefficient models
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Real liquid and gas mixtures behave differently from pure components because unlike molecules interact. **Partial molar properties** ($\bar{M}_i$) measure the effective contribution of adding one differential mole of species $i$ to a vast pool of fixed composition. The **summability relation** rebuilds the total mixture property from $\bar{M}_i$, while the **Gibbs-Duhem equation** forces the variations of all $\bar{M}_i$ at constant $T$ and $P$ to balance—providing a rigorous thermodynamic consistency test for experimental VLE data.

The **chemical potential** ($\mu_i = \bar{G}_i$) governs phase equilibrium: at equal $T$ and $P$, each species has identical $\mu_i$ across coexisting phases. Because $\mu_i \to -\infty$ as $x_i \to 0$, engineers replace it with **fugacity** ($\hat{f}_i$, finite and pressure-like) paired with **fugacity coefficients** ($\hat{\phi}_i$) for vapours and **activity coefficients** ($\gamma_i$) for non-ideal liquids.

```mermaid
flowchart TD
    A["Phase Equilibrium: mu_i^L = mu_i^V"] --> B["Equal Fugacity: f_hat_i^L = f_hat_i^V"]
    B --> C["Vapour Phase: y_i * phi_hat_i * P"]
    B --> D["Liquid Phase (gamma-phi): x_i * gamma_i * f_i^0"]
    D --> E["Excess Gibbs Energy G^E/RT"]
    E --> E1["Margules / van Laar / Wilson / NRTL"]
```

| Property Framework | Ideal Solution Reference | Deviation Factor | Limiting Law ($x_i \to 1$) |
| :--- | :--- | :--- | :--- |
| **Vapour Mixture** | $y_i P$ (ideal gas) | $\hat{\phi}_i = \dfrac{\hat{f}_i^V}{y_i P}$ | $\hat{\phi}_i \to 1$ as $P \to 0$ |
| **Liquid (Lewis-Randall)** | $x_i f_i^{\text{pure}}$ | $\gamma_i = \dfrac{\hat{f}_i^L}{x_i f_i^{\text{pure}}}$ | $\gamma_i \to 1$ as $x_i \to 1$ |
| **Excess Property** | $M^{\text{id}} = \sum x_i M_i$ | $M^E = M - M^{\text{id}}$ | $M^E = 0$ at pure endpoints |

---

## 2. Standard Formulas & Governing Equations

- **Partial Molar Property, Summability & Gibbs-Duhem ($T, P$ constant):**
  $$\bar{M}_i = \left(\frac{\partial (nM)}{\partial n_i}\right)_{T,P,n_{j\ne i}}, \qquad M = \sum_i x_i \bar{M}_i, \qquad \sum_i x_i\,d\bar{M}_i = 0$$
- **Chemical Potential & Fugacity Definitions:**
  $$d\mu_i = RT\,d\ln \hat{f}_i \quad (\text{const }T), \qquad \lim_{P \to 0} \frac{\hat{f}_i}{y_i P} = 1$$
- **Excess Gibbs Energy & Activity Coefficients:**
  $$\ln \gamma_i = \left[\frac{\partial (n G^E / RT)}{\partial n_i}\right]_{T,P,n_{j\ne i}}, \qquad \frac{G^E}{RT} = \sum_i x_i \ln \gamma_i, \qquad \sum_i x_i\,d\ln\gamma_i = 0$$
- **One-Parameter & Two-Parameter Margules Models:**
  $$\frac{G^E}{RT} = A x_1 x_2 \implies \ln\gamma_1 = A x_2^2,\ \ln\gamma_2 = A x_1^2$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Partial Molar Volumes & Volume Change of Mixing
At $25^\circ\text{C}$, an ethanol(1)–water(2) mixture at $x_1 = 0.40$ has partial molar volumes $\bar{V}_1 = 55.2$ and $\bar{V}_2 = 17.8\text{ cm}^3/\text{mol}$. Pure molar volumes are $V_1 = 58.68$ and $V_2 = 18.07\text{ cm}^3/\text{mol}$. Calculate the mixture molar volume and $\Delta V_{\text{mix}}$.

**Solution:**
- Mixture molar volume (summability):
  $$V = x_1\bar{V}_1 + x_2\bar{V}_2 = 0.40(55.2) + 0.60(17.8) = 22.08 + 10.68 = 32.76\text{ cm}^3/\text{mol}$$
- Ideal-solution molar volume:
  $$V^{\text{id}} = 0.40(58.68) + 0.60(18.07) = 23.472 + 10.842 = 34.314\text{ cm}^3/\text{mol}$$
- Volume change of mixing:
  $$\Delta V_{\text{mix}} = V - V^{\text{id}} = 32.76 - 34.314 = -1.55\text{ cm}^3/\text{mol}$$
*(The negative sign confirms contraction upon hydrogen-bond packing between ethanol and water.)*

### Worked Example 2 — Margules Activity Coefficients & Gibbs-Duhem Check
A binary liquid follows the symmetric Margules equation $\ln\gamma_1 = A x_2^2$, $\ln\gamma_2 = A x_1^2$ with $A = 0.80$. Evaluate $\gamma_1, \gamma_2$ at $x_1 = 0.25$ and verify Gibbs-Duhem consistency.

**Solution:** At $x_1 = 0.25$, $x_2 = 0.75$:
- $\ln\gamma_1 = 0.80(0.75)^2 = 0.450 \implies \gamma_1 = e^{0.450} = 1.568$.
- $\ln\gamma_2 = 0.80(0.25)^2 = 0.050 \implies \gamma_2 = e^{0.050} = 1.051$.
- **Gibbs-Duhem verification** (noting $dx_2/dx_1 = -1$):
  $$x_1 \frac{d\ln\gamma_1}{dx_1} + x_2 \frac{d\ln\gamma_2}{dx_1} = x_1(-2A x_2) + x_2(2A x_1) = 0$$
The equation holds identically at every composition, proving internal thermodynamic consistency.

### Practice Questions
1. Explain the sign of $G^E$ and whether $\gamma_i > 1$ or $\gamma_i < 1$ corresponds to **positive deviations** from Raoult's law.
2. State the **area consistency test** derived from the Gibbs-Duhem equation for plotting $\ln(\gamma_1/\gamma_2)$ against $x_1$.
3. For the **ideal-solution** model, evaluate $\Delta G_{\text{mix}}$, $\Delta S_{\text{mix}}$, $\Delta H_{\text{mix}}$, and $\Delta V_{\text{mix}}$.
4. Describe why the **Wilson** and **NRTL** models outperform symmetric Margules for strongly polar, hydrogen-bonding mixtures.

---

## 4. Quick Revision Summary

- **Infinite dilution limit:** In the Margules model, $\ln\gamma_1^\infty = A$ and $\ln\gamma_2^\infty = A$; as $x_i \to 0$, activity coefficient reaches its strongest departure from unity.
- **Equal chemical potential = equal fugacity:** For any number of phases $\alpha, \beta$ in equilibrium at common $T$ and $P$, $\hat{f}_i^\alpha = \hat{f}_i^\beta$ for every species $i$.
- **Exam pitfalls:**
  - Applying Gibbs-Duhem $\sum x_i d\bar{M}_i = 0$ to *non-isothermal* or *non-isobaric* data without adding the $S\,dT$ and $V\,dP$ terms.
  - Confusing $\Delta G_{\text{mix}}$ (negative even for ideal solutions due to $-T\Delta S_{\text{mix}}$) with $G^E$ (zero for ideal solutions).
  - Forgetting that $\gamma_i$ depends on standard-state choice (Lewis-Randall vs. Henry's law).

---

## 5. References & Further Reading

- [MIT OpenCourseWare — Solution Thermodynamics](https://ocw.mit.edu)
- [Engineering LibreTexts — Fugacity & Activity Coefficients](https://eng.libretexts.org)
- [NPTEL — Thermodynamics of Multicomponent Solutions](https://nptel.ac.in)
- [National Digital Library of India (NDLI) — Solution Thermodynamics](https://ndl.iitkgp.ac.in)
