# Thermal and X-Ray Methods (TGA, DSC, XRD)

> **Course Metadata**
> - **Program:** B.Tech — Leather & Fashion Technology (`LFT`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `NCY-202` — Modern Analytical Techniques
> - **Unit:** Unit 5 — Thermal and X-Ray Methods
> - **Topic:** Thermogravimetric Analysis (TGA/DTG), Differential Scanning Calorimetry (DSC), X-Ray Diffraction (Bragg's law, Scherrer equation), leather collagen stability
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Thermal analysis monitors physical or chemical property changes of a sample under a controlled temperature program, while X-ray diffraction (XRD) resolves atomic-scale crystal ordering. Together, they are central to characterizing **polymers, collagen denaturation ($T_s$), leather finishes, inorganic tanning salts, and pigments**.

**Thermogravimetric Analysis (TGA):** Records sample mass ($m$ or $\%$) versus temperature or time using a microbalance inside a programmable furnace ($\text{N}_2$ inert or air/$\text{O}_2$ oxidizing atmosphere). Plotting the first derivative (**DTG**, $dm/dT$) cleanly separates overlapping decomposition steps (moisture loss, plasticizer evaporation, polymer backbone pyrolysis, residual ash/$\text{Cr}_2\text{O}_3$).

**Differential Scanning Calorimetry (DSC):** Measures heat-flow difference ($dH/dt$) between a sample pan and an inert reference pan held at identical temperatures. Endothermic events (heat absorbed: *melting $T_m$*, *collagen shrinkage/denaturation $T_s$*, *evaporation*) appear opposite to exothermic events (*crystallization $T_c$*, *crosslinking/curing*, *oxidation*). Glass transition ($T_g$) shows as a **step shift in baseline heat capacity**, not a peak.

**X-Ray Diffraction (XRD):** Monochromatic X-rays ($\text{Cu }K\alpha$, $\lambda = 0.15406\text{ nm}$) diffract constructively off crystal lattice planes $(hkl)$ only when Bragg's path-difference condition holds. Peak position $2\theta$ gives interplanar spacing $d_{hkl}$; peak broadening estimates nanocrystallite size $D$ via the **Scherrer equation**.

```mermaid
flowchart LR
    M["Materials Characterization"] --> TH["Thermal Methods"]
    M --> XR["X-Ray Diffraction (XRD)"]
    TH --> TGA["TGA / DTG: Mass Loss, Moisture, Ash"]
    TH --> DSC["DSC: T_g (step), T_m / T_s (endo), T_c (exo)"]
    XR --> BR["Bragg Law: d_hkl from 2-theta"]
    XR --> SC["Scherrer Eq: Crystallite Size D"]
```

| Method | Measured Signal | Primary Transitions Detected | Leather / Tannery Example |
| :--- | :--- | :--- | :--- |
| TGA / DTG | Mass vs. $T$ ($\%$, $dm/dT$) | Dehydration, pyrolysis, oxidation, ash | Bound water, $\text{Cr}_2\text{O}_3$ ash content |
| DSC | Heat flow $dH/dt$ ($\text{mW}$) | $T_g$, $T_m$, $T_c$, denaturation enthalpy $\Delta H$ | Wet/dry collagen shrinkage $T_s$ |
| XRD | Intensity vs. $2\theta$ | Crystal phases, $d$-spacing, crystallinity | Collagen equatorial/axial bands, pigments |

---

## 2. Standard Formulas & Governing Equations

- **Percentage Weight Loss (TGA) & Heat Flow Integration (DSC):**
  $$\%\text{Weight Loss} = \frac{m_i - m_f}{m_i} \times 100\%, \qquad \Delta H = \int_{T_1}^{T_2} \frac{(dH/dt)}{\beta}\,dT$$
  where $\beta = dT/dt$ is the heating rate ($\text{K/min}$).
- **Bragg's Law:**
  $$n\lambda = 2 d_{hkl} \sin\theta$$
  (note: XRD scans plot **$2\theta$**, so divide the peak angle by 2 before applying $\sin\theta$).
- **Cubic Lattice Spacing:**
  $$d_{hkl} = \frac{a}{\sqrt{h^2 + k^2 + l^2}}$$
- **Debye–Scherrer Equation (crystallite size $D$):**
  $$D = \frac{K\lambda}{\beta_{\text{FWHM}} \cos\theta}$$
  where $K \approx 0.90$ (shape factor) and $\beta_{\text{FWHM}}$ is the full width at half maximum **in radians**.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Bragg Spacing and Crystallite Size from XRD
A $\text{Cu }K\alpha$ ($\lambda = 0.15406\text{ nm}$) XRD pattern of a mineral pigment displays a first-order ($n=1$) peak at $2\theta = 36.2^\circ$ with $\text{FWHM} = 0.42^\circ$. Calculate $d$ and crystallite size $D$ ($K = 0.90$).

**Solution:** Half-angle $\theta = 18.1^\circ$ ($\sin 18.1^\circ = 0.3107$, $\cos 18.1^\circ = 0.9505$):
$$d = \frac{0.15406\text{ nm}}{2 \times 0.3107} = 0.2479\text{ nm}$$
Convert FWHM to radians: $\beta_{\text{FWHM}} = 0.42 \times (\pi / 180) = 7.330 \times 10^{-3}\text{ rad}$.
$$D = \frac{0.90 \times 0.15406}{7.330 \times 10^{-3} \times 0.9505} = 19.9\text{ nm}$$

### Worked Example 2 — Interpreting TGA of Hydrated Calcium Salt ($\text{CaC}_2\text{O}_4\cdot\text{H}_2\text{O}$)
A $10.00\text{ mg}$ sample heated under $\text{N}_2$ drops to $8.77\text{ mg}$ ($100\text{–}220^\circ\text{C}$), then $6.85\text{ mg}$ ($400\text{–}500^\circ\text{C}$), and $3.84\text{ mg}$ ($650\text{–}800^\circ\text{C}$). Compute the three percentage mass losses and identify each evolved gas.

**Solution:**
- Step 1: $(10.00 - 8.77)/10.00 = 12.3\%$ ($\text{H}_2\text{O}$, molar mass $18/146.1 = 12.3\%$).
- Step 2: $(8.77 - 6.85)/10.00 = 19.2\%$ ($\text{CO}$, $28/146.1 = 19.2\%$).
- Step 3: $(6.85 - 3.84)/10.00 = 30.1\%$ ($\text{CO}_2$, $44/146.1 = 30.1\%$), leaving $\text{CaO}$ ($38.4\%$).

### Practice Questions
1. Explain how increasing the TGA heating rate $\beta$ shifts decomposition temperatures and affects peak resolution.
2. Distinguish **DSC** (heat flux) from **DTA** (temperature difference $\Delta T$) in terms of quantitative $\Delta H$ accuracy.
3. Why does chrome-tanned leather show a higher DSC denaturation peak ($T_s \approx 105\text{–}115^\circ\text{C}$) than raw hide ($T_s \approx 62\text{–}65^\circ\text{C}$)?
4. Explain why amorphous polymers produce a broad diffuse "halo" in XRD instead of sharp Bragg reflections.

---

## 4. Quick Revision Summary

- **Sign convention note:** Always verify whether a DSC plot shows *endotherm up* or *endotherm down* before assigning peaks.
- **Atmosphere control:** Switch from $\text{N}_2$ to air/$\text{O}_2$ at high $T$ in TGA to burn off residual carbon char and isolate true inorganic ash.
- **Exam pitfalls:**
  - Plugging **$2\theta$** directly into Bragg's $\sin\theta$ instead of $\theta$.
  - Leaving $\beta_{\text{FWHM}}$ in **degrees** instead of **radians** in the Scherrer equation.
  - Mistaking the $T_g$ baseline step for a melting peak.

---

## 5. References & Further Reading

- [Chemistry LibreTexts — X-Ray Diffraction & Bragg's Law](https://chem.libretexts.org)
- [MIT OpenCourseWare — Thermal Analysis & Materials Characterization](https://ocw.mit.edu)
- [NPTEL — Thermal and Diffraction Techniques](https://nptel.ac.in)
- [NDLI — Materials Characterization Notes](https://ndl.iitkgp.ac.in)
