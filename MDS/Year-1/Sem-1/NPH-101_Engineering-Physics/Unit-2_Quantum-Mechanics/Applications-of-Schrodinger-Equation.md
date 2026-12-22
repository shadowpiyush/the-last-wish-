# Applications of the Schrödinger Equation

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `NPH-101` — Engineering Physics
> - **Unit:** Unit 2 — Quantum Mechanics
> - **Topic:** Applications of Schrödinger Wave Equation (Free Particle, 1D & 3D Particle in a Box, Quantum Harmonic Oscillator, Potential Step & Tunneling)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Solving the Time-Independent Schrödinger Equation (TISE) in idealized potentials explains why **energy quantization**, **zero-point energy**, **degeneracy**, and **quantum tunneling** occur naturally—no ad-hoc rules needed!

```mermaid
flowchart TD
    A["Solve −(ħ²/2m)ψ'' + V(x)ψ = Eψ"] --> B["Free Particle (V = 0)<br/>Continuous Spectrum E ≥ 0"]
    A --> C["1D Infinite Box (0 < x < L)<br/>Discrete E_n ∝ n² / L²"]
    C --> D["3D Cubic Box<br/>Degeneracy of Distinct (n_x, n_y, n_z)"]
    A --> E["Harmonic Oscillator (½kx²)<br/>Equal Spacing E_v = (v + ½)ħω"]
    A --> F["Finite Barrier (E < V₀)<br/>Exponential Decay → Tunneling"]
```

- **Free Particle ($V = 0$):** Any $E \ge 0$ is allowed (continuous spectrum). Solutions are oscillating plane waves $e^{\pm ikx}$.
- **1D Infinite Potential Well (Particle in a Box):** Impenetrable walls force $\psi(0) = \psi(L) = 0$. Only standing waves fitting an integer number of half-wavelengths survive, producing **quantized energies** $E_n \propto n^2$ and a non-zero **ground-state (zero-point) energy** $E_1 > 0$ required by the uncertainty principle.
- **3D Box & Degeneracy:** In a cubic box ($L_x=L_y=L_z=L$), distinct quantum triplets such as $(2,1,1)$, $(1,2,1)$, and $(1,1,2)$ share identical energy ($n_x^2+n_y^2+n_z^2 = 6$)—a **3-fold degenerate** level.
- **Quantum Harmonic Oscillator:** Models molecular vibrations and crystal phonons. Unlike the box, energy levels are **equally spaced** by $\hbar\omega$, with zero-point energy $\frac{1}{2}\hbar\omega$.
- **Quantum Tunneling:** When a particle meets a thin barrier taller than its energy ($E < V_0$), the wavefunction decays exponentially *inside* the barrier instead of dropping abruptly to zero. If the barrier is narrow enough, a finite transmitted wave emerges on the far side—powering **flash memory, tunnel diodes, scanning tunneling microscopes (STM), and stellar fusion**.

---

## 2. Standard Formulas, Derivations & Theorems

### 2.1 1D Particle in an Infinite Box of Width $L$
Inside $0 < x < L$ ($V = 0$): $\psi'' + k^2\psi = 0$ where $k = \sqrt{2mE}/\hbar$.
Applying $\psi(0) = 0$ eliminates $\cos(kx)$; applying $\psi(L) = 0$ forces $kL = n\pi$ ($n = 1, 2, 3, \ldots$).
- **Normalized Eigenfunctions:**
  $$\psi_n(x) = \sqrt{\frac{2}{L}}\sin\!\left(\frac{n\pi x}{L}\right)$$
- **Energy Eigenvalues:**
  $$E_n = \frac{n^2 h^2}{8mL^2} = \frac{n^2 \pi^2 \hbar^2}{2mL^2}, \qquad n = 1, 2, 3, \ldots$$

### 2.2 3D Particle in a Rectangular Box ($L_x, L_y, L_z$)
$$\psi_{n_x,n_y,n_z}(x,y,z) = \sqrt{\frac{8}{L_x L_y L_z}}\sin\!\frac{n_x\pi x}{L_x}\sin\!\frac{n_y\pi y}{L_y}\sin\!\frac{n_z\pi z}{L_z}$$
$$E_{n_x,n_y,n_z} = \frac{h^2}{8m}\left(\frac{n_x^2}{L_x^2} + \frac{n_y^2}{L_y^2} + \frac{n_z^2}{L_z^2}\right)$$

### 2.3 Quantum Harmonic Oscillator ($V(x) = \frac{1}{2}m\omega^2 x^2$)
$$E_v = \left(v + \frac{1}{2}\right)\hbar\omega, \qquad v = 0, 1, 2, \ldots$$

### 2.4 Rectangular Barrier Tunneling ($E < V_0$, width $a$)
Decay constant inside barrier: $\kappa = \frac{\sqrt{2m(V_0 - E)}}{\hbar}$. For a thick/tall barrier ($\kappa a \gg 1$), the transmission probability scales exponentially:
$$T \approx \frac{16E(V_0 - E)}{V_0^2}\,e^{-2\kappa a}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Electron in a 1 nm Quantum Well
**Problem:** Find the first two energy levels (in eV) of an electron trapped in a 1D infinite box of width $L = 1.0\,\text{nm}$, and the wavelength of the photon emitted during the $n = 2 \to 1$ transition.

**Solution:**
1. Ground state ($n = 1$):
   $$E_1 = \frac{(6.626\times 10^{-34})^2}{8(9.109\times 10^{-31})(10^{-9})^2} \approx 6.025\times 10^{-20}\,\text{J} \approx 0.376\,\text{eV}$$
2. First excited state ($n = 2$): $E_2 = 4 E_1 = 1.504\,\text{eV}$.
3. Emitted photon energy: $\Delta E = E_2 - E_1 = 1.128\,\text{eV}$.
4. Wavelength: $\lambda = \frac{1240\,\text{eV·nm}}{1.128\,\text{eV}} \approx 1099\,\text{nm}$ (near-infrared!).

### Worked Example 2 — Probability in a Sub-Interval
**Problem:** For an electron in state $n = 1$ of a box $[0, L]$, calculate the probability of finding it inside the central quarter $\left[\frac{3L}{8}, \frac{5L}{8}\right]$.

**Solution:**
$$P = \frac{2}{L}\int_{3L/8}^{5L/8} \sin^2\!\left(\frac{\pi x}{L}\right)dx = \frac{1}{L}\int_{3L/8}^{5L/8} \left(1 - \cos\frac{2\pi x}{L}\right)dx$$
$$= \left[\frac{x}{L} - \frac{1}{2\pi}\sin\frac{2\pi x}{L}\right]_{3L/8}^{5L/8} = \frac{1}{4} - \frac{1}{2\pi}\left(\sin\frac{5\pi}{4} - \sin\frac{3\pi}{4}\right) = \frac{1}{4} + \frac{\sqrt{2}}{2\pi} \approx 0.475$$
*(Nearly 48% of the probability sits in just 25% of the box width because $|\psi_1|^2$ peaks at the center!)*

### Practice Questions (Exam-Style)
1. List the quantum numbers $(n_x, n_y, n_z)$ and degeneracy of the first four distinct energy levels of a cubic box.
2. Explain qualitatively why $n = 0$ is forbidden for a particle in an infinite box, yet $v = 0$ *is* allowed for a harmonic oscillator.
3. A 2 eV electron strikes a 5 eV barrier of width $0.5\,\text{nm}$. Estimate the tunneling probability $T$.
4. Prove that distinct eigenstates $\psi_m$ and $\psi_n$ ($m \neq n$) of the 1D infinite box are mutually orthogonal on $[0, L]$.

---

## 4. Quick Revision Summary

- **Scaling laws to memorize:** Box $E_n \propto n^2 / L^2$ (smaller dot $\to$ bluer fluorescence!); Harmonic oscillator $E_v \propto (v + 1/2)\omega$.
- **Node count:** For the 1D box, $\psi_n$ has $n - 1$ interior nodes.
- **Common Exam Pitfalls:**
  - Using $n = 0$ for the 1D box (that yields $\psi \equiv 0$, trivial/unnormalizable!).
  - Forgetting the factor of $2$ inside the exponent $e^{-2\kappa a}$ when computing tunneling *probability* $T = |t|^2$ rather than amplitude.

---

## 5. References & Further Reading

1. **OpenStax (Rice University)** — *University Physics Volume 3* (Ch. 7: Quantum Mechanics). Official URL: https://openstax.org/details/books/university-physics-volume-3
2. **MIT OpenCourseWare** — *8.04 Quantum Physics I*. Official URL: https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/
3. **NPTEL / SWAYAM** — *Engineering Physics (Quantum Mechanics Module)*. Official URL: https://nptel.ac.in/
