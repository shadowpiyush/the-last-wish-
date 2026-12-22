# Functional Areas II: HR, Finance and Accounting

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NHS-201` — Industrial Economics & Management
> - **Unit:** Unit 5 — Functional Areas of Management II
> - **Topic:** HRM functions, Balance Sheet & Income Statement, financial ratios, depreciation (SLM, WDV, SOYD)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

**Human Resource Management (HRM)** sustains an organization's talent pipeline through manpower planning, recruitment & selection, onboarding, training & development, performance appraisal (e.g., 360° feedback, KPIs), compensation & benefits, and industrial relations. Its goal is aligning individual capability and motivation with long-term operational strategy while complying with labor laws and safety norms.

**Financial Accounting** communicates business health through three interlocking core statements:
1. **Balance Sheet (Snapshot at a date):** $\text{Assets} = \text{Liabilities} + \text{Equity}$.
2. **Income Statement / P&L (Flow over a period):** Revenues minus expenses yielding EBITDA, EBIT, and Net Profit.
3. **Cash Flow Statement (Flow of actual cash):** Operating, Investing, and Financing activities (profit ≠ cash due to accruals, receivables, and non-cash depreciation).

**Depreciation** systematically allocates the depreciable cost of a tangible asset ($C - S$, original cost minus salvage value) over its useful life $n$. Although depreciation is a **non-cash expense**, it lowers taxable income—creating a real cash **tax shield** ($D \times T$).

```mermaid
flowchart LR
    A["Core Financial Statements"] --> B["Balance Sheet (Point-in-time: A = L + E)"]
    A --> C["Income Statement (Period: Rev - Exp = PAT)"]
    A --> D["Cash Flow (Operating / Investing / Financing)"]
    B & C --> E["Ratio Analysis: Liquidity | Solvency | Efficiency | Profitability"]
```

| Ratio Category | Key Ratio | Formula | Typical Healthy Benchmark |
| :--- | :--- | :--- | :--- |
| Liquidity | Current / Quick Ratio | $CA/CL$ · $(CA - \text{Inv})/CL$ | ~2:1 · ~1:1 |
| Solvency | Debt–Equity ($D/E$) | Total Debt / Equity | Depends on sector ($\le 1.5\text{–}2$) |
| Coverage | Interest Coverage (ICR) | EBIT / Interest | $> 3\times$ comfortable |
| Profitability | ROE / Net Margin | Net Profit / Equity · NP / Sales | Higher is better (peer-relative) |

---

## 2. Standard Formulas, Models & Code

- **Depreciation Methods** (cost $C$, salvage value $S$, useful life $n$ years):
  - **Straight-Line Method (SLM):**
    $$D_k = \frac{C - S}{n}, \qquad BV_k = C - k D$$
  - **Written-Down Value / Declining Balance (WDV at rate $d$):**
    $$D_k = d \cdot BV_{k-1}, \qquad BV_k = C(1 - d)^k, \qquad d = 1 - \left(\frac{S}{C}\right)^{1/n}$$
  - **Sum-of-Years'-Digits (SOYD):** $\text{SYD} = \dfrac{n(n+1)}{2}$,
    $$D_k = \frac{n - k + 1}{\text{SYD}}(C - S)$$
- **Key Operational & DuPont Ratios:**
  $$\text{ROE} = \underbrace{\frac{\text{Net Profit}}{\text{Sales}}}_{\text{Margin}} \times \underbrace{\frac{\text{Sales}}{\text{Assets}}}_{\text{Turnover}} \times \underbrace{\frac{\text{Assets}}{\text{Equity}}}_{\text{Leverage}}$$
  $$\text{Inventory Turnover} = \frac{\text{COGS}}{\text{Avg. Inventory}}, \qquad \text{DSO} = \frac{\text{Receivables}}{\text{Credit Sales}}\times 365$$
- **After-Tax Cash Flow (Depreciation Tax Shield):**
  $$\text{ATCF} = (\text{Rev} - \text{Cash Exp})(1 - T) + D \cdot T$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — SLM vs. WDV vs. SOYD Depreciation
A testing rig costs $C = ₹10{,}00{,}000$, salvage $S = ₹1{,}00{,}000$, useful life $n = 4$ years. Compute Year 1 and Year 2 depreciation under each method.

1. **SLM:** $D = (10{,}00{,}000 - 1{,}00{,}000)/4 = ₹2{,}25{,}000$ in Year 1 and Year 2.
2. **SOYD:** $\text{SYD} = 4(5)/2 = 10$.
   - Year 1: $(4/10)(9{,}00{,}000) = ₹3{,}60{,}000$.
   - Year 2: $(3/10)(9{,}00{,}000) = ₹2{,}70{,}000$.
3. **WDV (rate $d = 25\%$ example):**
   - Year 1: $0.25 \times 10{,}00{,}000 = ₹2{,}50{,}000$ ($BV_1 = ₹7{,}50{,}000$).
   - Year 2: $0.25 \times 7{,}50{,}000 = ₹1{,}87{,}500$ ($BV_2 = ₹5{,}62{,}500$).
   Notice accelerated methods (SOYD/WDV) front-load tax shields, improving project NPV compared to SLM.

### Worked Example 2 — Financial Ratios Snapshot
A firm reports Cash = ₹2 L, Receivables = ₹3 L, Inventory = ₹5 L, Current Liabilities = ₹4 L, Long-term Debt = ₹6 L, Equity = ₹12 L, EBIT = ₹4.5 L, Interest = ₹0.75 L, Net Profit = ₹2.4 L.

1. Current Ratio $= (2+3+5)/4 = 2.50$.
2. Quick (Acid-Test) Ratio $= (2+3)/4 = 1.25$ (excludes less-liquid inventory).
3. Debt-to-Equity $= 6/12 = 0.50$ (conservative leverage).
4. Interest Coverage $= 4.5/0.75 = 6.0\times$ (strong debt-servicing buffer).
5. Return on Equity (ROE) $= 2.4/12 = 20\%$.

### Practice Questions
1. Differentiate **recruitment** (attracting a broad pool) from **selection** (screening to hire the best fit) and outline a 5-step engineering selection workflow.
2. A machine costs ₹8,00,000, salvage ₹80,000, life 5 years. Find the exact WDV rate $d$ so $BV_5 = S$, and compute Year 3 depreciation.
3. Explain why a fast-growing profitable company can still run out of cash and go bankrupt (connect accrual accounting to working capital).
4. Calculate $\text{ROE}$ using DuPont decomposition for a firm with Net Margin 8%, Asset Turnover 1.5, and Equity Multiplier 2.0.

---

## 4. Quick Revision Summary

- **Land is never depreciated** because it has an indefinite useful life.
- In **SLM and SOYD**, depreciate $(C - S)$; in **WDV/Declining Balance**, multiply $d$ by the **book value** $BV_{k-1}$ (starting with full $C$, **not** $C - S$!).
- Depreciation is **non-cash**: add it back to Net Profit when computing operating cash flow, or include the tax shield $D \cdot T$.
- Always subtract **Inventory** (and prepaid expenses) from Current Assets when computing the **Quick Ratio**—inventory is slowest to turn into cash.
- **Accrual vs. Cash**: credit sales boost Income Statement revenue immediately, even if zero cash arrives until next quarter.

---

## 5. References & Further Reading

- OpenStax, *Principles of Accounting, Volume 1: Financial Accounting*: https://openstax.org/details/books/principles-financial-accounting
- OpenStax, *Organizational Behavior*: https://openstax.org/details/books/organizational-behavior
- NPTEL, *Financial Management & HRM*: https://nptel.ac.in/
- MIT OpenCourseWare, *15.501 Corporate Financial Accounting*: https://ocw.mit.edu/courses/15-501-introduction-to-financial-and-managerial-accounting-spring-2004/
