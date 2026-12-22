# Inorganic Chemistry I–III & Coordination Chemistry

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Chemistry (`CHY`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NCY-201` — Inorganic Chemistry-I (Coordination Chemistry & Bonding)
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Inorganic Chemistry I–III & Coordination Chemistry (bonding, acids/bases, main group, d/f-block, CFT/LFT)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Conceptual Map

Inorganic Chemistry I–III builds from atomic periodicity and localized/delocalized bonding models to the reactivity of main-group frameworks and the electronic structure of transition-metal and lanthanide/actinide complexes. In university exams, marks hinge on connecting symmetry and orbital overlap directly to observables such as bond order, magnetic moment, color, acidity, and ligand substitution rates.

```mermaid
flowchart TD
    A["Atomic Structure & Periodicity"] --> B["Bonding: VSEPR, VBT, MOT & Bent's Rule"]
    B --> C["Acid-Base Frameworks: Lewis, Lux-Flood & HSAB"]
    C --> D["Main Group Chemistry: Electron-Deficient & Hypervalent"]
    B --> E["d- & f-Block Elements: Oxidation States & Contraction"]
    E --> F["Coordination Chemistry: CFT, LFT & Spectrochemical Series"]
    F --> G["Magnetism, d-d Spectra & Reaction Mechanisms"]
```

| Domain | Central Governing Idea | Classic Exam Predictor |
|---|---|---|
| **Bonding & VSEPR** | Repulsion order `lp-lp > lp-bp > bp-bp`; Bent's rule directs `s`-character to electropositive ligands | Axial/equatorial bond lengths in $\text{PF}_5$, $\text{SF}_4$, $\text{ClF}_3$ |
| **Acids, Bases & HSAB** | Hard–hard (electrostatic) and soft–soft (covalent $\pi$) interactions maximize stability | Metal-ore occurrence, ambidentate ligand linkage (`SCN-` vs `NCS-`) |
| **Main Group** | Multicenter 3c–2e bonds ($\text{B}_2\text{H}_6$), Wade's rules for boranes, inert-pair effect down Groups 13–15 | `closo`/`nido`/`arachno` classification; $\text{Pb}^{2+}$ vs $\text{Pb}^{4+}$ stability |
| **d- & f-Block** | Poor `4f` shielding yields lanthanide contraction; `3d` vs `4d/5d` crystal-field gap increases down a group | Similar radii of $\text{Zr}/\text{Hf}$; low-spin preference in `4d/5d` |
| **CFT vs LFT** | CFT treats ligands as point charges; LFT incorporates covalent $\sigma/\pi$ MO mixing | Jahn–Teller distortion, $\pi$-acceptor splitting ($\text{CO}$, $\text{CN}^-$) |

## 2. Key Theorems, Governing Equations & Reference Tables

### Crystal Field Stabilization Energy (CFSE)
For a $d^n$ ion with octahedral configuration $t_{2g}^x e_g^y$ and pairing energy $P$:

$$\text{CFSE}_{\text{oct}} = (-0.4x + 0.6y)\Delta_o + n_p P$$

Tetrahedral complexes lack an inversion center and generally remain high-spin because:

$$\Delta_t \approx \frac{4}{9}\Delta_o$$

### Effective Magnetic Moment
For `3d` ions where orbital angular momentum is largely quenched by the ligand field, the spin-only formula governs (with $n$ unpaired electrons):

$$\mu_{\text{so}} = \sqrt{n(n+2)}\;\mu_B$$

For lanthanides (`4f` orbitals buried inside `5s/5p`), spin-orbit coupling dominates and $J$ must be used:

$$\mu_{\text{eff}} = g_J\sqrt{J(J+1)}\;\mu_B, \qquad g_J = 1 + \frac{J(J+1) + S(S+1) - L(L+1)}{2J(J+1)}$$

### Wade's Rules (Polyhedral Skeletal Electron Pair Theory)
For a cluster with $v$ vertices, the skeletal electron pairs (SEP) classify boron hydrides:

| Cluster Type | Formula | SEP Count | Example |
|---|---|---|---|
| `closo` | $[\text{B}_v\text{H}_v]^{2-}$ | $v+1$ | $[\text{B}_6\text{H}_6]^{2-}$ (octahedron) |
| `nido` | $\text{B}_v\text{H}_{v+4}$ | $v+2$ | $\text{B}_5\text{H}_9$ (square pyramid) |
| `arachno` | $\text{B}_v\text{H}_{v+6}$ | $v+3$ | $\text{B}_4\text{H}_{10}$ (butterfly) |

## 3. Original Worked Examples

### Example 1: Spin State, CFSE, and Jahn–Teller Distortion
**Problem:** Predict the spin state, CFSE (in units of $\Delta_o$ and $P$), $\mu_{\text{so}}$, and expected geometric distortion for $[\text{Fe}(\text{CN})_6]^{4-}$ versus $[\text{Fe}(\text{H}_2\text{O})_6]^{2+}$.

**Solution:**
1. Both complexes contain $\text{Fe}^{2+}$ (`3d^6`, $Z=26$).
2. $\text{CN}^-$ is a strong $\pi$-acceptor ligand ($\Delta_o > P$), producing low-spin $t_{2g}^6 e_g^0$. Counting pairs relative to the free-ion high-spin state (1 pair in free ion vs 3 pairs in low-spin, so $\Delta n_p = 2$):
   $$\text{CFSE} = 6(-0.4\Delta_o) + 2P = -2.4\Delta_o + 2P$$
   Unpaired electrons $n=0 \Rightarrow \mu_{\text{so}} = 0\;\mu_B$ (diamagnetic). Symmetric $t_{2g}^6$ gives no Jahn–Teller distortion.
3. $\text{H}_2\text{O}$ is a weak-field $\sigma/\pi$-donor ($\Delta_o < P$), producing high-spin $t_{2g}^4 e_g^2$ ($n=4$):
   $$\text{CFSE} = 4(-0.4\Delta_o) + 2(0.6\Delta_o) = -0.4\Delta_o$$
   $$\mu_{\text{so}} = \sqrt{4(6)} = \sqrt{24} \approx 4.90\;\mu_B$$
   Unsymmetrical $t_{2g}^4$ occupation yields a weak Jahn–Teller distortion.

### Example 2: Classifying a Borane via Wade's Rules
**Problem:** Classify $\text{B}_6\text{H}_{10}$ and determine its skeletal geometry.

**Solution:**
1. Total valence electrons: $6(3) + 10(1) = 28$.
2. Subtract one BH unit's exopolyhedral pair per boron vertex ($6 \times 2 = 12$ electrons): $28 - 12 = 16$ skeletal electrons.
3. Skeletal electron pairs: $\text{SEP} = 16/2 = 8$.
4. With $v=6$, $\text{SEP} = v+2$, so $\text{B}_6\text{H}_{10}$ is a **`nido`** borane derived by removing one vertex from a 7-vertex pentagonal bipyramid (yielding a pentagonal pyramid).

## 4. Quick Revision Summary & Practice Questions

1. Explain using Bent's rule why $\text{CH}_3\text{F}$ has a smaller $\text{H-C-H}$ bond angle than $\text{CH}_4$, and why $\text{PF}_2\text{Cl}_3$ places both fluorine atoms at axial positions.
2. Using the HSAB principle, predict the linkage isomer formed when $\text{SCN}^-$ coordinates to $\text{Pt}^{2+}$ versus $\text{Fe}^{3+}$, and justify the stability order of silver halides ($\text{AgI} > \text{AgBr} > \text{AgCl}$).
3. Calculate the free-ion ground-state term symbol and theoretical $\mu_{\text{eff}}$ for $\text{Gd}^{3+}$ ($4f^7$) and $\text{Dy}^{3+}$ ($4f^9$). Why does the spin-only formula work for $\text{Gd}^{3+}$?
4. Compare the rates of water exchange for $[\text{Cr}(\text{H}_2\text{O})_6]^{3+}$ and $[\text{V}(\text{H}_2\text{O})_6]^{2+}$ using crystal field activation energy (CFAE) arguments.

## 5. References & Further Reading — Common Pitfalls & Open References

- **Pairing-energy double counting:** Only include the *extra* pairing energy induced by forcing electrons from $e_g$ into $t_{2g}$ relative to the free-ion high-spin state, not every pair in the complex.
- **Confusing $\text{CFSE}$ signs:** Always state whether stabilization is written negative (energy lowering) or positive (stabilization magnitude) and keep the convention consistent.
- **Forgetting lanthanide orbital contribution:** Applying $\sqrt{n(n+2)}$ to $4f^n$ ions other than $4f^7$ ($\text{Gd}^{3+}$) or $4f^0/4f^{14}$ yields large errors.
- **Square-planar neglect:** For $d^8$ complexes of `4d/5d` metals ($\text{Pd}^{2+}$, $\text{Pt}^{2+}$, $\text{Au}^{3+}$), square-planar geometry dominates regardless of ligand field strength.

**Open References:**
- [Chemistry LibreTexts — Inorganic Chemistry](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry)
- [MIT OpenCourseWare — Principles of Inorganic Chemistry](https://ocw.mit.edu/courses/5-04-principles-of-inorganic-chemistry-ii-fall-2008/)
- [NPTEL — Coordination Chemistry & Main Group Courses](https://nptel.ac.in/)
