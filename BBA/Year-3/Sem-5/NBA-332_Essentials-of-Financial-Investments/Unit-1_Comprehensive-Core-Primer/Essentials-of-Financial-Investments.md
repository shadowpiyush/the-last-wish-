# Finance Specialization Compendium (`NBA 331`–`336`)

> **Course Metadata**
> - **Program:** BBA — Bachelor of Business Administration (`BBA`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NBA-332` — Essentials of Financial Investments
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Financial Markets, Investments, Stock Trading, Digital Finance, Personal Finance, and Corporate Finance
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

The six-paper BBA Finance specialization links macro financial plumbing (`331`) to individual wealth building (`332`, `333`, `335`), FinTech disruption (`334`), and corporate capital allocation (`336`). One timeless axiom connects every paper: **higher expected return requires bearing higher systematic risk, and cash today is worth more than cash tomorrow.**

- **`NBA 331` Financial Markets & Institutions:** Separates **money markets** (short-term, < 1 year: T-Bills, CPs, CDs, call money; regulated by RBI) from **capital markets** (long-term debt/equity: primary IPO/FPO issuance and secondary trading on NSE/BSE; regulated by SEBI).
- **`NBA 332` Investment Management:** Covers asset allocation, diversification (eliminating unsystematic risk while leaving market risk), **CAPM**, mutual funds (NAV, expense ratio, SIP), and bond duration/yield curves.
- **`NBA 333` Stock Trading & Technical Analysis:** Compares fundamental valuation (P/E, P/B, ROE) with technical charting (support/resistance, moving averages, RSI, MACD), order types (market, limit, stop-loss), and settlement (`T+1` in India).
- **`NBA 334` Digital Finance:** Explores UPI, CBDC (e-Rupee), P2P lending, neo-banks, robo-advisors, blockchain/distributed ledgers, Open Banking (Account Aggregator), and RegTech/cybersecurity risks.
- **`NBA 335` Personal Financial Planning:** Sequences emergency fund (6 months' expenses), pure term life + health insurance *before* aggressive investing, tax-advantaged retirement (EPF/PPF/NPS), and goal-based SIP planning.
- **`NBA 336` Corporate Finance:** Governs three core decisions: **investment** (NPV, IRR), **financing** (WACC, capital structure, debt tax shield), and **dividend** (payout vs. retained growth).

```mermaid
flowchart LR
    A["NBA 331: Markets & Regulators (RBI / SEBI)"] --> B["NBA 332: Portfolio & CAPM"]
    A --> C["NBA 333: Equity Trading & Valuation"]
    A --> D["NBA 334: FinTech, UPI & Digital Rails"]
    B --> E["NBA 335: Personal Wealth Plan"]
    C --> E
    B --> F["NBA 336: Corporate Finance (NPV & WACC)"]
```

| Course Code | Core Focus | Key Instrument / Metric | Regulator / Anchor |
| :--- | :--- | :--- | :--- |
| `NBA 331` | Money vs. Capital Markets | T-Bills, Bonds, Equities, IPO | RBI & SEBI |
| `NBA 332` | Risk–Return & Funds | Beta ($\beta$), Sharpe Ratio, CAPM, NAV | AMFI / SEBI |
| `NBA 333` | Trading Mechanics | Limit/Stop-Loss, P/E, RSI, `T+1` | NSE / BSE / SEBI |
| `NBA 334` | FinTech Infrastructure | UPI, AA Framework, CBDC, Smart Contracts | NPCI / RBI |
| `NBA 335` | Household Wealth | Emergency Fund, Term Cover, SIP, NPS | IRDAI / PFRDA |
| `NBA 336` | Firm Value Creation | NPV, IRR, WACC, D/E Ratio | Ind AS / Companies Act |

---

## 2. Core Equations, Formulas & Frameworks

- **CAPM Expected Return (`NBA 332`):**
  $$E(R_i) = R_f + \beta_i\,(R_m - R_f)$$
- **Sharpe Ratio (Risk-Adjusted Return):**
  $$S = \frac{R_p - R_f}{\sigma_p}$$
- **Weighted Average Cost of Capital (`NBA 336`):**
  $$\text{WACC} = \frac{E}{V}K_e + \frac{D}{V}K_d(1 - T)$$
  where $T$ is corporate tax rate, reflecting the interest tax shield on debt.
- **Net Present Value (`NBA 336`):**
  $$\text{NPV} = \sum_{t=1}^{n}\frac{CF_t}{(1+r)^t} - CF_0 \quad (\text{Accept if NPV} > 0)$$
- **SIP Future Value (`NBA 335`, annuity due/ordinary):**
  $$FV = P \times \frac{(1+i)^n - 1}{i}(1+i)$$

---

## 3. Worked Examples & Practice Questions

### Worked Example 1 — CAPM & WACC (`NBA 332` / `336`)
Assume risk-free rate $R_f = 7\%$, expected market return $R_m = 13\%$, equity beta $\beta = 1.2$, pre-tax debt cost $K_d = 10\%$, tax rate $T = 25\%$, and capital structure 60% equity / 40% debt.

1. Cost of equity: $K_e = 7\% + 1.2(13\% - 7\%) = 14.2\%$.
2. After-tax cost of debt: $K_d(1-T) = 10\%(0.75) = 7.5\%$.
3. $\text{WACC} = 0.60(14.2\%) + 0.40(7.5\%) = 8.52\% + 3.00\% = \mathbf{11.52\%}$. Any new project earning below 11.52% destroys shareholder value.

### Worked Example 2 — Market vs. Limit vs. Stop-Loss Order (`NBA 333`)
A trader buys a stock at 500 INR and wants to lock protection against sharp drops while capping purchase price if adding shares.
- A **limit buy** at 490 INR executes *only* at 490 INR or lower (controls price, risks non-execution).
- A **stop-loss sell** triggered at 470 INR exits automatically if the stock falls to 470 INR, capping downside loss.

### Practice Questions
1. Differentiate **money market** and **capital market** instruments across tenure, risk, liquidity, and issuer (`NBA 331`).
2. Explain why **systematic risk** cannot be diversified away even inside a 100-stock mutual fund (`NBA 332`).
3. Contrast traditional **endowment insurance plans** with combining a **pure term policy + index mutual fund SIP** (`NBA 335`).
4. Why is **NPV** preferred over **IRR** when comparing two mutually exclusive projects of different scale or with non-conventional cash flows (`NBA 336`)?

---

## 4. Quick Revision Summary

- **Pitfall:** Treating *savings* (idle cash earning low interest) as *inflation-beating investing*. Compute real return roughly via **Real Return $\approx$ Nominal Return − Inflation** (`NBA 335`).
- **Pitfall:** Forgetting the **$(1-T)$ tax shield** on debt inside WACC—never apply $(1-T)$ to equity dividends (`NBA 336`).
- Remember **inverse bond pricing**: when market interest rates *rise*, existing fixed-coupon bond prices *fall* (longer-duration bonds fall more sharply).
- In India's equity markets (`NBA 333`), **T+1 settlement** transfers shares and funds on the next business day; never confuse intraday margin leverage with safe long-term investing.
- Check **Digital Finance (`NBA 334`)** distinction: **CBDC (e-Rupee)** is direct central bank liability legal tender, whereas **cryptocurrencies** are decentralized volatile private tokens.

---

## 5. References & Further Reading

- OpenStax, *Principles of Finance*: https://openstax.org/details/books/principles-finance
- MIT OpenCourseWare, *15.401 Finance Theory I*: https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/
- NPTEL, *Financial Management & Security Analysis*: https://nptel.ac.in/
- SWAYAM, *Personal Finance & Digital Finance*: https://swayam.gov.in/
