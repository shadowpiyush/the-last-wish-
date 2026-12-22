# Structural Analysis-I (`NCE204`)

> **Course Metadata**
> - **Program:** B.Tech — Civil Engineering (`CE`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `NCE204` — SA-I (Structural Analysis-I)
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Determinacy, Arches, Influence Lines, Deflection, Castigliano, and Slope-Deflection
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Visual Overview

Classical structural analysis distinguishes statically determinate structures—solvable purely from equilibrium equations—from indeterminate ones that require compatibility of deformations. Energy theorems (Castigliano, unit load) compute deflections and solve redundant reactions. Three-hinged arches resist vertical loads largely in axial compression by mobilizing horizontal thrust, reducing bending dramatically. Influence line diagrams (ILDs) trace a single response function as a unit moving load crosses a span, while the slope-deflection method introduces joint rotations and sways as primary unknowns for continuous beams and rigid frames.

```mermaid
flowchart LR
    A["Check Determinacy (Ds, Dk)"] --> B{"Ds = 0?"}
    B -- Yes --> C["Equilibrium + ILD (Müller-Breslau)"]
    B -- No --> D["Force Method (Castigliano / Consistent Deform.)"]
    B -- No --> E["Displacement Method (Slope-Deflection)"]
    C --> F["3-Hinged Arch & Trusses"]
```

## 2. Key Formulas, Design Criteria & Comparison Table

Indeterminacy, energy, arch, and slope-deflection equations:

$$D_s^{\text{frame}} = 3m + r - 3j - r_r, \qquad D_s^{\text{truss}} = m + r - 2j$$

$$\Delta_i = \frac{\partial U}{\partial P_i} = \int \frac{M}{EI}\frac{\partial M}{\partial P_i}\,dx, \qquad H_{\text{parabolic, UDL}} = \frac{wL^2}{8h}$$

$$M_{AB} = M_{FAB} + \frac{2EI}{L}\left(2\theta_A + \theta_B - \frac{3\Delta}{L}\right)$$

| Method | Category | Primary Unknowns | Best Suited For |
|---|---|---|---|
| Müller-Breslau | Influence lines | Release unit deformation | Rapid ILD shape sketching |
| Castigliano's 2nd | Force / energy | Redundant forces $X_i$ | Beams, curved bars, trusses |
| Unit Load | Energy | $\Delta = \int \frac{Mm}{EI}\,dx$ | Deflection at specific points |
| Slope-Deflection | Displacement | Joint rotations $\theta$, sway $\Delta$ | Continuous beams & frames |

For a parabolic arch with equation $y = \frac{4h}{L^2}x(L-x)$ carrying a full-span UDL, bending moment vanishes at every cross-section (funicular shape).

## 3. Original Worked Examples & Numericals

### Numerical 1: Static & Kinematic Indeterminacy of a Portal Frame
**Problem:** Consider a 1-bay, 2-storey rigid plane frame with two fixed bases ($m = 6$, $j = 6$, $r = 6$). Find (a) $D_s$ and $D_k$ (both extensible and inextensible), and (b) $D_s$ if one internal hinge is introduced at the midspan of the roof beam.

**Solution:**
1. Without internal hinge:
   $$D_s = 3m + r - 3j = 3(6) + 6 - 3(6) = 6$$
2. Kinematic indeterminacy:
   - Extensible members: $D_k = 3j - r = 3(6) - 6 = 12$
   - Inextensible members (neglecting axial deformation): $D_k = 12 - m = 6$ (4 upper-joint rotations + 2 horizontal storey sways)
3. With one internal hinge ($r_r = 1$, releasing one bending moment):
   $$D_s = 6 - 1 = 5$$

### Numerical 2: Three-Hinged Parabolic Arch Under Full UDL
**Problem:** A symmetric three-hinged parabolic arch of span $L = 20\text{ m}$ and central rise $h = 5\text{ m}$ carries a UDL of $w = 10\text{ kN/m}$ over the full span. Compute the support reactions, moment, and normal thrust at quarter-span ($x = 5\text{ m}$).

**Solution:**
1. Vertical reactions and horizontal thrust:
   $$V_A = V_B = \frac{wL}{2} = 100\text{ kN}, \qquad H = \frac{wL^2}{8h} = \frac{10 \times 20^2}{8 \times 5} = 100\text{ kN}$$
2. Arch coordinate and bending moment at $x = 5\text{ m}$:
   $$y = \frac{4(5)}{400}(5)(15) = 3.75\text{ m}$$
   $$M_{x=5} = 100(5) - \frac{10(5)^2}{2} - 100(3.75) = 500 - 125 - 375 = 0\text{ kN}\cdot\text{m}$$
3. Slope and normal thrust:
   $$\tan\theta = \frac{4h}{L^2}(L - 2x) = 0.5 \implies \cos\theta = 0.8944, \; \sin\theta = 0.4472$$
   $$V = 100 - 10(5) = 50\text{ kN}, \quad N = H\cos\theta + V\sin\theta = 89.44 + 22.36 = 111.80\text{ kN}$$

## 4. Quick Revision Summary — Exam Pitfalls & Practice Problems

- **Internal hinge releases:** For $n$ members meeting at a single internal hinge, the number of moment releases is $(n - 1)$, not $n$.
- **Sway term sign:** A clockwise chord rotation $+\Delta/L$ enters the slope-deflection equation with a minus sign ($-3\Delta/L$).
- **ILD vs. BMD:** A BMD plots moment across the span for a fixed load; an ILD plots moment at a fixed section as a unit load traverses the span.
- **Circular vs. parabolic arch:** A full-span UDL yields zero moment in a parabolic arch, but nonzero moment in a circular arch.

**Practice Problems:**
1. Find the maximum positive bending moment at a section $4\text{ m}$ from left support of a $12\text{ m}$ simply supported beam due to a $100\text{ kN}$ rolling load. *(Ans: $266.7\text{ kN}\cdot\text{m}$)*
2. Using Castigliano's theorem, find the tip deflection of a cantilever carrying point load $P$ at its free end. *(Ans: $PL^3/(3EI)$)*
3. Find the maximum height of the ILD ordinate for shear at $x = 3\text{ m}$ on a $10\text{ m}$ simple beam. *(Ans: $+0.7$ and $-0.3$)*
4. Write the fixed-end moments for a beam of span $L$ carrying central point load $W$. *(Ans: $\mp WL/8$)*

## 5. References & Further Reading

- [NPTEL Structural Analysis-I — IIT Kharagpur](https://nptel.ac.in/courses/105105166)
- [MIT OpenCourseWare — Structural Analysis & Control](https://ocw.mit.edu/courses/1-571-structural-analysis-and-control-fall-2004/)
- [Engineering LibreTexts — Structural Analysis](https://eng.libretexts.org/Bookshelves/Civil_Engineering)
- [National Digital Library of India (NDLI)](https://ndl.iitkgp.ac.in/)
