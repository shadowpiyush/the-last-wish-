# Organic Chemistry I–III & Synthesis

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Chemistry (`CHY`)
> - **Year / Semester:** Year 5, Semester 10
> - **Subject:** `NCY-512` — Programme Elective-VI (Advanced Materials for Renewable Energy / Bioactive Total Synthesis)
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Organic Chemistry I–III & Synthesis (mechanisms, stereochemistry, pericyclic, carbonyls, heterocycles, retrosynthesis)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Conceptual Map

Organic Chemistry I–III progresses from electronic effects and three-dimensional conformation to mechanistic control over substitutions, eliminations, carbonyl additions, pericyclic rearrangements, heteroaromatic reactivity, and target-oriented retrosynthetic planning. Exam problems reward precise arrow-pushing, stereochemical outcome prediction (syn/anti, retention/inversion, endo/exo), and choosing orthogonal protecting groups.

```mermaid
flowchart TD
    A["Structure, Resonance & Stereochemistry"] --> B["Polar Mechanisms: SN1/SN2, E1/E2 & EAS"]
    B --> C["Carbonyl Chemistry: Enolates, Aldol & Claisen"]
    A --> D["Pericyclic Reactions: FMO & Woodward-Hoffmann"]
    B --> E["Heterocycles: Pyrrole, Pyridine, Indole"]
    C --> F["Retrosynthesis: Disconnections, Synthons & Umpolung"]
    D --> F
    E --> F
```

| Module | Key Reactivity Lever | High-Yield Exam Distinction |
|---|---|---|
| **Stereochemistry** | CIP priority, axial/equatorial cyclohexane bias, `Re`/`Si` & Felkin–Anh faces | Enantiomers vs diastereomers; Cram-chelate vs Felkin–Anh |
| **Substitution & Elimination** | Substrate steric bulk, solvent polarity, base strength, anti-periplanar geometry | Saytzeff vs Hofmann; E2 rate requirement on cyclohexanes |
| **Carbonyls & Enolates** | Kinetic (`LDA`, `-78 °C`) vs thermodynamic (`NaOEt`, `rt`) enolates | Direct vs conjugate (1,2 vs 1,4) addition; Zimmerman–Traxler TS |
| **Pericyclic** | HOMO–LUMO symmetry, $4n+2$ vs $4n$ electron count, thermal ($\Delta$) vs photochemical ($h\nu$) | Disrotatory vs conrotatory electrocyclizations; endo rule |
| **Heterocycles** | $\pi$-excessive (5-membered) vs $\pi$-deficient (6-membered) aromaticity | Pyrrole C-2 EAS vs pyridine C-3 EAS (or C-2/C-4 SNAr) |

## 2. Key Theorems, Governing Equations & Reference Tables

### Woodward–Hoffmann Selection Rules (Electrocyclic Reactions)

| Total $\pi$ Electrons | Thermal ($\Delta$) | Photochemical ($h\nu$) |
|---|---|---|
| $4n$ (e.g., 4, 8) | Conrotatory | Disrotatory |
| $4n+2$ (e.g., 2, 6) | Disrotatory | Conrotatory |

For **cycloadditions** $[m+n]$, suprafacial–suprafacial ($\pi_s + \pi_s$) pathways are thermally allowed for $m+n = 4n+2$ (e.g., $[4+2]$ Diels–Alder) and photochemically allowed for $m+n = 4n$ (e.g., $[2+2]$).

### Hammett Linear Free-Energy Relationship
Electronic substituent effects on reaction rates or equilibria follow:

$$\log\left(\frac{k_X}{k_H}\right) = \rho\sigma$$

- $\sigma > 0$: electron-withdrawing group (stabilizes negative charge buildup).
- $\rho > 0$: reaction develops negative charge (or loses positive charge) in the rate-determining step.
- $|\rho|$ gauges sensitivity to substituent electronics.

### Retrosynthetic Disconnection Grammar
A **disconnection** breaks a target bond into charged conceptual fragments (**synthons**), which correspond to real laboratory **reagents** (**synthetic equivalents**):
- `1,3-dioxygenated` pattern $\Rightarrow$ Aldol or Claisen disconnection ($a^1/d^2$ or $a^3/d^2$).
- `1,5-dicarbonyl` pattern $\Rightarrow$ Michael addition disconnection.
- `1,2-` or `1,4-dicarbonyl` ("illogical" polarity) $\Rightarrow$ **Umpolung** (e.g., Corey–Seebach dithiane, acyl anion equivalent $d^1$).

## 3. Original Worked Examples

### Example 1: Stereochemical Outcome of a `[4+2]` Diels–Alder Reaction
**Problem:** Predict the major product and relative stereochemistry of the thermal reaction between $(2E,4E)$-hexa-2,4-diene and maleic anhydride.

**Solution:**
1. Electron count: $4\pi + 2\pi = 6\pi$ ($4n+2$), thermally allowed via a concerted $[\pi 4_s + \pi 2_s]$ transition state.
2. The diene adopts the *s-cis* conformation. Both terminal methyl groups point outward (`E,E`), so suprafacial bonding pushes both methyls onto the same face of the new cyclohexene ring (*cis* relationship).
3. Maleic anhydride is a cyclic *cis* dienophile with electron-withdrawing carbonyls; secondary orbital overlap favors the **endo** transition state.
4. Thus, in the major product, the two methyl groups and the two anhydride carbonyl carbons are *all-cis* (the anhydride ring is *syn* to the methyls on the cyclohexene boat, giving the classic endo adduct).

### Example 2: Retrosynthesis of a `1,5`-Diketone via Michael Disconnection
**Problem:** Propose a forward synthesis of 3-phenylpentane-1,5-dione starting from simple carbonyl precursors.

**Solution:**
1. Identify the `1,5-dicarbonyl` relationship between the two aldehyde/ketone carbons—classic signature of a Michael (`1,4`-conjugate) addition.
2. Disconnect the C2–C3 bond to an enolate synthon ($d^2$, $\text{CH}_2^-\text{-CHO}$) and an $\alpha,\beta$-unsaturated carbonyl acceptor ($a^3$, cinnamaldehyde).
3. In the forward direction, avoid self-condensation by converting acetaldehyde into a **Stork enamine** (or using diethyl malonate followed by decarboxylation, or a masked equivalent) and reacting it with cinnamaldehyde under mild conditions, then hydrolyzing to afford the `1,5`-dicarbonyl cleanly.

## 4. Quick Revision Summary & Practice Questions

1. Compare the E2 elimination rates of *cis*- and *trans*-1-*tert*-butyl-4-chlorocyclohexane with $\text{NaOEt/EtOH}$ using chair conformations.
2. Using the Zimmerman–Traxler six-membered chair transition state, rationalize why a $(Z)$-enolate reacts with an aldehyde to give predominantly the *syn*-aldol product.
3. Explain why pyrrole undergoes electrophilic substitution rapidly at C-2 while pyridine is sluggish and substitutes at C-3; draw the Wheland intermediates for both.
4. Use the Hammett equation to explain why alkaline hydrolysis of ethyl benzoates has $\rho \approx +2.5$ whereas solvolysis of benzyl chlorides exhibits $\rho \approx -4.5$.

## 5. References & Further Reading — Common Pitfalls & Open References

- **Ignoring conformational lock:** In E2 reactions on cyclohexanes, only the *trans*-diaxial H–C–C–LG alignment reacts; drawing flat hexagons causes missed stereochemical traps.
- **Confusing *endo*/*exo* with *syn*/*anti*:** Check the geometry of the diene substituents (`out-out` vs `in-out`) independently of dienophile orientation.
- **Unselective cross-aldol:** Failing to specify a preformed kinetic enolate or non-enolizable partner produces a statistical mixture of four products.
- **Misidentifying `1,2`/`1,4` dicarbonyls:** Normal enolate polarity cannot forge `1,2-` or `1,4-` bonds; recognize immediately when umpolung or epoxide ring-opening is required.

**Open References:**
- [Chemistry LibreTexts — Organic Chemistry](https://chem.libretexts.org/Bookshelves/Organic_Chemistry)
- [OpenStax — Organic Chemistry: A Tenth Edition](https://openstax.org/details/books/organic-chemistry)
- [MIT OpenCourseWare — Organic Chemistry II](https://ocw.mit.edu/courses/5-13-organic-chemistry-ii-fall-2006/)
