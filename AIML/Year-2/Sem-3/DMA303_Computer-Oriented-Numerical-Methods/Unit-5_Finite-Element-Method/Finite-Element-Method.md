# Finite Element Method

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `DMA303` — Computer Oriented Numerical Methods
> - **Unit:** Unit 5 — Finite Element Method
> - **Topic:** Strong vs. weak form, weighted residuals, Galerkin method, 1D linear shape functions, bar/truss stiffness assembly
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

The **Finite Element Method (FEM)** replaces a differential equation over a complex domain by assembling simple algebraic equations over small non-overlapping subdomains (*elements*). Unlike finite differences (which approximate derivatives directly at grid points), FEM starts from an **integral (weak) formulation** obtained by multiplying the residual by a test (weight) function $w(x)$ and integrating by parts. Integration by parts accomplishes two vital goals:
1. It lowers the required differentiability of the trial function (e.g., from $C^2$ to $C^0$ piecewise-linear functions).
2. It embeds **natural (Neumann) boundary conditions** (like applied axial force or heat flux) automatically inside the load vector.

In the **Bubnov–Galerkin method**, the test functions $w_i$ are chosen identical to the interpolation **shape functions** $N_i$ that define $u(x) = \sum N_i(x) u_i$. This choice guarantees symmetric, positive-definite global stiffness matrices $[K]$ for self-adjoint structural and diffusion problems. After assembling all element matrices into $[K]\{U\} = \{F\}$, **essential (Dirichlet) boundary conditions** (prescribed displacements/temperatures) are applied to eliminate rigid-body modes before solving.

```mermaid
flowchart LR
    A["Strong Form ODE + BCs"] --> B["Multiply by w(x) & Integrate by Parts -> Weak Form"]
    B --> C["Discretize Domain into Elements & Shape Functions N_i"]
    C --> D["Compute Local Stiffness k^(e) and Load f^(e)"]
    D --> E["Assemble Global [K]{U} = {F} -> Apply Essential BCs -> Solve"]
```

| Aspect | Finite Difference (FDM) | Finite Element (FEM) |
| :--- | :--- | :--- |
| Form used | Strong (differential) | Weak (integral / variational) |
| Geometry handling | Structured grids best | Arbitrary complex meshes |
| Neumann BCs | Extra ghost-node stencils | Built directly into weak form |
| Trial function | Implicit nodal Taylor series | Explicit piecewise shape functions $N_i$ |

---

## 2. Standard Formulas, Models & Code

- **Method of Weighted Residuals (MWR):** $\int_\Omega w(x)\,R(x)\,dx = 0$.
  - Galerkin: $w_i = N_i$; Collocation: $w_i = \delta(x - x_i)$; Least Squares: $w_i = \partial R/\partial a_i$.
- **1D Linear Shape Functions** on element $[x_1, x_2]$ of length $L_e = x_2 - x_1$:
  $$N_1(x) = \frac{x_2 - x}{L_e}, \qquad N_2(x) = \frac{x - x_1}{L_e}$$
  Key properties: **Kronecker delta** $N_i(x_j) = \delta_{ij}$ and **partition of unity** $\sum N_i(x) = 1$.
- **1D Axial Bar Element** (Young's modulus $E$, area $A$, length $L_e$, uniform body force $q$):
  $$[k^{(e)}] = \frac{EA}{L_e}\begin{bmatrix} 1 & -1 \\ -1 & 1 \end{bmatrix}, \qquad \{f^{(e)}\} = \frac{q L_e}{2}\begin{bmatrix} 1 \\ 1 \end{bmatrix}, \qquad \varepsilon = \frac{u_2 - u_1}{L_e}, \quad \sigma = E\varepsilon$$
- **2D Plane Truss Element** oriented at angle $\theta$ from $+x$ ($c = \cos\theta,\; s = \sin\theta$):
  $$[k^{(e)}] = \frac{EA}{L_e}\begin{bmatrix} c^2 & cs & -c^2 & -cs \\ cs & s^2 & -cs & -s^2 \\ -c^2 & -cs & c^2 & cs \\ -cs & -s^2 & cs & s^2 \end{bmatrix}$$

```python
import numpy as np
def bar_assemble(elements, n_nodes):
    K = np.zeros((n_nodes, n_nodes))
    for i, j, E, A, L in elements:
        ke = (E * A / L) * np.array([[1, -1], [-1, 1]])
        idx = [i, j]
        K[np.ix_(idx, idx)] += ke
    return K
```

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Two-Element Stepped Axial Bar
A bar is fixed at node 1 ($u_1 = 0$). Element 1 has $E=200\text{ GPa}$, $A_1=200\text{ mm}^2$, $L_1=500\text{ mm}$. Element 2 has $E=200\text{ GPa}$, $A_2=100\text{ mm}^2$, $L_2=500\text{ mm}$. A tensile load $P = 20\text{ kN}$ pulls node 3. Find $u_2, u_3$ and stresses.

1. Element stiffnesses ($k = EA/L$ in N/mm):
   - $k_1 = \dfrac{200\times 10^3 \times 200}{500} = 80{,}000\text{ N/mm}$
   - $k_2 = \dfrac{200\times 10^3 \times 100}{500} = 40{,}000\text{ N/mm}$
2. Assemble global $[K]\{u\} = \{F\}$ (in $10^4\text{ N/mm}$):
   $$\begin{bmatrix} 8 & -8 & 0 \\ -8 & 12 & -4 \\ 0 & -4 & 4 \end{bmatrix}\begin{bmatrix} 0 \\ u_2 \\ u_3 \end{bmatrix} = \begin{bmatrix} R_1 \\ 0 \\ 2 \end{bmatrix}$$
3. Eliminate row 1 & col 1 ($u_1=0$):
   - Row 3: $-4u_2 + 4u_3 = 2 \implies u_3 = u_2 + 0.5$
   - Row 2: $12u_2 - 4(u_2 + 0.5) = 0 \implies 8u_2 = 2 \implies u_2 = 0.25\text{ mm},\; u_3 = 0.75\text{ mm}$.
4. Stresses: $\sigma_1 = E(u_2 - 0)/L_1 = 100\text{ MPa}$; $\sigma_2 = E(u_3 - u_2)/L_2 = 200\text{ MPa}$. Reaction: $R_1 = -8(0.25)\times 10^4 = -20\text{ kN}$ (exact equilibrium!).

### Worked Example 2 — Galerkin Weak Form of a 1D ODE
Derive the 1-parameter Galerkin approximation for $-u'' = 1$ on $[0, 1]$ with $u(0) = u(1) = 0$, using trial $\tilde{u} = c\,x(1-x)$.

1. Weak form after integration by parts (boundary terms vanish because $w(0)=w(1)=0$):
   $$\int_0^1 w'(x)\tilde{u}'(x)\,dx = \int_0^1 w(x)\cdot 1\,dx$$
2. Take $w = x(1-x)$, so $w' = 1 - 2x$ and $\tilde{u}' = c(1-2x)$:
   $$c\int_0^1 (1-2x)^2\,dx = \int_0^1 (x - x^2)\,dx \implies c\left(\frac{1}{3}\right) = \frac{1}{6} \implies c = \frac{1}{2}$$
3. Approximation $\tilde{u}(x) = \frac{1}{2}x(1-x)$ happens to match the **exact** solution!

### Practice Questions
1. Verify that linear 1D shape functions $N_1, N_2$ satisfy $\sum N_i = 1$ and $\sum dN_i/dx = 0$ (constant-strain & rigid-body requirements).
2. Assemble the global stiffness matrix of a 3-bar series assembly with stiffnesses $k_1, k_2, k_3$ and find node displacements when node 1 is fixed and force $P$ acts at node 4.
3. For a 1D steady heat conduction bar ($-kA T'' = Q$), derive the element stiffness matrix $[k^{(e)}]$ from the Galerkin weak form.
4. Write the $4\times 4$ stiffness matrix of a 2D truss member at $\theta = 45^\circ$ with $EA/L = 100\text{ kN/m}$.

---

## 4. Quick Revision Summary

- Before applying essential BCs, the assembled $[K]$ is always **singular** ($\det K = 0$) because the structure can translate freely as a rigid body.
- Check every element stiffness matrix: rows and columns must each sum to **zero** (equilibrium and zero force under uniform rigid-body shift).
- **Consistent nodal load** for a uniform distributed load $q$ splits equally ($qL_e/2$ to each node) on linear elements.
- Remember the difference between **essential BCs** (on $u$, imposed after assembly by elimination or penalty method) and **natural BCs** (on $u'$, embedded in the load vector during integration by parts).
- Always keep units **strictly consistent** (e.g., N, mm, MPa where $1\text{ MPa} = 1\text{ N/mm}^2$) before building $[K]$.

---

## 5. References & Further Reading

- MIT OpenCourseWare, *2.092 Finite Element Analysis of Solids and Fluids*: https://ocw.mit.edu/courses/2-092-finite-element-analysis-of-solids-and-fluids-i-fall-2009/
- NPTEL, *Finite Element Method for Engineers*: https://nptel.ac.in/
- SWAYAM, *Finite Element Method Portal*: https://swayam.gov.in/
- National Digital Library of India (NDLI): https://ndl.iitkgp.ac.in/
