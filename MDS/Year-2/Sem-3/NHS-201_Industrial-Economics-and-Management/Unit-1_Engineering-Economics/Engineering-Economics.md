# Engineering Economics

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NHS-201` — Industrial Economics & Management
> - **Unit:** Unit 1 — Engineering Economics
> - **Topic:** Scarcity, demand and supply equilibrium, price/income/cross elasticity, time value of money, NPV, IRR, payback period
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Engineering economics equips technical professionals to judge whether a design or capital project **creates net economic value** under scarce resources. At the market level, price acts as a balancing signal between **demand** (buyers' willingness to pay, downward sloping) and **supply** (producers' willingness to sell, upward sloping). A shift along a curve stems from a change in the good's own price, whereas shifts of the entire curve stem from external drivers such as income, tastes, input costs, or technology.

**Elasticity** quantifies sensitivity as a unitless ratio of percentage changes. Inelastic demand ($|E_d|<1$, e.g., insulin, staple fuel) means price hikes *increase* total revenue, whereas elastic demand ($|E_d|>1$, e.g., luxury gadgets) means price hikes *reduce* total revenue.

At the project level, a rupee received today exceeds a rupee received a year from now due to **opportunity cost, inflation, and risk**—the **Time Value of Money (TVM)**. Discounted cash-flow (DCF) criteria such as **Net Present Value (NPV)** and **Internal Rate of Return (IRR)** account for timing rigorously, whereas **Payback Period** acts strictly as a quick liquidity screen.

```mermaid
flowchart LR
    A["Cash Flows C_0, C_1, ..., C_n"] --> B{"Capital Budgeting Metric"}
    B -->|"DCF (accounts for TVM)"| C["NPV > 0 (accept) | IRR > MARR (accept)"]
    B -->|"Non-DCF (liquidity check)"| D["Payback Period <= Target Cutoff"]
    C --> E["Conflict? Always rank mutually exclusive projects by NPV"]
```

| Elasticity Measure | Formula Sign / Value | Interpretation |
| :--- | :--- | :--- |
| Price Elasticity $|E_d|$ | $>1$ / $=1$ / $<1$ | Elastic / Unit elastic / Inelastic |
| Income Elasticity $E_y$ | $>0$ / $<0$ | Normal good ($>1$: luxury) / Inferior good |
| Cross Elasticity $E_{xy}$ | $>0$ / $<0$ | Substitutes (tea & coffee) / Complements (car & fuel) |

---

## 2. Standard Formulas, Models & Code

- **Point Price Elasticity of Demand:**
  $$E_d = \frac{\%\Delta Q}{\%\Delta P} = \frac{dQ}{dP}\cdot\frac{P}{Q}$$
  (Often reported as $|E_d|$; revenue peaks where $|E_d| = 1$.)
- **Time Value of Money (discrete compounding at rate $r$ per period for $n$ periods):**
  - Single Payment: $F = P(1+r)^n$, $\qquad P = F(1+r)^{-n}$
  - Uniform Annual Series (annuity $A$):
    $$P = A\left[\frac{(1+r)^n - 1}{r(1+r)^n}\right], \qquad A = P\left[\frac{r(1+r)^n}{(1+r)^n - 1}\right]$$
  - Effective Annual Rate ($m$ compoundings/year): $r_{\text{eff}} = \left(1 + \dfrac{r_{\text{nom}}}{m}\right)^m - 1$.
- **Capital Budgeting Criteria (discount rate / MARR $= r$, initial outlay $C_0$):**
  $$\text{NPV} = -C_0 + \sum_{t=1}^{n}\frac{C_t}{(1+r)^t}, \qquad \text{IRR: solve } \sum_{t=1}^{n}\frac{C_t}{(1+\text{IRR})^t} = C_0$$
  $$\text{Profitability Index (PI)} = \frac{\text{PV of inflows}}{C_0}, \qquad \text{Payback} = \frac{C_0}{\text{Annual uniform inflow}}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Linear Demand Equilibrium & Elasticity
Given market demand $Q_d = 120 - 2P$ and supply $Q_s = 20 + 3P$ (price in ₹, quantity in units):

1. Set $Q_d = Q_s$: $120 - 2P = 20 + 3P \implies 5P = 100 \implies P^* = ₹20$, $Q^* = 80$ units.
2. Compute point elasticity at equilibrium ($dQ_d/dP = -2$):
   $$E_d = (-2)\cdot\frac{20}{80} = -0.5 \implies |E_d| = 0.5 < 1\text{ (inelastic)}$$
3. Because demand is inelastic at ₹20, a small price increase raises total seller revenue ($P \times Q$).

### Worked Example 2 — NPV, IRR Estimate & Payback
A CNC retrofit costs ₹10,00,000 today and saves ₹4,00,000/year for 4 years. MARR $= 10\%$.

1. **Simple Payback:** $10{,}00{,}000 / 4{,}00{,}000 = 2.5$ years.
2. **Present Value Factor $(P/A, 10\%, 4)$:**
   $$\frac{(1.10)^4 - 1}{0.10(1.10)^4} = \frac{0.4641}{0.14641} = 3.1699$$
3. **NPV:** $-10{,}00{,}000 + 4{,}00{,}000(3.1699) = +₹2{,}67{,}960 > 0 \implies$ **Accept!**
4. **IRR by interpolation:** At $r = 20\%$, $(P/A,20\%,4)=2.5887$, $\text{NPV} = +₹35{,}480$. At $r = 22\%$, $(P/A,22\%,4)=2.4936$, $\text{NPV} = -₹2{,}560$.
   $$\text{IRR} \approx 20\% + 2\%\left(\frac{35{,}480}{35{,}480 + 2{,}560}\right) \approx 21.87\% > 10\%$$

### Practice Questions
1. If price rises from ₹50 to ₹60 and quantity demanded falls from 200 to 150, compute arc price elasticity and state whether total revenue rose or fell.
2. Compare two savings offers: 12% compounded monthly vs. 12.4% compounded semi-annually using effective annual rates.
3. Calculate the annual EMI (capital recovery amount) on a ₹5,00,000 equipment loan at 8% p.a. over 5 years.
4. Explain two situations where IRR can give a misleading ranking compared to NPV for mutually exclusive projects.

---

## 4. Quick Revision Summary

- Distinguish **movement along** the demand curve (caused by own price) from a **shift of** the demand curve (caused by income, preferences, population, or substitute prices).
- **NPV beats IRR** when comparing mutually exclusive projects of different scales or cash-flow timings, because IRR assumes reinvestment at the IRR itself (often unrealistic) and can produce multiple roots when cash-flow signs flip more than once.
- Always match the compounding period of $r$ and $n$ (e.g., monthly rate $r/12$ with $12\times\text{years}$ periods).
- Remember **sunk costs** are already spent and never enter incremental project cash flows; **opportunity costs** always do.
- Payback period ignores both TVM and all cash flows arriving *after* the cutoff year—never use it alone for long-lived infrastructure.

---

## 5. References & Further Reading

- OpenStax, *Principles of Economics 3e*: https://openstax.org/details/books/principles-economics-3e
- MIT OpenCourseWare, *14.01 Principles of Microeconomics*: https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2018/
- NPTEL, *Engineering Economics & Management*: https://nptel.ac.in/
- SWAYAM, *Economics & Management Courses*: https://swayam.gov.in/
