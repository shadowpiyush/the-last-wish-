# Nuclear & Particle Physics, Electrodynamics/Plasma, Spectroscopy, GR & Cosmology

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Physics (`PHY`)
> - **Year / Semester:** Year 4, Semester 8
> - **Subject:** `NPH-402` — General Theory of Relativity & Cosmology
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Nuclear & Particle Physics, Electrodynamics/Plasma, Spectroscopy, GR & Cosmology
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Conceptual Map

Upper-division `PHY` courses (`NPH-303/304/307/402/503`) span nature's smallest and largest scales: nuclear binding and Standard Model gauge interactions, relativistic covariant electrodynamics and plasma screening, fine/hyperfine atomic spectroscopy, curved spacetime in General Relativity, and FLRW cosmic expansion. Exams reward fast conservation-law checks, covariant index manipulation, and estimating physical scales (Debye length, Schwarzschild radius, Q-value).

```mermaid
flowchart TD
    A["Nuclear & Particle (NPH-303): SEMF, Shell Model & Standard Model"] --> B["Conservation Laws: B, L, Q, I3, S, C & Feynman Rules"]
    C["Relativistic ED & Plasma (NPH-304): F_uv, Larmor & Debye Length"] --> D["Langmuir Waves & Alfven MHD"]
    E["Atomic/Molecular Spectroscopy (NPH-307): LS/jj Coupling & Zeeman"] --> F["Selection Rules & Laser Transitions"]
    G["GR & Cosmology (NPH-402/503): Metric, Geodesics & Einstein Eq"] --> H["Schwarzschild, Gravitational Waves & FLRW Expansion"]
```

| Course Area | Signature Equation / Model | Classic Exam Check |
|---|---|---|
| **Nuclear & Particle** | SEMF, shell magic numbers, Eightfold Way | Allowed vs forbidden particle decays; Q-value threshold |
| **Covariant ED & Plasma** | $F^{\mu\nu}$, Liénard–Wiechert, Debye length $\lambda_D$ | Lorentz invariants $E^2 - c^2B^2$, $\mathbf{E}\cdot\mathbf{B}$; plasma frequency $\omega_p$ |
| **Spectroscopy** | LS/jj coupling, Landé $g_J$, anomalous Zeeman | Counting Zeeman lines; allowed $\Delta J, \Delta L, \Delta S$ |
| **GR & Cosmology** | Einstein field equation, Friedmann equations | Gravitational redshift, Schwarzschild horizon, $\Omega_m+\Omega_\Lambda$ |

## 2. Key Theorems, Governing Equations & Reference Tables

### Semi-Empirical Mass Formula (SEMF) & Particle Conservation
Binding energy of nucleus $(A, Z)$:

$$B(A,Z) = a_v A - a_s A^{2/3} - a_c \frac{Z(Z-1)}{A^{1/3}} - a_a \frac{(A-2Z)^2}{A} + \delta(A,Z)$$

Magic numbers for closed nuclear shells: **`2, 8, 20, 28, 50, 82, 126`**.

### Covariant Electrodynamics & Plasma Parameters
With $F^{\mu\nu} = \partial^\mu A^\nu - \partial^\nu A^\mu$, Maxwell's equations compactly read $\partial_\mu F^{\mu\nu} = \mu_0 J^\nu$ and $\partial_{[\lambda}F_{\mu\nu]} = 0$. In a neutral plasma of electron density $n_e$ and temperature $T_e$:

$$\omega_p = \sqrt{\frac{n_e e^2}{\varepsilon_0 m_e}}, \qquad \lambda_D = \sqrt{\frac{\varepsilon_0 k_B T_e}{n_e e^2}}$$

### General Relativity & FLRW Cosmology

$$G_{\mu\nu} + \Lambda g_{\mu\nu} = \frac{8\pi G}{c^4} T_{\mu\nu}, \qquad H^2 = \left(\frac{\dot{a}}{a}\right)^2 = \frac{8\pi G}{3}\rho - \frac{kc^2}{a^2} + \frac{\Lambda c^2}{3}$$

Schwarzschild radius: $r_s = \frac{2GM}{c^2}$. Cosmic energy density scales as $\rho_m \propto a^{-3}$ (matter), $\rho_r \propto a^{-4}$ (radiation), $\rho_\Lambda = \text{const}$ (dark energy).

| Particle Interaction | Mediator | Range | Conserves Strangeness $S$? |
|---|---|---|---|
| **Strong** | Gluon ($g$) | $\sim 1\;\text{fm}$ | Yes ($\Delta S = 0$) |
| **Electromagnetic** | Photon ($\gamma$) | $\infty$ | Yes ($\Delta S = 0$) |
| **Weak** | $W^\pm, Z^0$ | $\sim 10^{-3}\;\text{fm}$ | No ($\Delta S = 0, \pm 1$) |

## 3. Original Worked Examples

### Example 1: Allowing or Forbidding Particle Decays
**Problem:** Check whether the following decays are allowed, and if allowed, identify the mediating interaction:
(a) $\Lambda^0 \to p + \pi^-$, (b) $p \to \pi^0 + e^+$, (c) $\Delta^{++} \to p + \pi^+$.

**Solution:**
1. **(a) $\Lambda^0 (uds) \to p (uud) + \pi^- (d\bar{u})$:**
   - Charge $Q$: $0 \to (+1)+(-1)=0$ (OK). Baryon $B$: $1 \to 1+0$ (OK). Lepton $L$: $0 \to 0$ (OK).
   - Strangeness $S$: $-1 \to 0 + 0$ ($\Delta S = +1$). Violates strong/EM, allowed via **Weak interaction** ($\tau \sim 10^{-10}\;\text{s}$).
2. **(b) $p \to \pi^0 + e^+$:**
   - $B$: $1 \to 0$ (violated), $L_e$: $0 \to -1$ (violated). **Forbidden** in the Standard Model.
3. **(c) $\Delta^{++}(uuu) \to p(uud) + \pi^+(u\bar{d})$:**
   - $Q: +2 \to +2$, $B: 1 \to 1$, $S: 0 \to 0$, Isospin $I: 3/2 \to (1/2 \oplus 1)$ includes $3/2$. Allowed via **Strong interaction** ($\tau \sim 10^{-23}\;\text{s}$).

### Example 2: Gravitational Redshift & Schwarzschild Radius of a Solar-Mass Object
**Problem:** Compute $r_s$ for $1\,M_\odot$ ($M \approx 1.99\times 10^{30}\;\text{kg}$) and the fractional redshift $z$ of a photon emitted at $r = 4r_s$ and received at $r \to \infty$.

**Solution:**
1. Schwarzschild radius:
   $$r_s = \frac{2GM}{c^2} = \frac{2(6.67\times 10^{-11})(1.99\times 10^{30})}{(3.00\times 10^8)^2} \approx 2.95\;\text{km}$$
2. Exact Schwarzschild redshift factor:
   $$1 + z = \frac{\lambda_{\text{obs}}}{\lambda_{\text{em}}} = \left(1 - \frac{r_s}{r}\right)^{-1/2} = \left(1 - \frac{1}{4}\right)^{-1/2} = \frac{2}{\sqrt{3}} \approx 1.155$$
   Hence $z \approx 0.155$ (a `15.5%` wavelength stretch).

## 4. Quick Revision Summary & Practice Questions

1. Using the SEMF, derive the optimal atomic number $Z_{\min}(A)$ for the most stable isobar of fixed odd mass number $A$.
2. Show explicitly that $\mathbf{E}\cdot\mathbf{B}$ and $E^2 - c^2B^2$ are Lorentz invariants using $F_{\mu\nu}F^{\mu\nu}$ and $\tilde{F}_{\mu\nu}F^{\mu\nu}$.
3. Predict the number of anomalous Zeeman components for the sodium D1 ($^2P_{1/2} \to {}^2S_{1/2}$) and D2 ($^2P_{3/2} \to {}^2S_{1/2}$) transitions using Landé $g_J$ values and $\Delta m_J = 0, \pm 1$.
4. From the first Friedmann equation, derive the scale-factor evolution $a(t) \propto t^{2/3}$ (matter-dominated flat universe) and $a(t) \propto t^{1/2}$ (radiation-dominated flat universe).

## 5. References & Further Reading — Common Pitfalls & Open References

- **Ignoring mass-energy in decay checks:** Even if all quantum numbers balance, a decay is kinematically forbidden unless $M_{\text{parent}} > \sum m_{\text{daughters}}$.
- **Normal vs anomalous Zeeman:** Spin-singlet transitions ($S=0$, $g_J=1$) give 3 lines (normal); any $S \neq 0$ transition gives differing upper/lower $g_J$ (anomalous) with more than 3 lines.
- **Debye-length condition for a plasma:** A collection of charges is a plasma only when $\lambda_D \ll L$ (size), $N_D \gg 1$ (many particles in Debye sphere), and $\omega_p \tau_{\text{coll}} \gg 1$.
- **Confusing coordinate vs proper time in GR:** At $r = r_s$, the coordinate divergence of the Schwarzschild metric is removable (Kruskal coordinates), whereas the curvature singularity sits at $r = 0$.

**Open References:**
- [Cambridge DAMTP — General Relativity & Cosmology](https://www.damtp.cam.ac.uk/user/tong/gr.html)
- [MIT OpenCourseWare — Nuclear & Particle Physics](https://ocw.mit.edu/courses/8-701-introduction-to-nuclear-and-particle-physics-fall-2020/)
- [Physics LibreTexts — Nuclear, Plasma & Astrophysics](https://phys.libretexts.org/Bookshelves/Nuclear_and_Particle_Physics)
