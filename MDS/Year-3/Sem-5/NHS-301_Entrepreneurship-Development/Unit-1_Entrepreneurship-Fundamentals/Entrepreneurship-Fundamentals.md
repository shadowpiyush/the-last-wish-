# Entrepreneurship Fundamentals

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `NHS-301` — Entrepreneurship Development
> - **Unit:** Unit 1 — Entrepreneurship Fundamentals
> - **Topic:** Entrepreneurial mindset, opportunity recognition, creativity & ideation, Design Thinking, Lean Canvas & MVP validation
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

**Entrepreneurship** is the disciplined process of identifying an unmet market need, mobilizing scarce resources under uncertainty, and building a repeatable, scalable venture that delivers customer value. While **managers** optimize existing systems and minimize variance, **entrepreneurs** operate in the search phase—testing hypotheses rapidly before committing heavy capital. **Intrapreneurs** apply this exact same mindset inside established organizations to launch new business units or products.

Modern venture creation pairs two practical frameworks:
1. **Design Thinking** (human-centered problem solving): five iterative stages—*Empathize → Define → Ideate → Prototype → Test*—ensuring founders fall in love with the **problem**, not their first technical gadget.
2. **Lean Startup & Lean Canvas** (Ash Maurya's adaptation of Osterwalder's Business Model Canvas): compresses a venture plan onto one page covering 9 blocks—Problem, Customer Segments, Unique Value Proposition (UVP), Solution, Channels, Revenue Streams, Cost Structure, Key Metrics, and Unfair Advantage. Instead of writing a 60-page speculative business plan, founders run the **Build–Measure–Learn** loop using a **Minimum Viable Product (MVP)** to validate riskiest assumptions cheaply and decide whether to *pivot* or *persevere*.

```mermaid
flowchart LR
    A["Empathize (User Interviews)"] --> B["Define (Core Pain Point)"]
    B --> C["Ideate (SCAMPER / Brainstorm)"]
    C --> D["Prototype (Low-cost MVP)"]
    D --> E["Test (Build-Measure-Learn)"]
    E -->|"Validated"| F["Persevere & Scale"]
    E -->|"Invalidated"| G["Pivot Hypothesis"]
    G -.-> B
```

| Dimension | Entrepreneur | Traditional Manager | Intrapreneur |
| :--- | :--- | :--- | :--- |
| Primary Goal | Create & grow a new venture | Optimize ongoing operations | Innovate inside an existing firm |
| Risk Owner | Founder & investors | Employer / shareholders | Parent corporation |
| Resource Access | Bootstrapped / raised externally | Allocated via annual budget | Internal R&D / sponsor funding |
| Key Metric | Product-market fit & growth | Efficiency, ROI & variance | New revenue line / strategic moat |

---

## 2. Standard Formulas, Models & Code

- **Lean Canvas 9-Block Matrix (Problem ↔ Market Fit):**
  - Left side (*Product*): Problem (top 3), Solution, Key Metrics, Cost Structure.
  - Center: **Unique Value Proposition (UVP)** — single clear message explaining why you are different and worth buying.
  - Right side (*Market*): Customer Segments (early adopters), Channels, Unfair Advantage, Revenue Streams.
- **Unit Economics Sanity Check (SaaS / Repeat-Customer Startups):**
  $$\text{LTV} = \frac{\text{ARPU} \times \text{Gross Margin \%}}{\text{Monthly Churn Rate}}, \qquad \text{Healthy Target: } \frac{\text{LTV}}{\text{CAC}} \ge 3, \quad \text{CAC Payback} \le 12\text{ mo}$$
- **Customer Acquisition Cost (CAC):**
  $$\text{CAC} = \frac{\text{Total Sales \& Marketing Spend}}{\text{New Paying Customers Acquired}}$$
- **Ideation Techniques:** *SCAMPER* (Substitute, Combine, Adapt, Modify, Put to other use, Eliminate, Reverse), *Mind Mapping*, and *Six Thinking Hats*.

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Draft Lean Canvas for a Campus EV Battery-Swap Startup
- **Problem:** Hostel students face 4-hour charging waits and range anxiety on 2-wheeler EVs; high upfront battery cost.
- **Customer Segments:** Daily campus commuters & local food-delivery riders (*early adopters*: riders averaging >40 km/day).
- **UVP:** "Swap a depleted battery in 90 seconds—pay per ride, zero battery ownership."
- **Solution:** Solar-assisted locker kiosks at hostel gates & market hubs with RFID-linked LiFePO4 packs.
- **Channels:** Student clubs, EV dealer tie-ups, delivery-app partner onboarding.
- **Revenue Streams:** Monthly swap subscription (₹1,200/mo) + pay-per-swap (₹60).
- **Cost Structure:** Battery capex, kiosk fabrication, power bill, swap-station maintenance.
- **Key Metrics:** Swaps/kiosk/day, battery cycle life, monthly rider churn.
- **Unfair Advantage:** Exclusive campus parking MOU + localized swap-demand data.

### Worked Example 2 — Unit Economics Viability Check
A B2B IoT energy-monitor startup charges ARPU = ₹2,000/month with 75% gross margin, monthly churn = 5%, and spends ₹3,00,000/month on marketing to acquire 40 new clients.

1. $\text{CAC} = 3{,}00{,}000 / 40 = ₹7{,}500$/customer.
2. $\text{LTV} = \dfrac{2{,}000 \times 0.75}{0.05} = ₹30{,}000$/customer.
3. $\text{LTV}/\text{CAC} = 30{,}000 / 7{,}500 = 4.0 \ge 3.0$ (strong!).
4. Gross margin payback $= 7{,}500 / (2{,}000 \times 0.75) = 5$ months (healthy!).

### Practice Questions
1. Differentiate *innovation* from *invention* with two real engineering examples where an invention failed until paired with business-model innovation.
2. Identify the **3 riskiest assumptions** behind a hostel laundry-pickup app and design a zero-code "Concierge MVP" to test them in one week.
3. Apply the **SCAMPER** checklist to redesign a conventional laboratory microscope for rural school use.
4. Explain **pivot vs. persevere** and describe two types of pivots (e.g., *customer-segment pivot*, *zoom-in pivot*).

---

## 4. Quick Revision Summary

- An **MVP is not a buggy half-finished product**—it is the *smallest experiment* that validates or falsifies your riskiest business hypothesis with real users.
- **Unfair Advantage** means something that *cannot easily be copied or bought* (patent, proprietary data, network effect, exclusive permit)—"good team" or "first mover" rarely qualifies.
- Never jump straight to *Solution* before *Empathize* and *Define*; survey vanity metrics (likes, downloads) mislead—track **retention, activation, and willingness to pay**.
- **Risk-taking in entrepreneurship is *calculated***, not reckless gambling: founders systematically de-risk market, technical, and financial assumptions step by step.
- If `LTV/CAC < 1`, scaling marketing simply **accelerates losses**—fix pricing, margin, or churn before raising growth capital.

---

## 5. References & Further Reading

- OpenStax, *Entrepreneurship*: https://openstax.org/details/books/entrepreneurship
- Startup India Portal (DPIIT — Government of India): https://www.startupindia.gov.in/
- NPTEL, *Entrepreneurship & Innovation*: https://nptel.ac.in/
- MIT OpenCourseWare, *15.390 New Enterprises*: https://ocw.mit.edu/courses/15-390-new-enterprises-spring-2013/
