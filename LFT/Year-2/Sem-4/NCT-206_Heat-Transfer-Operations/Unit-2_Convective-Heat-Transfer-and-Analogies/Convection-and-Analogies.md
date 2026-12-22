# Convective Heat Transfer and Dimensionless Analogies

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `NCT-206` — Heat Transfer Operations
> - **Unit:** Unit 2 — Convective Heat Transfer and Analogies
> - **Topic:** Nu, Re, Pr, Gr numbers, Dittus-Boelter correlation, Reynolds and Chilton-Colburn analogies, free vs. forced convection
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Convection couples bulk fluid motion with molecular conduction across a thin **thermal boundary layer** ($\delta_t$) adjacent to the solid surface. All design correlations organize experimental data using dimensionless groups derived from similarity analysis.

**Forced vs. Free (Natural) Convection:** In *forced convection*, pumps, fans, or blowers drive the flow, governed by Reynolds ($Re$) and Prandtl ($Pr$) numbers. In *free convection*, density gradients driven by temperature differences generate buoyancy currents, governed by Grashof ($Gr$) and Rayleigh ($Ra = Gr \cdot Pr$) numbers. Mixed convection occurs when $Gr/Re^2 \approx 1$; pure forced dominates for $Gr/Re^2 \ll 1$, and pure free dominates for $Gr/Re^2 \gg 1$.

**Prandtl Number Role:** $Pr = \nu/\alpha$ relates hydrodynamic boundary layer thickness $\delta$ to thermal boundary layer thickness $\delta_t$. Liquid metals ($Pr \ll 1$) diffuse heat much faster than momentum ($\delta_t \gg \delta$); gases ($Pr \approx 0.7$) have $\delta_t \approx \delta$; viscous oils ($Pr \gg 1$) confine temperature changes tightly near the wall ($\delta_t \ll \delta$).

**Momentum–Heat Transfer Analogies:** Because turbulent eddies transport both momentum and thermal energy by identical mixing mechanisms, the dimensionless heat transfer coefficient (Stanton number, $St$) correlates directly with the Fanning skin-friction factor ($f_F$). The **Reynolds analogy** holds strictly only for $Pr = 1$ with zero form drag; the **Chilton-Colburn analogy** extends it cleanly across $0.6 < Pr < 60$ via $Pr^{2/3}$.

```mermaid
flowchart LR
    A["Convective Heat Transfer"] --> B["Forced: Re & Pr"]
    A --> C["Free: Gr & Pr (Ra = Gr Pr)"]
    A --> D["Mixed: Gr / Re^2 ~ 1"]
    B --> B1["Internal Pipe: Dittus-Boelter / Sieder-Tate"]
    B --> B2["Analogies: Reynolds -> Chilton-Colburn"]
    C --> C1["Buoyancy-Driven Plumes (Vertical/Horizontal)"]
```

| Dimensionless Group | Formula | Physical Ratio |
| :--- | :--- | :--- |
| Nusselt ($Nu$) | $h L / k_f$ | Convective to conductive heat transfer across fluid layer |
| Reynolds ($Re$) | $\rho v L / \mu$ | Inertial to viscous forces |
| Prandtl ($Pr$) | $c_p \mu / k_f = \nu / \alpha$ | Momentum diffusivity to thermal diffusivity |
| Grashof ($Gr$) | $g \beta \Delta T L^3 / \nu^2$ | Buoyancy to viscous forces |
| Stanton ($St$) | $h / (\rho c_p v) = Nu / (Re\,Pr)$ | Wall heat flux to fluid thermal capacity flux |

---

## 2. Standard Formulas & Governing Equations

- **Newton's Law of Cooling:**
  $$q = h A_s (T_s - T_\infty)$$
- **Dittus-Boelter Equation (smooth tube, fully developed turbulent $Re_D > 10{,}000$, $0.6 \le Pr \le 160$, $L/D \ge 10$):**
  $$Nu_D = 0.023\,Re_D^{0.8}\,Pr^n \qquad (n = 0.4 \text{ heating},\; n = 0.3 \text{ cooling})$$
- **Sieder-Tate Correlation (accounts for wall-to-bulk viscosity gradient):**
  $$Nu_D = 0.027\,Re_D^{0.8}\,Pr^{1/3}\left(\frac{\mu_b}{\mu_w}\right)^{0.14}$$
- **Laminar Internal Tube Flow (fully developed, $Re_D < 2100$):**
  - Constant heat flux: $Nu_D = 4.36$
  - Constant wall temperature: $Nu_D = 3.66$
- **Reynolds & Chilton-Colburn Analogies:**
  $$\text{Reynolds } (Pr = 1): St = \frac{f_F}{2}, \qquad \text{Chilton-Colburn}: j_H = St\,Pr^{2/3} = \frac{f_F}{2}$$
- **Free Convection (general vertical plate form):**
  $$Nu_L = C (Gr_L Pr)^m \qquad (\beta = 1/T_f \text{ in K for ideal gases})$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Turbulent Tube Heating (Dittus-Boelter)
Water at bulk temperature $T_b = 40^\circ\text{C}$ ($\rho = 992\text{ kg/m}^3$, $\mu = 6.53 \times 10^{-4}\text{ Pa}\cdot\text{s}$, $k = 0.631\text{ W/(m}\cdot\text{K)}$, $Pr = 4.32$) flows at $v = 1.5\text{ m/s}$ through a heated smooth tube ($D = 0.025\text{ m}$). Estimate $h$.

**Solution:**
$$Re_D = \frac{992 \times 1.5 \times 0.025}{6.53 \times 10^{-4}} = 56{,}968 > 10{,}000 \quad (\text{turbulent})$$
Because the water is being *heated*, choose $n = 0.4$:
$$Nu_D = 0.023 (56{,}968)^{0.8} (4.32)^{0.4} = 0.023 \times 6376 \times 1.7955 = 263.3$$
$$h = \frac{Nu_D\,k}{D} = \frac{263.3 \times 0.631}{0.025} = 6646\text{ W/(m}^2\cdot\text{K)}$$

### Worked Example 2 — Chilton-Colburn Analogy in Pipe Flow
Air ($Pr = 0.71$, $c_p = 1005\text{ J/(kg}\cdot\text{K)}$, $\rho = 1.15\text{ kg/m}^3$) flows turbulently inside a smooth conduit at $v = 10\text{ m/s}$. Pressure-drop measurements yield a Fanning friction factor $f_F = 0.0052$. Estimate the convective coefficient $h$.

**Solution:**
$$Pr^{2/3} = (0.71)^{2/3} = 0.7958$$
$$St = \frac{f_F}{2\,Pr^{2/3}} = \frac{0.0052}{2 \times 0.7958} = 0.003267$$
$$h = St\,\rho c_p v = 0.003267 \times 1.15 \times 1005 \times 10 = 37.8\text{ W/(m}^2\cdot\text{K)}$$

### Practice Questions
1. Compare the relative thickness of hydrodynamic and thermal boundary layers for liquid sodium ($Pr \approx 0.005$), air ($Pr \approx 0.7$), and engine oil ($Pr \approx 1000$).
2. Evaluate $Nu_D$ and $h$ for water flowing in a $20\text{ mm}$ tube being *cooled* with $Re_D = 30{,}000$, $Pr = 5.4$, and $k = 0.61\text{ W/(m}\cdot\text{K)}$.
3. A vertical heated plate ($L = 0.8\text{ m}$) at $90^\circ\text{C}$ faces ambient air at $30^\circ\text{C}$. Compute the film temperature $T_f$, volumetric expansion coefficient $\beta$, and explain whether convection is free or forced if air drifts gently at $0.1\text{ m/s}$.
4. Explain why the Chilton-Colburn analogy breaks down for flow across a circular cylinder where severe pressure/form drag dominates skin friction.

---

## 4. Quick Revision Summary

- **Thermal conductivity in $Nu$ vs. $Bi$:** Both read $hL/k$, but $Nu$ uses the **fluid** conductivity $k_f$, whereas $Bi$ uses the **solid** conductivity $k_s$.
- **Film temperature:** External and free-convection fluid properties are evaluated at $T_f = (T_s + T_\infty)/2$; internal pipe correlations use bulk mean temperature $T_b$.
- **Exam pitfalls:**
  - Plugging the *Darcy* friction factor ($f_D = 4 f_F$) into Chilton-Colburn ($j_H = f_F/2 = f_D/8$), overshooting $h$ by $4\times$.
  - Mixing up $n = 0.4$ (fluid being heated) and $n = 0.3$ (fluid being cooled) in Dittus-Boelter.
  - Using Celsius instead of Kelvin for $\beta = 1/T_f$ in ideal-gas Grashof numbers.

---

## 5. References & Further Reading

- [Engineering LibreTexts — Convective Heat Transfer Correlations](https://eng.libretexts.org)
- [MIT OpenCourseWare — Boundary Layer Convection & Analogies](https://ocw.mit.edu)
- [NPTEL — Forced and Natural Convection](https://nptel.ac.in)
- [National Digital Library of India (NDLI) — Heat Transfer Operations](https://ndl.iitkgp.ac.in)
