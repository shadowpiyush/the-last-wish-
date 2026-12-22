# UV–Vis and IR Spectroscopy

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `NCY-102` — Engineering Chemistry
> - **Unit:** Unit 1 — Chemical Bonding and Spectroscopy
> - **Topic:** Basic Principles, Instrumentation and Applications of UV–Vis and IR Spectroscopy
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Spectroscopy measures how matter absorbs, emits, or scatters electromagnetic radiation to reveal both **identity** (functional groups, conjugation) and **concentration** (trace pollutants, drug assays) non-destructively in seconds.

```mermaid
flowchart LR
    S["Broadband Source<br/>(D₂/Tungsten for UV-Vis;<br/>Globar for IR)"] --> M["Monochromator /<br/>Interferometer"]
    M --> C["Sample Cuvette / Cell<br/>(Quartz for UV;<br/>KBr/NaCl for IR)"]
    C --> D["Detector<br/>(Photodiode / PMT /<br/>Thermal)"]
    D --> P["Spectrum Output<br/>(Absorbance vs λ or ν̃)"]
```

- **UV–Visible Spectroscopy ($200\text{–}800\,\text{nm}$):** Excites valence electrons across molecular orbitals ($\sigma \to \sigma^*$, $n \to \sigma^*$, $\pi \to \pi^*$, $n \to \pi^*$). Conjugated double bonds shrink the HOMO–LUMO gap, causing a **bathochromic (red) shift** toward longer wavelengths!
  - *Chromophore:* Covalently unsaturated group responsible for absorption (e.g., $\text{C=O}, \text{C=C}, \text{–N=N–}$).
  - *Auxochrome:* Lone-pair group attached to a chromophore that shifts $\lambda_{\max}$ and intensifies color (e.g., $\text{–OH}, \text{–NH}_2$).
- **Infrared (IR) Spectroscopy ($4000\text{–}400\,\text{cm}^{-1}$):** Excites molecular **bond vibrations** (stretching and bending). A vibration is **IR-active ONLY if it produces a net change in electric dipole moment** (so homonuclear $\text{N}_2, \text{O}_2$ are IR-inactive, whereas $\text{CO}_2$ asymmetric stretch and bend are strongly IR-active!).
  - *Functional Group Region* ($4000\text{–}1500\,\text{cm}^{-1}$): Quickly identifies $\text{O–H}, \text{N–H}, \text{C–H}, \text{C≡N}, \text{C=O}$.
  - *Fingerprint Region* ($1500\text{–}400\,\text{cm}^{-1}$): Complex skeletal bends unique to every compound.

---

## 2. Standard Formulas, Derivations & Theorems

- **Beer–Lambert Law (UV–Vis Quantitative Assay):**
  $$A = \log_{10}\!\left(\frac{I_0}{I}\right) = -\log_{10} T = \varepsilon\,l\,c$$
  where $A$ = absorbance (dimensionless), $\varepsilon$ = molar absorptivity ($\text{L·mol}^{-1}\text{·cm}^{-1}$), $l$ = path length ($\text{cm}$), $c$ = molar concentration ($\text{mol·L}^{-1}$).
- **Hooke's Law for IR Stretching Frequency:**
  $$\bar{\nu} = \frac{1}{2\pi c}\sqrt{\frac{k}{\mu}}, \qquad \mu = \frac{m_1 m_2}{m_1 + m_2}$$
  Stronger bond ($k \uparrow$, e.g., $\text{C≡C} > \text{C=C} > \text{C–C}$) and lighter atoms ($\mu \downarrow$, e.g., $\text{C–H}$ vs $\text{C–D}$) shift wavenumbers *higher*.
- **Diagnostic IR Bands (Quick Table):**

| Functional Group | Wavenumber ($\text{cm}^{-1}$) | Appearance |
|---|---|---|
| O–H (alcohol, H-bonded) | 3200–3550 | Broad, strong |
| N–H (amine / amide) | 3300–3500 | Medium, sharp (1 or 2 spikes) |
| C≡N (nitrile) | 2210–2260 | Sharp, medium |
| C=O (ketone / ester / acid) | 1680–1750 | Very strong, sharp |
| C=C (alkene) | 1620–1680 | Variable |

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Beer–Lambert Concentration Assay
**Problem:** A dye solution with molar absorptivity $\varepsilon = 1.8\times 10^4\,\text{L·mol}^{-1}\text{·cm}^{-1}$ in a $1.0\,\text{cm}$ quartz cuvette transmits $25\%$ of incident light at $\lambda_{\max} = 520\,\text{nm}$. Calculate its absorbance and molar concentration.

**Solution:**
1. Absorbance from transmittance ($T = 0.25$):
   $$A = -\log_{10}(0.25) = \log_{10}(4) \approx 0.602$$
2. Molar concentration:
   $$c = \frac{A}{\varepsilon l} = \frac{0.602}{(1.8\times 10^4)(1.0)} \approx 3.34\times 10^{-5}\,\text{mol/L} = 33.4\,\mu\text{M}$$

### Worked Example 2 — Deuteration Shift in IR
**Problem:** If a $\text{C–H}$ stretch appears at $3000\,\text{cm}^{-1}$, estimate the $\text{C–D}$ stretching wavenumber (masses: $m_C = 12$, $m_H = 1$, $m_D = 2$).

**Solution:**
Assuming identical bond force constant $k$:
$$\frac{\bar{\nu}_{\text{CD}}}{\bar{\nu}_{\text{CH}}} = \sqrt{\frac{\mu_{\text{CH}}}{\mu_{\text{CD}}}} = \sqrt{\frac{(12\times 1)/13}{(12\times 2)/14}} = \sqrt{\frac{14}{26}} \approx 0.734 \implies \bar{\nu}_{\text{CD}} \approx 2201\,\text{cm}^{-1}$$

### Practice Questions (Exam-Style)
1. Rank $\sigma \to \sigma^*$, $n \to \sigma^*$, $\pi \to \pi^*$, and $n \to \pi^*$ transitions in order of increasing energy and explain which are accessible in routine UV–Vis spectrophotometers.
2. State three conditions under which Beer–Lambert's law shows real deviations (chemical association, high concentration, polychromatic light).
3. Explain why glass cuvettes cannot be used below $320\,\text{nm}$ in UV spectroscopy, and why $\text{KBr}$ is chosen instead of glass for IR windows.

---

## 4. Quick Revision Summary

- **Shift Terms:** *Bathochromic* = red shift (longer $\lambda$); *Hypsochromic* = blue shift (shorter $\lambda$); *Hyperchromic* = higher $\varepsilon$; *Hypochromic* = lower $\varepsilon$.
- **IR Selection Rule:** Must change dipole moment ($\Delta\mu \neq 0$).
- **Common Exam Pitfalls:**
  - Confusing natural log ($\ln$) with base-10 log ($\log_{10}$) in $A = -\log_{10} T$.
  - Using percentage ($25$) instead of decimal fraction ($0.25$) inside $-\log_{10} T$.

---

## 5. References & Further Reading

1. **OpenStax (Rice University)** — John McMurry, *Organic Chemistry (10th Ed)* (Ch. 12 & 14: IR & UV-Vis Spectroscopy). Official URL: https://openstax.org/details/books/organic-chemistry
2. **Chemistry LibreTexts** — David Harvey, *Analytical Chemistry 2.1* (Ch. 10: Spectroscopic Methods). Official URL: https://chem.libretexts.org/
3. **NPTEL / SWAYAM** — *Instrumental Methods of Chemical Analysis*. Official URL: https://nptel.ac.in/
