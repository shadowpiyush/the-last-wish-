# Boundary-Value Problems

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `DMA403` — Mathematics-II
> - **Unit:** Unit 5 — Boundary-Value Problems
> - **Topic:** Separation of variables, 1D wave equation, 1D heat equation, 2D Laplace equation in Cartesian coordinates
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Canonical linear boundary-value problems (BVPs) describe how waves travel, heat diffuses, and steady potentials settle inside bounded geometries. The **separation of variables** method assumes a product solution $u(x,t) = X(x)T(t)$ (or $X(x)Y(y)$), splitting one PDE into two decoupled ODEs joined by a separation constant $\lambda$.

Why is the separation constant chosen to be **negative** ($\lambda = -p^2$) along bounded oscillating or homogeneous Dirichlet directions? Because only $\lambda < 0$ yields sines and cosines capable of vanishing at two distinct boundary points ($x=0$ and $x=L$) without collapsing trivially to zero. Once the eigenvalues $p_n = n\pi/L$ and eigenfunctions are locked in, superposition builds an infinite series whose unknown amplitudes are matched to the initial condition or non-homogeneous boundary face using a **Fourier half-range series**.

```mermaid
flowchart TD
    A["PDE + Homogeneous BCs + IC / Inhomogeneous Face"] --> B["Assume u = X(x)T(t) (or X(x)Y(y))"]
    B --> C["Decouple into ODEs with constant lambda"]
    C --> D["Apply Homogeneous BCs -> Pick Oscillatory Mode (lambda = -p^2)"]
    D --> E["Eigenvalues p_n = n*pi/L -> Series Superposition"]
    E --> F["Match IC / Final Face via Fourier Coefficients"]
```

| Physical System | Governing PDE | Bounded Mode | Temporal / Secondary Mode |
| :--- | :--- | :--- | :--- |
| 1D Vibrating String | $u_{tt} = c^2 u_{xx}$ | $\sin(n\pi x/L)$ (fixed ends) | $A_n\cos(n\pi ct/L) + B_n\sin(n\pi ct/L)$ |
| 1D Heat Conduction | $u_t = \alpha^2 u_{xx}$ | $\sin(n\pi x/L)$ (0°C ends) or $\cos(n\pi x/L)$ (insulated) | $e^{-\alpha^2 n^2 \pi^2 t / L^2}$ |
| 2D Steady Temperature | $u_{xx} + u_{yy} = 0$ | $\sin(n\pi x/L)$ (zero sides) | $\sinh(n\pi y/L)$ or $e^{-n\pi y/L}$ |

---

## 2. Standard Formulas, Models & Code

- **1D Wave Equation (ends fixed $u(0,t)=u(L,t)=0$, initial shape $f(x)$, initial velocity $g(x)$):**
  $$u(x,t) = \sum_{n=1}^{\infty}\left[A_n\cos\!\left(\frac{n\pi c t}{L}\right) + B_n\sin\!\left(\frac{n\pi c t}{L}\right)\right]\sin\!\left(\frac{n\pi x}{L}\right)$$
  $$A_n = \frac{2}{L}\int_0^L f(x)\sin\!\left(\frac{n\pi x}{L}\right)dx, \qquad B_n = \frac{2}{n\pi c}\int_0^L g(x)\sin\!\left(\frac{n\pi x}{L}\right)dx$$
- **d'Alembert Solution (infinite string, $u(x,0)=f(x), u_t(x,0)=g(x)$):**
  $$u(x,t) = \frac{f(x+ct) + f(x-ct)}{2} + \frac{1}{2c}\int_{x-ct}^{x+ct} g(s)\,ds$$
- **1D Heat Equation (zero ends $u(0,t)=u(L,t)=0$, initial profile $f(x)$):**
  $$u(x,t) = \sum_{n=1}^{\infty} b_n\,\sin\!\left(\frac{n\pi x}{L}\right)e^{-\alpha^2 n^2 \pi^2 t / L^2}, \qquad b_n = \frac{2}{L}\int_0^L f(x)\sin\!\left(\frac{n\pi x}{L}\right)dx$$
  If both ends are **non-zero** constants $T_1, T_2$, split $u(x,t) = u_{\text{steady}}(x) + v(x,t)$ where $u_{\text{steady}}(x) = T_1 + \frac{T_2 - T_1}{L}x$ and $v$ satisfies homogeneous ends.
- **2D Laplace Equation on Rectangle $[0,a]\times[0,b]$ ($u=0$ on $x=0, x=a, y=0$; $u(x,b)=f(x)$):**
  $$u(x,y) = \sum_{n=1}^{\infty} c_n \sin\!\left(\frac{n\pi x}{a}\right)\sinh\!\left(\frac{n\pi y}{a}\right), \qquad c_n = \frac{2}{a\sinh(n\pi b/a)}\int_0^a f(x)\sin\!\left(\frac{n\pi x}{a}\right)dx$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — 1D Heat Rod with Sinusoidal Initial Temperature
Solve $u_t = \alpha^2 u_{xx}$ on $0 < x < L$ with $u(0,t)=u(L,t)=0$ and $u(x,0) = T_0 \sin\!\left(\dfrac{\pi x}{L}\right) + 5\sin\!\left(\dfrac{3\pi x}{L}\right)$.

1. Because the boundary conditions are homogeneous Dirichlet, the modal solution is $u(x,t) = \sum_{n=1}^\infty b_n \sin(n\pi x/L) e^{-\alpha^2 n^2 \pi^2 t/L^2}$.
2. Match $t=0$: by orthogonality (no integration needed!), $b_1 = T_0$, $b_3 = 5$, and all other $b_n = 0$.
3. Complete solution:
   $$u(x,t) = T_0 \sin\!\left(\frac{\pi x}{L}\right)e^{-\alpha^2\pi^2 t/L^2} + 5\sin\!\left(\frac{3\pi x}{L}\right)e^{-9\alpha^2\pi^2 t/L^2}$$
   Notice the third harmonic decays $9\times$ faster than the fundamental mode!

### Worked Example 2 — Semi-Infinite Plate (2D Laplace)
Find steady temperature $u(x,y)$ in the strip $0 < x < \pi, y > 0$ with $u(0,y)=u(\pi,y)=0$, $u(x,y)\to 0$ as $y\to\infty$, and $u(x,0) = 100$.

1. Boundedness as $y\to\infty$ discards $e^{+ny}$ and retains $e^{-ny}$, giving $u(x,y) = \sum_{n=1}^\infty b_n \sin(nx)e^{-ny}$.
2. Half-range sine coefficients for $f(x)=100$ on $(0,\pi)$:
   $$b_n = \frac{2}{\pi}\int_0^\pi 100\sin(nx)\,dx = \frac{200}{n\pi}[1 - (-1)^n] = \begin{cases} 400/(n\pi), & n\text{ odd} \\ 0, & n\text{ even}\end{cases}$$
3. Solution: $u(x,y) = \dfrac{400}{\pi}\sum_{k=0}^\infty \dfrac{1}{2k+1}\sin\!\big((2k+1)x\big)e^{-(2k+1)y}$.

### Practice Questions
1. A tightly stretched string of length $L$ is released from rest with initial shape $u(x,0) = k x(L-x)$. Find $u(x,t)$.
2. Solve the heat equation $u_t = \alpha^2 u_{xx}$ on $0<x<L$ with **insulated** ends $u_x(0,t)=u_x(L,t)=0$ and $u(x,0)=x$.
3. A rod of length 10 cm has ends held at $10^\circ\text{C}$ and $50^\circ\text{C}$ initially, then the ends are changed to $0^\circ\text{C}$ and $20^\circ\text{C}$. Formulate the steady + transient split and write $v(x,0)$.
4. Derive $u(x,y)$ for a square plate $0\le x,y\le \pi$ with three zero edges and $u(x,\pi) = \sin x$.

---

## 4. Quick Revision Summary

- Never forget to subtract the **steady-state profile** first when heat rod boundaries are non-zero; separation of variables only works directly on homogeneous BCs.
- For **insulated** ends ($u_x = 0$), include the $n=0$ constant term $a_0/2$ (the spatial average temperature, which persists forever as $t\to\infty$).
- In the 2D Laplace equation on a **semi-infinite** strip ($y\to\infty$), use $e^{-n\pi y/a}$; on a **finite** rectangle ($0\le y\le b$), use $\sinh(n\pi y/a)$ to enforce $u(x,0)=0$ automatically.
- For the wave equation with initial velocity $g(x)$, don't forget the factor $\frac{1}{n\pi c}$ inside $B_n$!
- When the initial condition is already a finite sum of sines or cosines, read off the Fourier coefficients directly by inspection to save exam time.

---

## 5. References & Further Reading

- MIT OpenCourseWare, *18.03 / 18.152 PDEs & Separation of Variables*: https://ocw.mit.edu/courses/18-03-differential-equations-spring-2010/
- Mathematics LibreTexts, *Partial Differential Equations & BVPs*: https://math.libretexts.org/Bookshelves/Differential_Equations
- NPTEL, *Engineering Mathematics — Boundary Value Problems*: https://nptel.ac.in/
- National Digital Library of India (NDLI): https://ndl.iitkgp.ac.in/
