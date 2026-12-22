# Material Balances with Reaction

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NCT-205` — Chemical Process Calculations
> - **Unit:** Unit 4 — Material Balances With Reaction
> - **Topic:** Molecular vs. atomic species balances, single-pass & overall conversion, selectivity, yield, combustion & Orsat dry-basis analysis
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

When reactions take place, individual molecules are created and destroyed, so `In = Out` no longer holds for molecular species—only for **total mass** and **individual chemical elements (atoms)**. Three equivalent balance frameworks exist: **molecular species** (requires an extent $\xi_j$ per independent reaction), **atomic species** (no $\xi_j$ needed—cleanest for multiple reactions or combustion), and **extent of reaction** (ideal when stoichiometry is simple).

In industrial loops with recycle, distinguish **single-pass conversion** (across the reactor alone) from **overall conversion** (across the whole plant boundary). When side reactions compete, **yield** tracks how much desired product forms relative to feed, while **selectivity** measures how efficiently reacted feed forms desired product instead of unwanted byproducts.

```mermaid
flowchart TD
    A["Reactive Balance Method"] --> B["Molecular Species + Extent (xi)"]
    A --> C["Atomic Species (Elemental)"]
    A --> D["Combustion Analysis"]
    D --> D1["Theoretical O2 (Complete Rxn)"]
    D --> D2["Percent Excess Air"]
    D --> D3["Orsat (Dry Basis) vs Wet Basis"]
```

| Metric | Definition (Key Reactant $A$, Desired $D$, Unwanted $U$) | Typical Use |
| :--- | :--- | :--- |
| **Overall Conversion** | $(n_{A,\text{fresh}} - n_{A,\text{plant out}})/n_{A,\text{fresh}}$ | Plant-level efficiency |
| **Single-Pass Conversion** | $(n_{A,\text{reactor in}} - n_{A,\text{reactor out}})/n_{A,\text{reactor in}}$ | Reactor sizing |
| **Yield (of $D$)** | $\text{moles } D\text{ formed} / \text{stoich. max } D\text{ from } A\text{ fed}$ | Revenue product recovery |
| **Selectivity ($D/U$)** | $\text{moles } D\text{ formed} / \text{moles } U\text{ formed}$ | Catalyst performance |

---

## 2. Standard Formulas & Governing Equations

- **General Steady-State Balance (with reaction):**
  $$\text{Input} + \text{Generation} = \text{Output} + \text{Consumption}$$
- **Molecular Balance with Multiple Reactions ($R$ independent reactions):**
  $$n_{i,\text{out}} = n_{i,\text{in}} + \sum_{j=1}^{R} \nu_{ij}\xi_j$$
- **Atomic Species Balance (always zero generation/consumption):**
  $$\sum_{\text{in}} a_{e,i} n_i = \sum_{\text{out}} a_{e,i} n_i \quad (e = \text{C, H, O, N, ...})$$
- **Standard Air & Excess Air (dry air $\approx 21\text{ mol\%}\ \text{O}_2,\ 79\text{ mol\%}\ \text{N}_2$):**
  $$n_{\text{N}_2} = \frac{79}{21}\, n_{\text{O}_2,\text{fed}} = 3.762\, n_{\text{O}_2,\text{fed}}, \qquad \%\text{ excess air} = \frac{n_{\text{O}_2,\text{fed}} - n_{\text{O}_2,\text{theo}}}{n_{\text{O}_2,\text{theo}}} \times 100\%$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Conversion, Yield, and Selectivity in Parallel Reactions
In a catalytic reactor, $\text{A} \to \text{B}$ (desired) competes with $\text{A} \to \text{C}$ (undesired). Pure $\text{A}$ ($100\text{ mol}$) enters, and the exit stream holds $20\text{ mol A}$, $64\text{ mol B}$, and $16\text{ mol C}$. Compute conversion, yield of $\text{B}$, and both forms of selectivity.

**Solution:**
- Conversion of $\text{A}$:
  $$X_A = \frac{100 - 20}{100} = 0.80 = 80\%$$
- Overall yield of $\text{B}$ (1:1 stoichiometry):
  $$Y_B = \frac{64}{100} = 0.64 = 64\%$$
- Selectivity of $\text{B}$ over $\text{C}$:
  $$S_{B/C} = \frac{64}{16} = 4.0\text{ mol B/mol C}$$
- Fractional selectivity (based on $\text{A}$ reacted $= 80\text{ mol}$): $64/80 = 0.80$.

### Worked Example 2 — Combustion of Methane with Excess Air (Dry Flue Gas)
Methane ($\text{CH}_4$) undergoes complete combustion with $25\%$ excess dry air. Calculate the Orsat (dry-basis) mole percentages of the flue gas.

**Solution:** Basis: $1.0\text{ mol CH}_4$ fed.
$$\text{CH}_4 + 2\text{O}_2 \to \text{CO}_2 + 2\text{H}_2\text{O}$$
- Theoretical $\text{O}_2 = 2.0\text{ mol}$.
- Actual $\text{O}_2$ fed $= 2.0 \times 1.25 = 2.50\text{ mol}$.
- $\text{N}_2$ fed (inert) $= 2.50 \times (79/21) = 9.405\text{ mol}$.
- Exit moles: $\text{CO}_2 = 1.000$, $\text{H}_2\text{O} = 2.000$, excess $\text{O}_2 = 0.500$, $\text{N}_2 = 9.405$.
- **Dry flue gas** excludes $\text{H}_2\text{O}$: $n_{\text{dry}} = 1.000 + 0.500 + 9.405 = 10.905\text{ mol}$.
  - $\text{CO}_2 = 1.000/10.905 = 9.17\%$
  - $\text{O}_2 = 0.500/10.905 = 4.59\%$
  - $\text{N}_2 = 9.405/10.905 = 86.24\%$
*(Sum $= 100.00\%$.)*

### Practice Questions
1. Propane ($\text{C}_3\text{H}_8$) burns with $20\%$ excess air; $90\%$ of carbon forms $\text{CO}_2$ and $10\%$ forms $\text{CO}$. Compute the complete wet and dry flue-gas compositions on a $1\text{ mol}$ fuel basis.
2. In ammonia synthesis with recycle, fresh feed ($100\text{ mol/h}$ stoichiometric $\text{N}_2 + 3\text{H}_2$) achieves $25\%$ single-pass conversion but $95\%$ overall conversion. Find the recycle ratio if no purge exists.
3. Explain why **theoretical oxygen** is always computed assuming complete combustion to $\text{CO}_2$ and $\text{H}_2\text{O}$—even when actual combustion produces $\text{CO}$.
4. How many degrees of freedom are added when choosing the molecular balance method vs. the atomic balance method for a reactor with 2 independent reactions?

---

## 4. Quick Revision Summary

- **Dry vs. wet basis:** Orsat gas analyzers condense out water vapour; always drop $\text{H}_2\text{O}$ when converting reactor effluent to dry-basis composition.
- **Oxygen in the fuel:** If a fuel (e.g., ethanol or coal) contains bound oxygen, subtract it from the oxygen required from air when computing theoretical air.
- **Exam pitfalls:**
  - Applying `In = Out` to total *moles* when reactions change mole count (total *mass* is always conserved, moles often are not).
  - Using unburned fuel/CO formation to reduce the theoretical $\text{O}_2$ denominator in `% excess air`.
  - Confusing overall yield with selectivity (remember: $Y = X \times S_{\text{fractional}}$ for 1:1 stoichiometry).

---

## 5. References & Further Reading

- [MIT OpenCourseWare — Reactive Material Balances](https://ocw.mit.edu)
- [Engineering LibreTexts — Stoichiometry & Combustion Balances](https://eng.libretexts.org)
- [NPTEL — Material Balances with Chemical Reaction](https://nptel.ac.in)
- [National Digital Library of India (NDLI) — Industrial Stoichiometry](https://ndl.iitkgp.ac.in)
