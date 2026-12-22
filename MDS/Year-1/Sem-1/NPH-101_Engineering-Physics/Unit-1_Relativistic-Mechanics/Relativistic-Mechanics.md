# Relativistic Mechanics

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `NPH-101` — Engineering Physics
> - **Unit:** Unit 1 — Relativistic Mechanics
> - **Topic:** Relativistic Mechanics (Frames of Reference, Michelson–Morley Experiment, Einstein's Postulates, Lorentz Transformations, Time Dilation, Length Contraction, Relativistic Velocity Addition, Mass–Energy Equivalence)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Classical Newtonian mechanics works astonishingly well when speeds stay far below the speed of light ($v \ll c$). When particles inside accelerators, cosmic-ray muons entering the upper atmosphere, or GPS satellite clocks experience high velocities or tight precision budgets, Newtonian assumptions of *absolute time* and *universal ether* break down. **Special Relativity** rebuilds kinematics and dynamics on two simple experimental principles.

### Logical Architecture of Special Relativity

```mermaid
flowchart TD
    A["Michelson–Morley Null Result<br/>(No Luminiferous Ether)"] --> B["Einstein's Two Postulates<br/>1. Laws identical in inertial frames<br/>2. c invariant for all observers"]
    B --> C["Lorentz Transformations<br/>(Replacing Galilean)"]
    C --> D["Time Dilation<br/>t = γ t₀"]
    C --> E["Length Contraction<br/>L = L₀ / γ"]
    C --> F["Velocity Addition<br/>u' = (u − v)/(1 − uv/c²)"]
    C --> G["Relativistic Dynamics<br/>p = γ m₀ v, E² = p²c² + m₀²c⁴"]
```

- **Inertial Reference Frames:** Frames moving at constant velocity relative to one another (no net acceleration). Newton's first law holds in all inertial frames.
- **Michelson–Morley Outcome (1887):** Splitting a light beam along perpendicular arms of an interferometer and rotating the table produced **zero expected fringe shift**, eliminating the hypothesized stationary ether.
- **Relativity of Simultaneity:** Two separated events occurring at the same clock reading in one frame generally occur at *different* times in a moving frame.
- **Time Dilation & Length Contraction:** A moving clock ticks slower by factor $\gamma$, and a moving rod shrinks along its axis of motion by $1/\gamma$ (transverse dimensions remain unaffected!).
- **Mass–Energy Equivalence:** Energy and momentum fuse into a conserved four-vector. Rest mass $m_0$ itself stores immense energy $E_0 = m_0 c^2$—the basis of nuclear fission, fusion, and particle physics.

---

## 2. Standard Formulas, Derivations & Theorems

Define the dimensionless speed ratio $\beta = v/c$ and the **Lorentz factor**:
$$\gamma = \frac{1}{\sqrt{1 - v^2/c^2}} = \frac{1}{\sqrt{1 - \beta^2}} \ge 1$$

### 2.1 Lorentz Transformations (Frame $S'$ moves at $+v$ along $x$)
$$x' = \gamma(x - vt), \qquad y' = y, \qquad z' = z, \qquad t' = \gamma\!\left(t - \frac{vx}{c^2}\right)$$
Inverse transformation swaps $(x,t) \leftrightarrow (x',t')$ and replaces $v \to -v$. Notice how as $v/c \to 0$, $\gamma \to 1$ and these smoothly recover the Galilean equations.

### 2.2 Kinematic Consequences
- **Time Dilation** (proper time $\Delta t_0$ measured where the clock stays at rest):
  $$\Delta t = \gamma\,\Delta t_0$$
- **Length Contraction** (proper length $L_0$ measured in the rod's rest frame):
  $$L = \frac{L_0}{\gamma} = L_0\sqrt{1 - v^2/c^2}$$
- **Velocity Addition** (particle moving at $u_x$ in $S$):
  $$u_x' = \frac{u_x - v}{1 - \frac{u_x v}{c^2}}, \qquad u_x = \frac{u_x' + v}{1 + \frac{u_x' v}{c^2}}$$

### 2.3 Relativistic Momentum & Energy
- **Momentum:** $\mathbf{p} = \gamma m_0 \mathbf{v}$
- **Total Energy:** $E = \gamma m_0 c^2 = K + m_0 c^2$
- **Kinetic Energy:** $K = (\gamma - 1) m_0 c^2$
- **Energy–Momentum Invariant Relation:**
  $$E^2 = p^2 c^2 + (m_0 c^2)^2$$
  For massless photons ($m_0 = 0$), this simplifies immediately to $E = pc$.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Atmospheric Muon Survival
**Problem:** A cosmic-ray muon is created $10\,\text{km}$ above sea level and moves straight downward at $v = 0.995c$. Its proper mean lifetime is $\tau_0 = 2.2\,\mu\text{s}$. Compare the classical vs. relativistic travel distance before decay.

**Solution:**
1. Lorentz factor:
   $$\gamma = \frac{1}{\sqrt{1 - 0.995^2}} = \frac{1}{\sqrt{0.009975}} \approx 10.01$$
2. Classical distance (ignoring time dilation):
   $$d_{\text{cl}} = v \tau_0 = (0.995 \times 3\times 10^8)(2.2\times 10^{-6}) \approx 657\,\text{m}$$
   (Less than 7% of the altitude—classically almost none should arrive!)
3. Relativistic lab lifetime: $\tau = \gamma \tau_0 = 10.01 \times 2.2\,\mu\text{s} \approx 22.02\,\mu\text{s}$.
4. Relativistic travel distance: $d_{\text{rel}} = v\tau \approx 6.57\,\text{km}$, allowing a large fraction of muons to reach detectors on Earth's surface. *(In the muon's rest frame, the atmosphere itself is contracted to only $10/10.01 \approx 1.0\,\text{km}$!)*

### Worked Example 2 — Speed of an Electron Accelerated to 1 MeV Kinetic Energy
**Problem:** An electron ($m_0 c^2 = 0.511\,\text{MeV}$) acquires kinetic energy $K = 1.022\,\text{MeV}$. Find its speed $v$ as a fraction of $c$ and its momentum in $\text{MeV}/c$.

**Solution:**
1. Total energy: $E = K + m_0 c^2 = 1.022 + 0.511 = 1.533\,\text{MeV}$.
2. Lorentz factor: $\gamma = \frac{E}{m_0 c^2} = \frac{1.533}{0.511} = 3$.
3. Speed: $1 - \beta^2 = \frac{1}{\gamma^2} = \frac{1}{9} \implies \beta = \sqrt{\frac{8}{9}} = \frac{2\sqrt{2}}{3} \approx 0.9428 \implies v \approx 0.9428c$.
4. Momentum: $pc = \sqrt{E^2 - (m_0 c^2)^2} = 0.511\sqrt{9 - 1} = 0.511 \times 2\sqrt{2} \approx 1.445\,\text{MeV}$, so $p \approx 1.445\,\text{MeV}/c$.

### Practice Questions (Exam-Style)
1. Derive the expected fringe shift $\Delta N = \frac{2Lv^2}{\lambda c^2}$ in the Michelson–Morley interferometer when rotated by $90^\circ$.
2. Two spaceships approach Earth from opposite sides, each at $0.8c$ relative to Earth. Calculate their relative closing speed as measured by either pilot.
3. Show that the kinetic energy $K = (\gamma - 1)m_0 c^2$ reduces to $\frac{1}{2}m_0 v^2$ when $v \ll c$ using binomial expansion.
4. Determine the spacetime interval invariance: prove $x'^2 - c^2 t'^2 = x^2 - c^2 t^2$ from Lorentz transformations.

---

## 4. Quick Revision Summary

- **Proper vs Dilated:** Proper time $\Delta t_0$ is *always* the shortest time between two events (measured in the frame where both occur at the same spot). Proper length $L_0$ is *always* the longest length (rod at rest).
- **Speed Limit:** Relativistic velocity addition ensures no two sub-light speeds ever combine to exceed $c$.
- **Common Exam Pitfalls:**
  - Using $K = \frac{1}{2}mv^2$ for high-energy electrons/protons where $\gamma > 1.05$.
  - Forgetting that length contraction happens *only* along the direction of relative velocity ($y' = y$, $z' = z$).
  - Mixing up whether the observer sees $\Delta t = \gamma \Delta t_0$ or $\Delta t_0 / \gamma$.

---

## 5. References & Further Reading

1. **OpenStax (Rice University)** — Ling, Sanny, Moebs, *University Physics Volume 3* (Ch. 5: Relativity). Official URL: https://openstax.org/details/books/university-physics-volume-3
2. **MIT OpenCourseWare** — *8.033 / 8.20 Introduction to Special Relativity*. Official URL: https://ocw.mit.edu/
3. **Cambridge DAMTP** — David Tong, *Dynamics and Relativity*. Official URL: https://www.damtp.cam.ac.uk/user/tong/relativity.html
4. **NPTEL / SWAYAM** — *Special Theory of Relativity / Engineering Physics*. Official URL: https://nptel.ac.in/
