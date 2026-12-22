# Structural Analysis-II (`NCE301`)

> **Course Metadata**
> - **Program:** B.Tech — Civil Engineering (`CE`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NCE301` — Structural Analysis II
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Moment Distribution, Kani's Method, Matrix Stiffness/Flexibility, and Plastic Analysis
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Visual Overview

Advanced structural analysis automates indeterminate frame solution and evaluates collapse safety beyond elastic limits. Hardy Cross's moment distribution iteratively relaxes locked joints using distribution and carry-over factors; Kani's method extends this self-correcting iteration neatly to multi-storey sway frames. Matrix flexibility ($[F]\{X\} = -\{\Delta_L\}$) and matrix stiffness ($[K]\{D\} = \{P\} - \{P_F\}$) formalize force and displacement methods for software implementation. Plastic analysis estimates ultimate collapse load $W_u$ by tracking sequential formation of plastic hinges until a kinematically admissible mechanism develops.

```mermaid
flowchart LR
    A["Indeterminate Structure"] --> B["Iterative Hand Methods"]
    A --> C["Matrix Methods (Computer)"]
    A --> D["Plastic Limit Analysis"]
    B --> E["Moment Distribution & Kani"]
    C --> F["Flexibility [F] vs Stiffness [K]"]
    D --> G["Static / Kinematic Collapse Theorems"]
```

## 2. Key Formulas, Design Criteria & Comparison Table

Key matrix, iterative, and plastic limit-state relations:

$$DF_i = \frac{k_i}{\sum k}, \qquad k_{\text{fixed}} = \frac{I}{L}, \qquad k_{\text{pinned}} = \frac{3}{4}\frac{I}{L}$$

$$[K] = [F]^{-1}, \qquad \{M\} = \{M_F\} + [K]\{D\}, \qquad Z_p = \sum A_i \bar{y}_i, \qquad SF = \frac{Z_p}{Z_e} = \frac{M_p}{M_y}$$

| Parameter | Flexibility Method | Stiffness Method | Plastic Analysis |
|---|---|---|---|
| Matrix Size | $D_s \times D_s$ | $D_k \times D_k$ | Mechanism equation |
| Unknowns | Redundant forces $\{X\}$ | Nodal displacements $\{D\}$ | Collapse load factor $\lambda_c$ |
| Hinge Count | N/A | N/A | $D_s + 1$ (typical) |
| Key Advantage | Compact if $D_s < D_k$ | Easy automation / FEA | True reserve strength |

Standard shape factors ($SF$): rectangle $= 1.50$; solid circle $= 1.70$; diamond $= 2.00$; rolled I-section (major axis) $\approx 1.12\text{–}1.15$. Kani's rotation factor is $RF_{ij} = -\frac{1}{2}\frac{k_{ij}}{\sum k_i}$.

## 3. Original Worked Examples & Numericals

### Numerical 1: Moment Distribution for a Two-Span Continuous Beam
**Problem:** A continuous beam $ABC$ has $AB = BC = 4\text{ m}$ with uniform $EI$. Support $A$ is fixed, $B$ is a roller, and $C$ is pinned. Span $AB$ carries a UDL of $12\text{ kN/m}$; span $BC$ is unloaded. Compute final end moments.

**Solution:**
1. Modified stiffnesses and distribution factors at joint $B$:
   $$k_{BA} = \frac{I}{4}, \quad k_{BC} = \frac{3}{4}\left(\frac{I}{4}\right) = 0.75\frac{I}{4}$$
   $$DF_{BA} = \frac{1}{1.75} = \frac{4}{7} \approx 0.571, \qquad DF_{BC} = \frac{0.75}{1.75} = \frac{3}{7} \approx 0.429$$
2. Fixed-end moments:
   $$M_{FAB} = -\frac{12 \times 4^2}{12} = -16\text{ kN}\cdot\text{m}, \quad M_{FBA} = +16\text{ kN}\cdot\text{m}, \quad M_{FBC} = M_{FCB} = 0$$
3. Balance joint $B$ (apply $-16\text{ kN}\cdot\text{m}$) and carry over half of $BA$ to fixed end $A$ (none to pinned $C$):
   - $BA$ balance: $-16 \times \frac{4}{7} = -9.14\text{ kN}\cdot\text{m}$ $\implies$ CO to $A$: $-4.57\text{ kN}\cdot\text{m}$
   - $BC$ balance: $-16 \times \frac{3}{7} = -6.86\text{ kN}\cdot\text{m}$
4. Final moments:
   $$M_{AB} = -20.57\text{ kN}\cdot\text{m}, \quad M_{BA} = +6.86\text{ kN}\cdot\text{m}, \quad M_{BC} = -6.86\text{ kN}\cdot\text{m}, \quad M_{CB} = 0$$

### Numerical 2: Plastic Collapse Load of a Fixed Beam
**Problem:** A fixed-ended steel beam of span $L = 6\text{ m}$ has a uniform plastic moment capacity $M_p = 90\text{ kN}\cdot\text{m}$. Determine the collapse point load $W_u$ applied at midspan using virtual work.

**Solution:**
1. Neglecting axial thrust under purely vertical load, the flexural indeterminacy is $D_s = 2$, so a complete collapse mechanism requires $n = D_s + 1 = 3$ plastic hinges (at $A$, $B$, and midspan $C$).
2. Let virtual rotation at ends be $\theta$; midspan deflection is $\delta = (L/2)\theta = 3\theta$, and hinge rotation at $C$ is $2\theta$.
3. Equate external and internal virtual work:
   $$W_u (3\theta) = M_p\theta + M_p(2\theta) + M_p\theta = 4 M_p\theta \implies W_u = \frac{4 \times 90}{3} = 120\text{ kN}$$

## 4. Quick Revision Summary — Exam Pitfalls & Practice Problems

- **Carry-over factor mistake:** The carry-over factor is $+0.5$ only when the far end is fixed (or kept locked). After releasing a pinned far end with $\frac{3}{4}k$, do NOT carry over back to it.
- **Kani's sign error:** Kani's rotation factor is always **negative** ($-0.5 \times DF$). Forgetting the minus sign diverges the iteration.
- **Upper vs. lower bound theorems:** Kinematic (mechanism) method gives an **upper bound** on collapse load; static (equilibrium) method gives a **lower bound**. Exact $W_u$ satisfies both simultaneously.
- **Global stiffness assembly:** Only transform element matrices from local to global coordinates when members are inclined relative to the global axes.

**Practice Problems:**
1. Compute the collapse UDL $w_u$ of a fixed-ended beam of span $L$ and capacity $M_p$. *(Ans: $16 M_p / L^2$)*
2. Find the plastic section modulus $Z_p$ of a $200\text{ mm} \times 300\text{ mm}$ rectangular beam. *(Ans: $4.5 \times 10^6\text{ mm}^3$)*
3. What is the rotational stiffness diagonal term of a beam element of length $L$ and rigidity $EI$? *(Ans: $4EI/L$)*
4. For a propped cantilever with central load $W$, find $W_u$ in terms of $M_p$ and $L$. *(Ans: $6 M_p / L$)*

## 5. References & Further Reading

- [NPTEL Matrix Method of Structural Analysis — IIT Guwahati](https://nptel.ac.in/courses/105103140)
- [MIT OpenCourseWare — Finite Element Procedures](https://ocw.mit.edu/courses/2-092-finite-element-analysis-of-solids-and-fluids-i-fall-2009/)
- [Bureau of Indian Standards — IS 800 (Plastic Design Cl. 4.5)](https://www.bis.gov.in/)
- [National Digital Library of India (NDLI)](https://ndl.iitkgp.ac.in/)
