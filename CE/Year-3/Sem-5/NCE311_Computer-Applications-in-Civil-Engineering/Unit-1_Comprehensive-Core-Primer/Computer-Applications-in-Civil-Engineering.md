# Estimation, Construction Mgmt & Computer Apps (`NCE306` / `NCE311`)

> **Course Metadata**
> - **Program:** B.Tech — Civil Engineering (`CE`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NCE311` — Computer Applications in Civil Engineering
> - **Unit:** Comprehensive Core Primer
> - **Topic:** BOQ, Rate Analysis, Valuation, CPM/PERT, and BIM/CAD Applications
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown — Core Concepts & Visual Overview

Project delivery converts engineering drawings into budgeted, scheduled, and digitized assets. Quantity surveying builds a Bill of Quantities (BOQ) using centerline or long-wall/short-wall methods, paired with rate analysis (materials, labor, tools, $1.5\%$ water charges, $10\%$ contractor profit). Valuation determines fair market or capitalized value using depreciation and Year's Purchase. Construction management schedules activities via deterministic CPM (cost/time crashing) and probabilistic PERT ($\beta$-distribution). Modern workflows integrate AutoCAD drafting, Revit Building Information Modeling (BIM), and Primavera/MS Project tracking.

```mermaid
flowchart LR
    A["Drawings & BIM Model (CAD / Revit)"] --> B["Quantity Take-Off & BOQ"]
    B --> C["Rate Analysis & Tender Cost"]
    C --> D["CPM / PERT Network Schedule"]
    D --> E["Resource Leveling & Crashing"]
    E --> F["Asset Valuation & Lifecycle"]
```

## 2. Key Formulas, Design Criteria & Comparison Table

Valuation, earthwork, and PERT scheduling formulas:

$$t_e = \frac{t_o + 4t_m + t_p}{6}, \qquad \sigma^2 = \left(\frac{t_p - t_o}{6}\right)^2, \qquad YP = \frac{1}{i + s}$$

$$V_{\text{prismoidal}} = \frac{d}{3}\left[(A_1 + A_n) + 4\sum A_{\text{even}} + 2\sum A_{\text{odd}}\right], \qquad \text{TF} = LS - ES = LF - EF$$

| Parameter | CPM | PERT |
|---|---|---|
| Activity Approach | Activity-oriented (deterministic) | Event-oriented (probabilistic) |
| Time Estimates | Single duration $D$ | Three estimates ($t_o, t_m, t_p$) |
| Primary Application | Repetitive construction (buildings) | R&D, first-time mega-projects |
| Optimization Focus | Time-cost trade-off (crashing) | Probability of deadline completion |

Contingencies ($3\text{–}5\%$) and work-charged establishment ($1.5\text{–}2\%$) are added on top of the BOQ estimate. Standard Indian brick size (modular): $190\times 90\times 90\text{ mm}$ ($500$ bricks/$\text{m}^3$ with mortar).

## 3. Original Worked Examples & Numericals

### Numerical 1: PERT Expected Duration & Completion Probability
**Problem:** A critical bridge-pier activity has optimistic time $t_o = 4\text{ days}$, most likely time $t_m = 7\text{ days}$, and pessimistic time $t_p = 16\text{ days}$. Find expected time $t_e$, variance $\sigma^2$, and probability of finishing within $10\text{ days}$.

**Solution:**
1. Expected duration:
   $$t_e = \frac{4 + 4(7) + 16}{6} = \frac{48}{6} = 8.0\text{ days}$$
2. Standard deviation and variance:
   $$\sigma = \frac{16 - 4}{6} = 2.0\text{ days}, \qquad \sigma^2 = 4.0\text{ days}^2$$
3. Normal deviate $z$ for $T_s = 10\text{ days}$:
   $$z = \frac{10 - 8}{2} = +1.0 \implies P(T \le 10) \approx 84.1\%$$

### Numerical 2: Capitalized Property Valuation
**Problem:** A commercial building fetches a gross annual rent of ₹2,40,000. Annual outgoings (taxes, repairs, insurance) are $20\%$ of gross rent. Estimate the capitalized value for perpetual life at $8\%$ expected annual yield.

**Solution:**
1. Net annual income:
   $$NI = 2{,}40{,}000 \times (1 - 0.20) = ₹1{,}92{,}000$$
2. Year's Purchase (perpetual life, sinking fund $s = 0$):
   $$YP = \frac{1}{i} = \frac{1}{0.08} = 12.5$$
3. Capitalized value:
   $$CV = NI \times YP = 1{,}92{,}000 \times 12.5 = ₹24{,}00{,}000 \;(₹24\text{ lakh})$$

## 4. Quick Revision Summary — Exam Pitfalls & Practice Problems

- **Dry concrete factor:** To yield $1\text{ m}^3$ of compacted wet concrete, order **$1.54\text{ m}^3$** dry ingredient volume (and $\approx 1.33\text{ m}^3$ for cement mortar).
- **Critical path variance rule:** Only sum variances ($\sigma^2$), **never** standard deviations ($\sigma$), along the critical path before taking the square root.
- **Total Float vs. Free Float:** Total Float delays only project end; Free Float delays no succeeding activity's earliest start ($FF = EF_j - ES_i - D$ or $ES_j - EF_i$).
- **BIM vs. 2D CAD:** CAD stores geometric lines only; BIM embeds parametric metadata (cost = 5D, schedule = 4D, sustainability = 6D) with automated clash detection.

**Practice Problems:**
1. Calculate cement bags required for $10\text{ m}^3$ of M20 nominal mix ($1:1.5:3$, dry factor $1.54$, $1\text{ bag} = 0.035\text{ m}^3$). *(Ans: $\approx 80$ bags)*
2. Find the straight-line annual depreciation of a concrete mixer costing ₹5,00,000 with scrap value ₹50,000 and $10$-year life. *(Ans: ₹45,000/yr)*
3. What is the cost slope for crashing an activity from $10\text{ d}$ (₹20,000) to $7\text{ d}$ (₹29,000)? *(Ans: ₹3,000/day)*
4. In a network diagram, identify the relationship between Total Float ($TF$), Free Float ($FF$), and Independent Float ($IF$). *(Ans: $IF \le FF \le TF$)*

## 5. References & Further Reading

- [NPTEL Construction Planning and Management — IIT Delhi](https://nptel.ac.in/courses/105102088)
- [MIT OpenCourseWare — Project Management](https://ocw.mit.edu/courses/1-040-project-management-spring-2009/)
- [Bureau of Indian Standards — IS 1200 Measurement Method](https://www.bis.gov.in/)
- [National Digital Library of India (NDLI)](https://ndl.iitkgp.ac.in/)
