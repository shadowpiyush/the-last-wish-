# Absorption, Stripping and Column Sizing

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NCT-307` — Mass Transfer Operations
> - **Unit:** Unit 2 — Absorption Stripping and Column Sizing
> - **Topic:** Henry's law, operating lines, minimum $L/G$, packed towers, HTU/NTU sizing, tray efficiency
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

**Gas absorption** selectively removes a soluble vapor from a gas mixture into a liquid solvent; **stripping (desorption)** reverses the transfer, purifying a liquid with an inert gas stream. Both operate in **countercurrent** packed or tray columns to preserve a large concentration driving force throughout the tower.

**Operating Line & Minimum Solvent Rate:** On a solute-free mole-ratio diagram ($Y = y/(1-y)$ vs. $X = x/(1-x)$), the steady-state mass balance plots as an exact **straight line** of slope $L_s/G_s$, even for concentrated gases. In absorption, the operating line lies strictly *above* the equilibrium curve ($Y > Y^*$). Tilting the line downward until it first touches (pinches against) the equilibrium curve establishes $(L_s/G_s)_{\min}$, corresponding to infinite column height. Economic design typically operates at $1.2\text{--}1.5 \times (L_s/G_s)_{\min}$.

**Packed Column Sizing (HTU–NTU):** Continuous-contact packed beds replace discrete stages with the product of two distinct factors: **NTU** ($N_{OG}$), measuring separation difficulty driven by thermodynamics and reflux/solvent ratio, and **HTU** ($H_{OG}$), measuring mass-transfer equipment efficiency (shorter packing with higher wetted area lowers HTU).

**Tray Columns & Efficiency:** Discrete sieve, valve, or bubble-cap trays achieve *partial* equilibrium. Murphree tray efficiency ($E_{MG}$) measures vapor approach on one tray; overall column efficiency ($E_O = N_{\text{ideal}}/N_{\text{actual}}$) converts theoretical Kremser stages into real hardware count.

```mermaid
flowchart LR
    A["Gas Absorption Column"] --> B["Equilibrium: Henry's Law (y* = m x)"]
    A --> C["Mass Balance: Operating Line"]
    C --> D["Pinch Point -> (L/G)_min"]
    D --> E["Select L/G = 1.2 to 1.5 (L/G)_min"]
    E --> F["Packed Bed: Z = H_OG x N_OG"]
    E --> G["Tray Tower: N_actual = N_ideal / E_O"]
```

| Criterion | Packed Column | Tray (Plate) Column |
| :--- | :--- | :--- |
| Pressure drop per stage | Low (ideal for vacuum) | Higher (liquid hold-up on trays) |
| Corrosive / foaming fluids | Strong (ceramic/plastic random packing) | Harder (weeping/foaming issues) |
| Side-streams & heat removal | Awkward (requires redistributors) | Straightforward (draw-off trays/coils) |
| Turndown flexibility | Lower (risk of channeling at low $L$) | Better operating window |

---

## 2. Standard Formulas & Governing Equations

- **Henry's Law & Dilute Operating Line:**
  $$p_A^* = H x_A \implies y^* = m x \quad (m = H/P), \qquad G_s(Y_1 - Y_2) = L_s(X_1 - X_2)$$
- **Minimum Liquid-to-Gas Ratio (straight/convex-down equilibrium, pinch at bottom):**
  $$\left(\frac{L_s}{G_s}\right)_{\min} = \frac{Y_1 - Y_2}{X_1^* - X_2}$$
- **Packed Tower Height ($H_{OG} \times N_{OG}$):**
  $$Z = H_{OG} N_{OG}, \qquad H_{OG} = \frac{G_M}{K_y a (1 - y)_{LM}}, \qquad N_{OG} = \int_{y_2}^{y_1} \frac{dy}{y - y^*}$$
- **Analytical $N_{OG}$ & Kremser Stage Count (dilute linear equilibrium, absorption factor $A = L/(mG) \ne 1$, pure inlet solvent $x_2 = 0$):**
  $$N_{OG} = \frac{\ln\!\left[\dfrac{y_1}{y_2}\!\left(1 - \dfrac{1}{A}\right) + \dfrac{1}{A}\right]}{1 - \dfrac{1}{A}}, \qquad N_{\text{ideal}} = \frac{\ln\!\left[\dfrac{y_1}{y_2}\!\left(1 - \dfrac{1}{A}\right) + \dfrac{1}{A}\right]}{\ln(A)}$$
- **Log-Mean Driving Force Shortcut (dilute linear case):** $N_{OG} = \dfrac{y_1 - y_2}{\Delta y_{\text{lm}}}$.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — $(L/G)_{\min}$ and Packed Height Sizing
A dilute gas ($y_1 = 0.04$) is scrubbed to $y_2 = 0.004$ ($90\%$ removal) using pure solvent ($x_2 = 0$) obeying $y^* = 1.5 x$. Operate at $1.5 \times (L/G)_{\min}$ with $H_{OG} = 0.60\text{ m}$. Calculate the packed height $Z$.

**Solution:** At $y_1 = 0.04$, $x_1^* = 0.04/1.5 = 0.02667$:
$$\left(\frac{L}{G}\right)_{\min} = \frac{0.04 - 0.004}{0.02667 - 0} = 1.35 \implies \frac{L}{G} = 1.5 \times 1.35 = 2.025$$
Absorption factor $A = L/(mG) = 2.025/1.5 = 1.35$ ($1/A = 0.7407$, $1 - 1/A = 0.2593$):
$$N_{OG} = \frac{\ln\!\left[10(0.2593) + 0.7407\right]}{0.2593} = \frac{\ln(3.333)}{0.2593} = \frac{1.2040}{0.2593} = 4.644$$
$$Z = H_{OG} N_{OG} = 0.60 \times 4.644 = 2.79\text{ m}$$

### Worked Example 2 — Ideal and Actual Tray Count (Kremser)
Determine the number of ideal and actual trays required for the exact absorption duty in Worked Example 1 if overall tray efficiency is $E_O = 50\%$.

**Solution:** Using the Kremser equation with $A = 1.35$ and $y_1/y_2 = 10$:
$$N_{\text{ideal}} = \frac{\ln(3.333)}{\ln(1.35)} = \frac{1.2040}{0.3001} = 4.01\text{ theoretical stages}$$
$$N_{\text{actual}} = \frac{4.01}{0.50} = 8.02 \implies \mathbf{9\text{ actual trays}}\text{ (always round up)}$$

### Practice Questions
1. Explain physically why **flooding** sets the upper vapor-velocity limit of a packed column, and state the typical design fraction of flooding velocity used in practice.
2. Differentiate between operating-line position in **absorption** (above equilibrium) versus **stripping** (below equilibrium) on a $Y$-$X$ chart.
3. For a dilute absorber operating at the special case $A = 1.0$ with pure solvent ($x_2 = 0$), derive $N_{\text{ideal}} = (y_1 - y_2)/y_2$.
4. List three factors that improve wetting efficiency and prevent channeling in tall packed absorption towers.

---

## 4. Quick Revision Summary

- **Effect of temperature & pressure:** High pressure and low temperature decrease $m = H/P$, favoring **absorption**; low pressure and high temperature raise $m$, favoring **stripping**.
- **Rule of thumb:** Keep absorption factor $A = L/(mG)$ around $1.25\text{--}2.0$; if $A < 1$, even infinite stages cannot achieve high fractional recovery!
- **Exam pitfalls:**
  - Plotting a straight operating line on a *mole-fraction* ($y$-$x$) graph for concentrated gases ($y_1 > 0.10$); always convert to *mole ratios* ($Y, X$) and inert flows ($L_s, G_s$).
  - Confusing $(1 - y)_{LM}$ with $y_{BM}$ or omitting it in concentrated HTU definitions.
  - Rounding actual tray count *down* instead of *up* to the next integer.

---

## 5. References & Further Reading

- [Engineering LibreTexts — Gas Absorption & Packed Towers](https://eng.libretexts.org)
- [MIT OpenCourseWare — Equilibrium-Staged Separations](https://ocw.mit.edu)
- [NPTEL — Absorption and Stripping Design](https://nptel.ac.in)
- [National Digital Library of India (NDLI) — Mass Transfer Equipment](https://ndl.iitkgp.ac.in)
