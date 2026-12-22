# Polymer Science & Engineering

> **Course Metadata**
> - **Program:** B.Tech — Plastic Technology (`PL`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `PL-201` — Polymer Science & Engineering
> - **Unit:** Unit 1 — Core Primer Polymer Science and Engineering
> - **Topic:** Chain-growth vs step-growth, $M_n$/$M_w$/PDI, $T_g$/$T_m$, crystallinity, viscoelasticity & mechanical/thermal testing
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Polymers are macromolecules assembled from repeating monomer units. Their polymerization kinetics govern molecular weight distribution (MWD) and end-use properties.

| Feature | Chain-Growth (Addition) | Step-Growth (Condensation) |
| :--- | :--- | :--- |
| Monomer requirement | Unsaturated bonds (vinyl, olefin) | Bifunctional/polyfunctional reactive groups |
| Growth mechanism | Active center adds monomer sequentially | Any two species react; oligomers merge |
| High MW achieved | Early in conversion | Only above ~98–99% conversion |
| By-product | None | Typically small molecules ($\text{H}_2\text{O}$, HCl) |
| Examples | PE, PP, PVC, PS | PET, Nylon-6,6, Polycarbonate |

**Thermal Transitions & Crystallinity:** Amorphous polymers show only a **glass transition temperature ($T_g$)** where chain segments gain cooperative mobility (hard glass → leathery/rubbery). Semi-crystalline polymers exhibit both $T_g$ (amorphous phase) and **melting point ($T_m$)** (crystalline lamellae). Chain symmetry, tacticity (isotactic/syndiotactic vs atactic), and secondary forces (H-bonding) boost crystallinity, stiffness, density, and barrier resistance.

```mermaid
flowchart LR
    A["Applied Stress"] --> B["Elastic Spring (Instant Hookean)"]
    A --> C["Viscous Dashpot (Time-Dependent Flow)"]
    B --> D["Maxwell Model (Stress Relaxation)"]
    C --> D
    B --> E["Kelvin-Voigt Model (Creep Recovery)"]
    C --> E
```

**Viscoelasticity** merges elastic solid recovery with viscous fluid flow, giving rise to **creep** (strain growth under constant stress), **stress relaxation** (stress decay at constant strain), and **time-temperature superposition**. Standard characterization pairs **UTM** (tensile strength, modulus, elongation), **Izod/Charpy** (impact toughness), **HDT/Vicat** (thermal deflection), **DSC** ($T_g, T_m, \Delta H_m$), **TGA** (degradation onset), and **GPC** (MWD).

---

## 2. Standard Formulas, Values & Process Specs

- **Molecular Weight Averages & PDI:**
  $$M_n = \frac{\sum N_i M_i}{\sum N_i}, \qquad M_w = \frac{\sum N_i M_i^2}{\sum N_i M_i}, \qquad \text{PDI} = \frac{M_w}{M_n} \ge 1$$
- **Carothers Equation (Step-Growth, stoichiometric $r = 1$):** $\bar{X}_n = \dfrac{1}{1 - p}$, where $p$ is extent of reaction.
- **DSC Percent Crystallinity:** $X_c = \dfrac{\Delta H_m}{\Delta H_m^\circ} \times 100\%$, with $\Delta H_m^\circ \approx 293\text{ J/g}$ for 100% crystalline PE.
- **Typical Thermal Benchmarks:** HDPE ($T_g \approx -120\ ^\circ\text{C}$, $T_m \approx 135\ ^\circ\text{C}$); PP ($T_g \approx -10\ ^\circ\text{C}$, $T_m \approx 165\ ^\circ\text{C}$); PET ($T_g \approx 75\ ^\circ\text{C}$, $T_m \approx 255\ ^\circ\text{C}$); PS ($T_g \approx 100\ ^\circ\text{C}$, amorphous).

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — $M_n$, $M_w$ and Polydispersity Index
A polymer blend holds $2\text{ mol}$ of $20000\text{ g/mol}$, $5\text{ mol}$ of $50000\text{ g/mol}$, and $3\text{ mol}$ of $100000\text{ g/mol}$. Find $M_n$, $M_w$, and PDI.

$$\sum N_i = 10\text{ mol}, \qquad \sum N_i M_i = 40000 + 250000 + 300000 = 590000\text{ g}$$
$$\sum N_i M_i^2 = (0.08 + 1.25 + 3.00)\times 10^{10} = 4.33\times 10^{10}\text{ g}^2/\text{mol}$$
$$M_n = \frac{590000}{10} = 59000\text{ g/mol}, \quad M_w = \frac{4.33\times 10^{10}}{590000} = 73390\text{ g/mol}, \quad \text{PDI} = \frac{73390}{59000} = 1.244$$

### Worked Example 2 — Crystallinity & Step-Growth Conversion
(a) An HDPE sample exhibits DSC melting enthalpy $\Delta H_m = 190.4\text{ J/g}$ ($\Delta H_m^\circ = 293\text{ J/g}$). Compute $X_c$.  
(b) Find $\bar{X}_n$ for linear polyesterification at $p = 0.99$ ($r = 1$).

$$X_c = \frac{190.4}{293} \times 100\% = 65.0\%, \qquad \bar{X}_n = \frac{1}{1 - 0.99} = 100$$

### Practice Questions
1. Why does $M_w$ always exceed or equal $M_n$? Which property tracks each average best?
2. Sketch a typical stress-strain curve comparing brittle PS, tough PC, and elastomeric rubber.
3. Explain why atactic polypropylene is amorphous and tacky whereas isotactic PP is rigid and crystalline.
4. Distinguish DSC from TGA in terms of what transitions each instrument detects.

---

## 4. Quick Revision Summary

- **Empirical Rule:** $T_g \approx 0.5\text{–}0.7\,T_m$ (in Kelvin) for most symmetrical semi-crystalline polymers.
- **Mechanical Shift:** Raising strain rate or lowering temperature makes a polymer behave stiffer and more brittle (equivalent to dropping below $T_g$).
- **Exam Pitfall:** Never plug Celsius into the $T_g/T_m$ rule—always convert to Kelvin!
- **MWD Impact:** Narrow PDI improves impact strength and dimensional consistency; broad PDI lowers high-shear viscosity for easier extrusion.

---

## 5. References & Further Reading

- [MIT OpenCourseWare — Polymer Physics & Engineering](https://ocw.mit.edu)
- [Chemistry LibreTexts — Introduction to Polymers](https://chem.libretexts.org)
- [NPTEL — Science & Technology of Polymers](https://nptel.ac.in)
- [National Digital Library of India — Polymer Engineering Archive](https://ndl.iitkgp.ac.in)
