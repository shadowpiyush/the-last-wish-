# Surface Chemistry and Adsorption

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `NCY-102` — Engineering Chemistry
> - **Unit:** Unit 2 — Chemical Kinetics and Surface Chemistry
> - **Topic:** Surface Chemistry (Introduction, Physisorption vs Chemisorption, Freundlich, Langmuir & BET Adsorption Isotherms, Industrial Applications)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Atoms sitting on a solid surface experience unbalanced inward cohesive forces, leaving residual binding energy that captures gas or solute molecules at the interface. **Adsorption** accumulates molecules strictly on the *surface* (contrast with *absorption*, which penetrates throughout the entire bulk volume!).

```mermaid
flowchart LR
    A["Adsorption at Surface"] --> P["Physisorption<br/>(van der Waals, weak,<br/>reversible, multilayer)"]
    A --> C["Chemisorption<br/>(Chemical bonds, strong,<br/>specific, monolayer)"]
    P --> I1["BET Isotherm<br/>(Multilayer Surface Area)"]
    C --> I2["Langmuir Isotherm<br/>(Homogeneous Monolayer)"]
```

- **Key Comparison:**
  - *Physisorption:* Low enthalpy ($\approx 10\text{–}40\,\text{kJ/mol}$), non-specific, decreases monotonically with temperature, forms multilayers.
  - *Chemisorption:* High enthalpy ($\approx 80\text{–}400\,\text{kJ/mol}$), highly specific (e.g., $\text{H}_2$ on Ni/Pt catalyst), often requires activation energy, strictly limited to a **monolayer**.
- **Isotherm Models:**
  - **Freundlich:** Empirical power law effective at low-to-moderate pressures; fails to show high-pressure saturation.
  - **Langmuir:** Assumes identical independent sites, dynamic equilibrium, no lateral interaction, strictly monolayer coverage.
  - **BET (Brunauer–Emmett–Teller):** Extends Langmuir to **multilayer** physical adsorption—the universal industry standard for measuring **specific surface area** ($\text{m}^2/\text{g}$) of porous catalysts and nanoparticles using $\text{N}_2$ at $77\,\text{K}$!

---

## 2. Standard Formulas, Derivations & Theorems

- **Freundlich Isotherm** ($x/m$ = mass adsorbed per unit mass of adsorbent):
  $$\frac{x}{m} = k P^{1/n} \quad (n > 1) \quad\Longrightarrow\quad \log\!\left(\frac{x}{m}\right) = \log k + \frac{1}{n}\log P$$
- **Langmuir Monolayer Isotherm** ($\theta$ = fractional coverage, $K = k_{\text{ads}}/k_{\text{des}}$):
  $$\theta = \frac{V}{V_m} = \frac{K P}{1 + K P} \quad\Longrightarrow\quad \frac{P}{V} = \frac{1}{K V_m} + \frac{P}{V_m}$$
  - Low pressure ($KP \ll 1$): $\theta \approx KP$ (linear / first order).
  - High pressure ($KP \gg 1$): $\theta \to 1$ (saturated plateau / zero order).
- **BET Multilayer Equation** ($P_0$ = saturation vapor pressure, $c$ = energy constant):
  $$\frac{P}{V(P_0 - P)} = \frac{1}{V_m c} + \frac{c - 1}{V_m c}\left(\frac{P}{P_0}\right)$$
  Plotting $\frac{P}{V(P_0 - P)}$ vs $P/P_0$ gives slope $s$ and intercept $i$, immediately yielding monolayer volume $V_m = \frac{1}{s + i}$!

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Specific Surface Area from BET Monolayer Volume
**Problem:** A porous alumina catalyst sample of mass $0.50\,\text{g}$ exhibits a BET slope $s = 0.0185\,\text{cm}^{-3}$ and intercept $i = 0.0015\,\text{cm}^{-3}$ for $\text{N}_2$ adsorption at STP ($77\,\text{K}$). If one $\text{N}_2$ molecule occupies $\sigma = 0.162\,\text{nm}^2$, find its specific surface area ($\text{m}^2/\text{g}$).

**Solution:**
1. Monolayer volume (STP):
   $$V_m = \frac{1}{s + i} = \frac{1}{0.0185 + 0.0015} = 50.0\,\text{cm}^3$$
2. Moles of $\text{N}_2$ in monolayer: $n_m = \frac{50.0}{22414} \approx 2.231\times 10^{-3}\,\text{mol}$.
3. Total surface area:
   $$S_{\text{total}} = n_m N_A \sigma = (2.231\times 10^{-3})(6.022\times 10^{23})(0.162\times 10^{-18}\,\text{m}^2) \approx 217.6\,\text{m}^2$$
4. Specific surface area: $S_{\text{spec}} = \frac{217.6}{0.50} \approx \mathbf{435\,\text{m}^2/\text{g}}$.

### Practice Questions (Exam-Style)
1. Derive the Langmuir adsorption isotherm by equating rates of adsorption and desorption at dynamic equilibrium.
2. Explain why heterogeneous catalysis requires *intermediate* adsorption strength (Sabatier principle).
3. List four industrial applications of adsorption (activated-carbon water/air filtration, gas masks, chromatography, sugar decolorization, humidity control with silica gel).

---

## 4. Quick Revision Summary

- **Isotherm Hierarchy:** Freundlich (empirical) $\to$ Langmuir (theoretical monolayer) $\to$ BET (theoretical multilayer).
- **BET Shortcut:** $V_m = \frac{1}{\text{slope} + \text{intercept}}$ and $c = 1 + \frac{\text{slope}}{\text{intercept}}$.
- **Common Exam Pitfalls:**
  - Using `cm³` directly as liters without dividing by $22{,}414\,\text{cm}^3/\text{mol}$ at STP.
  - Forgetting that `1 nm² = 10⁻¹⁸ m²`.

---

## 5. References & Further Reading

1. **Chemistry LibreTexts** — *Surface Chemistry & Adsorption Isotherms (Langmuir, BET)*. Official URL: https://chem.libretexts.org/
2. **MIT OpenCourseWare** — *Heterogeneous Catalysis & Surface Kinetics*. Official URL: https://ocw.mit.edu/
3. **NPTEL / SWAYAM** — *Surface Chemistry and Catalysis*. Official URL: https://nptel.ac.in/
