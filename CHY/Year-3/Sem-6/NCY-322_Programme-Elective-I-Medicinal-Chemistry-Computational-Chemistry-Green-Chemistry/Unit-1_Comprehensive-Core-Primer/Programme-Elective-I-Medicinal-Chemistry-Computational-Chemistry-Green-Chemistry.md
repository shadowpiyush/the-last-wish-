# Organometallic, Bioinorganic, Solid State & Supramolecular Chemistry

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Chemistry (`CHY`)
> - **Year / Semester:** Year 3, Semester 6
> - **Subject:** `NCY-322` — Programme Elective-I (Medicinal Chemistry / Computational Chemistry / Green Chemistry)
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Organometallic, Bioinorganic, Solid State & Supramolecular Chemistry (18e rule, catalysis, metalloenzymes, nanochem, green chem)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Conceptual Map

Advanced inorganic synthesis bridges molecular catalysis, biological metal centers, extended crystalline lattices, and non-covalent assemblies. Exams frequently ask students to trace catalytic cycles step by step (tracking electron count and oxidation state at each intermediate), connect active-site coordination to enzyme function, calculate lattice parameters from XRD peaks, and evaluate synthetic sustainability via green metrics.

```mermaid
flowchart TD
    A["Organometallics: 18e Rule, Back-Bonding & Isolobal Analogy"] --> B["Catalytic Cycles: Hydroformylation, Wacker & Cross-Coupling"]
    A --> C["Bioinorganic: Hemoglobin, Nitrogenase & Cytochromes"]
    D["Solid State: Bravais Lattices, Bragg XRD & Band Theory"] --> E["Nanomaterials: Quantum Confinement & SPR"]
    F["Supramolecular: Host-Guest, Crown Ethers & MOFs"] --> G["Green Chemistry: Atom Economy & E-Factor"]
    B --> G
```

| Subdiscipline | Core Principle | Exam Staple |
|---|---|---|
| **Organometallics** | 18-electron rule (closed valence shell), $\pi$-back-bonding ($\text{CO}$ $\nu_{\text{CO}}$ shift) | Oxidative addition / reductive elimination, $\beta$-H elimination |
| **Bioinorganic** | Entatic state, cooperativity, HS/LS spin-state tuning | $\text{O}_2$ binding in Hb/Mb, Fe–Mo cofactor, carbonic anhydrase |
| **Solid State** | Bragg diffraction, reciprocal lattice, defects (Schottky/Frenkel) | Systematic absences (`BCC`: $h+k+l$ even; `FCC`: all even/odd) |
| **Supramolecular** | Preorganization, chelate/macrocyclic effect, H-bonding/$\pi\text{-}\pi$ stacking | Crown ether selectivity ($\text{18-crown-6}$ for $\text{K}^+$) |
| **Nano & Green Chem** | High surface-to-volume ratio; waste prevention over remediation | Quantum-dot blueshift, Atom Economy vs E-factor |

## 2. Key Theorems, Governing Equations & Reference Tables

### Electron Counting (Neutral vs Ionic Method)
Both conventions yield the same total valence electron (TVE) count:

$$\text{TVE} = (\text{metal group } \#) - (\text{charge}) + \sum (\text{ligand } e^- \text{ donated}) + (\text{M–M bonds})$$

### Key Catalytic Elementary Steps

| Step | Change in Oxidation State | Change in Coordination # | Change in TVE |
|---|---|---|---|
| **Oxidative Addition (OA)** | $+2$ | $+2$ | $+2$ (e.g., `16e -> 18e`) |
| **Reductive Elimination (RE)** | $-2$ | $-2$ | $-2$ (e.g., `18e -> 16e`) |
| **Migratory Insertion (1,1 or 1,2)** | $0$ | $-1$ | $-2$ (opens vacant site) |
| **$\beta$-Hydride Elimination** | $0$ | $+1$ | $+2$ (requires *syn* $\beta$-H) |

### Bragg's Law, Scherrer Equation & Green Metrics
For cubic lattices ($d_{hkl} = a/\sqrt{h^2+k^2+l^2}$):

$$n\lambda = 2d_{hkl}\sin\theta, \qquad D = \frac{K\lambda}{\beta\cos\theta}$$

Green efficiency metrics:

$$\text{Atom Economy (\%)} = \frac{\text{MW(desired product)}}{\sum \text{MW(reactants)}}\times 100, \qquad \text{E-factor} = \frac{\text{mass of waste}}{\text{mass of product}}$$

## 3. Original Worked Examples

### Example 1: Electron Count and Reactivity of Vaska's Complex
**Problem:** Determine the oxidation state, $d^n$ count, and TVE of Vaska's complex, $\text{trans-[IrCl(CO)(PPh}_3)_2]$, and explain why it readily undergoes oxidative addition with $\text{H}_2$.

**Solution:**
1. Neutral method: Ir (Group 9) = `9e`; Cl (`1e`); CO (`2e`); $2\,\text{PPh}_3$ (`4e`).
   $$\text{TVE} = 9 + 1 + 2 + 4 = 16\text{e}^-$$
2. Ionic method: $\text{Cl}^-$ gives $\text{Ir(I)}$ (`d^8`). Counting ligands as 2e donors: $8 + 2 + 2 + 4 = 16\text{e}^-$.
3. Because $\text{Ir(I)}$ is a `16e`, $d^8$ square-planar complex, oxidative addition of $\text{H}_2$ produces an electronically saturated **`18e`, $d^6$ octahedral $\text{Ir(III)}$** dihydride ($\text{IrH}_2\text{Cl(CO)(PPh}_3)_2$). The gain of two electrons and stabilization of octahedral $t_{2g}^6$ drives the reaction; electron-donating phosphines further accelerate OA.

### Example 2: Indexing a Cubic Powder XRD Pattern
**Problem:** The first three reflections of a cubic metal using $\text{Cu } K_\alpha$ radiation ($\lambda = 1.54\;\text{\AA}$) occur at $2\theta = 38.2^\circ, 44.4^\circ, 64.6^\circ$. Identify the Bravais lattice and lattice parameter $a$.

**Solution:**
1. Compute $\sin^2\theta$: $\sin^2(19.1^\circ) = 0.1071$, $\sin^2(22.2^\circ) = 0.1427$, $\sin^2(32.3^\circ) = 0.2855$.
2. Normalize by the smallest value: $1.00 : 1.33 : 2.67 \approx 3 : 4 : 8$.
3. Ratios $h^2+k^2+l^2 = 3, 4, 8$ correspond to `(111)`, `(200)`, `(220)` — all odd or all even $\Rightarrow$ **FCC lattice**.
4. From `(200)` ($h^2+k^2+l^2 = 4$):
   $$a = \frac{\lambda\sqrt{4}}{2\sin(22.2^\circ)} = \frac{1.54}{0.3778} \approx 4.08\;\text{\AA}$$ (consistent with gold/silver).

## 4. Quick Revision Summary & Practice Questions

1. Predict the relative $\nu_{\text{CO}}$ IR stretching frequencies across $[\text{Ti(CO)}_6]^{2-}$, $[\text{V(CO)}_6]^-$, $\text{Cr(CO)}_6$, and $[\text{Mn(CO)}_6]^+$ using $\pi$-back-bonding.
2. Outline the Monsanto acetic acid catalytic cycle ($\text{Rh}$ catalyst), labeling OA, migratory insertion, and RE steps along with electron counts.
3. Compare the reversible $\text{O}_2$ binding curves of myoglobin (hyperbolic) and hemoglobin (sigmoidal), explaining the tense (T) to relaxed (R) transition at the heme iron.
4. Contrast the `100%` atom economy of a Diels–Alder cycloaddition with a stoichiometric Wittig olefination, and compute the E-factor for a synthesis producing `20 g` product and `140 g` combined solvent/byproduct waste.

## 5. References & Further Reading — Common Pitfalls & Open References

- **M–M bond counting errors:** In dimeric carbonyls like $\text{Mn}_2(\text{CO})_{10}$, use the formula $N_{\text{M-M}} = \frac{18n - \text{TVE}_{\text{no bonds}}}{2}$ instead of guessing bridges vs direct bonds.
- **Confusing bridging vs terminal $\mu$-CO:** A $\mu_2$-CO contributes `1e` to *each* metal (`2e` total in the neutral count)—do not count `4e`.
- **XRD $2\theta$ vs $\theta$:** Powder diffractometers report $2\theta$; always halve the angle before substituting into Bragg's law.
- **Bioinorganic oxidation state traps:** Oxyhemoglobin is better described as low-spin $\text{Fe(III)-O}_2^{\bullet-}$ antiferromagnetically coupled (diamagnetic), not high-spin $\text{Fe(II)}$.

**Open References:**
- [Chemistry LibreTexts — Organometallic & Bioinorganic Chemistry](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts))
- [MIT OpenCourseWare — Organometallic Chemistry](https://ocw.mit.edu/courses/5-04-principles-of-inorganic-chemistry-ii-fall-2008/)
- [NPTEL — Solid State & Supramolecular Chemistry](https://nptel.ac.in/)
