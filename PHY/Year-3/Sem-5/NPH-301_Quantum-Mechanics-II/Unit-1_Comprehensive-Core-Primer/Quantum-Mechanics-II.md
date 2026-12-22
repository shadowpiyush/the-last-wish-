# Quantum Mechanics I & II

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Physics (`PHY`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NPH-301` — Quantum Mechanics-II
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Quantum Mechanics I & II (Schrödinger, angular momentum, perturbation, WKB, scattering, Dirac basics)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Conceptual Map

Quantum Mechanics I & II progresses from wave mechanics and Hilbert-space Dirac notation to angular-momentum algebra, approximation techniques for non-solvable Hamiltonians, elastic scattering theory, and relativistic spin-$\frac{1}{2}$ electrons. Exam problems frequently combine ladder-operator matrix elements, degenerate/non-degenerate perturbation splits, WKB tunneling exponents, Born approximation form factors, and Dirac spinor/commutator identities.

```mermaid
flowchart TD
    A["Schrodinger Equation, Hilbert Space & Dirac Notation"] --> B["Exact Solutions: HO Ladder Ops, Hydrogen & Angular Momentum"]
    B --> C["Spin, Pauli Matrices & Clebsch-Gordan Addition"]
    B --> D["Approximations: TI/TD Perturbation, Variational & WKB"]
    D --> E["Scattering Theory: Partial Waves, Phase Shifts & Born"]
    C --> F["Relativistic QM: Klein-Gordon & Dirac Equation"]
```

| Topic | Key Formalism | High-Yield Exam Deliverable |
|---|---|---|
| **QM I Core** | $\hat{a}, \hat{a}^\dagger$, spherical harmonics $Y_l^m$, Pauli $\sigma_i$ | Uncertainty product, $\mathbf{L}^2/L_z$ spectrum, addition of two spins |
| **TI Perturbation** | $E_n^{(1)}, E_n^{(2)}$; degenerate matrix diagonalization | Stark effect (linear vs quadratic), fine structure, Zeeman splitting |
| **TD Perturbation** | Interaction picture, Fermi's Golden Rule | Transition rate $W_{i\to f}$, electric-dipole selection rules |
| **WKB & Scattering** | Connection formulas; $f(\theta)$ partial waves & Born | Barrier tunneling factor, optical theorem, differential $d\sigma/d\Omega$ |
| **Dirac Basics** | $(i\gamma^\mu \partial_\mu - mc/\hbar)\psi = 0$ | Rest-frame energy $\pm mc^2$, spin-orbit coupling, Klein paradox |

## 2. Key Theorems, Governing Equations & Reference Tables

### Angular Momentum & Addition Rules
With $[\hat{J}_i, \hat{J}_j] = i\hbar\epsilon_{ijk}\hat{J}_k$, simultaneous eigenstates $|j, m\rangle$ satisfy $\hat{J}^2|j,m\rangle = \hbar^2 j(j+1)|j,m\rangle$ and $\hat{J}_\pm|j,m\rangle = \hbar\sqrt{j(j+1)-m(m\pm 1)}|j,m\pm 1\rangle$. Combining $j_1$ and $j_2$ produces $|j_1 - j_2| \le j \le j_1 + j_2$.

### Summary of Approximation Methods

| Method | Core Formula | Validity Regime |
|---|---|---|
| **Non-Degenerate PT** | $E_n^{(1)} = \langle n^0|H'|n^0\rangle$, $E_n^{(2)} = \sum_{m\neq n}\frac{|\langle m^0|H'|n^0\rangle|^2}{E_n^0 - E_m^0}$ | $|H'_{mn}| \ll |E_n^0 - E_m^0|$ |
| **Fermi's Golden Rule** | $W_{i\to f} = \frac{2\pi}{\hbar}|\langle f|V|i\rangle|^2 \rho(E_f)$ | Weak harmonic/constant $V$, continuum $f$ |
| **WKB Tunneling** | $T \approx \exp\!\left(-\frac{2}{\hbar}\int_{x_1}^{x_2}\sqrt{2m(V(x)-E)}\,dx\right)$ | Slowly varying $V(x)$ ($|\lambda'| \ll 1$) |
| **First Born Scattering** | $f_B(\theta) = -\frac{m}{2\pi\hbar^2}\int e^{-i\mathbf{q}\cdot\mathbf{r}}V(\mathbf{r})\,d^3r$ | High energy or weak potential ($|V| \ll E$) |

### Dirac Algebra & Optical Theorem
The Dirac matrices satisfy $\{\gamma^\mu, \gamma^\nu\} = 2\eta^{\mu\nu} I_4$ (signature $(+,-,-,-)$), yielding the relativistic dispersion $E = \pm\sqrt{p^2c^2 + m^2c^4}$. Elastic scattering conserves probability via the **optical theorem**: $\sigma_{\text{tot}} = \frac{4\pi}{k}\operatorname{Im} f(\theta=0)$.

## 3. Original Worked Examples

### Example 1: First- and Second-Order Perturbation for a Harmonic Oscillator
**Problem:** A 1D harmonic oscillator ($H_0 = \hbar\omega(\hat{a}^\dagger\hat{a} + \frac{1}{2})$) is perturbed by $H' = \lambda \hat{x}^3$. Find $E_n^{(1)}$ and explain the sign of $E_0^{(2)}$.

**Solution:**
1. Recall $\hat{x} = \sqrt{\frac{\hbar}{2m\omega}}(\hat{a} + \hat{a}^\dagger)$. Because $\hat{x}^3$ is an **odd** operator (parity $-1$) while harmonic-oscillator eigenstates $|n\rangle$ have definite parity $(-1)^n$:
   $$E_n^{(1)} = \langle n|\lambda\hat{x}^3|n\rangle = 0$$
2. For the ground state $n=0$, every intermediate state $m > 0$ has $E_0^0 - E_m^0 < 0$ while $|\langle m|H'|0\rangle|^2 \ge 0$. Thus $E_0^{(2)} < 0$ strictly (second-order perturbation *always* lowers the ground-state energy).
3. Expanding $(\hat{a}+\hat{a}^\dagger)^3|0\rangle = 3|1\rangle + \sqrt{6}|3\rangle$ gives nonzero matrix elements only for $m=1$ and $m=3$:
   $$E_0^{(2)} = -\frac{\lambda^2}{\hbar\omega}\left(\frac{\hbar}{2m\omega}\right)^3\left(\frac{9}{1} + \frac{6}{3}\right) = -\frac{11\,\lambda^2\hbar^2}{8 m^3 \omega^4}$$

### Example 2: First Born Differential Cross-Section for a Yukawa Potential
**Problem:** Compute $f_B(\theta)$ and $d\sigma/d\Omega$ for the Yukawa potential $V(r) = \frac{g e^{-\mu r}}{r}$ (momentum transfer $q = 2k\sin(\theta/2)$).

**Solution:**
1. Evaluate the Fourier transform in spherical coordinates with $\mathbf{q}$ along the $z$-axis:
   $$f_B(\theta) = -\frac{m}{2\pi\hbar^2}\cdot 2\pi \int_0^\infty r^2\,dr \frac{g e^{-\mu r}}{r} \int_{-1}^1 e^{-iqr u}\,du$$
2. Since $\int_{-1}^1 e^{-iqru}\,du = \frac{2\sin(qr)}{qr}$, use $\int_0^\infty e^{-\mu r}\sin(qr)\,dr = \frac{q}{\mu^2 + q^2}$:
   $$f_B(\theta) = -\frac{2mg}{\hbar^2(\mu^2 + q^2)}$$
3. Differential cross-section:
   $$\frac{d\sigma}{d\Omega} = |f_B(\theta)|^2 = \frac{4m^2 g^2}{\hbar^4\left(\mu^2 + 4k^2\sin^2(\theta/2)\right)^2}$$
   Taking $\mu \to 0$ recovers the exact **Rutherford scattering** formula ($\propto \sin^{-4}(\theta/2)$).

## 4. Quick Revision Summary & Practice Questions

1. Prove that the Pauli matrices satisfy $\sigma_i\sigma_j = \delta_{ij}I + i\epsilon_{ijk}\sigma_k$, and compute $\exp(-i\theta\,\hat{n}\cdot\boldsymbol{\sigma}/2)$.
2. Using degenerate perturbation theory on the $n=2$ hydrogen manifold ($2s, 2p_0, 2p_{\pm 1}$), calculate the linear Stark splitting caused by $H' = e\mathcal{E}z$.
3. Apply the WKB tunneling formula to estimate the transmission probability through an inverted parabolic or triangular field-emission barrier $V(x) = V_0 - e\mathcal{E}x$ ($x>0$).
4. Explain why the Klein–Gordon equation yields non-positive-definite probability density and how the Dirac equation resolves this (yet predicts negative-energy antiparticle states).

## 5. References & Further Reading — Common Pitfalls & Open References

- **Skipping degenerate subspace check:** Applying non-degenerate $E_n^{(2)}$ inside a degenerate shell causes division by zero; diagonalize $H'$ within the degenerate subspace first.
- **Wrong sign in momentum transfer $\mathbf{q}$:** Define $\mathbf{q} = \mathbf{k}_f - \mathbf{k}_i$ consistently ($|\mathbf{q}| = 2k\sin(\theta/2)$) for elastic scattering.
- **Treating $\sigma_{\text{tot}}$ via real part:** The optical theorem relates total cross-section to $\operatorname{Im} f(0)$, not $\operatorname{Re} f(0)$ or $|f(0)|$.
- **Forgetting antisymmetrization for identical fermions:** Two spin-$\frac{1}{2}$ electrons in a spin-triplet ($S=1$, symmetric) *must* occupy an antisymmetric spatial state.

**Open References:**
- [MIT OpenCourseWare — Quantum Physics I–III](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/)
- [Physics LibreTexts — Quantum Mechanics](https://phys.libretexts.org/Bookshelves/Quantum_Mechanics)
- [Cambridge DAMTP — Quantum Mechanics & Relativistic QM](https://www.damtp.cam.ac.uk/user/tong/qm.html)
