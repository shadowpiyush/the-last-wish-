# Semiconducting Materials

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `NPH-101` — Engineering Physics
> - **Unit:** Unit 5 — Technological Materials
> - **Topic:** Semiconducting Materials (Energy Band Theory, Intrinsic vs Extrinsic, Carrier Concentrations, Fermi Level Shift, Mass Action Law, Conductivity & Hall Effect)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

When $10^{22}$ atoms pack into a crystal, discrete atomic energy levels split into nearly continuous **energy bands** separated by forbidden **band gaps** ($E_g$). Conductors have overlapping or partially filled bands; insulators have wide gaps ($E_g > 3\,\text{eV}$); **semiconductors** (Si: $1.12\,\text{eV}$, Ge: $0.67\,\text{eV}$, GaAs: $1.42\,\text{eV}$) sit right in the sweet spot where temperature, light, or trace **doping** tunes conductivity across ten orders of magnitude!

```mermaid
flowchart LR
    A["Band Gap E_g"] --> B["Conductor<br/>(Overlap / E_g ≈ 0)"]
    A --> C["Semiconductor<br/>(0.5 – 2.5 eV)<br/>e.g. Si, Ge, GaAs"]
    A --> D["Insulator<br/>(E_g > 3 eV)<br/>e.g. SiO₂, Diamond"]
    C --> C1["n-type: Group V donor<br/>(P, As) → E_F shifts up"]
    C --> C2["p-type: Group III acceptor<br/>(B, Al) → E_F shifts down"]
```

- **Intrinsic Semiconductors:** Pure crystals where every thermally excited conduction electron leaves behind one **hole**, forcing $n = p = n_i$.
- **Extrinsic Doping:** Adding ~1 impurity atom per $10^7$ Si atoms dramatically boosts conductivity:
  - *n-type (Pentavalent donor: P, As, Sb):* Adds a shallow donor level just below $E_C$; electrons dominate.
  - *p-type (Trivalent acceptor: B, Al, Ga):* Adds a shallow acceptor level just above $E_V$; holes dominate.
- **Hall Effect:** Applying a perpendicular magnetic field $B_z$ to a current-carrying bar deflects carriers sideways, building a measurable transverse **Hall voltage** $V_H$ that unambiguously identifies carrier **sign** ($n$- vs $p$-type) and **density**.

---

## 2. Standard Formulas, Derivations & Theorems

- **Intrinsic Carrier Density & Mass Action Law:**
  $$n_i = \sqrt{N_C N_V}\,e^{-E_g / (2 k_B T)}, \qquad n \cdot p = n_i^2 \quad (\text{thermal equilibrium})$$
- **Intrinsic Fermi Level:**
  $$E_{Fi} = \frac{E_C + E_V}{2} + \frac{3}{4}k_B T \ln\!\left(\frac{m_h^*}{m_e^*}\right) \approx \frac{E_C + E_V}{2}$$
- **Electrical Conductivity & Drift Current:**
  $$\sigma = q(n \mu_n + p \mu_p), \qquad \rho = \frac{1}{\sigma}$$
- **Hall Coefficient & Hall Voltage** (bar thickness $t$ along $\mathbf{B}$, current $I$ along $x$):
  $$R_H = \frac{E_y}{J_x B_z} = -\frac{1}{ne} \text{ (n-type)}, \qquad V_H = \frac{R_H I B}{t}$$
- **Direct vs Indirect Band Gap:** GaAs is *direct* (efficient photon emission $\to$ LEDs/lasers); Si is *indirect* (needs phonon momentum assist $\to$ ideal for logic/ICs, poor light emitters).

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Conductivity & Minority Density of Doped Silicon
**Problem:** Silicon at $300\,\text{K}$ ($n_i = 1.5\times 10^{10}\,\text{cm}^{-3}$, $\mu_n = 1350\,\text{cm}^2/\text{V·s}$, $\mu_p = 480\,\text{cm}^2/\text{V·s}$) is doped with $N_D = 5\times 10^{16}\,\text{cm}^{-3}$ phosphorus atoms. Find $n$, $p$, and $\sigma$.

**Solution:**
1. Complete ionization: $n \approx N_D = 5\times 10^{16}\,\text{cm}^{-3}$.
2. Mass action law: $p = \frac{n_i^2}{n} = \frac{(1.5\times 10^{10})^2}{5\times 10^{16}} = 4.5\times 10^3\,\text{cm}^{-3}$ (13 orders of magnitude smaller than $n$!).
3. Conductivity:
   $$\sigma \approx q n \mu_n = (1.602\times 10^{-19})(5\times 10^{16})(1350) \approx 10.8\,\text{S/cm}$$

### Worked Example 2 — Hall Voltage Measurement
**Problem:** A semiconductor ribbon of thickness $t = 0.2\,\text{mm}$ carries $I = 10\,\text{mA}$ in a transverse field $B = 0.5\,\text{T}$, yielding $V_H = -1.25\,\text{mV}$. Identify the carrier type and concentration.

**Solution:**
Negative $V_H$ indicates **n-type** (electrons dominate).
$$n = \frac{I B}{q t |V_H|} = \frac{(0.01)(0.5)}{(1.602\times 10^{-19})(2\times 10^{-4})(1.25\times 10^{-3})} \approx 1.25\times 10^{23}\,\text{m}^{-3} = 1.25\times 10^{17}\,\text{cm}^{-3}$$

### Practice Questions (Exam-Style)
1. Explain qualitatively why semiconductor resistivity *decreases* with temperature whereas metal resistivity *increases*.
2. Prove that for an intrinsic semiconductor, a plot of $\ln\sigma$ versus $1/T$ yields a straight line with slope $-E_g / (2k_B)$.
3. Sketch the position of the Fermi level $E_F$ for intrinsic, $n$-type, and $p$-type silicon from $0\,\text{K}$ to high temperature.

---

## 4. Quick Revision Summary

- **Mass Action Law:** Increasing donors suppresses holes automatically so $np = n_i^2$ stays invariant.
- **Hall Effect Power:** Gives carrier *type* (sign of $R_H$), *density* ($1/|q R_H|$), and *mobility* ($\mu = |R_H|\sigma$).
- **Common Exam Pitfalls:**
  - Mixing `cm` and `m` units in $q n \mu_n$ calculations (convert everything to SI meters or everything to cm!).
  - Forgetting the factor of **2** inside $e^{-E_g / 2k_B T}$ for intrinsic carrier density $n_i$.

---

## 5. References & Further Reading

1. **OpenStax (Rice University)** — *University Physics Volume 3* (Ch. 9: Condensed Matter Physics). Official URL: https://openstax.org/details/books/university-physics-volume-3
2. **Cambridge DAMTP** — David Tong, *Applications of Quantum Mechanics (Solid State Physics)*. Official URL: https://www.damtp.cam.ac.uk/user/tong/aqm.html
3. **NPTEL / SWAYAM** — *Semiconductor Devices and Circuits*. Official URL: https://nptel.ac.in/
