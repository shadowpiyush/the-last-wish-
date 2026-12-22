# Adsorption, Drying and Membrane Separations

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NCT-307` — Mass Transfer Operations
> - **Unit:** Unit 5 — Adsorption Drying and Membrane Separations
> - **Topic:** Langmuir and Freundlich isotherms, breakthrough curve, constant- and falling-rate drying, RO, UF, NF, ED membranes
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

**Adsorption:** Solute molecules (adsorbate) adhere to the vast internal pore surface of porous solids (adsorbent: activated carbon, silica gel, zeolites, alumina). *Physisorption* relies on weak van der Waals forces (reversible, low $\Delta H$); *chemisorption* forms chemical bonds (specific, monolayer). Equilibrium follows either the theoretical **Langmuir** monolayer model or empirical **Freundlich** multilayer power law. In fixed-bed columns, a mass-transfer zone (MTZ) migrates downstream until solute exits at the **breakthrough point** ($C/C_0 \approx 0.05$), signaling bed regeneration.

**Drying of Solids:** Removes volatile liquid (typically water) thermally down to the **equilibrium moisture content** ($X^*$), which depends on air relative humidity and temperature. Moisture above $X^*$ is *free moisture*. Drying proceeds through two distinct regimes:
1. **Constant-Rate Period ($X > X_c$):** Surface stays saturated with liquid; evaporation acts like wet-bulb cooling governed solely by external air velocity, humidity, and temperature.
2. **Falling-Rate Period ($X < X_c$):** Dry patches emerge; internal liquid diffusion or capillary flow limits the rate, slowing sharply as moisture approaches $X^*$.

**Membrane Separations:** Thin selective barriers separate mixtures continuously *without phase change* or thermal degradation. Pressure-driven membranes rank by decreasing pore size / increasing operating pressure: Microfiltration (MF) $\to$ Ultrafiltration (UF) $\to$ Nanofiltration (NF) $\to$ Reverse Osmosis (RO). **Electrodialysis (ED)** uses an electric field across alternating cation- and anion-exchange membranes to desalinate brackish ionic solutions.

```mermaid
flowchart LR
    A["Membrane Spectrum"] --> B["MF (0.1-10 um): Bacteria / Colloids"]
    B --> C["UF (1-100 nm): Proteins / Polymers"]
    C --> D["NF (~1 nm): Divalent Ions / Organics"]
    D --> E["RO (<0.5 nm): Monovalent Salts (High Delta_P)"]
    F["Electric Field Driven"] --> G["ED: Ion-Exchange Desalination"]
```

| Membrane Process | Driving Force | Typical $\Delta P$ | Primary Retained Species |
| :--- | :--- | :--- | :--- |
| Ultrafiltration (UF) | Pressure | $1\text{--}10\text{ bar}$ | Macromolecules, viruses, proteins |
| Nanofiltration (NF) | Pressure | $5\text{--}20\text{ bar}$ | Divalent salts ($\text{Ca}^{2+}, \text{SO}_4^{2-}$), dyes |
| Reverse Osmosis (RO) | Pressure ($> \Delta\pi$) | $15\text{--}80\text{ bar}$ | Monovalent ions ($\text{Na}^+, \text{Cl}^-$) |
| Electrodialysis (ED) | Voltage gradient | Low (flow only) | Ionic salts only (passes neutral organics) |

---

## 2. Standard Formulas & Governing Equations

- **Adsorption Equilibrium Isotherms:**
  - Langmuir (monolayer): $q_e = \dfrac{q_m K_L C_e}{1 + K_L C_e}$
  - Freundlich (empirical): $q_e = K_F C_e^{1/n}$
  - Batch adsorber mass balance: $m_{\text{ads}}\,q_e = V(C_0 - C_e)$
- **Drying Time ($m_s =$ dry solid mass, $A =$ exposed area, $N_c =$ constant rate):**
  - Constant-rate period ($X_1 \to X_c$): $t_c = \dfrac{m_s(X_1 - X_c)}{A\,N_c}$
  - Linear falling-rate period ($X_c \to X_2$): $t_f = \dfrac{m_s(X_c - X^*)}{A\,N_c}\ln\!\left(\dfrac{X_c - X^*}{X_2 - X^*}\right)$
- **Reverse Osmosis Flux & van 't Hoff Osmotic Pressure:**
  $$J_w = A_w(\Delta P - \Delta\pi), \qquad \pi = i\,C\,R\,T$$
  *(To produce fresh permeate from saline water, applied $\Delta P$ must strictly exceed osmotic pressure difference $\Delta\pi$.)*

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Batch Langmuir Adsorption Sizing
Wastewater ($V = 100\text{ L}$, initial concentration $C_0 = 55\text{ mg/L}$) is treated in a batch tank using activated carbon following a Langmuir isotherm ($q_m = 45\text{ mg/g}$, $K_L = 0.08\text{ L/mg}$). Find the carbon mass needed to lower concentration to $C_e = 25\text{ mg/L}$.

**Solution:** Equilibrium solid loading at $C_e = 25\text{ mg/L}$:
$$q_e = \frac{45 \times (0.08 \times 25)}{1 + (0.08 \times 25)} = \frac{45 \times 2.0}{3.0} = 30.0\text{ mg/g}$$
Batch solute balance:
$$m_{\text{ads}} = \frac{V(C_0 - C_e)}{q_e} = \frac{100 \times (55 - 25)}{30.0} = \frac{3000}{30.0} = 100\text{ g carbon}$$

### Worked Example 2 — Total Drying Time Across Both Periods
A wet solid slab ($m_s = 20\text{ kg}$ bone-dry solid, exposed drying area $A = 1.2\text{ m}^2$) dries from $X_1 = 0.45$ to $X_2 = 0.15\text{ kg water/kg dry solid}$. Given $X_c = 0.18$, $X^* = 0.03$, and $N_c = 1.8\text{ kg/(m}^2\cdot\text{h)}$, determine total drying time assuming linear falling-rate kinetics.

**Solution:** Constant-rate period ($0.45 \to 0.18$):
$$t_c = \frac{20 \times (0.45 - 0.18)}{1.2 \times 1.8} = \frac{5.4}{2.16} = 2.50\text{ h}$$
Falling-rate period ($0.18 \to 0.15$):
$$t_f = \frac{20 \times (0.18 - 0.03)}{1.2 \times 1.8}\ln\!\left(\frac{0.18 - 0.03}{0.15 - 0.03}\right) = 1.389 \ln(1.25) = 0.31\text{ h}$$
$$t_{\text{total}} = 2.50 + 0.31 = 2.81\text{ h}$$

### Practice Questions
1. Sketch a fixed-bed adsorption breakthrough curve ($C/C_0$ vs. time), marking the **breakthrough point**, **exhaustion point**, and **stoichiometric time**, and explain what happens to the MTZ if flow rate doubles.
2. Distinguish between *bound* and *unbound* moisture using an equilibrium moisture curve.
3. Calculate the theoretical minimum pressure (osmotic pressure $\pi$) required to desalinate $35\text{ g/L}$ seawater ($\text{NaCl}$, $M = 58.5\text{ g/mol}$, $i = 2$) at $25^\circ\text{C}$.
4. Explain **concentration polarization** in RO/UF membrane modules and name two operational strategies to mitigate fouling.

---

## 4. Quick Revision Summary

- **Dry-basis requirement:** Drying equations *always* use **dry-basis** moisture $X$ ($\text{kg water/kg bone-dry solid}$), never wet-basis $w$. Convert via $X = w/(1 - w)$.
- **Bound vs. free moisture:** Equilibrium moisture $X^*$ is the thermodynamic lower limit at a given air humidity; drying below $X^*$ requires hotter or drier air.
- **Exam pitfalls:**
  - Integrating the falling-rate period using raw moisture $X_c/X_2$ instead of *free* moisture $(X_c - X^*)/(X_2 - X^*)$.
  - Forgetting the van 't Hoff ionization factor ($i = 2$ for NaCl) when estimating osmotic pressure $\pi$.
  - Confusing Langmuir linearization variables ($1/q_e$ vs. $1/C_e$, or $C_e/q_e$ vs. $C_e$) with Freundlich log–log plots ($\ln q_e$ vs. $\ln C_e$).

---

## 5. References & Further Reading

- [Engineering LibreTexts — Adsorption, Drying & Membrane Separations](https://eng.libretexts.org)
- [Chemistry LibreTexts — Surface Adsorption Isotherms](https://chem.libretexts.org)
- [NPTEL — Drying and Novel Separation Processes](https://nptel.ac.in)
- [National Digital Library of India (NDLI) — Advanced Separation Technologies](https://ndl.iitkgp.ac.in)
