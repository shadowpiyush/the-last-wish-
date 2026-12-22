# BS-MS `MDS` Electives, Ethics & BS/MS Research Dissertation Guide

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 5, Semester 10
> - **Subject:** `NMA-524` — Programme Elective-VIII (Advanced Deep Learning & RL / Financial Mathematics / Quantum Information Science)
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Electives, Ethics (`NMA-513`) & BS/MS Research Dissertation Guide (`NMA-429..522`, `OEC-301..502`)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Conceptual Map

The senior years of the BS-MS `MDS` program unite rigorous theory, responsible data governance (`NMA-513`), cross-disciplinary open electives (`OEC-301..502`), and independent thesis research (`NMA-429` BS Project; `NMA-521/522` MS Dissertation I & II). Strong dissertations combine mathematically stated theorems or well-posed empirical benchmarks with reproducible code, uncertainty quantification, and transparent fairness/privacy audits.

```mermaid
flowchart TD
    A["BS-MS MDS Years 4-5"] --> B["Electives: NMA-422/424 & OEC-301..502"]
    A --> C["Data Ethics & Governance (NMA-513)"]
    B --> D["Problem Formulation: Proof-Based vs Empirical Track"]
    C --> E["Fairness, Privacy & Reproducibility Audit"]
    D --> F["BS Project (NMA-429) & MS Dissertation (NMA-521/522)"]
    E --> F
    F --> G["LaTeX Thesis, Open Repository & Viva Defense"]
```

| Curriculum Block | Course Codes | Core Assessment & Output |
|---|---|---|
| **Ethics & Policy** | `NMA-513` | Algorithmic fairness metrics, differential privacy, consent & attribution |
| **Electives & OEC** | `NMA-422/424`, `OEC-301..502` | Specializations (deep learning, stochastic calc, cryptography, bio-stats) |
| **BS Research Project** | `NMA-429` | Literature gap analysis, baseline proof/code replication, mid-term seminar |
| **MS Dissertation I–II** | `NMA-521`, `NMA-522` | Novel theorem/algorithm/empirical study, ablation table, final viva |

## 2. Key Theorems, Governing Equations & Reference Tables

### Quantitative Algorithmic Fairness Criteria (Sensitive Group $A \in \{0,1\}$, Prediction $\hat{Y}$, True Label $Y$)

| Criterion | Mathematical Definition | Tension / Limitation |
|---|---|---|
| **Demographic Parity** | $P(\hat{Y}=1 \mid A=0) = P(\hat{Y}=1 \mid A=1)$ | Ignores base-rate differences between groups |
| **Equal Opportunity** | $P(\hat{Y}=1 \mid Y=1, A=0) = P(\hat{Y}=1 \mid Y=1, A=1)$ | Matches TPR, may mismatch FPR |
| **Predictive Parity** | $P(Y=1 \mid \hat{Y}=1, A=0) = P(Y=1 \mid \hat{Y}=1, A=1)$ | Incompatible with equalized odds if base rates differ |

### $(\varepsilon, \delta)$-Differential Privacy (DP)
A randomized query mechanism $\mathcal{M}$ satisfies $(\varepsilon,\delta)$-DP if for all neighboring datasets $D, D'$ differing in one individual and every measurable outcome set $S$:

$$P[\mathcal{M}(D) \in S] \le e^{\varepsilon} P[\mathcal{M}(D') \in S] + \delta$$

For a deterministic query $f$ with $\ell_1$-sensitivity $\Delta_1 f = \max_{D\sim D'} \|f(D)-f(D')\|_1$, the **Laplace mechanism** $\mathcal{M}(D) = f(D) + \operatorname{Lap}(\Delta_1 f / \varepsilon)$ achieves pure $\varepsilon$-DP ($\delta = 0$).

### Reproducible Thesis Artifacts Checklist
- Fixed random seeds, pinned environment (`requirements.txt` / `renv.lock`), and deterministic train/val/test split hashes.
- Ablation table isolating each modeling change + **mean ± SD across ≥5 seeds** (never a single lucky run).
- Clear LaTeX citation hygiene (no plagiarized prose; verified theorem hypotheses).

## 3. Original Worked Examples

### Example 1: Designing a Laplace Differential-Privacy Mechanism
**Problem:** A hospital publishes the count of patients in a cohort with a rare condition ($f(D) = \text{count}$). Design a pure $\varepsilon = 0.5$-DP release mechanism and compute the standard deviation of the added noise.

**Solution:**
1. Adding or removing one patient changes the count by at most `1`, so $\Delta_1 f = 1$.
2. Scale parameter for Laplace noise:
   $$b = \frac{\Delta_1 f}{\varepsilon} = \frac{1}{0.5} = 2.0$$
3. Release $\tilde{c} = f(D) + \operatorname{Lap}(0, 2)$. The standard deviation of $\operatorname{Lap}(0, b)$ is $\sqrt{2}\,b = 2\sqrt{2} \approx 2.83$ patients. Lowering $\varepsilon$ strengthens privacy but increases variance as $1/\varepsilon^2$.

### Example 2: Checking Statistical Impossibility Between Fairness Metrics
**Problem:** A binary classifier yields $\text{TPR}_0 = 0.80, \text{FPR}_0 = 0.10$ on group $A=0$ (base rate $p_0 = 0.50$), and $\text{TPR}_1 = 0.80, \text{FPR}_1 = 0.10$ on group $A=1$ (base rate $p_1 = 0.20$). Compute PPV (precision) for both groups.

**Solution:**
1. By Bayes' rule, $\text{PPV}_a = \frac{p_a \cdot \text{TPR}_a}{p_a \cdot \text{TPR}_a + (1-p_a)\cdot \text{FPR}_a}$.
2. Group $0$: $\text{PPV}_0 = \frac{0.50(0.80)}{0.40 + 0.05} = \frac{0.40}{0.45} \approx 88.9\%$.
3. Group $1$: $\text{PPV}_1 = \frac{0.20(0.80)}{0.16 + 0.08} = \frac{0.16}{0.24} \approx 66.7\%$.
   Even though **equalized odds** holds perfectly, **predictive parity fails** because base rates differ ($p_0 \neq p_1$)—the core intuition behind the Chouldechova / Kleinberg impossibility theorem.

## 4. Quick Revision Summary & Practice Questions

1. Explain why removing sensitive attributes (e.g., ZIP code or gender — "fairness through unawareness") rarely removes demographic bias in machine-learning models.
2. Prove that for a single scalar query with $\ell_1$-sensitivity $\Delta_1 f$, adding $\operatorname{Lap}(\Delta_1 f/\varepsilon)$ satisfies $\varepsilon$-differential privacy using the reverse triangle inequality.
3. Structure a 16-week `NMA-521/522` dissertation roadmap comparing a theoretical theorem-proving project vs an empirical ML benchmarking project.
4. Explain the **p-hacking / multiple-testing problem** and demonstrate how the Bonferroni correction or Benjamini–Hochberg FDR procedure adjusts significance thresholds when running $m=20$ experiments.

## 5. References & Further Reading — Common Pitfalls & Open References

- **Cherry-picking test metrics:** Selecting hyperparameters on the final test set invalidates generalization claims; lock the test split untouched until final reporting.
- **Unverified baselines:** Comparing a tuned proposed model against a poorly tuned default baseline draws immediate examiner criticism during viva defense.
- **Confusing anonymization with privacy:** Stripping names fails against linkage attacks (re-identifying records via age + ZIP + date); formal guarantees require DP or strict access controls.
- **Missing proof edge cases:** In pure-math dissertations, verify zero-measure exceptions, boundary conditions, and compactness assumptions explicitly before invoking standard theorems.

**Open References:**
- [arXiv — Statistics, Machine Learning & Computers and Society](https://arxiv.org/list/cs.LG/recent)
- [MIT OpenCourseWare — Ethics of Computing & Data Science](https://ocw.mit.edu/courses/res-2-001-ethics-of-computing-january-iap-2023/)
- [NPTEL — Research Methodology & Data Science Electives](https://nptel.ac.in/)
