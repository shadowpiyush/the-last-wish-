# Project Finance and Working Capital

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NHS-301` — Entrepreneurship Development
> - **Unit:** Unit 4 — Project Finance and Working Capital
> - **Topic:** Fixed vs. working capital, operating/cash conversion cycle, capital structure (debt–equity, WACC), BEP & DSCR, cash flow planning
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Every new venture requires two distinct pools of capital:
- **Fixed Capital (CapEx):** Long-term investment in land, buildings, plant, machinery, tooling, and initial IT/R&D infrastructure—recovered gradually over years via depreciation and operating margins.
- **Working Capital (WC):** Short-term liquidity needed to keep day-to-day operations running—raw materials, WIP, finished goods inventory, customer receivables, and cash buffer minus supplier credit ($\text{NWC} = \text{Current Assets} - \text{Current Liabilities}$).

The **Cash Conversion Cycle (CCC)** measures how many days cash stays trapped in operations from paying suppliers to collecting from customers. A shorter (or negative!) CCC frees cash automatically. To fund total project cost, founders blend **Equity** (own capital, angels, VC—no fixed interest, dilutes ownership) and **Debt** (term loans, Mudra/SIDBI—fixed interest/principal obligation, creates tax shield, zero dilution). Lenders verify repayment safety primarily through the **Debt Service Coverage Ratio (DSCR)**, while founders verify operational survival through the **Break-Even Point (BEP)** and rolling **cash-flow forecast**.

```mermaid
flowchart LR
    A["Buy Raw Materials"] -->|"DIO (Inventory Days)"| B["Sell Finished Goods"]
    B -->|"DSO (Receivable Days)"| C["Collect Cash from Customer"]
    A -.->|"DPO (Payable Days)"| D["Pay Supplier"]
    C --> E["CCC = DIO + DSO - DPO"]
```

| Capital Type | Typical Items | Funding Source Matched | Turnover Speed |
| :--- | :--- | :--- | :--- |
| Fixed Capital | Land, CNC machines, molds, servers | Equity + long-term term loan | Slow (years) |
| Permanent WC | Minimum core inventory & receivables | Long-term debt / equity | Continuous base |
| Temporary WC | Festive peak stock / seasonal orders | CC / OD / short-term bank limit | Fast (weeks/months) |

---

## 2. Standard Formulas, Models & Code

- **Net Working Capital & Cash Conversion Cycle:**
  $$\text{NWC} = CA - CL, \qquad \text{CCC} = \text{DIO} + \text{DSO} - \text{DPO}$$
  (Where $\text{DIO} = \frac{\text{Avg Inv}}{\text{COGS}}\times 365$, $\text{DSO} = \frac{\text{Avg AR}}{\text{Sales}}\times 365$, $\text{DPO} = \frac{\text{Avg AP}}{\text{COGS}}\times 365$.)
- **Weighted Average Cost of Capital (WACC):**
  $$\text{WACC} = \frac{E}{D+E}K_e + \frac{D}{D+E}K_d(1 - T)$$
  (Interest is tax-deductible, lowering effective debt cost by $(1 - T)$.)
- **Break-Even & Debt Safety Ratios:**
  $$Q_{\text{BEP}} = \frac{FC}{P - v}, \qquad \text{DSCR} = \frac{\text{PAT} + \text{Depreciation} + \text{Interest}}{\text{Interest} + \text{Principal Repayment}}$$
  (Indian term-loan lenders generally look for average $\text{DSCR} \ge 1.5\text{–}1.75$ and minimum yearly $\ge 1.25$.)
- **Monthly Net Cash Flow & Burn/Runway (startups):**
  $$\text{Net Burn} = \text{Monthly Cash Out} - \text{Monthly Cash In}, \qquad \text{Runway (months)} = \frac{\text{Cash Balance}}{\text{Net Burn}}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — WACC & DSCR Evaluation
A project costs ₹100 lakh, funded 60% by equity ($K_e = 16\%$) and 40% by a term loan ($K_d = 10\%$ pre-tax). Tax rate $T = 25\%$. In Year 2, PAT = ₹12 L, Depreciation = ₹8 L, Interest = ₹4 L, Principal repayment = ₹8 L.

1. **After-tax cost of debt:** $K_d(1 - T) = 10\%(1 - 0.25) = 7.5\%$.
2. **WACC:** $0.60(16\%) + 0.40(7.5\%) = 9.6\% + 3.0\% = 12.6\%$. (Any project return above $12.6\%$ creates shareholder value.)
3. **DSCR:**
   $$\text{DSCR} = \frac{12 + 8 + 4}{4 + 8} = \frac{24}{12} = 2.0\times$$
   Strong debt-servicing capacity—twice the cash needed to pay lender obligations!

### Worked Example 2 — Working Capital & Cash Conversion Cycle
A packaging startup holds inventory for 45 days ($\text{DIO}=45$), gives customers 30-day credit ($\text{DSO}=30$), and gets 25-day credit from paper suppliers ($\text{DPO}=25$). Annual COGS ≈ ₹73 lakh (₹20,000/day).

1. **CCC:** $45 + 30 - 25 = 50$ days of cash tied up.
2. **Approximate WC requirement** (quick operational estimate): $50 \times ₹20{,}000 = ₹10\text{ lakh}$.
3. Negotiating supplier credit up from 25 to 40 days slashes CCC to 35 days—freeing ₹3 lakh in cash with zero borrowing!

### Practice Questions
1. Differentiate **Seed**, **Angel**, **Venture Capital**, and **Term Loan** financing by equity dilution, risk appetite, and repayment obligation.
2. Calculate **Cash Break-Even Point** when fixed cost = ₹6 L (includes ₹1.2 L non-cash depreciation), selling price = ₹100, and variable cost = ₹60.
3. A startup has ₹48 lakh in bank, monthly expenses of ₹14 lakh, and monthly collections of ₹6 lakh. Compute monthly net burn and cash runway.
4. Explain **over-trading**—why rapid revenue growth without matching working-capital planning triggers liquidity failure even with strong P&L margins.

---

## 4. Quick Revision Summary

- **Never finance fixed assets with short-term overdraft/working-capital loans**—this classic asset–liability maturity mismatch causes severe cash crunches.
- Remember the **tax shield** applies to *debt interest* ($K_d(1-T)$), **not** to equity dividends or principal repayments.
- In **DSCR**, add **non-cash depreciation** and **interest** back into the numerator alongside PAT so you measure *cash available for debt service* against *total interest + principal*.
- **Cash BEP** excludes non-cash depreciation from fixed costs: $Q_{\text{cash BEP}} = (FC - \text{Dep})/(P - v)$—crucial survival floor during downturns.
- Keep **minimum 12–18 months of runway** ahead of any planned equity raise; fundraising takes 4–6 months longer than founders expect.

---

## 5. References & Further Reading

- OpenStax, *Principles of Finance*: https://openstax.org/details/books/principles-finance
- Startup India Portal (Seed Fund & Funding Guide): https://www.startupindia.gov.in/
- Ministry of MSME (Credit & Finance Schemes): https://msme.gov.in/
- NPTEL, *Financial Management & Project Appraisal*: https://nptel.ac.in/
