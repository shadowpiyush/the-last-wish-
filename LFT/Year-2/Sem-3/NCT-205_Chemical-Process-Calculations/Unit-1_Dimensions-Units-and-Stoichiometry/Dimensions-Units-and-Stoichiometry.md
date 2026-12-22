# Dimensions, Units and Stoichiometry

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NCT-205` — Chemical Process Calculations
> - **Unit:** Unit 1 — Dimensions Units and Stoichiometry
> - **Topic:** Dimensional homogeneity, SI/FPS/CGS conversions, mole/mass fractions, limiting & excess reactants, extent of reaction
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Every valid engineering equation obeys **dimensional homogeneity**: every additive term across both sides must share identical base dimensions (`[M]`, `[L]`, `[T]`, `[\Theta]`, `[N]`). Checking dimensions before plugging numbers catches unit-conversion blunders and missing proportionality constants such as $g_c$ in imperial engineering equations.

Chemical process calculations connect mass, moles, and flow rates across process units. Choosing a clean **calculation basis** (for example, $100\text{ mol}$ feed or $1\text{ h}$ of operation) anchors every stream variable. When chemical reactions occur, **stoichiometric ratios** determine which reactant runs out first (**limiting reactant**) and how much extra of the remaining reactants is supplied (**excess reactant**).

```mermaid
flowchart LR
    A["Raw Problem Statement"] --> B["Select Basis (e.g., 100 mol feed)"]
    B --> C["Unify Units (SI / Molar)"]
    C --> D["Identify Limiting Reactant"]
    D --> E["Compute % Excess & Conversion"]
    E --> F["Verify Elemental & Mass Balance"]
```

| Unit System | Length | Mass | Time | Force | Key Constant ($g_c$) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **SI** | $\text{m}$ | $\text{kg}$ | $\text{s}$ | $\text{N} = \text{kg}\cdot\text{m/s}^2$ | $1$ (dimensionless) |
| **CGS** | $\text{cm}$ | $\text{g}$ | $\text{s}$ | $\text{dyn} = \text{g}\cdot\text{cm/s}^2$ | $1$ (dimensionless) |
| **FPS (AE)** | $\text{ft}$ | $\text{lb}_m$ | $\text{s}$ | $\text{lb}_f$ | $32.174\text{ lb}_m\cdot\text{ft}/(\text{lb}_f\cdot\text{s}^2)$ |

---

## 2. Standard Formulas & Governing Equations

- **Composition & Average Molecular Weight:**
  $$x_i = \frac{n_i}{\sum_j n_j}, \qquad w_i = \frac{m_i}{\sum_j m_j}, \qquad \bar{M} = \sum_i x_i M_i = \left(\sum_i \frac{w_i}{M_i}\right)^{-1}$$
- **Stoichiometry & Extent of Reaction ($\xi$):**
  $$n_i = n_{i,0} + \nu_i \xi \quad (\nu_i < 0\text{ reactants},\ \nu_i > 0\text{ products})$$
- **Percent Excess & Fractional Conversion:**
  $$\%\text{ excess} = \frac{n_{\text{fed}} - n_{\text{stoich}}}{n_{\text{stoich}}} \times 100\%, \qquad X_A = \frac{n_{A,0} - n_A}{n_{A,0}}$$
- **Ideal Gas Relation & Standard Molar Volume:**
  $$PV = nRT \quad \left(R = 8.314\text{ J/(mol}\cdot\text{K)} = 0.08206\text{ L}\cdot\text{atm/(mol}\cdot\text{K)}\right)$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Mixed-Unit Dimensionless Reynolds Number
Water ($\rho = 998\text{ kg/m}^3$, $\mu = 1.0\text{ cP}$) flows at $v = 4.0\text{ ft/s}$ inside a $D = 2.0\text{ in}$ pipe. Calculate the dimensionless Reynolds number $Re = \rho v D / \mu$.

**Solution:** Convert all quantities to consistent SI units:
- $v = 4.0\text{ ft/s} \times 0.3048\text{ m/ft} = 1.2192\text{ m/s}$
- $D = 2.0\text{ in} \times 0.0254\text{ m/in} = 0.0508\text{ m}$
- $\mu = 1.0\text{ cP} \times 10^{-3}\text{ Pa}\cdot\text{s/cP} = 1.0 \times 10^{-3}\text{ kg/(m}\cdot\text{s)}$
$$Re = \frac{998 \times 1.2192 \times 0.0508}{1.0 \times 10^{-3}} = 61{,}811 \approx 6.18 \times 10^4$$
Because $Re > 4000$, the flow is strongly turbulent.

### Worked Example 2 — Limiting Reactant, Excess Percent & Product Distribution
In a contact-process converter, $2\text{SO}_2 + \text{O}_2 \to 2\text{SO}_3$ is fed $100\text{ mol SO}_2$ and $80\text{ mol O}_2$. If $\text{SO}_2$ conversion is $85\%$, determine the limiting reactant, percent excess $\text{O}_2$, and exit molar composition.

**Solution:**
- Stoichiometric $\text{O}_2$ required for $100\text{ mol SO}_2$: $100 \times (1/2) = 50\text{ mol}$. Since $80 > 50$, **$\text{SO}_2$ is limiting** and **$\text{O}_2$ is in excess**.
- Percent excess $\text{O}_2$: $\dfrac{80 - 50}{50} \times 100\% = 60\%$.
- Extent of reaction: $\xi = \dfrac{0.85 \times 100}{2} = 42.5\text{ mol}$.
- Exit moles:
  - $n_{\text{SO}_2} = 100 - 2(42.5) = 15.0\text{ mol}$
  - $n_{\text{O}_2} = 80 - 42.5 = 37.5\text{ mol}$
  - $n_{\text{SO}_3} = 2(42.5) = 85.0\text{ mol}$
  - Total exit moles $= 137.5\text{ mol}$ ($10.9\%\ \text{SO}_2,\ 27.3\%\ \text{O}_2,\ 61.8\%\ \text{SO}_3$).

### Practice Questions
1. Verify whether the empirical pressure-drop term $\Delta P = 2 f L \rho v^2 / D$ is dimensionally consistent in SI units and in FPS units (showing where $g_c$ enters).
2. A natural gas stream contains $85\text{ mol\%}\ \text{CH}_4$, $10\text{ mol\%}\ \text{C}_2\text{H}_6$, and $5\text{ mol\%}\ \text{N}_2$. Compute its average molecular weight and mass fractions.
3. For $\text{N}_2 + 3\text{H}_2 \to 2\text{NH}_3$, $40\text{ kmol N}_2$ and $100\text{ kmol H}_2$ are fed to a reactor achieving $30\%$ conversion of the limiting reactant. Find the exit moles of every species.
4. Distinguish between *mole-fraction* average molecular weight and *mass-fraction* harmonic mean molecular weight using a $50\text{ wt\%}$ ethanol–water mixture.

---

## 4. Quick Revision Summary

- **Basis strategy:** Always declare your basis explicitly at the top; scaling all flows linearly afterward keeps math clean.
- **Excess reactant rule:** Percent excess is **always** referenced to the *stoichiometric* amount needed for complete reaction of the limiting reactant—never to the amount that actually reacts.
- **Exam pitfalls:**
  - Confusing $\text{lb}_m$ (mass) with $\text{lb}_f$ (force) or dropping $g_c = 32.174$.
  - Using weight-percent values directly as mole-percent in stoichiometric equations.
  - Evaluating partial conversion using the excess reactant instead of the limiting reactant.

---

## 5. References & Further Reading

- [MIT OpenCourseWare — Chemical Process Calculations](https://ocw.mit.edu)
- [Engineering LibreTexts — Units, Dimensions & Stoichiometry](https://eng.libretexts.org)
- [NPTEL — Chemical Process Calculations](https://nptel.ac.in)
- [National Digital Library of India (NDLI) — Stoichiometry](https://ndl.iitkgp.ac.in)
