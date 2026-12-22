# Diffusion and Mass Transfer Coefficients

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NCT-307` — Mass Transfer Operations
> - **Unit:** Unit 1 — Diffusion and Mass Transfer Coefficients
> - **Topic:** Fick's law, equimolar counter-diffusion vs. stagnant film, film/penetration/surface-renewal theories, two-film resistance model
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Molecular diffusion drives chemical species down a concentration gradient ($dc_A/dz$) whenever thermal molecular agitation occurs, even inside completely quiescent media. In flowing equipment, bulk advection combines with diffusion and is captured by convective mass transfer coefficients ($k_c, k_y, k_x$).

**Two Canonical Steady-State Cases:**
1. **Equimolar Counter-Diffusion (EMD):** Total molar flux cancels ($N_A + N_B = 0$), typical of binary distillation with equal latent heats. Flux varies linearly with concentration drop across the film.
2. **Diffusion Through a Stagnant Film ($N_B = 0$):** Only component A crosses the boundary (typical of gas absorption, evaporation, or drying). Bulk drift accelerates transport by the factor $1/y_{BM}$, raising $N_A$ above the EMD prediction.

**Interfacial Mass Transfer Theories:** Engineers model the dependency of $k_c$ on diffusivity $D_{AB}$ through three physical pictures: *film theory* (steady stagnant boundary layer), *penetration theory* (Higbie, unsteady contact of identical eddy exposure times $t_c$), and *surface-renewal theory* (Danckwerts, exponential distribution of eddy residence times with renewal rate $s$).

**Two-Film Resistance Model (Whitman):** At a gas–liquid interface, phase equilibrium holds instantaneously ($y_{Ai} = m x_{Ai}$), and total mass transfer resistance equals the **sum** of gas-film and liquid-film resistances in series. Very soluble gases (e.g., $\text{NH}_3$ in water, low $m$) are *gas-film controlled*; sparingly soluble gases (e.g., $\text{O}_2$ in water, high $m$) are *liquid-film controlled*.

```mermaid
flowchart LR
    A["Bulk Gas (y_A)"] -->|"Gas Film: 1/k_y"| B["Interface (y_Ai = m x_Ai)"]
    B -->|"Liquid Film: m/k_x"| C["Bulk Liquid (x_A)"]
    D["Diffusivity Scaling"] --> D1["Film: k_c ~ D_AB^1.0"]
    D --> D2["Penetration / Renewal: k_c ~ D_AB^0.5"]
```

| Theory | Physical Mechanism | $k_c$ Formula | Scaling with $D_{AB}$ |
| :--- | :--- | :--- | :--- |
| Two-film (Whitman) | Steady molecular diffusion through stagnant thickness $\delta$ | $D_{AB} / \delta$ | $D_{AB}^{1.0}$ |
| Penetration (Higbie) | Unsteady diffusion for constant contact time $t_c$ | $2\sqrt{D_{AB}/(\pi t_c)}$ | $D_{AB}^{0.5}$ |
| Surface renewal (Danckwerts) | Random eddy replacement at mean rate $s$ | $\sqrt{D_{AB}\,s}$ | $D_{AB}^{0.5}$ |

---

## 2. Standard Formulas & Governing Equations

- **Fick's First Law (total molar flux relative to stationary axes):**
  $$N_A = J_A + y_A(N_A + N_B) = -c D_{AB}\frac{dy_A}{dz} + y_A(N_A + N_B)$$
- **Steady-State Integrated Fluxes (ideal gas, $c = P/(RT)$):**
  - Equimolar counter-diffusion ($N_B = -N_A$): $N_A = \dfrac{D_{AB}\,c}{z}(y_{A1} - y_{A2})$
  - Diffusion through stagnant B ($N_B = 0$): $N_A = \dfrac{D_{AB}\,c}{z\,y_{BM}}(y_{A1} - y_{A2}), \quad y_{BM} = \dfrac{y_{B2} - y_{B1}}{\ln(y_{B2}/y_{B1})}$
- **Two-Film Overall Coefficients (linear equilibrium $y^* = m x$):**
  $$\frac{1}{K_y} = \frac{1}{k_y} + \frac{m}{k_x}, \qquad \frac{1}{K_x} = \frac{1}{k_x} + \frac{1}{m k_y}$$
- **Key Dimensionless Numbers:**
  $$Sc = \frac{\mu}{\rho D_{AB}} = \frac{\nu}{D_{AB}}, \qquad Sh = \frac{k_c L}{D_{AB}}, \qquad j_D = \frac{k_c}{v} Sc^{2/3} = \frac{f_F}{2}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Diffusion of Ammonia Through Stagnant Air
Ammonia (A) diffuses at $T = 298\text{ K}$ and $P = 1\text{ atm}$ ($101{,}325\text{ Pa}$) through a stagnant air (B) film of thickness $z = 2\text{ mm}$ ($D_{AB} = 2.30 \times 10^{-5}\text{ m}^2\text{/s}$). Boundary mole fractions are $y_{A1} = 0.25$ and $y_{A2} = 0.05$. Calculate $N_A$ and compare with the EMD value.

**Solution:** Total molar concentration:
$$c = \frac{P}{RT} = \frac{101{,}325}{8.314 \times 298} = 40.90\text{ mol/m}^3$$
With $y_{B1} = 0.75$ and $y_{B2} = 0.95$:
$$y_{BM} = \frac{0.95 - 0.75}{\ln(0.95/0.75)} = \frac{0.20}{0.2364} = 0.8461$$
$$N_A = \frac{2.30 \times 10^{-5} \times 40.90}{0.002 \times 0.8461}(0.25 - 0.05) = 0.1112\text{ mol/(m}^2\cdot\text{s)}$$
Under EMD, $N_{A,\text{EMD}} = 0.1112 \times 0.8461 = 0.0941\text{ mol/(m}^2\cdot\text{s)}$. The convective drift increases flux by $18.2\%$.

### Worked Example 2 — Controlling Resistance in a Two-Film Absorber
An $\text{SO}_2$–water absorber operates with linear equilibrium $y^* = 25 x$ and individual film coefficients $k_y = 0.030\text{ kmol/(m}^2\cdot\text{s)}$ and $k_x = 0.45\text{ kmol/(m}^2\cdot\text{s)}$. Find $K_y$ and the percentage resistance in each phase.

**Solution:**
$$\frac{1}{K_y} = \frac{1}{0.030} + \frac{25}{0.45} = 33.33 + 55.56 = 88.89\text{ m}^2\cdot\text{s/kmol} \implies K_y = 0.01125\text{ kmol/(m}^2\cdot\text{s)}$$
- Gas-film resistance share: $\dfrac{33.33}{88.89} \times 100\% = 37.5\%$
- Liquid-film resistance share: $\dfrac{55.56}{88.89} \times 100\% = 62.5\%$ (liquid-film controls moderately)

### Practice Questions
1. Explain why gas diffusivities scale roughly as $T^{3/2}/P$ (Chapman-Enskog), while liquid diffusivities follow $T/\mu$ (Stokes-Einstein / Wilke-Chang).
2. Oxygen diffuses across a $0.5\text{ mm}$ stagnant liquid film at $25^\circ\text{C}$ ($D_{AB} = 2.1 \times 10^{-9}\text{ m}^2\text{/s}$). Estimate $k_c$ using film theory and determine the exposure time $t_c$ giving the same $k_c$ in Higbie penetration theory.
3. Prove that the slope of the tie line connecting bulk point $(x_A, y_A)$ to interface point $(x_{Ai}, y_{Ai})$ on a $y$-$x$ plot equals $-k_x / k_y$.
4. For a very soluble gas ($m \to 0.1$) with $k_y = k_x$, determine which film controls mass transfer and suggest how to redesign equipment to boost flux.

---

## 4. Quick Revision Summary

- **Relative magnitudes:** $D_{\text{gas}} \sim 10^{-5}\text{ m}^2\text{/s}$, $D_{\text{liquid}} \sim 10^{-9}\text{ m}^2\text{/s}$, $D_{\text{solid}} \sim 10^{-12}\text{ m}^2\text{/s}$—gases diffuse roughly $10^4\times$ faster than liquids.
- **Mass–heat analogy:** Schmidt number ($Sc$) plays the role of Prandtl ($Pr$); Sherwood number ($Sh$) plays the role of Nusselt ($Nu$).
- **Exam pitfalls:**
  - Omitting $y_{BM}$ in stagnant-film problems (note: $y_{BM} \to 1$ only in dilute systems where $y_A \ll 1$).
  - Inverting $m$ when adding two-film resistances ($1/K_y = 1/k_y + m/k_x$, *not* $1/k_y + 1/(m k_x)$).
  - Mixing molar flux units ($\text{kmol}$ vs. $\text{mol}$) or pressure units ($\text{Pa}$ vs. $\text{atm}$) when evaluating $c = P/(RT)$.

---

## 5. References & Further Reading

- [Engineering LibreTexts — Molecular Diffusion & Mass Transfer Theories](https://eng.libretexts.org)
- [MIT OpenCourseWare — Diffusive Transport Processes](https://ocw.mit.edu)
- [NPTEL — Mass Transfer Operations I](https://nptel.ac.in)
- [National Digital Library of India (NDLI) — Chemical Engineering Transport](https://ndl.iitkgp.ac.in)
