# Strength of Materials (`NME201`)

> **Course Metadata**
> - **Program:** B.Tech — Civil Engineering (`CE`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NME201` — Strength of Material
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Stress-Strain, SFD/BMD, Bending & Shear, Torsion, Mohr's Circle, and Columns
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Visual Overview

Strength of Materials translates external structural actions into internal stress, strain, and deformation states across deformable solids. Within the linear-elastic, isotropic, and homogeneous idealization, axial, flexural, torsional, and shear responses are analyzed independently and then superposed for combined loading. Mohr's circle provides a geometric map for transforming plane stress to principal planes, while Euler's buckling theory governs slender compression members where elastic instability precedes material yielding.

```mermaid
flowchart LR
    A["External Loads (P, V, M, T)"] --> B["Internal Force Diagrams (SFD / BMD)"]
    B --> C["Normal Stress (P/A, My/I)"]
    B --> D["Shear Stress (VQ/Ib, Tr/J)"]
    C --> E["Combined Stress Transformation"]
    D --> E
    E --> F["Principal Stresses & Mohr's Circle"]
    F --> G["Yielding or Buckling Check (Euler)"]
```

## 2. Key Formulas, Design Criteria & Comparison Table

Fundamental constitutive and mechanics relations:

$$\sigma = E\varepsilon, \quad \tau = G\gamma, \quad E = 2G(1+\nu) = 3K(1-2\nu)$$

$$\frac{M}{I} = \frac{\sigma}{y} = \frac{E}{R}, \qquad \frac{T}{J} = \frac{\tau}{r} = \frac{G\theta}{L}, \qquad \tau = \frac{VQ}{Ib}$$

$$\sigma_{1,2} = \frac{\sigma_x + \sigma_y}{2} \pm \sqrt{\left(\frac{\sigma_x - \sigma_y}{2}\right)^2 + \tau_{xy}^2}, \qquad P_{\text{cr}} = \frac{\pi^2 E I_{\min}}{L_{\text{eff}}^2}$$

| Structural Action | Governing Equation | Stress Distribution | Critical Location |
|---|---|---|---|
| Axial Tension/Comp | $\sigma = P/A$ | Uniform | Minimum cross-section |
| Pure Bending | $\sigma = My/I$ | Linear, zero at NA | Extreme top/bottom fiber |
| Transverse Shear | $\tau = VQ/(Ib)$ | Parabolic (rectangle) | Neutral axis ($\tau_{\max} = 1.5\tau_{\text{avg}}$) |
| Circular Torsion | $\tau = Tr/J$ | Linear, zero at center | Outer surface ($r = R$) |
| Euler Buckling | $P_{\text{cr}} = \pi^2 EI/L_{\text{eff}}^2$ | Instability limit | Axis of minimum $I$ |

Effective length factors ($L_{\text{eff}}/L$): both pinned $= 1.0$; both fixed $= 0.5$; fixed-pinned $= 0.707$ (theoretical, $0.8$ design); fixed-free $= 2.0$.

## 3. Original Worked Examples & Numericals

### Numerical 1: Principal Stresses via Plane-Stress Equations
**Problem:** A stressed element in a steel web carries $\sigma_x = 80\text{ MPa}$ (tension), $\sigma_y = -40\text{ MPa}$ (compression), and $\tau_{xy} = 45\text{ MPa}$. Determine $\sigma_1$, $\sigma_2$, $\tau_{\max}$, and the principal plane angle $\theta_p$.

**Solution:**
1. Center of Mohr's circle:
   $$\sigma_{\text{avg}} = \frac{80 + (-40)}{2} = 20\text{ MPa}$$
2. Radius (equals maximum in-plane shear stress):
   $$R = \tau_{\max} = \sqrt{\left(\frac{80 - (-40)}{2}\right)^2 + 45^2} = \sqrt{60^2 + 45^2} = \sqrt{5625} = 75\text{ MPa}$$
3. Principal stresses:
   $$\sigma_1 = 20 + 75 = 95\text{ MPa (tension)}, \quad \sigma_2 = 20 - 75 = -55\text{ MPa (compression)}$$
4. Orientation of principal plane:
   $$\tan 2\theta_p = \frac{2\tau_{xy}}{\sigma_x - \sigma_y} = \frac{90}{120} = 0.75 \implies \theta_p = 18.43^\circ$$

### Numerical 2: Euler Buckling Load of a Rectangular Column
**Problem:** A pin-ended steel column of length $L = 4\text{ m}$ has a $100\text{ mm} \times 60\text{ mm}$ rectangular section and $E = 200\text{ GPa}$. Compute the Euler critical load and verify slenderness.

**Solution:**
1. Minimum second moment of area (bending about the weak axis):
   $$I_{\min} = \frac{100 \times 60^3}{12} = 1.8 \times 10^6\text{ mm}^4$$
2. For pinned ends, $L_{\text{eff}} = L = 4000\text{ mm}$:
   $$P_{\text{cr}} = \frac{\pi^2 \times (200 \times 10^3) \times (1.8 \times 10^6)}{4000^2} = 222.07\text{ kN}$$
3. Slenderness check: $A = 6000\text{ mm}^2$, $r_{\min} = \sqrt{I_{\min}/A} = 17.32\text{ mm}$, so $\lambda = L_{\text{eff}}/r_{\min} = 230.94$. Since $\sigma_{\text{cr}} = 37.01\text{ MPa}$ is well below yield, Euler's formula is valid.

## 4. Quick Revision Summary — Exam Pitfalls & Practice Problems

- **Sign mistakes in Mohr's circle:** Treat compression as negative and keep consistent clockwise/counterclockwise shear conventions when computing $2\theta_p$.
- **SFD/BMD discontinuities:** A concentrated load produces a jump in SFD; a concentrated couple creates a jump in BMD without changing its slope on either side.
- **Strong vs. weak axis buckling:** Always insert $I_{\min}$ into Euler's formula unless bracing explicitly restricts weak-axis sway.
- **Short-column trap:** Euler's formula overestimates capacity when $\sigma_{\text{cr}} > \sigma_y$; apply Rankine-Gordon for intermediate columns.

**Practice Problems:**
1. A bar has $E = 210\text{ GPa}$ and $\nu = 0.3$. Find $G$ and $K$. *(Ans: $G = 80.77\text{ GPa}$, $K = 175\text{ GPa}$)*
2. A simply supported beam of span $6\text{ m}$ carries a $20\text{ kN/m}$ UDL. Find maximum bending stress if $Z = 600\times 10^3\text{ mm}^3$. *(Ans: $150\text{ MPa}$)*
3. Find the torque transmitted by a $60\text{ mm}$ solid shaft if allowable shear stress is $70\text{ MPa}$. *(Ans: $2.97\text{ kN}\cdot\text{m}$)*
4. Compare Euler load of a fixed-fixed column versus a pinned-pinned column of equal $L, E, I$. *(Ans: $4\times$ higher)*

## 5. References & Further Reading

- [NPTEL Strength of Materials — IIT Kharagpur](https://nptel.ac.in/courses/105105108)
- [MIT OpenCourseWare — Mechanics of Materials](https://ocw.mit.edu/courses/2-001-mechanics-and-materials-i-fall-2006/)
- [Engineering LibreTexts — Mechanics of Materials](https://eng.libretexts.org/Bookshelves/Mechanical_Engineering)
- [National Digital Library of India (NDLI)](https://ndl.iitkgp.ac.in/)
