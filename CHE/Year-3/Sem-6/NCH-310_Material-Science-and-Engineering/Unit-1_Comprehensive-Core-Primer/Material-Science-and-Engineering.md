> **Course Metadata**
> - **Program:** B.Tech — Chemical Engineering (`CHE`)
> - **Year / Semester:** Year 3, Semester 6
> - **Subject:** `NCH-310` — Material Science and Engineering
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Crystal Lattices, Fe–C Phase Diagram, Defects, Corrosion Mechanisms & Composites
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Process Overview

Material selection determines equipment life, allowable stress, and resistance to aggressive chemical media. Exams routinely test cubic lattice geometry (BCC/FCC/HCP), lever-rule phase fractions on the $\text{Fe–Fe}_3\text{C}$ diagram, defect strengthening mechanisms, electrochemical corrosion control, and rule-of-mixtures properties for fiber-reinforced composites.

```mermaid
flowchart LR
    A["Atomic Bonding & Crystal Lattice (BCC / FCC / HCP)"] --> B["Defects (Vacancies / Dislocations / Grain Boundaries)"]
    B --> C["Phase Diagrams & Microstructure (Fe-C)"]
    C --> D["Mechanical Properties (Yield, Toughness, Creep)"]
    C --> E["Degradation (Galvanic / Pitting / SCC)"]
    D --> F["Tailored Composites (PMC / MMC / CMC)"]
```

| Crystal / Material Class | Lattice / Structure | Coordination No. & Atoms/Cell ($n$) | Packing Factor (APF) | Key Property / Chemical-Plant Example |
| --- | --- | --- | --- | --- |
| **BCC** | Cube corners + body center | $\text{CN} = 8$, $n = 2$, $a = \frac{4r}{\sqrt{3}}$ | $0.68$ | High strength; $\alpha$-Fe, Cr, W (ductile-to-brittle transition) |
| **FCC** | Cube corners + 6 face centers | $\text{CN} = 12$, $n = 4$, $a = 2\sqrt{2}\,r$ | $0.74$ | High ductility; $\gamma$-Fe, SS-316, Cu, Al, Ni |
| **HCP** | Hexagonal close-packed | $\text{CN} = 12$, $n = 6$ | $0.74$ | Fewer slip systems; Ti, Mg, Zn |
| **Composites (PMC/FRP)** | Fibers in polymer matrix | Anisotropic (matrix transfers load) | Variable $V_f$ | High specific strength; FRP scrubbers, tanks |

**Key $\text{Fe–Fe}_3\text{C}$ Invariant Reactions:**
- **Eutectic ($1147^\circ\text{C}$, $4.3\text{ wt\% C}$):** $L \to \gamma + \text{Fe}_3\text{C}$ (*ledeburite*).
- **Eutectoid ($727^\circ\text{C}$, $0.76\text{ wt\% C}$):** $\gamma \to \alpha + \text{Fe}_3\text{C}$ (*pearlite*).
- **Peritectic ($1493^\circ\text{C}$, $0.16\text{ wt\% C}$):** $\delta + L \to \gamma$.

**Defect Hierarchy:** *Point* (vacancies, interstitials), *Line* (edge/screw dislocations — govern plastic slip), *Planar* (grain boundaries — Hall-Petch strengthening), and *Volume* (voids, inclusions).

---

## 2. Key Equations & Theoretical Foundations

**Theoretical crystal density** connects unit-cell atom count $n$, molar mass $M$, Avogadro's number $N_A$, and unit-cell volume $V_c$ ($= a^3$ for cubic):

$$\rho = \frac{n M}{N_A V_c}$$

On a binary phase diagram at temperature $T$ and bulk composition $C_0$ inside a two-phase field ($\alpha + \beta$), the **lever rule** computes equilibrium mass fractions:

$$W_\alpha = \frac{C_\beta - C_0}{C_\beta - C_\alpha}, \qquad W_\beta = \frac{C_0 - C_\alpha}{C_\beta - C_\alpha}$$

**Hall-Petch grain-boundary strengthening** links yield strength $\sigma_y$ to average grain diameter $d$:

$$\sigma_y = \sigma_0 + k_y d^{-1/2}$$

For a unidirectional continuous-fiber **composite** loaded *parallel* to fibers (isostrain), elastic modulus follows the **Rule of Mixtures** ($E_c = V_f E_f + V_m E_m$), whereas transverse loading (isostress) follows $\frac{1}{E_c} = \frac{V_f}{E_f} + \frac{V_m}{E_m}$.

---

## 3. Original Worked Examples & Practice Numericals

### Example 1: Theoretical Density of Copper (FCC)
**Problem:** Copper crystallizes in an FCC lattice with atomic radius $r = 0.128\text{ nm}$ and molar mass $M = 63.55\text{ g/mol}$. Calculate its theoretical density.

**Solution:**
1. FCC lattice parameter:
   $$a = 2\sqrt{2}\,r = 2.8284 \times 1.28 \times 10^{-8}\text{ cm} = 3.620 \times 10^{-8}\text{ cm}$$
2. Unit-cell volume:
   $$a^3 = (3.620 \times 10^{-8})^3 = 4.744 \times 10^{-23}\text{ cm}^3$$
3. Theoretical density ($n = 4$):
   $$\rho = \frac{4 \times 63.55}{(6.022 \times 10^{23})(4.744 \times 10^{-23})} = \frac{254.2}{28.57} = 8.90\text{ g/cm}^3$$
   (Close to measured $\rho_{\text{Cu}} = 8.96\text{ g/cm}^3$.)

### Example 2: Lever Rule on Hypoeutectoid Steel
**Problem:** A $0.40\text{ wt\% C}$ steel cools slowly from austenite to just below $727^\circ\text{C}$. Given ferrite composition $C_\alpha = 0.022\text{ wt\% C}$ and eutectoid pearlite composition $C_p = 0.76\text{ wt\% C}$, compute mass fractions of **proeutectoid ferrite** and **pearlite**.

**Solution:**
1. Proeutectoid $\alpha$-ferrite:
   $$W_\alpha = \frac{0.76 - 0.40}{0.76 - 0.022} = \frac{0.360}{0.738} = 0.488\ (48.8\%)$$
2. Pearlite:
   $$W_p = \frac{0.40 - 0.022}{0.76 - 0.022} = \frac{0.378}{0.738} = 0.512\ (51.2\%)$$
   (Check: $48.8\% + 51.2\% = 100.0\%$.)

---

## 4. Quick Revision Summary — Exam Pitfalls & Practice Problems

**Common Exam Pitfalls:**
- **Proeutectoid vs. total ferrite:** Use $C_p = 0.76\%$ as the right tie-line endpoint for *pearlite*, and $C_{\text{Fe}_3\text{C}} = 6.70\%$ when finding *total* $\alpha$-ferrite vs. total cementite.
- **Small anode / large cathode trap:** Never rivet carbon steel (anodic) into a large stainless-steel tank (cathodic)—current concentrates on the tiny rivets, causing rapid failure!
- **Martensite omission:** Martensite (BCT, diffusionless quench phase) does **not** appear on the equilibrium $\text{Fe–Fe}_3\text{C}$ diagram—use a TTT/CCT diagram.

**Practice Problems:**
1. Using $a = 4r/\sqrt{3}$, derive the theoretical Atomic Packing Factor (APF) of a **BCC** unit cell ($0.68$).
2. Contrast **pitting**, **crevice corrosion**, and **stress corrosion cracking (SCC)** in chloride-exposed 304 stainless steel.
3. Compute the longitudinal elastic modulus of a carbon-epoxy composite with $V_f = 0.60$, $E_f = 230\text{ GPa}$, and $E_m = 3.5\text{ GPa}$.
4. Explain **sensitization (intergranular corrosion)** in welded austenitic stainless steels and how `316L` grade or Ti stabilization prevents it.

---

## 5. References & Further Reading
- [Chemistry LibreTexts — Solid-State Crystal Structures & Defects](https://chem.libretexts.org)
- [Engineering LibreTexts — Materials Science, Phase Diagrams & Composites](https://eng.libretexts.org)
- [MIT OpenCourseWare — Introduction to Solid State & Materials Engineering](https://ocw.mit.edu)
- [NPTEL — Material Science and Engineering](https://nptel.ac.in)
