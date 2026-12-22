# Force Systems and Equilibrium

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `NME-101` — Introduction to Mechanical Engineering
> - **Unit:** Unit 1 — Force Systems and Equilibrium
> - **Topic:** Force resolution, resultant, Lami's theorem, moments, couples, Varignon's theorem, free-body diagrams, 2D equilibrium equations
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A **force** describes a mechanical push or pull acting on a body, completely defined by four traits: magnitude, direction, sense, and line of action. When multiple forces act together on a rigid body, they form a **force system**. Simplifying any planar (2D) system starts by classifying how those lines of action are arranged, then isolating the body with a **Free-Body Diagram (FBD)** to enforce static equilibrium.

```mermaid
flowchart TD
    A["2D Force System"] --> B["Concurrent (lines meet at a point)"]
    A --> C["Parallel (lines never intersect)"]
    A --> D["General / Non-concurrent, Non-parallel"]
    B --> E["Resultant: single force R"]
    C --> F["Resultant: force R or pure couple M"]
    D --> G["Resultant: force R + moment M_O"]
```

| Concept | Physical Meaning | Key Engineering Role |
| :--- | :--- | :--- |
| **Resolution** | Splitting one force into perpendicular $x$ and $y$ components | Converts angled vectors into algebraic sums |
| **Resultant ($R$)** | Single equivalent force producing the same net push | Replaces cluttered force networks |
| **Moment ($M$)** | Turning tendency about a point ($F \times d_\perp$) | Governs bending, tipping, and bearing loads |
| **Couple** | Equal, opposite, parallel non-collinear forces | Creates pure rotation without translation |
| **Varignon's Theorem** | Moment of $R$ equals sum of moments of components | Avoids finding awkward perpendicular distances |
| **FBD** | Isolated body sketch showing all external & reaction forces | Mandatory first step for every equilibrium problem |

For **three coplanar, concurrent forces** holding a particle at rest, **Lami's Theorem** provides a fast trigonometric shortcut: each force magnitude is proportional to the sine of the angle directly opposite it.

A **support** restricts motion along specific directions. Rollers supply one normal reaction perpendicular to the surface; pinned (hinged) joints supply two perpendicular reactions ($R_x, R_y$); fixed (cantilever) supports supply two force reactions plus one resisting moment ($M_A$). In 2D rigid-body statics, equilibrium demands zero net translation along two axes and zero net rotation about any point.

## 2. Standard Formulas & Governing Relations

- **Orthogonal resolution and resultant:**
  $$F_x = F\cos\theta, \quad F_y = F\sin\theta$$
  $$R_x = \sum F_x, \quad R_y = \sum F_y, \quad R = \sqrt{R_x^2 + R_y^2}, \quad \alpha = \tan^{-1}\!\left(\frac{|R_y|}{|R_x|}\right)$$
- **Lami's theorem (3 concurrent forces in equilibrium):**
  $$\frac{P}{\sin\alpha} = \frac{Q}{\sin\beta} = \frac{S}{\sin\gamma}, \quad \alpha + \beta + \gamma = 360^\circ$$
- **Moment of a force and couple:**
  $$M_O = F \cdot d_\perp = x F_y - y F_x \quad (\text{2D, CCW positive}), \qquad M_{\text{couple}} = F \cdot a$$
- **Varignon's theorem:**
  $$M_O(R) = \sum M_O(F_i) = R_x y_R - R_y x_R$$
- **2D equilibrium equations (rigid body):**
  $$\sum F_x = 0, \quad \sum F_y = 0, \quad \sum M_O = 0$$

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Concurrent Equilibrium with Lami's Theorem
A $240\text{ N}$ lamp hangs from two cables attached to a ceiling. Cable $A$ rises at $30^\circ$ above the left horizontal, and cable $B$ rises at $60^\circ$ above the right horizontal. Find the cable tensions $T_A$ and $T_B$.

**Solution:**
Angles opposite each force at the knot:
- Opposite weight $W = 240\text{ N}$: angle between $T_A$ and $T_B = 180^\circ - 30^\circ - 60^\circ = 90^\circ$.
- Opposite $T_A$: angle between $T_B$ and $W = 90^\circ + 60^\circ = 150^\circ$.
- Opposite $T_B$: angle between $T_A$ and $W = 90^\circ + 30^\circ = 120^\circ$.

Applying Lami's theorem:
$$\frac{T_A}{\sin 150^\circ} = \frac{T_B}{\sin 120^\circ} = \frac{240}{\sin 90^\circ} = 240$$
$$T_A = 240(0.5) = 120\text{ N}, \qquad T_B = 240(0.866) = 207.85\text{ N}$$

### Worked Example 2 — Simply Supported Beam Reactions
A $6\text{ m}$ beam $AB$ rests on a pin at $A$ and a roller at $B$. It carries a vertical point load of $18\text{ kN}$ at $2\text{ m}$ from $A$ and a uniformly distributed load (UDL) of $4\text{ kN/m}$ across the last $3\text{ m}$ (from $x = 3\text{ m}$ to $x = 6\text{ m}$). Find reactions at $A$ and $B$.

**Solution:**
Replace the UDL with an equivalent point load: $W_{\text{UDL}} = 4 \times 3 = 12\text{ kN}$ acting at $x = 3 + 1.5 = 4.5\text{ m}$ from $A$.
Taking moments about $A$ ($\sum M_A = 0$, CCW positive):
$$R_B(6) - 18(2) - 12(4.5) = 0 \implies 6 R_B = 36 + 54 = 90 \implies R_B = 15\text{ kN}$$
Force balance:
$$\sum F_x = 0 \implies A_x = 0, \qquad \sum F_y = 0 \implies A_y + 15 - 18 - 12 = 0 \implies A_y = 15\text{ kN}$$

### Practice Questions
1. Three concurrent forces of $50\text{ N}$ ($0^\circ$), $80\text{ N}$ ($60^\circ$), and $60\text{ N}$ ($150^\circ$) act at the origin. Determine their resultant magnitude and quadrant angle.
2. State Varignon's theorem and use it to find the moment about the origin caused by a $120\text{ N}$ force acting at $37^\circ$ above the $+x$ axis through point $(2\text{ m}, 5\text{ m})$.
3. A smooth cylinder weighing $300\text{ N}$ rests inside a symmetric V-notch with walls inclined at $45^\circ$ to the vertical. Calculate both wall contact reactions.
4. Draw the FBD of a $4\text{ m}$ cantilever beam carrying a $10\text{ kN}$ downward tip load and a $15\text{ kN}\cdot\text{m}$ clockwise couple at mid-span, then find all fixed-end reactions.
5. Explain why a couple can never be balanced by a single force.

## 4. Quick Revision Summary

- Always resolve angled forces along convenient orthogonal axes before summing moments.
- A free-body diagram removes supports and replaces them with reaction components matching each constrained degree of freedom.
- Three equilibrium equations can solve at most three unknown reactions in a 2D rigid body.
- **Common Exam Pitfalls:**
  - Applying Lami's theorem to **four** forces or **non-concurrent** systems.
  - Using the sine/cosine of the angle relative to the wrong axis or forgetting sign conventions for quadrants.
  - Placing a UDL's equivalent point load at the beam center instead of the centroid of the loaded span.
  - Omitting the moment reaction at a fixed support.

## 5. References & Further Reading

- OpenStax — *University Physics Volume 1 (Static Equilibrium & Elasticity)*: https://openstax.org
- Engineering LibreTexts — *Engineering Statics (Force Systems & Equilibrium)*: https://eng.libretexts.org
- MIT OpenCourseWare — *Statics & Mechanics Resources*: https://ocw.mit.edu
- NPTEL — *Engineering Mechanics Course Lectures*: https://nptel.ac.in
- National Digital Library of India — *Engineering Mechanics Archives*: https://ndl.iitkgp.ac.in
