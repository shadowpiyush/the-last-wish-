# Business Ownership Forms and Intellectual Property

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NHS-301` — Entrepreneurship Development
> - **Unit:** Unit 2 — Business Ownership Forms
> - **Topic:** Sole proprietorship, partnership, LLP, Private Limited, Public Limited, OPC; IP basics (patents, trademarks, copyrights, trade secrets)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Choosing the right legal entity balances four trade-offs: **liability protection**, **ease and cost of compliance**, **ability to raise equity funding**, and **taxation/control**. Unincorporated forms (**Sole Proprietorship**, **General Partnership**) are quick and cheap to launch but expose founders' *personal assets* to business debts (**unlimited liability**). Incorporated structures (**LLP**, **One Person Company (OPC)**, **Private Limited**, **Public Limited**) create a **separate legal entity**—shielding personal wealth via **limited liability** and ensuring **perpetual succession** even if a founder exits or passes away.

For technology ventures seeking angel or venture-capital equity, **Private Limited Company (Pvt Ltd)** under the Companies Act, 2013 is the default gold standard because it supports share issuance, ESOP pools, and clear governance. **LLPs** suit service/consulting partnerships wanting limited liability with lighter annual filings.

Alongside entity setup, **Intellectual Property (IP)** converts intangible technical effort into enforceable legal assets—**Patents** (functional inventions), **Trademarks** (brand identifiers), **Copyrights** (original expression/source code), **Industrial Designs** (aesthetic shape), and **Trade Secrets** (undisclosed know-how).

```mermaid
flowchart TD
    A["Choose Business Structure"] --> B{"Need External VC / ESOPs?"}
    B -->|"Yes"| C["Private Limited (Pvt Ltd) / Public Ltd (scale)"]
    B -->|"No"| D{"Multiple Founders?"}
    D -->|"Yes, want limited liability"| E["LLP (Limited Liability Partnership)"]
    D -->|"Solo founder"| F{"Liability Shield Needed?"}
    F -->|"Yes"| G["One Person Company (OPC)"]
    F -->|"No (micro/low-risk)"| H["Sole Proprietorship"]
```

| Entity (India Context) | Governing Law | Liability | Max Members | VC / Equity Ready? |
| :--- | :--- | :--- | :--- | :--- |
| Sole Proprietorship | General / GST / Udyam | **Unlimited** | 1 | No |
| Partnership Firm | Partnership Act, 1932 | **Unlimited** (joint & several) | 2–50 | No |
| LLP | LLP Act, 2008 | **Limited** (partners) | 2–unlimited | Limited (no equity shares) |
| Private Limited (Pvt Ltd) | Companies Act, 2013 | **Limited** (shares) | 2–200 | **Yes (standard)** |
| Public Limited | Companies Act, 2013 | **Limited** (shares) | 7–unlimited | Yes (IPO capable) |

---

## 2. Standard Formulas, Models & Code

- **Key Indian Statutory IP Protection Terms (Reference Summary):**
  - **Patent** (Patents Act, 1970): **20 years** from filing date. Three patentability criteria: **Novelty**, **Inventive Step** (non-obviousness), and **Industrial Applicability**.
  - **Trademark** (Trade Marks Act, 1999): **10 years**, renewable indefinitely in 10-year blocks.
  - **Copyright** (Copyright Act, 1957): **Lifetime of author + 60 years** (literary/software/artistic works).
  - **Industrial Design** (Designs Act, 2000): **10 years**, extendable by **5 years** (15 max).
  - **Trade Secret:** Indefinite *only while kept confidential* (e.g., proprietary formulation/algorithm via NDAs).
- **Equity Dilution After New Investment Round:**
  $$\text{Post-Money Valuation} = \text{Pre-Money Valuation} + \text{Investment}$$
  $$\text{Investor Ownership \%} = \frac{\text{Investment}}{\text{Post-Money Valuation}}, \qquad \text{Founder Post-Round \%} = \text{Old \%}\times\left(1 - \text{Investor \%}\right)$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Selecting Entity & IP Mix for a Robotics Startup
Three B.Tech graduates build an autonomous solar-panel cleaning robot with a novel dry-brush mechanism, custom firmware, and a distinctive brand logo. They plan to raise ₹1.5 Cr seed funding from angel investors next year.

1. **Entity:** Register a **Private Limited Company (Pvt Ltd)** (NOT LLP or Partnership). Angels require equity shares, valuation caps, and ESOP readiness; Pvt Ltd protects all three founders' personal assets.
2. **IP Stack:**
   - File a **provisional/complete patent** on the *dry-brush cleaning mechanism* (novel hardware).
   - Register a **trademark** for the startup name and logo.
   - Protect embedded **firmware & mobile app code** via **copyright** (and keep calibration recipes/training weights as **trade secrets** under NDAs).

### Worked Example 2 — Equity Dilution Calculation
Two co-founders own 50% each of a Pvt Ltd startup. An angel invests ₹50 lakh at a ₹2 Cr pre-money valuation.

1. Post-money valuation $= ₹2\text{ Cr} + ₹0.5\text{ Cr} = ₹2.5\text{ Cr}$.
2. Angel share $= 0.5 / 2.5 = 20\%$.
3. Each co-founder's post-round stake $= 50\% \times (1 - 0.20) = 40\%$.
   (Notice total check: $40\% + 40\% + 20\% = 100\%$!)

### Practice Questions
1. Explain **separate legal entity** and **perpetual succession**, showing how a Pvt Ltd survives the resignation of a founder whereas a Partnership may dissolve.
2. Contrast a **Partnership Deed** with **Memorandum of Association (MoA)** and **Articles of Association (AoA)**.
3. Why must an engineer file a **provisional patent application** *before* publishing a research paper or presenting a prototype publicly?
4. Compare **Patent vs. Trade Secret** strategically using a chemical catalyst formula vs. a snap-fit mechanical latch.

---

## 4. Quick Revision Summary

- **Never confuse Trademark, Copyright, and Patent:** Patent protects *how it works* (functional invention); Design protects *how it looks*; Copyright protects *creative expression/code*; Trademark protects *brand identity/logo*.
- Publicly disclosing your invention (paper, YouTube demo, trade fair) before filing destroys **novelty** and can permanently bar patentability!
- **MoA** defines a company's *external scope and objectives* (what it can do); **AoA** defines *internal governance rules* (board voting, share transfers).
- **Partnership** has *unlimited, joint and several liability*—creditors can recover a firm's full unpaid debt from a single partner's personal house or savings.
- In India, **Section 3(k)** restricts patenting *computer programs per se* or pure mathematical algorithms—software patents usually require demonstrable *technical effect* or hardware integration.

---

## 5. References & Further Reading

- OpenStax, *Entrepreneurship (Legal Structure & IP)*: https://openstax.org/details/books/entrepreneurship
- Startup India Portal (DPIIT — Incorporation & IPR Facilitation): https://www.startupindia.gov.in/
- Ministry of MSME, Government of India: https://msme.gov.in/
- NPTEL, *Entrepreneurship & Intellectual Property Rights*: https://nptel.ac.in/
