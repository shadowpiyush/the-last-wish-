# Quantum Mechanics — Foundations

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `NPH-101` — Engineering Physics
> - **Unit:** Unit 2 — Quantum Mechanics
> - **Topic:** Quantum Mechanics Foundations (Wave–Particle Duality, de Broglie Matter Waves, Phase & Group Velocity, Heisenberg Uncertainty Principle, Wavefunction Interpretation, Schrödinger Wave Equation)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

At atomic and sub-atomic scales, classical physics fails dramatically: it predicts atoms should collapse instantaneously by radiating energy, fails to explain sharp atomic spectra, and cannot account for electron diffraction through crystals. **Quantum Mechanics** resolves these paradoxes by describing matter through complex probability **wavefunctions** $\psi(\mathbf{r}, t)$.

```mermaid
flowchart LR
    A["Wave–Particle Duality<br/>λ = h / p"] --> B["Wave Packets<br/>v_g = dω/dk = v_particle"]
    B --> C["Heisenberg Uncertainty<br/>Δx·Δp ≥ ħ/2"]
    C --> D["Wavefunction ψ(r,t)<br/>Born Rule: |ψ|² dV"]
    D --> E["Schrödinger Equation<br/>Time-Dependent &<br/>Time-Independent"]
```

- **de Broglie Hypothesis (1924):** Every moving particle carries an associated wavelength $\lambda = h/p$. Confirmed experimentally by the **Davisson–Germer** electron-diffraction experiment on a nickel crystal.
- **Phase vs Group Velocity:** A single infinite plane wave moves at $v_p = \omega/k$ (which for a relativistic matter wave exceeds $c$ and carries no signal). A localized particle corresponds to a *wave packet* moving at the **group velocity** $v_g = d\omega/dk$, which exactly equals the particle's classical/relativistic speed!
- **Heisenberg Uncertainty Principle:** Conjugate observables (position/momentum, energy/time) cannot simultaneously be pinned down with zero spread. This is an intrinsic wave property (Fourier trade-off), *not* a flaw in measuring instruments.
- **Born Statistical Interpretation:** $|\psi(x,t)|^2\,dx$ equals the probability of detecting the particle within $[x, x+dx]$. Physical wavefunctions must be finite, single-valued, continuous, square-integrable, and have continuous first derivatives (unless potential is infinite).

---

## 2. Standard Formulas, Derivations & Theorems

- **de Broglie Wavelength:**
  $$\lambda = \frac{h}{p} = \frac{h}{mv} \quad\text{(non-relativistic)}, \qquad \lambda_{\text{electron}} \approx \frac{12.27}{\sqrt{V}}\,\text{Å}\ \text{ (after accelerating through }V\text{ volts)}$$
- **Phase & Group Velocity:**
  $$v_p = \frac{\omega}{k}, \qquad v_g = \frac{d\omega}{dk} = v_p - \lambda\frac{dv_p}{d\lambda}$$
  For non-relativistic free particles ($E = p^2/2m \implies \omega = \hbar k^2/2m$), $v_g = \hbar k/m = v$ and $v_p = v/2$.
- **Heisenberg Uncertainty Relations:**
  $$\Delta x\,\Delta p_x \ge \frac{\hbar}{2}, \qquad \Delta E\,\Delta t \ge \frac{\hbar}{2} \qquad\left(\hbar = \frac{h}{2\pi} \approx 1.055\times 10^{-34}\,\text{J·s}\right)$$
- **Normalization Condition (1D):**
  $$\int_{-\infty}^{\infty} |\psi(x, t)|^2\,dx = 1$$
- **Time-Dependent Schrödinger Equation (1D):**
  $$i\hbar\frac{\partial \Psi}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2 \Psi}{\partial x^2} + V(x)\Psi$$
- **Time-Independent Schrödinger Equation (for stationary states $\Psi(x,t) = \psi(x)e^{-iEt/\hbar}$):**
  $$-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} + V(x)\psi = E\psi \quad\Longleftrightarrow\quad \frac{d^2\psi}{dx^2} + \frac{2m}{\hbar^2}(E - V(x))\psi = 0$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Why Electrons Cannot Reside Inside an Atomic Nucleus
**Problem:** Estimate the minimum kinetic energy of an electron confined inside a nucleus of diameter $2r \approx 10^{-14}\,\text{m}$, and compare with observed beta-decay energies (~few MeV).

**Solution:**
1. Uncertainty in position: $\Delta x \approx 10^{-14}\,\text{m}$.
2. Minimum momentum spread:
   $$p_{\min} \approx \Delta p \ge \frac{\hbar}{2\Delta x} = \frac{1.055\times 10^{-34}}{2\times 10^{-14}} \approx 5.27\times 10^{-21}\,\text{kg·m/s}$$
3. Because $p_{\min}c \approx (5.27\times 10^{-21})(3\times 10^8) / (1.602\times 10^{-13}) \approx 9.9\,\text{MeV} \gg m_e c^2 = 0.511\,\text{MeV}$, use the relativistic energy relation:
   $$E \approx p_{\min}c \approx 9.9\,\text{MeV}$$
   Since beta-decay electrons emerge with only ~1–4 MeV (and nuclear electrostatic binding is much weaker), electrons cannot be permanently bound inside the nucleus!

### Worked Example 2 — Normalization Constant
**Problem:** Normalize $\psi(x) = A e^{-\alpha |x|}$ on $(-\infty, \infty)$ for $\alpha > 0$.

**Solution:**
$$\int_{-\infty}^{\infty} |A|^2 e^{-2\alpha|x|}\,dx = 2|A|^2 \int_0^\infty e^{-2\alpha x}\,dx = 2|A|^2 \cdot \frac{1}{2\alpha} = \frac{|A|^2}{\alpha} = 1 \implies A = \sqrt{\alpha}$$

### Practice Questions (Exam-Style)
1. Show that for a relativistic free particle with $E^2 = p^2 c^2 + m_0^2 c^4$, the product of phase and group velocities satisfies $v_p v_g = c^2$.
2. Calculate the de Broglie wavelength of a neutron ($m = 1.675\times 10^{-27}\,\text{kg}$) having thermal energy $k_B T$ at $T = 300\,\text{K}$.
3. State all five admissibility (well-behavedness) conditions on a physical quantum wavefunction $\psi(x)$.
4. An excited atomic state lives for $\Delta t = 10^{-8}\,\text{s}$. Estimate the natural spectral linewidth $\Delta E$ and wavelength spread $\Delta\lambda$ around $\lambda = 500\,\text{nm}$.

---

## 4. Quick Revision Summary

- **de Broglie applies universally:** Macroscopic objects simply have unobservably tiny wavelengths because $m$ is huge.
- **Wavefunctions carry probability *amplitude*, not probability:** Always take $|\psi|^2 = \psi^*\psi$ to get probability density.
- **Common Exam Pitfalls:**
  - Using $\Delta x \Delta p \ge h$ vs $\hbar/2$ inconsistently—state clearly which convention you use (standard rigorous lower bound is $\hbar/2$).
  - Applying non-relativistic $K = p^2/2m$ to MeV-scale electrons (always compare $pc$ to $0.511\,\text{MeV}$!).

---

## 5. References & Further Reading

1. **OpenStax (Rice University)** — Ling, Sanny, Moebs, *University Physics Volume 3* (Ch. 6–7: Photons, Matter Waves & Quantum Mechanics). Official URL: https://openstax.org/details/books/university-physics-volume-3
2. **MIT OpenCourseWare** — *8.04 Quantum Physics I*. Official URL: https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/
3. **NPTEL / SWAYAM** — *Quantum Mechanics I / Engineering Physics*. Official URL: https://nptel.ac.in/
