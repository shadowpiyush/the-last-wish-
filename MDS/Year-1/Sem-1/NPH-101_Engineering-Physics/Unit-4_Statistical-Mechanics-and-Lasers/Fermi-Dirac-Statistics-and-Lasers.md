# Fermi–Dirac Statistics and Lasers

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `NPH-101` — Engineering Physics
> - **Unit:** Unit 4 — Statistical Mechanics and Lasers
> - **Topic:** Fermi–Dirac Statistics (Free Electrons in Metals, Fermi Energy) & Lasers (Spontaneous/Stimulated Emission, Einstein Coefficients, Population Inversion, Ruby & He–Ne Lasers)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

### Part A: Free Electrons in Metals & Fermi Energy
Electrons in metals behave like a **degenerate Fermi gas**. At absolute zero ($T = 0\,\text{K}$), Pauli exclusion prevents all electrons from collapsing into $E = 0$; instead they stack upward one spin-pair per state until reaching the sharp **Fermi energy** $E_F$ (typically $2\text{–}12\,\text{eV}$—equivalent to tens of thousands of kelvin!). At room temperature ($k_B T \approx 0.026\,\text{eV} \ll E_F$), only the tiny sliver of electrons near $E_F$ can absorb thermal energy, neatly solving classical physics' huge overestimate of electronic specific heat.

### Part B: Principles of Laser Operation
**LASER** stands for *Light Amplification by Stimulated Emission of Radiation*. Ordinary lamps emit incoherent photons randomly in all directions and phases; a laser delivers **coherent, monochromatic, highly directional, intense** light by combining three ingredients:

```mermaid
flowchart LR
    A["External Pumping<br/>(Optical / Electrical)"] --> B["Active Medium with<br/>Metastable State<br/>(Population Inversion N₂ > N₁)"]
    B --> C["Stimulated Emission<br/>(Clone Photon: Same Phase,<br/>Frequency & Direction)"]
    C --> D["Optical Resonator Cavity<br/>(HR Mirror + Output Coupler)"]
    D --> E["Coherent Laser Beam"]
```

- **Three-Level (Ruby) vs Four-Level (He–Ne):** In a 3-level laser, the lower lasing level *is* the heavily populated ground state, requiring >50% pumping (pulsed operation). In a 4-level laser (like He–Ne), the lower lasing level empties rapidly into the ground state, maintaining population inversion effortlessly for **continuous-wave (CW)** operation!

---

## 2. Standard Formulas, Derivations & Theorems

### 2.1 Fermi–Dirac Distribution & Fermi Energy ($T = 0\,\text{K}$)
$$f(E) = \frac{1}{e^{(E - E_F)/k_B T} + 1}$$
- At $T = 0\,\text{K}$: $f(E) = 1$ for $E < E_F$, and $f(E) = 0$ for $E > E_F$.
- At *any* $T > 0$: $f(E_F) = \frac{1}{2}$ exactly!
- Integrating spin-degenerate density of states $g(E)\,dE = \frac{8\pi V}{h^3}(2m)^{3/2}E^{1/2}\,dE$ from $0$ to $E_F$ for electron density $n = N/V$:
  $$E_F(0) = \frac{h^2}{8m}\left(\frac{3n}{\pi}\right)^{2/3}, \qquad \langle E \rangle_{T=0} = \frac{3}{5} E_F(0)$$

### 2.2 Einstein's A and B Coefficients (Thermal Equilibrium Derivation)
For two levels $E_1 < E_2$ with photon energy $h\nu = E_2 - E_1$, balancing upward absorption against downward spontaneous + stimulated emission yields:
$$B_{12} N_1 u(\nu) = A_{21} N_2 + B_{21} N_2 u(\nu)$$
Using Boltzmann ratio $N_1/N_2 = e^{h\nu/k_B T}$ and matching to Planck's radiation law gives:
$$B_{12} = B_{21} \quad (\text{non-degenerate levels}), \qquad \frac{A_{21}}{B_{21}} = \frac{8\pi h\nu^3}{c^3}$$
**Laser condition:** Stimulated emission dominates spontaneous emission when $B_{21} u(\nu) \gg A_{21}$, and net optical gain occurs only when **population inversion** ($N_2 > N_1$) is achieved.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Occupation Probability Near the Fermi Level
**Problem:** A metal has Fermi energy $E_F = 5.5\,\text{eV}$. Calculate the probability that an electron state $0.10\,\text{eV}$ *above* $E_F$ is occupied at $T = 300\,\text{K}$ ($k_B T = 0.02585\,\text{eV}$) and $T = 1200\,\text{K}$.

**Solution:**
- At $300\,\text{K}$: $\frac{E - E_F}{k_B T} = \frac{0.10}{0.02585} = 3.868 \implies f(E) = \frac{1}{e^{3.868} + 1} \approx \frac{1}{48.87} \approx 0.0205$ (**2.05%**).
- At $1200\,\text{K}$: $\frac{E - E_F}{k_B T} = \frac{0.10}{0.1034} = 0.967 \implies f(E) = \frac{1}{e^{0.967} + 1} \approx \frac{1}{3.630} \approx 0.275$ (**27.5%**).

### Worked Example 2 — Why Visible Lasers Demand External Pumping
**Problem:** Compare the ratio of spontaneous to stimulated emission rates $\frac{A_{21}}{B_{21} u(\nu)} = e^{h\nu/k_B T} - 1$ for visible red light ($\lambda = 632.8\,\text{nm}$, He–Ne line) at $T = 300\,\text{K}$.

**Solution:**
Photon energy: $h\nu = \frac{1240\,\text{eV·nm}}{632.8\,\text{nm}} \approx 1.96\,\text{eV}$.
Ratio exponent: $\frac{h\nu}{k_B T} = \frac{1.96}{0.02585} \approx 75.8 \implies \frac{A_{21}}{B_{21} u(\nu)} \approx e^{75.8} \approx 8\times 10^{32}$.
At room temperature, spontaneous emission utterly crushes stimulated emission in thermal equilibrium—explaining why **electrical discharge pumping** in He–Ne is mandatory to invert the neon levels!

### Practice Questions (Exam-Style)
1. Compute the Fermi energy (in eV) and Fermi velocity of copper given free-electron density $n = 8.47\times 10^{28}\,\text{m}^{-3}$.
2. Derive the symmetry identity $f(E_F + \Delta) + f(E_F - \Delta) = 1$ for all $T > 0$.
3. Draw a labeled energy-level diagram contrasting the **Ruby laser** ($694.3\,\text{nm}$, 3-level) and **He–Ne laser** ($632.8\,\text{nm}$, 4-level).
4. Explain the role of the **metastable state** and **Fabry–Pérot optical cavity** in achieving coherent amplification.

---

## 4. Quick Revision Summary

- **Fermi–Dirac exact point:** $f(E_F) = 0.5$ at *every* non-zero temperature.
- **Einstein ratio scaling:** $A_{21}/B_{21} \propto \nu^3$ (harder to build X-ray lasers than infrared/visible lasers!).
- **Common Exam Pitfalls:**
  - Confusing spontaneous emission (random phase) with stimulated emission (coherent clone).
  - Forgetting the $\frac{3}{5}$ factor in the average zero-temperature energy of a 3D Fermi gas.

---

## 5. References & Further Reading

1. **OpenStax (Rice University)** — *University Physics Volume 3* (Ch. 8–9: Atomic Structure, Condensed Matter & Lasers). Official URL: https://openstax.org/details/books/university-physics-volume-3
2. **Cambridge DAMTP** — David Tong, *Statistical Physics*. Official URL: https://www.damtp.cam.ac.uk/user/tong/statphys.html
3. **NPTEL / SWAYAM** — *Lasers: Fundamentals and Applications*. Official URL: https://nptel.ac.in/
