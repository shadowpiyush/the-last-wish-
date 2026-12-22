# Financial Management (`NBA 205`)

> **Course Metadata**
> - **Program:** BBA — Bachelor of Business Administration (`BBA`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NBA-205` — Financial Management
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Wealth maximization, time value of money, capital budgeting (NPV/IRR/Payback/PI), cost of capital (WACC), capital structure & leverage, dividend policy, and working capital management
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Financial Management answers three interlocking executive choices: **Investment** (which long-term assets create value—capital budgeting), **Financing** (what mix of debt and equity minimizes cost of capital), and **Dividend / Liquidity** (how much cash to reinvest vs. return, while funding day-to-day working capital). Its overriding normative goal is **shareholder wealth maximization** (market value of equity), which outperforms *profit maximization* by pricing in **cash flow timing** and **risk**.

The unifying principle is the **Time Value of Money (TVM)**: a rupee today earns interest and beats a rupee tomorrow. Using **WACC** as the hurdle rate, managers approve projects with **positive NPV**, compare debt tax shields against bankruptcy risk (**Modigliani–Miller** with taxes vs. trade-off theory), and shorten the **cash conversion cycle** to protect solvency.

```mermaid
flowchart LR
    INV["Investment Decision (NPV > 0, IRR > WACC)"] --> CF["Operating Cash Flows"]
    FIN["Financing Decision (Optimal Debt/Equity → Min WACC)"] --> CF
    CF --> DIV["Dividend vs. Retained Earnings"]
    CF --> WC["Working Capital (Cash Conversion Cycle)"]
```

| Capital Budgeting Criterion | Decision Rule | TVM Adjusted? | Key Strength / Caveat |
| :--- | :--- | :--- | :--- |
| Payback Period | Accept if $< \text{target}$ yrs | No | Liquidity check; ignores post-payback cash |
| ARR | Accept if $> \text{hurdle}$ | No | Uses accounting profit, not cash flows |
| **NPV** | **Accept if NPV > 0** | **Yes** | **Gold standard**; measures direct rupee wealth added |
| IRR | Accept if IRR > WACC | Yes | Intuitive %; fails on non-normal signs/scale conflicts |
| Profitability Index (PI) | Accept if PI > 1 | Yes | Best for capital rationing (limited budget) |

---

## 2. Core Financial Formulas

- **Time Value of Money:** $FV = PV(1+r)^n$; Annuity $PV_A = C\cdot\dfrac{1-(1+r)^{-n}}{r}$.
- **Net Present Value:**
  $$\text{NPV} = \sum_{t=1}^{n} \frac{CF_t}{(1+k)^t} - CF_0$$
- **Weighted Average Cost of Capital (WACC):**
  $$k_0 = w_e k_e + w_d k_d (1 - T) + w_p k_p$$
  where $k_e = R_f + \beta(R_m - R_f)$ (**CAPM**), or Gordon growth $k_e = \dfrac{D_1}{P_0} + g$.
- **Leverages:** $\text{DOL} = \dfrac{CM}{EBIT}$; $\text{DFL} = \dfrac{EBIT}{EBIT - I}$; $\text{DCL} = \text{DOL} \times \text{DFL}$.
- **Working Capital Cycle:** $\text{CCC} = \text{DIO (Inventory days)} + \text{DSO (Receivable days)} - \text{DPO (Payable days)}$.
- **EOQ (Inventory):** $EOQ = \sqrt{\dfrac{2AO}{C}}$ ($A$ = annual demand, $O$ = order cost, $C$ = holding cost/unit/yr).

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — NPV Project Appraisal
A firm evaluates a machine costing ₹10,00,000 generating ₹4,00,000 after-tax cash inflow yearly for 4 years. WACC = 10%.

1. PVIFA$(10\%, 4) = \dfrac{1 - (1.10)^{-4}}{0.10} = \dfrac{1 - 0.6830}{0.10} = 3.1699$.
2. $PV(\text{inflows}) = 4,00,000 \times 3.1699 = ₹12,67,960$.
3. $\text{NPV} = 12,67,960 - 10,00,000 = \mathbf{+₹2,67,960}$ ($\text{PI} = 1.268$). **Accept** — wealth increases by ₹2.68 lakh.

### Worked Example 2 — WACC Computation
Capital structure: 60% Equity ($k_e = 14\%$) and 40% Debt (pre-tax $k_d = 10\%$). Corporate tax rate $T = 25\%$.

1. After-tax cost of debt: $k_d(1-T) = 10\% \times (1 - 0.25) = 7.5\%$.
2. $\text{WACC} = 0.60(14\%) + 0.40(7.5\%) = 8.4\% + 3.0\% = \mathbf{11.4\%}$.

### Practice Questions
1. Why does **NPV dominate IRR** when ranking mutually exclusive projects of unequal scale or duration?
2. State **Modigliani–Miller Irrelevance Proposition** (no taxes) and explain how corporate tax shields alter optimal debt levels.
3. Calculate **EOQ** if annual usage $A = 10,000$ units, ordering cost $O = ₹200$/order, holding cost $C = ₹4$/unit/yr.
4. Contrast **Walter's**, **Gordon's**, and **MM Dividend Irrelevance** models when $r > k_e$ (growth firm).

---

## 4. Quick Revision Summary

- Always apply the tax shield $(1 - T)$ **only to debt interest** in WACC—dividends are paid from after-tax earnings, so $k_e$ and $k_p$ get *no* tax deduction!
- **Depreciation** is a non-cash expense: deduct it to compute tax, then **add it back** to obtain true incremental operating cash flow.
- **Ignore sunk costs** and **interest financing charges** inside capital-budgeting cash flows (financing cost is already captured inside WACC—otherwise you double-count!).
- Lower **CCC** frees trapped cash; *aggressive* working capital financing carries lower cost but higher refinancing risk.
- Use **market-value weights**, not book-value weights, whenever market data are available for WACC.

---

## 5. References & Further Reading

- OpenStax, *Principles of Finance*: https://openstax.org/details/books/principles-finance
- MIT OpenCourseWare, *15.401 Finance Theory I*: https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/
- NPTEL, *Financial Management*: https://nptel.ac.in/
- SWAYAM, *Financial Management*: https://swayam.gov.in/
