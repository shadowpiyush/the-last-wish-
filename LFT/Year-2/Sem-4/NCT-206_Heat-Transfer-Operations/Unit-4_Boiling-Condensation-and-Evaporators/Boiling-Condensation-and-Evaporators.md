# Boiling, Condensation and Evaporators

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `NCT-206` — Heat Transfer Operations
> - **Unit:** Unit 4 — Boiling Condensation and Evaporators
> - **Topic:** Nukiyama pool boiling curve, Nusselt film condensation, single- and multiple-effect evaporators, BPE, steam economy
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Phase-change processes deliver extraordinarily high heat transfer coefficients ($h \sim 10^3\text{--}10^5\text{ W/(m}^2\cdot\text{K)}$) because latent heat is absorbed or released at nearly constant temperature.

**Pool Boiling & the Nukiyama Curve:** Plotting heat flux $q''$ against excess wall temperature $\Delta T_e = T_s - T_{\text{sat}}$ defines four regimes: (1) *free convection boiling* ($\Delta T_e < 5^\circ\text{C}$), (2) *nucleate boiling* (isolated bubbles then jets, yielding huge $h$ up to the **Critical Heat Flux**, CHF), (3) *transition boiling* (unstable partial vapor blanketing where $q''$ *falls* with rising $\Delta T_e$), and (4) *film boiling* (continuous insulating vapor film with rising radiation contribution). Exceeding CHF in heat-flux-controlled heaters triggers temperature runaway (*burnout*).

**Film vs. Dropwise Condensation:** When vapor contacts a subcooled wall, *filmwise condensation* coats the surface with a continuous liquid layer (lower $h$, conservative industrial design). *Dropwise condensation* forms discrete rolling beads that leave bare metal exposed ($5\text{--}10\times$ higher $h$, difficult to sustain permanently without surface coatings). Horizontal tube banks outperform vertical tubes of equal length because thinner liquid films drain faster.

**Evaporators:** Chemical and food plants concentrate dilute solutions by boiling off solvent vapor using steam. **Boiling Point Elevation (BPE)** occurs because dissolved solutes lower vapor pressure, raising the boiling point of the liquor above pure solvent $T_{\text{sat}}$ and reducing the effective temperature driving force $\Delta T$. **Multiple-effect evaporators** reuse overhead vapor from effect $i$ as heating steam for effect $i+1$ (at successively lower pressures), dramatically boosting **steam economy** (kg vaporized per kg fresh steam fed).

```mermaid
flowchart LR
    A["Pool Boiling Curve"] --> B["Free Convection"]
    B --> C["Nucleate Boiling (High h)"]
    C -->|"CHF / Burnout Point"| D["Transition (Unstable)"]
    D --> E["Film Boiling (Vapor Blanket + Radiation)"]
```

| Evaporator Feed Arrangement | Direction of Liquor vs. Vapor | Typical Best Use |
| :--- | :--- | :--- |
| Forward feed | Both move Effect 1 $\to$ N (high $P$ to low $P$) | Heat-sensitive foods; no inter-effect pumps |
| Backward feed | Liquor moves N $\to$ 1 (opposite to vapor) | Viscous feeds (hottest effect lowers $\mu$) |
| Mixed / Parallel feed | Split feed to each effect | Crystallizers, special concentration duties |

---

## 2. Standard Formulas & Governing Equations

- **Nusselt Laminar Film Condensation (vertical plate of height $L$):**
  $$\bar{h}_{\text{vert}} = 0.943 \left[\frac{\rho_l(\rho_l - \rho_v)\,g\,h_{fg}\,k_l^3}{\mu_l\,L\,(T_{\text{sat}} - T_s)}\right]^{1/4}$$
  (For a horizontal tube of diameter $D$, replace $0.943$ with $0.729$ and $L$ with $D$; for a vertical column of $N$ horizontal tubes, divide by $N^{1/4}$. Liquid properties are evaluated at film temperature $T_f = (T_{\text{sat}} + T_s)/2$.)
- **Modified Latent Heat (Rohsenow correction for film subcooling):**
  $$h'_{fg} = h_{fg} + 0.68\,c_{p,l}(T_{\text{sat}} - T_s)$$
- **Evaporator Mass, Solids & Energy Balances (single effect):**
  $$F = V + P, \qquad F x_F = P x_P, \qquad S \lambda_s + F h_F = V H_V + P h_P$$
- **Steam Economy & Capacity:**
  $$\text{Economy} = \frac{V_{\text{total}}}{S}, \qquad \text{Capacity} = V_{\text{total}}\text{ (kg/h)}, \qquad Q = U A \Delta T_{\text{eff}}$$
  (where $\Delta T_{\text{eff}} = T_{\text{steam}} - T_{\text{sat,vapor}} - \text{BPE}$).

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Nusselt Film Condensation on a Vertical Plate
Saturated steam at $100^\circ\text{C}$ ($\rho_v = 0.598\text{ kg/m}^3$, $h_{fg} = 2.257 \times 10^6\text{ J/kg}$) condenses on a vertical plate $L = 0.5\text{ m}$ tall held at $T_s = 80^\circ\text{C}$. Using condensate properties at $T_f = 90^\circ\text{C}$ ($\rho_l = 965\text{ kg/m}^3$, $k_l = 0.675\text{ W/(m}\cdot\text{K)}$, $\mu_l = 3.15 \times 10^{-4}\text{ Pa}\cdot\text{s}$), find $\bar{h}$ and the condensation rate per unit width.

**Solution:**
$$\bar{h} = 0.943 \left[\frac{965 \times (965 - 0.598) \times 9.81 \times (2.257 \times 10^6) \times (0.675)^3}{(3.15 \times 10^{-4}) \times 0.5 \times 20}\right]^{1/4}$$
$$\bar{h} = 0.943 \left[\frac{6.337 \times 10^{12}}{3.15 \times 10^{-3}}\right]^{1/4} = 0.943 \times 6698 = 6316\text{ W/(m}^2\cdot\text{K)}$$
$$\dot{m}' = \frac{q'}{h_{fg}} = \frac{\bar{h}\,L\,\Delta T}{h_{fg}} = \frac{6316 \times 0.5 \times 20}{2.257 \times 10^6} = 0.0280\text{ kg/(m}\cdot\text{s)}$$

### Worked Example 2 — Single-Effect Evaporator Sizing & Economy
A single-effect evaporator concentrates $F = 5000\text{ kg/h}$ of a $10\text{ wt\%}$ aqueous solution to $40\text{ wt\%}$ solids. Feed enters at its boiling point with negligible BPE. Vapor latent heat is $\lambda_v = 2257\text{ kJ/kg}$, heating steam latent heat is $\lambda_s = 2170\text{ kJ/kg}$, $U = 1800\text{ W/(m}^2\cdot\text{K)}$, and $\Delta T = 25\text{ K}$. Find steam consumption, steam economy, and area $A$.

**Solution:** Solids balance:
$$0.10 \times 5000 = 0.40 \times P \implies P = 1250\text{ kg/h}, \qquad V = 5000 - 1250 = 3750\text{ kg/h}$$
Heat duty and steam demand:
$$Q = \frac{3750}{3600} \times 2257 = 2351\text{ kW}, \qquad S = \frac{2351 \times 3600}{2170} = 3900\text{ kg/h}$$
$$\text{Steam Economy} = \frac{V}{S} = \frac{3750}{3900} = 0.961, \qquad A = \frac{Q}{U\Delta T} = \frac{2{,}351{,}000}{1800 \times 25} = 52.25\text{ m}^2$$

### Practice Questions
1. Explain why a wire-heated electric boiler operating near CHF jumps abruptly to a glowing-red temperature when input power nudges slightly upward.
2. Compare the average condensation heat transfer coefficient of a $1.0\text{ m}$ tall vertical plate versus a $0.025\text{ m}$ OD horizontal tube under identical $\Delta T$ and film properties.
3. Why does a triple-effect evaporator achieve a steam economy of roughly $2.4\text{--}2.8$ rather than $3.0$, and why does its total *capacity* roughly equal that of a single effect over the same overall $\Delta T$?
4. Sketch a Dühring plot and explain how to determine BPE for an aqueous NaOH solution of known concentration and pressure.

---

## 4. Quick Revision Summary

- **Rule of thumb for multiple-effect evaporators:** Adding effects multiplies **economy** ($\sim 0.8 N\text{--}0.9 N$), *not* capacity! Because $\sum \Delta T_i = \Delta T_{\text{total}} - \sum \text{BPE}_i$, each effect gets a smaller temperature drop.
- **Non-condensable gases:** Even $1\%$ air mixed in steam severely slashes condensation $h$ by forming a mass-transfer diffusion barrier at the interface—continuous venting is mandatory.
- **Exam pitfalls:**
  - Ignoring **BPE** when allocating $\Delta T_i$ across multiple effects (the sum of BPEs is permanently lost from the usable driving force!).
  - Using steam-table units inconsistently ($\text{kJ/kg}$ vs. $\text{J/kg}$ and $\text{kg/h}$ vs. $\text{kg/s}$).
  - Forgetting that for horizontal tube condensers, $N$ is the number of tubes in a *vertical tier*, not the total number of tubes in the bundle.

---

## 5. References & Further Reading

- [Engineering LibreTexts — Boiling, Condensation & Evaporation](https://eng.libretexts.org)
- [MIT OpenCourseWare — Phase-Change Heat Transfer](https://ocw.mit.edu)
- [NPTEL — Boiling, Condensation and Evaporator Design](https://nptel.ac.in)
- [National Digital Library of India (NDLI) — Unit Operations of Chemical Engineering](https://ndl.iitkgp.ac.in)
