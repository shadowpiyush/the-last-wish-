# Classical Mechanics, Electricity & Magnetism, Waves & Optics

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Physics (`PHY`)
> - **Year / Semester:** Year 4, Semester 7
> - **Subject:** `NPH-411` — Programme Elective-II (Nonlinear Dynamics / Biophysics / Fiber Optics)
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Classical Mechanics, Electricity & Magnetism, Waves & Optics (Lagrangian/Hamiltonian, Maxwell, interference/diffraction)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Conceptual Map

This foundational sequence shifts physics from Newtonian force balancing to variational principles, relativistic field equations, and coherent wave phenomena. Exams emphasize generalized coordinates and cyclic symmetries (Noether's theorem), solving boundary-value problems via Laplace's equation, extracting Poynting energy flux from Maxwell's equations, and analyzing thin-film/grating interference and Fraunhofer diffraction patterns.

```mermaid
flowchart TD
    A["Variational Principle: Action S & Euler-Lagrange"] --> B["Noether Symmetries, Central Force & Rigid Bodies"]
    A --> C["Hamiltonian Dynamics, Poisson Brackets & Canonical Transforms"]
    D["Electrostatics & Magnetostatics: Boundary Value Problems"] --> E["Maxwell Equations, Potentials & Poynting Vector"]
    E --> F["EM Waves, Polarization & Fresnel Reflection"]
    F --> G["Physical Optics: Interference, Diffraction & Interferometers"]
```

| Pillar | Governing Formulation | High-Yield Exam Deliverable |
|---|---|---|
| **Lagrangian & Hamiltonian** | $L = T - V$, $H = \sum p_i\dot{q}_i - L$ | Normal modes, effective potential orbits, canonical invariance |
| **Static Fields** | $\nabla^2 \Phi = -\rho/\varepsilon_0$, method of images, multipoles | Induced surface charge, spherical harmonics, $\mathbf{D}/\mathbf{H}$ jumps |
| **Electrodynamics** | Maxwell equations + Lorentz force + Poynting $\mathbf{S}$ | Skin depth in conductors, wave polarization, Brewster angle |
| **Waves & Optics** | Huygens–Fresnel principle, optical path difference | Michelson/Fabry–Pérot finesse, grating resolving power |

## 2. Key Theorems, Governing Equations & Reference Tables

### Euler–Lagrange & Hamilton's Equations
From $\delta \int_{t_1}^{t_2} L(q,\dot{q},t)\,dt = 0$:

$$\frac{d}{dt}\!\left(\frac{\partial L}{\partial \dot{q}_i}\right) - \frac{\partial L}{\partial q_i} = 0, \qquad \dot{q}_i = \frac{\partial H}{\partial p_i}, \quad \dot{p}_i = -\frac{\partial H}{\partial q_i}$$

A cyclic coordinate ($\partial L/\partial q_k = 0$) immediately conserves its conjugate momentum $p_k = \partial L/\partial \dot{q}_k$.

### Maxwell's Equations (Differential Form, SI Units)

| Law | Equation | Key Boundary Condition (Interface $\hat{n}$) |
|---|---|---|
| **Gauss (Electric)** | $\nabla\cdot\mathbf{D} = \rho_f$ | $(D_2^\perp - D_1^\perp) = \sigma_f$ |
| **Gauss (Magnetic)** | $\nabla\cdot\mathbf{B} = 0$ | $B_2^\perp - B_1^\perp = 0$ |
| **Faraday** | $\nabla\times\mathbf{E} = -\partial\mathbf{B}/\partial t$ | $\mathbf{E}_2^\parallel - \mathbf{E}_1^\parallel = \mathbf{0}$ |
| **Ampère–Maxwell** | $\nabla\times\mathbf{H} = \mathbf{J}_f + \partial\mathbf{D}/\partial t$ | $\hat{n}\times(\mathbf{H}_2 - \mathbf{H}_1) = \mathbf{K}_f$ |

Poynting flux: $\mathbf{S} = \frac{1}{\mu_0}(\mathbf{E}\times\mathbf{B})$.

### Physical Optics Formulas
- **Single-slit Fraunhofer minima** (width $a$): $a\sin\theta = m\lambda$ ($m = \pm 1,\pm 2,\dots$).
- **Diffraction grating maxima** (spacing $d$, $N$ slits): $d\sin\theta = m\lambda$; resolving power $R = \lambda/\Delta\lambda = mN$.
- **Brewster angle** (no $p$-polarized reflection): $\tan\theta_B = n_2/n_1$.

## 3. Original Worked Examples

### Example 1: Lagrangian of a Bead Sliding on a Uniformly Rotating Wire Hoop
**Problem:** A bead of mass $m$ slides frictionlessly on a circular hoop of radius $R$ rotating about a vertical diameter with constant angular velocity $\omega$. Find the equation of motion and equilibrium condition.

**Solution:**
1. Choose polar angle $\theta$ measured from the bottom of the hoop. Velocity components yield $T = \frac{1}{2}m(R^2\dot{\theta}^2 + R^2\omega^2\sin^2\theta)$, and potential energy $V = -mgR\cos\theta$.
2. Lagrangian:
   $$L(\theta,\dot{\theta}) = \frac{1}{2}mR^2\dot{\theta}^2 + \frac{1}{2}mR^2\omega^2\sin^2\theta + mgR\cos\theta$$
3. Euler–Lagrange equation $\frac{d}{dt}(mR^2\dot{\theta}) = mR^2\omega^2\sin\theta\cos\theta - mgR\sin\theta$:
   $$\ddot{\theta} = \sin\theta\left(\omega^2\cos\theta - \frac{g}{R}\right)$$
4. Equilibria occur at $\theta = 0, \pi$, and (when **$\omega > \sqrt{g/R}$**) symmetrically at $\cos\theta_0 = \frac{g}{\omega^2 R}$. Beyond this critical frequency $\omega_c = \sqrt{g/R}$, $\theta = 0$ becomes unstable (pitchfork bifurcation).

### Example 2: Minimum Thickness of an Anti-Reflection Coating
**Problem:** Normal-incidence light of $\lambda_0 = 550\;\text{nm}$ hits glass ($n_g = 1.50$) coated with $\text{MgF}_2$ ($n_c = 1.38$) in air ($n_a = 1.00$). Find the minimum coating thickness $t$ for destructive interference of reflected light.

**Solution:**
1. Phase shifts upon reflection:
   - Air $\to$ coating ($1.00 \to 1.38$, denser): $\pi$ shift.
   - Coating $\to$ glass ($1.38 \to 1.50$, denser): $\pi$ shift.
2. Both interfaces experience identical $\pi$ shifts, so the net reflection phase difference is $0$; only the optical path difference $2n_c t$ contributes.
3. For destructive interference: $2n_c t = (m + \frac{1}{2})\lambda_0$. Taking $m = 0$:
   $$t_{\min} = \frac{\lambda_0}{4n_c} = \frac{550}{4(1.38)} \approx 99.6\;\text{nm}$$

## 4. Quick Revision Summary & Practice Questions

1. Show that the transformation $Q = \sqrt{2q}\cos p$, $P = \sqrt{2q}\sin p$ is canonical by verifying the fundamental Poisson bracket $\{Q, P\}_{q,p} = 1$.
2. A grounded conducting sphere of radius $R$ is placed near a point charge $q$ at distance $d > R$. Use the method of images to find the image charge, its location, and the total induced charge on the sphere.
3. Derive the dispersion relation and skin depth $\delta = \sqrt{2/(\mu\sigma\omega)}$ for a plane EM wave propagating inside a good conductor ($\sigma \gg \varepsilon\omega$).
4. Explain why the central spot of Newton's rings in reflected light is dark while in transmitted light it is bright, and derive the radius of the $m$-th dark ring.

## 5. References & Further Reading — Common Pitfalls & Open References

- **Confusing $H = T + V$:** $H$ equals total mechanical energy *only* when generalized coordinates do not depend explicitly on time (scleronomic constraints) and $V$ is velocity-independent.
- **Forgetting $\mathbf{D}$ vs $\mathbf{E}$ at dielectric boundaries:** Bound charge changes $\mathbf{E}^\perp$, whereas $\mathbf{D}^\perp$ is continuous when free surface charge $\sigma_f = 0$.
- **Thin-film phase-shift errors:** Always track the refractive-index step at *both* surfaces (`low->high` adds $\pi$; `high->low` adds $0$) before writing the constructive/destructive formula.
- **Mixing $a$ and $d$ in gratings:** Missing orders occur when a diffraction minimum ($a\sin\theta = p\lambda$) coincides with an interference maximum ($d\sin\theta = m\lambda$), i.e., $d/a = m/p$.

**Open References:**
- [Physics LibreTexts — Classical Mechanics & E&M](https://phys.libretexts.org/Bookshelves/Classical_Mechanics)
- [MIT OpenCourseWare — Electricity & Magnetism / Vibrations & Waves](https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/)
- [Cambridge DAMTP — Classical Dynamics & Electromagnetism](https://www.damtp.cam.ac.uk/user/tong/dynamics.html)
