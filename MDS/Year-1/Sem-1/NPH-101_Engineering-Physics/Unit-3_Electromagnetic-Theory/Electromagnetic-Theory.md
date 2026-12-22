# Electromagnetic Theory

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `NPH-101` — Engineering Physics
> - **Unit:** Unit 3 — Electromagnetic Theory
> - **Topic:** Electromagnetic Theory (Displacement Current, Maxwell's Equations in Integral & Differential Form, EM Wave Equation in Vacuum & Media, Poynting Vector & Energy Flux, Skin Depth)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Before Maxwell, electricity and magnetism appeared as four separate empirical rules (Gauss's laws, Faraday's induction, Ampère's law). Yet Ampère's law contradicted charge continuity whenever a capacitor was charging—between the plates, zero conduction current flows, yet a time-varying electric field still generates a magnetic field! Maxwell added the **displacement current** term, unifying optics, radio, microwaves, and circuits into one seamless theory of **electromagnetic waves**.

```mermaid
flowchart LR
    A["Changing E-field<br/>(Displacement Current)"] --> B["Creates B-field<br/>(Ampère–Maxwell Law)"]
    B --> C["Changing B-field"] --> D["Induces E-field<br/>(Faraday's Law)"]
    D --> A
```

- **Transverse Wave Structure:** In free space, $\mathbf{E}$, $\mathbf{B}$, and propagation direction $\hat{k}$ form a mutually perpendicular right-handed triad ($\mathbf{E} \perp \mathbf{B} \perp \hat{k}$).
- **Speed of Light from Constants:** Combining $\varepsilon_0$ and $\mu_0$ predicts $c = 1/\sqrt{\mu_0\varepsilon_0} \approx 3\times 10^8\,\text{m/s}$, proving light is an electromagnetic wave.
- **Poynting Vector ($\mathbf{S}$):** Tracks the directional power density (Watts per $\text{m}^2$) carried by the coupled fields—including inside coaxial cables and PCB traces.
- **Skin Depth ($\delta$):** Inside a good conductor, oscillating EM fields attenuate exponentially, confining high-frequency AC currents near the surface (crucial for RF waveguides and power transmission busbars).

---

## 2. Standard Formulas, Derivations & Theorems

### 2.1 Maxwell's Four Equations (Differential Form, SI Units)

| Law | Differential Form | Physical Meaning |
|---|---|---|
| Gauss (Electric) | $\nabla \cdot \mathbf{D} = \rho_f$ | Free charges source electric flux |
| Gauss (Magnetic) | $\nabla \cdot \mathbf{B} = 0$ | No magnetic monopoles exist |
| Faraday | $\nabla \times \mathbf{E} = -\dfrac{\partial \mathbf{B}}{\partial t}$ | Changing $\mathbf{B}$ induces curling $\mathbf{E}$ |
| Ampère–Maxwell | $\nabla \times \mathbf{H} = \mathbf{J}_f + \dfrac{\partial \mathbf{D}}{\partial t}$ | Conduction + displacement currents create $\mathbf{H}$ |

Constitutive relations in linear isotropic media: $\mathbf{D} = \varepsilon \mathbf{E}$, $\mathbf{B} = \mu \mathbf{H}$, $\mathbf{J} = \sigma \mathbf{E}$.

### 2.2 EM Wave Equation & Speed
Taking the curl of Faraday's law in a source-free medium ($\rho_f = 0, \mathbf{J}_f = 0$) and substituting $\nabla \times (\nabla \times \mathbf{E}) = \nabla(\nabla \cdot \mathbf{E}) - \nabla^2\mathbf{E}$ yields:
$$\nabla^2 \mathbf{E} = \mu\varepsilon \frac{\partial^2 \mathbf{E}}{\partial t^2}, \qquad v = \frac{1}{\sqrt{\mu\varepsilon}} = \frac{c}{\sqrt{\mu_r \varepsilon_r}}$$
In vacuum, the intrinsic wave impedance is $\eta_0 = \frac{E_0}{H_0} = \sqrt{\frac{\mu_0}{\varepsilon_0}} \approx 377\,\Omega$, and $E_0 = c B_0$.

### 2.3 Poynting Vector & Intensity
$$\mathbf{S} = \mathbf{E} \times \mathbf{H} = \frac{1}{\mu}(\mathbf{E} \times \mathbf{B}) \quad [\text{W/m}^2]$$
Time-averaged intensity for a sinusoidal plane wave in vacuum:
$$I = \langle S \rangle = \frac{1}{2}\varepsilon_0 c E_0^2 = \frac{E_0^2}{2\eta_0}$$

### 2.4 Skin Depth in a Good Conductor ($\sigma \gg \omega\varepsilon$)
$$\delta = \sqrt{\frac{2}{\omega \mu \sigma}} = \frac{1}{\sqrt{\pi f \mu \sigma}}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Displacement Current Inside a Charging Capacitor
**Problem:** A parallel-plate circular capacitor of plate area $A = 0.02\,\text{m}^2$ and air dielectric ($\varepsilon_0 = 8.854\times 10^{-12}\,\text{F/m}$) carries an electric field rising steadily at $\frac{dE}{dt} = 5\times 10^{11}\,\text{V/(m·s)}$. Calculate the displacement current density $J_d$ and total displacement current $I_d$.

**Solution:**
1. Displacement current density:
   $$J_d = \varepsilon_0 \frac{dE}{dt} = (8.854\times 10^{-12})(5\times 10^{11}) = 4.427\,\text{A/m}^2$$
2. Total displacement current:
   $$I_d = J_d A = 4.427 \times 0.02 \approx 0.0885\,\text{A} = 88.5\,\text{mA}$$

### Worked Example 2 — Skin Depth of Copper at 50 Hz vs 1 GHz
**Problem:** Copper has $\sigma = 5.8\times 10^7\,\text{S/m}$ and $\mu \approx \mu_0 = 4\pi\times 10^{-7}\,\text{H/m}$. Compare its skin depth at mains power ($50\,\text{Hz}$) and microwave frequency ($1\,\text{GHz}$).

**Solution:**
- At $f = 50\,\text{Hz}$:
  $$\delta_{50} = \frac{1}{\sqrt{\pi(50)(4\pi\times 10^{-7})(5.8\times 10^7)}} \approx 9.34\,\text{mm}$$
- At $f = 10^9\,\text{Hz}$:
  $$\delta_{1\,\text{GHz}} = \frac{9.34\,\text{mm}}{\sqrt{10^9 / 50}} \approx 2.09\,\mu\text{m}$$
*(This explains why microwave components only need a few microns of silver/copper plating!)*

### Practice Questions (Exam-Style)
1. Derive the continuity equation $\nabla \cdot \mathbf{J} + \frac{\partial\rho}{\partial t} = 0$ directly by taking the divergence of the Ampère–Maxwell equation.
2. Prove that the average electric and magnetic energy densities in a plane EM wave in vacuum are equal ($\langle u_E \rangle = \langle u_B \rangle$).
3. A laser delivers $5\,\text{mW}$ focused to a circular spot of radius $1\,\text{mm}$. Find the intensity $I$ and peak amplitudes $E_0, B_0$.
4. Write Maxwell's equations in **integral form** and identify the physical geometry used for each.

---

## 4. Quick Revision Summary

- **Key Coupling:** Neither a static $\mathbf{E}$ nor a static $\mathbf{B}$ radiates; acceleration / time-variation is mandatory for EM waves.
- **Wave Ratio:** Always remember $E_0 / B_0 = c$ (vacuum) and $E_0 / H_0 = 377\,\Omega$.
- **Common Exam Pitfalls:**
  - Confusing $\mathbf{S} = \mathbf{E} \times \mathbf{H}$ with $\mathbf{E} \times \mathbf{B}$ (off by a factor of $\mu_0$!).
  - Forgetting the factor of $\frac{1}{2}$ when taking the time average of $\cos^2(kx - \omega t)$ for wave intensity.

---

## 5. References & Further Reading

1. **OpenStax (Rice University)** — *University Physics Volume 2* (Ch. 16: Electromagnetic Waves). Official URL: https://openstax.org/details/books/university-physics-volume-2
2. **Cambridge DAMTP** — David Tong, *Electromagnetism*. Official URL: https://www.damtp.cam.ac.uk/user/tong/em.html
3. **MIT OpenCourseWare** — *8.02 Electricity and Magnetism*. Official URL: https://ocw.mit.edu/
4. **NPTEL / SWAYAM** — *Electromagnetic Theory*. Official URL: https://nptel.ac.in/
