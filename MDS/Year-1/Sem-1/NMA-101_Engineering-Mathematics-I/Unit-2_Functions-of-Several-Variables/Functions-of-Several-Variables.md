# Functions of Several Real Variables

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `NMA-101` — Engineering Mathematics-I
> - **Unit:** Unit 2 — Functions of Several Variables
> - **Topic:** Functions of Several Real Variables (Limits, Continuity, Partial Derivatives, Homogeneous Functions & Euler's Theorem, Total Differential, Chain Rule, Jacobians, Multivariable Taylor Expansion, Extrema)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Real engineering systems rarely depend on a single knob. Pressure depends on volume and temperature; beam deflection depends on load, span, and modulus; loss surfaces in machine learning depend on millions of weights. A function $z = f(x, y)$ (or $w = f(x_1, \ldots, x_n)$) generalizes single-variable calculus to multi-dimensional surfaces and scalar fields.

### Structural Map of Multivariable Differential Calculus

```mermaid
flowchart TD
    A["Scalar Field f(x, y, z)"] --> B["Partial Derivatives<br/>(One variable at a time)"]
    B --> C["Total Differential<br/>df = f_x dx + f_y dy"]
    B --> D["Euler's Theorem<br/>(Homogeneous Functions)"]
    B --> E["Jacobian Matrix &<br/>Determinant J"]
    B --> F["Multivariable Taylor<br/>& Hessian Matrix H"]
    F --> G["Local Maxima, Minima<br/>& Saddle Points"]
```

- **Path-Dependent Limits:** Unlike 1D (only left and right), a point $(a,b)$ in $\mathbb{R}^2$ can be approached along infinitely many curves. A limit fails to exist as soon as two distinct paths (e.g., $y=mx$ or $y=kx^2$) yield different values.
- **Partial Derivatives:** Freezing all inputs except one measures the slice slope parallel to a coordinate axis. Existence of partials alone does *not* force continuity—**differentiability** (smooth tangent plane approximation) is stronger.
- **Homogeneous Functions & Euler's Theorem:** When scaling every input by $t$ scales the output by $t^n$, Euler's theorem gives an instant linear relation among partial derivatives—widely used in thermodynamics and fluid scaling.
- **Jacobians:** The Jacobian determinant measures the local area/volume stretch factor during coordinate changes (such as Cartesian $\to$ polar, cylindrical, or spherical coordinates) and detects functional dependence.
- **Extrema via Second-Derivative Test:** Stationary points ($\nabla f = \mathbf{0}$) are classified using the Hessian matrix curvature test into local minima, local maxima, or saddle points.

---

## 2. Standard Formulas, Derivations & Theorems

### 2.1 Total Differential & Approximation

For differentiable $z = f(x, y)$:
$$dz = \frac{\partial f}{\partial x}\,dx + \frac{\partial f}{\partial y}\,dy$$
Relative error estimates propagate directly by taking $\ln f$ first when $f$ is a product/quotient of powers (logarithmic differentiation).

### 2.2 Chain Rule (Composite & Implicit)

If $u = f(x, y)$ with $x = x(r, s)$ and $y = y(r, s)$:
$$\frac{\partial u}{\partial r} = \frac{\partial u}{\partial x}\frac{\partial x}{\partial r} + \frac{\partial u}{\partial y}\frac{\partial y}{\partial r}$$
For an implicit relation $F(x, y) = 0$ with $F_y \neq 0$:
$$\frac{dy}{dx} = -\frac{F_x}{F_y}$$

### 2.3 Euler's Theorem on Homogeneous Functions

If $u(tx, ty) = t^n u(x, y)$ for all $t > 0$ (degree $n$), then:
1. **First-order:** $x \frac{\partial u}{\partial x} + y \frac{\partial u}{\partial y} = n u$
2. **Second-order:** $x^2 \frac{\partial^2 u}{\partial x^2} + 2xy \frac{\partial^2 u}{\partial x \partial y} + y^2 \frac{\partial^2 u}{\partial y^2} = n(n - 1) u$

### 2.4 Jacobians & Coordinate Change

For $u = u(x, y)$ and $v = v(x, y)$:
$$J = \frac{\partial(u, v)}{\partial(x, y)} = \begin{vmatrix} u_x & u_y \\ v_x & v_y \end{vmatrix}$$
- **Chain property:** $\frac{\partial(u, v)}{\partial(r, s)} = \frac{\partial(u, v)}{\partial(x, y)} \cdot \frac{\partial(x, y)}{\partial(r, s)}$
- **Inverse property:** $\frac{\partial(u, v)}{\partial(x, y)} \cdot \frac{\partial(x, y)}{\partial(u, v)} = 1$
- **Polar / Cylindrical / Spherical scaling factors:** $dx\,dy = r\,dr\,d\theta$, $dx\,dy\,dz = r\,dr\,d\theta\,dz$, and $dx\,dy\,dz = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$.

### 2.5 Second-Derivative Classification (Two Variables)

At a stationary point $(a, b)$ where $f_x = 0$ and $f_y = 0$, compute $r = f_{xx}(a,b)$, $s = f_{xy}(a,b)$, $t = f_{yy}(a,b)$, and discriminant $\Delta = rt - s^2$:
- $\Delta > 0,\ r > 0$: **Local minimum**
- $\Delta > 0,\ r < 0$: **Local maximum**
- $\Delta < 0$: **Saddle point**
- $\Delta = 0$: **Inconclusive** (inspect higher terms or directional slices)

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Euler's Theorem on a Non-Obvious Function
**Problem:** Given $u = \sin^{-1}\!\left(\frac{x^{1/2} + y^{1/2}}{x^{1/4} + y^{1/4}}\right)$, show that $x u_x + y u_y = \frac{1}{4}\tan u$.

**Solution:**
1. Let $v = \sin u = \frac{x^{1/2} + y^{1/2}}{x^{1/4} + y^{1/4}}$.
2. Test homogeneity of $v$:
   $$v(tx, ty) = \frac{t^{1/2}(x^{1/2} + y^{1/2})}{t^{1/4}(x^{1/4} + y^{1/4})} = t^{1/4} v(x, y)$$
   So $v$ is homogeneous of degree $n = \frac{1}{4}$.
3. By Euler's theorem on $v$:
   $$x \frac{\partial v}{\partial x} + y \frac{\partial v}{\partial y} = \frac{1}{4} v$$
4. Substitute $v = \sin u \Rightarrow \frac{\partial v}{\partial x} = \cos u \frac{\partial u}{\partial x}$ and $\frac{\partial v}{\partial y} = \cos u \frac{\partial u}{\partial y}$:
   $$\cos u \left(x u_x + y u_y\right) = \frac{1}{4}\sin u \implies x u_x + y u_y = \frac{1}{4}\tan u$$

### Worked Example 2 — Stationary Point Classification
**Problem:** Locate and classify all stationary points of $f(x, y) = x^3 + y^3 - 3x - 12y + 20$.

**Solution:**
1. First partials set to zero:
   - $f_x = 3x^2 - 3 = 0 \implies x = \pm 1$
   - $f_y = 3y^2 - 12 = 0 \implies y = \pm 2$
   Four stationary points: $(1, 2), (1, -2), (-1, 2), (-1, -2)$.
2. Second partials: $r = f_{xx} = 6x$, $s = f_{xy} = 0$, $t = f_{yy} = 6y$, so $\Delta = 36xy$.
3. Classify each point:
   - $(1, 2)$: $\Delta = 72 > 0,\ r = 6 > 0 \implies$ **Local minimum**, value $f(1,2) = 2$.
   - $(-1, -2)$: $\Delta = 72 > 0,\ r = -6 < 0 \implies$ **Local maximum**, value $f(-1,-2) = 38$.
   - $(1, -2)$ and $(-1, 2)$: $\Delta = -72 < 0 \implies$ **Saddle points**.

### Practice Questions (Exam-Style)
1. Test whether $\lim_{(x,y)\to(0,0)} \frac{x^2 y}{x^4 + y^2}$ exists using both straight lines and parabolic paths.
2. Compute $\frac{\partial(x,y,z)}{\partial(\rho,\phi,\theta)}$ for spherical coordinates $x = \rho\sin\phi\cos\theta$, $y = \rho\sin\phi\sin\theta$, $z = \rho\cos\phi$.
3. If the period $T = 2\pi\sqrt{L/g}$ is measured with $+1\%$ error in $L$ and $-0.5\%$ error in $g$, estimate the percentage error in $T$.
4. Expand $f(x, y) = e^x \cos y$ up to degree 2 around $(0, 0)$.

---

## 4. Quick Revision Summary

- **Clairaut's Symmetry:** When second-order mixed partials are continuous, $f_{xy} = f_{yx}$.
- **Euler Trick:** When a transcendental function (like $\tan^{-1}$, $\sin^{-1}$, $\ln$) wraps a homogeneous expression, apply Euler's theorem to the *inner* function first.
- **Common Exam Pitfalls:**
  - Concluding a 2D limit exists merely because limits along $y = mx$ match—always test nonlinear curves like $y = kx^2$!
  - Mixing up the sign of the discriminant: remember $\Delta = f_{xx}f_{yy} - (f_{xy})^2$, *minus* the squared mixed term.
  - Using $dx\,dy = dr\,d\theta$ without multiplying by the Jacobian factor $r$.

---

## 5. References & Further Reading

1. **OpenStax (Rice University)** — Gilbert Strang & Edwin "Jed" Herman, *Calculus Volume 3*. Official URL: https://openstax.org/details/books/calculus-volume-3
2. **MIT OpenCourseWare** — *18.02SC Multivariable Calculus*. Official URL: https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/
3. **NPTEL / SWAYAM** — *Multivariable Calculus for Engineers*. Official URL: https://nptel.ac.in/
4. **Mathematics LibreTexts** — *Multivariable Calculus*. Official URL: https://math.libretexts.org/
