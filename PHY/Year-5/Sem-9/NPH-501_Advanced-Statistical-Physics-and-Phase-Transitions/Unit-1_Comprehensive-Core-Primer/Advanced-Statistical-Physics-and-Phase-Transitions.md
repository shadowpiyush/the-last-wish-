# Thermal Physics, Kinetic Theory & Statistical Mechanics

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Physics (`PHY`)
> - **Year / Semester:** Year 5, Semester 9
> - **Subject:** `NPH-501` — Advanced Statistical Physics & Phase Transitions
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Thermal Physics, Kinetic Theory & Statistical Mechanics (ensembles, Bose-Einstein/Fermi-Dirac, Ising/phase transitions)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Conceptual Map

This sequence connects classical heat laws and molecular transport to the statistical mechanics of equilibrium ensembles, quantum degeneracy gases, and critical phase transitions. Exam problems test partition-function derivations of thermodynamic observables, chemical-potential behavior in Fermi–Dirac and Bose–Einstein systems, mean-field solutions of the Ising model, and fluctuation–dissipation identities.

```mermaid
flowchart TD
    A["Laws of Thermodynamics, Potentials & Maxwell Relations"] --> B["Kinetic Theory: Maxwell-Boltzmann & Transport"]
    B --> C["Classical Ensembles: Microcanonical, Canonical & Grand"]
    C --> D["Quantum Statistics: Fermi-Dirac & Bose-Einstein"]
    D --> E["Applications: Degenerate Fermi Gas, Photons & BEC"]
    C --> F["Interacting Systems: Ising Model, Mean-Field & Criticality"]
```

| Ensemble | Fixed Variables | Thermodynamic Potential | Bridge Equation |
|---|---|---|---|
| **Microcanonical (NVE)** | $N, V, E$ | Entropy $S$ | $S = k_B \ln \Omega(N,V,E)$ |
| **Canonical (NVT)** | $N, V, T$ | Helmholtz $F$ | $F = -k_B T \ln Z$ |
| **Grand Canonical ($\mu$VT)** | $\mu, V, T$ | Grand potential $\Phi_G$ | $\Phi_G = -PV = -k_B T \ln \mathcal{Z}$ |

## 2. Key Theorems, Governing Equations & Reference Tables

### Energy Fluctuations & Equipartition
From the canonical partition function $Z = \sum_r e^{-\beta E_r}$ ($\beta = 1/k_B T$):

$$\langle E \rangle = -\frac{\partial \ln Z}{\partial \beta}, \qquad \langle (\Delta E)^2 \rangle = \frac{\partial^2 \ln Z}{\partial \beta^2} = k_B T^2 C_V$$

Because $C_V \propto N$, relative fluctuations scale as $\Delta E/\langle E\rangle \propto N^{-1/2}$, explaining ensemble equivalence in the thermodynamic limit.

### Quantum Occupation Numbers

| Statistics | Mean Occupation $\langle n_\varepsilon \rangle$ | Classical Limit | Signature Low-$T$ Phenomenon |
|---|---|---|---|
| **Maxwell–Boltzmann** | $e^{-\beta(\varepsilon-\mu)}$ | Always | Equipartition ($C_V = \frac{3}{2}Nk_B$) |
| **Fermi–Dirac** | $\dfrac{1}{e^{\beta(\varepsilon-\mu)} + 1}$ | $e^{\beta\mu} \ll 1$ | Pauli exclusion, Fermi sea ($\varepsilon_F$), $C_V \propto T$ |
| **Bose–Einstein** | $\dfrac{1}{e^{\beta(\varepsilon-\mu)} - 1}$ | $e^{\beta\mu} \ll 1$ | Macroscopic ground-state condensation (BEC), $T < T_c$ |

### 1D & Mean-Field Ising Model
For $H = -J\sum_{\langle ij\rangle} s_i s_j - h\sum_i s_i$ ($s_i = \pm 1$) on a lattice of coordination number $z$, mean-field theory yields the self-consistency equation:

$$m = \tanh\!\big(\beta(zJm + h)\big)$$

For $h=0$, a continuous phase transition occurs at $k_B T_c = zJ$ (mean-field exponent $\beta = 1/2$, while exact 2D Onsager gives $\beta = 1/8$; 1D has **no finite-$T$ phase transition**).

## 3. Original Worked Examples

### Example 1: Partition Function & Schottky Heat Capacity of a Two-Level System
**Problem:** A system of $N$ non-interacting spins has energy levels $0$ and $\varepsilon > 0$. Compute $Z$, $\langle E \rangle$, and $C_V(T)$, and verify both temperature limits.

**Solution:**
1. Single-particle partition function: $z_1 = 1 + e^{-\beta\varepsilon}$. For $N$ distinguishable spins, $Z = z_1^N = (1 + e^{-\beta\varepsilon})^N$.
2. Mean energy:
   $$\langle E \rangle = -N\frac{\partial}{\partial\beta}\ln(1 + e^{-\beta\varepsilon}) = \frac{N\varepsilon}{e^{\beta\varepsilon} + 1}$$
3. Heat capacity ($C_V = d\langle E\rangle/dT = -k_B\beta^2 d\langle E\rangle/d\beta$):
   $$C_V = Nk_B (\beta\varepsilon)^2 \frac{e^{\beta\varepsilon}}{(1 + e^{\beta\varepsilon})^2}$$
4. Limits: As $T \to 0$ ($\beta\varepsilon \to \infty$), $C_V \propto (\beta\varepsilon)^2 e^{-\beta\varepsilon} \to 0$ (Third Law). As $T \to \infty$ ($\beta\varepsilon \to 0$), $C_V \propto T^{-2} \to 0$. A characteristic **Schottky peak** appears near $k_B T \approx 0.42\,\varepsilon$.

### Example 2: Fermi Energy & Degeneracy Pressure of a 3D Electron Gas
**Problem:** Derive the Fermi energy $\varepsilon_F$ and zero-temperature pressure $P_0$ of $N$ spin-$\frac{1}{2}$ electrons in volume $V$.

**Solution:**
1. Accounting for spin degeneracy $g_s = 2$, the number of states with $k \le k_F$ equals $N$:
   $$N = 2\cdot\frac{V}{(2\pi)^3}\cdot\frac{4\pi}{3}k_F^3 = \frac{V k_F^3}{3\pi^2} \implies k_F = (3\pi^2 n)^{1/3}$$
   where $n = N/V$.
2. Fermi energy: $\varepsilon_F = \frac{\hbar^2 k_F^2}{2m} = \frac{\hbar^2}{2m}(3\pi^2 n)^{2/3}$.
3. Total ground-state energy: $E_0 = \frac{3}{5}N\varepsilon_F$. Using $P_0 = -\left(\frac{\partial E_0}{\partial V}\right)_N$ with $\varepsilon_F \propto V^{-2/3}$:
   $$P_0 = \frac{2}{3}\frac{E_0}{V} = \frac{2}{5}n\varepsilon_F$$

## 4. Quick Revision Summary & Practice Questions

1. Derive the Sackur–Tetrode entropy for a classical monatomic ideal gas and explain how dividing $Z$ by $N!$ resolves the Gibbs paradox.
2. Using the Stefan–Boltzmann photon gas ($E = aVT^4$, $P = E/(3V)$), show that $S = \frac{4}{3}aVT^3$ and that adiabatic expansion keeps $VT^3 = \text{const}$.
3. Compute the critical temperature $T_c$ for Bose–Einstein condensation of an ideal 3D non-relativistic gas ($n = \zeta(3/2)/\lambda_T^3$, $\zeta(3/2)\approx 2.612$), and explain why BEC does not occur in a uniform 2D ideal gas at finite $T$.
4. Solve the 1D Ising model with periodic boundary conditions using the **transfer matrix** method and prove that magnetization $m(T, h=0) = 0$ for all $T > 0$.

## 5. References & Further Reading — Common Pitfalls & Open References

- **Forgetting $1/N!$ in indistinguishable gases:** Omitting $N!$ violates extensivity of entropy and free energy for identical classical particles.
- **Assuming $\mu \le 0$ for fermions:** $\mu \le \varepsilon_0$ holds strictly for **bosons** (to keep $\langle n_\varepsilon\rangle \ge 0$), whereas for fermions $\mu(T=0) = \varepsilon_F > 0$.
- **Applying mean-field theory in low dimensions:** Mean-field predicts a spurious finite $T_c$ in 1D Ising because it neglects thermal domain-wall fluctuations.
- **Confusing $C_V$ and $C_P$ for solids vs gases:** At room temperature, ideal gases obey $C_P - C_V = Nk_B$, whereas for weakly expanding solids $C_P \approx C_V$.

**Open References:**
- [MIT OpenCourseWare — Statistical Mechanics I](https://ocw.mit.edu/courses/8-333-statistical-mechanics-i-statistical-mechanics-of-particles-fall-2013/)
- [Cambridge DAMTP — Statistical Physics Lecture Notes](https://www.damtp.cam.ac.uk/user/tong/statphys.html)
- [Physics LibreTexts — Thermodynamics & Statistical Mechanics](https://phys.libretexts.org/Bookshelves/Thermodynamics_and_Statistical_Mechanics)
