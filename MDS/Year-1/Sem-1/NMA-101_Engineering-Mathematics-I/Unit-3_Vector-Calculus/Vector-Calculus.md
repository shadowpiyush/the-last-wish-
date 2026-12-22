# Vector Calculus

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `NMA-101` — Engineering Mathematics-I
> - **Unit:** Unit 3 — Vector Calculus
> - **Topic:** Vector Calculus (Gradient, Divergence, Curl, Directional Derivatives, Line/Surface/Volume Integrals, Green's, Stokes', and Gauss's Divergence Theorems)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Electromagnetic fields, fluid velocity fields, gravitational potentials, and heat-flux fields all live naturally in vector calculus. Rather than manipulating scalar components one by one, vector differential operators ($\nabla$) let us express conservation laws and circulation laws independent of the coordinate grid.

### Physical Meaning of the Three Core Operators

```mermaid
flowchart LR
    S["Scalar Field φ(x,y,z)"] -- "grad: ∇φ" --> V["Vector Field F(x,y,z)"]
    V -- "div: ∇·F" --> S2["Source / Sink Density<br/>(Scalar)"]
    V -- "curl: ∇×F" --> V2["Local Rotation / Spin<br/>(Vector)"]
```

- **Gradient ($\nabla\phi$):** Points toward the fastest ascent of scalar field $\phi$, with magnitude equal to that steepest slope. Always perpendicular to level surfaces ($\phi = \text{const}$).
- **Divergence ($\nabla \cdot \mathbf{F}$):** Measures net outward flux per unit volume. When $\nabla \cdot \mathbf{F} = 0$, the field is **solenoidal** (incompressible fluid flow, magnetic field $\nabla \cdot \mathbf{B} = 0$).
- **Curl ($\nabla \times \mathbf{F}$):** Measures local swirling tendency (axis and twice the angular speed of a tiny paddlewheel). When $\nabla \times \mathbf{F} = \mathbf{0}$, the field is **irrotational / conservative** and derives from a scalar potential $\mathbf{F} = \nabla\phi$.

### The Three Fundamental Integral Theorems

Each theorem trades a hard higher-dimensional integral for a simpler boundary integral (or vice versa):
1. **Green's Theorem (2D Plane):** Converts closed-loop line work around curve $C$ into a double integral of scalar curl over enclosed region $R$.
2. **Stokes' Theorem (3D Surface):** Converts closed-loop circulation around boundary $\partial S$ into surface flux of $\nabla \times \mathbf{F}$ across any orientable cap $S$.
3. **Gauss's Divergence Theorem (3D Volume):** Converts total outward flux across a closed shell $S$ into the triple integral of $\nabla \cdot \mathbf{F}$ inside volume $V$.

---

## 2. Standard Formulas, Derivations & Theorems

With $\nabla = \hat{i}\frac{\partial}{\partial x} + \hat{j}\frac{\partial}{\partial y} + \hat{k}\frac{\partial}{\partial z}$ and $\mathbf{F} = (F_1, F_2, F_3)$:

- **Directional Derivative** of $\phi$ along unit vector $\hat{u} = \mathbf{a}/|\mathbf{a}|$:
  $$D_{\hat{u}}\phi = \nabla\phi \cdot \hat{u}$$
- **Divergence:**
  $$\nabla \cdot \mathbf{F} = \frac{\partial F_1}{\partial x} + \frac{\partial F_2}{\partial y} + \frac{\partial F_3}{\partial z}$$
- **Curl:**
  $$\nabla \times \mathbf{F} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ \partial_x & \partial_y & \partial_z \\ F_1 & F_2 & F_3 \end{vmatrix}$$
- **Universal Vector Identities (for smooth fields):**
  - $\nabla \times (\nabla \phi) = \mathbf{0}$ (curl of any gradient vanishes)
  - $\nabla \cdot (\nabla \times \mathbf{F}) = 0$ (divergence of any curl vanishes)
  - $\nabla \times (\nabla \times \mathbf{F}) = \nabla(\nabla \cdot \mathbf{F}) - \nabla^2 \mathbf{F}$
- **Green's Theorem** (counter-clockwise boundary $C$ of region $R$):
  $$\oint_C \left(M\,dx + N\,dy\right) = \iint_R \left(\frac{\partial N}{\partial x} - \frac{\partial M}{\partial y}\right) dA$$
- **Stokes' Theorem:**
  $$\oint_{\partial S} \mathbf{F} \cdot d\mathbf{r} = \iint_S (\nabla \times \mathbf{F}) \cdot \hat{n}\,dS$$
- **Gauss's Divergence Theorem:**
  $$\oiint_S \mathbf{F} \cdot \hat{n}\,dS = \iiint_V (\nabla \cdot \mathbf{F})\,dV$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Verifying Conservative Field & Computing Line Integral
**Problem:** Show that $\mathbf{F} = (2xy + z^3)\hat{i} + x^2\hat{j} + 3xz^2\hat{k}$ is conservative, find its scalar potential $\phi$, and evaluate $\int_A^B \mathbf{F}\cdot d\mathbf{r}$ from $A(1, -1, 0)$ to $B(2, 1, 1)$.

**Solution:**
1. Compute curl:
   - $\partial_y F_3 - \partial_z F_2 = 0 - 0 = 0$
   - $\partial_z F_1 - \partial_x F_3 = 3z^2 - 3z^2 = 0$
   - $\partial_x F_2 - \partial_y F_1 = 2x - 2x = 0$
   Thus $\nabla \times \mathbf{F} = \mathbf{0}$ everywhere on $\mathbb{R}^3$, so $\mathbf{F}$ is conservative.
2. Integrate componentwise to construct $\phi$:
   - From $\phi_x = 2xy + z^3 \implies \phi = x^2y + xz^3 + g(y, z)$.
   - Differentiate w.r.t. $y$: $\phi_y = x^2 + g_y = x^2 \implies g_y = 0$.
   - Differentiate w.r.t. $z$: $\phi_z = 3xz^2 + g_z = 3xz^2 \implies g_z = 0$.
   Hence $\phi(x, y, z) = x^2 y + x z^3 + C$.
3. Path-independent line integral:
   $$\int_A^B \mathbf{F}\cdot d\mathbf{r} = \phi(2,1,1) - \phi(1,-1,0) = (4 + 2) - (-1 + 0) = 7$$

### Worked Example 2 — Total Flux via Gauss's Divergence Theorem
**Problem:** Find the outward flux of $\mathbf{F} = x^3\hat{i} + y^3\hat{j} + z^3\hat{k}$ through the sphere $x^2 + y^2 + z^2 = R^2$.

**Solution:**
1. Compute divergence: $\nabla \cdot \mathbf{F} = 3(x^2 + y^2 + z^2) = 3\rho^2$.
2. Apply Gauss's theorem in spherical coordinates ($0 \le \rho \le R$, $0 \le \phi \le \pi$, $0 \le \theta \le 2\pi$):
   $$\Phi = \iiint_V 3\rho^2 (\rho^2 \sin\phi\,d\rho\,d\phi\,d\theta) = 3 \left(\int_0^R \rho^4\,d\rho\right)\left(\int_0^\pi \sin\phi\,d\phi\right)\left(\int_0^{2\pi} d\theta\right)$$
   $$= 3 \cdot \frac{R^5}{5} \cdot 2 \cdot 2\pi = \frac{12\pi R^5}{5}$$

### Practice Questions (Exam-Style)
1. Find the unit outward normal to the surface $x^2 + 2y^2 + z^2 = 7$ at $(1, -1, 2)$ and compute the directional derivative of $\phi = xyz$ in the direction of $\mathbf{v} = 2\hat{i} - \hat{j} + 2\hat{k}$.
2. Prove that for position vector $\mathbf{r} = x\hat{i} + y\hat{j} + z\hat{k}$ with $r = |\mathbf{r}|$, $\nabla(r^n) = n r^{n-2}\mathbf{r}$ and $\nabla^2(1/r) = 0$ for $r \neq 0$.
3. Use Green's theorem to evaluate $\oint_C (e^x - y^3)\,dx + (x^3 + \cos y)\,dy$ around the unit circle $x^2 + y^2 = 1$.
4. Verify Stokes' theorem for $\mathbf{F} = -y^3\hat{i} + x^3\hat{j}$ on the disk $x^2 + y^2 \le 4$ lying in $z = 0$.

---

## 4. Quick Revision Summary

- **Gradient vs Directional Derivative:** Always **normalize** the direction vector ($\hat{u} = \mathbf{a}/|\mathbf{a}|$) before dotting with $\nabla\phi$.
- **Right-Hand Rule Orientation:** For Green's and Stokes' theorems, traversing the boundary counter-clockwise corresponds to outward $+k$ / $+\hat{n}$ normal.
- **Common Exam Pitfalls:**
  - Applying Gauss's theorem to an *open* surface (e.g., hemisphere without base disk) without adding back the cap flux!
  - Forgetting to drop the integration constant overlap when reconstructing $\phi$ from $\mathbf{F} = \nabla\phi$.
  - Assuming $\nabla \times \mathbf{F} = \mathbf{0}$ implies conservativity on domains with holes (simple connectedness matters).

---

## 5. References & Further Reading

1. **OpenStax (Rice University)** — Gilbert Strang & Edwin "Jed" Herman, *Calculus Volume 3* (Vector Calculus). Official URL: https://openstax.org/details/books/calculus-volume-3
2. **MIT OpenCourseWare** — *18.02SC Multivariable Calculus*. Official URL: https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/
3. **Cambridge DAMTP** — David Tong, *Electromagnetism* (Vector Calculus review). Official URL: https://www.damtp.cam.ac.uk/user/tong/em.html
4. **NPTEL / SWAYAM** — *Vector Calculus and Complex Analysis*. Official URL: https://nptel.ac.in/
