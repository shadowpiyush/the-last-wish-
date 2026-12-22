# Quantum Chemistry, Group Theory & Molecular Spectroscopy

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Chemistry (`CHY`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `NCY-206` — Physical Chemistry-II (Quantum Chemistry & Electrochemistry)
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Quantum Chemistry, Group Theory & Molecular Spectroscopy (postulates, MOT, symmetry, character tables, IR/Raman/NMR/ESR)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Conceptual Map

This module links quantum postulates directly to molecular orbital construction, point-group symmetry, and the selection rules governing electromagnetic absorption and scattering. On BS-MS exams, reducing a $3N$ Cartesian representation via character tables and predicting IR/Raman activity or NMR splitting trees are standard high-weightage problems.

```mermaid
flowchart TD
    A["Quantum Postulates, Operators & Commutators"] --> B["Model Systems: PIB, HO, Rigid Rotor & H-Atom"]
    B --> C["Approximation Methods: Variation, Perturbation & MOT/Huckel"]
    C --> D["Point-Group Symmetry & Character Tables"]
    D --> E["Selection Rules: Direct Products"]
    E --> F["Spectroscopy: Rotational, IR, Raman, UV-Vis, NMR & ESR"]
```

| Spectroscopy | Spectral Region | Molecular Property Required | Primary Selection Rule |
|---|---|---|---|
| **Microwave (Rotational)** | $\sim 1\text{–}100\;\text{cm}^{-1}$ | Permanent electric dipole $\mu \neq 0$ | $\Delta J = \pm 1$ |
| **IR (Vibrational)** | $400\text{–}4000\;\text{cm}^{-1}$ | Dipole change $(\partial\mu/\partial q)_0 \neq 0$ | $\Delta v = \pm 1$ (HO) |
| **Raman** | Visible/NIR shift | Polarizability change $(\partial\alpha/\partial q)_0 \neq 0$ | $\Delta J = 0, \pm 2$; $\Delta v = \pm 1$ |
| **NMR** | MHz (RF) | Nuclear spin $I \neq 0$ in $\mathbf{B}_0$ | $\Delta m_I = \pm 1$ |
| **ESR/EPR** | GHz (MW) | Unpaired electron spin $S \neq 0$ | $\Delta m_S = \pm 1, \Delta m_I = 0$ |

## 2. Key Theorems, Governing Equations & Reference Tables

### Postulates, Uncertainty & Variational Principle
Hermitian operators ($\hat{A}^\dagger = \hat{A}$) guarantee real eigenvalues and orthogonal eigenfunctions. For incompatible observables, $[\hat{A},\hat{B}] = i\hbar\hat{C}$ imposes $\sigma_A \sigma_B \ge \frac{1}{2}|\langle[\hat{A},\hat{B}]\rangle|$. For any normalized trial wavefunction $\phi$:

$$E[\phi] = \frac{\langle \phi | \hat{H} | \phi \rangle}{\langle \phi | \phi \rangle} \ge E_0$$

### Great Orthogonality Theorem & Reduction Formula
For a point group of order $h$ with class sizes $n_c$, reducible representation characters $\chi_{\text{red}}(R)$, and irreducible representation characters $\chi_i(R)$, the multiplicity $a_i$ of irrep $\Gamma_i$ is:

$$a_i = \frac{1}{h}\sum_c n_c \chi_{\text{red}}(R)\chi_i^*(R)$$

### Spectral Governing Equations
- **Harmonic Oscillator + Anharmonicity:** $\tilde{\nu}_v = \tilde{\omega}_e(v+\frac{1}{2}) - \tilde{\omega}_e x_e(v+\frac{1}{2})^2$.
- **Rigid Rotor Line Spacing:** $B = \frac{h}{8\pi^2 c I}$; rotational lines occur at $2B(J+1)$ (spacing $2B$).
- **Mutual Exclusion Rule:** In centrosymmetric molecules ($i$ present), no vibrational mode is simultaneously IR- and Raman-active (`u` = IR-possible, `g` = Raman-possible).
- **ESR Hyperfine Splitting:** For $N$ equivalent nuclei of spin $I$, the line count is $2NI+1$ with resonance at $h\nu = g\mu_B B_0$.

## 3. Original Worked Examples

### Example 1: Symmetry Analysis of Water ($C_{2v}$) Vibrational Modes
**Problem:** Determine the symmetry labels and IR/Raman activity of the normal modes of $\text{H}_2\text{O}$ ($C_{2v}$, $h=4$; classes $E, C_2, \sigma_v(xz), \sigma_v'(yz)$).

**Solution:**
1. Each unshifted atom contributes $(3, -1, +1, +1)$ under $(E, C_2, \sigma_v, \sigma_v')$ to $\chi_{3N}$:
   - $E$: 3 unshifted $\to 9$
   - $C_2$: 1 unshifted (O) $\to -1$
   - $\sigma_v(xz)$ (perpendicular to molecular plane): 1 unshifted (O) $\to +1$
   - $\sigma_v'(yz)$ (molecular plane): 3 unshifted $\to +3$
   Thus $\chi_{3N} = (9, -1, 1, 3)$.
2. Applying $a_i = \frac{1}{4}\sum n_c \chi_{3N}\chi_i$ with $C_{2v}$ character table ($A_1:1,1,1,1$; $A_2:1,1,-1,-1$; $B_1:1,-1,1,-1$; $B_2:1,-1,-1,1$):
   $$\Gamma_{3N} = 3A_1 + A_2 + 2B_1 + 3B_2$$
3. Subtract translations ($A_1(z), B_1(x), B_2(y)$) and rotations ($A_2(R_z), B_1(R_y), B_2(R_x)$):
   $$\Gamma_{\text{vib}} = 2A_1 + B_2$$
4. Because $A_1$ transforms as $z$ (and $x^2,y^2,z^2$) and $B_2$ transforms as $y$ (and $yz$), **all three modes** (symmetric stretch, bend, antisymmetric stretch) are both IR- and Raman-active.

### Example 2: Hückel Secular Determinant for the Allyl System
**Problem:** Compute the Hückel $\pi$-MO energies for the allyl radical ($\text{CH}_2\text{=CH-CH}_2^\bullet$).

**Solution:**
1. Set $x = (\alpha - E)/\beta$. The tridiagonal secular determinant is:
   $$\begin{vmatrix} x & 1 & 0 \\ 1 & x & 1 \\ 0 & 1 & x \end{vmatrix} = x(x^2 - 1) - x = x(x^2 - 2) = 0$$
2. Roots: $x = 0, \pm\sqrt{2}$, yielding energies $E_1 = \alpha + \sqrt{2}\beta$ (bonding), $E_2 = \alpha$ (nonbonding), $E_3 = \alpha - \sqrt{2}\beta$ (antibonding; since $\beta < 0$).
3. Filling 3 $\pi$-electrons gives total $\pi$ energy $E_\pi = 2(\alpha + \sqrt{2}\beta) + \alpha = 3\alpha + 2\sqrt{2}\beta$, and delocalization energy $(2\sqrt{2}-2)\beta \approx 0.828\beta$.

## 4. Quick Revision Summary & Practice Questions

1. Show that $[\hat{L}_x, \hat{L}_y] = i\hbar\hat{L}_z$ and explain why a particle cannot simultaneously have sharp eigenvalues of $\hat{L}_x$ and $\hat{L}_y$.
2. Using the Birge–Sponer extrapolation plot of $\Delta\tilde{G}_{v+1/2}$ vs $(v+1)$, explain how to determine the dissociation energy $D_0$ of a diatomic molecule.
3. Reduce $\Gamma_{3N}$ for $\text{NH}_3$ ($C_{3v}$) into irreducible representations and identify the IR- and Raman-active vibrations.
4. Predict the ESR hyperfine splitting pattern and intensity ratios for the naphthalene radical anion ($D_{2h}$, two sets of four equivalent protons with $a_1 \approx 4.9\;\text{G}$ and $a_2 \approx 1.8\;\text{G}$).

## 5. References & Further Reading — Common Pitfalls & Open References

- **Forgetting sign of $\beta$ in Hückel theory:** Because the resonance integral $\beta < 0$, the *lowest* energy MO corresponds to the largest *positive* coefficient of $\beta$ (e.g., $\alpha + 2\beta$ for benzene).
- **Wrong character contribution for rotation:** Recall $\text{tr}(R_\theta) = 1 + 2\cos\theta$, so $C_3$ gives $0$, $C_4$ gives $+1$, and $C_2$ gives $-1$—not $-3$.
- **Overlooking Raman depolarization ratio:** Totally symmetric vibrations produce polarized Raman bands ($\rho < 3/4$), while non-totally symmetric modes are depolarized ($\rho = 3/4$).
- **Confusing NMR vs ESR line formulas:** Spin-$\frac{1}{2}$ nuclei give $N+1$ (Pascal's triangle), whereas higher-spin nuclei (e.g., $^{14}\text{N}$, $I=1$) give $2NI+1$ with non-binomial weights (`1:1:1`, `1:2:3:2:1`).

**Open References:**
- [Chemistry LibreTexts — Quantum Chemistry & Spectroscopy](https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Quantum_Chemistry_with_Applications_in_Spectroscopy_(Fleming))
- [MIT OpenCourseWare — Introductory Quantum Chemistry](https://ocw.mit.edu/courses/5-61-physical-chemistry-fall-2017/)
- [NPTEL — Group Theory & Molecular Spectroscopy](https://nptel.ac.in/)
