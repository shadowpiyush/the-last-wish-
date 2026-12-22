# Conduction and Extended Surfaces

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `NCT-206` — Heat Transfer Operations
> - **Unit:** Unit 1 — Conduction and Extended Surfaces
> - **Topic:** Fourier's law, thermal resistance networks (slab/cylinder/sphere), critical radius of insulation, fin efficiency, lumped capacitance
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Conduction transfers thermal energy down a temperature gradient via lattice vibrations (phonons) and free-electron collisions in stationary solids or stagnant fluids. Steady 1D conduction maps cleanly onto an electrical **thermal resistance analogy** where temperature difference ($\Delta T$) drives heat rate ($q$) against series and parallel resistances ($R_{\text{th}}$).

**Critical Radius of Insulation:** Adding insulation to a *flat wall* always lowers heat loss. Around a thin *cylinder* or *sphere*, however, added insulation raises the conductive resistance while enlarging the outer surface area—which *reduces* external convective resistance. Below the critical radius ($r_c$), adding insulation paradoxically *increases* heat loss; above $r_c$, it reduces loss as expected.

**Extended Surfaces (Fins):** When external convection limits heat transfer (low $h$ in gases), projecting metallic fins boost effective surface area $A_s$. Because fin temperature decays away from the base, *fin efficiency* ($\eta_f$) compares actual fin heat transfer to an isothermal fin held at base temperature $T_b$.

**Unsteady Conduction & Lumped Capacitance:** When internal conductive resistance is negligible compared with external convective resistance ($Bi < 0.1$), the solid stays nearly spatially uniform in temperature and decays exponentially over time with thermal time constant $\tau$.

```mermaid
flowchart TD
    A["Conduction Modes"] --> B["Steady 1D (Resistance Analogy)"]
    A --> C["Extended Surfaces (Fins)"]
    A --> D["Transient Conduction"]
    B --> B1["Slab: L/(kA)"]
    B --> B2["Cylinder: ln(r2/r1)/(2 pi k L)"]
    B --> B3["Sphere: (r2-r1)/(4 pi k r1 r2)"]
    B2 --> E["Critical Radius r_c = k/h"]
    D --> D1["Bi < 0.1 -> Lumped Capacitance"]
    D --> D2["Bi >= 0.1 -> Heisler Charts / PDE"]
```

| Geometry | Conductive Resistance $R_{\text{cond}}$ | Critical Radius $r_c$ |
| :--- | :--- | :--- |
| Plane wall (thickness $L$, area $A$) | $\dfrac{L}{k A}$ | Not applicable |
| Hollow cylinder (length $L$, radii $r_1, r_2$) | $\dfrac{\ln(r_2/r_1)}{2\pi k L}$ | $\dfrac{k}{h}$ |
| Hollow sphere (radii $r_1, r_2$) | $\dfrac{r_2 - r_1}{4\pi k r_1 r_2}$ | $\dfrac{2k}{h}$ |

---

## 2. Standard Formulas & Governing Equations

- **Fourier's Law & General Heat Diffusion Equation (constant $k$):**
  $$q_x = -k A \frac{dT}{dx}, \qquad \nabla^2 T + \frac{\dot{q}_{\text{gen}}}{k} = \frac{1}{\alpha}\frac{\partial T}{\partial t}, \qquad \alpha = \frac{k}{\rho c_p}$$
- **Thermal Resistance Series Network:**
  $$q = \frac{\Delta T_{\text{total}}}{\sum R_{\text{th}}}, \qquad R_{\text{conv}} = \frac{1}{h A}$$
- **Uniform Straight Fin Parameters ($m = \sqrt{h P / (k A_c)}$):**
  - Insulated tip heat transfer: $q_f = \sqrt{h P k A_c}\,\theta_b \tanh(mL)$
  - Fin efficiency (insulated tip): $\eta_f = \dfrac{\tanh(mL)}{mL}$
  - Fin effectiveness: $\varepsilon_f = \dfrac{q_f}{h A_c \theta_b}$ (justifiable when $\varepsilon_f > 2$)
- **Biot Number & Lumped Capacitance Cooling ($L_c = V / A_s$):**
  $$Bi = \frac{h L_c}{k} < 0.1 \implies \frac{T(t) - T_\infty}{T_i - T_\infty} = \exp\!\left(-\frac{h A_s}{\rho c_p V}\,t\right) = e^{-t/\tau}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Critical Insulation Radius on a Steam Pipe
A steam pipe ($r_1 = 0.02\text{ m}$, surface $T_s = 120^\circ\text{C}$) sits in ambient air ($T_\infty = 20^\circ\text{C}$, $h = 8\text{ W/(m}^2\cdot\text{K)}$). It is insulated with a $10\text{ mm}$ layer ($r_2 = 0.03\text{ m}$, $k = 0.08\text{ W/(m}\cdot\text{K)}$). Determine $r_c$ and compare heat loss per meter with and without insulation.

**Solution:**
$$r_c = \frac{k}{h} = \frac{0.08}{8} = 0.01\text{ m} = 10\text{ mm}$$
Since $r_1 = 20\text{ mm} > r_c$, adding insulation immediately reduces heat loss.
- Bare pipe: $R_{\text{bare}} = \dfrac{1}{2\pi (0.02)(8)} = 0.9947\text{ K}\cdot\text{m/W} \implies q'_{\text{bare}} = \dfrac{100}{0.9947} = 100.5\text{ W/m}$
- Insulated pipe: $R_{\text{cond}} = \dfrac{\ln(0.03/0.02)}{2\pi(0.08)} = 0.8066$, $R_{\text{conv}} = \dfrac{1}{2\pi(0.03)(8)} = 0.6631$
$$q'_{\text{ins}} = \frac{100}{0.8066 + 0.6631} = 68.04\text{ W/m}$$

### Worked Example 2 — Quenching a Steel Sphere (Lumped Capacitance)
A steel sphere ($D = 0.04\text{ m}$, $\rho = 7800\text{ kg/m}^3$, $c_p = 460\text{ J/(kg}\cdot\text{K)}$, $k = 45\text{ W/(m}\cdot\text{K)}$) at $T_i = 450^\circ\text{C}$ is quenched in oil ($T_\infty = 50^\circ\text{C}$, $h = 150\text{ W/(m}^2\cdot\text{K)}$). Find the time required to cool to $100^\circ\text{C}$.

**Solution:** Characteristic length $L_c = R/3 = 0.02/3 = 0.00667\text{ m}$.
$$Bi = \frac{h L_c}{k} = \frac{150 \times 0.00667}{45} = 0.0222 < 0.1 \quad (\text{lumped model valid})$$
$$\tau = \frac{\rho c_p L_c}{h} = \frac{7800 \times 460 \times 0.00667}{150} = 159.5\text{ s}$$
$$\frac{100 - 50}{450 - 50} = 0.125 = e^{-t/159.5} \implies t = 159.5 \ln(8) = 331.6\text{ s} \approx 5.53\text{ min}$$

### Practice Questions
1. A composite furnace wall consists of $20\text{ cm}$ firebrick ($k = 1.1\text{ W/(m}\cdot\text{K)}$) and $10\text{ cm}$ insulating brick ($k = 0.15\text{ W/(m}\cdot\text{K)}$). Inner gas is at $1100^\circ\text{C}$ ($h_i = 40\text{ W/(m}^2\cdot\text{K)}$); ambient air is at $30^\circ\text{C}$ ($h_o = 10\text{ W/(m}^2\cdot\text{K)}$). Compute heat flux and interface temperature.
2. Explain physically why adding fins to the *water* side of a steam-to-water radiator yields far less benefit than adding them to the *air* side.
3. A pin fin ($D = 5\text{ mm}$, $L = 60\text{ mm}$, $k = 180\text{ W/(m}\cdot\text{K)}$) projects into air ($h = 40\text{ W/(m}^2\cdot\text{K)}$, $T_\infty = 25^\circ\text{C}$) from a base at $125^\circ\text{C}$. Assuming an insulated tip, compute $\eta_f$ and $q_f$.
4. A thin copper plate ($L = 6\text{ mm}$ thick) is cooled symmetrically on both faces. State the correct characteristic length $L_c$ for evaluating its Biot number.

---

## 4. Quick Revision Summary

- **Thermal diffusivity ($\alpha$):** Measures how rapidly temperature waves propagate relative to heat storage; high $k$ and low $\rho c_p$ yield fast thermal response.
- **Electrical insulation vs. steam pipes:** Thin copper wires are intentionally coated below $r_c$ to enhance cooling; industrial steam pipes are almost always wider than $r_c$.
- **Exam pitfalls:**
  - Using cylinder radius $R$ instead of $R/2$ (cylinder) or $R/3$ (sphere) for $L_c$ in Biot number checks.
  - Using fin efficiency ($\eta_f$) and fin effectiveness ($\varepsilon_f$) interchangeably.
  - Forgetting the factor of $2$ in the spherical critical radius ($r_c = 2k/h$ for spheres vs. $k/h$ for cylinders).
  - Confusing natural log $\ln$ with $\log_{10}$ in cylindrical resistance or lumped cooling time.

---

## 5. References & Further Reading

- [MIT OpenCourseWare — Heat Conduction & Transient Analysis](https://ocw.mit.edu)
- [Engineering LibreTexts — Heat Transfer: Conduction](https://eng.libretexts.org)
- [NPTEL — Conduction and Extended Surface Heat Transfer](https://nptel.ac.in)
- [National Digital Library of India (NDLI) — Process Heat Transfer](https://ndl.iitkgp.ac.in)
