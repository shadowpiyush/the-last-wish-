# Financial Accounting (`NBA 105`)

> **Course Metadata**
> - **Program:** BBA — Bachelor of Business Administration (`BBA`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `NBA-105` — Financial Accounting
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Accounting concepts & GAAP/Ind AS, double-entry system, journal/ledger/trial balance, bank reconciliation, depreciation, inventory valuation, and final accounts
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Financial accounting systematically records, classifies, and summarizes historical monetary transactions so external stakeholders (investors, lenders, tax authorities) can assess solvency and profitability. It rests on foundational postulates: **business entity** (owner and firm remain separate), **going concern**, **money measurement**, **accrual** (recognize revenue when earned and expense when incurred), **matching**, and **conservatism/prudence** (anticipate probable losses, never unrealized gains).

Every transaction obeys the **accounting equation** and flows sequentially through the accounting cycle: source voucher → **Journal** (chronological entry) → **Ledger** (account-wise posting) → **Trial Balance** (arithmetic debit–credit check) → **Adjusting Entries** → **Final Accounts** (Trading Account, Profit & Loss Account, Balance Sheet) and Cash Flow Statement.

```mermaid
flowchart LR
    T["Source Document"] --> J["Journal (Dr = Cr)"]
    J --> L["Ledger Posting"]
    L --> TB["Trial Balance"]
    TB --> ADJ["Adjustments (Accruals, Dep.)"]
    ADJ --> FS["Final Accounts (P&L + Balance Sheet)"]
```

| Account Type | Golden Rule (Traditional) | Increase Side (Modern) | Example Accounts |
| :--- | :--- | :--- | :--- |
| Real (Assets) | Debit what comes in; Credit what goes out | Debit | Cash, Machinery, Inventory |
| Personal | Debit the receiver; Credit the giver | Debit (asset) / Credit (liab.) | Debtors, Creditors, Capital |
| Nominal (Exp./Rev.) | Debit expenses/losses; Credit incomes/gains | Debit (exp.) / Credit (rev.) | Rent, Wages, Sales, Interest |

---

## 2. Standard Accounting Equations & Methods

- **Fundamental Accounting Equation:**
  $$\text{Assets} = \text{Liabilities} + \text{Owner's Equity (Capital + Retained Earnings)}$$
- **Cost of Goods Sold (COGS) & Gross Profit:**
  $$\text{COGS} = \text{Opening Stock} + \text{Net Purchases} + \text{Direct Expenses} - \text{Closing Stock}$$
  $$\text{Gross Profit} = \text{Net Sales} - \text{COGS}$$
- **Straight-Line Depreciation (SLM):**
  $$D = \frac{\text{Historical Cost} - \text{Salvage Value}}{\text{Useful Life (years)}}$$
- **Written-Down Value (WDV) Depreciation:** $D_t = r \times \text{Book Value}_{t-1}$, where $r$ is the fixed annual rate.
- **Inventory Valuation:** Under **FIFO** (first-in, first-out), closing stock reflects recent prices; under **Weighted Average**, unit cost is recalculated after each purchase. Per prudence, closing stock is valued at **lower of cost or net realizable value (NRV)**.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — SLM vs. WDV Depreciation Comparison
A delivery van costs ₹5,00,000, salvage value ₹50,000, useful life 5 years. Compare Year 1 and Year 2 depreciation under SLM and 20% WDV.

1. **SLM:** Annual depreciation $= (5,00,000 - 50,000)/5 = ₹90,000$ in both Year 1 and Year 2. Closing book value after Year 2 $= ₹3,20,000$.
2. **WDV (20%):**
   - Year 1: $0.20 \times 5,00,000 = ₹1,00,000$; closing BV $= ₹4,00,000$.
   - Year 2: $0.20 \times 4,00,000 = ₹80,000$; closing BV $= ₹3,20,000$.
3. **Insight:** WDV front-loads depreciation to match higher early repair-free productivity and lower early tax liability.

### Worked Example 2 — Adjusting Entry & Final Accounts Impact
Trial balance shows Prepaid Insurance ₹24,000 (12-month policy starting 1 Oct; financial year ends 31 Mar) and Salaries ₹1,10,000 with ₹10,000 accrued unpaid.

1. **Insurance expired (6 months):** $24,000 \times 6/12 = ₹12,000$. Debit *Insurance Expense* ₹12,000; Credit *Prepaid Insurance* ₹12,000 (asset reduced to ₹12,000 on Balance Sheet).
2. **Accrued salary:** Debit *Salaries Expense* ₹10,000 (P&L total ₹1,20,000); Credit *Outstanding Salaries* ₹10,000 (current liability on Balance Sheet).

### Practice Questions
1. Explain why a **balanced Trial Balance** does not guarantee error-free books; name three errors it cannot detect.
2. Prepare a **Bank Reconciliation Statement** if Cash Book balance is ₹48,000 (Dr), cheques issued not presented ₹9,500, cheques deposited not cleared ₹6,000, and bank charges ₹400 unrecorded in Cash Book.
3. Distinguish **capital expenditure** from **revenue expenditure** with two examples affecting net profit.
4. Value closing stock of 30 units using FIFO given: Opening 20 @ ₹100; Purchase 40 @ ₹110; Sale 30 units.

---

## 4. Quick Revision Summary

- **Closing stock** given *outside* the Trial Balance appears twice: Credit Trading A/c and Asset in Balance Sheet. If given *inside* the Trial Balance, it appears only as an Asset.
- **Capital** is a liability under the business-entity concept (owed to the owner), so capital increases on the **credit** side.
- Never confuse **cash basis** with **accrual basis**: credit sales create Debtors and count as revenue immediately when earned.
- **Provision for doubtful debts** reduces net debtors and charges P&L even before actual bad debts materialize (conservatism principle).
- Check **errors of principle** (e.g., treating machine repairs as machinery asset) carefully—they distort both P&L and Balance Sheet while leaving the Trial Balance matched.

---

## 5. References & Further Reading

- OpenStax, *Principles of Accounting, Volume 1: Financial Accounting*: https://openstax.org/details/books/principles-financial-accounting
- MIT OpenCourseWare, *15.501 Corporate Financial Accounting*: https://ocw.mit.edu/courses/15-501-corporate-financial-accounting-spring-2004/
- NPTEL, *Financial Accounting*: https://nptel.ac.in/
- SWAYAM, *Financial Accounting*: https://swayam.gov.in/
