# Project Management, Feasibility and Scheduling

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NHS-301` — Entrepreneurship Development
> - **Unit:** Unit 3 — Project Management
> - **Topic:** Project lifecycle, Feasibility study, Detailed Project Report (DPR), PERT & CPM network scheduling, crashing & slack
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A **project** is a temporary endeavor with a defined start, end, scope, and budget delivering a unique outcome (a new factory, product launch, or software rollout). Before committing funds, entrepreneurs conduct a multi-dimensional **Feasibility Study** covering Market, Technical, Financial, Organizational, and Legal/Environmental viability. Those findings are codified into a **Detailed Project Report (DPR)**—the formal investment dossier submitted to banks, SIDBI, or angel investors containing promoter profile, capacity/machinery quotes, process flow, raw-material sourcing, financial projections (3–5 years), and risk mitigation.

During execution, **network scheduling** identifies task dependencies and the **Critical Path**—the *longest* path through the network, which dictates the **minimum possible project duration**. Any delay to a critical activity delays the entire launch directly (Total Float $= 0$). **CPM (Critical Path Method)** uses single *deterministic* time estimates (suited for construction/routine setups), whereas **PERT (Program Evaluation and Review Technique)** models *uncertain* R&D/first-of-its-kind projects via three time estimates ($t_o, t_m, t_p$).

```mermaid
flowchart LR
    A["Project Idea"] --> B["Feasibility Study (Market, Tech, Financial, Legal)"]
    B --> C["Detailed Project Report (DPR)"]
    C --> D["WBS & Network (CPM / PERT)"]
    D --> E["Critical Path (Zero Float) -> Execution & Crashing"]
```

| Feature | CPM | PERT |
| :--- | :--- | :--- |
| Time Estimates | Single deterministic duration $t$ | 3 probabilistic estimates ($t_o, t_m, t_p$) |
| Focus | Time–cost trade-off (*crashing*) | Schedule uncertainty / probability of deadline |
| Typical Domain | Construction, plant installation | R&D, novel product/software launch |
| Model Type | Activity-oriented | Event-oriented (historically) |

---

## 2. Standard Formulas, Models & Code

- **PERT Expected Time, Variance & Completion Probability (Beta Distribution):**
  $$t_e = \frac{t_o + 4 t_m + t_p}{6}, \qquad \sigma^2 = \left(\frac{t_p - t_o}{6}\right)^2$$
  For the critical path, sum expected times and variances:
  $$T_e = \sum_{i \in CP} t_{e,i}, \qquad \sigma_{CP} = \sqrt{\sum_{i \in CP} \sigma_i^2}, \qquad Z = \frac{T_{\text{target}} - T_e}{\sigma_{CP}}$$
- **Forward & Backward Pass / Float (Slack) Calculations** (activity duration $d$):
  - Earliest Start / Finish: $EF = ES + d$; at merge nodes $ES = \max(EF_{\text{pred}})$.
  - Latest Finish / Start: $LS = LF - d$; at burst nodes $LF = \min(LS_{\text{succ}})$.
  - **Total Float (Slack):** $TF = LS - ES = LF - EF$.
  - **Free Float:** $FF = \min(ES_{\text{succ}}) - EF$.
  - Critical activities satisfy $TF = 0$.
- **Cost Slope (for Project Crashing):**
  $$\text{Cost Slope} = \frac{C_{\text{crash}} - C_{\text{normal}}}{t_{\text{normal}} - t_{\text{crash}}}$$
  (Always crash the **critical** activity with the **lowest cost slope** first!)

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — CPM Forward/Backward Pass & Critical Path
| Activity | Predecessor | Duration (days) |
| :--- | :--- | :--- |
| A (Specs) | — | 3 |
| B (Hardware) | A | 6 |
| C (Firmware) | A | 4 |
| D (Testing) | B, C | 5 |

1. **Forward pass:**
   - A: $ES=0, EF=3$
   - B: $ES=3, EF=9$
   - C: $ES=3, EF=7$
   - D: $ES=\max(9,7)=9, EF=14$ → **Project duration = 14 days**.
2. **Backward pass:**
   - D: $LF=14, LS=9$ ($TF=0$)
   - B: $LF=9, LS=3$ ($TF=0$)
   - C: $LF=9, LS=5$ ($TF=2$ days slack!)
   - A: $LF=\min(3,5)=3, LS=0$ ($TF=0$)
3. **Critical Path:** **A → B → D** (14 days). C can slip up to 2 days without delaying completion.

### Worked Example 2 — PERT Probability of Meeting Deadline
A critical path has 3 activities with $(t_o, t_m, t_p)$ in weeks: X $(2,4,6)$, Y $(3,5,13)$, Z $(1,2,3)$. Find $T_e$, $\sigma_{CP}$, and probability of finishing in $\le 14$ weeks.

1. $t_{e,X} = (2+16+6)/6 = 4$, $\sigma_X^2 = ((6-2)/6)^2 = 4/9$.
2. $t_{e,Y} = (3+20+13)/6 = 6$, $\sigma_Y^2 = ((13-3)/6)^2 = 25/9$.
3. $t_{e,Z} = (1+8+3)/6 = 2$, $\sigma_Z^2 = ((3-1)/6)^2 = 1/9$.
4. $T_e = 4+6+2 = 12$ weeks; $\sigma_{CP}^2 = (4+25+1)/9 = 30/9 = 3.333 \implies \sigma_{CP} = 1.826$ weeks.
5. $Z = (14 - 12)/1.826 = +1.10 \implies P(T \le 14) \approx 86.4\%$ (from standard normal table).

### Practice Questions
1. List the 8 essential sections of a bankable **Detailed Project Report (DPR)** for a small manufacturing unit.
2. Explain **Total Float** vs. **Free Float** vs. **Independent Float** and note which one directly alerts you to zero impact on successor start dates.
3. Given Activity P (normal 6 days/₹10k, crash 4 days/₹16k) and Activity Q (normal 5 days/₹8k, crash 3 days/₹12k), both critical, which should you crash first to save 1 day?
4. Sketch a **Gantt chart** for Worked Example 1 and highlight why Gantt charts alone miss dependency bottlenecks compared to CPM networks.

---

## 4. Quick Revision Summary

- The **Critical Path is the *longest* duration path**, NOT the shortest—a very common conceptual trap in MCQs!
- When adding PERT uncertainties along the critical path, **sum the variances $\sigma_i^2$, then take the square root**—never sum standard deviations $\sigma_i$ directly!
- While crashing, after shortening one critical path, **re-check ALL parallel paths** because a second path may suddenly turn critical (requiring crashing both together).
- At **merge nodes** in forward pass, take the **maximum** $EF$; at **burst nodes** in backward pass, take the **minimum** $LS$.
- A DPR must connect market demand forecasts directly to installed capacity, raw-material costs, and working capital—inconsistencies trigger immediate bank rejection.

---

## 5. References & Further Reading

- OpenStax, *Entrepreneurship (Business Plan & Operations)*: https://openstax.org/details/books/entrepreneurship
- MIT OpenCourseWare, *15.761 / 1.040 Project Management*: https://ocw.mit.edu/courses/15-761-introduction-to-operations-management-spring-2013/
- NPTEL, *Project Management for Managers*: https://nptel.ac.in/
- Ministry of MSME, *DPR & Scheme Guidelines*: https://msme.gov.in/
