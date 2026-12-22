# Process Equipment Design, Modeling/Simulation & Optimization (`NCT-322 / 324 / 326`)

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 3, Semester 6
> - **Subject:** `NCT-322` — Programme Elective-I Process Equipment Design Simulation Optimization
> - **Unit:** Unit 1 — Process Equipment Design Modeling and Optimization
> - **Topic:** Pressure-vessel/heat-exchanger/mass-transfer equipment design, ODE/PDE process modeling, and optimization methods
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

These three chemical-engineering electives equip LFT students to **size tannery/chemical recovery equipment (`NCT-322`)**, **predict dynamic unit performance numerically (`NCT-324`)**, and **minimize operating cost/energy (`NCT-326`)**.

| Elective Code | Core Scope | Governing Tools & Equations | Direct LFT / Tannery Application |
| :--- | :--- | :--- | :--- |
| **`NCT-322`** Equipment Design | Shells, heads, nozzles, flanges, heat exchangers (shell-and-tube), distillation/absorption towers | ASME Sec. VIII thin-wall stresses, LMTD, TEMA, tray/packing correlations | MEE evaporators, CRU reactors, steam boilers, acid-storage tanks |
| **`NCT-324`** Modeling & Simulation | Unsteady mass/energy balances, lumped vs. distributed models, ODE/PDE solvers | Euler, RK4, Newton-Raphson, finite differences, Aspen/MATLAB flowsheets | Batch drum exhaustion kinetics, dryer moisture profiles, ETP ASP dynamics |
| **`NCT-326`** Optimization | Linear Programming (LP), NLP, Lagrange/KKT, single/multi-variable search | Simplex, golden-section, gradient descent, Newton, Genetic Algorithms | Chrome/water cost minimization, blend formulation, MEE steam trade-offs |

```mermaid
flowchart LR
    A["Conservation Laws (Mass/Energy/Momentum)"] --> B["Mathematical Model (ODE / PDE / AE)"]
    B --> C["Simulation & Validation (NCT-324)"]
    C --> D["Objective & Constraints (NCT-326)"]
    D --> E["Optimal Operating / Design Point"]
    E --> F["Mechanical Sizing & Safety Margin (NCT-322)"]
```

**Design & Stability Pillars:**
- **Mechanical Sizing (`NCT-322`):** Compute minimum wall thickness from internal pressure plus **corrosion allowance ($C_A$)** (typically 1.5–3.0 mm for corrosive liquors) and **weld joint efficiency ($E$)**, rounding up to standard plate thickness.
- **Model Formulation (`NCT-324`):** Classify **independent variables** (time, position), **state variables** (concentration $C$, temperature $T$), and **degrees of freedom** ($N_{\text{DOF}} = N_{\text{vars}} - N_{\text{eqns}}$; exact solvable simulation requires $N_{\text{DOF}} = 0$).
- **Optimization (`NCT-326`):** Check **convexity** via first derivative ($\nabla f = 0$) and second derivative/Hessian positive definiteness ($H \succ 0$ for minimum). Optimal economic insulation thickness, pipe diameter, and recycle ratio balance **CapEx vs. OpEx**.

---

## 2. Standard Formulas, Values & Process Specs

- **ASME Cylindrical Vessel Wall Thickness (`NCT-322`, Circumferential Stress):**
  $$t = \frac{P R}{S E - 0.6 P} + C_A$$
  where $P$ = design pressure (MPa), $R$ = inner radius (mm), $S$ = allowable stress (MPa), $E$ = joint efficiency (0.70–1.0), and $C_A$ = corrosion allowance (mm).
- **Shell-and-Tube Heat Exchanger Sizing (`NCT-322`):**
  $$Q = U A F_t \Delta T_{\text{lm}}, \qquad \Delta T_{\text{lm}} = \frac{\Delta T_1 - \Delta T_2}{\ln(\Delta T_1 / \Delta T_2)}$$
- **Unsteady First-Order Batch Tannage / Decay Model (`NCT-324`):**
  $$V\frac{dC}{dt} = -k V C \implies C(t) = C_0 e^{-kt}$$
  Solved numerically via explicit Euler $y_{n+1} = y_n + h f(t_n, y_n)$ or 4th-order Runge-Kutta (`RK4`).
- **Economic Total Annual Cost Objective (`NCT-326`):**
  $$\min_x \ \text{TAC}(x) = C_{\text{cap}}(x)\cdot\text{CRF} + C_{\text{op}}(x)$$
  Constrained optimization via Lagrangian: $\mathcal{L}(x,\lambda) = f(x) + \sum \lambda_j g_j(x)$, applying Karush–Kuhn–Tucker (KKT) conditions for inequality constraints.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Cylindrical Pressure Tank Thickness (`NCT-322`)
Design an SS-316L cylindrical chrome-liquor storage vessel with inner radius $R = 900\text{ mm}$, design pressure $P = 0.8\text{ MPa}$, allowable stress $S = 138\text{ MPa}$, weld efficiency $E = 0.85$, and corrosion allowance $C_A = 2.0\text{ mm}$.

$$t = \frac{0.8 \times 900}{(138 \times 0.85) - (0.6 \times 0.8)} + 2.0 = \frac{720}{117.3 - 0.48} + 2.0 = 6.16 + 2.0 = \mathbf{8.16\text{ mm}}$$

Specify standard commercial plate thickness **$t = 10\text{ mm}$** (next available gauge $\ge 8.16\text{ mm}$).

### Worked Example 2 — Optimal Pipe Diameter Trade-Off (`NCT-326`)
Total annual cost (INR/yr) of a tannery pump line varies with inner diameter $D$ (m) as $C(D) = 45000\,D + \dfrac{180}{D^5}$. Find the optimal diameter minimizing total cost.

$$\frac{dC}{dD} = 45000 - \frac{900}{D^6} = 0 \implies D^6 = \frac{900}{45000} = 0.02 \implies D^* = (0.02)^{1/6} = \mathbf{0.521\text{ m}}$$

Check second derivative: $\frac{d^2 C}{dD^2} = +\frac{5400}{D^7} > 0$, confirming a strict global minimum.

### Practice Questions
1. Differentiate circumferential (hoop) stress from longitudinal stress in thin-walled cylinders and state why hoop stress governs wall thickness.
2. Outline the six-step procedure for formulating and validating a dynamic simulation model of a batch dyeing drum (`NCT-324`).
3. Contrast analytical KKT optimization with heuristic methods (e.g., Genetic Algorithms) for nonlinear, non-convex chemical plant flowsheets.
4. Explain the purpose of *LMTD correction factor* $F_t$ in multi-pass shell-and-tube heat exchangers and what happens if $F_t < 0.75$.

---

## 4. Quick Revision Summary

- **Design Margin:** Always compute *corroded minimum thickness* first, then add $C_A$ and round **up** to standard plate thickness.
- **Degrees of Freedom:** Check $N_{\text{DOF}} = 0$ before running a simulation; extra variables turn a simulation into an **optimization problem**.
- **Convexity Check:** Setting $\nabla f = 0$ only finds a *stationary point*—always verify the second derivative / Hessian sign.
- **Exam Pitfall:** Use **consistent units** (`MPa` with `mm` yields `N/mm²` correctly, since $1\text{ MPa} = 1\text{ N/mm}^2$); never mix bar with MPa directly.

---

## 5. References & Further Reading

- [Engineering LibreTexts — Process Control, Design & Optimization](https://eng.libretexts.org)
- [MIT OpenCourseWare — Chemical Process Modeling & Numerical Methods](https://ocw.mit.edu)
- [NPTEL — Process Equipment Design & Optimization Courses](https://nptel.ac.in)
- [WorldCat — Plant Design and Economics for Chemical Engineers](https://search.worldcat.org)
