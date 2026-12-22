# Cellular Organization and Biomolecular Structure

> **Course Metadata**
> - **Program:** B.Tech — Biochemical Engineering (`BC`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NBE-201` — Fundamental of Life Processes
> - **Unit:** Unit 1 — Cellular Organization and Biomolecules
> - **Topic:** Prokaryotes vs eukaryotes, carbohydrates, lipids, biological membranes, ATP bioenergetics
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Living systems maintain order away from thermodynamic equilibrium by compartmentalizing biochemical reactions inside membrane-bound spaces and storing energy in covalent bonds. Prokaryotic cells rely on a single plasma membrane and a nucleoid region for rapid metabolic turnover, whereas eukaryotic cells segregate DNA replication, oxidative phosphorylation, and protein trafficking into specialized organelles.

| Feature | Prokaryotic Cell | Eukaryotic Cell |
| :--- | :--- | :--- |
| Genome location | Nucleoid (circular dsDNA, no envelope) | Double-membrane nucleus (linear chromatin) |
| Ribosome size | 70S (50S + 30S subunits) | 80S (60S + 40S subunits); 70S in organelles |
| Organelles | Absent (infoldings/mesosomes only) | ER, Golgi, mitochondria, lysosomes, peroxisomes |
| Cell wall | Peptidoglycan (bacteria) | Cellulose (plants), chitin (fungi), none (animals) |
| Typical diameter | 0.5–5 $\mu$m | 10–100 $\mu$m |

Three macromolecular classes underpin cellular architecture and fuel supply:

1. **Carbohydrates** supply rapid energy (glucose, glycogen, starch) and structural rigidity (cellulose $\beta(1\to 4)$, chitin). Stereoisomers arise from chiral carbons; D/L assignment uses the farthest chiral center, while $\alpha/\beta$ anomers differ at the hemiacetal anomeric carbon.
2. **Lipids** are hydrophobic or amphipathic molecules. Triacylglycerols store reduced fuel (~9 kcal/g), whereas glycerophospholipids and sphingolipids assemble into bilayers. Cholesterol buffers membrane fluidity across temperature shifts.
3. **Biological membranes** follow the fluid mosaic model: a semi-permeable phospholipid bilayer hosting integral transmembrane proteins (channels, transporters, GPCRs) and peripheral scaffolds, stabilized by hydrophobic exclusion and van der Waals packing.

```mermaid
flowchart LR
    A["Carbohydrates & Lipids (Fuel)"] --> B["Catabolic Oxidation"]
    B --> C["ATP + NADH / FADH2"]
    C --> D["Endergonic Biosynthesis & Active Transport"]
    C --> E["Heat Dissipation (2nd Law)"]
```

## 2. Standard Formulas, Pathways & Relations

- **Number of stereoisomers** for a monosaccharide with $n$ chiral centers:
  $$N = 2^n$$
- **Gibbs free energy under non-standard cellular conditions:**
  $$\Delta G = \Delta G^{\circ\prime} + RT \ln Q = \Delta G^{\circ\prime} + RT \ln\frac{[\text{Products}]}{[\text{Reactants}]}$$
- **Equilibrium constant relation** (at $\Delta G = 0$):
  $$\Delta G^{\circ\prime} = -RT \ln K'_{eq}$$
- **ATP hydrolysis** (standard biochemical state, pH 7.0, 298 K, $[\text{Mg}^{2+}]$ present):
  $$\text{ATP} + \text{H}_2\text{O} \rightleftharpoons \text{ADP} + \text{P}_i, \qquad \Delta G^{\circ\prime} = -30.5\text{ kJ/mol}$$
- **Coupled reaction spontaneity:** $\Delta G_{\text{net}} = \Delta G_1 + \Delta G_2 < 0$.

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Cellular $\Delta G$ of ATP Hydrolysis
At 310 K ($37^\circ\text{C}$), a liver cell maintains $[\text{ATP}] = 5.0\text{ mM}$, $[\text{ADP}] = 0.5\text{ mM}$, and $[\text{P}_i] = 5.0\text{ mM}$. Given $\Delta G^{\circ\prime} = -30.5\text{ kJ/mol}$ and $R = 8.314\text{ J/(mol}\cdot\text{K)}$, calculate $\Delta G$.

**Solution:**
$$Q = \frac{[\text{ADP}][\text{P}_i]}{[\text{ATP}]} = \frac{(5.0\times 10^{-4})(5.0\times 10^{-3})}{5.0\times 10^{-3}} = 5.0\times 10^{-4}\text{ M}$$
$$\Delta G = -30.5 + (0.008314)(310)\ln(5.0\times 10^{-4}) = -30.5 + (2.577)(-7.601) = -50.1\text{ kJ/mol}$$
High cellular $[\text{ATP}]/[\text{ADP}]$ shifts hydrolysis far more exergonic than the standard value.

### Worked Example 2 — Energetic Coupling & $K'_{eq}$
Glucose phosphorylation ($\text{Glc} + \text{P}_i \to \text{G6P} + \text{H}_2\text{O}$) has $\Delta G^{\circ\prime} = +13.8\text{ kJ/mol}$. Find $\Delta G^{\circ\prime}_{\text{net}}$ and $K'_{eq}$ at 298 K when coupled to ATP hydrolysis ($\Delta G^{\circ\prime} = -30.5\text{ kJ/mol}$).

**Solution:**
$$\Delta G^{\circ\prime}_{\text{net}} = +13.8 + (-30.5) = -16.7\text{ kJ/mol}$$
$$K'_{eq} = \exp\!\left(\frac{16.7}{0.008314 \times 298}\right) = e^{6.739} \approx 845$$

### Practice Questions
1. Explain why sucrose is a non-reducing sugar whereas maltose and lactose test positive with Benedict's reagent.
2. Predict how increasing unsaturated *cis*-double bonds and temperature separately alter phospholipid bilayer fluidity.
3. Calculate the maximum number of stereoisomers for an aldohexose versus a ketohexose.
4. Contrast the thermodynamic roles of ATP and phosphoenolpyruvate (PEP, $\Delta G^{\circ\prime} = -61.9\text{ kJ/mol}$) in substrate-level phosphorylation.

## 4. Quick Revision Summary

- Prokaryotes lack membrane-bound nuclei and use 70S ribosomes; eukaryotic mitochondria also retain 70S ribosomes (endosymbiotic evidence).
- Reducing sugars carry a free hemiacetal/hemiketal carbon capable of mutarotation.
- **Exam Pitfall:** Using molar concentrations in `mM` without converting to `M` when computing $Q$ inside $\ln Q$ causes huge errors in $\Delta G$.
- **Exam Pitfall:** Assuming $\Delta G^{\circ\prime} > 0$ forbids a reaction in vivo; high substrate/product ratios can still force $\Delta G < 0$.

## 5. References & Further Reading

- [OpenStax Biology 2e — Cell Structure](https://openstax.org/books/biology-2e/pages/4-introduction)
- [Biology LibreTexts — Biomolecules & Membranes](https://bio.libretexts.org/Bookshelves/Biochemistry)
- [Chemistry LibreTexts — Bioenergetics & Thermodynamics](https://chem.libretexts.org/Bookshelves/Biological_Chemistry)
- [NCBI Bookshelf — The Cell: A Molecular Approach](https://www.ncbi.nlm.nih.gov/books/NBK9841/)
