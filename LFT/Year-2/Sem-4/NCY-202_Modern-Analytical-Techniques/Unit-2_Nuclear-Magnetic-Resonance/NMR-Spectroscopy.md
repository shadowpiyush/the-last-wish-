# Nuclear Magnetic Resonance Spectroscopy

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `NCY-202` — Modern Analytical Techniques
> - **Unit:** Unit 2 — Nuclear Magnetic Resonance
> - **Topic:** Nuclear spin & Larmor precession, chemical shift, diamagnetic shielding/anisotropy, spin–spin splitting ($n+1$ rule), coupling constants, $^{1}\text{H}$ & $^{13}\text{C}$ NMR
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

NMR spectroscopy measures resonant absorption of radiofrequency (RF) radiation by magnetically active nuclei (nonzero nuclear spin quantum number $I \neq 0$, such as $^{1}\text{H}$, $^{13}\text{C}$, $^{19}\text{F}$, $^{31}\text{P}$) placed in a strong static magnetic field $B_0$. Nuclei with even mass number and even atomic number ($^{12}\text{C}, ^{16}\text{O}$) have $I = 0$ and are NMR-silent.

**Larmor Precession & Chemical Shift:** A spinning proton ($I = 1/2$) splits into $2I + 1 = 2$ Zeeman states ($\alpha$ parallel, lower energy; $\beta$ antiparallel, higher energy). Surrounding electron clouds circulate in $B_0$ and generate an opposing induced field ($\sigma B_0$), *shielding* the nucleus. Electronegative neighbors withdraw electron density, *deshielding* the nucleus and shifting its resonance **downfield** (higher $\delta$ in ppm, left on the spectrum). Tetramethylsilane ($\text{TMS}$, $\text{Si(CH}_3)_4$) serves as the internal reference ($\delta = 0.0\text{ ppm}$) because silicon is electropositive, making all 12 protons chemically equivalent and strongly shielded.

**Magnetic Anisotropy:** Circulating $\pi$-electrons induce directional secondary fields—deshielding aromatic rings ($\delta \approx 6.5\text{–}8.5\text{ ppm}$) and aldehyde protons ($\delta \approx 9\text{–}10\text{ ppm}$), while shielding alkyne protons ($\delta \approx 2\text{–}3\text{ ppm}$).

**Spin–Spin Splitting:** Non-equivalent protons separated by typically 3 bonds ($^3J$) split each other's signals via bonding electrons according to the **$n + 1$ rule** (intensities follow Pascal's triangle). The peak separation in Hertz is the **coupling constant $J$**, which is *independent of spectrometer frequency $B_0$*—unlike chemical shift separation in Hz.

```mermaid
flowchart LR
    B0["External Field B0"] --> Z["Zeeman Splitting (alpha / beta)"]
    Z --> RF["RF Pulse Excites Spins"]
    RF --> FID["Free Induction Decay (FID)"]
    FID --> FT["Fourier Transform -> 1H / 13C Spectrum"]
    FT --> ID["Analyze: Signals, delta (ppm), Integration, Splitting (J)"]
```

| Proton Type | Typical $\delta$ ($\text{ppm}$) | Key Factor |
| :--- | :--- | :--- |
| Alkyl $-\text{CH}_3, -\text{CH}_2-$ | $0.8\text{–}1.7$ | Strong $\sigma$-electron shielding |
| Adjacent to $\text{C=O}$ / $\text{Ar}$ | $2.0\text{–}2.6$ | Inductive & mild anisotropic pull |
| $-\text{O–CH}_n-$ (ether/alcohol/ester) | $3.3\text{–}4.5$ | Strong oxygen electronegativity |
| Vinylic ($=\text{CH}-$) / Aromatic | $4.6\text{–}6.0$ / $6.5\text{–}8.5$ | $\pi$-ring current anisotropy |
| Aldehyde ($-\text{CHO}$) / Carboxylic ($-\text{COOH}$) | $9.0\text{–}10.0$ / $10.5\text{–}12.5$ | Extreme deshielding / H-bonding |

---

## 2. Standard Formulas & Governing Equations

- **Larmor Frequency & Energy Gap ($I = 1/2$):**
  $$\nu_0 = \frac{\gamma B_{\text{eff}}}{2\pi} = \frac{\gamma B_0(1 - \sigma)}{2\pi}, \qquad \Delta E = h\nu_0 = \frac{\gamma h B_0}{2\pi}$$
- **Chemical Shift (field-independent $\delta$ scale):**
  $$\delta\;(\text{ppm}) = \frac{\nu_{\text{sample}} - \nu_{\text{TMS}}}{\nu_{\text{spectrometer}}\text{ (MHz)}}$$
- **Spin Multiplicity & Coupling Constant:**
  $$\text{Multiplicity} = 2nI + 1 \;\xrightarrow{I = 1/2}\; n + 1, \qquad J\;(\text{Hz}) = \Delta\delta\;(\text{ppm}) \times \nu_{\text{spectrometer}}\;(\text{MHz})$$
- **Boltzmann Population Ratio (sensitivity origin):**
  $$\frac{N_\beta}{N_\alpha} = \exp\!\left(-\frac{\Delta E}{k_B T}\right)$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Converting Frequency Offset to Chemical Shift
On a $400\text{ MHz}$ $^1\text{H}$ NMR spectrometer, a methylene signal resonates $1480\text{ Hz}$ downfield of TMS. Find $\delta$ and its frequency offset on a $600\text{ MHz}$ instrument.

**Solution:**
$$\delta = \frac{1480\text{ Hz}}{400\text{ MHz}} = 3.70\text{ ppm}$$
Since $\delta$ is field-independent, at $600\text{ MHz}$:
$$\Delta\nu_{600} = 3.70\text{ ppm} \times 600\text{ MHz} = 2220\text{ Hz}$$

### Worked Example 2 — Interpreting the $^1\text{H}$ NMR of Ethyl Acetate ($\text{CH}_3\text{COOCH}_2\text{CH}_3$)
Predict the number of signals, relative integrations, chemical shift order, and splitting patterns.

**Solution:** There are **3 non-equivalent proton sets**:
1. Ester $-\text{OCH}_2-$ (2H): **quartet** ($n=3$ neighbors) at $\delta \approx 4.1\text{ ppm}$ (deshielded by ester oxygen).
2. Acetyl $\text{CH}_3\text{CO}-$ (3H): **singlet** ($n=0$) at $\delta \approx 2.0\text{ ppm}$.
3. Terminal $-\text{CH}_3$ (3H): **triplet** ($n=2$) at $\delta \approx 1.25\text{ ppm}$.
Integration ratio is $2:3:3$. Both the quartet and triplet share the identical coupling constant $J \approx 7.1\text{ Hz}$.

### Practice Questions
1. Explain why $^{13}\text{C}$ NMR spectra are routinely acquired with *broadband proton decoupling* and why integration is unreliable compared to $^1\text{H}$ NMR.
2. Why does ethanol show a broad singlet for $-\text{OH}$ in wet $\text{CDCl}_3$, yet couples to $-\text{CH}_2-$ in ultra-dry $\text{DMSO-}d_6$?
3. An unknown $\text{C}_4\text{H}_8\text{O}_2$ gives a 3H triplet ($\delta\,1.15$), a 2H quartet ($\delta\,2.35$), and a 3H singlet ($\delta\,3.68$). Identify the structure and justify each shift.
4. Distinguish *diastereotopic* vs. *enantiotopic* methylene protons in terms of NMR chemical equivalence.

---

## 4. Quick Revision Summary

- **Rule of equivalence:** Homotopic and enantiotopic protons share a single $\delta$ in achiral solvents; diastereotopic protons are chemically non-equivalent.
- **Karplus relation:** Vicinal $^3J$ depends on dihedral angle $\phi$ (minimum near $90^\circ$, large near $0^\circ$ and $180^\circ$).
- **Exam pitfalls:**
  - Dividing by $\nu_{\text{sample}}$ instead of $\nu_{\text{spectrometer}}$ (in MHz) when computing $\delta$.
  - Counting *equivalent* adjacent protons toward splitting (they do **not** split each other's signal).
  - Confusing $^3J_{\text{trans}}$ ($\sim 15\text{–}18\text{ Hz}$) with $^3J_{\text{cis}}$ ($\sim 6\text{–}12\text{ Hz}$) in alkenes.

---

## 5. References & Further Reading

- [Chemistry LibreTexts — NMR Spectroscopy](https://chem.libretexts.org)
- [MIT OpenCourseWare — Organic Structure Determination (NMR)](https://ocw.mit.edu)
- [NPTEL — Nuclear Magnetic Resonance Spectroscopy](https://nptel.ac.in)
- [NDLI — Spectroscopic Methods in Chemistry](https://ndl.iitkgp.ac.in)
