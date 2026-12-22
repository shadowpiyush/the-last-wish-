# Fluid Kinematics and Dynamics

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NCT-201` — Fluid Mechanics and Mechanical Operation
> - **Unit:** Unit 2 — Fluid Kinematics and Dynamics
> - **Topic:** Lagrangian/Eulerian views, continuity, stream and velocity potential functions, Euler and Bernoulli equations, momentum equation
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Kinematics describes *how* a fluid moves (velocity, acceleration, rotation) without invoking forces; dynamics couples those motions to pressure, gravity, and viscous stresses.

**Lagrangian vs. Eulerian Descriptions:** The Lagrangian view tags individual fluid parcels and tracks their position $\mathbf{r}(t)$ over time. Engineering analysis overwhelmingly prefers the Eulerian view, which monitors a fixed spatial field $\mathbf{V}(x, y, z, t)$ passing through a control volume (CV). Local acceleration ($\partial \mathbf{V}/\partial t$) reflects unsteadiness; convective acceleration ($(\mathbf{V}\cdot\nabla)\mathbf{V}$) reflects spatial speed changes such as flow entering a nozzle.

**Stream Function ($\psi$) and Velocity Potential ($\phi$):** For steady 2D incompressible flow, $\psi$ automatically satisfies continuity, and lines of constant $\psi$ are streamlines. If the flow is additionally *irrotational* ($\nabla \times \mathbf{V} = \mathbf{0}$), a scalar potential $\phi$ exists satisfying Laplace's equation. Equipotential lines and streamlines intersect orthogonally, forming a flow net.

**Euler, Bernoulli, and Integral Momentum:** Euler's equation applies Newton's second law to an inviscid fluid parcel. Integrating along a streamline for steady, incompressible, frictionless flow yields Bernoulli's energy-head balance (pressure + kinetic + elevation head = constant). When external support forces (bends, vanes, nozzles) or sudden shocks occur, energy may dissipate, making the integral linear-momentum equation the reliable tool.

```mermaid
flowchart LR
    A["Control Volume Analysis"] --> B["Mass Balance: Continuity"]
    A --> C["Momentum Balance: F = m_dot (V_out - V_in)"]
    A --> D["Force Along Streamline: Euler Eq."]
    D -->|"Steady, Incompressible, Inviscid"| E["Bernoulli Equation"]
    B --> F["2D Flow Net: psi & phi orthogonal"]
```

| Function | Existence Condition | Defining PDE | Velocity Relation (2D Cartesian) |
| :--- | :--- | :--- | :--- |
| Stream function $\psi$ | 2D incompressible | Always satisfies continuity | $u = \frac{\partial \psi}{\partial y},\; v = -\frac{\partial \psi}{\partial x}$ |
| Velocity potential $\phi$ | Irrotational ($\omega_z = 0$) | $\nabla^2 \phi = 0$ (if incompressible) | $u = \frac{\partial \phi}{\partial x},\; v = \frac{\partial \phi}{\partial y}$ |

---

## 2. Standard Formulas & Governing Equations

- **Continuity Equation (3D Differential & 1D Steady Duct):**
  $$\frac{\partial \rho}{\partial t} + \nabla \cdot (\rho \mathbf{V}) = 0, \qquad \rho_1 A_1 v_1 = \rho_2 A_2 v_2$$
- **Material (Total) Acceleration:**
  $$\mathbf{a} = \frac{\partial \mathbf{V}}{\partial t} + (\mathbf{V} \cdot \nabla)\mathbf{V}$$
- **Vorticity / Irrotationality (2D):**
  $$\omega_z = \frac{\partial v}{\partial x} - \frac{\partial u}{\partial y} = 0$$
- **Euler Equation (along streamline $s$) & Bernoulli Equation:**
  $$\frac{1}{\rho}\frac{\partial P}{\partial s} + g\frac{\partial z}{\partial s} + v\frac{\partial v}{\partial s} = 0 \implies \frac{P_1}{\rho g} + \frac{v_1^2}{2g} + z_1 = \frac{P_2}{\rho g} + \frac{v_2^2}{2g} + z_2$$
- **Steady Linear Momentum Equation (Control Volume):**
  $$\sum \mathbf{F} = \dot{m}(\mathbf{V}_{\text{out}} - \mathbf{V}_{\text{in}})$$
  (where $\sum \mathbf{F}$ includes pressure forces at inlets/outlets, body weight, and reaction force exerted by solid walls on the fluid).

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Bernoulli Pressure Drop in a Horizontal Reducer
Water ($\rho = 1000\text{ kg/m}^3$) flows steadily at $Q = 0.04\text{ m}^3\text{/s}$ through a smooth horizontal pipe tapering from $D_1 = 0.20\text{ m}$ to $D_2 = 0.10\text{ m}$. Neglecting friction, determine the pressure drop $P_1 - P_2$.

**Solution:**
$$A_1 = \frac{\pi (0.20)^2}{4} = 0.03142\text{ m}^2, \qquad v_1 = \frac{0.04}{0.03142} = 1.273\text{ m/s}$$
$$A_2 = \frac{\pi (0.10)^2}{4} = 0.007854\text{ m}^2, \qquad v_2 = \frac{0.04}{0.007854} = 5.093\text{ m/s}$$
Applying Bernoulli with $z_1 = z_2$:
$$P_1 - P_2 = \frac{\rho}{2}(v_2^2 - v_1^2) = 500 \times (5.093^2 - 1.273^2) = 500 \times 24.32 = 12{,}160\text{ Pa} \approx 12.16\text{ kPa}$$

### Worked Example 2 — Thrust on a 90° Horizontal Pipe Bend
Water flows at $Q = 0.05\text{ m}^3\text{/s}$ through a uniform horizontal $90^\circ$ bend of diameter $D = 0.15\text{ m}$. The inlet enters in the $+x$ direction and exits in the $+y$ direction at gauge pressure $P_1 = P_2 = 120\text{ kPa}$. Find the magnitude of the anchoring force needed on the bend.

**Solution:**
$$A = \frac{\pi (0.15)^2}{4} = 0.01767\text{ m}^2, \qquad v = \frac{0.05}{0.01767} = 2.829\text{ m/s}$$
$$\dot{m} v = 1000 \times 0.05 \times 2.829 = 141.5\text{ N}, \qquad P A = 120{,}000 \times 0.01767 = 2120.6\text{ N}$$
Taking reaction force components $(R_x, R_y)$ exerted *by the bend on the fluid*:
- $x$-direction: $P_1 A + R_x = \dot{m}(0 - v) \implies R_x = -2120.6 - 141.5 = -2262.1\text{ N}$
- $y$-direction: $-P_2 A + R_y = \dot{m}(v - 0) \implies R_y = 2120.6 + 141.5 = +2262.1\text{ N}$

By Newton's third law, the fluid pushes the bend with $F_x = +2262.1\text{ N}$, $F_y = -2262.1\text{ N}$, giving resultant magnitude:
$$F_R = 2262.1\sqrt{2} = 3199\text{ N} \approx 3.20\text{ kN}$$

### Practice Questions
1. Given the 2D velocity field $u = 2xy$ and $v = -y^2$, check if the flow is incompressible and irrotational. Determine the stream function $\psi(x,y)$.
2. Explain the difference between streamlines, pathlines, and streaklines. Under what condition do all three coincide?
3. A siphon draws water from a tank to an exit $4.0\text{ m}$ below the tank surface, with its highest bend $1.8\text{ m}$ above the surface. Assuming frictionless flow, find the exit velocity and gauge pressure at the crest.
4. A horizontal jet of water ($D = 0.04\text{ m}$, $v = 18\text{ m/s}$) strikes a stationary vertical flat plate normally and splashes radially. Compute the horizontal force required to hold the plate stationary.

---

## 4. Quick Revision Summary

- **Sign convention for $\psi$:** Always verify your course sign convention ($u = +\partial\psi/\partial y$ vs. $-\partial\psi/\partial y$); both satisfy continuity, but vorticity signs flip consistently.
- **Bernoulli restrictions:** Valid only for *steady, incompressible, inviscid* flow *along a single streamline* with no shaft work or heat addition.
- **Exam pitfalls:**
  - Applying Bernoulli directly across a hydraulic jump, sudden expansion, or pump without adding head-loss ($h_L$) or pump-head ($h_p$) terms.
  - Omitting the static pressure forces $P_1 A_1$ and $P_2 A_2$ in pipe-bend momentum balances (using gauge pressure is essential because atmospheric pressure cancels over the closed surface).
  - Confusing convective acceleration with unsteadiness in converging nozzles.

---

## 5. References & Further Reading

- [MIT OpenCourseWare — Fluid Kinematics & Bernoulli's Principle](https://ocw.mit.edu)
- [Engineering LibreTexts — Conservation Laws in Fluid Flow](https://eng.libretexts.org)
- [NPTEL — Fluid Mechanics: Dynamics & Potential Flow](https://nptel.ac.in)
- [OpenStax — University Physics Vol. 1: Fluid Dynamics](https://openstax.org)
