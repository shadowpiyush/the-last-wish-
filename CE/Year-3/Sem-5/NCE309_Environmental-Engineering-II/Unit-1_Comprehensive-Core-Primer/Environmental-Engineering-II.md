# Environmental Engineering-II (`NCE309`)

> **Course Metadata**
> - **Program:** B.Tech — Civil Engineering (`CE`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NCE309` — Environmental Engineering II
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Sewerage, BOD/COD, Activated Sludge, Trickling Filter, Oxidation Pond, and Sludge Digestion
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Visual Overview

Wastewater engineering collects domestic and industrial sewage through self-cleansing sewer networks and treats it before safe discharge or reuse. Organic strength is quantified via Biochemical Oxygen Demand ($\text{BOD}$, biodegradable organics) and Chemical Oxygen Demand ($\text{COD}$, total oxidizable organics). Primary units remove settleable solids physically; secondary biological units—attached-growth trickling filters, suspended-growth activated sludge plants, and algal-bacterial oxidation ponds—oxidize dissolved organics. Stabilized sludge undergoes anaerobic digestion, converting volatile solids into methane-rich biogas.

```mermaid
flowchart LR
    A["Sewer Collection (Self-Cleansing)"] --> B["Bar Screen & Grit Chamber"]
    B --> C["Primary Sedimentation Tank"]
    C --> D["Secondary Bio-Unit (ASP / TF / Pond)"]
    D --> E["Secondary Clarifier & Effluent"]
    C --> F["Anaerobic Sludge Digester (Biogas)"]
    D --> F
```

## 2. Key Formulas, Design Criteria & Comparison Table

BOD kinetics, activated sludge, and trickling filter design equations:

$$BOD_t = L_0\left(1 - e^{-kt}\right), \qquad k_T = k_{20}\,\theta^{T-20} \;(\theta = 1.047)$$

$$\frac{F}{M} = \frac{Q \cdot S_0}{V \cdot X}, \qquad \theta_c = \frac{V \cdot X}{Q_w X_u + Q_e X_e}, \qquad \eta_{\text{NRC}} = \frac{100}{1 + 0.0044\sqrt{W/(VF)}}$$

| Biological Unit | Growth Type | Organic Loading / F:M | Typical BOD Removal | Key Operational Issue |
|---|---|---|---|---|
| Activated Sludge (ASP) | Suspended | $F/M = 0.2\text{–}0.5\text{ d}^{-1}$ | $85\text{–}95\%$ | Sludge bulking ($SVI > 150$) |
| Trickling Filter (Low) | Attached | $0.08\text{–}0.32\text{ kg/m}^3/\text{d}$ | $80\text{–}85\%$ | Fly nuisance, ponding |
| Oxidation Pond | Symbiotic | $150\text{–}300\text{ kg/ha/d}$ | $75\text{–}90\%$ | Large land requirement |
| Anaerobic Digester | Suspended | Mesophilic $35^\circ\text{C}$ | $50\text{–}60\%$ VSS | Acid-phase pH drop |

Typical domestic sewage ratio: $\text{BOD}_5/\text{COD} \approx 0.4\text{–}0.8$ (readily biodegradable). Self-cleansing velocity in sewers: $0.6\text{–}0.9\text{ m/s}$ to prevent silt deposition.

## 3. Original Worked Examples & Numericals

### Numerical 1: Ultimate BOD & Temperature Correction
**Problem:** A wastewater sample has $BOD_5$ at $20^\circ\text{C}$ equal to $210\text{ mg/L}$ with base-$e$ rate constant $k_{20} = 0.23\text{ d}^{-1}$. Find the ultimate BOD ($L_0$) and $BOD_3$ at $27^\circ\text{C}$ ($\theta = 1.047$).

**Solution:**
1. Ultimate carbonaceous BOD:
   $$L_0 = \frac{210}{1 - e^{-0.23 \times 5}} = \frac{210}{1 - 0.3166} = 307.3\text{ mg/L}$$
2. Rate constant at $27^\circ\text{C}$:
   $$k_{27} = 0.23 \times (1.047)^{27 - 20} = 0.23 \times 1.3792 = 0.3172\text{ d}^{-1}$$
3. Three-day BOD at $27^\circ\text{C}$:
   $$BOD_3(27^\circ\text{C}) = 307.3\left(1 - e^{-0.3172 \times 3}\right) = 307.3(1 - 0.3861) = 188.7\text{ mg/L}$$

### Numerical 2: Activated Sludge Aeration Tank Volume
**Problem:** An ASP treats $Q = 8\text{ MLD}$ of sewage with $BOD_5 = 250\text{ mg/L}$. If $MLSS = 2500\text{ mg/L}$ and target $F/M = 0.4\text{ d}^{-1}$, find the required aeration tank volume and hydraulic retention time ($HRT$).

**Solution:**
1. Daily BOD mass loading:
   $$F = Q \cdot S_0 = 8000\text{ m}^3/\text{d} \times 0.250\text{ kg/m}^3 = 2000\text{ kg BOD/day}$$
2. Required MLSS mass in the reactor:
   $$M = V \cdot X = \frac{2000}{0.4} = 5000\text{ kg}$$
3. Tank volume and $HRT$:
   $$V = \frac{5000}{2.5\text{ kg/m}^3} = 2000\text{ m}^3, \qquad HRT = \frac{2000}{8000} = 0.25\text{ day} = 6.0\text{ hr}$$

## 4. Quick Revision Summary — Exam Pitfalls & Practice Problems

- **Base-$e$ vs. Base-$10$ $k$:** Always check whether $k$ is given as $k_e$ or $k_{10}$ ($k_e = 2.303\,k_{10}$). A typical $k_{10} = 0.1\text{ d}^{-1}$ equals $k_e = 0.23\text{ d}^{-1}$.
- **COD vs. BOD:** $\text{COD}$ is always $\ge \text{BOD}_u$ because potassium dichromate oxidizes non-biodegradable organics as well.
- **BOD test timing:** Five days at $20^\circ\text{C}$ avoids interference from nitrification (nitrogenous BOD starts around days $7\text{–}10$).
- **Sludge Volume Index (SVI):** Good settling activated sludge has $SVI = 50\text{–}150\text{ mL/g}$; filamentous bulking occurs above $150\text{ mL/g}$.

**Practice Problems:**
1. Convert $k_{10} = 0.12\text{ d}^{-1}$ to its equivalent base-$e$ constant $k_e$. *(Ans: $0.276\text{ d}^{-1}$)*
2. Find the Sludge Volume Index if $1\text{ L}$ of mixed liquor with $MLSS = 2500\text{ mg/L}$ settles to $220\text{ mL}$ in $30\text{ min}$. *(Ans: $88\text{ mL/g}$)*
3. If domestic sewage peak discharge is $0.5\text{ m}^3/\text{s}$ and velocity is $1.0\text{ m/s}$, estimate the full-pipe circular sewer diameter. *(Ans: $0.798\text{ m}$)*
4. Compute the population equivalent of an industrial effluent discharging $480\text{ kg BOD}_5/\text{day}$ ($80\text{ g/capita/day}$). *(Ans: $6000$ persons)*

## 5. References & Further Reading

- [NPTEL Wastewater Treatment & Recycling — IIT Kharagpur](https://nptel.ac.in/courses/105105048)
- [MIT OpenCourseWare — Environmental Engineering Systems](https://ocw.mit.edu/courses/1-018j-ecology-i-the-earth-system-fall-2009/)
- [Engineering LibreTexts — Environmental Engineering](https://eng.libretexts.org/Bookshelves/Environmental_Engineering_(Sustainability_and_Conservation))
- [National Digital Library of India (NDLI)](https://ndl.iitkgp.ac.in/)
