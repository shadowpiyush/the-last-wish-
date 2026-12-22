# Management Accounting (`NBA 106`)

> **Course Metadata**
> - **Program:** BBA — Bachelor of Business Administration (`BBA`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `NBA-106` — Management Accounting
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Financial vs. management accounting, ratio analysis, marginal costing & CVP/break-even, budgeting, standard costing & variance analysis, and cash/fund flow statements
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

While financial accounting serves external regulators with historical statements, **management accounting** equips *internal* managers with forward-looking, flexible, segment-level data for **planning, pricing, control, and performance evaluation**. It strips out rigid calendar formatting so executives can compare **contribution margins**, isolate **controllable cost variances**, and stress-test budgets before committing cash.

A central decision lens is **Cost–Volume–Profit (CVP)** analysis, which separates costs into **variable** (moving proportionally with units) and **fixed** (constant within the relevant range). **Ratio analysis** evaluates liquidity, solvency, activity, and profitability, while **standard costing** compares actual inputs against engineered standards to flag inefficiencies early.

```mermaid
flowchart LR
    Rev["Sales Revenue"] --> MinusVC["Less: Variable Costs"]
    MinusVC --> CM["Contribution Margin (C)"]
    CM --> MinusFC["Less: Fixed Costs"]
    MinusFC --> EBIT["Operating Profit (EBIT)"]
    CM -. "Covers FC first" .-> BEP["Break-Even Point (Profit = 0)"]
```

| Dimension | Financial Accounting | Management Accounting |
| :--- | :--- | :--- |
| Primary Audience | External (investors, banks, tax) | Internal (managers, executives) |
| Regulatory Rigor | Mandatory (Ind AS / GAAP / Companies Act) | Optional, tailored to decisions |
| Time Focus | Historical verified outcomes | Future budgets & real-time control |
| Aggregation | Whole legal entity | Product line, plant, region, customer |

---

## 2. Standard Formulas & Key Ratios

- **CVP / Break-Even Analysis:**
  $$\text{Contribution per unit } (CM) = P - VC, \qquad \text{P/V Ratio} = \frac{CM}{P} = \frac{\Delta \text{Profit}}{\Delta \text{Sales}}$$
  $$\text{BEP (units)} = \frac{FC}{CM}, \qquad \text{BEP (₹)} = \frac{FC}{\text{P/V Ratio}}, \qquad \text{MOS} = \text{Actual Sales} - \text{BEP Sales}$$
- **Core Financial Ratios:**
  - *Liquidity:* $\text{Current Ratio} = \dfrac{CA}{CL}$; $\text{Quick Ratio} = \dfrac{CA - \text{Stock} - \text{Prepaid}}{CL}$.
  - *Solvency:* $\text{Debt–Equity} = \dfrac{\text{Total Debt}}{\text{Equity}}$; $\text{Interest Coverage} = \dfrac{EBIT}{\text{Interest}}$.
  - *Profitability:* $\text{ROE} = \dfrac{\text{Net Profit}}{\text{Equity}}$, decomposed via **DuPont**: $\text{Net Margin} \times \text{Asset Turnover} \times \text{Equity Multiplier}$.
- **Material Variances:**
  - **MPV** (Price): $(SP - AP) \times AQ$; **MUV** (Usage): $(SQ - AQ) \times SP$. (Favorable when standard > actual).
- **Labor Variances:** **LRV** $= (SR - AR) \times AH$; **LEV** $= (SH - AH) \times SR$.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Break-Even & Target Profit Sales
A Lucknow apparel line sells shirts at ₹800, variable cost ₹480/shirt, fixed cost ₹16,00,000/year. Current sales are 7,000 shirts.

1. $CM = 800 - 480 = ₹320$; $\text{P/V Ratio} = 320/800 = 40\%$.
2. $\text{BEP} = 16,00,000 / 320 = 5,000$ shirts (₹40,00,000).
3. Margin of Safety $= 7,000 - 5,000 = 2,000$ shirts ($28.57\%$ buffer).
4. Sales needed for ₹6,40,000 profit: $(16,00,000 + 6,40,000)/320 = 7,000$ shirts (₹56,00,000).

### Worked Example 2 — Material Cost Variance Check
Standard for 100 units requires 200 kg @ ₹50/kg (₹10,000). Actual output of 100 units consumed 220 kg @ ₹48/kg (₹10,560).

1. **MPV** $= (50 - 48) \times 220 = ₹440\text{ (Favorable)}$ — cheaper procurement.
2. **MUV** $= (200 - 220) \times 50 = -₹1,000\text{ (Adverse)}$ — excess scrap/waste.
3. **Total Material Cost Variance** $= 440 - 1,000 = -₹560\text{ (Adverse)}$. Check: $10,000 - 10,560 = -₹560$.

### Practice Questions
1. Explain **Make-or-Buy** and **Special Export Order** decisions using **relevant costs** (incremental cost, opportunity cost, avoiding sunk costs).
2. Contrast **fixed budgets** with **flexible budgets**—why is comparing actual output costs against a static budget misleading?
3. Calculate **Current Ratio**, **Quick Ratio**, and **Debt–Equity** given $CA=₹6\text{ L}$, Stock $=₹2\text{ L}$, $CL=₹3\text{ L}$, Debt $=₹4\text{ L}$, Equity $=₹8\text{ L}$.
4. Briefly differentiate **Operating**, **Investing**, and **Financing** cash flows in a Cash Flow Statement (Ind AS 7).

---

## 4. Quick Revision Summary

- **Contribution Margin ≠ Gross Profit**: CM deducts *all variable costs* (including variable selling), while GP deducts manufacturing COGS (including fixed factory overhead).
- Under **absorption costing**, fixed overhead hides in unsold closing stock, boosting profit when production exceeds sales; **marginal costing** expenses all fixed overhead immediately.
- Always **ignore sunk costs** and **allocated non-avoidable fixed overheads** in short-term tactical decisions.
- In variance problems, verify **standard quantity ($SQ$)** is always flexed to **actual output**, never budgeted output!
- **Profit = MOS × P/V Ratio**—a fast exam shortcut!

---

## 5. References & Further Reading

- OpenStax, *Principles of Accounting, Volume 2: Managerial Accounting*: https://openstax.org/details/books/principles-managerial-accounting
- MIT OpenCourseWare, *15.511 Financial & Managerial Accounting*: https://ocw.mit.edu/courses/sloan-school-of-management/
- NPTEL, *Management Accounting*: https://nptel.ac.in/
- SWAYAM, *Management Accounting*: https://swayam.gov.in/
