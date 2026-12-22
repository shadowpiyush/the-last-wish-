# Macro Economics (`NBA 104`)

> **Course Metadata**
> - **Program:** BBA — Bachelor of Business Administration (`BBA`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `NBA-104` — Macro Economics
> - **Unit:** Comprehensive Core Primer
> - **Topic:** National income accounting, Keynesian multiplier, consumption/investment functions, money & banking, monetary/fiscal policy, inflation, unemployment, and business cycles
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Macroeconomics examines economy-wide aggregates: total output (GDP), inflation, unemployment, interest rates, and growth cycles. **GDP** measures the market value of all *final* goods and services produced within a country's domestic borders during a given period, avoiding double counting via the **value-added**, **income**, or **expenditure** approaches. **GNP** adjusts GDP by adding net factor income from abroad (NFIA).

In the **Keynesian short run**, sticky wages and prices mean output depends on **Aggregate Demand ($AD$)**. Any autonomous jump in investment or government spending multiplies into a larger rise in national income via induced household consumption. Governments stabilize **business cycles** (expansion → peak → recession → trough) using **fiscal policy** (taxes and public spending) and central banks (e.g., RBI) using **monetary policy** (repo rate, CRR, SLR, open-market operations).

```mermaid
flowchart LR
    HH["Households"] -- "Factor Services (Labor/Capital)" --> F["Firms"]
    F -- "Wages, Rent, Profit (Income)" --> HH
    HH -- "Consumption Spending (C)" --> F
    GOV["Govt / Banks / Trade"] -. "Injections (G, I, X)" .-> F
    HH -. "Leakages (S, T, M)" .-> GOV
```

| Policy Tool | Expansionary (Fight Recession) | Contractionary (Cool Inflation) | Primary Authority |
| :--- | :--- | :--- | :--- |
| Fiscal Spending ($G$) | Increase infrastructure/welfare | Cut discretionary spending | Ministry of Finance |
| Direct Taxes ($T$) | Lower tax rates | Raise tax rates | Parliament / Govt |
| Policy Rate (Repo) | Cut repo rate | Hike repo rate | Central Bank (RBI) |
| Reserve Ratios (CRR/SLR) | Reduce reserve ratios | Raise reserve ratios | Central Bank (RBI) |

---

## 2. Standard Macroeconomic Formulas

- **Expenditure Identity:**
  $$GDP = C + I + G + (X - M)$$
- **National Income Bridges:** $GNP = GDP + NFIA$; $NNP = GNP - \text{Depreciation}$; **Real GDP** $= \dfrac{\text{Nominal GDP}}{\text{GDP Deflator}} \times 100$.
- **Keynesian Consumption & Investment Multiplier:**
  $$C = a + bY_d \quad (b = MPC,\; s = MPS = 1 - b), \qquad k = \frac{1}{1 - MPC} = \frac{1}{MPS}$$
  Tax multiplier (lump-sum): $k_T = \dfrac{-MPC}{1 - MPC}$.
- **Money Multiplier (Simple Deposit):** $m = \dfrac{1}{CRR}$ (ignoring excess reserves and currency leakage).
- **Quantity Theory of Money:** $MV = PY$ (links money supply growth to nominal spending and inflation when velocity $V$ is stable).

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — GDP & Keynesian Multiplier Calculation
In a closed economy without taxes, consumption is $C = 200 + 0.75Y$ and autonomous investment rises from ₹300 Cr to ₹500 Cr.

1. Marginal propensity to consume $MPC = 0.75 \implies MPS = 0.25$.
2. Investment multiplier: $k = \dfrac{1}{1 - 0.75} = 4$.
3. Initial equilibrium: $Y_1 = (200 + 300) \times 4 = ₹2,000\text{ Cr}$.
4. Change in income from $\Delta I = ₹200\text{ Cr}$: $\Delta Y = k \cdot \Delta I = 4 \times 200 = ₹800\text{ Cr}$, so $Y_2 = ₹2,800\text{ Cr}$.

### Worked Example 2 — Real vs. Nominal GDP Growth
An economy's nominal GDP rises from ₹100 lakh Cr (base year, deflator = 100) to ₹118 lakh Cr while the GDP deflator reaches 110.

1. Real GDP (Year 2) $= \dfrac{118}{110} \times 100 = ₹107.27\text{ lakh Cr}$.
2. Actual real growth $= 7.27\%$, NOT $18\%$—over half of nominal expansion reflects inflation.

### Practice Questions
1. Explain why **transfer payments** (pensions, scholarships) and **second-hand car sales** are excluded from GDP.
2. Distinguish **demand-pull** from **cost-push inflation** and explain why central-bank rate hikes struggle against supply-shock stagflation.
3. Explain the **crowding-out effect** when government borrowing pushes up real interest rates.
4. Contrast **frictional**, **structural**, and **cyclical unemployment** with one targeted policy remedy for each.

---

## 4. Quick Revision Summary

- **Nominal GDP** uses current prices; **Real GDP** strips out inflation using base-year prices—always use real GDP for growth comparisons.
- **Balanced-budget multiplier** equals **1** (when equal lump-sum $\Delta G = \Delta T$ occur simultaneously).
- The **Phillips Curve** captures the short-run inverse trade-off between inflation and unemployment; in the long run it turns vertical at the natural rate.
- **Leakages** ($S + T + M$) must equal **Injections** ($I + G + X$) at equilibrium national income.
- **CPI** tracks a household retail basket (including imports); **GDP Deflator** covers all domestically produced final goods (including capital goods).

---

## 5. References & Further Reading

- OpenStax, *Principles of Macroeconomics 3e*: https://openstax.org/details/books/principles-macroeconomics-3e
- MIT OpenCourseWare, *14.02 Principles of Macroeconomics*: https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2014/
- NPTEL, *Macroeconomics*: https://nptel.ac.in/
- SWAYAM, *Macro Economics*: https://swayam.gov.in/
