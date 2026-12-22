# Operations Research (`NMA 210`)

> **Course Metadata**
> - **Program:** BBA — Bachelor of Business Administration (`BBA`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `NMA-210` — Operations Research
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Linear programming (simplex), transportation, assignment, queueing models, and game theory
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Operations Research (OR) applies mathematical modeling to allocate scarce resources—capital, trucks, staff, machines, or time—optimally under real constraints. Every OR formulation contains three building blocks: **decision variables** (what managers control), an **objective function** (what to maximize or minimize), and **constraints** (limits plus non-negativity rules).

Five core model families anchor BBA exams. **Linear Programming Problems (LPP)** optimize a linear objective over linear inequalities; the graphical method solves two variables, while the **Simplex algorithm** marches along adjacent corner points (basic feasible solutions) in higher dimensions until no entering variable improves the objective. **Transportation models** minimize shipping cost from $m$ origins to $n$ destinations (initialized via North-West Corner, Least-Cost, or Vogel's Approximation Method [VAM], then optimized with MODI/$u$–$v$ method). **Assignment models** match $n$ workers to $n$ tasks one-to-one using the **Hungarian algorithm**. **Queueing theory** quantifies waiting lines (e.g., $M/M/1$ single-server queues) so managers trade staffing cost against customer wait time. **Game theory** models strategic rivalry where one player's payoff depends on the rival's move, solved via saddle points (pure strategies) or mixed-strategy probabilities.

```mermaid
flowchart TD
    A["Decision Problem"] --> B{"Deterministic or Stochastic?"}
    B -->|"Deterministic"| C["LPP: Graphical / Simplex"]
    B -->|"Deterministic"| D["Transportation: VAM + MODI"]
    B -->|"Deterministic"| E["Assignment: Hungarian Method"]
    B -->|"Stochastic Arrivals"| F["Queueing: M/M/1 Formulas"]
    B -->|"Strategic Rival"| G["Game Theory: Maximin / Minimax / Mixed"]
```

| OR Model | Structure | Starting / Solution Method | Optimality Test |
| :--- | :--- | :--- | :--- |
| LPP (Simplex) | Linear objective & constraints | Slack/surplus variables, tableau | $C_j - Z_j \le 0$ (maximization) |
| Transportation | Supply $\sum s_i$ = Demand $\sum d_j$ | VAM (best initial), MODI ($u_i+v_j$) | $\Delta_{ij} = c_{ij} - (u_i+v_j) \ge 0$ |
| Assignment | Balanced $n\times n$ cost matrix | Row/column reduction (Hungarian) | Min lines covering zeros $= n$ |
| Queueing ($M/M/1$) | Poisson arrival $\lambda$, Exp. service $\mu$ | Steady-state analytical equations | Stability requires $\rho = \lambda/\mu < 1$ |
| 2-Person Zero-Sum | Payoff matrix (Row gains, Col loses) | Maximin vs. Minimax check | Pure equilibrium if Maximin = Minimax |

---

## 2. Core Equations, Formulas & Frameworks

- **Standard LPP Form (Maximization):**
  $$\max Z = c^T x \quad \text{s.t.} \quad Ax + s = b, \quad x, s \ge 0$$
  where $s$ holds slack variables converting $\le$ inequalities into equalities.
- **$M/M/1$ Queueing Steady-State Metrics ($\rho = \lambda/\mu < 1$):**
  $$L_s = \frac{\lambda}{\mu - \lambda}, \qquad L_q = \frac{\lambda^2}{\mu(\mu - \lambda)}, \qquad W_s = \frac{1}{\mu - \lambda}, \qquad W_q = \frac{\lambda}{\mu(\mu - \lambda)}$$
  Notice **Little's Law** links counts and times: $L = \lambda W$ and $L_q = \lambda W_q$.
- **2×2 Mixed Strategy Game** (payoff matrix $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ without saddle point):
  $$p_1 = \frac{d - c}{(a+d)-(b+c)}, \qquad q_1 = \frac{d - b}{(a+d)-(b+c)}, \qquad V = \frac{ad - bc}{(a+d)-(b+c)}$$
- **Transportation Non-Degeneracy Rule:** Occupied basic cells must equal $m + n - 1$; otherwise add an infinitesimal $\varepsilon$ to maintain connectivity in MODI.

---

## 3. Worked Examples & Practice Questions

### Worked Example 1 — $M/M/1$ Bank Teller Queue
Customers arrive at a single cash counter at $\lambda = 12$ per hour (Poisson), and the teller serves $\mu = 16$ per hour (exponential). Compute $\rho$, $L_q$, and $W_q$.

1. Utilization: $\rho = 12/16 = 0.75$ (busy 75% of the time; idle probability $P_0 = 1 - \rho = 0.25$).
2. Average customers waiting in queue: $L_q = \dfrac{12^2}{16(16-12)} = \dfrac{144}{64} = 2.25$ customers.
3. Average wait in queue: $W_q = \dfrac{L_q}{\lambda} = \dfrac{2.25}{12} = 0.1875$ hours $= 11.25$ minutes.

### Worked Example 2 — Game Theory Saddle Point Check
Consider a 2×2 payoff matrix for Firm A: Row 1 = $[4, 2]$, Row 2 = $[1, 5]$.

1. Row minima (Firm A worst-case): $\min(4,2) = 2$; $\min(1,5) = 1$. So **Maximin** $= 2$.
2. Column maxima (Firm B worst-case loss): $\max(4,1) = 4$; $\max(2,5) = 5$. So **Minimax** $= 4$.
3. Because $2 \ne 4$, **no saddle point** exists; apply mixed strategies:
   $p_1 = (5-1)/[(4+5)-(2+1)] = 4/6 = 2/3$, $p_2 = 1/3$, and value of game $V = (20-2)/6 = 3$.

### Practice Questions
1. Why must a **dummy origin or dummy destination** (cost 0) be added before solving an unbalanced transportation problem?
2. State the Simplex rule for recognizing (a) an **unbounded solution**, (b) **multiple optimal solutions**, and (c) **infeasibility**.
3. Apply the Hungarian method steps verbally to convert a **profit-maximization** assignment table into a cost-minimization table.
4. For an $M/M/1$ helpdesk where $\lambda$ increases from 14 to 15 with $\mu = 16$, compare $W_q$ before and after to illustrate nonlinear congestion.

---

## 4. Quick Revision Summary

- **Pitfall:** Checking $M/M/1$ formulas when $\lambda \ge \mu$—queues grow to infinity; steady-state formulas are invalid unless $\rho < 1$.
- **Pitfall:** Forgetting to **balance** transportation ($\sum S = \sum D$) or assignment matrices (square $n \times n$) with zero-cost dummy rows/columns.
- In Simplex, pick the **most positive** $C_j - Z_j$ entering column (maximization) and the **smallest non-negative** ratio $b_i / a_{ik}$ leaving row; never divide by zero or negative pivots.
- VAM (penalty method) almost always produces an initial transportation solution far closer to optimal than North-West Corner.
- Always double-check **dominance** in game theory first—eliminating dominated rows/columns collapses large matrices down to 2×2.

---

## 5. References & Further Reading

- MIT OpenCourseWare, *15.053 Optimization Methods in Business Analytics*: https://ocw.mit.edu/courses/15-053-optimization-methods-in-business-analytics-spring-2013/
- NPTEL, *Operations Research*: https://nptel.ac.in/
- SWAYAM, *Introduction to Operations Research*: https://swayam.gov.in/
- National Digital Library of India (NDLI): https://ndl.iitkgp.ac.in/
