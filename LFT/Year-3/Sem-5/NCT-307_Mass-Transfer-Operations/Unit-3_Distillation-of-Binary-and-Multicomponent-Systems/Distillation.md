# Distillation of Binary and Multicomponent Systems

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NCT-307` — Mass Transfer Operations
> - **Unit:** Unit 3 — Distillation of Binary and Multicomponent Systems
> - **Topic:** VLE, Raoult's law & relative volatility, flash/Rayleigh distillation, McCabe-Thiele method, reflux ratio, FUG shortcut overview
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Distillation separates liquid mixtures by exploiting differences in component volatility via repeated partial vaporization and condensation. Phase behavior rests on **vapor–liquid equilibrium (VLE)**: ideal mixtures follow Raoult's law and constant **relative volatility** ($\alpha$); non-ideal systems deviate, occasionally forming **azeotropes** ($y = x$, $\alpha = 1$) that block further separation by simple distillation.

**Simple Distillation Modes:**
- *Equilibrium (Flash) Distillation:* Single continuous partial vaporization; liquid and vapor leave in equilibrium ($y_D = y^*(x_W)$).
- *Differential (Rayleigh) Distillation:* Unsteady batch boiling where each increment of vapor leaves immediately, steadily enriching remaining kettle liquid in the heavier component.

**McCabe-Thiele Method (Binary Fractional Distillation):** Under *constant molal overflow* (equal molar latent heats, negligible heat loss/mixing heat), the rectifying and stripping operating lines are straight on a $y$-$x$ diagram. They intersect on the **$q$-line**, whose slope reflects feed thermal quality ($q =$ fraction of feed entering as saturated liquid). Stepping triangles between the equilibrium curve and operating lines counts theoretical equilibrium stages.

**Reflux Trade-Off & Multicomponent FUG:** Increasing reflux ratio ($R = L/D$) drops required trays toward **$N_{\min}$** (total reflux, $R \to \infty$) but raises condenser/reboiler energy duty and column diameter. Lowering $R$ toward **$R_{\min}$** saves steam/cooling water until a pinch point demands infinite trays. Optimum industrial $R$ sits near $1.2\text{--}1.5\,R_{\min}$. For multicomponent towers, the **FUG shortcut** pairs **Fenske** ($N_{\min}$), **Underwood** ($R_{\min}$), and **Gilliland** (correlating $N$ vs. $R$).

```mermaid
flowchart TD
    A["Distillation Methods"] --> B["Single Stage: Flash & Batch Rayleigh"]
    A --> C["Binary Multistage: McCabe-Thiele"]
    A --> D["Multicomponent Shortcut: FUG"]
    C --> C1["Rectifying Line (R, x_D)"]
    C --> C2["Stripping Line (x_W)"]
    C --> C3["Feed q-Line (Thermal State)"]
    D --> D1["Fenske -> N_min"]
    D --> D2["Underwood -> R_min"]
    D --> D3["Gilliland -> Actual N at Operating R"]
```

| Feed Thermal Condition | Value of $q$ | $q$-Line Slope $\dfrac{q}{q-1}$ | Geometry on $y$-$x$ Plot |
| :--- | :--- | :--- | :--- |
| Subcooled liquid | $q > 1$ | Positive ($> 1$) | Tilts upward to the right |
| Saturated liquid (bubble point) | $q = 1$ | $\infty$ | Vertical line at $x = z_F$ |
| Two-phase vapor–liquid | $0 < q < 1$ | Negative | Slopes upward to the left |
| Saturated vapor (dew point) | $q = 0$ | $0$ | Horizontal line at $y = z_F$ |
| Superheated vapor | $q < 0$ | Positive ($< 1$) | Tilts downward to the left |

---

## 2. Standard Formulas & Governing Equations

- **Raoult's Law & Relative Volatility:**
  $$p_A = x_A P_A^{\text{sat}}, \qquad \alpha_{AB} = \frac{y_A/x_A}{y_B/x_B} = \frac{P_A^{\text{sat}}}{P_B^{\text{sat}}}, \qquad y_A^* = \frac{\alpha x_A}{1 + (\alpha - 1)x_A}$$
- **Rayleigh Equation (batch differential distillation):**
  $$\ln\!\left(\frac{W_1}{W_2}\right) = \int_{x_2}^{x_1} \frac{dx}{y^* - x}$$
- **McCabe-Thiele Operating & $q$-Lines:**
  - Rectifying section: $y = \dfrac{R}{R + 1}x + \dfrac{x_D}{R + 1}$
  - Stripping section: $y = \dfrac{\bar{L}}{\bar{V}}x - \dfrac{W}{\bar{V}}x_W$
  - Feed $q$-line: $y = \dfrac{q}{q - 1}x - \dfrac{z_F}{q - 1}$
- **Fenske Equation ($N_{\min}$ at total reflux, includes reboiler):**
  $$N_{\min} = \frac{\ln\!\left[\left(\dfrac{x_D}{1 - x_D}\right)\left(\dfrac{1 - x_W}{x_W}\right)\right]}{\ln(\alpha_{\text{avg}})}$$
- **Minimum Reflux (binary saturated-liquid feed, $q = 1$):**
  $$R_{\min} = \frac{x_D - y_F^*}{y_F^* - x_F}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Minimum Stages via Fenske Equation
A saturated-liquid binary mixture ($z_F = 0.50$, $\alpha = 2.5$) is distilled to $x_D = 0.95$ and $x_W = 0.05$. Calculate the minimum number of equilibrium stages at total reflux.

**Solution:**
$$N_{\min} = \frac{\ln\!\left[\left(\dfrac{0.95}{0.05}\right)\left(\dfrac{0.95}{0.05}\right)\right]}{\ln(2.5)} = \frac{\ln(361)}{0.9163} = \frac{5.8889}{0.9163} = 6.43\text{ stages}$$
Including the partial reboiler, this corresponds to a minimum of $6$ trays + $1$ reboiler (rounded up: $7$ total equilibrium stages).

### Worked Example 2 — Minimum Reflux & Rectifying Line
For the same separation ($z_F = 0.50$, $q = 1$, $x_D = 0.95$, $\alpha = 2.5$), find $R_{\min}$ and the rectifying operating line equation at $R = 1.5\,R_{\min}$.

**Solution:** Equilibrium vapor composition at $x_F = 0.50$:
$$y_F^* = \frac{2.5 \times 0.50}{1 + (2.5 - 1)(0.50)} = \frac{1.25}{1.75} = 0.7143$$
$$R_{\min} = \frac{0.95 - 0.7143}{0.7143 - 0.50} = \frac{0.2357}{0.2143} = 1.10$$
At operating reflux $R = 1.5 \times 1.10 = 1.65$:
$$\frac{R}{R + 1} = \frac{1.65}{2.65} = 0.6226, \qquad \frac{x_D}{R + 1} = \frac{0.95}{2.65} = 0.3585$$
$$\implies y = 0.6226\,x + 0.3585 \qquad (V/D = R + 1 = 2.65)$$

### Practice Questions
1. Explain why an ethanol–water azeotrope ($\sim 95.6\text{ wt\%}$ ethanol at $1\text{ atm}$) cannot be exceeded by ordinary fractional distillation, and name two industrial techniques to break it.
2. Derive the Rayleigh integral starting from a differential mass balance on a batch still kettle containing $W$ moles of liquid at mole fraction $x$.
3. Describe the physical trade-off between capital cost (column height/trays) and operating cost (steam & cooling water) as reflux ratio rises from $R_{\min}$ to $\infty$.
4. In multicomponent distillation, define the **light key (LK)** and **heavy key (HK)** components used in Fenske-Underwood-Gilliland calculations.

---

## 4. Quick Revision Summary

- **Rule of thumb for optimal feed tray:** Switch from the rectifying line to the stripping line at the step that crosses the intersection of the two operating lines (on the $q$-line) to minimize total stages.
- **Total vs. partial condenser:** A *total condenser* does not count as an equilibrium stage ($y_1 = x_D$); a *partial condenser* acts as **one** equilibrium stage. A *partial reboiler* also counts as **one** stage.
- **Exam pitfalls:**
  - Forgetting to subtract $1$ for the partial reboiler when asked specifically for *number of trays* (vs. *total equilibrium stages*).
  - Assuming constant molal overflow applies when molar latent heats differ drastically (use Ponchon-Savarit enthalpy–composition method instead).
  - Drawing the $q$-line slope as $(q-1)/q$ instead of $q/(q-1)$.

---

## 5. References & Further Reading

- [Engineering LibreTexts — Distillation & McCabe-Thiele Diagrams](https://eng.libretexts.org)
- [MIT OpenCourseWare — Binary & Multicomponent Distillation](https://ocw.mit.edu)
- [NPTEL — Distillation Columns and Design](https://nptel.ac.in)
- [National Digital Library of India (NDLI) — Separation Processes](https://ndl.iitkgp.ac.in)
