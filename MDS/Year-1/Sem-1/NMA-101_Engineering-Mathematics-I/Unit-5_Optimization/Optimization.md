# Optimization

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `NMA-101` — Engineering Mathematics-I
> - **Unit:** Unit 5 — Optimization
> - **Topic:** Optimization (Unconstrained Extrema, Hessian Definiteness, Constrained Optimization & Lagrange Multipliers, KKT Intuition, Convex Sets & Functions, Linear Programming Foundations)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Every engineering decision balances performance against limits: minimizing structural weight subject to yield stress, maximizing chemical reactor conversion subject to safe temperature, or minimizing neural-network loss over billions of parameters. Mathematical **optimization** formalizes that search into an **objective function** $f(\mathbf{x})$ and a **feasible region** defined by equality or inequality constraints.

### Decision Tree for Optimization Problems

```mermaid
flowchart TD
    A["Minimize or Maximize f(x)"] --> B{"Constraints Present?"}
    B -- "No (Unconstrained)" --> C["Solve ∇f(x) = 0"]
    C --> D["Check Hessian H(x*)<br/>PD → min, ND → max,<br/>Indefinite → saddle"]
    B -- "Equalities g_i(x) = 0" --> E["Form Lagrangian<br/>L = f - Σ λ_i g_i"]
    E --> F["Solve ∇L = 0 & g_i = 0"]
    B -- "Linear Objective +<br/>Linear Inequalities" --> G["Linear Program (LP)<br/>Optimum at Corner Vertex"]
```

- **Convexity:** A set is *convex* if every straight segment joining two feasible points stays inside. A function is *convex* if its graph bends upward (never dips below a chord). For convex problems, **every local minimum is automatically the global minimum**—the single biggest reason engineers love convex formulations.
- **Unconstrained Optimality:** Setting $\nabla f = \mathbf{0}$ captures all flat points; the Hessian matrix $H$ distinguishes bowls (minimum), domes (maximum), and saddles.
- **Lagrange Multipliers:** At a constrained optimum, the objective's gradient $\nabla f$ must point parallel to the constraint normal $\nabla g$—otherwise you could slide along the constraint surface and still improve $f$! The multiplier $\lambda$ acts as a **shadow price**, measuring how fast the optimal value shifts when the constraint budget relaxes by one unit.

---

## 2. Standard Formulas, Derivations & Theorems

### 2.1 Unconstrained Optimality (Second-Order Conditions)
Let $H(\mathbf{x})$ be the symmetric Hessian matrix with entries $H_{ij} = \frac{\partial^2 f}{\partial x_i \partial x_j}$. At a critical point $\nabla f(\mathbf{x}^*) = \mathbf{0}$:
- All leading principal minors of $H(\mathbf{x}^*)$ strictly positive ($H \succ 0$) $\implies$ **Strict local minimum**.
- Leading principal minors alternate $-, +, -, \ldots$ ($H \prec 0$) $\implies$ **Strict local maximum**.
- Eigenvalues of $H(\mathbf{x}^*)$ include both positive and negative values $\implies$ **Saddle point**.

### 2.2 Method of Lagrange Multipliers (Equality Constraints)
Optimize $f(\mathbf{x})$ subject to $g_1(\mathbf{x}) = 0, \ldots, g_m(\mathbf{x}) = 0$ by forming:
$$\mathcal{L}(\mathbf{x}, \boldsymbol{\lambda}) = f(\mathbf{x}) - \sum_{i=1}^{m} \lambda_i g_i(\mathbf{x})$$
Necessary first-order condition (regular point):
$$\nabla_{\mathbf{x}} f(\mathbf{x}^*) = \sum_{i=1}^{m} \lambda_i \nabla g_i(\mathbf{x}^*), \qquad g_i(\mathbf{x}^*) = 0$$

### 2.3 Gradient Descent Update (Numerical Optimization Bridge)
When closed-form $\nabla f = \mathbf{0}$ is intractable, iterate downhill with step size $\eta > 0$:
$$\mathbf{x}^{(k+1)} = \mathbf{x}^{(k)} - \eta \nabla f(\mathbf{x}^{(k)})$$

### 2.4 Linear Programming (Standard Form)
$$\min_{\mathbf{x}} \mathbf{c}^T \mathbf{x} \quad \text{subject to } A\mathbf{x} \le \mathbf{b},\ \mathbf{x} \ge \mathbf{0}$$
Fundamental theorem of LP: whenever a finite optimal solution exists, at least one extreme point (corner vertex) of the feasible polytope achieves it.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Minimum Material for a Closed Cylindrical Tank
**Problem:** Design a closed right-circular cylindrical tank of fixed volume $V = 128\pi\,\text{cm}^3$ that uses the least total sheet metal surface area.

**Solution:**
1. Objective: $S(r, h) = 2\pi r^2 + 2\pi r h$. Constraint: $g(r, h) = \pi r^2 h - 128\pi = 0$.
2. Lagrangian: $\mathcal{L} = 2\pi r^2 + 2\pi r h - \lambda(\pi r^2 h - 128\pi)$.
3. First-order conditions:
   - $\mathcal{L}_r = 4\pi r + 2\pi h - 2\pi\lambda r h = 0 \implies 2r + h = \lambda r h$
   - $\mathcal{L}_h = 2\pi r - \pi\lambda r^2 = 0 \implies \lambda = \frac{2}{r}$ (since $r > 0$)
4. Substitute $\lambda = 2/r$ into the first equation:
   $$2r + h = 2h \implies h = 2r$$
5. Substitute $h = 2r$ into the volume constraint:
   $$\pi r^2 (2r) = 128\pi \implies r^3 = 64 \implies r = 4\,\text{cm},\quad h = 8\,\text{cm}$$
6. Minimum surface area: $S_{\min} = 2\pi(16) + 2\pi(4)(8) = 96\pi\,\text{cm}^2$.
   *(Physical insight: height equals diameter—the classic minimum-area cylinder ratio!)*

### Worked Example 2 — Three-Variable Hessian Check
**Problem:** Check convexity and locate the global minimum of $f(x, y) = 2x^2 + 2xy + 3y^2 - 6x - 4y + 9$.

**Solution:**
1. Gradient set to zero:
   - $f_x = 4x + 2y - 6 = 0 \implies 2x + y = 3$
   - $f_y = 2x + 6y - 4 = 0 \implies x + 3y = 2$
   Solving gives $x^* = \frac{7}{5} = 1.4$, $y^* = \frac{1}{5} = 0.2$.
2. Hessian: $H = \begin{pmatrix} 4 & 2 \\ 2 & 6 \end{pmatrix}$. Leading minors: $H_1 = 4 > 0$, $\det H = 24 - 4 = 20 > 0$.
3. Since $H \succ 0$ everywhere, $f$ is strictly convex, so $(1.4, 0.2)$ is the unique **global minimum** with $f(1.4, 0.2) = 4.4$.

### Practice Questions (Exam-Style)
1. Maximize $f(x, y, z) = xyz$ subject to $x + y + z = 18$ with $x, y, z > 0$ using Lagrange multipliers.
2. Find the shortest distance from the origin $(0,0,0)$ to the plane $2x - y + 2z = 9$.
3. Explain the geometric meaning of the Lagrange multiplier $\lambda$ and why the condition $\nabla g \neq \mathbf{0}$ is required.
4. Solve the LP: maximize $Z = 5x + 4y$ subject to $x + y \le 6$, $2x + y \le 10$, $x, y \ge 0$ by evaluating corner vertices.

---

## 4. Quick Revision Summary

- **Global vs Local:** Convex objective + convex feasible set $\implies$ any local minimum is global.
- **Regularity Condition:** Lagrange multipliers assume constraint gradients are linearly independent at $\mathbf{x}^*$.
- **Common Exam Pitfalls:**
  - Stopping after solving $\nabla\mathcal{L} = \mathbf{0}$ without verifying whether the candidate is a minimum, maximum, or boundary/degenerate point.
  - Dropping the sign on constraints when reporting the physical sensitivity (shadow price).
  - Forgetting boundary checks ($x=0, y=0$) in closed-domain engineering problems.

---

## 5. References & Further Reading

1. **Stephen Boyd & Lieven Vandenberghe (Stanford / Cambridge Univ. Press)** — *Convex Optimization*. Official URL: https://web.stanford.edu/~boyd/cvxbook/
2. **MIT OpenCourseWare** — *18.02SC Multivariable Calculus* (Lagrange Multipliers). Official URL: https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/
3. **NPTEL / SWAYAM** — *Optimization Methods in Engineering*. Official URL: https://nptel.ac.in/
4. **OpenStax (Rice University)** — *Calculus Volume 3* (Section 4.8: Lagrange Multipliers). Official URL: https://openstax.org/details/books/calculus-volume-3
