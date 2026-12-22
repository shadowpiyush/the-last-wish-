# Infrared Spectroscopy

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `NCY-202` — Modern Analytical Techniques
> - **Unit:** Unit 1 — Infrared Spectroscopy
> - **Topic:** Vibrational selection rules, Hooke's law, molecular vibrations, FTIR instrumentation, functional group & fingerprint regions, leather/polymer applications
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Infrared (IR) spectroscopy probes quantized transitions between molecular vibrational energy levels by measuring absorption of mid-IR radiation ($4000\text{–}400\text{ cm}^{-1}$, $\lambda = 2.5\text{–}25\text{ }\mu\text{m}$). Unlike UV-Vis, which excites bonding electrons, IR radiation excites covalent bond stretching and bending modes, turning every functional group into a diagnostic spectral signature.

**Gross Selection Rule:** A vibrational mode is **IR-active** only if it produces a periodic *change in net electric dipole moment* ($\partial\mu/\partial q \neq 0$). Consequently, heteronuclear diatomics ($\text{HCl}, \text{CO}$) and asymmetric polyatomic stretches absorb strongly, whereas homonuclear diatomics ($\text{N}_2, \text{O}_2, \text{H}_2$) and symmetric stretches of centrosymmetric molecules (e.g., $\text{CO}_2$ symmetric stretch) are IR-inactive.

**Vibrational Modes & Degrees of Freedom:** A molecule with $N$ atoms has $3N$ total degrees of freedom (3 translational, 3 rotational for nonlinear molecules or 2 for linear). Remaining vibrational modes equal $3N - 6$ (nonlinear) or $3N - 5$ (linear). Modes divide into *stretching* (bond length changes: symmetric vs. asymmetric) and *bending* (bond angle changes: scissoring, rocking in-plane; wagging, twisting out-of-plane). Stretching requires higher energy than bending.

**FTIR Advantage:** Modern Fourier-Transform IR (FTIR) replaces dispersive prisms/gratings with a **Michelson interferometer** (fixed mirror, moving mirror, beamsplitter). It acquires all frequencies simultaneously (Fellgett multiplex advantage) with high optical throughput (Jacquinot advantage) and internal $\text{He–Ne}$ laser wavenumber calibration (Connes advantage).

```mermaid
flowchart LR
    S["IR Source (Globar)"] --> B["Beamsplitter"]
    B --> FM["Fixed Mirror"]
    B --> MM["Moving Mirror"]
    FM --> B
    MM --> B
    B --> SA["Sample / ATR Crystal"]
    SA --> D["Detector (DTGS / MCT)"]
    D --> FT["FFT -> Absorbance Spectrum"]
```

| Spectral Region ($\text{cm}^{-1}$) | Dominant Bond Vibration | Characteristic Appearance | Leather / Polymer Relevance |
| :--- | :--- | :--- | :--- |
| $3600\text{–}3200$ | $\text{O–H}$ / $\text{N–H}$ stretch | Broad ($\text{O–H}$ H-bonded); sharp ($\text{N–H}$) | Amide A band of collagen; moisture |
| $3000\text{–}2850$ | $\text{sp}^3\text{ C–H}$ stretch | Medium sharp doublet | Fatliquor oils, lipid chains |
| $1750\text{–}1690$ | $\text{C=O}$ stretch | Very strong, sharp | Ester finishes, polyurethane, acids |
| $1650$ / $1550$ | Amide I / Amide II | Strong doublet | Collagen triple-helix integrity |
| $1500\text{–}400$ | Fingerprint region | Complex coupled bands | Tanning agent & polymer ID |

---

## 2. Standard Formulas & Governing Equations

- **Hooke's Law for Harmonic Stretching Wavenumber ($\bar{\nu}$, $\text{cm}^{-1}$):**
  $$\bar{\nu} = \frac{1}{2\pi c}\sqrt{\frac{k}{\mu_{\text{red}}}}, \qquad \mu_{\text{red}} = \frac{m_1 m_2}{m_1 + m_2}$$
  where $k$ is bond force constant ($\text{N/m}$), $c = 2.998 \times 10^{10}\text{ cm/s}$, and $m_1, m_2$ are atomic masses ($\text{kg}$).
- **Normal Vibrational Modes:**
  $$f_{\text{nonlinear}} = 3N - 6, \qquad f_{\text{linear}} = 3N - 5$$
- **Anharmonic Energy Levels & Beer–Lambert Quantification:**
  $$E_v = \left(v + \frac{1}{2}\right)h\nu - \left(v + \frac{1}{2}\right)^2 x_e h\nu, \qquad A = \log_{10}\frac{I_0}{I} = \varepsilon b C$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Stretching Wavenumber of a Carbonyl Bond
Estimate the $\text{C=O}$ stretching wavenumber given force constant $k = 1200\text{ N/m}$, atomic masses $m_{\text{C}} = 12\text{ amu}$, $m_{\text{O}} = 16\text{ amu}$ ($1\text{ amu} = 1.661 \times 10^{-27}\text{ kg}$).

**Solution:** Reduced mass:
$$\mu_{\text{red}} = \frac{12 \times 16}{12 + 16} \times 1.661 \times 10^{-27} = 6.857 \times 1.661 \times 10^{-27} = 1.139 \times 10^{-26}\text{ kg}$$
$$\bar{\nu} = \frac{1}{2\pi (2.998 \times 10^{10})}\sqrt{\frac{1200}{1.139 \times 10^{-26}}} = 5.309 \times 10^{-12} \times 3.246 \times 10^{14} = 1723\text{ cm}^{-1}$$
This closely matches experimental saturated ketone/ester $\text{C=O}$ absorptions ($1715\text{–}1740\text{ cm}^{-1}$).

### Worked Example 2 — Vibrational Degrees of Freedom & IR Activity
Determine the total vibrational modes of $\text{CO}_2$ and $\text{H}_2\text{O}$ and identify which modes are IR-active.

**Solution:**
- $\text{CO}_2$ ($N = 3$, linear): $3(3) - 5 = 4$ modes (1 symmetric stretch, 1 asymmetric stretch, 2 degenerate bends). Only the asymmetric stretch ($2349\text{ cm}^{-1}$) and degenerate bend ($667\text{ cm}^{-1}$) change dipole moment and are **IR-active**.
- $\text{H}_2\text{O}$ ($N = 3$, bent/nonlinear): $3(3) - 6 = 3$ modes (symmetric stretch, asymmetric stretch, scissoring bend). All 3 alter the net dipole and are **IR-active**.

### Practice Questions
1. Explain why a conjugated $\alpha,\beta$-unsaturated ketone absorbs at a lower $\bar{\nu}_{\text{C=O}}$ ($\sim 1685\text{ cm}^{-1}$) than a saturated ketone ($\sim 1715\text{ cm}^{-1}$).
2. Calculate the ratio $\bar{\nu}_{\text{C–H}} / \bar{\nu}_{\text{C–D}}$ assuming identical force constants $k$.
3. Distinguish between transmission $\text{KBr}$ pellet sampling and Attenuated Total Reflectance (ATR) for analyzing tanned leather grain surfaces.
4. How does collagen denaturation shift the Amide I ($\sim 1650\text{ cm}^{-1}$) and Amide II ($\sim 1550\text{ cm}^{-1}$) FTIR bands?

---

## 4. Quick Revision Summary

- **Order of stretching frequency:** Triple bonds ($\sim 2200\text{ cm}^{-1}$) > Double bonds ($\sim 1650\text{ cm}^{-1}$) > Single heavy-atom bonds ($\sim 1100\text{ cm}^{-1}$) because $k$ increases with bond order.
- **Mass effect:** Light hydrogen raises $\text{X–H}$ stretches into $2800\text{–}3600\text{ cm}^{-1}$.
- **Exam pitfalls:**
  - Forgetting to use $c$ in $\text{cm/s}$ ($2.998 \times 10^{10}$) rather than $\text{m/s}$ in Hooke's law—yields wavenumbers off by $100\times$.
  - Confusing $3N - 5$ (linear) with $3N - 6$ (nonlinear).
  - Assuming every covalent bond stretch is IR-active (always check $\Delta\mu \neq 0$).

---

## 5. References & Further Reading

- [Chemistry LibreTexts — Infrared Spectroscopy](https://chem.libretexts.org)
- [MIT OpenCourseWare — Spectroscopy & Molecular Structure](https://ocw.mit.edu)
- [NPTEL — Principles and Applications of IR Spectroscopy](https://nptel.ac.in)
- [NDLI — Modern Analytical Techniques](https://ndl.iitkgp.ac.in)
