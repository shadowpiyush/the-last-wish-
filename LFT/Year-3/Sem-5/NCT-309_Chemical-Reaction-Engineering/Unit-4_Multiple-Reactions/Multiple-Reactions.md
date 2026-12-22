# Multiple Reactions

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NCT-309` — Chemical Reaction Engineering
> - **Unit:** Unit 4 — Multiple Reactions
> - **Topic:** Parallel & series networks, selectivity/yield, optimal CSTR vs. PFR contact strategy
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Industrial reactors rarely produce a single pure species. **Parallel (competing)** networks consume the same reactant through multiple pathways ($A \to D$ desired, $A \to U$ undesired), while **series (consecutive)** networks further degrade the desired intermediate ($A \to R \to S$). Here, maximizing *conversion* alone is wasteful; the true economic target is maximizing **selectivity** (desired product formed per undesired product formed) or **yield** (desired product formed per reactant fed).

Choosing the right reactor comes down to controlling the **concentration profile** of $A$:
- In **parallel reactions** with $r_D/r_U = (k_1/k_2)C_A^{a_1 - a_2}$: if $a_1 > a_2$, keep $C_A$ as **high** as possible (**PFR or batch**; avoid CSTR and avoid dilution). If $a_1 < a_2$, keep $C_A$ **low** (**CSTR**, recycle, or dilute feed).
- In **series reactions** ($A \to R \to S$): prevent mixing fresh $A$ with partially converted $R$ to curb over-reaction into $S$. A **PFR or batch** reactor always outperforms a CSTR, and there exists an **optimal residence time** $\tau_{\text{opt}}$ where $C_R$ peaks.

```mermaid
flowchart TD
    A["Multiple Reaction Strategy"] --> B["Parallel: A -> D (k1), A -> U (k2)"]
    A --> C["Series: A -> R (k1) -> S (k2)"]
    B --> B1["a1 > a2: High C_A (PFR / Batch)"]
    B --> B2["a1 < a2: Low C_A (CSTR / Dilute)"]
    B --> B3["a1 = a2: Concentration invariant (Use T!)"]
    C --> C1["Avoid backmixing -> PFR / Batch"]
    C --> C2["Operate at tau_opt for peak C_R"]
```

| Reaction Criterion | Desired Outcome | Best Reactor Choice | Key Lever |
| :--- | :--- | :--- | :--- |
| Parallel, $a_1 > a_2$ | High $C_A$ | PFR / Batch (undiluted feed) | Concentration profile |
| Parallel, $a_1 < a_2$ | Low $C_A$ | CSTR / Recycle / Semi-batch | Keep $C_A$ depressed |
| Parallel, $E_1 > E_2$ | High $T$ | Isothermal at high $T$ | Temperature control |
| Series ($A \to R \to S$) | Minimal backmixing | PFR / Batch stopped at $\tau_{\text{opt}}$ | Narrow RTD |

---

## 2. Standard Formulas & Governing Equations

- **Instantaneous & Overall Selectivity (Parallel):**
  $$S_{D/U} = \frac{r_D}{r_U} = \frac{k_1}{k_2}C_A^{a_1 - a_2}, \qquad \bar{S}_{D/U} = \frac{C_D - C_{D0}}{C_U - C_{U0}}$$
- **First-Order Series in PFR / Batch ($A \xrightarrow{k_1} R \xrightarrow{k_2} S$, $C_{R0}=0$):**
  $$C_A = C_{A0}e^{-k_1\tau}, \qquad C_R = C_{A0}\frac{k_1}{k_2 - k_1}\left(e^{-k_1\tau} - e^{-k_2\tau}\right)$$
- **Optimal Residence Time & Peak Concentration (PFR / Batch):**
  $$\tau_{\text{opt}} = \frac{\ln(k_1/k_2)}{k_1 - k_2}, \qquad \frac{C_{R,\max}}{C_{A0}} = \left(\frac{k_1}{k_2}\right)^{\frac{k_2}{k_2 - k_1}}$$
- **First-Order Series in a Single CSTR:**
  $$\tau_{\text{opt,CSTR}} = \frac{1}{\sqrt{k_1 k_2}}, \qquad \frac{C_{R,\max,\text{CSTR}}}{C_{A0}} = \frac{1}{\left(\sqrt{k_2/k_1} + 1\right)^2}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Parallel Selectivity in PFR vs. CSTR
Liquid $A$ decomposes via two parallel pathways: $A \xrightarrow{k_1} D$ ($r_D = k_1 C_A^2$) and $A \xrightarrow{k_2} U$ ($r_U = k_2 C_A$), where $k_1 = 0.40\text{ L/(mol}\cdot\text{min)}$, $k_2 = 0.20\text{ min}^{-1}$, and $C_{A0} = 2.0\text{ mol/L}$. Compare instantaneous selectivity $S_{D/U}$ at $X_A = 0$ and $X_A = 0.75$, and choose the superior reactor.

**Solution:**
- Instantaneous selectivity:
  $$S_{D/U} = \frac{r_D}{r_U} = \frac{k_1}{k_2}C_A = \frac{0.40}{0.20}C_A = 2.0\,C_A$$
- At the inlet ($X_A = 0,\ C_A = 2.0\text{ mol/L}$): $S_{D/U} = 2.0(2.0) = 4.0$.
- At $X_A = 0.75$ ($C_A = 0.50\text{ mol/L}$): $S_{D/U} = 2.0(0.50) = 1.0$.
- **Choice:** Because $a_1 = 2 > a_2 = 1$, a **PFR** (which transitions gradually from $S_{D/U}=4.0$ down to $1.0$) delivers substantially higher overall yield of $D$ than a **CSTR** (which operates entirely at exit $S_{D/U} = 1.0$).

### Worked Example 2 — Peak Intermediate Yield in a Series PFR
For first-order series reactions $A \xrightarrow{k_1} R \xrightarrow{k_2} S$ in a PFR with $k_1 = 0.50\text{ min}^{-1}$, $k_2 = 0.25\text{ min}^{-1}$, and $C_{A0} = 1.0\text{ mol/L}$, determine $\tau_{\text{opt}}$ and maximum intermediate concentration $C_{R,\max}$.

**Solution:**
- Optimal residence time:
  $$\tau_{\text{opt}} = \frac{\ln(0.50/0.25)}{0.50 - 0.25} = \frac{\ln 2}{0.25} = \frac{0.6931}{0.25} = 2.77\text{ min}$$
- Maximum concentration of $R$:
  $$\frac{C_{R,\max}}{C_{A0}} = \left(\frac{0.50}{0.25}\right)^{\frac{0.25}{0.25 - 0.50}} = 2^{-1} = 0.50 \implies C_{R,\max} = 0.50\text{ mol/L}$$
*(Verify at $\tau = 2.77\text{ min}$: $C_A = 0.25\text{ mol/L}$, $C_R = 0.50\text{ mol/L}$, $C_S = 0.25\text{ mol/L}$; mass balance sums to $1.00\text{ mol/L}$.)*

### Practice Questions
1. Using the same $k_1 = 0.50\text{ min}^{-1}$ and $k_2 = 0.25\text{ min}^{-1}$ from Worked Example 2, compute $\tau_{\text{opt}}$ and $C_{R,\max}$ for a single **CSTR** and compare with the PFR result.
2. In parallel reactions with equal orders ($a_1 = a_2$), explain how activation energies $E_1$ and $E_2$ dictate whether to operate hot or cold.
3. For a two-reactant parallel system $A + B \to D$ ($r_D = k_1 C_A^2 C_B$) and $A + B \to U$ ($r_U = k_2 C_A C_B^2$), propose a semi-batch dosing strategy that keeps $S_{D/U}$ high.
4. Distinguish clearly between *instantaneous fractional yield* ($\phi$) and *overall fractional yield* ($\Phi$).

---

## 4. Quick Revision Summary

- **High-$C_A$ vs. Low-$C_A$ rule:** Favor high $C_A$ (PFR) when the desired path has the *higher* order in $A$; favor low $C_A$ (CSTR) when it has the *lower* order.
- **Series rule:** Never backmix $A \to R \to S$—always separate early and late conversion using a PFR or staged batch.
- **Exam pitfalls:**
  - Running a series reaction past $\tau_{\text{opt}}$, which destroys $R$ into $S$ while inflating reactor cost.
  - Applying the $k_1 \neq k_2$ formula directly when $k_1 = k_2$ (use the limiting form $\tau_{\text{opt}} = 1/k$, $C_{R,\max}/C_{A0} = 1/e \approx 0.368$).
  - Confusing selectivity ($D/U$) with fractional yield ($D/\text{fed }A$).

---

## 5. References & Further Reading

- [MIT OpenCourseWare — Reactor Design for Multiple Reactions](https://ocw.mit.edu)
- [Engineering LibreTexts — Parallel & Series Reactions](https://eng.libretexts.org)
- [NPTEL — Design for Multiple Reactions](https://nptel.ac.in)
- [National Digital Library of India (NDLI) — Selectivity & Yield](https://ndl.iitkgp.ac.in)
