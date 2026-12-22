# Bonding Theories and Electronic Structure

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `NCY-102` — Engineering Chemistry
> - **Unit:** Unit 1 — Chemical Bonding and Spectroscopy
> - **Topic:** Bonding Theories (VSEPR, Valence Bond Theory, Crystal Field Theory, Electronic Spectra, Fluorescence/Phosphorescence & Jablonski Diagram, Hydrogen Bonding, Liquid Crystals, Band Theory & Superconductors)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Why is methane tetrahedral, why are copper sulfate solutions sky-blue, why do OLED screens glow, and why does water expand upon freezing? Every macro-scale property flows directly from how valence electrons organize in space and energy.

```mermaid
flowchart TD
    A["Chemical Bonding Theories"] --> B["VSEPR Theory<br/>(3D Shape from e⁻-pair repulsion)"]
    A --> C["Valence Bond Theory<br/>(Hybridization: sp, sp², sp³, sp³d²)"]
    A --> D["Crystal Field Theory (CFT)<br/>(d-orbital splitting: t₂g vs e_g)"]
    A --> E["Band Theory of Solids<br/>(Metals, Semiconductors, Insulators)"]
    D --> D1["Color, Magnetism &<br/>High/Low-Spin Complexes"]
```

- **VSEPR Theory:** Bonding and lone pairs arrange around a central atom to minimize electrostatic repulsion (repulsion order: $\text{LP–LP} > \text{LP–BP} > \text{BP–BP}$).
- **Valence Bond Theory (VBT):** Covalent bonds form when half-filled orbitals overlap along or perpendicular to the internuclear axis ($\sigma$ stronger than $\pi$). Hybridization explains equivalent bond angles.
- **Crystal Field Theory (CFT):** Treats ligands as point negative charges approaching a metal ion's five degenerate $d$-orbitals:
  - *Octahedral field:* $d_{x^2-y^2}, d_{z^2}$ ($e_g$) rise by $+0.6\Delta_o$; $d_{xy}, d_{yz}, d_{xz}$ ($t_{2g}$) drop by $-0.4\Delta_o$.
  - *Strong-field ligands* (e.g., $\text{CN}^-, \text{CO}$): $\Delta_o > P$ (pairing energy) $\implies$ **low-spin** complex.
  - *Weak-field ligands* (e.g., $\text{F}^-, \text{H}_2\text{O}$): $\Delta_o < P \implies$ **high-spin** complex.
- **Jablonski Diagram (Photophysics):**
  - *Fluorescence:* Rapid radiative decay $S_1 \to S_0$ (spin-allowed, nanoseconds).
  - *Phosphorescence:* Slow radiative decay $T_1 \to S_0$ after intersystem crossing $S_1 \to T_1$ (spin-forbidden, milliseconds to seconds).
- **Hydrogen Bonding & Liquid Crystals:** Intermolecular H-bonds explain water's anomalously high boiling point and ice buoyancy. **Liquid crystals** combine fluid flow with orientational order (**nematic**, **smectic**, **cholesteric**) powering LCD displays.

---

## 2. Standard Formulas, Derivations & Theorems

- **Crystal Field Stabilization Energy (Octahedral):**
  $$\text{CFSE} = (-0.4\,n_{t_{2g}} + 0.6\,n_{e_g})\Delta_o + n_p P$$
- **Spin-Only Magnetic Moment** ($n$ = unpaired electrons):
  $$\mu_s = \sqrt{n(n + 2)}\ \text{BM (Bohr Magnetons)}$$
- **Tetrahedral vs Octahedral Splitting:**
  $$\Delta_t \approx \frac{4}{9}\Delta_o$$
- **Spectrochemical Series (Weak $\to$ Strong Field):**
  $$\text{I}^- < \text{Br}^- < \text{Cl}^- < \text{F}^- < \text{OH}^- < \text{H}_2\text{O} < \text{NH}_3 < \text{en} < \text{NO}_2^- < \text{CN}^- < \text{CO}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — CFSE & Magnetism of $[\text{Fe}(\text{CN})_6]^{4-}$ vs $[\text{Fe}(\text{H}_2\text{O})_6]^{2+}$
**Problem:** Determine the $d$-electron configuration, CFSE, and spin-only magnetic moment for both $\text{Fe}^{2+}$ ($d^6$) octahedral complexes.

**Solution:**
- **$[\text{Fe}(\text{CN})_6]^{4-}$** ($\text{CN}^-$ is strong-field $\implies$ low-spin):
  - Configuration: $t_{2g}^6 e_g^0$, unpaired electrons $n = 0$ (**diamagnetic**).
  - $\mu_s = \sqrt{0} = 0\,\text{BM}$.
  - $\text{CFSE} = (-0.4 \times 6 + 0.6 \times 0)\Delta_o = -2.4\Delta_o$ (plus pairing energy difference $2P$ relative to free ion).
- **$[\text{Fe}(\text{H}_2\text{O})_6]^{2+}$** ($\text{H}_2\text{O}$ is weak-field $\implies$ high-spin):
  - Configuration: $t_{2g}^4 e_g^2$, unpaired electrons $n = 4$ (**paramagnetic**).
  - $\mu_s = \sqrt{4(6)} = \sqrt{24} \approx 4.90\,\text{BM}$.
  - $\text{CFSE} = (-0.4 \times 4 + 0.6 \times 2)\Delta_o = -0.4\Delta_o$.

### Practice Questions (Exam-Style)
1. Predict molecular geometries and bond angles of $\text{SF}_4$, $\text{ClF}_3$, and $\text{XeF}_4$ using VSEPR theory.
2. Draw a clean Jablonski diagram labeling internal conversion (IC), intersystem crossing (ISC), fluorescence, and phosphorescence.
3. Explain why nearly all tetrahedral transition-metal complexes are *high-spin*.
4. Compare nematic, smectic, and cholesteric liquid crystals with one engineering application of each.

---

## 4. Quick Revision Summary

- **CFSE Check:** Always double-check octahedral ($t_{2g}$ lower, $-0.4\Delta_o$) vs tetrahedral ($e$ lower, $-0.6\Delta_t$).
- **Magnetic Shortcut:** $n = 1 \to 1.73$, $2 \to 2.83$, $3 \to 3.87$, $4 \to 4.90$, $5 \to 5.92\,\text{BM}$.
- **Common Exam Pitfalls:**
  - Mixing up *internal conversion* (spin-conserved, non-radiative) with *intersystem crossing* (spin-flip, non-radiative).
  - Treating $\text{H}_2\text{O}$ as a strong-field ligand for first-row divalent ions like $\text{Fe}^{2+}$.

---

## 5. References & Further Reading

1. **OpenStax (Rice University)** — Flowers, Theopold, Langley, Robinson, *Chemistry 2e*. Official URL: https://openstax.org/details/books/chemistry-2e
2. **Chemistry LibreTexts** — *Crystal Field Theory & Jablonski Diagrams*. Official URL: https://chem.libretexts.org/
3. **NPTEL / SWAYAM** — *Engineering Chemistry*. Official URL: https://nptel.ac.in/
