# Enzymology and Catalytic Kinetics

> **Course Metadata**
> - **Program:** B.Tech — Biochemical Engineering (`BC`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NBE-201` — Fundamental of Life Processes
> - **Unit:** Unit 3 — Enzymology and Catalytic Kinetics
> - **Topic:** Michaelis–Menten kinetics, Lineweaver–Burk plots, reversible inhibition, allosteric regulation
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Enzymes accelerate reaction rates by $10^6$–$10^{12}$-fold by lowering activation energy ($\Delta G^\ddagger$) through transition-state stabilization, proximity/orientation effects, acid–base catalysis, and covalent intermediates—without shifting equilibrium ($\Delta G$ or $K_{eq}$). Under steady-state approximation ($d[ES]/dt \approx 0$), initial velocity $v_0$ increases hyperbolically with substrate concentration $[S]$ until active sites saturate at $V_{\max}$.

Reversible inhibitors alter kinetic parameters in diagnostic patterns visible on double-reciprocal Lineweaver–Burk plots ($1/v_0$ vs $1/[S]$):

| Inhibitor Type | Binding Site | $V_{\max}^{\text{app}}$ | $K_m^{\text{app}}$ | Lineweaver–Burk Pattern |
| :--- | :--- | :--- | :--- | :--- |
| Competitive | Free enzyme ($E$), active site | Unchanged | Increases ($\alpha K_m$) | Intersect at $y$-axis |
| Uncompetitive | $ES$ complex only | Decreases ($V_{\max}/\alpha'$) | Decreases ($K_m/\alpha'$) | Parallel lines |
| Pure Non-competitive | Both $E$ and $ES$ equally | Decreases ($V_{\max}/\alpha$) | Unchanged | Intersect at $x$-axis |
| Mixed | Both $E$ and $ES$ ($\alpha \neq \alpha'$) | Decreases | Increases or decreases | Intersect left of $y$-axis |

```mermaid
flowchart LR
    E["Free Enzyme (E) + S"] -->|"k1 / k-1"| ES["ES Complex"]
    ES -->|"k2 (kcat)"| P["E + Product (P)"]
    E -.->|"+ I (Ki)"| EI["EI (Competitive)"]
    ES -.->|"+ I (Ki')"| ESI["ESI (Uncompetitive)"]
```

**Allosteric enzymes** depart from Michaelis–Menten hyperbolas, exhibiting sigmoidal $v_0$ vs $[S]$ curves caused by cooperative binding across multiple subunits. Homotropic effectors (usually substrate) promote T-to-R conformational transitions (Hill coefficient $n_H > 1$ for positive cooperativity), while heterotropic activators shift the curve left (lower $K_{0.5}$) and inhibitors shift it right (higher $K_{0.5}$).

## 2. Standard Formulas, Pathways & Relations

- **Michaelis–Menten equation:**
  $$v_0 = \frac{V_{\max}[S]}{K_m + [S]}, \qquad K_m = \frac{k_{-1} + k_2}{k_1}$$
- **Turnover number & catalytic efficiency:**
  $$k_{\text{cat}} = \frac{V_{\max}}{[E]_T}, \qquad \text{Efficiency} = \frac{k_{\text{cat}}}{K_m}$$
- **Lineweaver–Burk linear form:**
  $$\frac{1}{v_0} = \frac{K_m}{V_{\max}}\cdot\frac{1}{[S]} + \frac{1}{V_{\max}}$$
- **General inhibition modifier:**
  $$v_0 = \frac{V_{\max}[S]}{\alpha K_m + \alpha'[S]}, \qquad \alpha = 1+\frac{[I]}{K_i},\quad \alpha' = 1+\frac{[I]}{K_i'}$$
- **Hill equation (cooperativity):**
  $$\log\frac{Y}{1-Y} = n_H \log[S] - \log K_{0.5}$$

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Velocity, $k_{\text{cat}}$ & Catalytic Efficiency
An enzyme ($[E]_T = 0.20\text{ }\mu\text{M}$) follows Michaelis–Menten kinetics with $V_{\max} = 120\text{ }\mu\text{M/min}$ and $K_m = 4.0\text{ mM}$. Find $v_0$ at $[S] = 12.0\text{ mM}$, $k_{\text{cat}}$, and $k_{\text{cat}}/K_m$.

**Solution:**
$$v_0 = \frac{120 \times 12.0}{4.0 + 12.0} = \frac{1440}{16.0} = 90.0\text{ }\mu\text{M/min}$$
$$k_{\text{cat}} = \frac{120\text{ }\mu\text{M/min}}{0.20\text{ }\mu\text{M}} = 600\text{ min}^{-1} = 10.0\text{ s}^{-1}$$
$$\frac{k_{\text{cat}}}{K_m} = \frac{10.0\text{ s}^{-1}}{4.0\times 10^{-3}\text{ M}} = 2.5\times 10^3\text{ M}^{-1}\text{s}^{-1}$$

### Worked Example 2 — Competitive Inhibition Impact
To the same enzyme at $[S] = 12.0\text{ mM}$, a competitive inhibitor ($K_i = 2.0\text{ mM}$) is added at $[I] = 6.0\text{ mM}$. Find $K_m^{\text{app}}$ and the inhibited velocity.

**Solution:**
$$\alpha = 1 + \frac{6.0}{2.0} = 4.0, \qquad K_m^{\text{app}} = 4.0 \times 4.0 = 16.0\text{ mM}$$
Since $V_{\max}$ is unchanged:
$$v_0 = \frac{120 \times 12.0}{16.0 + 12.0} = \frac{1440}{28.0} = 51.4\text{ }\mu\text{M/min}$$
Competitive inhibition drops velocity by 42.9%, though raising $[S]$ sufficiently restores $V_{\max}$.

### Practice Questions
1. Why is the diffusion-controlled limit for $k_{\text{cat}}/K_m$ approximately $10^8$–$10^9\text{ M}^{-1}\text{s}^{-1}$?
2. Sketch Lineweaver–Burk plots comparing uninhibited kinetics against competitive, uncompetitive, and pure non-competitive inhibition.
3. Explain why high substrate concentration overcomes competitive inhibition but cannot rescue non-competitive inhibition.
4. State two experimental factors that cause bell-shaped enzyme activity vs pH curves.

## 4. Quick Revision Summary

- $K_m$ equals $[S]$ at $v_0 = V_{\max}/2$; lower $K_m$ implies tighter apparent binding (when $k_{-1} \gg k_2$).
- Catalytic efficiency ($k_{\text{cat}}/K_m$) is the best metric for comparing competing substrates.
- **Exam Pitfall:** Inverting units when calculating $k_{\text{cat}}$ (forgetting to convert `min` to `s`, or `mM` to `M` in $k_{\text{cat}}/K_m$).
- **Exam Pitfall:** Confusing irreversible suicide/covalent inhibitors with non-competitive reversible inhibitors; Lineweaver–Burk plots apply strictly to reversible steady-state inhibition.

## 5. References & Further Reading

- [Chemistry LibreTexts — Enzyme Kinetics](https://chem.libretexts.org/Bookshelves/Biological_Chemistry)
- [Biology LibreTexts — Enzymes & Inhibition](https://bio.libretexts.org/Bookshelves/Biochemistry)
- [NPTEL — Biochemistry & Enzymology Courses](https://nptel.ac.in/)
- [NCBI Bookshelf — Biochemistry (Berg, Tymoczko, Stryer)](https://www.ncbi.nlm.nih.gov/books/NBK21154/)
