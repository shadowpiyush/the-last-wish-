# BS-MS `CHY` Electives, Labs & BS/MS Research Dissertation Guide

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Chemistry (`CHY`)
> - **Year / Semester:** Year 4, Semester 7
> - **Subject:** `OEC-401` — Open Elective-II (Soft Computing / Artificial Intelligence / 3-D Printing)
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Electives, Advanced Characterization Labs & BS/MS Research Dissertation Guide
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Conceptual Map

Years 4–5 of the BS-MS Chemistry (`CHY`) track transition from foundational coursework to independent research (`NCY-429`, `NCY-521`, `NCY-522`), specialized departmental electives (`NCY-422`, `NCY-424`), and open interdisciplinary electives (`OEC-301..502`). Success requires integrating synthetic or computational execution with rigorous analytical characterization, statistical error reporting, laboratory safety, and reproducible thesis writing.

```mermaid
flowchart TD
    A["BS-MS Years 4-5 Transition"] --> B["Electives: NCY-422/424 & OEC-301..502"]
    A --> C["Advanced Labs: Spectroscopy, XRD & Electroanalysis"]
    B --> D["Literature Survey & Hypothesis Formulation"]
    C --> E["Reproducible Experiments & Error Propagation"]
    D --> F["BS Project (NCY-429) & MS Dissertation (NCY-521/522)"]
    E --> F
    F --> G["Thesis Structure, Viva Defense & Publication"]
```

| Track Element | Code Family | Key Deliverable & Grading Focus |
|---|---|---|
| **Departmental Electives** | `NCY-422`, `NCY-424` | Special topics (polymer, medicinal, computational, analytical); seminar + problem sets |
| **Open Electives** | `OEC-301`–`502` | Cross-department fluency (data science, materials physics, sustainability) |
| **BS Research Project** | `NCY-429` | Scoping, baseline replication, literature matrix, preliminary data report |
| **MS Dissertation I & II** | `NCY-521`, `NCY-522` | Original hypothesis testing, complete characterization suite, written thesis + viva |

## 2. Key Theorems, Governing Equations & Reference Tables

### Uncertainty Propagation & Calibration Statistics
For a calculated quantity $y = f(x_1, x_2, \dots)$ with independent random uncertainties $\sigma_i$:

$$\sigma_y = \sqrt{\sum_i \left(\frac{\partial f}{\partial x_i}\right)^2 \sigma_i^2}$$

In analytical calibration ($y = mx + b$), limit of detection (LOD) and limit of quantification (LOQ) use the standard deviation of the blank ($\sigma_{\text{blank}}$):

$$\text{LOD} = \frac{3\sigma_{\text{blank}}}{m}, \qquad \text{LOQ} = \frac{10\sigma_{\text{blank}}}{m}$$

### Mandatory Characterization Checklist (Synthesis Papers & Theses)

| Compound Class | Minimum Evidence Package | Common Viva Question |
|---|---|---|
| **Small Organic Molecule** | $^1\text{H}$ / $^{13}\text{C}$ NMR, HRMS, IR, melting point / optical rotation | Why confirm purity with HRMS *and* NMR? |
| **Transition-Metal Complex** | Elemental analysis (CHN), FTIR, UV–Vis, magnetic susceptibility, SC-XRD/ESI-MS | Does solution state match solid-state XRD? |
| **Nanomaterial / Solid** | PXRD, SEM/TEM (+ size histogram), BET, XPS/TGA | How do you separate crystallite vs particle size? |
| **Catalyst / Sensor** | TON, TOF, selectivity, recyclability (3–5 cycles), leaching/hot-filtration test | Is catalysis homogeneous or heterogeneous? |

## 3. Original Worked Examples

### Example 1: Error Propagation in Beer–Lambert Concentration Assay
**Problem:** A dye concentration is computed from $c = A/(\varepsilon l)$. Measured values are $A = 0.620 \pm 0.008$, $l = 1.000 \pm 0.002\;\text{cm}$, and $\varepsilon = 1.24\times 10^4 \pm 1.5\times 10^2\;\text{M}^{-1}\text{cm}^{-1}$. Compute $c$ and its uncertainty $\sigma_c$.

**Solution:**
1. Nominal concentration:
   $$c = \frac{0.620}{(1.24\times 10^4)(1.000)} = 5.00 \times 10^{-5}\;\text{M} = 50.0\;\mu\text{M}$$
2. Multiplicative/quotient relative variance:
   $$\left(\frac{\sigma_c}{c}\right)^2 = \left(\frac{0.008}{0.620}\right)^2 + \left(\frac{150}{12400}\right)^2 + \left(\frac{0.002}{1.000}\right)^2$$
   $$= (0.01290)^2 + (0.01210)^2 + (0.00200)^2 = 3.168\times 10^{-4}$$
3. Relative uncertainty: $\sigma_c/c = 0.0178$, so $\sigma_c = 0.89\;\mu\text{M}$. Report as **$50.0 \pm 0.9\;\mu\text{M}$**.

### Example 2: Computing TON and TOF for a Cross-Coupling Catalyst
**Problem:** Using `0.5 mol%` Pd catalyst (`5.0 μmol`) on `1.0 mmol` substrate yields `0.86 mmol` product in `4.0 h` (no side reaction). Find TON and average TOF.

**Solution:**
1. Turnover Number (moles product per mole catalyst):
   $$\text{TON} = \frac{n_{\text{product}}}{n_{\text{catalyst}}} = \frac{0.86\;\text{mmol}}{0.005\;\text{mmol}} = 172$$
2. Average Turnover Frequency:
   $$\text{TOF} = \frac{\text{TON}}{t} = \frac{172}{4.0\;\text{h}} = 43.0\;\text{h}^{-1}$$
   Note: true intrinsic TOF should be measured at low conversion (`< 20%`) before substrate depletion skews the rate.

## 4. Quick Revision Summary & Practice Questions

1. Design a 12-week experimental timeline for `NCY-429` investigating solvent effects on a visible-light photoredox reaction, specifying control experiments (no light, no catalyst, radical trap).
2. Given blank absorbance readings with $\sigma_{\text{blank}} = 0.004$ and slope $m = 2.0\times 10^4\;\text{M}^{-1}$, compute LOD and LOQ. Why does reporting concentrations below LOQ weaken quantitative claims?
3. Outline the five standard sections of an MS Chemistry dissertation (`NCY-521/522`) and explain what belongs in the Supporting Information rather than the main body.
4. Contrast a hot-filtration test with a mercury-poisoning test when distinguishing homogeneous molecular catalysts from leached metal nanoparticles.

## 5. References & Further Reading — Common Pitfalls & Open References

- **Reporting meaningless significant figures:** Never quote concentration or binding constant to 5 digits when absorbance or balance error limits precision to 2–3 digits.
- **Missing control runs:** Dissertation reviewers immediately flag catalytic or photophysical claims lacking blank, dark, and authentic-product controls.
- **Poor raw-data hygiene:** Store raw FIDs (NMR), `.xy` (PXRD), and `.csv` spectra with immutable sample IDs, date, solvent, and temperature—never only screenshots.
- **Ignoring green & safety planning:** Check SDS sheets, pyrophoric handling (`n-BuLi`, `LiAlH4`), quench protocols, and waste streams *before* scaling reactions.

**Open References:**
- [Chemistry LibreTexts — Analytical Chemistry](https://chem.libretexts.org/Bookshelves/Analytical_Chemistry)
- [MIT OpenCourseWare — Principles of Chemical Science & Lab Guides](https://ocw.mit.edu/courses/5-310-laboratory-chemistry-fall-2019/)
- [arXiv — Chemical Physics & Materials Preprints](https://arxiv.org/list/physics.chem-ph/recent)
