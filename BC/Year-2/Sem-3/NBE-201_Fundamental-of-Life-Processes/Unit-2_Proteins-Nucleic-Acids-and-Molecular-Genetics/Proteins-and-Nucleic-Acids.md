# Proteins, Nucleic Acids and Molecular Genetics

> **Course Metadata**
> - **Program:** B.Tech — Biochemical Engineering (`BC`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NBE-201` — Fundamental of Life Processes
> - **Unit:** Unit 2 — Proteins Nucleic Acids and Molecular Genetics
> - **Topic:** Amino acids, 1°–4° protein structure, DNA/RNA architecture, replication, transcription, translation
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Proteins execute nearly all cellular catalysis, signaling, and structural work, while nucleic acids archive and decode heritable sequence information. Twenty standard $\alpha$-amino acids polymerize via planar, resonance-stabilized *trans* peptide bonds. Side-chain polarity, charge, and bulk dictate folding across four hierarchical levels.

| Level | Primary Stabilizing Forces | Representative Motif / Example |
| :--- | :--- | :--- |
| Primary (1°) | Covalent peptide bonds (plus disulfide bridges) | Linear N-to-C amino acid sequence |
| Secondary (2°) | Backbone $\text{C=O}\cdots\text{H-N}$ H-bonds | $\alpha$-helix (3.6 res/turn), $\beta$-pleated sheet |
| Tertiary (3°) | Hydrophobic core, salt bridges, H-bonds, S–S | Myoglobin single-chain fold |
| Quaternary (4°) | Non-covalent subunit interfaces (+ occasional S–S) | Hemoglobin ($\alpha_2\beta_2$ heterotetramer) |

Nucleic acids are antiparallel polynucleotide strands linked by $3'\to 5'$ phosphodiester bonds. DNA utilizes 2'-deoxyribose and thymine (double-stranded B-form helix, 10.5 bp/turn, 0.34 nm/bp); RNA utilizes ribose and uracil, folding into diverse single-stranded structures (mRNA, tRNA, rRNA).

```mermaid
flowchart LR
    D["dsDNA (Storage)"] -->|"DNA Pol III (5' to 3')"| D
    D -->|"RNA Polymerase"| R["mRNA Transcript"]
    R -->|"Ribosome + tRNA"| P["Polypeptide Chain"]
```

Information flows via three conserved machines:
- **Replication** is semiconservative and bidirectional from origins. The leading strand grows continuously; the lagging strand forms Okazaki fragments joined by DNA ligase after primer removal.
- **Transcription** initiates at promoters ($\text{-10/-35}$ boxes in bacteria; TATA box in eukaryotes) without a primer. Eukaryotes add a $5'$-cap, poly-A tail, and splice out introns.
- **Translation** decodes triplet codons (64 total: 61 sense, 3 stop: UAA, UAG, UGA) starting at AUG (Met/fMet). Wobble pairing at the 3rd codon position enables fewer than 61 tRNAs to read the full genetic code.

## 2. Standard Formulas, Pathways & Relations

- **Isoelectric point ($\text{pI}$):**
  - Neutral amino acid: $\text{pI} = \frac{\text{p}K_{a1} + \text{p}K_{a2}}{2}$
  - Acidic side chain (Asp, Glu): $\text{pI} = \frac{\text{p}K_{a1} + \text{p}K_{aR}}{2}$
  - Basic side chain (Lys, Arg, His): $\text{pI} = \frac{\text{p}K_{aR} + \text{p}K_{a2}}{2}$
- **Henderson–Hasselbalch relation:** $\text{pH} = \text{p}K_a + \log\frac{[\text{A}^-]}{[\text{HA}]}$
- **Chargaff's rules (dsDNA):** $[\text{A}] = [\text{T}], \quad [\text{G}] = [\text{C}], \quad [\text{A}]+[\text{G}] = [\text{T}]+[\text{C}] = 50\%$
- **B-DNA helix geometry:** $L = 0.34 \times N_{\text{bp}}\text{ nm}, \quad \text{Turns} = \frac{N_{\text{bp}}}{10.5}$
- **Total hydrogen bonds:** $H = 2(\text{A–T pairs}) + 3(\text{G–C pairs})$

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Isoelectric Point of Glutamic Acid
Glutamic acid has $\text{p}K_{a1} = 2.19$ ($\alpha$-COOH), $\text{p}K_{aR} = 4.25$ ($\gamma$-COOH), and $\text{p}K_{a2} = 9.67$ ($\alpha$-$\text{NH}_3^+$). Calculate its $\text{pI}$ and net charge at pH 7.0.

**Solution:**
As pH rises, the net charge shifts $+1 \to 0 \to -1 \to -2$. The neutral zwitterion sits between $\text{p}K_{a1}$ and $\text{p}K_{aR}$:
$$\text{pI} = \frac{2.19 + 4.25}{2} = 3.22$$
At pH 7.0 ($\text{pH} > \text{p}K_{aR}$ and $< \text{p}K_{a2}$), both carboxyl groups are deprotonated and the amino group is protonated, giving net charge **$-1$**.

### Worked Example 2 — dsDNA Composition, Length & H-Bonds
A 2400 bp B-DNA segment contains 28% cytosine. Compute its base percentages, contour length, helical turns, and total inter-strand hydrogen bonds.

**Solution:**
By Chargaff's rules: $\text{C} = \text{G} = 28\%$, leaving $44\%$ split equally: $\text{A} = \text{T} = 22\%$.
- Contour length: $L = 2400 \times 0.34 = 816\text{ nm}$.
- Helical turns: $2400 / 10.5 \approx 228.6\text{ turns}$.
- Pairs: $672\text{ G–C}$ and $528\text{ A–T}$. Total H-bonds $= 3(672) + 2(528) = 2016 + 1056 = 3072$.

### Practice Questions
1. Why do proline and glycine act as $\alpha$-helix breakers in globular proteins?
2. Given $\text{p}K_a$ values for lysine ($2.18, 8.95, 10.53$), determine its $\text{pI}$ and predominant charge at physiological pH 7.4.
3. Explain why DNA polymerase requires both a template and a free $3'$-OH primer, whereas RNA polymerase initiates de novo.
4. Distinguish between missense, nonsense, frameshift, and silent point mutations in terms of protein outcome.

## 4. Quick Revision Summary

- Peptide bonds have ~40% double-bond character, restricting rotation ($\omega = 180^\circ$ *trans*).
- UV absorbance at 260 nm detects nucleic acids (hyperchromic shift upon melting); 280 nm detects Trp/Tyr in proteins.
- **Exam Pitfall:** Averaging all three $\text{p}K_a$ values for acidic/basic amino acids is incorrect—always average only the two $\text{p}K_a$ values flanking the neutral (0) species.
- **Exam Pitfall:** Chargaff's rule applies to dsDNA, never to single-stranded DNA or RNA genomes.

## 5. References & Further Reading

- [OpenStax Biology 2e — Genes and Proteins](https://openstax.org/books/biology-2e/pages/15-introduction)
- [Biology LibreTexts — Amino Acids, Proteins & Nucleic Acids](https://bio.libretexts.org/Bookshelves/Biochemistry)
- [MIT OpenCourseWare — 7.012 Introductory Biology](https://ocw.mit.edu/courses/7-012-introduction-to-biology-fall-2004/)
- [NCBI Bookshelf — Molecular Biology of the Cell](https://www.ncbi.nlm.nih.gov/books/NBK21054/)
