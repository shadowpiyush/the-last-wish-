# BS-MS `PHY` Photonics, QFT, Quantum Info, Electives & BS/MS Dissertation Guide

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Physics (`PHY`)
> - **Year / Semester:** Year 5, Semester 10
> - **Subject:** `NPH-512` — Programme Elective-VI (Computational Materials Physics / Plasma Astrophysics)
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Photonics, QFT, Quantum Information, Electives & BS/MS Dissertation Guide
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Conceptual Map

The Year 4–5 BS-MS Physics (`PHY`) electives bridge frontier research areas: **Photonics & Nonlinear Optics** (`NPH-403/502`), **Quantum Field Theory** (`NPH-511`), **Quantum Information & Computing** (`NPH-512`), and the capstone **BS Project / MS Dissertation** (`NPH-429`, `NPH-521/522`). Exam and viva preparation center on canonical field quantization, Bloch-sphere qubit gates and entanglement measures, phase-matched nonlinear optics, and rigorous experimental/computational reproducibility.

```mermaid
flowchart TD
    A["BS-MS PHY Years 4-5"] --> B["Photonics & Lasers (NPH-403/502): Cavity Modes & Chi^(2)/Chi^(3)"]
    A --> C["QFT (NPH-511): Canonical Quantization & Feynman Diagrams"]
    A --> D["Quantum Info (NPH-512): Qubits, Density Matrices & Bell Tests"]
    B --> E["Research Execution: NPH-429 & NPH-521/522"]
    C --> E
    D --> E
    E --> F["Error Bars, LaTeX Thesis, Code Archive & Viva Defense"]
```

| Track / Elective | Codes | Core Deliverable & Exam Focus |
|---|---|---|
| **Photonics & Lasers** | `NPH-403/502` | Gaussian beams, cavity finesse, SHG phase matching, optical fibers |
| **Quantum Field Theory** | `NPH-511` | Klein–Gordon/Dirac mode expansions, Wick's theorem, tree-level QED |
| **Quantum Information** | `NPH-512` | Unitary gates, von Neumann entropy, CHSH inequality, BB84 QKD |
| **Research Dissertation** | `NPH-429`, `NPH-521/522` | Hypothesis, analytical/simulation/lab proof, error budget, thesis + viva |

## 2. Key Theorems, Governing Equations & Reference Tables

### Photonics: Gaussian Beams & Nonlinear Phase Matching
For a TEM$_{00}$ Gaussian beam of waist $w_0$ and Rayleigh range $z_R = \pi w_0^2 / \lambda$:

$$w(z) = w_0\sqrt{1 + \left(\frac{z}{z_R}\right)^2}, \qquad \Delta k = k_{2\omega} - 2k_\omega = 0 \text{ (SHG phase matching)}$$

### QFT: Canonical Quantization & Propagators
Real scalar field expansion in natural units ($\hbar = c = 1$):

$$[\hat{a}_{\mathbf{p}}, \hat{a}_{\mathbf{q}}^\dagger] = (2\pi)^3\delta^{(3)}(\mathbf{p}-\mathbf{q}), \qquad D_F(p) = \frac{i}{p^2 - m^2 + i\varepsilon}$$

### Quantum Information Metrics & Gates

| Concept | Definition / Matrix | Key Property |
|---|---|---|
| **Purity** | $\operatorname{Tr}(\rho^2)$ | $=1$ (pure), $=1/d$ (maximally mixed) |
| **von Neumann Entropy** | $S(\rho) = -\operatorname{Tr}(\rho\log_2\rho)$ | Entanglement entropy of bipartite pure state |
| **CHSH Inequality** | $|S| = |\langle AB\rangle + \langle AB'\rangle + \langle A'B\rangle - \langle A'B'\rangle|$ | Classical $\le 2$; Quantum Tsirelson $\le 2\sqrt{2}$ |
| **No-Cloning Theorem** | No unitary $U|\psi\rangle|0\rangle = |\psi\rangle|\psi\rangle$ for all $|\psi\rangle$ | Linearity forbids copying unknown states |

## 3. Original Worked Examples

### Example 1: Entanglement Entropy of a Bell State vs Separable State
**Problem:** Show that $|\Phi^+\rangle = \frac{1}{\sqrt{2}}(|00\rangle + |11\rangle)$ is maximally entangled by computing its reduced density matrix $\rho_A$ and von Neumann entropy $S(\rho_A)$.

**Solution:**
1. Joint density matrix:
   $$\rho_{AB} = |\Phi^+\rangle\langle\Phi^+| = \frac{1}{2}\big(|00\rangle\langle 00| + |00\rangle\langle 11| + |11\rangle\langle 00| + |11\rangle\langle 11|\big)$$
2. Partial trace over subsystem $B$:
   $$\rho_A = \operatorname{Tr}_B(\rho_{AB}) = \frac{1}{2}\big(|0\rangle\langle 0| + |1\rangle\langle 1|\big) = \frac{I_2}{2}$$
3. Purity $\operatorname{Tr}(\rho_A^2) = \frac{1}{4} + \frac{1}{4} = \frac{1}{2} < 1$ (maximally mixed reduced state).
4. Entropy:
   $$S(\rho_A) = -\left(\frac{1}{2}\log_2\frac{1}{2} + \frac{1}{2}\log_2\frac{1}{2}\right) = 1\;\text{ebit}$$
   (Whereas any separable product state $|\psi_A\rangle|\psi_B\rangle$ yields pure $\rho_A$ and $S(\rho_A) = 0$.)

### Example 2: Computing the Rayleigh Range & Divergence of a He–Ne Laser
**Problem:** A He–Ne laser ($\lambda = 633\;\text{nm}$) has minimum waist $w_0 = 0.50\;\text{mm}$. Find its Rayleigh range $z_R$ and far-field half-angle divergence $\theta$.

**Solution:**
1. Rayleigh range:
   $$z_R = \frac{\pi w_0^2}{\lambda} = \frac{\pi(5.0\times 10^{-4})^2}{6.33\times 10^{-7}} \approx 1.24\;\text{m}$$
2. Far-field divergence ($z \gg z_R$):
   $$\theta = \frac{\lambda}{\pi w_0} = \frac{w_0}{z_R} = \frac{5.0\times 10^{-4}}{1.24} \approx 4.03\times 10^{-4}\;\text{rad} \approx 0.023^\circ$$
   At $z = 10\;\text{m}$, the beam radius expands to $w \approx 0.50\sqrt{1 + (10/1.24)^2} \approx 4.06\;\text{mm}$.

## 4. Quick Revision Summary & Practice Questions

1. Prove the **no-cloning theorem** in three lines using inner-product preservation of unitary operators for two non-orthogonal states $|\psi\rangle, |\phi\rangle$.
2. Show explicitly that for a CNOT gate applied to $(H\otimes I)|00\rangle$, the output is $|\Phi^+\rangle$, and construct the quantum circuit preparing $|\Psi^-\rangle$.
3. Explain the physical meaning of the **$i\varepsilon$ prescription** in the Feynman propagator $D_F(p)$ and why it enforces causal time-ordering.
4. For your `NPH-521/522` MS dissertation proposal, write a concise validation plan comparing **analytical limits, numerical convergence (grid/time-step), and systematic error budget**.

## 5. References & Further Reading — Common Pitfalls & Open References

- **Confusing waist radius $w_0$ with beam diameter $2w_0$:** Always check whether a problem quotes $1/e^2$ intensity radius or full diameter before plugging into $z_R = \pi w_0^2/\lambda$.
- **Forgetting natural-unit restorations in QFT:** To convert cross-sections from $\text{GeV}^{-2}$ to barns, remember $\hbar c \approx 0.1973\;\text{GeV}\cdot\text{fm}$.
- **Claiming mixed state = entangled:** Classical correlation ($\frac{1}{2}|00\rangle\langle 00| + \frac{1}{2}|11\rangle\langle 11|$) gives $S(\rho_A)=1$ too! Only for **pure** bipartite states does $S(\rho_A)>0$ prove entanglement; mixed states need negativity/concurrence.
- **Skipping error budgets in dissertations:** Examiners expect both **statistical** (Poisson/repeat-run) and **systematic** (calibration, finite-size, truncation) uncertainties separated clearly.

**Open References:**
- [Cambridge DAMTP — Quantum Field Theory Lecture Notes](https://www.damtp.cam.ac.uk/user/tong/qft.html)
- [MIT OpenCourseWare — Quantum Information Science](https://ocw.mit.edu/courses/8-370x-quantum-information-science-i-part-1-spring-2018/)
- [arXiv — Quantum Physics & Optics Preprints](https://arxiv.org/list/quant-ph/recent)
