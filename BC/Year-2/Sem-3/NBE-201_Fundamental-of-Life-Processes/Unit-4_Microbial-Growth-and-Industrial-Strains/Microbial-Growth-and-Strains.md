# Microbial Growth and Industrial Strains

> **Course Metadata**
> - **Program:** B.Tech — Biochemical Engineering (`BC`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NBE-201` — Fundamental of Life Processes
> - **Unit:** Unit 4 — Microbial Growth and Industrial Strains
> - **Topic:** Growth curve, Monod equation, doubling time, strain improvement, sterilization kinetics
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

In a closed batch vessel with finite nutrients, microbial populations advance through four classical phases: **lag** (enzyme induction and repair, $\mu \approx 0$), **exponential/log** (balanced division at constant $\mu_{\max}$), **stationary** (nutrient depletion or toxic byproduct buildup, growth = death; secondary metabolites like antibiotics peak), and **death** (first-order decline in viability).

```mermaid
flowchart LR
    L["Lag Phase (Adaptation)"] --> E["Exponential Phase (Primary Metabolites)"]
    E --> S["Stationary Phase (Secondary Metabolites)"]
    S --> D["Death Phase (Cell Lysis)"]
```

Industrial microbiology relies on high-yield, genetically stable strains isolated via **primary screening** (qualitative detection, e.g., crowded-plate agar halos for antibiotics) followed by **secondary screening** (quantitative titer, toxicity, and byproduct profiling). Productivity is then elevated through strain improvement:

| Strategy | Mechanism | Classic Industrial Example |
| :--- | :--- | :--- |
| Classical mutagenesis | UV, EMS, NTG + random screening | *Penicillium chrysogenum* titer boost (>100×) |
| Rational selection | Auxotrophs / analog-resistant mutants | Lysine overproduction in *C. glutamicum* |
| Protoplast fusion | Recombination across distant strains | Hybrid *Streptomyces* antibiotic producers |
| Recombinant DNA | Overexpression, pathway debottlenecking | Recombinant insulin in *E. coli* / yeast |

Upstream media and vessels must be sterilized before inoculation. Moist-heat sterilization (e.g., $121^\circ\text{C}$, 15 psi steam) follows first-order thermal death kinetics against heat-resistant endospores such as *Geobacillus stearothermophilus*.

## 2. Standard Formulas, Pathways & Relations

- **Exponential growth & doubling time ($t_d$):**
  $$\frac{dX}{dt} = \mu X \implies X(t) = X_0 e^{\mu t}, \qquad t_d = \frac{\ln 2}{\mu} \approx \frac{0.693}{\mu}$$
- **Number of generations ($n$):** $n = \frac{\log(X/X_0)}{\log 2}$
- **Monod substrate-limited growth model:**
  $$\mu = \mu_{\max}\frac{S}{K_s + S}$$
- **Yield coefficient:** $Y_{X/S} = \frac{\Delta X}{-\Delta S}$
- **Thermal sterilization (Del factor $\nabla$) & decimal reduction time ($D$):**
  $$\nabla = \ln\frac{N_0}{N} = kt = \int_0^t k_0 e^{-E_a/RT}\,dt, \qquad D = \frac{2.303}{k}$$

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Specific Growth Rate & Doubling Time
A bacterial culture increases from $X_0 = 0.40\text{ g/L}$ to $X = 6.40\text{ g/L}$ during 6.0 hours of exponential growth. Calculate $\mu$ and $t_d$.

**Solution:**
$$\mu = \frac{\ln(X/X_0)}{t} = \frac{\ln(6.40/0.40)}{6.0} = \frac{\ln(16)}{6.0} = \frac{2.7726}{6.0} = 0.462\text{ h}^{-1}$$
$$t_d = \frac{\ln 2}{\mu} = \frac{0.6931}{0.4621} = 1.50\text{ h}$$
Check: $6.0\text{ h} / 1.50\text{ h} = 4$ doublings; $0.40 \times 2^4 = 6.40\text{ g/L}$.

### Worked Example 2 — Batch Sterilization Holding Time
A fermenter contains $N_0 = 10^{11}$ bacterial spores with $D_{121} = 1.5\text{ min}$. Calculate the Del factor $\nabla$, death rate constant $k$, and holding time required to achieve a contamination probability of $N = 10^{-3}$ (one failed batch per 1000 runs).

**Solution:**
$$\nabla = \ln\!\left(\frac{10^{11}}{10^{-3}}\right) = \ln(10^{14}) = 14 \times 2.3026 = 32.24$$
$$k = \frac{2.3026}{D_{121}} = \frac{2.3026}{1.5} = 1.535\text{ min}^{-1}$$
$$t = \frac{\nabla}{k} = 14 \times D_{121} = 14 \times 1.5 = 21.0\text{ min}$$

### Practice Questions
1. Explain the mathematical analogy between Monod's $\mu(S)$ equation and Michaelis–Menten enzyme kinetics.
2. Why are secondary metabolites predominantly harvested in the late-exponential or stationary phase rather than early log phase?
3. Calculate the substrate concentration $S$ at which $\mu = 0.75\,\mu_{\max}$ if $K_s = 0.15\text{ g/L}$.
4. Describe why feedback-resistant analog mutants help overproduce amino acids such as L-lysine or L-threonine.

## 4. Quick Revision Summary

- $K_s$ is typically very small (mg/L range), so batch growth runs near $\mu_{\max}$ until substrate is nearly exhausted.
- Industrial master cell banks are preserved via lyophilization or $-80^\circ\text{C}$ glycerol stocks to prevent genetic drift and strain degeneration.
- **Exam Pitfall:** Confusing $\ln$ (base $e$) with $\log_{10}$ in sterilization math—$\nabla = \ln(N_0/N) = 2.303 \times \text{log reductions}$.
- **Exam Pitfall:** Forgetting that heating and cooling ramps contribute to $\nabla$; holding time alone overestimates required steam time if ramps are ignored.

## 5. References & Further Reading

- [OpenStax Microbiology — Microbial Growth](https://openstax.org/books/microbiology/pages/9-introduction)
- [Biology LibreTexts — Industrial Microbiology & Growth Kinetics](https://bio.libretexts.org/Bookshelves/Microbiology)
- [NPTEL — Industrial Biotechnology & Biochemical Engineering](https://nptel.ac.in/)
- [MIT OpenCourseWare — Biochemical Engineering](https://ocw.mit.edu/)
