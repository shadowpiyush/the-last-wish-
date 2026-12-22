# Cell Biology and Genetics

> **Course Metadata**
> - **Program:** B.Tech — Biotechnology (`BT`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `BT-201` — Cell Biology & Genetics
> - **Unit:** Unit 1 — Core Primer Cell Biology and Genetics
> - **Topic:** Cell cycle, mitosis/meiosis, Mendelian & non-Mendelian ratios, linkage, chromosomal aberrations
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Eukaryotic proliferation runs through an ordered **cell cycle** regulated by cyclin–CDK complexes and three core checkpoints (G1/S restriction, G2/M DNA-damage, and spindle assembly checkpoint at metaphase). Interphase (G1, S DNA synthesis, G2) prepares the cell for division; **mitosis** yields two genetically identical diploid cells, whereas **meiosis** halves ploidy to generate four genetically diverse haploid gametes via crossing over (prophase I pachytene) and independent assortment (metaphase I).

```mermaid
flowchart LR
    G1["G1 (Growth)"] -->|"Cyclin E-CDK2 (G1/S Check)"| S["S (DNA Replication)"]
    S --> G2["G2 (Prep)"]
    G2 -->|"Cyclin B-CDK1 (G2/M Check)"| M["M (Mitosis / Meiosis)"]
    M --> G1
```

| Inheritance Pattern | Classic F2 Phenotypic Ratio | Mechanism |
| :--- | :--- | :--- |
| Monohybrid complete dominance | $3:1$ | Single locus, complete masking |
| Incomplete / co-dominance | $1:2:1$ | Blended or jointly expressed heterozygote |
| Dihybrid independent assortment | $9:3:3:1$ | Two unlinked loci |
| Complementary gene action | $9:7$ | Both dominant alleles required |
| Recessive epistasis | $9:3:4$ | `aa` masks expression at locus `B` |
| Dominant epistasis | $12:3:1$ | `A` masks locus `B` regardless of `B/b` |

Genes residing close together on the same chromosome violate independent assortment and display **linkage**. Recombination occurs through chiasmata formation during meiosis I. Structural **chromosomal aberrations** include deletions, duplications, inversions (paracentric/pericentric), and translocations; numerical aberrations include **aneuploidy** ($2n \pm 1$, e.g., trisomy 21 Down syndrome) from nondisjunction and **polyploidy** ($3n, 4n$).

## 2. Standard Formulas, Pathways & Relations

- **Recombination frequency (RF) & genetic map distance:**
  $$\text{RF} = \frac{\text{Number of recombinant progeny}}{\text{Total progeny}} \times 100\% \quad (1\%\text{ RF} = 1\text{ cM})$$
- **Maximum detectable RF between two linked loci:** $50\%$ (assorts like unlinked genes)
- **Coefficient of coincidence (CoC) & interference ($I$):**
  $$\text{CoC} = \frac{\text{Observed double crossovers}}{\text{Expected double crossovers}}, \qquad I = 1 - \text{CoC}$$
- **Number of unique gamete genotypes** for $n$ heterozygous unlinked loci: $2^n$
- **Chi-square goodness-of-fit test:** $\chi^2 = \sum \frac{(O - E)^2}{E}$ with $\text{df} = k - 1$

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Recessive Epistasis Progeny Counts
In a dihybrid cross showing recessive epistasis ($9:3:4$, e.g., black : brown : yellow coat), 320 F2 offspring are counted. Determine expected counts for each phenotype.

**Solution:**
Total ratio parts $= 9 + 3 + 4 = 16$.
- Black ($A\_B\_$): $\frac{9}{16} \times 320 = 180$
- Brown ($A\_bb$): $\frac{3}{16} \times 320 = 60$
- Yellow ($aaB\_$ or $aabb$): $\frac{4}{16} \times 320 = 80$

### Worked Example 2 — Two-Point Testcross Linkage Mapping
A testcross $AaBb \times aabb$ yields 1000 offspring: 410 $AB$, 390 $ab$, 95 $Ab$, and 105 $aB$. Determine linkage phase and map distance.

**Solution:**
Parental classes dominate ($AB$ and $ab$, total 800), confirming *cis* (coupling) phase. Recombinant classes are $Ab$ and $aB$:
$$\text{RF} = \frac{95 + 105}{1000} \times 100\% = 20.0\% \implies \text{Distance} = 20.0\text{ cM}$$

### Practice Questions
1. Compare chromosome behavior and ploidy changes during anaphase of mitosis, anaphase I, and anaphase II.
2. Explain why the p53 tumor suppressor acts as a "guardian" at the G1/S checkpoint.
3. A three-point cross shows 12 expected double crossovers but only 3 observed. Compute CoC and interference $I$.
4. Distinguish between monosomy, trisomy, autopolyploidy, and allopolyploidy with one clinical or crop example each.

## 4. Quick Revision Summary

- Crossing over occurs between **non-sister chromatids** of homologous chromosomes in pachytene of prophase I.
- Nondisjunction in meiosis I leaves all 4 gametes abnormal; in meiosis II it leaves 2 normal and 2 abnormal gametes.
- **Exam Pitfall:** Treating $cM$ as strictly additive over large distances (>15–20 cM) ignores hidden double crossovers that underestimate true physical separation.
- **Exam Pitfall:** Applying $\text{df} = k$ instead of $k - 1$ in $\chi^2$ genetic ratio tests.

## 5. References & Further Reading

- [OpenStax Biology 2e — Cell Reproduction & Genetics](https://openstax.org/books/biology-2e/pages/10-introduction)
- [Biology LibreTexts — Genetics & Cell Division](https://bio.libretexts.org/Bookshelves/Genetics)
- [MIT OpenCourseWare — 7.03 Genetics](https://ocw.mit.edu/)
- [NCBI Bookshelf — An Introduction to Genetic Analysis](https://www.ncbi.nlm.nih.gov/books/NBK21766/)
