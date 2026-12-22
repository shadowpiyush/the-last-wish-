# Statistical Mechanics Overview

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `NPH-101` — Engineering Physics
> - **Unit:** Unit 4 — Statistical Mechanics and Lasers
> - **Topic:** Statistical Mechanics Overview (Microstates & Macrostates, Phase Space, Maxwell–Boltzmann, Bose–Einstein, and Fermi–Dirac Distributions)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Tracking $10^{23}$ gas molecules individually using Newton's laws is utterly impossible. **Statistical Mechanics** bridges the microscopic world (quantum energy levels, spin, particle indistinguishability) to macroscopic thermodynamic properties (temperature, pressure, entropy, heat capacity) using probability counting.

```mermaid
flowchart TD
    A["Ensemble of N Particles<br/>at Temperature T"] --> B{"Distinguishable or<br/>Indistinguishable?"}
    B -- "Distinguishable<br/>(Classical Limit)" --> C["Maxwell–Boltzmann (MB)<br/>No occupation limit"]
    B -- "Indistinguishable<br/>(Quantum)" --> D{"Particle Spin?"}
    D -- "Integer (0, 1, 2...)" --> E["Bose–Einstein (BE)<br/>Bosons: photons, He-4<br/>Unlimited per state"]
    D -- "Half-integer (½, ³/₂...)" --> F["Fermi–Dirac (FD)<br/>Fermions: electrons, protons<br/>Max 1 per quantum state (Pauli)"]
```

- **Microstate vs Macrostate:** A *macrostate* specifies bulk observables (total energy $U$, particle count $N$, volume $V$); a *microstate* specifies exact occupation of every individual particle's position/momentum or quantum state. Entropy counts microstates via Boltzmann's formula $S = k_B \ln \Omega$.
- **Why Three Statistics Exist:** Quantum particles of the same species are strictly indistinguishable. Bosons *prefer* bunching in the same state (leading to lasers and Bose–Einstein condensates), while fermions strictly *forbid* double occupancy (Pauli exclusion principle—giving metals their band structure and atoms their periodic table).
- **Classical Recovery:** At high temperature and low density (when average spacing far exceeds thermal de Broglie wavelength), both BE and FD distributions smoothly converge to Maxwell–Boltzmann!

---

## 2. Standard Formulas, Derivations & Theorems

### 2.1 Comparison of the Three Distribution Functions
Mean occupation number $f(E)$ of a single quantum state of energy $E$ at temperature $T$ ($\beta = 1/k_B T$):

| Statistics | Particle Type | Distribution $f(E)$ | Chemical Potential $\mu$ |
|---|---|---|---|
| **Maxwell–Boltzmann** | Distinguishable / dilute gas | $e^{-(E - \mu)/k_B T}$ | Negative in classical limit |
| **Bose–Einstein** | Bosons (spin $0, 1, \ldots$) | $\dfrac{1}{e^{(E - \mu)/k_B T} - 1}$ | $\mu \le E_{\min}$ (0 for photons) |
| **Fermi–Dirac** | Fermions (spin $\frac{1}{2}, \frac{3}{2}, \ldots$) | $\dfrac{1}{e^{(E - E_F)/k_B T} + 1}$ | $\mu = E_F$ (Fermi energy) |

### 2.2 Boltzmann Entropy & Partition Function
$$S = k_B \ln \Omega, \qquad Z = \sum_i g_i e^{-E_i / k_B T}, \qquad P_i = \frac{g_i e^{-E_i / k_B T}}{Z}$$

### 2.3 Density of States (3D Free Particles in Volume $V$)
$$g(E)\,dE = \frac{4\pi V}{h^3}(2m)^{3/2} E^{1/2}\,dE \quad (\times g_s,\ \text{where } g_s = 2 \text{ for spin-}\tfrac{1}{2}\text{ electrons})$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Two-Level Population Ratio (Thermal Excitation)
**Problem:** A system has a ground state $E_0 = 0$ and excited state $E_1 = 0.05\,\text{eV}$ (both non-degenerate). Compute the ratio $N_1 / N_0$ at $T = 300\,\text{K}$ ($k_B T \approx 0.02585\,\text{eV}$) and $T = 1000\,\text{K}$.

**Solution:**
- At $T = 300\,\text{K}$:
  $$\frac{N_1}{N_0} = e^{-0.05 / 0.02585} = e^{-1.934} \approx 0.145$$
- At $T = 1000\,\text{K}$ ($k_B T \approx 0.08617\,\text{eV}$):
  $$\frac{N_1}{N_0} = e^{-0.05 / 0.08617} = e^{-0.580} \approx 0.560$$
*(Notice that in thermal equilibrium $N_1$ can never exceed $N_0$—to achieve population inversion for a laser, external pumping is mandatory!)*

### Worked Example 2 — Microstate Counting for 2 Particles in 3 States
**Problem:** Count how many distinct ways $2$ particles can occupy $3$ non-degenerate quantum states under MB, BE, and FD statistics.

**Solution:**
- **MB (distinguishable $A, B$):** $3^2 = \mathbf{9}$ microstates.
- **BE (indistinguishable, repeats allowed):** $\binom{n + g - 1}{n} = \binom{4}{2} = \mathbf{6}$ microstates.
- **FD (indistinguishable, max 1 per state):** $\binom{g}{n} = \binom{3}{2} = \mathbf{3}$ microstates.

### Practice Questions (Exam-Style)
1. Show mathematically that when $e^{(E - \mu)/k_B T} \gg 1$, both BE and FD reduce to MB statistics.
2. Why is $\mu = 0$ for a photon gas in blackbody cavity equilibrium (Planck radiation law)?
3. Derive Planck's spectral energy density $u(\nu)\,d\nu = \frac{8\pi h\nu^3}{c^3}\frac{d\nu}{e^{h\nu/k_B T} - 1}$ qualitatively from BE occupation and photon density of states.

---

## 4. Quick Revision Summary

- **Sign memory aid:** **F**ermions have **+**1 in the denominator (smaller occupation, capped at 1); **B**osons have **−**1 (larger occupation, bunching allowed).
- **At $T = 300\,\text{K}$:** Memorize $k_B T \approx 0.02585\,\text{eV}$ ($\approx 26\,\text{meV}$)—it saves massive calculation time in exams!
- **Common Exam Pitfalls:**
  - Dropping the spin degeneracy factor $g_s = 2$ for electrons when computing density of states.
  - Using MB formulas for degenerate electron gases in metals where $E_F \gg k_B T$.

---

## 5. References & Further Reading

1. **Cambridge DAMTP** — David Tong, *Statistical Physics*. Official URL: https://www.damtp.cam.ac.uk/user/tong/statphys.html
2. **MIT OpenCourseWare** — *8.044 Statistical Physics I*. Official URL: https://ocw.mit.edu/
3. **OpenStax (Rice University)** — *University Physics Volume 2* (Ch. 2–4: Kinetic Theory & Entropy). Official URL: https://openstax.org/details/books/university-physics-volume-2
