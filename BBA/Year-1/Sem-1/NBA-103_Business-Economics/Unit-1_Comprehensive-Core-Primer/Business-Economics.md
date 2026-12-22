# Business Economics — Microeconomics (`NBA 103`)

> **Course Metadata**
> - **Program:** BBA — Bachelor of Business Administration (`BBA`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `NBA-103` — Business Economics
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Demand–supply equilibrium, elasticity, consumer choice, production functions, cost curves, and market structures (perfect competition, monopoly, monopolistic competition, oligopoly)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Microeconomics explains how scarce resources are priced and allocated through the interaction of utility-maximizing households and profit-maximizing firms. On the demand side, downward-sloping demand reflects diminishing marginal utility, income effects, and substitution effects. Equilibrium occurs where quantity demanded equals quantity supplied ($Q_d = Q_s$), clearing excess demand or surplus. **Elasticity** quantifies sensitivity so managers can predict whether raising prices grows or shrinks total revenue.

On the production side, the short run fixes at least one input (causing **diminishing marginal returns**), whereas the long run allows all inputs to vary (**returns to scale**). Finally, pricing power depends on market structure: price-taking firms under perfect competition earn zero long-run economic profit, whereas monopolists restrict output to equate marginal revenue with marginal cost ($MR = MC$) and charge the highest price the demand curve bears.

```mermaid
flowchart LR
    MS["Market Structure"] --> PC["Perfect Competition: Many firms, P = MC"]
    MS --> MC["Monopolistic Comp.: Differentiated, P > MC"]
    MS --> OL["Oligopoly: Few rivals, Strategic Kinked Demand"]
    MS --> MO["Monopoly: Single seller, MR = MC, High Barriers"]
```

| Market Structure | Number of Firms | Product Type | Long-Run Economic Profit | Efficiency Benchmark |
| :--- | :--- | :--- | :--- | :--- |
| Perfect Competition | Very many | Homogeneous | Zero ($P = \min ATC$) | Allocatively & productively efficient |
| Monopolistic Comp. | Many | Differentiated | Zero (excess capacity) | Brand variety offsets $P > MC$ |
| Oligopoly | Few interdependent | Homogeneous or diff. | Positive possible | Strategic rigidity / collusion risk |
| Monopoly | One | Unique, no close sub. | Positive (barriers) | Deadweight loss ($P > MC$) |

---

## 2. Standard Formulas & Economic Models

- **Price Elasticity of Demand (Midpoint / Arc):**
  $$E_d = \frac{(Q_2 - Q_1)/[(Q_1+Q_2)/2]}{(P_2 - P_1)/[(P_1+P_2)/2]} \quad (\text{Elastic if } |E_d| > 1)$$
- **Total Revenue Test:** If $|E_d| > 1$, price cut raises $TR$. If $|E_d| < 1$, price hike raises $TR$. At $|E_d| = 1$, $MR = 0$ and $TR$ is maximized.
- **Consumer Equilibrium (Cardinal / Ordinal):**
  $$\frac{MU_x}{P_x} = \frac{MU_y}{P_y} \iff MRS_{xy} = \frac{P_x}{P_y}$$
- **Short-Run Cost Identities:** $TC = TFC + TVC$, $AC = AFC + AVC$, $MC = \dfrac{\Delta TC}{\Delta Q}$. The $MC$ curve cuts both $AVC$ and $ATC$ at their minimum points.
- **Profit Maximization (All Structures):** $MR = MC$, with second-order condition that $MC$ is rising (cuts $MR$ from below). Shutdown rule (short run): produce only if $P \ge AVC_{\min}$.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Equilibrium Price and Elasticity
Given $Q_d = 120 - 4P$ and $Q_s = 20 + 6P$ (prices in ₹):

1. Set $Q_d = Q_s$: $120 - 4P = 20 + 6P \implies 10P = 100 \implies P^* = ₹10$, $Q^* = 80$ units.
2. Point elasticity of demand at equilibrium:
   $$E_d = \frac{dQ_d}{dP}\cdot\frac{P^*}{Q^*} = -4 \times \frac{10}{80} = -0.5$$
3. **Managerial Insight:** Because $|E_d| = 0.5 < 1$ (inelastic), a small price increase above ₹10 raises total revenue.

### Worked Example 2 — Monopoly Output & Profit
A regional water-filter firm faces inverse demand $P = 200 - 2Q$ and total cost $TC = 400 + 20Q + Q^2$.

1. Total revenue $TR = 200Q - 2Q^2 \implies MR = 200 - 4Q$. Marginal cost $MC = 20 + 2Q$.
2. Equate $MR = MC$: $200 - 4Q = 20 + 2Q \implies 6Q = 180 \implies Q^* = 30$.
3. Price: $P^* = 200 - 2(30) = ₹140$.
4. Profit: $\pi = TR - TC = (140 \times 30) - (400 + 600 + 900) = 4200 - 1900 = ₹2,300$.

### Practice Questions
1. Differentiate a **movement along** the demand curve from a **shift** of the demand curve using an electric-scooter example.
2. Show why a price-taker shuts down immediately if $P < AVC_{\min}$ even when $TFC > 0$.
3. Compute cross-price elasticity if coffee price rises from ₹100 to ₹120 and tea demand expands from 500 to 600 packs; classify the goods.
4. Explain Sweezy's **kinked demand curve** and why prices tend to be sticky in oligopolistic markets.

---

## 4. Quick Revision Summary

- **Change in quantity demanded** comes only from own-price changes; income, tastes, and rival prices **shift** the entire curve.
- Remember the **sunk-cost fallacy**: fixed costs cannot be recovered in the short run, so shutdown depends on comparing $P$ with $AVC$, never $ATC$.
- In a linear demand curve, the **slope is constant** while **elasticity falls** from $-\infty$ (y-intercept) to $-1$ (midpoint) to $0$ (x-intercept).
- Under monopoly, **there is no supply curve** because price depends simultaneously on both $MC$ and the elasticity/position of demand.
- **Returns to scale** (long run, all inputs scaled) differs from **diminishing returns** (short run, one variable input added to fixed capital).

---

## 5. References & Further Reading

- OpenStax, *Principles of Microeconomics 3e*: https://openstax.org/details/books/principles-microeconomics-3e
- MIT OpenCourseWare, *14.01 Principles of Microeconomics*: https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2018/
- NPTEL, *Managerial Economics*: https://nptel.ac.in/
- SWAYAM, *Microeconomics & Business Economics*: https://swayam.gov.in/
