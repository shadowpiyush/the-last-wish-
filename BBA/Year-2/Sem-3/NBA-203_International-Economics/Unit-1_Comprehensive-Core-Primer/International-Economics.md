# International Economics (`NBA 203`)

> **Course Metadata**
> - **Program:** BBA — Bachelor of Business Administration (`BBA`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `NBA-203` — International Economics
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Trade theories (absolute/comparative advantage, Heckscher–Ohlin), tariffs & quotas, WTO, balance of payments (BoP), exchange rates, PPP, and Mundell–Fleming impossible trinity
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

International economics explores why nations trade goods, services, and capital—and how cross-border money flows reshape exchange rates and domestic policy. **Classical trade theory** proves gains from specialization even when one country dominates every sector: **Ricardo's comparative advantage** shows both nations benefit by exporting goods with the *lowest opportunity cost*. **Heckscher–Ohlin (H–O)** refines this via factor endowments—capital-abundant nations export capital-intensive goods, while labor-abundant nations export labor-intensive goods.

Real-world trade also faces **protectionism** (tariffs, import quotas, subsidies, non-tariff barriers) balanced by **WTO** rules (*most-favored-nation* and *national treatment*). On the monetary side, the **Balance of Payments (BoP)** records all resident–nonresident transactions, linking current-account deficits (imports > exports) to capital-account financing and **exchange-rate** adjustments.

```mermaid
flowchart LR
    BoP["Balance of Payments (BoP = 0 Overall)"] --> CA["Current Account (Goods, Services, Transfers)"]
    BoP --> KA["Capital & Financial Account (FDI, FPI, Loans)"]
    BoP --> RES["Official Reserve Changes (RBI FX Reserves)"]
    CA -. "Deficit offset by" .-> KA
    KA -. "Shortfall covered by" .-> RES
```

| Trade Policy / Rate Regime | Core Mechanism | Winner | Loser / Trade-Off |
| :--- | :--- | :--- | :--- |
| Import Tariff | Ad-valorem / specific tax | Domestic producers & Govt revenue | Consumers + deadweight loss |
| Import Quota | Hard physical cap | Domestic producers & license holders | Consumers (no govt tax unless auctioned) |
| Floating Exchange Rate | Supply–demand determines FX | Independent monetary policy | Exchange-rate volatility for traders |
| Fixed / Pegged Rate | Central bank defends band | FX certainty for exporters | Loses autonomous interest-rate control |

---

## 2. Core Trade Ratios, BoP & Parity Formulas

- **Comparative Advantage Test:** Country A has comparative advantage in Good X if:
  $$\frac{a_{LX}}{a_{LY}} < \frac{a^*_{LX}}{a^*_{LY}} \quad (\text{lower domestic opportunity cost of X in units of Y})$$
- **Terms of Trade (ToT):**
  $$\text{Net Barter ToT} = \frac{P_{\text{export index}}}{P_{\text{import index}}} \times 100$$
- **Purchasing Power Parity (Absolute & Relative):**
  $$S_{INR/USD} = \frac{P_{IN}}{P_{US}}, \qquad \% \Delta S \approx \pi_{IN} - \pi_{US}$$
  Higher domestic inflation tends to depreciate the currency proportionally in the long run.
- **Interest Rate Parity (Covered / Uncovered):**
  $$\frac{F - S}{S} \approx i_{IN} - i_{US}$$
- **Impossible Trinity (Mundell–Fleming Trilemma):** A country can choose at most **two** of: (1) Free capital mobility, (2) Fixed exchange rate, (3) Independent monetary policy.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Ricardian Comparative Advantage
Labor hours required per unit:
- **India:** 2 hrs/meter of Cotton, 4 hrs/tablet of Pharma.
- **Germany:** 3 hrs/meter of Cotton, 3 hrs/tablet of Pharma.

1. **Absolute Advantage:** India is cheaper in Cotton (2 < 3); Germany is cheaper in Pharma (3 < 4).
2. **Opportunity Cost:**
   - In India, 1 Cotton costs $2/4 = 0.5$ Pharma (1 Pharma costs 2 Cotton).
   - In Germany, 1 Cotton costs $3/3 = 1$ Pharma (1 Pharma costs 1 Cotton).
3. **Specialization & Terms:** India exports **Cotton**, Germany exports **Pharma**. Mutually beneficial trade ratio lies strictly between **0.5 and 1 Pharma per Cotton**.

### Worked Example 2 — Relative PPP Forecast
Current spot rate is `₹84/USD`. Expected annual inflation is `5%` in India and `2%` in the US.

- Expected depreciation of INR: $\pi_{IN} - \pi_{US} = 5\% - 2\% = +3\%$.
- Forecast 1-year spot: $S_1 \approx 84 \times \dfrac{1.05}{1.02} = \mathbf{₹86.47/USD}$.

### Practice Questions
1. Explain the **Leontief Paradox** and how human capital / R&D resolve the gap in the Heckscher–Ohlin model.
2. Trace who gains and loses—plus **two deadweight loss triangles**—when a small country imposes a tariff.
3. Distinguish **FDI** (Foreign Direct Investment) from **FPI** (Foreign Portfolio Investment) on control, volatility, and BoP impact.
4. Explain the **J-Curve effect** after a sharp currency depreciation (Marshall–Lerner condition).

---

## 4. Quick Revision Summary

- **Comparative advantage** depends on *relative opportunity costs*, never absolute productivity—a nation can be less efficient at *everything* and still gain from trade!
- **Depreciation** occurs in a *floating* regime via market forces; **devaluation** is an *official* downward step in a *pegged* regime.
- **BoP always balances in accounting terms** (via reserve changes/errors & omissions); "BoP deficit" refers specifically to **autonomous transactions** (Current + non-reserve Capital).
- Remember **WTO core pillars**: non-discrimination (**MFN** + **National Treatment**), tariff binding, and dispute settlement.
- Watch **INR/USD quote direction**: rising `₹84 → ₹88/USD` means INR **depreciated** (more rupees buy one dollar), NOT appreciated!

---

## 5. References & Further Reading

- OpenStax, *Principles of Economics 3e (International Trade & Capital Flows)*: https://openstax.org/details/books/principles-economics-3e
- MIT OpenCourseWare, *14.54 International Trade*: https://ocw.mit.edu/courses/14-54-international-trade-fall-2016/
- NPTEL, *International Economics*: https://nptel.ac.in/
- SWAYAM, *International Economics & Trade*: https://swayam.gov.in/
